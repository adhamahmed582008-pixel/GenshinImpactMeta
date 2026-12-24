import { t, term } from "../i18n/translation.js";
import { el, append, clear } from "../utils/dom-builders.js";
import { store, weekdayForOffset, SERVER_OFFSETS, DAY_NAMES } from "../utils/browser-storage-and-time.js";
import { elementStyle } from "./character-badges-and-monograms.js";
import { portraitImage } from "./artwork-images.js";
import { initials } from "../utils/text-formatters.js";
// Domains view: the talent book schedule, today's state per server, and which
// of the recorded characters need each set.


function todayFor(server) {
  const offset = SERVER_OFFSETS[server] ?? 8;
  return DAY_NAMES[weekdayForOffset(offset)];
}

function avatarStack(list, max = 4) {
  if (!list.length) return null;
  const shown = list.slice(0, max);
  return el("div.avatar-stack", {}, [
    ...shown.map((c) => el("span.avatar-stack__item", {
      title: c.name,
      style: elementStyle(c.element)
    }, [portraitImage(c) || el("span.avatar-stack__initials", { text: initials(c.name) })])),
    list.length > max ? el("span.avatar-stack__more", { text: `+${list.length - max}` }) : null
  ]);
}

function setCard(set, { characters, today, highlight }) {
  const openToday = set.days.includes(today);
  const neededBy = characters.filter((c) => c.talentBooks?.set === set.set);

  return el("article.mat" + (highlight ? ".mat--accent" : ""), {}, [
    el("div.mat__head", {}, [
      avatarStack(neededBy),
      el("div.mat__head-text", {}, [
        el("span.mat__label", { text: set.region || "—" }),
        el("span.badge" + (openToday ? ".badge--element" : ".badge--status"), {
          style: openToday ? { "--el": "var(--accent)" } : {},
          text: openToday ? t("domains.openToday") : t("domains.closedToday")
        })
      ])
    ]),
    el("h3.mat__value", { text: set.set }),
    el("p.mat__sub", { text: `${set.domain}${set.entrance ? " · " + set.entrance : ""}` }),
    el("div.chips", { style: { marginBlock: "var(--s-2)" } }, set.days.map((day) =>
      el("span.chip.chip--day" + (day === today ? ".is-today" : ""), { text: term("day.short", day) })
    )),
    el("div", {}, [
      el("span.mat__label", { text: t("domains.neededBy") }),
      neededBy.length
        ? el("div.chips", { style: { marginBlockStart: "4px" } }, neededBy.map((c) =>
            el("span.chip.chip--book.chip--avatar", { style: elementStyle(c.element) }, [
              el("span.chip__avatar", {}, [
                portraitImage(c) || el("span.chip__initials", { text: initials(c.name) })
              ]),
              el("span", { text: c.name })
            ])))
        : el("p.mat__sub", { text: t("domains.noneNeeded") })
    ])
  ]);
}

function summary(characters, today) {
  const canFarm = characters.filter((c) => c.talentBooks?.days?.includes(today));

  if (canFarm.length) {
    return el("div.callout", { style: { marginBlockEnd: "var(--s-4)" } }, [
      el("span.callout__tag", { text: t("domains.today") }),
      el("span", {}, canFarm.map((c, i) => el("span", {}, [
        i ? el("span", { text: " · ", style: { color: "var(--ink-3)" } }) : null,
        el("strong", { text: c.name }),
        el("span", { text: ` ${c.talentBooks.set}` })
      ])))
    ]);
  }

  // nothing open for this roster today: say when the next chance is
  const startIndex = DAY_NAMES.indexOf(today);
  for (let step = 1; step <= 7; step += 1) {
    const day = DAY_NAMES[(startIndex + step) % 7];
    const next = characters.filter((c) => c.talentBooks?.days?.includes(day));
    if (!next.length) continue;
    return el("div.callout", { style: { marginBlockEnd: "var(--s-4)" } }, [
      el("span.callout__tag", { text: t("domains.nextOpen") }),
      el("span", {}, [
        el("strong", { text: term("day", day) }),
        el("span", { text: " — " }),
        ...next.map((c, i) => el("span", {}, [
          i ? el("span", { text: " · ", style: { color: "var(--ink-3)" } }) : null,
          el("span", { text: `${c.name} ${c.talentBooks.set}` })
        ]))
      ])
    ]);
  }
  return null;
}

export function createDomains(ctx) {
  const { characters, sets, bodyEl, metaEl, dayEl, serverEl } = ctx;
  const state = {
    server: store.get("server", "Asia"),
    day: "today"
  };
  if (!SERVER_OFFSETS[state.server]) state.server = "Asia";

  function renderDayFilters(today) {
    clear(dayEl);
    const options = [{ id: "today", label: t("domains.today") }, { id: "all", label: t("domains.allWeek") }];
    DAY_NAMES.forEach((day) => {
      if (day === today) return;
      options.push({ id: day, label: term("day.short", day) });
    });
    options.forEach((option) => {
      dayEl.append(el("button.pill" + (state.day === option.id ? ".is-active" : ""), {
        type: "button",
        "aria-pressed": state.day === option.id ? "true" : "false",
        onclick: () => { state.day = option.id; render(); }
      }, [el("span", { text: option.label })]));
    });
  }

  function rank(set, today) {
    const needed = characters.some((c) => c.talentBooks?.set === set.set);
    const open = set.days.includes(today);
    if (needed && open) return 0;
    if (needed) return 1;
    if (open) return 2;
    return 3;
  }

  function render() {
    const today = todayFor(state.server);
    renderDayFilters(today);

    const isToday = state.day === "today";
    const dayFilter = isToday ? today : state.day;

    let visible = sets.slice();
    if (!isToday && state.day !== "all") {
      visible = visible.filter((set) => set.days.includes(dayFilter));
    }
    visible.sort((a, b) => {
      if (isToday) {
        const delta = rank(a, today) - rank(b, today);
        if (delta) return delta;
      }
      return (a.region || "").localeCompare(b.region || "") || a.set.localeCompare(b.set);
    });

    clear(bodyEl);
    if (isToday) {
      const block = summary(characters, today);
      if (block) bodyEl.append(block);
    }
    if (!visible.length) {
      bodyEl.append(el("p.empty", { text: t("roster.empty") }));
    } else {
      bodyEl.append(el("div.mat-grid", {}, visible.map((set) =>
        setCard(set, { characters, today, highlight: set.days.includes(today) && characters.some((c) => c.talentBooks?.set === set.set) }))));
    }

    if (metaEl) {
      metaEl.textContent = t("domains.meta", { sets: sets.length, server: state.server, day: term("day", today) });
    }
  }

  serverEl.value = state.server;
  serverEl.addEventListener("change", () => {
    state.server = serverEl.value;
    store.set("server", state.server);
    render();
  });

  return {
    render,
    state,
    today: () => todayFor(state.server)
  };
}
