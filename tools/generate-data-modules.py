#!/usr/bin/env python3
"""Generate ES-module data files for the Genshin codex app from genshin-db v7.3 JSON.

Inputs:  /workspace/genshin-app-data/source/{characters,talents,materials,artifacts,weapons,domains}
Outputs: /workspace/genshin-codex/js/data/{characters,domains,artifacts,weapons}.js
"""
import json, glob, os, re, sys, datetime

SRC = "/workspace/genshin-app-data/source"
OUT = "/workspace/genshin-codex/js/data"

PATCH = {
    "patch": "7.3",
    "patchName": "The World She Loves",
    "patchLive": "2026-12-16",
    "snapshot": "2026-12-24",
    "source": "genshin-db v7.3 (package 5.2.18), game-data derived",
    "verifiedAgainst": "https://genshin.hoyoverse.com/en/news/detail/168359",
}

ELEMENT_ORDER = ["Anemo", "Geo", "Electro", "Dendro", "Hydro", "Pyro", "Cryo"]

# KQM quick-guide slugs that do not follow from the character name
GUIDE_ALIAS = {
    "raiden shogun": "raiden", "kujou sara": "sara", "kamisato ayaka": "ayaka",
    "kamisato ayato": "ayato", "arataki itto": "itto", "sangonomiya kokomi": "kokomi",
    "kaedehara kazuha": "kazuha", "kuki shinobu": "shinobu", "yae miko": "yae",
    "yun jin": "yunjin", "shikanoin heizou": "heizou", "yumemizuki mizuki": "mizuki",
    "lan yan": "lanyan", "keqing": "keqmeow",
}


def norm_key(s):
    return re.sub(r"[^a-z]", "", (s or "").lower())


def guide_index():
    """Map normalized name -> KQM guide record."""
    try:
        guides = json.load(open("/workspace/genshin-app-data/kqm-extracted.json"))
    except FileNotFoundError:
        return {}
    return {norm_key(k): v for k, v in guides.items()}


def load(path):
    with open(path, encoding="utf-8") as fh:
        return json.load(fh)


def materials_index():
    idx = {}
    for f in glob.glob(os.path.join(SRC, "materials", "*.json")):
        m = load(f)
        idx[m["name"]] = m
    return idx


def domain_entrance_index():
    """Domain display name -> entrance (location) name, from the domain records."""
    idx = {}
    for f in glob.glob(os.path.join(SRC, "domains", "*.json")):
        d = load(f)
        name = d.get("name") or ""
        base = re.sub(r"\s+(I|II|III|IV)$", "", name).strip()
        if base and d.get("entranceName"):
            idx.setdefault(base, d["entranceName"])
    return idx


def clean_source(sources):
    """Pick the most informative source string from a materials `sources` list."""
    if not sources:
        return None
    pref = []
    for s in sources:
        if s.startswith(("Recommendation:", "Lv.", "Dropped by", "Obtained from", "Found")):
            pref.append(s)
    s = (pref or sources)[0]
    s = s.replace("Recommendation: ", "")
    s = s.replace(" Challenge Reward", "")
    return s


def weapon_passive(r1):
    if isinstance(r1, dict):
        r1 = r1.get("description") or ""
    if not isinstance(r1, str):
        return None
    txt = re.sub(r"<[^>]+>", "", r1).strip()
    return txt or None


def main():
    mats = materials_index()
    entrances = domain_entrance_index()

    # talent book set -> {days, domain, region}
    book_sets = {}
    for f in glob.glob(os.path.join(SRC, "materials", "teachingsof*.json")):
        m = load(f)
        set_name = m["name"].replace("Teachings of ", "")
        book_sets[set_name] = {
            "set": set_name,
            "days": m.get("daysOfWeek") or [],
            "domain": m.get("dropDomainName"),
            "entrance": entrances.get(m.get("dropDomainName") or "", None),
            "region": (mats.get(m["name"], {}).get("typeText") or "").replace("Talent Level-Up Material", "") or None,
            "items": {
                "teachings": m["name"],
                "guide": f"Guide to {set_name}",
                "philosophies": f"Philosophies of {set_name}",
            },
        }

    # region for each book set comes from the domain record instead
    for f in glob.glob(os.path.join(SRC, "domains", "domainofmastery*.json")):
        d = load(f)
        base = re.sub(r"\s+(I|II|III|IV)$", "", d.get("name") or "").strip()
        for s in book_sets.values():
            if s["domain"] == base:
                s["region"] = d.get("regionName")
                s["entrance"] = d.get("entranceName") or s["entrance"]

    characters = []
    for f in sorted(glob.glob(os.path.join(SRC, "characters", "*.json"))):
        c = load(f)
        slug = os.path.basename(f)[:-5]
        tal = load(os.path.join(SRC, "talents", f"{slug}.json")) if os.path.exists(
            os.path.join(SRC, "talents", f"{slug}.json")) else None
        costs = c.get("costs") or {}

        def pick(stage, prefix):
            for it in costs.get(stage, []) or []:
                if str(it["id"]).startswith(prefix):
                    return it["name"]
            return None

        def pick_all(prefix):
            seen = []
            for stage in ("ascend1", "ascend2", "ascend3", "ascend4", "ascend5", "ascend6"):
                for it in costs.get(stage, []) or []:
                    if str(it["id"]).startswith(prefix) and it["name"] not in seen:
                        seen.append(it["name"])
            return seen

        gem_full = pick("ascend6", "104") or ""
        gem = re.sub(r"\s+(Sliver|Fragment|Chunk|Gemstone)$", "", gem_full) or None
        local = None
        for it in costs.get("ascend1", []) or []:
            iid = str(it["id"])
            if iid.startswith(("202", "104", "112", "113")):
                continue
            local = it["name"]
            break
        world_boss = pick("ascend2", "113")
        common = pick_all("112")

        entry = {
            "id": slug,
            "name": c["name"],
            "title": c.get("title") or None,
            "element": c.get("elementText"),
            "weapon": c.get("weaponText"),
            "rarity": c.get("rarity"),
            "region": c.get("region") or None,
            "affiliation": c.get("affiliation") or None,
            "birthday": c.get("birthday") or None,
            "constellation": c.get("constellation") or None,
            "released": None,
            "talents": None,
            "ascension": {
                "gem": gem,
                "localSpecialty": local,
                "localSpecialtySource": clean_source((mats.get(local or "", {}) or {}).get("sources")),
                "worldBoss": world_boss,
                "worldBossSource": clean_source((mats.get(world_boss or "", {}) or {}).get("sources")),
                "common": common,
                "commonSource": clean_source((mats.get(common[0], {}) or {}).get("sources")) if common else None,
            },
            "talentBooks": None,
            "weeklyBoss": None,
            "build": None,
        }

        if tal:
            entry["talents"] = {
                "normal": (tal.get("combat1") or {}).get("name"),
                "skill": (tal.get("combat2") or {}).get("name"),
                "burst": (tal.get("combat3") or {}).get("name"),
            }
            tc = tal.get("costs") or {}
            set_name = None
            for it in tc.get("lvl2", []) or []:
                if it["name"].startswith("Teachings of "):
                    set_name = it["name"][len("Teachings of "):]
            if set_name and set_name in book_sets:
                s = book_sets[set_name]
                entry["talentBooks"] = {
                    "set": s["set"],
                    "domain": s["domain"],
                    "entrance": s["entrance"],
                    "region": s["region"],
                    "days": s["days"],
                }
            wk = None
            for it in tc.get("lvl9", []) or []:
                if str(it["id"]).startswith("113"):
                    wk = it["name"]
            if wk:
                entry["weeklyBoss"] = {
                    "item": wk,
                    "source": clean_source((mats.get(wk, {}) or {}).get("sources")),
                }

        characters.append(entry)

    # release dates verified from the wiki roster page
    try:
        dates = json.load(open("/workspace/genshin-app-data/release-dates.json"))
    except FileNotFoundError:
        dates = {}
    for ch in characters:
        ch["released"] = dates.get(ch["name"])

    guides = guide_index()
    for ch in characters:
        key = GUIDE_ALIAS.get(ch["name"].lower(), ch["name"])
        g = guides.get(norm_key(key))
        if not g:
            ch["build"] = {
                "dataStatus": "needs_update",
                "note": "No curated build source found for this character yet.",
                "source": None,
            }
            continue
        arts = [{"label": a["label"], "sets": a["sets"], "note": a["note"]} for a in g["artifacts"]]
        weps = [{"label": w["label"], "weapons": w["weapons"], "note": w["note"]} for w in g["weapons"]]
        complete = bool(g["talentPriority"] and arts and weps)
        ch["build"] = {
            "dataStatus": "verified" if complete else "needs_update",
            "talentPriority": g["talentPriority"],
            "artifacts": arts,
            "weapons": weps,
            "source": {"name": "Keqing Mains quick guide", "updatedFor": g["updatedFor"]},
        }

    characters.sort(key=lambda c: (
        ELEMENT_ORDER.index(c["element"]) if c["element"] in ELEMENT_ORDER else 99,
        c["name"].lower(),
    ))

    os.makedirs(OUT, exist_ok=True)

    with open(os.path.join(OUT, "character-dossiers.js"), "w", encoding="utf-8") as fh:
        fh.write("// Generated from genshin-db v7.3. Do not edit by hand: rerun tools/generate-data-modules.py.\n")
        fh.write("export const PATCH = %s;\n\n" % json.dumps(PATCH, ensure_ascii=False, indent=2))
        fh.write("export const characters = %s;\n\n" % json.dumps(characters, ensure_ascii=False, indent=1))
        fh.write("export default characters;\n")

    with open(os.path.join(OUT, "talent-book-domains.js"), "w", encoding="utf-8") as fh:
        fh.write("// Talent book sets, their Domains of Mastery and availability days.\n")
        fh.write("export const talentBookSets = %s;\n\n" % json.dumps(
            sorted(book_sets.values(), key=lambda s: (s["region"] or "", s["set"])), ensure_ascii=False, indent=1))
        fh.write("export const DAYS = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];\n")
        fh.write("export const DAY_GROUPS = [\n"
                 "  { id: 'mon-thu', label: 'Mon / Thu', days: ['Monday','Thursday','Sunday'] },\n"
                 "  { id: 'tue-fri', label: 'Tue / Fri', days: ['Tuesday','Friday','Sunday'] },\n"
                 "  { id: 'wed-sat', label: 'Wed / Sat', days: ['Wednesday','Saturday','Sunday'] },\n"
                 "];\n")
        fh.write("export default talentBookSets;\n")

    # artifacts
    arts = []
    for f in sorted(glob.glob(os.path.join(SRC, "artifacts", "*.json"))):
        a = load(f)
        if not a.get("name"):
            continue
        arts.append({
            "name": a["name"],
            "rarity": a.get("rarityList") or [],
            "twoPiece": a.get("effect2Pc") or None,
            "fourPiece": a.get("effect4Pc") or None,
        })
    with open(os.path.join(OUT, "artifact-sets.js"), "w", encoding="utf-8") as fh:
        fh.write("// Artifact sets and their set bonuses (game data).\n")
        fh.write("export const artifactSets = %s;\n\nexport default artifactSets;\n" % json.dumps(
            arts, ensure_ascii=False, indent=1))

    # weapons
    weapons = []
    for f in sorted(glob.glob(os.path.join(SRC, "weapons", "*.json"))):
        w = load(f)
        if not w.get("name"):
            continue
        weapons.append({
            "name": w["name"],
            "type": w.get("weaponText"),
            "rarity": w.get("rarity"),
            "baseAtk": round(w.get("baseAtkValue") or 0, 1),
            "substat": w.get("mainStatText") or None,
            "passive": w.get("effectName") or None,
            "r1": weapon_passive(w.get("r1")),
        })
    weapons.sort(key=lambda w: (-(w["rarity"] or 0), w["type"] or "", w["name"]))
    with open(os.path.join(OUT, "weapons.js"), "w", encoding="utf-8") as fh:
        fh.write("// Weapons with base ATK, substat and R1 passive (game data).\n")
        fh.write("export const weapons = %s;\n\nexport default weapons;\n" % json.dumps(
            weapons, ensure_ascii=False, indent=1))

    print("characters:", len(characters))
    print("book sets:", len(book_sets))
    print("artifact sets:", len(arts))
    print("weapons:", len(weapons))
    print("no talentBooks:", [c["name"] for c in characters if not c["talentBooks"]])
    print("no released:", [c["name"] for c in characters if not c["released"]])
    for f in sorted(glob.glob(os.path.join(OUT, "*.js"))):
        print(os.path.basename(f), os.path.getsize(f) // 1024, "KB")


if __name__ == "__main__":
    main()
