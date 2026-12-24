/* ==========================================================================
   text-formatters.js — initials, star strings, zero padding, HTML escaping
   ========================================================================== */

export const pad2 = (n) => String(n).padStart(2, "0");

export function stars(count) {
  return "★".repeat(Math.max(0, Math.min(5, Number(count) || 0)));
}

/** First letters of a name, used by the typographic monogram. */

export function initials(name = "") {
  const parts = String(name).trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

/** Escape for the rare case where a string must go through innerHTML. */

export function escapeHtml(value = "") {
  return String(value).replace(/[&<>"']/g, (c) => (
    { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]
  ));
}

/** Weekday index (0 = Sunday) for a given IANA-free offset, in hours. */
