// artwork-images.js — the single place the views ask for an image. Every
// lookup returns null when a file is missing, so callers can fall back to the
// typographic monogram instead of showing a broken frame.
//
// Paths come from js/data/artwork-manifest.js, which
// js/data/artwork-manifest.js. Sources and credits for each file:
// assets/asset-source-map.json

import { el } from "../utils/dom-builders.js";
import {
  characterPortraits,
  characterSplashArt,
  characterSplashFocus,
  weaponIcons,
  artifactSetIcons,
  elementIcons
} from "../data/artwork-manifest.js";

export const portraitPath = (id) => characterPortraits[id] || null;
export const splashPath = (id) => characterSplashArt[id] || null;
export const splashFocus = (id) => characterSplashFocus[id] || "center 24%";
export const elementIconPath = (element) => elementIcons[element] || null;
export const weaponIconPath = (name) => weaponIcons[name] || null;
export const artifactIconPath = (name) => artifactSetIcons[name] || null;

function image(src, { className = "", alt = "", width = null, height = null, loading = "lazy" } = {}) {
  if (!src) return null;
  return el("img" + (className ? "." + className : ""), {
    src,
    alt,
    loading,
    decoding: "async",
    width,
    height
  });
}

/** Portrait bust, transparent background, for a card or a slot. */
export function portraitImage(character, options = {}) {
  return image(portraitPath(character?.id), { alt: character?.name || "", width: 300, height: 300, ...options });
}

/** Full splash art, for the dossier hero. */
export function splashImage(character, options = {}) {
  return image(splashPath(character?.id), { alt: character?.name || "", width: 1100, height: 550, loading: "eager", ...options });
}

/** Element glyph (svg), sized by the caller's class. */
export function elementIcon(element, options = {}) {
  return image(elementIconPath(element), { alt: "", width: 16, height: 16, ...options });
}

export function weaponIcon(name, options = {}) {
  return image(weaponIconPath(name), { alt: "", width: 30, height: 30, ...options });
}

export function artifactIcon(name, options = {}) {
  return image(artifactIconPath(name), { alt: "", width: 26, height: 26, ...options });
}
