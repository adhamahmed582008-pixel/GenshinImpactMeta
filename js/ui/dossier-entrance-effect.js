// dossier-entrance-effect.js — the burst of motes that plays when a dossier
// opens: light and rings from the character's picture, shaped by the element
// and, for some characters, their burst.
//
// It draws on a canvas laid over the dossier, runs once for about 1.6 seconds,
// then removes itself. Readers who ask their system for less motion get a soft
// glow alone, with nothing moving.

import { elementMotifs, characterMotifs } from "../data/dossier-entrance-motifs.js";

const RUN_TIME = 1600;
const RING_TIME = 900;
const RING_REACH = 340;

export function playDossierEntrance(host, character) {
  if (!host) return;

  const elementLook = elementMotifs[character.element] || elementMotifs.Unknown;
  const motif = { ...elementLook, ...characterMotifs[character.id] };
  const colour = getComputedStyle(host).getPropertyValue("--el").trim() || "#8b8f9c";
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  // readers who ask for less motion get the glow alone, with nothing moving
  const rings = calm ? 0 : motif.rings;

  const canvas = document.createElement("canvas");
  canvas.className = "entrance";
  canvas.setAttribute("aria-hidden", "true");
  host.append(canvas);

  const box = host.getBoundingClientRect();
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.max(1, Math.round(box.width * ratio));
  canvas.height = Math.max(1, Math.round(box.height * ratio));

  const ctx = canvas.getContext("2d");
  ctx.scale(ratio, ratio);

  // A wide panel gets a wider burst, so the effect keeps its proportions.
  const scale = Math.max(0.8, Math.min(1.8, box.width / 1000));
  const origin = burstOrigin(host, box);
  const motes = calm ? [] : makeMotes(motif, origin, scale);
  const started = performance.now();

  function frame(now) {
    const elapsed = now - started;
    ctx.clearRect(0, 0, box.width, box.height);
    drawBurst(ctx, origin, elapsed, colour, rings, scale);

    if (motes.length) {
      const step = Math.min((now - (frame.last || now)) / 1000, 0.05);
      frame.last = now;
      drawMotes(ctx, motes, step, motif, colour, scale);
    }

    if (elapsed < RUN_TIME) {
      requestAnimationFrame(frame);
    } else {
      canvas.remove();
    }
  }

  requestAnimationFrame(frame);
}

// The burst starts at the character's picture when the rail has one.
function burstOrigin(host, box) {
  const art = host.querySelector(".sheet__hero, .sheet__bust, .sheet__portrait");
  if (!art) return { x: box.width / 2, y: box.height * 0.3 };
  const rect = art.getBoundingClientRect();
  return { x: rect.left - box.left + rect.width / 2, y: rect.top - box.top + rect.height / 2 };
}

function makeMotes(motif, origin, scale) {
  const [smallest, largest] = motif.size;
  const motes = [];
  for (let i = 0; i < motif.count; i += 1) {
    const angle = Math.random() * Math.PI * 2;
    const speed = motif.spread * scale * (0.35 + Math.random());
    motes.push({
      x: origin.x + Math.cos(angle) * 36,
      y: origin.y + Math.sin(angle) * 36,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed + motif.rise * scale,
      size: (smallest + Math.random() * (largest - smallest)) * 1.35 * scale,
      rot: Math.random() * Math.PI,
      spin: (Math.random() - 0.5) * 2 * motif.spin,
      sway: Math.random() * Math.PI * 2,
      life: motif.life[0] + Math.random() * (motif.life[1] - motif.life[0]),
      age: 0
    });
  }
  return motes;
}

function drawMotes(ctx, motes, step, motif, colour, scale) {
  ctx.save();
  ctx.strokeStyle = colour;
  ctx.fillStyle = colour;
  ctx.shadowColor = colour;

  motes.forEach((mote) => {
    mote.age += step;
    if (mote.age > mote.life) return;

    mote.sway += step * 3;
    mote.x += (mote.vx + Math.sin(mote.sway) * motif.sway * scale) * step;
    mote.y += mote.vy * step;
    mote.rot += mote.spin * step;
    mote.vx *= 0.985;
    mote.vy += (motif.rise - mote.vy) * Math.min(1, step * 2);

    const left = 1 - mote.age / mote.life;
    const fadeIn = Math.min(1, mote.age / 0.12);
    ctx.globalAlpha = Math.max(0, left) * fadeIn;
    ctx.shadowBlur = 16 * motif.glow;

    ctx.save();
    ctx.translate(mote.x, mote.y);
    ctx.rotate(mote.rot);
    SHAPES[motif.shape](ctx, mote.size);
    ctx.restore();
  });

  ctx.restore();
}

// Light and rings spreading from the picture, which is what makes it read as a
// burst rather than drifting dust.
function drawBurst(ctx, origin, elapsed, colour, rings, scale) {
  if (elapsed > RING_TIME) return;
  const progress = elapsed / RING_TIME;
  const reach = RING_REACH * scale;

  const flash = Math.max(0, 1 - elapsed / 600);
  if (flash > 0) {
    const glow = ctx.createRadialGradient(origin.x, origin.y, 0, origin.x, origin.y, reach * 0.6);
    glow.addColorStop(0, colour);
    glow.addColorStop(1, "transparent");
    ctx.save();
    ctx.globalAlpha = flash * flash * 0.6;
    ctx.fillStyle = glow;
    ctx.fillRect(origin.x - reach, origin.y - reach, reach * 2, reach * 2);
    ctx.restore();
  }

  ctx.save();
  ctx.strokeStyle = colour;
  ctx.lineWidth = 2;
  for (let ring = 0; ring < rings; ring += 1) {
    const delay = ring * 0.14;
    const own = Math.min(1, Math.max(0, (progress - delay) / (1 - delay)));
    if (own <= 0) continue;
    const eased = 1 - Math.pow(1 - own, 3);
    ctx.globalAlpha = (1 - own) * 0.7;
    ctx.beginPath();
    ctx.arc(origin.x, origin.y, 12 + eased * reach * (1 - ring * 0.14), 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();
}

// Each shape draws around the mote's own centre, in a box of about 2 x size.
const SHAPES = {
  bubble(ctx, size) {
    const alpha = ctx.globalAlpha;
    ctx.globalAlpha = alpha * 0.24;
    ctx.beginPath();
    ctx.arc(0, 0, size, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = alpha;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(0, 0, size, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(-size * 0.35, -size * 0.35, size * 0.26, 0, Math.PI * 2);
    ctx.fill();
  },

  ember(ctx, size) {
    ctx.beginPath();
    ctx.arc(0, 0, size, 0, Math.PI * 2);
    ctx.fill();
  },

  bolt(ctx, size) {
    ctx.lineWidth = Math.max(1, size * 0.18);
    ctx.beginPath();
    ctx.moveTo(-size * 0.5, -size);
    ctx.lineTo(size * 0.2, -size * 0.15);
    ctx.lineTo(-size * 0.2, size * 0.1);
    ctx.lineTo(size * 0.5, size);
    ctx.stroke();
  },

  flake(ctx, size) {
    ctx.lineWidth = Math.max(1, size * 0.14);
    for (let arm = 0; arm < 3; arm += 1) {
      const angle = (arm * Math.PI) / 3;
      ctx.beginPath();
      ctx.moveTo(Math.cos(angle) * size, Math.sin(angle) * size);
      ctx.lineTo(-Math.cos(angle) * size, -Math.sin(angle) * size);
      ctx.stroke();
    }
  },

  leaf(ctx, size) {
    ctx.beginPath();
    ctx.ellipse(0, 0, size, size * 0.45, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha *= 0.6;
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.moveTo(-size, 0);
    ctx.lineTo(size, 0);
    ctx.stroke();
  },

  petal(ctx, size) {
    ctx.globalAlpha *= 0.85;
    ctx.beginPath();
    ctx.ellipse(0, 0, size * 0.7, size, 0, 0, Math.PI * 2);
    ctx.fill();
  },

  shard(ctx, size) {
    ctx.beginPath();
    ctx.moveTo(0, -size);
    ctx.lineTo(size * 0.62, size * 0.7);
    ctx.lineTo(-size * 0.62, size * 0.7);
    ctx.closePath();
    ctx.fill();
  },

  star(ctx, size) {
    ctx.lineWidth = Math.max(1, size * 0.16);
    ctx.beginPath();
    ctx.moveTo(-size, 0);
    ctx.lineTo(size, 0);
    ctx.moveTo(0, -size);
    ctx.lineTo(0, size);
    ctx.stroke();
  }
};
