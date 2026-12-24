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
| Link straight into a state | `?lang=ar&theme=elemental#/dossier` |

The chosen language, theme and server timezone are remembered in `localStorage`.

---

## Project structure

```
index.html                 single entry point, semantic shells only
css/
  tokens.css               design tokens + both themes (the only file to touch for a new look)
  reset.css                modern reset and focus rules
  layout.css               top bar, view switcher, grids, responsive rules
  components.css           cards, pills, fields, badges, chips, steps, tables
  character-sheet.css      dossier rail, talent priority bars, materials
  lore-network.css         graph stage, legend, node inspector
js/
  app.js                   router, view state, shortcuts, theme and locale switches
  data/characters.js       the five dossiers (generated)
  data/teams.js            comps and rotations (generated)
  data/domains.js          talent book sets, domains, days (generated)
  data/artifacts.js        artifact sets and bonuses (generated)
  data/weapons.js          weapons, base ATK, substat, R1 passive (generated)
  data/lore-graph.js       nodes and mention edges (generated)
  data/roster-index.js     all 128 characters as a light index, for cross-references
  ui/roster.js             search, filters, cards
  ui/character-sheet.js    the dossier view
  ui/teams.js              archetypes, comps, rotations
  ui/domains.js            schedule, today per server, who needs what
  ui/lore-network.js       force layout, pan/zoom, inspector
  ui/parts.js              shared pieces: monogram, badges, section heads
  i18n/en.js, ar.js        every UI string, both languages
  i18n/index.js            locale lookup and the DOM translation pass
  utils/dom.js             small DOM helpers, storage, date helpers
tools/                     data generators (see DATA-NOTES.md)
DATA-NOTES.md              where every number came from, and what is missing
```

### Changing the look

`css/tokens.css` holds two complete themes: `codex` (parchment manuscript, the shipped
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
