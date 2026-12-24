# Genshin Impact Meta

A framework-free web app that reads Genshin Impact characters as meta: builds, artifact and
weapon picks, team compositions, rotation order, the talent-book domain calendar, and a lore
network built from real in-game voice lines, plus a daily character guessing game.

- Six views: **Characters**, **Profile**, **Teams**, **Domains**, **Lore network**, **Daily guess**.
- **English and Arabic**, switchable in the top bar, with a full right-to-left layout.
- Data snapshot: **7.3 "The World She Loves"**, 2026-12-24.
- No build step, no dependencies. Plain HTML, CSS and ES modules, artwork bundled locally.

Screenshots of every view are in `docs/screenshots/`.

## Run it locally

ES modules need a real server; opening `index.html` from the file system will not work.

```bash
python3 -m http.server 8000   # any static file server works
# then open http://localhost:8000
```

## Deployment

Live at <https://adhamahmed582008-pixel.github.io/GenshinImpactMeta/>, served by GitHub Pages
from the `main` branch, root folder. Every push to `main` updates it; Pages takes about half a
minute to pick a push up. All paths are relative, so it also works from a subfolder or any other
static host (Netlify, Vercel, Cloudflare Pages) with no build command. `.nojekyll` stops GitHub
from running Jekyll over `js/` and `css/`.

## Where the data comes from

- Character identity, ascension and talent materials, artifact sets, weapons, talent-book
  domains: **genshin-db v7.3** (game-file derived), cross-checked against the official 7.3
  update page.
- Builds, team comps and rotations: **Keqing Mains** quick guides; characters whose guide could
  not be read take their artifact and weapon lists from **genshin.gg**; Mitya is transcribed
  from **Mobalytics**. Each dossier names the source its rows came from.
- Lore edges and every character's voice lines: **genshin-db v7.3** voice line data, in English
  as recorded. Characters newer than that data have none, and their page says so.
- Artwork: gi.yatta.moe and enka.network asset mirrors, element glyphs from the Genshin Impact
  Wiki. Every file's source URL is in `assets/asset-source-map.json`.

Every character carries a `dataStatus` flag: anything unverified is marked in the UI rather
than filled with a guess. Full provenance, coverage counts and known gaps are in
**[DATA-NOTES.md](DATA-NOTES.md)**.

---

Fan project, not affiliated with or endorsed by HoYoverse. Genshin Impact, its characters,
item names, voice lines and artwork belong to HoYoverse / COGNOSPHERE, and the artwork here is
bundled only to identify what the app talks about. If HoYoverse asks for it to come down,
delete `assets/`: the app falls back to typographic monograms and still works.
