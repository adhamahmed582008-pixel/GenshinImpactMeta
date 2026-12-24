#!/usr/bin/env python3
"""
fetch-artwork-assets.py — downloads, trims and downsizes the game artwork the
site ships locally, then writes js/data/artwork-manifest.js so the UI can find
every file, plus assets/asset-source-map.json recording where each image came
from.

Sources
  character portraits, splash art, weapon icons, artifact set icons
      gi.yatta.moe  (/assets/UI/<internal icon name>.png)
      enka.network  (/ui/<internal icon name>.png) for artifact set icons,
                    which the yatta mirror does not carry
  element icons
      genshin-impact.fandom.com (File:Element <Name>.svg)

Icon names come from the yatta indexes saved next to this script's input
folder (/workspace/genshin-app-data/artwork-index). Run with:

    python3 tools/fetch-artwork-assets.py

Re-running is safe: it overwrites the same files and rebuilds the manifest.
"""

from __future__ import annotations

import io
import json
import os
import re
import sys
import urllib.request
from pathlib import Path

from PIL import Image

REPO = Path(__file__).resolve().parent.parent
DATA = REPO / "js" / "data"
ASSETS = REPO / "assets"
INDEX_DIR = Path("/workspace/genshin-app-data/artwork-index")

YATTA = "https://gi.yatta.moe/assets/UI/{}.png"
ENKA = "https://enka.network/ui/{}.png"
FANDOM_API = (
    "https://genshin-impact.fandom.com/api.php?action=query&format=json"
    "&prop=imageinfo&iiprop=url&titles=File:Element%20{}.svg"
)

ELEMENTS = ["Anemo", "Geo", "Electro", "Dendro", "Hydro", "Pyro", "Cryo"]

# size budget per asset kind: (max side in px, webp quality)
SIZES = {
    "portrait": (300, 84),
    "splash": (1100, 74),
    "weapon": (160, 86),
    "artifact": (160, 86),
}

UA = {"User-Agent": "Mozilla/5.0 (compatible; genshin-meta-asset-fetch/1.0)"}
FORCE = os.environ.get("FORCE_REFETCH") == "1"


def fetch(url: str) -> bytes:
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=60) as r:
        return r.read()


def slug(text: str) -> str:
    s = text.lower()
    s = s.replace("★", "-")
    s = re.sub(r"[^a-z0-9]+", "-", s).strip("-")
    return re.sub(r"-{2,}", "-", s)


def read_module_json(path: Path, marker: str):
    text = path.read_text(encoding="utf-8")
    start = text.index(marker)
    body = text[start:]
    open_at = body.index("[") if "[" in body.split("=")[0] + body[:2] else body.index("[")
    close_at = body.rindex("]")
    return json.loads(body[open_at : close_at + 1])


def optimise(raw: bytes, kind: str, out: Path) -> tuple[int, int, int]:
    """Trim transparent padding, fit inside the kind's box, write webp."""
    img = Image.open(io.BytesIO(raw))
    img = img.convert("RGBA")
    box = img.split()[3].getbbox()
    if box:
        img = img.crop(box)
    max_side, quality = SIZES[kind]
    w, h = img.size
    scale = min(1.0, max_side / max(w, h))
    if scale < 1.0:
        img = img.resize((max(1, round(w * scale)), max(1, round(h * scale))), Image.LANCZOS)
    out.parent.mkdir(parents=True, exist_ok=True)
    img.save(out, "WEBP", quality=quality, method=6)
    return out.stat().st_size, img.size[0], img.size[1]


def main() -> int:
    avatar_idx = json.loads((INDEX_DIR / "yatta-avatar-index.json").read_text())["data"]["items"]
    weapon_idx = json.loads((INDEX_DIR / "yatta-weapon-index.json").read_text())["data"]["items"]
    relic_idx = json.loads((INDEX_DIR / "yatta-reliquary-index.json").read_text())["data"]["items"]

    avatars_by_name = {v["name"]: v for v in avatar_idx.values()}
    weapons_by_name = {v["name"]: v for v in weapon_idx.values()}
    relics_by_name = {v["name"]: v for v in relic_idx.values()}

    roster = read_module_json(DATA / "roster-index.js", "rosterIndex")
    dossier_src = (DATA / "character-dossiers.js").read_text(encoding="utf-8")

    # characters: the five on record plus everyone who shows up in a team comp
    team_src = (DATA / "team-compositions.js").read_text(encoding="utf-8")
    team_ids = set()
    for m in re.finditer(r'"ids": \[([^\]]*)\]', team_src):
        team_ids.update(re.findall(r'"([^"]+)"', m.group(1)))
    # the five on record come from the app's active list, not roster order
    active_path = Path("/workspace/genshin-app-data/active.json")
    if active_path.exists():
        main_ids = json.loads(active_path.read_text())["ids"]
    else:
        main_ids = ["flins", "mitya", "varka", "wriothesley", "neuvillette"]
    # every character node in the lore network, so no view falls back to a
    # monogram for a character the app already shows
    lore_src = (DATA / "lore-graph.js").read_text(encoding="utf-8")
    lore_ids = set()
    for m in re.finditer(r'"id": "([^"]+)",\s*\n\s*"type": "character"', lore_src):
        lore_ids.add(m.group(1))
    # the whole playable roster: every entry in the roster index except the
    # Manekin pair, which is a Traveler outfit rather than a character
    NON_PLAYABLE = {"manekin", "manekina"}
    roster_ids = [c["id"] for c in roster if c["id"] not in NON_PLAYABLE]
    wanted_ids = list(dict.fromkeys(main_ids + roster_ids + sorted(team_ids) + sorted(lore_ids)))
    id_to_name = {c["id"]: c["name"] for c in roster}

    # weapons and artifact sets referenced by the five dossiers
    weapon_names = set()
    for m in re.finditer(r'"weapons": \[([^\]]*)\]', dossier_src):
        for name in re.findall(r'"([^"]+)"', m.group(1)):
            cleaned = re.sub(r"^\s*\d★(\s*R\d)?\s*", "", name).strip()
            if cleaned and cleaned.lower() not in {"label", "weapons"}:
                weapon_names.add(cleaned)
    set_names = set()
    for m in re.finditer(r'"sets": \[([^\]]*)\]', dossier_src):
        for name in re.findall(r'"([^"]+)"', m.group(1)):
            if name and name.lower() not in {"label", "sets"}:
                set_names.add(name)

    provenance = []
    missing = {"portraits": [], "splash": [], "weapons": [], "artifacts": [], "elements": []}
    manifest = {"portraits": {}, "splash": {}, "weapons": {}, "artifacts": {}, "elements": {}}

    def grab(url: str, kind: str, out: Path, label: str) -> bool:
        if out.exists() and out.stat().st_size > 0 and not FORCE:
            size = out.stat().st_size
            with Image.open(out) as img:
                w, h = img.size
            provenance.append(
                {
                    "file": str(out.relative_to(REPO)),
                    "source": url,
                    "original_name": label,
                    "bytes": size,
                    "pixels": f"{w}x{h}",
                    "credit": "Game artwork (c) HoYoverse / COGNOSPHERE, via public asset mirror",
                }
            )
            return True
        try:
            raw = fetch(url)
            size, w, h = optimise(raw, kind, out)
        except Exception as exc:  # noqa: BLE001 - report and continue
            print(f"  ! {label}: {exc}")
            return False
        provenance.append(
            {
                "file": str(out.relative_to(REPO)),
                "source": url,
                "original_name": label,
                "bytes": size,
                "pixels": f"{w}x{h}",
                "credit": "Game artwork (c) HoYoverse / COGNOSPHERE, via public asset mirror",
            }
        )
        print(f"  + {out.relative_to(REPO)}  {size // 1024} KB  {w}x{h}")
        return True

    # the Traveler pair has no entry in the avatar index: the game ships the two
    # player models under these fixed icon names
    TRAVELER_ICONS = {"Aether": "UI_AvatarIcon_PlayerBoy", "Lumine": "UI_AvatarIcon_PlayerGirl"}

    print("character portraits")
    for cid in wanted_ids:
        name = id_to_name.get(cid, cid)
        entry = avatars_by_name.get(name)
        icon = entry["icon"] if entry else TRAVELER_ICONS.get(name)
        if not icon:
            missing["portraits"].append(name)
            continue
        out = ASSETS / "character-portraits" / f"{cid}.webp"
        if grab(YATTA.format(icon), "portrait", out, name):
            manifest["portraits"][cid] = f"./assets/character-portraits/{cid}.webp"

    print("splash art (the five on record only)")
    for cid in main_ids:
        name = id_to_name.get(cid, cid)
        icon = f"UI_Gacha_AvatarImg_{name.replace(' ', '')}"
        out = ASSETS / "character-splash-art" / f"{cid}.webp"
        if grab(ENKA.format(icon), "splash", out, name):
            manifest["splash"][cid] = f"./assets/character-splash-art/{cid}.webp"
        else:
            missing["splash"].append(name)

    print("weapon icons")
    for name in sorted(weapon_names):
        entry = weapons_by_name.get(name)
        if not entry:
            missing["weapons"].append(name)
            continue
        out = ASSETS / "weapon-icons" / f"{slug(name)}.webp"
        if grab(YATTA.format(entry["icon"]), "weapon", out, name):
            manifest["weapons"][name] = f"./assets/weapon-icons/{slug(name)}.webp"

    print("artifact set icons")
    for name in sorted(set_names):
        entry = relics_by_name.get(name)
        if not entry:
            missing["artifacts"].append(name)
            continue
        out = ASSETS / "artifact-set-icons" / f"{slug(name)}.webp"
        if grab(ENKA.format(entry["icon"]), "artifact", out, name):
            manifest["artifacts"][name] = f"./assets/artifact-set-icons/{slug(name)}.webp"

    print("element icons")
    for element in ELEMENTS:
        try:
            payload = json.loads(fetch(FANDOM_API.format(element)))
            pages = payload["query"]["pages"]
            url = next(iter(pages.values()))["imageinfo"][0]["url"]
            raw = fetch(url)
        except Exception as exc:  # noqa: BLE001
            print(f"  ! {element}: {exc}")
            missing["elements"].append(element)
            continue
        out = ASSETS / "element-icons" / f"{element.lower()}.svg"
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_bytes(raw)
        provenance.append(
            {
                "file": str(out.relative_to(REPO)),
                "source": url,
                "original_name": f"File:Element {element}.svg",
                "bytes": out.stat().st_size,
                "pixels": "vector",
                "credit": "Element glyph, Genshin Impact Wiki (genshin-impact.fandom.com), CC BY-SA",
            }
        )
        print(f"  + {out.relative_to(REPO)}  {out.stat().st_size // 1024} KB")
        manifest["elements"][element] = f"./assets/element-icons/{element.lower()}.svg"

    manifest["missing"] = missing
    lines = [
        "// artwork-manifest.js — every bundled image, keyed the way the views ask",
        "// for it. Generated by tools/fetch-artwork-assets.py; do not edit by hand.",
        "// Source URLs and credits for each file: assets/asset-source-map.json",
        "",
    ]
    for key, export in (
        ("portraits", "characterPortraits"),
        ("splash", "characterSplashArt"),
        ("weapons", "weaponIcons"),
        ("artifacts", "artifactSetIcons"),
        ("elements", "elementIcons"),
    ):
        lines.append(f"export const {export} = {json.dumps(manifest[key], indent=1, ensure_ascii=False)};")
        lines.append("")
    lines.append(f"export const missingArtwork = {json.dumps(missing, indent=1, ensure_ascii=False)};")
    lines.append("")
    (DATA / "artwork-manifest.js").write_text("\n".join(lines), encoding="utf-8")

    (ASSETS / "asset-source-map.json").write_text(
        json.dumps(provenance, indent=1, ensure_ascii=False) + "\n", encoding="utf-8"
    )

    total = sum(p["bytes"] for p in provenance)
    print(f"\n{len(provenance)} files, {total / 1024:.0f} KB total")
    if any(missing.values()):
        print("missing:", json.dumps(missing, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
