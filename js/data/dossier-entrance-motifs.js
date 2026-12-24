// dossier-entrance-motifs.js — what the burst of motes looks like when a
// dossier opens. One look per element, then the characters whose burst reads
// differently from their element. This is art direction, not game data: the
// shapes are drawn here, not taken from the game.
//
// shape:  bubble, ember, bolt, flake, leaf, petal, shard, star
// rise:   pixels per second once the burst settles (negative climbs)
// sway:   sideways drift, pixels per second
// spread: how hard the motes leave the picture, pixels per second
// spin:   rotation, radians per second
// life:   [shortest, longest] seconds a mote stays visible
// rings:  expanding rings around the picture
// glow:   0 to 1, how much the motes bloom

export const elementMotifs = {
  Anemo: { shape: "leaf", count: 42, rise: -70, sway: 60, spread: 70, spin: 1.2, size: [4, 9], life: [0.9, 1.5], rings: 2, glow: 0.3 },
  Geo: { shape: "shard", count: 34, rise: -40, sway: 20, spread: 110, spin: 0.6, size: [5, 11], life: [1.0, 1.6], rings: 3, glow: 0.35 },
  Electro: { shape: "bolt", count: 26, rise: -90, sway: 70, spread: 140, spin: 0, size: [6, 14], life: [0.6, 1.0], rings: 2, glow: 0.9 },
  Dendro: { shape: "petal", count: 44, rise: -60, sway: 45, spread: 60, spin: 0.8, size: [4, 9], life: [1.0, 1.6], rings: 2, glow: 0.25 },
  Hydro: { shape: "bubble", count: 44, rise: -80, sway: 40, spread: 90, spin: 0, size: [3, 10], life: [0.9, 1.5], rings: 2, glow: 0.5 },
  Pyro: { shape: "ember", count: 48, rise: -110, sway: 30, spread: 80, spin: 0, size: [2, 7], life: [0.7, 1.3], rings: 2, glow: 0.85 },
  Cryo: { shape: "flake", count: 40, rise: 40, sway: 30, spread: 90, spin: 0.7, size: [4, 10], life: [1.1, 1.7], rings: 2, glow: 0.5 },
  Unknown: { shape: "star", count: 32, rise: -40, sway: 30, spread: 70, spin: 0.4, size: [4, 10], life: [0.9, 1.5], rings: 2, glow: 0.4 }
};

// Only the fields that differ from the element's look are listed.
export const characterMotifs = {
  // Hydro
  furina: { count: 64, sway: 70, spread: 130, rings: 3, glow: 0.7 },
  neuvillette: { rise: -170, sway: 14, spread: 40, glow: 0.5 },
  mona: { shape: "star", count: 40, glow: 0.8 },
  sigewinne: { count: 56, spread: 60, glow: 0.6 },
  yelan: { shape: "shard", count: 30, spread: 150 },
  tartaglia: { shape: "shard", count: 36, spread: 160, glow: 0.8 },
  // Pyro
  mavuika: { count: 70, rise: -150, spread: 150, rings: 3, glow: 1 },
  arlecchino: { shape: "shard", count: 30, rise: -30, spread: 160, glow: 0.9 },
  hutao: { shape: "petal", count: 36, sway: 80, spread: 100, glow: 0.6 },
  klee: { count: 40, life: [0.4, 0.9], spread: 200, glow: 1 },
  yoimiya: { count: 60, life: [0.5, 1.1], spread: 220, glow: 1 },
  // Electro
  raidenshogun: { count: 34, spread: 180, glow: 1 },
  keqing: { count: 22, size: [3, 8], glow: 0.9 },
  fischl: { count: 20, rise: -120, glow: 0.8 },
  clorinde: { shape: "shard", count: 28, spread: 170 },
  flins: { count: 28, sway: 50, rings: 3, glow: 0.8 },
  ineffa: { count: 30, sway: 90, glow: 0.9 },
  // Geo
  zhongli: { count: 40, rings: 4, spread: 140 },
  albedo: { count: 26, glow: 0.5 },
  navia: { shape: "shard", count: 38, spread: 180, glow: 0.5 },
  // Anemo
  venti: { count: 56, sway: 90, spin: 1.6 },
  kaedeharakazuha: { count: 48, sway: 130, spin: 2, rise: -40 },
  wanderer: { count: 44, sway: 110, spin: 1.4, glow: 0.6 },
  xiao: { count: 34, rise: -130, sway: 80, glow: 0.7 },
  // Cryo
  ganyu: { count: 46, rings: 3 },
  kamisatoayaka: { shape: "petal", count: 44, rise: 30, sway: 50 },
  eula: { shape: "shard", count: 34, rise: 20, glow: 0.6 },
  shenhe: { count: 44, rise: -60, glow: 0.6 },
  citlali: { count: 42, spread: 120 },
  // Dendro
  nahida: { count: 54, sway: 60, rings: 3, glow: 0.4 },
  columbina: { shape: "star", count: 36, glow: 0.7 }
};
