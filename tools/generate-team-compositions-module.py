#!/usr/bin/env python3
"""Build js/data/team-compositions.js from the parsed KQM team sections.

Each team line looks like: "Neuvillette - Kazuha - Furina - Xilonen / Zhongli / Lisa"
where " - " separates slots and " / " separates alternatives inside a slot.
"""
import glob, json, os, re

SRC_GUIDES = "/workspace/genshin-app-data/kqm-extracted.json"
ROSTER = "/workspace/genshin-app-data/roster.json"
OUT = "/workspace/genshin-codex/js/data/team-compositions.js"

GUIDE_ALIAS = {
    "raiden shogun": "raiden", "kujou sara": "sara", "kamisato ayaka": "ayaka",
    "kamisato ayato": "ayato", "arataki itto": "itto", "sangonomiya kokomi": "kokomi",
    "kaedehara kazuha": "kazuha", "kuki shinobu": "shinobu", "yae miko": "yae",
    "yun jin": "yunjin", "shikanoin heizou": "heizou", "yumemizuki mizuki": "mizuki",
    "lan yan": "lanyan", "keqing": "keqmeow",
}


def norm(s):
    return re.sub(r"[^a-z]", "", (s or "").lower())


def main():
    guides = json.load(open(SRC_GUIDES))
    roster = json.load(open(ROSTER))
    by_id = {c["slug"]: c["name"] for c in roster}
    name_by_norm = {norm(c["name"]): c["slug"] for c in roster}
    names = sorted({c["name"] for c in roster if c.get("name")}, key=len, reverse=True)

    # keys a team line may use for a character: full name, family-name-free name, aliases
    ALIAS = {
        "childe": "Tartaglia", "scaramouche": "Wanderer", "shogun": "Raiden Shogun",
        "raiden": "Raiden Shogun", "itto": "Arataki Itto", "kokomi": "Sangonomiya Kokomi",
        "heizou": "Shikanoin Heizou", "mizuki": "Yumemizuki Mizuki", "yun jin": "Yun Jin",
        "yunjin": "Yun Jin", "lan yan": "Lan Yan", "lanyan": "Lan Yan", "sara": "Kujou Sara",
        "shinobu": "Kuki Shinobu", "yae": "Yae Miko", "miko": "Yae Miko",
        "ayaka": "Kamisato Ayaka", "ayato": "Kamisato Ayato", "kazuha": "Kaedehara Kazuha",
    }
    keys = {}
    for c in roster:
        slug, nm = c["slug"], c["name"]
        keys[nm.lower()] = slug
        parts = nm.split()
        if len(parts) > 1:
            keys[" ".join(parts[1:]).lower()] = slug
            keys[parts[-1].lower()] = slug
        keys[norm(nm)] = slug
    for alias, canonical in ALIAS.items():
        slug = name_by_norm.get(norm(canonical))
        if slug:
            keys[alias] = slug
    key_list = sorted(keys, key=len, reverse=True)

    def resolve(slot):
        """Return the character slug whose name starts this slot text, if any."""
        s = slot.strip().lower()
        for k in key_list:
            if s.startswith(k):
                return keys[k]
        return None

    out = {}
    stats = {"teams": 0, "comps": 0, "rots": 0}
    for key, g in guides.items():
        # which roster character does this guide belong to?
        char_slug = name_by_norm.get(norm(key))
        if not char_slug:
            for nm, al in GUIDE_ALIAS.items():
                if norm(al) == norm(key):
                    char_slug = name_by_norm.get(norm(nm))
                    break
        if not char_slug:
            continue
        teams = []
        for t in g.get("teams", []):
            comps = []
            for c in t.get("comps", []):
                slots = [s.strip() for s in re.split(r"\s+-\s+", c["line"]) if s.strip()]
                if len(slots) < 3:
                    continue
                parsed = []
                for slot in slots[:5]:
                    alts = [a.strip() for a in slot.split(" / ") if a.strip()]
                    ids = []
                    for a in alts:
                        sid = resolve(a)
                        if sid and sid not in ids:
                            ids.append(sid)
                    if not ids:
                        # keep the raw text so nothing is silently dropped
                        parsed.append({"raw": slot[:60], "ids": []})
                    else:
                        parsed.append({"ids": ids, "raw": slot[:60]})
                if sum(1 for p in parsed if p["ids"]) < 3:
                    continue
                comps.append({"slots": parsed, "line": c["line"]})
            rots = [r for r in t.get("rotations", []) if len(r) > 12]
            if comps or rots:
                teams.append({"archetype": t["archetype"], "comps": comps[:6], "rotations": rots[:8]})
        if teams:
            out[char_slug] = {
                "source": {"name": "Keqing Mains quick guide", "updatedFor": g.get("updatedFor")},
                "teams": teams,
            }
            stats["teams"] += len(teams)
            stats["comps"] += sum(len(t["comps"]) for t in teams)
            stats["rots"] += sum(len(t["rotations"]) for t in teams)

    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    with open(OUT, "w", encoding="utf-8") as fh:
        fh.write("// Team comps and rotations, parsed from Keqing Mains quick guides.\n")
        fh.write("// Slot order follows the source line; ids[0] is the main pick, the rest are swaps.\n")
        fh.write("export const teamsByCharacter = %s;\n\n" % json.dumps(out, ensure_ascii=False, indent=1))
        fh.write("export default teamsByCharacter;\n")
    print("characters with teams:", len(out), "| archetypes:", stats["teams"],
          "| comps:", stats["comps"], "| rotations:", stats["rots"])
    print("size KB:", os.path.getsize(OUT) // 1024)
    sample = out.get("neuvillette")
    if sample:
        print(json.dumps(sample["teams"][0]["comps"][0], ensure_ascii=False))
        print(json.dumps(sample["teams"][0]["rotations"][:1], ensure_ascii=False))


if __name__ == "__main__":
    main()
