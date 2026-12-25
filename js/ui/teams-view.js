import { t } from "../i18n/translation.js";
import { el, append, clear } from "../utils/dom-builders.js";
import { elementStyle } from "./character-badges-and-monograms.js";
import { portraitImage } from "./artwork-images.js";
import { initials } from "../utils/text-formatters.js";
import { section } from "./section-headings.js";
import { teamArchetypeCounts } from "../data/teams/index.js";
// Teams view: archetypes, compositions with swaps, and ordered rotations.
// Every slot shows the character's portrait; the swaps sit under it.
// One character's teams are loaded only when that character is opened.


async function loadTeams(character) {
  if (!teamArchetypeCounts[character.id]) return null;
  try {
    const module = await import(`../data/teams/${character.id}.js`);
    return module.default;
  } catch {
    return null;
  }
}

function slotLabel(slot, main) {
  const first = String(slot.raw || "").split(" / ")[0].trim();
  return first || main.name;
}

function slotBlock(slot, byId) {
  const picks = (slot.ids || []).map((id) => byId.get(id)).filter(Boolean);

  if (!picks.length) {
    return el("div.slot", {}, [
      el("div.slot__frame", {}, [el("span.slot__glyph", { text: initials(slot.raw || "?") })]),
      el("span.slot__name", { text: slot.raw || "—" })
    ]);
  }

  const [main, ...rest] = picks;
  const portrait = portraitImage(main, { className: "slot__portrait" });

  return el("div.slot", { style: elementStyle(main.element) }, [
    el("div.slot__frame", {}, [
      portrait || el("span.slot__glyph", { text: initials(main.name) })
    ]),
    el("span.slot__name", { text: slotLabel(slot, main) }),
    rest.length
      ? el("div.slot__swaps", {}, [
          el("span.slot__swap-label", { text: t("teams.slotSwap") }),
          ...rest.map((pick) => el("span.slot__swap", {
            title: pick.name,
            style: elementStyle(pick.element)
          }, [
            el("span.slot__swap-face", {}, [
              portraitImage(pick) || el("span.slot__swap-glyph", { text: initials(pick.name) })
            ]),
            el("span.slot__swap-name", { text: pick.name })
          ]))
        ])
      : null
  ]);
}

function rotationSteps(rotation) {
  const cleaned = String(rotation).replace(/^Sample Rotation[^:]*:\s*/i, "").replace(/^Sample Rotation\s*/i, "");
  return cleaned.split(/\s*>\s*/).map((step) => step.trim()).filter(Boolean);
}

function compCard(comp, byId, rotation = null) {
  const slots = comp.slots || [];
  const unresolved = slots.some((slot) => !(slot.ids || []).length);
  return el("div.card", { style: { "--el": "var(--accent)" } }, [
    el("div.comp-slots", {}, slots.map((slot) => slotBlock(slot, byId))),
    unresolved ? el("p.table__note", { text: comp.line }) : null,
    rotation
      ? el("div.steps", { style: { marginBlockStart: "var(--s-2)" } },
          rotationSteps(rotation).map((step) => el("span.step", { text: step })))
      : null
  ]);
}

function rotationBlock(rotations) {
  if (!rotations?.length) return null;
  return el("div", { style: { marginBlockStart: "var(--s-3)" } }, [
    el("span.prio__label", { text: t("teams.rotation") }),
    ...rotations.map((rotation, index) => el("div.rotation", {}, [
      rotations.length > 1 ? el("span.rotation__label", { text: `R${index + 1}` }) : null,
      el("div.steps", { style: { display: "inline-flex" } },
        rotationSteps(rotation).map((step) => el("span.step", { text: step })))
    ]))
  ]);
}

function archetypeBlock(archetype, byId) {
  const compCount = archetype.comps?.length || 0;
  const paired = compCount > 0 && compCount === (archetype.rotations?.length || 0);
  return el("section.section", {}, [
    el("div.section__head", {}, [
      el("h2.section__title", { text: archetype.archetype }),
      el("span.section__note", { text: t("teams.compCount", { n: compCount }) })
    ]),
    compCount
      ? el("div.team-comps", {}, archetype.comps.map((comp, i) =>
          compCard(comp, byId, paired ? archetype.rotations[i] : null)))
      : null,
    paired ? null : rotationBlock(archetype.rotations),
    archetype.notes?.length
      ? el("ul", { style: { display: "grid", gap: "6px", marginBlockStart: "var(--s-3)" } },
          archetype.notes.map((note) => el("li.table__note", { text: `— ${note}` })))
      : null
  ]);
}

function sourceNote(source) {
  return el("div.callout", {}, [
    el("span.callout__tag", { text: t("teams.source") }),
    el("span", {}, [
      el("strong", { text: source.name }),
      ` · ${source.updatedFor || "—"}`,
      source.url ? el("a", { href: source.url, target: "_blank", rel: "noopener", text: " ↗" }) : null
    ])
  ]);
}

function emptyNote() {
  return el("div.callout", {}, [
    el("span.callout__tag", { text: t("status.needsUpdate") }),
    el("span", { text: t("teams.none") })
  ]);
}

export function renderTeams(character, { rosterIndex, onSelectCharacter }) {
  const byId = new Map(rosterIndex.map((item) => [item.id, item]));
  const body = el("div.sheet__body", {}, [
    el("div.callout", {}, [
      el("span.callout__tag", { text: t("status.needsUpdate") }),
      el("span", { text: t("teams.loading") })
    ])
  ]);

  loadTeams(character).then((entry) => {
    clear(body);
    if (!entry?.teams?.length) {
      body.append(emptyNote());
      return;
    }
    append(body, entry.teams.map((archetype) => archetypeBlock(archetype, byId)));
    if (entry.source) body.append(sourceNote(entry.source));
  });

  return body;
}

export { clear, section };
