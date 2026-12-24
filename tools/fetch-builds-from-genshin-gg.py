import json
import re
import urllib.request

UA = {"User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 "
                    "(KHTML, like Gecko) Chrome/124.0 Safari/537.36"}
PAGE = "https://genshin.gg/characters/{}/"
OUT = "/workspace/genshin-app-data/genshin-gg-builds.json"

SLUGS = {
    "aloy": "aloy", "barbara": "barbara", "chongyun": "chongyun", "dori": "dori",
    "shikanoin heizou": "heizou", "jean": "jean", "keqing": "keqing", "lisa": "lisa",
    "mona": "mona", "raiden shogun": "raiden", "razor": "razor", "kujou sara": "sara",
    "tartaglia": "childe", "tighnari": "tighnari", "yanfei": "yanfei", "xinyan": "xinyan",
}


def get(url):
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=45) as r:
        return r.read().decode("utf-8", "ignore")


def parse_blocks(body):
    out = []
    for chunk in body.split('<div class="character-build-weapon">')[1:]:
        name = re.search(r'character-build-weapon-name">(.*?)</div>', chunk)
        count = re.search(r'character-build-weapon-count">(\d+)</div>', chunk)
        if name:
            out.append({
                "name": re.sub(r"<[^>]+>", "", name.group(1)).strip(),
                "pieces": int(count.group(1)) if count else None,
            })
    return out


def sections(html):
    out = {}
    parts = re.split(r'<h2 class="character-build-section-title">(.*?)</h2>', html)
    for i in range(1, len(parts), 2):
        title = re.sub(r"<[^>]+>", "", parts[i]).strip()
        out[title] = parse_blocks(parts[i + 1] if i + 1 < len(parts) else "")
    return out


def dedupe(items):
    seen, out = set(), []
    for item in items:
        if item["name"] in seen:
            continue
        seen.add(item["name"])
        out.append(item)
    return out


result = {}
for name, slug in SLUGS.items():
    try:
        html = get(PAGE.format(slug))
    except Exception as exc:  # noqa: BLE001
        print(f"  ! {name} ({slug}): {exc}")
        continue
    secs = sections(html)
    arts = next((v for k, v in secs.items() if "artifact" in k.lower()), [])
    weps = next((v for k, v in secs.items() if "weapon" in k.lower()), [])
    if not arts and not weps:
        print(f"  ! {name} ({slug}): no lists")
        continue
    result[name] = {
        "artifacts": [{"label": f"{a['pieces'] or 4}pc {a['name']}", "sets": [a["name"]], "note": ""}
                      for a in dedupe(arts)[:5]],
        "weapons": [{"label": str(i + 1), "weapons": [w["name"]], "note": ""}
                    for i, w in enumerate(dedupe(weps)[:8])],
        "source": {"name": "genshin.gg", "url": PAGE.format(slug), "updatedFor": None},
    }
    print(f"  + {name}: {len(result[name]['artifacts'])} sets, {len(result[name]['weapons'])} weapons")

with open(OUT, "w", encoding="utf-8") as fh:
    json.dump(result, fh, ensure_ascii=False, indent=1)
print("written", OUT, len(result))
