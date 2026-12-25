# Data notes

Everything in `js/data/` is generated from source files, not typed by hand. This page records
where each number came from, what is complete, and what is still open.

## Snapshot

- Game version: **7.3 "The World She Loves"**, live since 2026-12-16.
- Data snapshot date: **2026-12-24**.
- Roster in the app: **all 128 entries** — 124 characters plus the Traveler and the Manekin pair — each with a full profile.
- Teams are one small file per character in `js/data/teams/`, loaded only when that character's teams are opened.

## Sources

| What | Source | How it was read |
| --- | --- | --- |
| Patch name, date, new characters, new artifacts, new reactions | Official 7.3 update page, <https://genshin.hoyoverse.com/en/news/detail/168359> | fetched 2026-12-24 |
| Character identity, ascension materials, talent materials, talent names | genshin-db v7.3 (package 5.2.18, "Genshin Impact v7.3 JSON data", game-file derived) | raw JSON |
| Talent book sets, domains, entrances, days | genshin-db v7.3 (`materials`, `domains`) | raw JSON |
| Artifact sets and set bonuses | genshin-db v7.3 (`artifacts`) | raw JSON |
| Weapons, base ATK, substat, R1 passive | genshin-db v7.3 (`weapons`) | raw JSON |
| Release dates | Genshin wiki roster page (fextralife), last edited 2026-12-18 | parsed from the roster table |
| Builds, talent priority | Keqing Mains quick guides (123 guides fetched) | parsed; each character keeps its guide's own "updated for" version |
| Teams and rotations | Keqing Mains quick guides, read as markdown from the guide pages (123 guides, plus 38 long ones read in full) | parsed per archetype; 120 of 128 characters have teams |
| Mitya's build and teams | Mobalytics build guide, 2026-12-21 (KQM has no guide for him yet; their TCL page says findings are not added) | transcribed by hand into `overrides.json` |
| Lore mention edges | genshin-db v7.3 (`voiceovers`), in-game "About X" lines | parsed, line text kept |
| Voice lines for characters newer than genshin-db | Genshin Impact Wiki, each character's `<Name>/Voice-Overs` page | parsed from the line table; friendship requirements kept as the unlock badge |
| Character portraits, splash art, weapon icons, artifact set icons | gi.yatta.moe asset mirror (internal icon names from its public avatar / weapon / reliquary indexes); artifact set icons come from enka.network, which carries the relic icons yatta does not | downloaded, alpha-trimmed, downscaled to WebP |
| Element glyphs | Genshin Impact Wiki (genshin-impact.fandom.com), `File:Element <Name>.svg` | downloaded as SVG |

### What is still missing

- Teams: 8 characters have no team section we could read: Anastasya, Danica, Manekin, Manekina,
  Valeriy, Vesna, Xinyan and Lisa. Lisa's guide lists only slot templates with no comps; Xinyan
  and the six new Nod-Krai names have no Keqing Mains quick guide at all. Their teams view says
  so plainly instead of showing a made-up comp.
- Voice lines: 126 of 128 characters have them. The 29 that genshin-db does not cover yet come
  from the Genshin Impact Wiki. Manekin and Manekina have no wiki voice-over page, so their
  profile says there are none recorded.
- Builds: the six new Nod-Krai characters and the Traveler pair have no artifact or weapon rows;
  every other character has them.

## Coverage for the five

Every character's profile shows the same sections; a section with no source data says so instead
of showing an empty box. The five the site opens on:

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
- **Images inside the dataset.** The dataset carries none. Artwork is bundled separately (see
  Artwork below), and the monogram is only what a character with neither splash art nor portrait
  would fall back to.
- **Anything after 2026-12-24.** Nothing later exists in this snapshot.
- **Guessed builds.** If a character had no source, the build block stays empty and the UI marks
  it `needs_update` instead of filling it in.

## Regenerating

The generators are not part of this project and are not shipped with it. They read two inputs
outside the repo: the genshin-db v7.3 JSON (characters, talents, materials, artifacts, weapons,
domains, voiceovers) and `kqm-extracted.json`, the parsed Keqing Mains output. Their output is
committed here as plain ES modules, which is what the site loads.

To widen the app, add the character's id to the generator's `active.json`, rerun it, and commit
the regenerated `js/data/` files. `overrides.json` holds hand-transcribed builds for characters
with no Keqing Mains guide, each with its own source and date.

## Artwork

Every one of the 126 playable characters has a portrait (124 characters plus the two
Travelers; the Manekin pair is a Traveler outfit and is not listed as a character).
The roster view shows all of them; only the five on record carry build data.

Every character the app can show has a portrait: all 126 on the roster, everyone named in a
team composition, and every character node in the lore network. The Manekin pair is not a
playable character but a Traveler outfit, so it is left out of the roster and has no portrait.
A dossier uses splash art when the character has some and the portrait otherwise; only a
character with neither would show the typographic monogram.

| Kind | Files | Source | Missing |
| --- | --- | --- | --- |
| Character portraits | 126 (the whole roster) | yatta | none |
| Splash art | 5 (the five on record) | enka | none |
| Element glyphs | 7 | Genshin wiki, SVG | none |
| Weapon icons | 211 (every weapon named in a build row) | yatta | none |
| Artifact set icons | 48 (every set named in a build row) | enka | none |
| Material icons | 318 (every item in an ascension or talent cost) | yatta | none |

All 715 files are WebP except the element glyphs, 6.0 MB together. `assets/asset-source-map.json`
holds the source URL, original name, final size and pixel size for each one.
The whole set was rebuilt from the sources above; a rerun skips files that already
exist, and `FORCE_REFETCH=1` re-downloads.


## Daily guess

The game picks one character a day from the playable roster: the day number times 37, modulo the
roster size. 37 shares no factor with 126, so every character comes up before any repeats. It
reads only the names, so there is nothing here to get out of date; progress is kept in the
browser for that date alone, which means a reload keeps the same puzzle and a new one arrives at
local midnight.

## Voice lines

Every character's voice lines come from genshin-db v7.3 (package 5.2.18): friendship lines and the
in-battle lines, with the unlock condition where the data has one, in English as recorded. They
live one file per character in `js/data/voice-lines/`, with `index.js` holding the count for each,
so a profile loads only the character it shows. 97 of the 126 have lines in this snapshot; the
rest are newer than the voice line data, have no lines recorded, and their profile says so rather
than showing an empty list. Regenerate with `genshin-app-data/gen_voice_lines.js`.

## Entrance effect

The burst that plays when a dossier opens is drawn by the site itself in a canvas
(`js/ui/dossier-entrance-effect.js`), coloured by the character's element and shaped by a short
per-character table in `js/data/dossier-entrance-motifs.js`. It is art direction, not game data:
no game asset is used, and nothing in it is a claim about how a burst behaves in the game. Readers
whose system asks for reduced motion get a soft glow and nothing moving.

## Materials calculator

Every dossier carries the full cost tables from genshin-db v7.3: six ascension stages and nine
talent steps, each a list of item id and count. The calculator on the dossier adds up the
ascension stages still ahead of the level you set, plus the talent steps between each talent's
current level and the target. It counts Mora and items for ascensions and talent levels only;
levelling the character and its weapons is not in these tables, and the block says so on screen.

The 318 material icons in `assets/material-icons/` are one WebP per item id that appears in those
tables, from the same yatta mirror as the rest of the artwork, each recorded in
`assets/asset-source-map.json`.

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

## Generators

The data files are committed as ES modules. The generator scripts are not part of the
project and are not shipped with it; the site is HTML, CSS and vanilla JavaScript only.

## Page background and link preview

`assets/page-background-night.jpg` is drawn by a script, not a photograph or a stock image:
a deep navy field with a gold vision wheel cut off by the top right corner, a thin constellation
web, one cold light shaft from the top left and a vignette over it. `css/design-tokens.css`
places it under the vignette and grain; the parchment theme has no picture layer.

The link preview is text only: `index.html` carries the title and description in the plain
description tag and in the Open Graph and Twitter tags, with `twitter:card` set to `summary`.
There is deliberately no preview image, so no `og:image` and no `twitter:image`.
