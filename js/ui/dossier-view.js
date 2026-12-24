import { t, term, getLocale } from "../i18n/translation.js";
import { el, append } from "../utils/dom-builders.js";
import { pad2 } from "../utils/text-formatters.js";
import {
  elementVar, elementStyle, monogram, elementBadge, weaponBadge, statusBadge, starsLine
} from "./character-badges-and-monograms.js";
import { portraitImage, splashImage, weaponIcon, artifactIcon } from "./artwork-images.js";
import { section } from "./section-headings.js";
// Character dossier: identity rail, talent priority, builds, materials.


const PRIORITY_ALIASES = [
  [/^(normal attack|normal|na)\b/i, "dossier.slotNormal"],
  [/^(elemental skill|skill|e)\b/i, "dossier.slotSkill"],
  [/^(elemental burst|burst|q)\b/i, "dossier.slotBurst"]
];

function priorityGroups(raw) {
  if (!raw) return [];
  const tokens = String(raw).split(/\s*(≥|≫|>>|>|=|·)\s*/).filter((s) => s !== "");
  const groups = [];
  let current = [];
  let joiner = null;

  const flush = () => {
    if (current.length) groups.push(current);
    current = [];
  };

  tokens.forEach((token) => {
    if (["≥", "≫", ">>", ">", "=", "·"].includes(token)) {
      if (token === "=" || token === "≥") {
        joiner = token;
      } else {
        flush();
        joiner = null;
      }
      return;
    }
    if (joiner && current.length) current.push(token);
    else {
      flush();
      current.push(token);
    }
    joiner = null;
  });
  flush();

  return groups.map((group, index) => {
    const labels = group.map((item) => {
      for (const [re, key] of PRIORITY_ALIASES) {
        if (re.test(item)) return t(key);
      }
      return item;
    });
    const width = Math.max(34, 100 - index * 20);
    return { label: labels.join(" = "), width };
  });
}

function fact(labelKey, value) {
  if (!value) return null;
  return el("div.facts__row", {}, [
    el("dt", { text: t(labelKey) }),
    el("dd", { text: value })
  ]);
}

function matCard(labelKey, value, sub = null, accent = false) {
  if (!value) return null;
  return el("div.mat" + (accent ? ".mat--accent" : ""), {}, [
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
  const icon = kind === "artifact" ? artifactIcon(name) : weaponIcon(name);
  return el("span.build-item" + (kind === "artifact" ? ".build-item--set" : ""), {}, [
    icon,
    el("span", { text: name }),
    ref ? el("span.build-item__ref", { text: ref }) : null
  ]);
}

function buildRows(items, kind) {
  if (!items?.length) return null;
  return el("div.build-list", {}, items.map((item, index) => {
    const names = kind === "artifact" ? (item.sets || []) : (item.weapons || []);
    const raw = item.label || "";
    const label = raw && raw.length <= 42
      ? raw
      : (index === 0 ? t("dossier.best") : t("dossier.alternative"));
    return el("div.build-row", {}, [
      el("div.build-row__pick", {}, [
        el("span.build-row__label", { text: label }),
        el("span.build-row__names", {}, names.map((name) => buildItem(name, kind)))
      ]),
      el("p.build-row__note", { text: item.note || "" })
    ]);
  }));
}

export function renderDossier(character, { characters, onSelect }) {
  const wrap = el("div.sheet", { style: { "--el": elementVar(character.element) } });

  /* ---------------------------------------------------------------- rail */
  const priority = priorityGroups(character.build?.talentPriority);
  const hero = splashImage(character, { className: "sheet__hero__img" });
  const rail = el("aside.sheet__rail", {}, [
    hero
      ? el("div.sheet__hero", { style: elementStyle(character.element) }, [hero, starsLine(character, { variant: "art" })])
      : el("div.sheet__portrait", {}, [monogram(character, { index: pad2(characters.indexOf(character) + 1) })]),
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
    priority.length
      ? el("div.prio", {}, [
          el("span.prio__label", { text: t("dossier.priority") }),
          ...priority.map((group) => el("div.prio__row", {}, [
            el("span.prio__name", { text: group.label }),
            el("span.prio__bar", {}, [el("span.prio__fill", { style: { "--w": group.width + "%" } })])
          ])),
          el("p.prio__raw", { text: character.build.talentPriority })
        ])
      : null
  ]);

  /* ---------------------------------------------------------------- body */
  const body = el("div.sheet__body");

  // talents
  const talents = character.talents;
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
    const sourceNote = getLocale() === "ar"
      ? [el("p.table__note", { text: t("dossier.sourceNote"), style: { marginBlockStart: "var(--s-3)" } })]
      : [];
    if (artifacts) body.append(section("dossier.artifacts", [artifacts, ...sourceNote]));
    if (weapons) body.append(section("dossier.weapons", [weapons]));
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

  // talent books + weekly boss
  const books = character.talentBooks;
  const weekly = character.weeklyBoss;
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

  // provenance
  const source = character.build?.source;
  if (source) {
    body.append(el("div.callout", {}, [
      el("span.callout__tag", { text: t("dossier.source") }),
      el("span", {}, [
        el("strong", { text: source.name }),
        ` · ${source.updatedFor || "—"}`,
        source.url ? el("a", { href: source.url, target: "_blank", rel: "noopener", text: " ↗" }) : null
      ])
    ]));
  }

  wrap.append(rail, body);
  return wrap;
}

function talentRow(slotKey, name) {
  return el("div.talent", {}, [
    el("span.talent__slot", { text: t(slotKey) }),
    el("span.talent__name", { text: name || "—" })
  ]);
}

export { priorityGroups };
