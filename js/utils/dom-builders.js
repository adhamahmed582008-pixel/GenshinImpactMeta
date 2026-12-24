/* ==========================================================================
   dom-builders.js — query, create and clear DOM nodes
   ========================================================================== */

export const qs = (sel, root = document) => root.querySelector(sel);

export const qsa = (sel, root = document) => Array.from(root.querySelectorAll(sel));

/**
 * el("div.card", { dataset: {...}, onclick: fn }, [child, "text"])
 * The tag may carry classes after a dot: "button.pill.is-active".
 */

export function el(spec, props = {}, children = []) {
  const [tagAndId, ...classes] = String(spec).split(".");
  const [tag, id] = tagAndId.split("#");
  const node = document.createElement(tag || "div");
  if (id) node.id = id;
  if (classes.length) node.className = classes.join(" ");

  for (const [key, value] of Object.entries(props)) {
    if (value == null || value === false) continue;
    if (key === "dataset") Object.assign(node.dataset, value);
    else if (key === "style" && typeof value === "object") {
      for (const [prop, val] of Object.entries(value)) {
        // custom properties are not real properties on CSSStyleDeclaration
        if (prop.startsWith("--")) node.style.setProperty(prop, String(val));
        else node.style[prop] = val;
      }
    }
    else if (key === "html") node.innerHTML = value;
    else if (key === "text") node.textContent = value;
    else if (key.startsWith("on") && typeof value === "function") {
      node.addEventListener(key.slice(2).toLowerCase(), value);
    } else if (key === "class") node.className = [node.className, value].filter(Boolean).join(" ");
    else node.setAttribute(key, value === true ? "" : String(value));
  }

  append(node, children);
  return node;
}

export function append(node, children) {
  const list = Array.isArray(children) ? children : [children];
  for (const child of list) {
    if (child == null || child === false) continue;
    node.append(child instanceof Node ? child : document.createTextNode(String(child)));
  }
  return node;
}

export function clear(node) {
  while (node && node.firstChild) node.removeChild(node.firstChild);
  return node;
}

/** SVG flavour of el(): namespace-aware, attributes only. */

export function svgEl(tag, attrs = {}) {
  const node = document.createElementNS("http://www.w3.org/2000/svg", tag);
  for (const [key, value] of Object.entries(attrs)) {
    if (value == null) continue;
    node.setAttribute(key, String(value));
  }
  return node;
}
