# Genshin Impact Meta

A small, fast, framework-free web app that reads five Genshin Impact characters as **meta**:
builds, artifact and weapon picks, team compositions, rotation order, the talent-book
domain calendar, and a lore network built from real in-game voice lines.

- Five views: **Roster**, **Dossier**, **Teams**, **Domains**, **Lore network**.
- Real artwork bundled locally: character portraits and splash art, element glyphs, weapon and
  artifact-set icons (2.4 MB, all downscaled to WebP, all paths relative).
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

## Run it locally

ES modules need a real server; opening `index.html` from the file system will not work.

```bash
# Python (already installed on macOS and most Linux)
python3 -m http.server 8000
# then open http://localhost:8000
```

Any of these work just as well:

```bash
npx serve .            # Node
php -S localhost:8000  # PHP
```

Or open the folder in VS Code and use the **Live Server** extension.

---

## Deploy it for free

### GitHub Pages (recommended, same place as the code)

1. Push the project to a public repo on GitHub.
2. In the repo, open **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to `Deploy from a branch`.
4. Pick the `main` branch and the `/ (root)` folder, then **Save**.
5. Wait about a minute. The site appears at
   `https://<your-username>.github.io/<repo-name>/`.

Every later push to `main` updates the live site automatically. All paths in the app are
relative, so it works from a subfolder without any configuration. The `.nojekyll` file in the
repo stops GitHub from running Jekyll over the `js/` and `css/` folders.

### Netlify Drop (no account needed to try)

1. Go to <https://app.netlify.com/drop>.
2. Drag the whole project folder onto the page.
3. You get a live URL in seconds. Create a free account to keep it.

### Vercel

1. <https://vercel.com/new> → import the repo.
2. Framework preset: **Other**. Build command: leave empty. Output directory: `.`.
3. Deploy.

### Cloudflare Pages

1. <https://pages.cloudflare.com> → **Create a project** → connect the repo.
2. Build command: leave empty. Build output directory: `/`.

---

## How to use it

| Action | How |
| --- | --- |
| Move between views | Top bar, or keys `1`–`5` |
| Open a dossier | Click any roster card, or a name in the lore inspector |
| Search | `/` focuses the search field |
| Switch language | The `EN / ع` button, or `L` |
| Switch theme | The theme button, or `T` |
| Link straight into a state | `?lang=ar&theme=parchment#/dossier` |

The chosen language, theme and server timezone are remembered in `localStorage`.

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
  cards-badges-and-monograms.css      roster cards with artwork, team slots, badges, section heads
  tables-steps-and-drawer.css         tables, chips, rotation step pills, empty states, drawer
  character-dossier.css               dossier rail and splash hero, talent priority, build rows
  talent-domains.css                  portrait stack and avatar chips on the book-schedule cards
  lore-graph.css                      graph stage, portrait layer, line switch, node inspector

js/
  app.js                              router, view state, shortcuts, theme and locale switches
  data/character-dossiers.js          every character dossier, with the parsed talent order (generated)
  data/team-compositions.js           comps and rotations (generated)
  data/talent-book-domains.js         book sets, domains, days (generated)
  data/artifact-sets.js               artifact sets and bonuses (generated)
  data/weapons.js                     weapons, base ATK, substat, R1 passive (generated)
  data/lore-graph.js                  nodes and mention edges (generated)
  data/roster-index.js                all 128 roster entries as a light index (generated)
  data/artwork-manifest.js            every bundled image path, keyed by character / item
  ui/roster-view.js                   search, filters, card grid
  ui/dossier-view.js                  the character dossier
  ui/teams-view.js                    archetypes, comps, rotations
  ui/domains-view.js                  schedule, today per server, who needs what, portraits per set
  ui/lore-graph-view.js               character-only force layout, lines on demand, inspector
  ui/artwork-images.js                the one place a view asks for a portrait or an icon
  ui/character-badges-and-monograms.js  element and weapon badges, stars, monogram fallback
  ui/section-headings.js              the ruled section head used by every long view
  i18n/english-strings.js             every English UI string
  i18n/arabic-strings.js              every Arabic UI string
  i18n/translation.js                 locale lookup, interpolation, DOM translation pass
  utils/dom-builders.js               query, create, clear, SVG helpers
  utils/browser-storage-and-time.js   localStorage wrapper, debounce, server clock
  utils/text-formatters.js            initials, star strings, zero padding, escaping

assets/
  character-portraits/                126 character busts, WebP, up to 300px
  character-splash-art/               the five on record, WebP, 1100px
  element-icons/                      the seven element glyphs, SVG
  weapon-icons/                       49 weapon icons, WebP, 160px
  artifact-set-icons/                 14 artifact set icons, WebP, 160px
  asset-source-map.json               source URL, size and credit for every image

tools/                                data generators and the asset fetcher (see DATA-NOTES.md)
docs/screenshots/                     the images used above
DATA-NOTES.md                         where every number came from, and what is missing
```

### Changing the look

`css/design-tokens.css` holds two complete themes: `night` (deep navy, gold rules, elemental
light — the shipped default) and `parchment` (warm paper and ink). Switch by changing the
`data-theme` attribute on `<html>`, or use the theme button. Every colour, including the seven
element colours and the artwork frames, is a token there. Nothing else needs to change.

### Build rows

Each artifact and weapon row carries a one-line plain summary written from that row's guide
note: shorthand expanded, parentheses dropped, cut at a clause boundary. Where the note does not
survive that cut as a sentence, the row ships with no summary rather than a broken one.

Artifact and weapon rows are ranked in the order the guide lists them and labelled in plain
words ("Best pick", "Second pick", "Also works"). The guide prose is not shipped or quoted;
the note column is the app's own one-line summary, and the dossier says so under the list.

## Build sources

Keqing Mains quick guides are the source for build data. Their pages sit behind a bot wall,
so the characters whose guide could not be read take their artifact and weapon lists from
genshin.gg instead (`tools/fetch-builds-from-genshin-gg.py`), and the dossier credits whichever
source that character's rows came from. Mitya is the one hand-transcribed character, credited
to Mobalytics.

## Artwork

Every image in `assets/` is fetched, trimmed and downscaled by one script:

```bash
python3 tools/fetch-artwork-assets.py      # needs network; skips files that already exist
FORCE_REFETCH=1 python3 tools/fetch-artwork-assets.py   # re-download everything
```

It reads the icon names from the yatta indexes, downloads from the public asset mirrors
(gi.yatta.moe, enka.network) and the element glyphs from the Genshin Impact Wiki, writes the
WebP files, then regenerates `js/data/artwork-manifest.js` and `assets/asset-source-map.json`.
A missing image never breaks a view: `ui/artwork-images.js` returns null and the card falls
back to the typographic monogram.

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

Fan project, not affiliated with or endorsed by HoYoverse. Genshin Impact, its characters,
item names, voice lines and artwork belong to HoYoverse / COGNOSPHERE. The artwork here is
bundled only to identify the characters and items the app talks about, and the source URL for
every file is recorded in `assets/asset-source-map.json`. If HoYoverse asks for it to come
down, delete the `assets/` folder: the app falls back to typographic monograms and still
works.
