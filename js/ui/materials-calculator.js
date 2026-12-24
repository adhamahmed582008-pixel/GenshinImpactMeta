// materials-calculator.js — what a character still needs, counted from a level
// you choose. The costs come from the dossier's materials block: one entry per
// ascension, one per talent step, each a list of [item id, count] pairs.
// Icons are assets/material-icons/<item id>.webp.

import { t } from "../i18n/translation.js";
import { el, clear } from "../utils/dom-builders.js";
import { materialItems } from "../data/material-items.js";

// An ascension is needed to go past each of these levels.
const ASCENSION_LEVELS = [20, 40, 50, 60, 70, 80];
const TALENT_SLOTS = ["normal", "skill", "burst"];
const SLOT_LABEL = {
  normal: "dossier.slotNormal",
  skill: "dossier.slotSkill",
  burst: "dossier.slotBurst"
};

const idByName = new Map(Object.entries(materialItems).map(([id, name]) => [name, id]));

function itemName(id) {
  return materialItems[id] || id;
}

/**
 * Icon for a material, by the name the game gives it. Gem cards name the
 * family ("Varunada Lazurite"), so those fall back to the top tier's icon.
 * Returns null when the name is not in the catalog, and the card then shows
 * its text alone.
 */
export function materialIcon(name, className = "mat__icon") {
  if (!name) return null;
  const id = idByName.get(name) || idByName.get(name + " Gemstone");
  if (!id) return null;
  return el("img" + (className ? "." + className : ""), {
    src: "assets/material-icons/" + id + ".webp",
    alt: "",
    width: 28,
    height: 28,
    loading: "lazy"
  });
}

// 4957500 -> "4,957,500"
function formatCount(count) {
  return count.toLocaleString("en-US");
}

// Mora first, then the rest grouped by item id so tiers of the same item sit
// together.
function orderTotals(totals) {
  const entries = [...totals];
  const mora = entries.find(([id]) => id === "202");
  const rest = entries.filter(([id]) => id !== "202").sort((a, b) => a[0].localeCompare(b[0]));
  return mora ? [mora, ...rest] : rest;
}

// Add up a list of stages by item id, skipping empty rows.
function addStages(stages) {
  const totals = new Map();
  for (const stage of stages) {
    for (const [id, count] of stage) {
      if (count > 0) totals.set(id, (totals.get(id) || 0) + count);
    }
  }
  return totals;
}

function materialList(totals) {
  if (!totals.size) return el("p.calc__empty", { text: t("calc.nothingLeft") });
  const rows = [];
  for (const [id, count] of orderTotals(totals)) {
    rows.push(el("li.calc-item", {}, [
      el("img.calc-item__icon", { src: "assets/material-icons/" + id + ".webp", alt: "", width: 32, height: 32, loading: "lazy" }),
      el("span.calc-item__name", { text: itemName(id) }),
      el("span.calc-item__count", { text: "×" + formatCount(count) })
    ]));
  }
  return el("ul.calc-list", {}, rows);
}

function levelSelect(value, onchange) {
  const select = el("select", { onchange: () => onchange(Number(select.value)) });
  for (let level = 1; level <= 10; level++) {
    select.append(el("option", { value: level, selected: level === value, text: level }));
  }
  return select;
}

export function materialsCalculator(character) {
  const ascensionStages = character?.materials?.ascension || [];
  const talentSteps = character?.materials?.talents || [];
  if (!ascensionStages.length) return null;

  // A few entries carry the shape of a cost with no numbers in it. No
  // calculator is better than one that totals zero.
  const hasNumbers = [...ascensionStages, ...talentSteps]
    .some((stage) => stage.some(([, count]) => count > 0));
  if (!hasNumbers) return null;

  const state = {
    level: 1,
    talentFrom: { normal: 1, skill: 1, burst: 1 },
    talentTo: 10
  };

  const levelValue = el("output.calc__value", { text: "1" });
  const ascensionResult = el("div.calc__result");
  const talentResult = el("div.calc__result");

  function ascensionsLeft() {
    const done = ASCENSION_LEVELS.filter((level) => state.level > level).length;
    return ascensionStages.slice(done);
  }

  function talentStagesLeft() {
    const stages = [];
    for (const slot of TALENT_SLOTS) {
      const from = state.talentFrom[slot];
      for (let index = from - 1; index < state.talentTo - 1; index++) {
        if (talentSteps[index]) stages.push(talentSteps[index]);
      }
    }
    return stages;
  }

  function render() {
    clear(ascensionResult).append(materialList(addStages(ascensionsLeft())));
    clear(talentResult).append(materialList(addStages(talentStagesLeft())));
  }

  const levelInput = el("input", {
    type: "range",
    min: 1,
    max: 90,
    step: 1,
    value: 1,
    "aria-label": t("calc.level"),
    oninput: () => {
      state.level = Number(levelInput.value);
      levelValue.textContent = levelInput.value;
      render();
    }
  });

  const talentControls = TALENT_SLOTS.map((slot) => el("label.field.calc__field", {}, [
    el("span.field__label", { text: t(SLOT_LABEL[slot]) }),
    levelSelect(state.talentFrom[slot], (level) => {
      state.talentFrom[slot] = level;
      render();
    })
  ]));

  const controls = [
    el("label.field.calc__level", {}, [
      el("span.field__label", { text: t("calc.level") }),
      levelInput,
      levelValue
    ])
  ];

  if (talentSteps.length) {
    controls.push(el("div.calc__talents", {}, [
      ...talentControls,
      el("label.field.calc__field", {}, [
        el("span.field__label", { text: t("calc.talentsTo") }),
        levelSelect(state.talentTo, (level) => {
          state.talentTo = level;
          render();
        })
      ])
    ]));
  }

  const blocks = [
    el("h3.calc__heading", { text: t("calc.ascension") }),
    ascensionResult
  ];

  if (talentSteps.length) {
    blocks.push(el("h3.calc__heading", { text: t("calc.talents") }), talentResult);
  }

  blocks.push(el("p.calc__note", { text: t("calc.note") }));

  const node = el("div.calc", {}, [
    el("div.calc__controls", {}, controls),
    ...blocks
  ]);

  render();
  return node;
}
