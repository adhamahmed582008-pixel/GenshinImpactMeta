// daily-guess-view.js — one character a day, six tries. The reader types a
// character's name and the tiles say which letters are in the right place.

import { el, clear } from "../utils/dom-builders.js";
import { t } from "../i18n/translation.js";
import { rosterIndex } from "../data/roster-index.js";
import { portraitImage } from "./artwork-images.js";

const MAX_TRIES = 6;
const NOT_PLAYABLE = new Set(["manekin", "manekina"]);
const STEP = 37;

// The pool is the playable roster. The day number walks through it by a step
// that shares no factor with the pool size, so a character does not come back
// until every other one has had a turn.
const answers = rosterIndex.filter((character) => !NOT_PLAYABLE.has(character.id));
const byName = new Map(answers.map((character) => [character.name.toLowerCase(), character]));

function dayNumber(date) {
  return Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000);
}

function dateKey(date) {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

function answerFor(date) {
  return answers[(dayNumber(date) * STEP) % answers.length];
}

function lettersOf(name) {
  return name.toLowerCase().replace(/[^a-z]/g, "").split("");
}

/** Wordle scoring: greens first, then yellows for the letters left over. */
function scoreGuess(guess, answer) {
  const marks = guess.map(() => "absent");
  const remaining = answer.slice();

  guess.forEach((letter, index) => {
    if (letter === answer[index]) {
      marks[index] = "correct";
      remaining[index] = null;
    }
  });
  guess.forEach((letter, index) => {
    if (marks[index] === "correct") return;
    const found = remaining.indexOf(letter);
    if (found !== -1) {
      marks[index] = "present";
      remaining[found] = null;
    }
  });
  return marks;
}

function loadGuesses(key) {
  try {
    const saved = JSON.parse(localStorage.getItem(`guess:${key}`) || "[]");
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function saveGuesses(key, guesses) {
  try {
    localStorage.setItem(`guess:${key}`, JSON.stringify(guesses));
  } catch {
    // a browser with storage off can still play, it just will not remember
  }
}

function tileRow(guess, answer) {
  const character = byName.get(guess.toLowerCase());
  const letters = lettersOf(guess);
  const marks = scoreGuess(letters, answer);
  return el("div.guess-row", {}, [
    character ? portraitImage(character, { className: "guess-face" }) : null,
    ...letters.map((letter, index) => el(
      `span.guess-tile.guess-tile--${marks[index]}`,
      { text: letter.toUpperCase() }
    ))
  ]);
}

const SHARE_MARK = { correct: "🟩", present: "🟨", absent: "⬛" };

function shareText(guesses, answer, key) {
  const rows = guesses.map((guess) => scoreGuess(lettersOf(guess), answer)
    .map((mark) => SHARE_MARK[mark])
    .join(""));
  const won = guesses.some((guess) => lettersOf(guess).join("") === answer.join(""));
  return [
    `Genshin Impact Meta · daily guess · ${key}`,
    `${won ? guesses.length : "X"}/${MAX_TRIES}`,
    ...rows
  ].join("\n");
}

async function copyShare(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

/** The view. Rendered each time it is shown, so it always reads today's date. */
export function createDailyGuess(bodyEl) {
  function render(feedback = null) {
    const today = new Date();
    const key = dateKey(today);
    const answer = lettersOf(answerFor(today).name);
    const guesses = loadGuesses(key);
    const solved = guesses.some((guess) => lettersOf(guess).join("") === answer.join(""));
    const finished = solved || guesses.length >= MAX_TRIES;

    clear(bodyEl);

    const input = el("input", {
      type: "text",
      list: "guess-names",
      autocomplete: "off",
      placeholder: t("guess.placeholder"),
      "aria-label": t("guess.placeholder"),
      disabled: finished
    });

    const form = el("form.guess-form", {
      onsubmit: (event) => {
        event.preventDefault();
        play(input.value);
      }
    }, [
      el("label.field.field--guess", {}, [input]),
      el("button.pill.is-active", { type: "submit", text: t("guess.submit"), disabled: finished }),
      el("datalist#guess-names", {}, answers.map((character) => el("option", { value: character.name })))
    ]);

    const message = el("p.guess-message", {
      role: "status",
      text: feedback ? feedback.text : "",
      dataset: feedback ? { state: feedback.state } : {}
    });

    bodyEl.append(el("div.guess-shell", {}, [
      el("div.guess-head", {}, [
        el("span.guess-hint", { text: t("guess.letters", { count: answer.length }) }),
        el("span.guess-tries", {
          text: t("guess.tries", { left: Math.max(0, MAX_TRIES - guesses.length), total: MAX_TRIES })
        })
      ]),
      form,
      message,
      el("div.guess-board", {}, guesses.map((guess) => tileRow(guess, answer)))
    ]));

    if (finished) {
      bodyEl.querySelector(".guess-shell").append(resultBlock(guesses, answer, solved, key));
    } else {
      input.focus();
    }

    function play(raw) {
      const character = byName.get(raw.trim().toLowerCase());
      if (!character) {
        render({ text: t("guess.notACharacter"), state: "warn" });
        return;
      }
      if (guesses.some((guess) => guess.toLowerCase() === character.name.toLowerCase())) {
        render({ text: t("guess.already"), state: "warn" });
        return;
      }
      guesses.push(character.name);
      saveGuesses(key, guesses);
      render();
    }
  }

  function resultBlock(guesses, answer, solved, key) {
    const character = answerFor(new Date());
    return el("div.guess-result", {}, [
      el("div.guess-result__answer", {}, [
        portraitImage(character, { className: "guess-result__face" }),
        el("div", {}, [
          el("p.guess-result__name", { text: character.name }),
          el("p.guess-result__line", {
            text: solved ? t("guess.won", { count: guesses.length }) : t("guess.lost")
          })
        ])
      ]),
      el("p.table__note", { text: t("guess.tomorrow") }),
      el("button.ghost-btn", {
        type: "button",
        text: t("guess.share"),
        onclick: async (event) => {
          const button = event.currentTarget;
          button.textContent = await copyShare(shareText(guesses, answer, key))
            ? t("guess.copied")
            : t("guess.copyFailed");
        }
      })
    ]);
  }

  return { render };
}
