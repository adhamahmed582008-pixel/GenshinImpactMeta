/* ==========================================================================
   browser-storage-and-time.js — localStorage wrapper, debounce, server clock
   ========================================================================== */

export function debounce(fn, wait = 160) {
  let timer = 0;
  return (...args) => {
    window.clearTimeout(timer);
    timer = window.setTimeout(() => fn(...args), wait);
  };
}

const PREFIX = "genshin-impact-meta:";

export const store = {
  get(key, fallback = null) {
    try {
      const raw = localStorage.getItem(PREFIX + key);
      return raw == null ? fallback : JSON.parse(raw);
    } catch {
      return fallback;
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(PREFIX + key, JSON.stringify(value));
    } catch {
      /* private mode, ignore */
    }
  }
};

export function weekdayForOffset(offsetHours, date = new Date()) {
  const shifted = new Date(date.getTime() + offsetHours * 3600 * 1000);
  return shifted.getUTCDay();
}

export const SERVER_OFFSETS = { Asia: 8, Europe: 1, America: -5 };

export const DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
