import { rosterIndex } from '/workspace/genshin-codex/js/data/roster-index.js';
import * as man from '/workspace/genshin-codex/js/data/artwork-manifest.js';

console.log('entries', rosterIndex.length);
console.log('unique', new Set(rosterIndex.map((c) => c.id)).size);
const byRarity = {};
rosterIndex.forEach((c) => { byRarity[c.rarity] = (byRarity[c.rarity] || 0) + 1; });
console.log('by rarity', JSON.stringify(byRarity));
const noArt = rosterIndex.filter((c) => !man.characterPortraits[c.id]).map((c) => c.id);
console.log('no portrait (' + noArt.length + '):', noArt.join(', '));
const dupNames = {};
rosterIndex.forEach((c) => { dupNames[c.name] = (dupNames[c.name] || 0) + 1; });
console.log('dup names', JSON.stringify(Object.entries(dupNames).filter(([, n]) => n > 1)));
