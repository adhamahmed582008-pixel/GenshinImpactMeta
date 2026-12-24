// character-picker.js — every character in one place: a search box over a
// sideways strip of all of them, so a reader can scroll through the roster or
// type a name and pick it.

import { el } from "../utils/dom-builders.js";
import { t } from "../i18n/translation.js";
import { portraitImage } from "./artwork-images.js";
import { elementStyle } from "./character-badges-and-monograms.js";

export function createCharacterPicker(container, { characters, onPick }) {
  const sorted = [...characters].sort((a, b) => a.name.localeCompare(b.name));

  const search = el("input", {
    type: "search",
    placeholder: t("picker.search"),
    "aria-label": t("picker.search")
  });

  const strip = el("div.picker__strip", { role: "group", "aria-label": t("picker.search") });
  const empty = el("p.picker__empty", { text: t("picker.none"), hidden: true });
  const pills = [];

  sorted.forEach((character) => {
    const pill = el("button.pill.pill--character", {
      type: "button",
      "aria-pressed": "false",
      style: elementStyle(character.element),
      onclick: () => onPick(character.id)
    }, [portraitImage(character, { className: "pill__avatar" }), el("span", { text: character.name })]);
    pills.push({ pill, character });
    strip.append(pill);
  });

  function filter() {
    const needle = search.value.trim().toLowerCase();
    let shown = 0;
    pills.forEach(({ pill, character }) => {
      const match = !needle || character.name.toLowerCase().includes(needle);
      pill.hidden = !match;
      if (match) shown += 1;
    });
    empty.hidden = shown > 0;
  }

  search.addEventListener("input", filter);
  search.addEventListener("keydown", (event) => {
    if (event.key !== "Enter") return;
    event.preventDefault();
    const first = pills.find(({ pill }) => !pill.hidden);
    if (first) first.pill.click();
  });

  container.append(el("div.picker", {}, [
    el("label.field.field--tight", {}, [search]),
    strip,
    empty
  ]));

  return {
    setActive(id) {
      pills.forEach(({ pill, character }) => {
        const active = character.id === id;
        pill.classList.toggle("is-active", active);
        pill.setAttribute("aria-pressed", active ? "true" : "false");
      });
      filter();
      const active = pills.find(({ character }) => character.id === id);
      if (active) active.pill.scrollIntoView({ inline: "center", block: "nearest" });
    }
  };
}
