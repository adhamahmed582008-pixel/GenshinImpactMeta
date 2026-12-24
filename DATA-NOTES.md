# Data notes

Everything in `js/data/` is generated from source files, not typed by hand. This page records
where each number came from, what is complete, and what is still open.

## Snapshot

- Game version: **7.3 "The World She Loves"**, live since 2026-12-16.
- Data snapshot date: **2026-12-24**.
- Roster in the app: **five characters** — Flins, Mitya, Varka, Wriothesley, Neuvillette.
- The wider game roster (128 entries = 124 characters + Traveler and Manekin pairs) is kept as a
  light index in `js/data/roster-index.js` so team slots and lore edges can name people who do
  not have a dossier yet.

## Sources

| What | Source | How it was read |
| --- | --- | --- |
| Patch name, date, new characters, new artifacts, new reactions | Official 7.3 update page, <https://genshin.hoyoverse.com/en/news/detail/168359> | fetched 2026-12-24 |
| Character identity, ascension materials, talent materials, talent names | genshin-db v7.3 (package 5.2.18, "Genshin Impact v7.3 JSON data", game-file derived) | raw JSON |
| Talent book sets, domains, entrances, days | genshin-db v7.3 (`materials`, `domains`) | raw JSON |
| Artifact sets and set bonuses | genshin-db v7.3 (`artifacts`) | raw JSON |
| Weapons, base ATK, substat, R1 passive | genshin-db v7.3 (`weapons`) | raw JSON |
| Release dates | Genshin wiki roster page (fextralife), last edited 2026-12-18 | parsed from the roster table |
| Builds, talent priority, teams, rotations | Keqing Mains quick guides (123 guides fetched) | parsed; each character keeps its guide's own "updated for" version |
| Mitya's build and teams | Mobalytics build guide, 2026-12-21 (KQM has no guide for him yet; their TCL page says findings are not added) | transcribed by hand into `overrides.json` |
| Lore mention edges | genshin-db v7.3 (`voiceovers`), in-game "About X" lines | parsed, line text kept |
| Character portraits, splash art, weapon icons, artifact set icons | gi.yatta.moe asset mirror (internal icon names from its public avatar / weapon / reliquary indexes); artifact set icons come from enka.network, which carries the relic icons yatta does not | downloaded, alpha-trimmed, downscaled to WebP |
| Element glyphs | Genshin Impact Wiki (genshin-impact.fandom.com), `File:Element <Name>.svg` | downloaded as SVG |

## Coverage for the five

| Character | Identity + materials | Build | Teams |
| --- | --- | --- | --- |
| Flins | complete | verified (KQM, Luna VI) | 1 archetype, 6 comps, 8 rotations |
| Varka | complete | verified (KQM, 7.1) | 1 archetype, 6 comps, 8 rotations |
| Wriothesley | complete | verified (KQM, 7.0) | 4 archetypes, 15 comps, 19 rotations |
| Neuvillette | complete | verified (KQM, Luna IV) | 6 archetypes, 29 comps, 45 rotations |
| Mitya | complete | verified (Mobalytics, 2026-12-21) | 2 archetypes, 2 comps, 2 rotations |

Lore graph: 48 nodes (28 characters, 15 factions, 5 regions) and 102 edges, of which 46 are
`mentioned_by` edges taken from real voice lines, each carrying the line text.

## What is deliberately absent

- **Quest and event nodes.** No reachable source verifies quest participation per character (the
  Genshin wiki blocks automated reads). Rather than invent "appeared in" edges, the graph ships
  character, faction and region nodes plus mention edges, and `meta.questNodes` is 0.
- **Portraits.** The dataset has no images. The app draws a typographic monogram per character.
- **Anything after 2026-12-24.** Nothing later exists in this snapshot.
- **Guessed builds.** If a character had no source, the build block stays empty and the UI marks
  it `needs_update` instead of filling it in.

## Regenerating

The generators live in `tools/` and read two inputs: the genshin-db v7.3 JSON (characters,
talents, materials, artifacts, weapons, domains, voiceovers) and `kqm-extracted.json`, the parsed
Keqing Mains output.

```bash
python3 tools/parse-keqing-mains-guides.py            # rebuild kqm-extracted.json from the saved guide pages
python3 tools/generate-data-modules.py                # character-dossiers.js, talent-book-domains.js,
                                                      # artifact-sets.js, weapons.js, roster-index.js
python3 tools/generate-team-compositions-module.py    # team-compositions.js
python3 tools/generate-lore-graph-module.py           # lore-graph.js
```

`active.json` lists which characters get full dossiers. Add an id there and rerun the three
`gen_*` scripts to widen the app; `overrides.json` holds hand-transcribed builds for characters
with no Keqing Mains guide, each with its own source and date.

## Artwork

Every one of the 126 playable characters has a portrait (124 characters plus the two
Travelers; the Manekin pair is a Traveler outfit and is not listed as a character).
The roster view shows all of them; only the five on record carry build data.

Portraits cover every character the app shows: the five on record, everyone named in a
team composition, and every character node in the lore network (28 characters, all with
a portrait). coverage

| Kind | Files | Source | Missing |
| --- | --- | --- | --- |
| Character portraits | 56 (the five plus every character named in a team comp) | yatta | none |
| Splash art | 5 (the five on record) | enka | none |
| Element glyphs | 7 | Genshin wiki, SVG | none |
| Weapon icons | 49 (every weapon named in a build row) | yatta | none |
| Artifact set icons | 14 (every set named in a build row) | enka | none |

All 131 files are WebP except the element glyphs, 2.4 MB together. `assets/asset-source-map.json`
holds the source URL, original name, final size and pixel size for each one.
`tools/fetch-artwork-assets.py` rebuilds the whole set; re-running skips files that already
exist, and `FORCE_REFETCH=1` re-downloads.


## Talent order

Every dossier carries `talentOrder` (groups of talent keys, best first, equal talents in the
same group) and `talentUnranked` (talents the source does not rank). It is parsed from the
Keqing Mains talent priority line with character level and "level 90" removed, because the
comparison assumes level 90 and only the three talents are ranked. Characters whose source
gives no talent line are marked unranked rather than given an invented order.


## Build source fallback

17 Keqing Mains pages could not be fetched (the site returns 403 to a plain request and
nothing to the page fetcher). 15 of those characters now take their artifact and weapon
lists from genshin.gg; the two Travelers have no build page on that source either and are
marked as gaps on the page. Every dossier names the source its rows came from.
