import { t, term } from "../i18n/translation.js";
import { el, append, clear } from "../utils/dom-builders.js";
import { debounce } from "../utils/browser-storage-and-time.js";
import { pad2 } from "../utils/text-formatters.js";
import {
  elementVar, elementStyle, monogram, elementBadge, weaponBadge, starsLine
} from "./character-badges-and-monograms.js";
import { portraitImage, splashImage, splashFocus, elementIcon, artifactIcon } from "./artwork-images.js";
// Roster view: search, element and weapon filters, and the card grid.

export function createRoster(ctx) {
  const { characters, gridEl, searchEl, elementEl, weaponEl, emptyEl, metaEl, resetEl, onOpen } = ctx;

  const state = { query: "", element: "all", weapon: "all" };

  const elements = [...new Set(characters.map((c) => c.element))];
  const weapons = [...new Set(characters.map((c) => c.weapon))];

  const searchIndex = new Map(
    characters.map((c) => [
      c.id,
      [
        c.name, c.title, c.element, c.weapon, c.region, c.affiliation, c.released,
        c.talentBooks?.set, c.talentBooks?.domain, c.ascension?.localSpecialty,
        c.ascension?.worldBoss, c.ascension?.gem, c.talents?.normal, c.talents?.skill, c.talents?.burst,
        ...(c.ascension?.common || [])
      ].filter(Boolean).join(" ").toLowerCase()
    ])
  );

  // One filter row: an "all" pill followed by one pill per value.
  function pillGroup(container, values, current, onPick, { labelKey, labelFor, dotFor, iconFor }) {
    clear(container);
    if (labelKey) container.append(el("span.filter-group__label", { text: t(labelKey) }));

    function pill(value, label, dot, icon) {
      return el(
        "button.pill" + (icon ? ".pill--icon" : "") + (current === value ? ".is-active" : ""),
        {
          type: "button",
          "aria-pressed": current === value ? "true" : "false",
          style: dot ? { "--dot": dot } : {},
          onclick: () => onPick(value)
        },
        [
          icon || null,
          dot ? el("span.pill__dot", { style: { "--dot": dot } }) : null,
          el("span", { text: label })
        ]
      );
    }

    container.append(pill("all", t("roster.all")));
    for (const value of values) {
      container.append(pill(
        value,
        labelFor(value),
        dotFor ? dotFor(value) : null,
        iconFor ? iconFor(value) : null
      ));
    }
  }

  function renderFilters() {
    pillGroup(elementEl, elements, state.element, (v) => { state.element = v; renderFilters(); render(); }, {
      labelKey: "roster.filterElement",
      labelFor: (v) => term("element", v),
      dotFor: (v) => elementVar(v),
      iconFor: (v) => elementIcon(v, { className: "pill__el-icon" })
    });
    pillGroup(weaponEl, weapons, state.weapon, (v) => { state.weapon = v; renderFilters(); render(); }, {
      labelKey: "roster.filterWeapon",
      labelFor: (v) => term("weapon", v)
    });
  }

  function matches(character) {
    if (state.element !== "all" && character.element !== state.element) return false;
    if (state.weapon !== "all" && character.weapon !== state.weapon) return false;
    const q = state.query.trim().toLowerCase();
    if (!q) return true;
    return (searchIndex.get(character.id) || "").includes(q);
  }

  // A card says so when there is no build behind it, rather than just leaving
  // the row out.
  function hasBuild(character) {
    return Boolean(character.build?.artifacts?.length || character.build?.weapons?.length);
  }

  function dayChips(books) {
    if (!books?.days?.length) return null;
    return el("div.chips", {}, books.days.map((day) =>
      el("span.chip.chip--day", { text: term("day.short", day) })
    ));
  }

  function card(character, index) {
    const books = character.talentBooks;
    const bestSet = character.build?.artifacts?.[0]?.sets?.[0] || null;
    const splash = splashImage(character, {
      className: "char-card__splash",
      loading: "lazy",
      style: { objectPosition: splashFocus(character.id) }
    });
    const portrait = splash || portraitImage(character, { className: "char-card__portrait" });
    const hasDossier = character.hasDossier !== false;

    const art = el("div.char-card__art", {}, [
      portrait || monogram(character, { index: pad2(index + 1) }),
      el("span.char-card__el", {}, [elementIcon(character.element, { className: "badge__icon" })]),
      el("span.char-card__index", { text: pad2(index + 1) }),
      starsLine(character, { variant: "art" })
    ]);

    const rows = [
      character.region ? row(t("card.region"), character.region) : null,
      books ? row(t("card.books"), books.set) : null,
      bestSet ? row(t("card.bestSet"), bestSet, artifactIcon(bestSet, { className: "card__row-icon" })) : null,
      character.released ? row(t("card.released"), character.released) : null
    ].filter(Boolean);

    const body = [
      art,
      el("div.char-card__head", {}, [
        el("h2.char-card__name", { text: character.name }),
        el("p.char-card__title", { text: character.title || "" }),
        el("div.char-card__meta", {}, [
          elementBadge(character.element),
          weaponBadge(character.weapon)
        ])
      ]),
      el("dl.card__rows", {}, rows),
      dayChips(books),
      hasBuild(character) ? null : el("p.card__note", { text: t("roster.noBuild") })
    ];

    // a card without a dossier is not a link: there is nothing behind it yet
    if (!hasDossier) {
      return el("div.char-card.is-stub", {
        style: elementStyle(character.element),
        "aria-label": character.name
      }, body);
    }

    return el("button.char-card", {
      type: "button",
      style: elementStyle(character.element),
      "aria-label": `${character.name} — ${t("roster.open")}`,
      onclick: () => onOpen(character.id)
    }, body);
  }

  function row(label, value, icon = null) {
    return el("div.card__row", {}, [
      el("dt", { text: label }),
      el("dd", {}, [icon, el("span", { text: value })])
    ]);
  }

  function render() {
    const visible = characters.filter(matches);
    clear(gridEl);
    visible.forEach((c) => {
      const absolute = characters.indexOf(c);
      gridEl.append(card(c, absolute === -1 ? 0 : absolute));
    });
    emptyEl.hidden = visible.length > 0;
    if (metaEl) {
      metaEl.textContent = t("roster.count", { shown: visible.length, total: characters.length });
    }
  }

  searchEl.addEventListener("input", debounce((event) => {
    state.query = event.target.value;
    render();
  }, 120));

  resetEl.addEventListener("click", () => {
    state.query = "";
    state.element = "all";
    state.weapon = "all";
    searchEl.value = "";
    renderFilters();
    render();
  });

  return {
    render() {
      renderFilters();
      render();
    },
    state
  };
}
