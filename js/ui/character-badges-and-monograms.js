// character-badges-and-monograms.js — element and weapon badges, rarity
// stars, the element colour variables, and the typographic monogram used when
// a character has no bundled portrait.

import { el } from "../utils/dom-builders.js";
import { t, term } from "../i18n/translation.js";
import { initials, stars } from "../utils/text-formatters.js";
import { elementIcon } from "./artwork-images.js";

const ELEMENT_KEY = {
  Anemo: "anemo", Geo: "geo", Electro: "electro", Dendro: "dendro",
  Hydro: "hydro", Pyro: "pyro", Cryo: "cryo"
};

export function elementVar(element) {
  const key = ELEMENT_KEY[element] || "unknown";
  return `var(--el-${key})`;
}

/** The soft version of the same colour, for glows behind artwork. */
export function elementSoftVar(element) {
  const key = ELEMENT_KEY[element] || "unknown";
  return `var(--el-${key}-soft)`;
}

/** Style object a card needs: the element colour and its glow. */
export function elementStyle(element) {
  return { "--el": elementVar(element), "--el-soft": elementSoftVar(element) };
}

/** Typographic stand-in for a portrait: initials inside an element-tinted plate. */
export function monogram(character, { index = null, variant = "" } = {}) {
  return el("div.monogram" + (variant ? "." + variant : ""), {
    style: elementStyle(character.element),
    "aria-hidden": "true"
  }, [
    index != null ? el("span.monogram__index", { text: index }) : null,
    el("span.monogram__glyph", { text: initials(character.name) })
  ]);
}

export function elementBadge(element) {
  return el("span.badge.badge--element", {
    style: elementStyle(element),
    title: term("element", element)
  }, [
    elementIcon(element, { className: "badge__icon" }),
    el("span", { text: term("element", element) })
  ]);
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

export function starsLine(character, { variant = "" } = {}) {
  return el("span.stars" + (variant ? "." + variant : ""), {
    text: stars(character.rarity),
    style: elementStyle(character.element)
  });
}

export function characterIndex(characters, id) {
  const i = characters.findIndex((c) => c.id === id);
  return i >= 0 ? String(i + 1).padStart(2, "0") : "";
}
