// Locale handling: dictionaries, lookup, and the DOM pass that translates the
// static shell. Views re-render themselves on the "localechange" event.

import en from "./english-strings.js";
import ar from "./arabic-strings.js";

const dictionaries = { en, ar };

export const LOCALES = [
  { code: "en", label: "EN", name: "English" },
  { code: "ar", label: "ع", name: "العربية" }
];

let current = "en";

export function getLocale() {
  return current;
}

export function isRTL() {
  return dictionaries[current]["html.dir"] === "rtl";
}

/** Translate a key, with {placeholders}. Falls back to English, then to the key. */
export function t(key, vars) {
  const dict = dictionaries[current] || en;
  let value = dict[key] ?? en[key] ?? key;
  if (vars) {
    value = value.replace(/\{(\w+)\}/g, (match, name) =>
      Object.prototype.hasOwnProperty.call(vars, name) ? String(vars[name]) : match
    );
  }
  return value;
}

/** Locale-aware label for a game term, e.g. element "Cryo" or day "Monday". */
export function term(group, name) {
  if (!name) return "";
  return t(`${group}.${name}`);
}

/** Translate every element in the shell that declares data-i18n / data-i18n-attr. */
export function translateDom(root = document) {
  root.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.dataset.i18n;
    const value = t(key);
    if (value !== key) node.textContent = value;
  });
  root.querySelectorAll("[data-i18n-attr]").forEach((node) => {
    node.dataset.i18nAttr.split(";").forEach((pair) => {
      const [attr, key] = pair.split(":").map((s) => s.trim());
      if (!attr || !key) return;
      const value = t(key);
      if (value !== key) node.setAttribute(attr, value);
    });
  });
}

export function setLocale(code, { root = document, silent = false } = {}) {
  current = dictionaries[code] ? code : "en";
  const dict = dictionaries[current];
  document.documentElement.lang = dict["html.lang"];
  document.documentElement.dir = dict["html.dir"];
  translateDom(root);
  if (!silent) {
    document.dispatchEvent(new CustomEvent("localechange", { detail: { locale: current } }));
  }
  return current;
}

export function toggleLocale(options) {
  return setLocale(current === "ar" ? "en" : "ar", options);
}
