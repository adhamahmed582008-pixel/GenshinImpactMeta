// voice-lines-section.js — what a character says, loaded one character at a
// time so a page never carries every voice line in the game.
//
// The lines come from genshin-db and stay in English, the language they were
// recorded in; only the labels around them are translated.

import { el, clear } from "../utils/dom-builders.js";
import { t } from "../i18n/translation.js";
import { section } from "./section-headings.js";
import { voiceLineCounts } from "../data/voice-lines/index.js";

const PREVIEW_LINES = 6;

/** One character's voice lines, or null when this snapshot has none for them. */
async function loadVoiceLines(character) {
  if (!voiceLineCounts[character.id]) return null;
  try {
    const module = await import(`../data/voice-lines/${character.id}.js`);
    return module.default;
  } catch {
    return null;
  }
}

function lineRow(line) {
  return el("div.voice", {}, [
    el("div.voice__head", {}, [
      el("span.voice__title", { text: line.title }),
      line.unlock ? el("span.voice__unlock", { text: line.unlock }) : null
    ]),
    el("p.voice__text", { text: line.text })
  ]);
}

function lineList(lines) {
  return el("div.voice-list", {}, lines.map(lineRow));
}

function battleGroup(lines) {
  return el("div.voice-group", {}, [
    el("h3.voice-group__title", { text: t("voices.battle") }),
    lineList(lines)
  ]);
}

function matches(line, needle) {
  return (line.title + " " + line.text).toLowerCase().includes(needle);
}

/** The whole list with a filter box, as it appears at the end of a dossier. */
export function voiceLinesSection(character) {
  const body = el("div.voice-body", {}, [el("p.table__note", { text: t("voices.loading") })]);
  const search = el("input.voice-search", {
    type: "search",
    hidden: true,
    placeholder: t("voices.search"),
    "aria-label": t("voices.search")
  });

  loadVoiceLines(character).then((data) => {
    clear(body);
    if (!data) {
      body.append(el("p.table__note", { text: t("voices.empty") }));
      return;
    }

    const draw = (needle) => {
      const said = data.lines.filter((line) => matches(line, needle));
      const battle = data.battle.filter((line) => matches(line, needle));
      clear(body);
      if (!said.length && !battle.length) {
        body.append(el("p.table__note", { text: t("voices.noneMatch") }));
        return;
      }
      body.append(lineList(said));
      if (battle.length) body.append(battleGroup(battle));
    };

    search.hidden = false;
    search.addEventListener("input", () => draw(search.value.trim().toLowerCase()));
    draw("");
  });

  const note = voiceLineCounts[character.id]
    ? t("voices.count", { count: voiceLineCounts[character.id] })
    : t("voices.none");

  return section("voices.title", [el("div", {}, [search, body])], {
    extra: el("span.section__note", { text: note }),
    id: "voices"
  });
}

/** A short version for the lore panel: the first few lines and the count. */
export function voiceLinesPreview(character) {
  const holder = el("div.voice-preview", {}, [el("p.table__note", { text: t("voices.loading") })]);

  loadVoiceLines(character).then((data) => {
    clear(holder);
    if (!data) {
      holder.append(el("p.table__note", { text: t("voices.empty") }));
      return;
    }
    const shown = data.lines.slice(0, PREVIEW_LINES);
    holder.append(
      el("h3.voice-group__title", { text: t("voices.title") }),
      lineList(shown),
      el("p.table__note", {
        text: t("voices.more", { shown: shown.length, total: data.lines.length + data.battle.length })
      })
    );
  });

  return holder;
}
