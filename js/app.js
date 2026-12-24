// app.js — router, view state, theme and locale switches, keyboard shortcuts.

import { characters, featuredIds, PATCH } from "./data/character-dossiers.js";
import { talentBookSets } from "./data/talent-book-domains.js";
import { teamsByCharacter } from "./data/team-compositions.js";
import { loreGraph } from "./data/lore-graph.js";
import { rosterIndex } from "./data/roster-index.js";
import { setLocale, getLocale, t, translateDom, toggleLocale } from "./i18n/translation.js";
import { createRoster } from "./ui/roster-view.js";
import { renderDossier } from "./ui/dossier-view.js";
import { renderTeams } from "./ui/teams-view.js";
import { createDomains } from "./ui/domains-view.js";
import { createLoreNetwork } from "./ui/lore-graph-view.js";
import { createDailyGuess } from "./ui/daily-guess-view.js";
import { qs, qsa, el, append, clear } from "./utils/dom-builders.js";
import { store } from "./utils/browser-storage-and-time.js";
import { elementStyle } from "./ui/character-badges-and-monograms.js";
import { portraitImage } from "./ui/artwork-images.js";
import { playDossierEntrance } from "./ui/dossier-entrance-effect.js";


const VIEWS = ["roster", "dossier", "teams", "domains", "lore", "guess"];
const THEMES = ["night", "parchment"];
const DEFAULT_THEME = "night";
// older builds stored the two themes under these ids
const LEGACY_THEMES = { codex: "parchment", elemental: "night" };

const state = {
  view: "roster",
  characterId: featuredIds[0] || characters[0]?.id || null,
  theme: store.get("theme", DEFAULT_THEME),
  loreReady: false,
  travelerElement: "Anemo"
};

const dom = {
  views: {},
  navButtons: qsa(".viewnav__btn"),
  brandPatch: qs("#brand-patch"),
  langBtn: qs("#btn-lang"),
  langLabel: qs("#lang-label"),
  themeBtn: qs("#btn-theme"),
  themeLabel: qs("#theme-label"),
  themeGlyph: qs("#theme-glyph"),
  footerSource: qs("#footer-source"),
  roster: {
    gridEl: qs("#roster-grid"),
    searchEl: qs("#roster-search"),
    elementEl: qs("#filter-element"),
    weaponEl: qs("#filter-weapon"),
    emptyEl: qs("#roster-empty"),
    metaEl: qs("#roster-meta"),
    resetEl: qs("#roster-reset")
  },
  dossierBody: qs("#dossier-body"),
  guessBody: qs("#guess-body"),
  dossierSwitch: qs("#dossier-switch"),
  teamsBody: qs("#teams-body"),
  teamsSwitch: qs("#teams-switch"),
  domains: {
    bodyEl: qs("#domains-body"),
    metaEl: qs("#domains-meta"),
    dayEl: qs("#filter-day"),
    serverEl: qs("#server-select")
  },
  lore: {
    svg: qs("#lore-svg"),
    stage: qs("#lore-stage"),
    inspector: qs("#lore-inspector"),
    legendEl: qs("#lore-legend"),
    searchEl: qs("#lore-search"),
    resetEl: qs("#lore-reset"),
    metaEl: qs("#lore-meta")
  }
};

VIEWS.forEach((view) => {
  dom.views[view] = qs(`#view-${view}`);
});

/* ------------------------------------------------------------------ theme */
function syncThemeChrome() {
  const night = state.theme === "night";
  if (dom.themeLabel) dom.themeLabel.textContent = t(night ? "tool.themeNight" : "tool.themeParchment");
  if (dom.themeGlyph) dom.themeGlyph.textContent = night ? "◐" : "◑";
  dom.themeBtn?.setAttribute("aria-pressed", night ? "true" : "false");
}

function applyTheme(theme) {
  const resolved = LEGACY_THEMES[theme] || theme;
  const next = THEMES.includes(resolved) ? resolved : DEFAULT_THEME;
  document.documentElement.dataset.theme = next;
  state.theme = next;
  store.set("theme", next);
  syncThemeChrome();
}

/* ----------------------------------------------------------------- router */
function parseHash() {
  const raw = (location.hash || "#/roster").replace(/^#\/?/, "");
  const [view, param] = raw.split("/");
  return { view: VIEWS.includes(view) ? view : "roster", param: param || null };
}

// Read the hash and remember the character it names, when it names one. Ids are
// lowercase, so a hand-typed "#/dossier/Furina" still finds her.
function readHash() {
  const { view, param } = parseHash();
  const named = param && characters.find((c) => c.id.toLowerCase() === param.toLowerCase());
  if (named) state.characterId = named.id;
  return { view, param };
}

function setView(view, { push = true } = {}) {
  if (view !== "dossier") entranceCharacterId = null;
  state.view = view;
  dom.navButtons.forEach((btn) => {
    const active = btn.dataset.view === view;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-current", active ? "page" : "false");
  });
  VIEWS.forEach((name) => {
    dom.views[name].hidden = name !== view;
  });
  if (push && location.hash !== `#/${view}`) {
    history.replaceState(null, "", `#/${view}`);
  }
  renderView();
}

function goTo(view, param = null) {
  const hash = param ? `#/${view}/${param}` : `#/${view}`;
  if (location.hash === hash) {
    setView(view);
    return;
  }
  location.hash = hash;
}

// The character a view opens on. A link that names one wins; otherwise start
// with a featured character, which always has a build and teams, rather than
// whichever character happens to sit first in the roster.
function currentCharacter() {
  return characters.find((c) => c.id === state.characterId)
    || characters.find((c) => featuredIds.includes(c.id))
    || characters[0];
}

/* ---------------------------------------------------------------- switches */
function characterSwitch(container, activeId, onPick) {
  clear(container);
  const shown = characters.filter((c) => featuredIds.includes(c.id) || c.id === activeId);
  shown.forEach((character) => {
    const avatar = portraitImage(character, { className: "pill__avatar" });
    container.append(el(
      "button.pill.pill--character" + (character.id === activeId ? ".is-active" : ""),
      {
        type: "button",
        "aria-pressed": character.id === activeId ? "true" : "false",
        style: elementStyle(character.element),
        onclick: () => onPick(character.id)
      },
      [avatar, el("span", { text: character.name })]
    ));
  });
}

/* ------------------------------------------------------------------ views */
// The roster view lists the whole playable roster; only the characters with a
// recorded dossier carry build data, the rest are marked as having none.
const NON_PLAYABLE = new Set(["manekin", "manekina"]);
const dossierById = new Map(characters.map((c) => [c.id, c]));
const fullRoster = rosterIndex
  .filter((c) => !NON_PLAYABLE.has(c.id))
  .map((c) => {
    const dossier = dossierById.get(c.id);
    if (!dossier) return { ...c, hasDossier: false };
    const status = dossier.build?.dataStatus;
    return { ...c, ...dossier, hasDossier: status !== "no_source" };
  });

const roster = createRoster({
  characters: fullRoster,
  ...dom.roster,
  onOpen: (id) => goTo("dossier", id)
});

const domains = createDomains({
  characters,
  sets: talentBookSets,
  ...dom.domains
});

const guess = createDailyGuess(dom.guessBody);

const lore = createLoreNetwork({
  graph: loreGraph,
  rosterIndex,
  ...dom.lore,
  onOpenCharacter: (id) => goTo("dossier", id)
});

// The entrance burst plays when the dossier opens or the character changes,
// not on every redraw (a language switch, a different Traveler element).
let entranceCharacterId = null;

function renderDossierView() {
  const character = currentCharacter();
  if (!character) return;
  characterSwitch(dom.dossierSwitch, character.id, (id) => goTo("dossier", id));
  clear(dom.dossierBody);
  const sheet = renderDossier(character, {
    characters,
    onSelect: (id) => goTo("dossier", id),
    travelerElement: state.travelerElement,
    onTravelerElement: (element) => {
      state.travelerElement = element;
      renderDossierView();
    }
  });
  dom.dossierBody.append(sheet);

  if (state.view === "dossier" && character.id !== entranceCharacterId) {
    entranceCharacterId = character.id;
    playDossierEntrance(sheet, character);
  }
}

function renderTeamsView() {
  const character = currentCharacter();
  if (!character) return;
  characterSwitch(dom.teamsSwitch, character.id, (id) => goTo("teams", id));
  clear(dom.teamsBody);
  dom.teamsBody.append(renderTeams(character, {
    teamsByCharacter,
    rosterIndex,
    onSelectCharacter: (id) => goTo("dossier", id)
  }));
}

function renderLoreView() {
  if (!state.loreReady) {
    lore.render();
    state.loreReady = true;
  }
  if (dom.lore.metaEl) {
    dom.lore.metaEl.textContent = t("lore.meta", {
      nodes: loreGraph.nodes.length,
      edges: loreGraph.edges.length
    });
  }
}

function renderView() {
  switch (state.view) {
    case "roster": roster.render(); break;
    case "dossier": renderDossierView(); break;
    case "teams": renderTeamsView(); break;
    case "domains": domains.render(); break;
    case "lore": renderLoreView(); break;
    case "guess": guess.render(); break;
    default: break;
  }
}

/* ------------------------------------------------------------------- boot */
function paintChrome() {
  if (dom.brandPatch) {
    dom.brandPatch.textContent = `v${PATCH.patch} · ${PATCH.patchName}`;
  }
  if (dom.footerSource) {
    dom.footerSource.textContent = t("footer.source", {
      date: PATCH.snapshot,
      patch: PATCH.patch,
      name: PATCH.patchName,
      source: PATCH.source
    });
  }
  if (dom.langLabel) dom.langLabel.textContent = getLocale() === "ar" ? "ع" : "EN";
  syncThemeChrome();
}

function boot() {
  // ?lang=ar and ?theme=elemental let a link carry its own presentation
  const params = new URLSearchParams(location.search);
  const langParam = params.get("lang");
  const themeParam = params.get("theme");
  if (langParam) store.set("locale", langParam);
  if (themeParam) store.set("theme", themeParam);

  setLocale(store.get("locale", "en"), { silent: true });
  state.theme = store.get("theme", DEFAULT_THEME);
  applyTheme(state.theme);

  const { view } = readHash();
  state.view = view;

  paintChrome();
  setView(view, { push: false });

  // the loading screen comes down as soon as there is something to look at
  document.documentElement.dataset.appReady = "true";
  if (typeof window.__bootDone === "function") window.__bootDone();
}

/* ---------------------------------------------------------------- controls */
dom.navButtons.forEach((btn) => {
  btn.addEventListener("click", () => goTo(btn.dataset.view));
});

dom.themeBtn.addEventListener("click", () => {
  applyTheme(state.theme === "night" ? "parchment" : "night");
});

// toggleLocale fires "localechange", and the listener below redraws the page,
// so this only has to remember the choice and let the lore view rebuild.
dom.langBtn.addEventListener("click", () => {
  state.loreReady = false;
  store.set("locale", toggleLocale());
});

window.addEventListener("hashchange", () => {
  const { view, param } = readHash();
  if (view !== state.view || param) setView(view, { push: false });
});

document.addEventListener("localechange", () => {
  paintChrome();
  renderView();
});

document.addEventListener("keydown", (event) => {
  const target = event.target;
  const typing = target instanceof HTMLElement
    && (target.tagName === "INPUT" || target.tagName === "SELECT" || target.tagName === "TEXTAREA");

  if (event.key === "Escape") {
    const inspector = dom.lore.inspector;
    if (inspector && !inspector.hidden) {
      inspector.hidden = true;
    }
    if (typing) target.blur();
    return;
  }

  if (typing || event.metaKey || event.ctrlKey || event.altKey) return;

  const index = Number(event.key);
  if (index >= 1 && index <= VIEWS.length) {
    goTo(VIEWS[index - 1]);
    return;
  }
  if (event.key === "/") {
    event.preventDefault();
    const field = state.view === "lore" ? dom.lore.searchEl : dom.roster.searchEl;
    field?.focus();
    return;
  }
  if (event.key.toLowerCase() === "t") {
    dom.themeBtn.click();
    return;
  }
  if (event.key.toLowerCase() === "l") {
    dom.langBtn.click();
  }
});

boot();
