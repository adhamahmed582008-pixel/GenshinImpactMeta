import { t, term, getLocale } from "../i18n/translation.js";
import { el, append } from "../utils/dom-builders.js";
import { pad2 } from "../utils/text-formatters.js";
import {
  elementVar, elementStyle, monogram, elementBadge, weaponBadge, statusBadge, starsLine
} from "./character-badges-and-monograms.js";
import { portraitImage, splashImage, splashFocus, weaponIcon, artifactIcon, elementIcon } from "./artwork-images.js";
import { section } from "./section-headings.js";
import { materialsCalculator, materialIcon } from "./materials-calculator.js";
import { voiceLinesSection } from "./voice-lines-section.js";
// Character dossier: identity rail, talent priority, builds, materials.


const SLOT_LABEL = {
  normal: "dossier.slotNormal",
  skill: "dossier.slotSkill",
  burst: "dossier.slotBurst"
};

/**
 * Talent priority rows built from the parsed order in the data file. Every
 * comparison assumes level 90, so only the three talents are ranked; talents
 * the source does not rank are listed as unranked instead of being placed.
 */
function priorityRows(build) {
  const order = build?.talentOrder || [];
  const unranked = build?.talentUnranked || [];
  if (!order.length && !unranked.length) return { rows: [], unranked: [], note: null };

  const rows = [];
  let rank = 0;
  order.forEach((group) => {
    rank += 1;
    group.forEach((key) => {
      rows.push({ key, rank, equal: group.length > 1, label: t(SLOT_LABEL[key] || key) });
    });
  });
  return { rows, unranked, note: build?.talentNote || null };
}

function fact(labelKey, value) {
  if (!value) return null;
  return el("div.facts__row", {}, [
    el("dt", { text: t(labelKey) }),
    el("dd", { text: value })
  ]);
}

// A card for one material. The value may be a single name or a chain
// ("A → B → C"), and each name in it gets its icon.
function matCard(labelKey, value, sub = null, accent = false) {
  if (!value) return null;
  const icons = String(value)
    .split(" → ")
    .map((name) => materialIcon(name))
    .filter(Boolean);
  return el("div.mat" + (accent ? ".mat--accent" : ""), {}, [
    icons.length ? el("div.mat__icons", {}, icons) : null,
    el("span.mat__label", { text: t(labelKey) }),
    el("span.mat__value", { text: value }),
    sub ? el("span.mat__sub", { text: sub }) : null
  ]);
}

/** "4★ R5 Clash of Kings" -> { ref: "4★ R5", name: "Clash of Kings" } */
function splitRef(raw) {
  const name = String(raw).replace(/^\s*\d★(\s*R\d)?\s*/, "").trim();
  return { ref: String(raw).slice(0, String(raw).length - name.length).trim(), name };
}

function buildItem(raw, kind) {
  const { ref, name } = splitRef(raw);
  const isSet = kind === "artifact";
  return el("span.build-item" + (isSet ? ".build-item--set" : ""), {}, [
    isSet ? artifactIcon(name) : weaponIcon(name),
    el("span", { text: name }),
    ref ? el("span.build-item__ref", { text: ref }) : null
  ]);
}

// The rows are ranked by the source's own order and labelled in plain words.
// No source prose is reproduced: the note column is a short summary, not a quote.
function rankLabel(index) {
  if (index === 0) return t("dossier.rankBest");
  if (index === 1) return t("dossier.rankSecond");
  return t("dossier.rankAlso");
}

function buildRows(items, kind) {
  if (!items?.length) return null;
  return el("div.build-list", {}, items.map((item, index) => {
    const names = kind === "artifact" ? (item.sets || []) : (item.weapons || []);
    return el("div.build-row", {}, [
      el("div.build-row__pick", {}, [
        el("span.build-row__label", { text: rankLabel(index) }),
        el("span.build-row__names", {}, names.map((name) => buildItem(name, kind)))
      ]),
      item.note ? el("p.build-row__note", { text: item.note }) : null
    ]);
  }));
}

export function renderDossier(character, { characters, onSelect, travelerElement, onTravelerElement }) {
  const wrap = el("div.sheet", { style: { "--el": elementVar(character.element) } });

  /* ---------------------------------------------------------------- rail */
  const priority = priorityRows(character.build);

  // the Traveler has one talent set per element; the page shows the chosen one
  const elementForms = character.travelerElements || [];
  const activeForm = elementForms.find((form) => form.element === travelerElement) || elementForms[0] || null;
  const talents = activeForm ? activeForm.talents : character.talents;
  const books = activeForm ? activeForm.talentBooks : character.talentBooks;
  const weekly = activeForm ? activeForm.weeklyBoss : character.weeklyBoss;
  const rail = el("aside.sheet__rail", {}, [
    railArt(character),
    el("div", {}, [
      el("h1.sheet__name", { id: "dossier-title", text: character.name }),
      character.title ? el("p.sheet__title", { text: character.title }) : null
    ]),
    el("div.sheet__idline", {}, [
      elementBadge(character.element),
      weaponBadge(character.weapon),
      starsLine(character),
      statusBadge(character)
    ]),
    el("dl.facts", {}, [
      fact("fact.region", character.region),
      fact("fact.affiliation", character.affiliation),
      fact("fact.birthday", character.birthday),
      fact("fact.constellation", character.constellation),
      fact("fact.released", character.released)
    ]),
    priority.rows.length
      ? el("div.prio", {}, [
          el("span.prio__label", { text: t("dossier.priority") }),
          priority.note ? el("p.prio__note", { text: priority.note }) : null,
          ...priority.rows.map((row) => el("div.prio__row", {}, [
            el("span.prio__rank", { text: String(row.rank) }),
            el("span.prio__name", { text: row.label }),
            el("span.prio__bar", {}, [
              el("span.prio__fill", { style: { "--w": Math.max(28, 100 - (row.rank - 1) * 26) + "%" } })
            ]),
            row.equal ? el("span.prio__equal", { text: t("dossier.equal") }) : null
          ])),
          priority.unranked.length
            ? el("p.prio__unranked", {
                text: `${t("dossier.notRanked")}: ${priority.unranked.map((key) => t(SLOT_LABEL[key])).join(", ")}`
              })
            : null,
          el("p.prio__raw", { text: t("dossier.priorityAssumption") })
        ])
      : el("div.prio", {}, [
          el("span.prio__label", { text: t("dossier.priority") }),
          el("p.prio__unranked", { text: t("dossier.noPriority") })
        ])
  ]);

  /* ---------------------------------------------------------------- body */
  const body = el("div.sheet__body");

  if (elementForms.length) {
    body.append(section("dossier.element", [
      el("div.chips.element-switch", {}, elementForms.map((form) => el(
        "button.pill.pill--icon" + (form.element === (activeForm?.element) ? ".is-active" : ""),
        {
          type: "button",
          "aria-pressed": form.element === activeForm?.element ? "true" : "false",
          style: elementStyle(form.element),
          onclick: () => onTravelerElement?.(form.element)
        },
        [elementIcon(form.element, { className: "pill__el-icon" }), el("span", { text: term("element", form.element) })]
      ))),
      el("p.table__note", { text: t("dossier.elementNote", { element: term("element", activeForm?.element) }) })
    ]));
  }

  // talents
  if (talents) {
    body.append(section("dossier.talents", [
      el("div.talent-list", {}, [
        talentRow("dossier.slotNormal", talents.normal),
        talentRow("dossier.slotSkill", talents.skill),
        talentRow("dossier.slotBurst", talents.burst)
      ])
    ]));
  }

  // artifacts + weapons
  const artifacts = buildRows(character.build?.artifacts, "artifact");
  const weapons = buildRows(character.build?.weapons, "weapon");

  if (artifacts || weapons) {
    const hasNotes = [...(character.build?.artifacts || []), ...(character.build?.weapons || [])]
      .some((row) => row.note);
    const sourceNote = hasNotes
      ? [el("p.table__note", { text: t("dossier.sourceNote"), style: { marginBlockStart: "var(--s-3)" } })]
      : [];
    if (artifacts) body.append(section("dossier.artifacts", [artifacts, ...sourceNote]));
    else body.append(section("dossier.artifacts", [el("p.table__note", { text: t("dossier.noList") })]));
    if (weapons) body.append(section("dossier.weapons", [weapons]));
    else body.append(section("dossier.weapons", [el("p.table__note", { text: t("dossier.noList") })]));
  } else {
    body.append(section("dossier.artifacts", [
      el("div.callout", {}, [
        el("span.callout__tag", { text: t("status.needsUpdate") }),
        el("span", { text: t("dossier.buildMissing") })
      ])
    ]));
  }

  // ascension materials
  const asc = character.ascension || {};
  body.append(section("dossier.materials", [
    el("div.mat-grid", {}, [
      matCard("mat.gem", asc.gem, null, true),
      matCard("mat.specialty", asc.localSpecialty, asc.localSpecialtySource),
      matCard("mat.worldBoss", asc.worldBoss, asc.worldBossSource),
      matCard("mat.common", (asc.common || []).join(" → "), asc.commonSource)
    ])
  ]));

  // what the rest of the climb costs
  const calculator = materialsCalculator(character);
  if (calculator) {
    body.append(section("calc.title", [calculator]));
  }

  // talent books + weekly boss
  // no books recorded means no section: an empty heading reads as a bug
  if (books || weekly) {
    body.append(section("dossier.books", [
      el("div.mat-grid", {}, [
        books ? matCard("mat.books", `Teachings of ${books.set}`, `${books.domain}${books.entrance ? " · " + books.entrance : ""}`) : null,
        weekly ? matCard("mat.weekly", weekly.item, weekly.source) : null,
        books ? el("div.mat", {}, [
          el("span.mat__label", { text: t("mat.days") }),
          el("div.chips", {}, books.days.map((day) => el("span.chip.chip--day", { text: term("day", day) })))
        ]) : null
      ])
    ]));
  }

  // provenance
  const source = character.build?.source;
  if (source) {
    body.append(el("div.callout", {}, [
      el("span.callout__tag", { text: t("dossier.source") }),
      el("span", {}, [
        el("strong", { text: t("dossier.summaryOf") }),
        ` ${source.name} · ${source.updatedFor || "—"}`,
        source.url ? el("a", { href: source.url, target: "_blank", rel: "noopener", text: " ↗" }) : null
      ])
    ]));
  }

  // what the character says: loaded once the page is on screen
  body.append(voiceLinesSection(character));

  wrap.append(rail, body);
  return wrap;
}

// The picture at the top of the rail: splash art when there is some, the
// portrait when there is not, and the monogram only when neither exists.
function railArt(character) {
  const splash = splashImage(character, {
    className: "sheet__hero__img",
    style: { objectPosition: splashFocus(character.id) }
  });
  if (splash) {
    return el("div.sheet__hero", { style: elementStyle(character.element) }, [
      splash,
      starsLine(character, { variant: "art" })
    ]);
  }
  const bust = portraitImage(character, { className: "sheet__bust__img" });
  if (bust) {
    return el("div.sheet__bust", { style: elementStyle(character.element) }, [
      bust,
      starsLine(character, { variant: "art" })
    ]);
  }
  return el("div.sheet__portrait", {}, [
    monogram(character, { index: pad2(characters.indexOf(character) + 1) })
  ]);
}

function talentRow(slotKey, name) {
  return el("div.talent", {}, [
    el("span.talent__slot", { text: t(slotKey) }),
    el("span.talent__name", { text: name || "—" })
  ]);
}

