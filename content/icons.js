// made by tools/icons.py: where each move's picture sits on art/icons.webp
export const ICONS = 'staff thornwall peartree burstpod snare graft timber mulch cider bark brier windfall oldgrowth tide moonbath packsong dagger moonlance lull bite pickpocket feint pounce vanish hush see gust talons feather rend maul roar hug hands thicket trade harvest heart guard reach owl howl bear'.split(' ');
const C = 8, ROWS = Math.ceil(ICONS.length / C);
export const icon = (id) => { if (id === 'kiss') id = 'trade'; const i = Math.max(0, ICONS.indexOf(id)); return `<i class="ic" style="background-position:${((i % C) * 100) / (C - 1)}% ${(Math.floor(i / C) * 100) / (ROWS - 1)}%;background-size:${C * 100}% ${ROWS * 100}%"></i>`; };
