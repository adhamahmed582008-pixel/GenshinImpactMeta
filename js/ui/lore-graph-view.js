import { t } from "../i18n/translation.js";
import { el, append, clear, svgEl } from "../utils/dom-builders.js";
import { elementVar, elementStyle } from "./character-badges-and-monograms.js";
import { portraitPath } from "./artwork-images.js";
import { voiceLinesPreview } from "./voice-lines-section.js";
import { voiceLineCounts } from "../data/voice-lines/index.js";
// Lore network: a small hand-rolled force layout on SVG with pan, zoom,
// node dragging, edge filters and an inspector that shows the voice line.


const TYPE_RADIUS = { character: 9, faction: 6.5, region: 8 };
const ROSTER_RADIUS = 16;
const SPRING = { mentioned_by: 96, faction_ally: 58, region: 122 };
const EDGE_LABEL = {
  mentioned_by: "lore.legend.mention",
  faction_ally: "lore.legend.faction",
  region: "lore.legend.region"
};

function buildModel(graph, rosterIds) {
  const nodes = graph.nodes.map((node, index) => ({
    ...node,
    r: node.type === "character"
      ? (rosterIds.has(node.id) ? ROSTER_RADIUS : TYPE_RADIUS.character)
      : TYPE_RADIUS[node.type] || 7,
    x: 0, y: 0, vx: 0, vy: 0, fixed: false
  }));
  const byId = new Map(nodes.map((n) => [n.id, n]));
  const edges = graph.edges
    .map((edge) => ({ ...edge, sourceNode: byId.get(edge.source), targetNode: byId.get(edge.target) }))
    .filter((edge) => edge.sourceNode && edge.targetNode);
  return { nodes, edges, byId };
}

function seedPositions(nodes, width, height) {
  const rings = { character: 0.66, faction: 0.62, region: 0.86 };
  const groups = { character: [], faction: [], region: [] };
  nodes.forEach((n) => (groups[n.type] || groups.character).push(n));
  const cx = width / 2;
  const cy = height / 2;
  const base = Math.min(width, height) / 2;

  Object.entries(groups).forEach(([type, list]) => {
    list.forEach((node, i) => {
      const angle = (i / Math.max(1, list.length)) * Math.PI * 2 + (type === "faction" ? 0.6 : 0);
      const radius = base * (rings[type] ?? 0.5);
      node.x = cx + Math.cos(angle) * radius;
      node.y = cy + Math.sin(angle) * radius;
    });
  });
}

function simulate(model, width, height, ticks = 320) {
  const { nodes, edges } = model;
  const cx = width / 2;
  const cy = height / 2;
  const maxR = Math.min(width, height) * 0.46;

  for (let tick = 0; tick < ticks; tick += 1) {
    const cooling = 1 - tick / (ticks * 1.15);

    for (let i = 0; i < nodes.length; i += 1) {
      const a = nodes[i];
      for (let j = i + 1; j < nodes.length; j += 1) {
        const b = nodes[j];
        let dx = b.x - a.x;
        let dy = b.y - a.y;
        let dist = Math.hypot(dx, dy);
        if (dist < 0.01) { dx = (Math.random() - 0.5) * 2; dy = (Math.random() - 0.5) * 2; dist = 1; }
        const min = a.r + b.r + 26;
        if (dist < min * 2.4) {
          const force = ((min * 2.4 - dist) / dist) * 0.055 * cooling;
          const fx = dx * force;
          const fy = dy * force;
          a.vx -= fx; a.vy -= fy;
          b.vx += fx; b.vy += fy;
        }
      }
    }

    edges.forEach((edge) => {
      const a = edge.sourceNode;
      const b = edge.targetNode;
      const target = SPRING[edge.type] || 90;
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const dist = Math.hypot(dx, dy) || 1;
      const force = ((dist - target) / dist) * 0.012 * cooling;
      const fx = dx * force;
      const fy = dy * force;
      a.vx += fx; a.vy += fy;
      b.vx -= fx; b.vy -= fy;
    });

    nodes.forEach((node) => {
      if (node.fixed) { node.vx = 0; node.vy = 0; return; }
      const dx = cx - node.x;
      const dy = cy - node.y;
      node.vx += dx * 0.0022 * cooling;
      node.vy += dy * 0.0022 * cooling;

      const fromCentre = Math.hypot(node.x - cx, node.y - cy);
      if (fromCentre > maxR) {
        node.vx += (cx - node.x) * 0.02;
        node.vy += (cy - node.y) * 0.02;
      }

      node.vx *= 0.82;
      node.vy *= 0.82;
      node.x += node.vx;
      node.y += node.vy;
    });
  }
}

export function createLoreNetwork(ctx) {
  const { svg, stage, inspector, legendEl, searchEl, resetEl, graph, rosterIndex, onOpenCharacter } = ctx;
  const rosterIds = new Set(rosterIndex.map((c) => c.id));
  // the graph is the characters and the voice lines between them; factions and
  // regions are shown on the inspector instead of as nodes
  const characterNodes = graph.nodes.filter((node) => node.type === "character");
  const characterIds = new Set(characterNodes.map((node) => node.id));
  const model = buildModel({
    nodes: characterNodes,
    edges: graph.edges.filter((edge) => edge.type === "mentioned_by"
      && characterIds.has(edge.source) && characterIds.has(edge.target))
  }, rosterIds);
  const state = {
    k: 1, tx: 0, ty: 0,
    showLines: false,
    filters: new Set(["mentioned_by"]),
    selectedId: null,
    focusId: null,
    dragging: null,
    panning: null,
    moved: false
  };

  let width = 800;
  let height = 560;
  const viewport = svgEl("g", { class: "viewport" });
  const edgeLayer = svgEl("g", { class: "edges" });
  const nodeLayer = svgEl("g", { class: "nodes" });
  viewport.append(edgeLayer, nodeLayer);
  svg.append(viewport);

  const edgeEls = new Map();
  const nodeEls = new Map();

  // portraits sit in an HTML layer over the svg so the face can be cropped with
  // plain CSS; it carries the same pan/zoom transform as the graph
  const artLayer = el("div.lore-art-layer", { "aria-hidden": "true" });
  stage.append(artLayer);
  const artNodes = new Map();

  function measure() {
    // measure the svg itself: its CSS box is what the viewBox maps onto, and
    // the portrait layer is positioned against the same numbers
    const rect = svg.getBoundingClientRect();
    width = Math.max(320, rect.width);
    height = Math.max(320, rect.height);
    svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
    // keep the viewBox and the CSS box the same size, so the HTML portrait
    // layer lines up exactly with the svg coordinates
    svg.setAttribute("width", width);
    svg.setAttribute("height", height);
    svg.setAttribute("preserveAspectRatio", "none");
  }

  function draw() {
    clear(edgeLayer);
    clear(nodeLayer);
    edgeEls.clear();
    nodeEls.clear();

    model.edges.forEach((edge, i) => {
      const line = svgEl("line", {
        class: `edge edge--${edge.type}`,
        "data-type": edge.type
      });
      edgeLayer.append(line);
      edgeEls.set(i, line);
    });

    clear(artLayer);
    artNodes.clear();
    model.nodes.forEach((node) => {
      const art = node.type === "character" ? portraitPath(node.id) : null;
      if (art) {
        const wrap = el("span.lore-art-node" + (node.inRoster ? ".is-roster" : ""), {
          style: {
            width: `${node.r * 2}px`,
            height: `${node.r * 2}px`,
            "--el": elementVar(node.element)
          }
        }, [el("img", { src: art, alt: "" })]);
        artLayer.append(wrap);
        artNodes.set(node.id, wrap);
      }
    });

    model.nodes.forEach((node) => {
      const group = svgEl("g", {
        class: `node node--${node.type}` + (node.inRoster ? " is-roster" : ""),
        "data-id": node.id,
        tabindex: "0",
        role: "button",
        "aria-label": node.label
      });
      group.style.setProperty("--el", node.type === "character" ? elementVar(node.element) : "var(--rule-strong)");

      if (node.type === "character") {
        group.append(svgEl("circle", { r: node.r, cx: 0, cy: 0 }));
      } else {
        const size = node.r * 1.5;
        group.append(svgEl("rect", {
          x: -size / 2, y: -size / 2, width: size, height: size, rx: 1.5
        }));
      }

      const label = svgEl("text", {
        x: 0, y: node.r + (node.type === "character" ? 13 : 12),
        "text-anchor": "middle"
      });
      label.textContent = node.label;
      group.append(label);

      nodeLayer.append(group);
      nodeEls.set(node.id, group);
    });

    paint();
  }

  function paint() {
    viewport.setAttribute("transform", `translate(${state.tx} ${state.ty}) scale(${state.k})`);
    artLayer.style.transform = `translate(${state.tx}px, ${state.ty}px) scale(${state.k})`;
    model.nodes.forEach((node) => {
      const wrap = artNodes.get(node.id);
      if (wrap) wrap.style.transform = `translate(${(node.x - node.r).toFixed(1)}px, ${(node.y - node.r).toFixed(1)}px)`;
    });

    const active = state.selectedId || state.focusId;
    model.edges.forEach((edge, i) => {
      const line = edgeEls.get(i);
      if (!line) return;
      line.setAttribute("x1", edge.sourceNode.x.toFixed(1));
      line.setAttribute("y1", edge.sourceNode.y.toFixed(1));
      line.setAttribute("x2", edge.targetNode.x.toFixed(1));
      line.setAttribute("y2", edge.targetNode.y.toFixed(1));
      const touches = edge.source === active || edge.target === active;
      const visible = state.showLines || touches;
      line.classList.toggle("is-hidden", !visible);
      line.style.display = visible ? "" : "none";
    });

    model.nodes.forEach((node) => {
      const group = nodeEls.get(node.id);
      if (group) group.setAttribute("transform", `translate(${node.x.toFixed(1)} ${node.y.toFixed(1)})`);
    });

    applyHighlight();
  }

  function neighboursOf(id) {
    const first = new Set();
    const second = new Set();
    model.edges.forEach((edge) => {
      if (!state.filters.has(edge.type)) return;
      if (edge.source === id) first.add(edge.target);
      else if (edge.target === id) first.add(edge.source);
    });
    model.edges.forEach((edge) => {
      if (!state.filters.has(edge.type)) return;
      if (first.has(edge.source) || first.has(edge.target)) {
        if (edge.source !== id) second.add(edge.source);
        if (edge.target !== id) second.add(edge.target);
      }
    });
    second.delete(id);
    return { first, second };
  }

  function applyHighlight() {
    const active = state.selectedId || state.focusId;
    if (!active) {
      nodeEls.forEach((node) => node.classList.remove("is-dim", "is-focus"));
      artNodes.forEach((wrap) => wrap.classList.remove("is-dim"));
      model.edges.forEach((edge, i) => {
        const line = edgeEls.get(i);
        if (line) line.classList.remove("is-dim", "is-focus");
      });
      return;
    }
    const { first, second } = neighboursOf(active);
    nodeEls.forEach((node, id) => {
      const near = id === active || first.has(id);
      node.classList.toggle("is-dim", !near && !second.has(id));
      node.classList.toggle("is-focus", id === active);
      const wrap = artNodes.get(id);
      if (wrap) wrap.classList.toggle("is-dim", !near && !second.has(id));
    });
    model.edges.forEach((edge, i) => {
      const line = edgeEls.get(i);
      if (!line) return;
      const touches = edge.source === active || edge.target === active;
      line.classList.toggle("is-focus", touches);
      line.classList.toggle("is-dim", !touches && !(first.has(edge.source) && first.has(edge.target)));
    });
  }

  /* ------------------------------------------------------------ inspector */
  function inspect(node) {
    state.selectedId = node.id;
    clear(inspector);

    const outgoing = model.edges.filter((e) => e.type === "mentioned_by" && e.source === node.id);
    const incoming = model.edges.filter((e) => e.type === "mentioned_by" && e.target === node.id);
    const lineEdge = outgoing[0] || incoming[0];
    const quote = lineEdge ? lineEdge.text || "" : "";

    const art = node.type === "character" ? portraitPath(node.id) : null;
    const header = el("div.lore-inspector__head", {}, [
      art
        ? el("span.lore-inspector__avatar", { style: elementStyle(node.element) }, [
            el("img", { src: art, alt: node.label })
          ])
        : null,
      el("div.lore-inspector__headtext", {}, [
      el("span.lore-inspector__kicker", { text: `${t("lore.inspector.kicker")} · ${node.type}` }),
      el("h2.lore-inspector__name", { text: node.label }),
      el("div.lore-inspector__meta", {}, [
        node.element ? el("span.badge.badge--element", {
          style: { "--el": elementVar(node.element) },
          text: node.element
        }) : null,
        node.region ? el("span.badge", { text: node.region }) : null,
        node.faction ? el("span.badge", { text: node.faction }) : null
      ])
      ])
    ]);

    inspector.append(
      el("button.lore-inspector__close", {
        type: "button",
        "aria-label": t("lore.close"),
        text: "×",
        onclick: () => close()
      }),
      header
    );

    if (quote) inspector.append(el("p.lore-inspector__quote", { text: quote }));

    const list = (titleKey, items, direction) => {
      if (!items.length) return null;
      return el("div", { style: { marginBlockEnd: "var(--s-3)" } }, [
        el("span.prio__label", { text: t(titleKey) }),
        el("div.lore-inspector__list", {}, items.slice(0, 8).map((edge) => {
          const other = direction === "out" ? edge.targetNode : edge.sourceNode;
          return el("div.lore-inspector__item", {}, [
            el("button", {
              type: "button",
              text: other.label,
              onclick: () => focus(other.id)
            }),
            el("span.table__num", { text: edge.label?.replace(/^About\s+/, "") || "" })
          ]);
        }))
      ]);
    };

    inspector.append(
      list("lore.inspector.speaksOf", outgoing, "out"),
      list("lore.inspector.spokenOfBy", incoming, "in")
    );

    if (!outgoing.length && !incoming.length) {
      inspector.append(el("p.lore-inspector__hint", { text: t("lore.inspector.none") }));
    }

    if (node.type === "character" && voiceLineCounts[node.id]) {
      inspector.append(voiceLinesPreview({ id: node.id }));
    }

    if (node.inRoster && onOpenCharacter) {
      inspector.append(el("button.ghost-btn", {
        type: "button",
        text: t("lore.inspector.open"),
        onclick: () => onOpenCharacter(node.id)
      }));
    }

    inspector.append(el("p.lore-inspector__hint", { text: t("lore.inspector.hint") }));
    inspector.hidden = false;
    applyHighlight();
  }

  function close() {
    inspector.hidden = true;
    state.selectedId = null;
    applyHighlight();
  }

  function fitToView() {
    const xs = model.nodes.map((n) => n.x);
    const ys = model.nodes.map((n) => n.y);
    const minX = Math.min(...xs) - 40;
    const maxX = Math.max(...xs) + 40;
    const minY = Math.min(...ys) - 34;
    const maxY = Math.max(...ys) + 34;
    const spanX = Math.max(1, maxX - minX);
    const spanY = Math.max(1, maxY - minY);
    const k = Math.min(1.35, Math.max(0.55, Math.min(width / spanX, height / spanY) * 0.94));
    state.k = k;
    state.tx = width / 2 - ((minX + maxX) / 2) * k;
    state.ty = height / 2 - ((minY + maxY) / 2) * k;
  }

  function centreOn(node, zoom = Math.max(1.15, state.k)) {
    state.k = zoom;
    state.tx = width / 2 - node.x * zoom;
    state.ty = height / 2 - node.y * zoom;
    paint();
  }

  function focus(id) {
    const node = model.byId.get(id);
    if (!node) return;
    state.focusId = id;
    centreOn(node);
    inspect(node);
  }

  /* --------------------------------------------------------------- events */
  function pointerPos(event) {
    const rect = svg.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
  }

  svg.addEventListener("pointerdown", (event) => {
    const nodeGroup = event.target.closest(".node");
    state.moved = false;
    if (nodeGroup) {
      const node = model.byId.get(nodeGroup.dataset.id);
      if (!node) return;
      state.dragging = { node, start: pointerPos(event) };
      node.fixed = true;
      svg.setPointerCapture(event.pointerId);
      return;
    }
    state.panning = { start: pointerPos(event), tx: state.tx, ty: state.ty };
    svg.classList.add("is-panning");
    svg.setPointerCapture(event.pointerId);
  });

  svg.addEventListener("pointermove", (event) => {
    const pos = pointerPos(event);
    if (state.dragging) {
      const node = state.dragging.node;
      node.x = (pos.x - state.tx) / state.k;
      node.y = (pos.y - state.ty) / state.k;
      state.moved = true;
      simulate(model, width, height, 6);
      paint();
      return;
    }
    if (state.panning) {
      state.tx = state.panning.tx + (pos.x - state.panning.start.x);
      state.ty = state.panning.ty + (pos.y - state.panning.start.y);
      state.moved = true;
      paint();
    }
  });

  function endPointer() {
    if (state.dragging) {
      const node = state.dragging.node;
      node.fixed = false;
      const moved = state.moved;
      state.dragging = null;
      if (!moved) inspect(node);
      else {
        simulate(model, width, height, 40);
        paint();
      }
    }
    if (state.panning) {
      state.panning = null;
      svg.classList.remove("is-panning");
    }
  }

  svg.addEventListener("pointerup", endPointer);
  svg.addEventListener("pointercancel", endPointer);

  svg.addEventListener("wheel", (event) => {
    event.preventDefault();
    const pos = pointerPos(event);
    const factor = event.deltaY < 0 ? 1.12 : 1 / 1.12;
    const next = Math.min(3.2, Math.max(0.45, state.k * factor));
    const ratio = next / state.k;
    state.tx = pos.x - (pos.x - state.tx) * ratio;
    state.ty = pos.y - (pos.y - state.ty) * ratio;
    state.k = next;
    paint();
  }, { passive: false });

  svg.addEventListener("keydown", (event) => {
    const group = event.target.closest(".node");
    if (!group) return;
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      const node = model.byId.get(group.dataset.id);
      if (node) inspect(node);
    }
  });

  /* -------------------------------------------------------------- controls */
  function renderLegend() {
    clear(legendEl);
    legendEl.append(el("button.legend__btn", {
      type: "button",
      "aria-pressed": state.showLines ? "true" : "false",
      onclick: () => {
        state.showLines = !state.showLines;
        renderLegend();
        paint();
      }
    }, [
      el("span.legend__swatch", { style: { "--swatch": "var(--accent)" } }),
      el("span", { text: t("lore.legend.mention") })
    ]));
  }

  searchEl.addEventListener("input", () => {
    const q = searchEl.value.trim().toLowerCase();
    if (!q) { state.focusId = null; applyHighlight(); return; }
    const hit = model.nodes.find((n) => n.label.toLowerCase().startsWith(q))
      || model.nodes.find((n) => n.label.toLowerCase().includes(q));
    if (hit) {
      state.focusId = hit.id;
      centreOn(hit);
      inspect(hit);
    }
  });

  resetEl.addEventListener("click", () => {
    state.focusId = null;
    searchEl.value = "";
    close();
    fitToView();
    paint();
  });

  window.addEventListener("resize", () => {
    const rect = svg.getBoundingClientRect();
    if (Math.abs(rect.width - width) > 40) {
      measure();
      simulate(model, width, height, 120);
      paint();
    }
  });

  return {
    render() {
      measure();
      seedPositions(model.nodes, width, height);
      simulate(model, width, height, 340);
      fitToView();
      draw();
      renderLegend();
      inspector.hidden = true;
    }
  };
}
