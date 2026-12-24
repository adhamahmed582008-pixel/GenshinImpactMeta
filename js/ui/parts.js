// Shared view pieces: monogram, badges, section headers, small formatters.

import { el } from "../utils/dom.js";
import { t, term } from "../i18n/index.js";
import { initials, stars } from "../utils/dom.js";

const ELEMENT_KEY = {
  Anemo: "anemo", Geo: "geo", Electro: "electro", Dendro: "dendro",
  Hydro: "hydro", Pyro: "pyro", Cryo: "cryo"
};

export function elementVar(element) {
  const key = ELEMENT_KEY[element] || "unknown";
  return `var(--el-${key})`;
}

/** Typographic stand-in for a portrait: initials inside an element-tinted plate. */
export function monogram(character, { index = null, variant = "" } = {}) {
  return el("div.monogram" + (variant ? "." + variant : ""), {
    style: { "--el": elementVar(character.element) },
    "aria-hidden": "true"
  }, [
    index != null ? el("span.monogram__index", { text: index }) : null,
    el("span.monogram__glyph", { text: initials(character.name) })
  ]);
}

export function elementBadge(element) {
  return el("span.badge.badge--element", {
    style: { "--el": elementVar(element) },
    text: term("element", element)
  });
}

export function weaponBadge(weapon) {
  return el("span.badge", { text: term("weapon", weapon) });
}

export function statusBadge(character) {
  const status = character.build?.dataStatus;
  if (status === "verified") {
    return el("span.badge.badge--status", { text: t("status.verified") });
  }
  return el("span.badge.badge--warn", { text: t("status.needsUpdate") });
}

export function sectionHead(titleKey, noteKey = null, extra = null) {
  return el("div.section__head", {}, [
    el("h2.section__title", { text: t(titleKey) }),
    extra || (noteKey ? el("span.section__note", { text: t(noteKey) }) : null)
  ]);
}

export function section(titleKey, children, { noteKey = null, extra = null, id = null } = {}) {
  return el("section.section", { id }, [
    sectionHead(titleKey, noteKey, extra),
    ...(Array.isArray(children) ? children : [children])
  ]);
}

export function starsLine(character) {
  return el("span.stars", { text: stars(character.rarity), style: { "--el": elementVar(character.element) } });
}

export function characterIndex(characters, id) {
  const i = characters.findIndex((c) => c.id === id);
  return i >= 0 ? String(i + 1).padStart(2, "0") : "";
}
