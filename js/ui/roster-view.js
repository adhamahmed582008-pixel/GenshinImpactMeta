import { t, term } from "../i18n/translation.js";
import { el, append, clear } from "../utils/dom-builders.js";
import { debounce } from "../utils/browser-storage-and-time.js";
import { pad2 } from "../utils/text-formatters.js";
import { elementVar, monogram, elementBadge, weaponBadge, starsLine } from "./character-badges-and-monograms.js";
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

  function pillGroup(container, values, current, onPick, renderLabel, dotFor = null, labelKey = null) {
    clear(container);
    if (labelKey) container.append(el("span.filter-group__label", { text: t(labelKey) }));
    const makePill = (value, label, dot) => el("button.pill" + (current === value ? ".is-active" : ""), {
      type: "button",
      "aria-pressed": current === value ? "true" : "false",
      onclick: () => onPick(value)
    }, [
      dot ? el("span.pill__dot", { style: { "--dot": dot } }) : null,
      el("span", { text: label })
    ]);
    container.append(makePill("all", t("roster.all")));
    values.forEach((v) => container.append(makePill(v, renderLabel(v), dotFor ? dotFor(v) : null)));
  }

  function renderFilters() {
    pillGroup(elementEl, elements, state.element, (v) => { state.element = v; renderFilters(); render(); },
      (v) => term("element", v), (v) => elementVar(v), "roster.filterElement");
    pillGroup(weaponEl, weapons, state.weapon, (v) => { state.weapon = v; renderFilters(); render(); },
      (v) => term("weapon", v), null, "roster.filterWeapon");
  }

  function matches(character) {
    if (state.element !== "all" && character.element !== state.element) return false;
    if (state.weapon !== "all" && character.weapon !== state.weapon) return false;
    const q = state.query.trim().toLowerCase();
    if (!q) return true;
    return (searchIndex.get(character.id) || "").includes(q);
  }

  function card(character, index) {
    const books = character.talentBooks;
    return el("button.card", {
      type: "button",
      style: { "--el": elementVar(character.element) },
      "aria-label": `${character.name} — ${t("roster.open")}`,
      onclick: () => onOpen(character.id)
    }, [
      el("div.card__top", {}, [
        monogram(character, { index: pad2(index + 1) }),
        el("div.card__id", {}, [
          el("h2.card__name", { text: character.name }),
          el("p.card__title", { text: character.title || "" }),
          el("div.card__meta", {}, [
            elementBadge(character.element),
            weaponBadge(character.weapon),
            starsLine(character)
          ])
        ])
      ]),
      el("dl.card__rows", {}, [
        row(t("card.region"), character.region || "—"),
        row(t("card.books"), books ? `${books.set}` : "—"),
        row(t("card.bestSet"), character.build?.artifacts?.[0]?.sets?.[0] || "—"),
        row(t("card.released"), character.released || "—")
      ]),
      el("div.chips", {}, (books?.days || []).map((day) =>
        el("span.chip.chip--day", { text: term("day.short", day) })
      ))
    ]);
  }

  function row(label, value) {
    return el("div.card__row", {}, [
      el("dt", { text: label }),
      el("dd", { text: value })
    ]);
  }

  function render() {
    const visible = characters.filter(matches);
    clear(gridEl);
    visible.forEach((c, i) => gridEl.append(card(c, characters.indexOf(c) === -1 ? i : characters.indexOf(c))));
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
