#!/usr/bin/env python3
"""Build js/data/lore-graph.js from real game data.

Nodes: characters, their factions (affiliation), their regions.
Edges: "mentioned_by" - a character's in-game "About X" voice line that names
       another character, carrying the actual line text.
       "faction_ally" - shares a faction.
       "region" - belongs to a region.
Nothing here is invented: every edge traces to a voiceline title/text or to the
character record's own affiliation/region fields.
"""
import glob, json, os, re

SRC = "/workspace/genshin-app-data/source"
OUT = "/workspace/genshin-codex/js/data/lore-graph.js"


def clean_text(t):
    if not t:
        return ""
    t = t.replace("{NICKNAME}", "Traveler")
    t = re.sub(r"\{M#([^}]*)\}\{F#([^}]*)\}", lambda m: m.group(1), t)
    t = re.sub(r"\{M#([^}]*)\} ?", lambda m: m.group(1), t)
    t = re.sub(r"\{F#([^}]*)\} ?", lambda m: m.group(1), t)
    t = re.sub(r"#[A-Za-z0-9_]+\[[^\]]*\]", "", t)
    t = re.sub(r"\s+", " ", t).strip()
    return t[:700]


def main():
    roster = json.load(open("/workspace/genshin-app-data/roster.json"))
    by_name = {c["name"]: c for c in roster if c.get("name")}
    names = sorted(by_name, key=len, reverse=True)

    nodes = []
    for c in roster:
        if not c.get("name"):
            continue
        nodes.append({
            "id": c["slug"],
            "type": "character",
            "label": c["name"],
            "element": c.get("element"),
            "region": c.get("region"),
            "faction": c.get("affiliation"),
            "rarity": c.get("rarity"),
        })

    factions = sorted({c.get("affiliation") for c in roster if c.get("affiliation")})
    for i, f in enumerate(factions):
        nodes.append({"id": "faction-%d" % i, "type": "faction", "label": f})
    faction_id = {f: "faction-%d" % i for i, f in enumerate(factions)}

    regions = sorted({c.get("region") for c in roster if c.get("region")})
    for i, r in enumerate(regions):
        nodes.append({"id": "region-%d" % i, "type": "region", "label": r})
    region_id = {r: "region-%d" % i for i, r in enumerate(regions)}

    edges = []
    for c in roster:
        if c.get("affiliation"):
            edges.append({"source": c["slug"], "target": faction_id[c["affiliation"]], "type": "faction_ally"})
        if c.get("region"):
            edges.append({"source": c["slug"], "target": region_id[c["region"]], "type": "region"})

    mentions = 0
    covered = set()
    for path in sorted(glob.glob(os.path.join(SRC, "voiceovers", "*.json"))):
        v = json.load(open(path))
        speaker = by_name.get(v.get("name"))
        if not speaker:
            continue
        for line in v.get("friendLines", []) or []:
            title = (line.get("title") or "").strip()
            if not title.startswith("About "):
                continue
            target_name = None
            for n in names:
                if title == "About " + n or title.startswith("About " + n + ":"):
                    target_name = n
                    break
            if not target_name or target_name == speaker["name"]:
                continue
            edges.append({
                "source": speaker["slug"],
                "target": by_name[target_name]["slug"],
                "type": "mentioned_by",
                "label": title,
                "text": clean_text(line.get("description")),
            })
            mentions += 1
            covered.add(speaker["slug"])

    # de-duplicate identical edges
    seen = set()
    uniq = []
    for e in edges:
        key = (e["source"], e["target"], e["type"], e.get("label"))
        if key in seen:
            continue
        seen.add(key)
        uniq.append(e)

    data = {
        "meta": {
            "source": "In-game voice lines and character records (genshin-db v7.3)",
            "mentionEdges": mentions,
            "questNodes": 0,
            "note": "Quest and event nodes are not included: no reachable source verifies quest participation.",
        },
        "nodes": nodes,
        "edges": uniq,
    }
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    with open(OUT, "w", encoding="utf-8") as fh:
        fh.write("// Lore graph: characters, factions, regions and in-game mention edges.\n")
        fh.write("// Every 'mentioned_by' edge is a real 'About X' voice line, text included.\n")
        fh.write("export const loreGraph = %s;\n\nexport default loreGraph;\n" % json.dumps(
            data, ensure_ascii=False, indent=1))

    print("nodes:", len(nodes), "| edges:", len(uniq), "| mention edges:", mentions)
    print("characters with at least one mention:", len(covered))
    print("size KB:", os.path.getsize(OUT) // 1024)
    sample = [e for e in uniq if e["type"] == "mentioned_by"][:2]
    print(json.dumps(sample, ensure_ascii=False)[:600])


if __name__ == "__main__":
    main()
