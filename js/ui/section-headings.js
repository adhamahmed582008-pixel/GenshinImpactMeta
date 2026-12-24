// section-headings.js — the ruled section head used by every long view.

import { el } from "../utils/dom-builders.js";
import { t } from "../i18n/translation.js";

export function sectionHead(titleKey, noteKey = null, extra = null) {
  return el("div.section__head", {}, [
    el("h2.section__title", { text: t(titleKey) }),
    extra || (noteKey ? el("span.section__note", { text: t(noteKey) }) : null)
  ]);
}

export function section(titleKey, children, { noteKey = null, extra = null, id = null } = {}) {
  return el("section.section", { id }, [
    sectionHead(titleKey, noteKey, extra),
    ...(Array.isArray(children) ? children : [children])
  ]);
}
