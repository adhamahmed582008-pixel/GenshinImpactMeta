# Genshin Impact Meta

A small, fast, framework-free web app that reads five Genshin Impact characters as **meta**:
builds, artifact and weapon picks, team compositions, rotation order, the talent-book
domain calendar, and a lore network built from real in-game voice lines.

- Five views: **Roster**, **Dossier**, **Teams**, **Domains**, **Lore network**.
- **English and Arabic**, switchable in the top bar, with a full right-to-left layout.
- Data snapshot: **version 7.3 "The World She Loves"**, 2026-12-24.
- No build step, no dependencies, no framework. Plain HTML, CSS and ES modules.

## Screenshots

| View | What it shows |
| --- | --- |
| ![Roster](docs/screenshots/roster.jpg) | **Roster** — five cards with element, weapon, talent books and best set |
| ![Dossier](docs/screenshots/dossier.jpg) | **Dossier** — talent priority, artifact and weapon picks with reasons, ascension materials |
| ![Teams](docs/screenshots/teams.jpg) | **Teams** — archetypes, comps with swaps, rotations in order |
| ![Domains](docs/screenshots/domains.jpg) | **Domains** — the weekly book calendar, today per server, next chance for this roster |
| ![Lore](docs/screenshots/lore.jpg) | **Lore network** — characters, factions and regions joined by real voice lines |
| ![Arabic](docs/screenshots/roster-ar.jpg) | **Arabic** — the same app right-to-left |

---


## Project structure

Every file name says what the file holds.

```
index.html                            single entry point, semantic shells only

css/
  design-tokens.css                   colour, type, spacing, radii, both themes
  base-reset.css                      modern reset, focus rings, base typography
  page-layout-and-topbar.css          shell, top bar, view switcher, grids, breakpoints
  buttons-fields-and-pills.css        buttons, search field, server select, filter pills
  cards-badges-and-monograms.css      roster cards, typographic portraits, badges, section heads
  tables-steps-and-drawer.css         tables, chips, rotation step pills, empty states, drawer
  character-dossier.css               dossier rail, talent priority bars, material cards
  lore-graph.css                      graph stage, legend, node inspector

js/
  app.js                              router, view state, shortcuts, theme and locale switches
  data/character-dossiers.js          the five dossiers (generated)
  data/team-compositions.js           comps and rotations (generated)
  data/talent-book-domains.js         book sets, domains, days (generated)
  data/artifact-sets.js               artifact sets and bonuses (generated)
  data/weapons.js                     weapons, base ATK, substat, R1 passive (generated)
  data/lore-graph.js                  nodes and mention edges (generated)
  data/roster-index.js                all 128 characters as a light index (generated)
  ui/roster-view.js                   search, filters, card grid
  ui/dossier-view.js                  the character dossier
  ui/teams-view.js                    archetypes, comps, rotations
  ui/domains-view.js                  schedule, today per server, who needs what
  ui/lore-graph-view.js               force layout, pan and zoom, node inspector
  ui/character-badges-and-monograms.js  monogram, element and weapon badges, stars
  ui/section-headings.js              the ruled section head used by every long view
  i18n/english-strings.js             every English UI string
  i18n/arabic-strings.js              every Arabic UI string
  i18n/translation.js                 locale lookup, interpolation, DOM translation pass
  utils/dom-builders.js               query, create, clear, SVG helpers
  utils/browser-storage-and-time.js   localStorage wrapper, debounce, server clock
  utils/text-formatters.js            initials, star strings, zero padding, escaping

tools/                                data generators (see DATA-NOTES.md)
docs/screenshots/                     the images used above
DATA-NOTES.md                         where every number came from, and what is missing
```

### Changing the look

`css/design-tokens.css` holds two complete themes: `codex` (parchment manuscript, the shipped
default) and `elemental` (deep slate with louder elemental colour). Switch by changing the
`data-theme` attribute on `<html>`, or use the theme button. Nothing else needs to change.

### Adding characters

The data layer is built for a wider roster than the five shown:

1. Add the character's id to `tools/../active.json` (the list the generators read).
2. Rerun the generators described in `DATA-NOTES.md`.
3. The new dossier, teams, domain rows and lore nodes appear automatically.

`data/roster-index.js` already carries all 128 playable characters from 7.3, so team slots
and lore edges can name characters that do not have a dossier yet.

---

## Data and sources

- Character, material, talent-book, artifact and weapon data: **genshin-db v7.3** (game-file
  derived), cross-checked against the official 7.3 update page.
- Builds, team comps and rotations: **Keqing Mains** quick guides, with the guide's own
  "updated for" version stored per character. Mitya has no KQM guide yet, so his build and
  teams are transcribed from **Mobalytics** (2026-12-21) and labelled as such in the app.
- Lore edges: in-game "About X" voice lines, text included.
- Every character carries a `dataStatus` flag; anything unverified is marked in the UI
  rather than filled with a guess.

Full provenance, coverage counts and the regeneration steps are in **DATA-NOTES.md**.

---

## Notes

Fan project. Genshin Impact, its characters, item names and
voice lines belong to HoYoverse. No game art or assets are redistributed: portraits are
typographic monograms drawn in CSS.
