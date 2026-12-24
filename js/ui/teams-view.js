import { t } from "../i18n/translation.js";
import { el, append, clear } from "../utils/dom-builders.js";
import { elementVar } from "./character-badges-and-monograms.js";
import { section } from "./section-headings.js";
// Teams view: archetypes, compositions with swaps, and ordered rotations.


function indexById(rosterIndex) {
  return new Map(rosterIndex.map((c) => [c.id, c]));
}

function slotChip(slot, byId) {
  const picks = (slot.ids || []).map((id) => byId.get(id)).filter(Boolean);
  if (!picks.length) return el("span.chip", { text: slot.raw || "—" });

  const [main, ...rest] = picks;
  return el("span.chip", {}, [
    el("span.pill__dot", { style: { "--dot": elementVar(main.element) } }),
    el("span", { text: main.name }),
    rest.length
      ? el("span", { text: `${t("teams.slotSwap")} ${rest.map((p) => p.name).join(" / ")}`, style: { color: "var(--ink-3)" } })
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
    el("div.chips", {}, slots.map((slot) => slotChip(slot, byId))),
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
    ...rotations.map((rotation, index) => {
      const cleaned = String(rotation).replace(/^Sample Rotation[^:]*:\s*/i, "").replace(/^Sample Rotation\s*/i, "");
      const steps = cleaned.split(/\s*>\s*/).map((s) => s.trim()).filter(Boolean);
      return el("div.rotation", {}, [
        rotations.length > 1 ? el("span.rotation__label", { text: `R${index + 1}` }) : null,
        el("div.steps", { style: { display: "inline-flex" } },
          steps.map((step) => el("span.step", { text: step })))
      ]);
    })
  ]);
}

export function renderTeams(character, { teamsByCharacter, rosterIndex, onSelectCharacter }) {
  const byId = indexById(rosterIndex);
  const entry = teamsByCharacter[character.id];

  if (!entry?.teams?.length) {
    return el("div.callout", {}, [
      el("span.callout__tag", { text: t("status.needsUpdate") }),
      el("span", { text: t("teams.none") })
    ]);
  }

  const blocks = entry.teams.map((archetype) => {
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
  });

  const wrap = el("div.sheet__body", {}, blocks);

  if (entry.source) {
    wrap.append(el("div.callout", {}, [
      el("span.callout__tag", { text: t("teams.source") }),
      el("span", {}, [
        el("strong", { text: entry.source.name }),
        ` · ${entry.source.updatedFor || "—"}`,
        entry.source.url ? el("a", { href: entry.source.url, target: "_blank", rel: "noopener", text: " ↗" }) : null
      ])
    ]));
  }

  return wrap;
}

export { clear, section };
