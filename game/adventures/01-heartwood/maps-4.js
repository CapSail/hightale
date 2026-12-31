import { map, extend } from '../../engine/world.js'; import { G } from '../../engine/core.js';
const F = () => G.flags, dusk = '#c49a9c', night = '#4a5490';
// ---------- the May Show, on the green at Sill ----------
map('maygreen', { name: 'The green at Sill', w: 42, h: 38, season: 'spring', music: () => (F().show ? 'road' : 'tavern'), trees: ['oak', 'blossom', 'oak'] }, (p) => {
  p.clear(20, 19, 16, 12); p.trail([[0, 25], [10, 25], [20, 27]], 5); p.path([[20, 27], [20, 14]], 3);
  p.prop('longtable', 20, 11); p.npc('nan', 18, 9, 'down', '', { if: 'cart !show' }); p.npc('dorrit', 22, 9, 'down', '', { if: 'cart !show' });
  p.spot(16, 10, 9, 2, 'show_table', { touch: true, label: 'The judges', if: 'cart !r1' }); p.spot(16, 10, 9, 2, 'sh_judges', { touch: true, label: 'The judges', if: 'r1 !show' });
  for (const [n, x] of [['i_cabbage', 16.6], ['i_cakes', 17.8], ['i_wheel', 22.2], ['i_jam', 23.4]]) p.prop(n, x, 11, { if: '!show', soft: true, z: 0.1, oy: -40 });
  p.prop('bigpear', 20, 11, { if: 'pearout !bout', soft: true, z: 0.1, oy: -40 });
  p.prop('stall', 9, 15, { if: '!show' }); p.npc('pella', 9, 16, 'down', 'sh_pella', { if: 'cart !show' }); p.prop('barrels', 32, 16, { if: '!show' }); p.npc('hesper', 30, 16, 'down', 'sh_hesper', { if: 'cart !show' });
  p.npc('fen', 12, 22, 'right', 'sh_fen', { if: 'cart !show' }); p.npc('tam', 29, 23, 'left', 'sh_tam', { if: 'cart !show' }); p.npc('bram', 22, 28, 'left', 'sh_bram', { if: 'cart !show' }); p.foe('cow', 25, 29, null, { body: 2, if: '!show', still: true, walk: false, sight: 0 }); p.prop('hay', 27, 30, { if: '!show' });
  p.thing('board', 27, 11, 'sh_board', { label: 'Read' }); p.prop('stool', 32, 21, { if: '!show' }); p.prop('bigcabbage', 32, 21, { if: '!show !sh_guess', soft: true, z: 0.1, oy: -16 }); p.spot(32, 21, 1, 1, 'sh_guess', { touch: true, label: 'Guess the weight', if: 'cart !show', once: 'sh_guess' }); p.foe('hen', 31, 22, null, { if: 'sh_guess !show', sight: 0, id: 'showhen' });
  // the ring
  for (const [x, y] of [[16, 18], [24, 18], [16, 24], [24, 24]]) p.prop('fence', x, y); p.spot(17, 20, 7, 3, 'bout0', { touch: true, label: 'Step into the ring', if: 'r2 !show' }); p.spot(17, 20, 7, 3, 'rematch0', { touch: true, label: 'The ring', if: 'home calm' });
  for (const [x, y] of [[6, 21], [34, 25], [13, 12], [28, 28]]) { p.prop('lamp', x, y); p.light(x, y - 2, 3.4); }
  p.exit(0, 22, 1, 7, 'sill', 51, 26, { dir: 1, if: 'show', else: 'sh_leave' }); p.scatter({ w_white: 12, w_yellow: 14, w_pink: 6, f_pink: 3, bush: 4 }, 71);
});
// ---------- the Low Acre, below the orchard ----------
map('acre', { name: 'The Low Acre', w: 44, h: 38, season: 'spring', music: () => (F().truce || !F().show ? 'camp' : 'deep'), trees: ['oak', 'dark', 'oak'], tint: () => (F().alone ? night : F().home ? null : F().truce ? night : F().gate ? '#9a7088' : F().letter ? dusk : null), first: { if: 'rw3 hour1b', once: 'acre2', run: 'acre2' } }, (p) => {
  p.clear(22, 20, 15, 11); p.path([[8, 0], [8, 10], [14, 14], [21, 14]], 3); p.path([[22, 14], [22, 5]], 5); p.path([[22, 14], [30, 14], [32, 19]], 2);
  // the gate across the hill path
  p.prop('gate', 20, 7, { if: '!gate' }); p.prop('gate', 23, 7, { if: '!gate' }); p.prop('sign', 25, 9, { if: '!gate' }); p.spot(19, 7, 7, 1, 'acre_gate', { touch: true, label: 'The gate', if: '!button2 !gate' }); p.spot(19, 7, 7, 1, 'gatedown', { touch: true, label: 'Pull it down', if: 'button2 !gate' }); p.spot(18, 5, 9, 1, 'acre_path', { if: 'gate' });
  p.prop('fire', 19, 11, { if: 'gatefire !home' }); p.light(19, 11, 6, '255,180,110', { if: 'gatefire !home' }); p.prop('embers', 19, 11, { if: 'home', soft: true });
  // nineteen stumps and a hole
  let n = 0; for (const y of [16, 19, 22, 25]) for (const x of [16, 19, 22, 25, 28]) { if (x === 28 && y === 25) { p.prop('soil', x, y, { soft: true }); continue; } n++; p.prop('stumptwine', x, y); if (n % 3 === 0) p.prop('c_radish1', x, y, { if: 'home', soft: true, z: 0.1, oy: -14 }); }
  p.spot(22, 16, 1, 1, 'acre1', { touch: true, label: 'Number nine', if: 'showpear !acre1' }); p.spot(22, 16, 1, 1, 'acre_stump', { touch: true, label: 'Number nine', if: 'acre1' });
  p.prop('lowwall', 13, 18); p.prop('lowwall', 10, 18); p.spot(12, 18, 3, 1, 'acre_wall', { touch: true, label: 'The wall', if: '!gate' }); p.spot(12, 18, 3, 1, 'treaty', { touch: true, label: 'Sit down', if: 'gate !truce' }); p.spot(12, 18, 3, 1, 'acre_wall', { touch: true, label: 'The wall', if: 'truce' });
  p.prop('house2', 33, 18); p.prop('hay', 38, 18); p.spot(32, 18, 3, 1, 'acre_barn', { touch: true, label: 'The barn', if: '!pk_2' }); p.spot(32, 18, 3, 1, { exit: { to: 'barn', tx: 9, ty: 11, dir: 0 } }, { touch: true, label: 'The barn', if: 'pk_2' }); p.prop('logs', 36, 21);
  p.exit(5, 0, 7, 1, 'orchard', 22, 38, { dir: 0 }); p.scatter({ fern: 7, w_white: 9, w_violet: 6, shroombrown: 5, reedlow: 7, rock: 3 }, 73);
});
extend('orchard', (p) => { p.trail([[22, 40], [22, 45]], 4); p.exit(18, 44, 9, 2, 'acre', 8, 3, { dir: 2, if: 'showpear !alone', else: 'notyet_s' }); });
extend('sill', (p) => { p.trail([[44, 26], [55, 26]], 4); p.exit(55, 22, 1, 9, 'maygreen', 3, 25, { dir: 3 }); });
extend('hills', (p) => { p.prop('sapling', 21, 34); p.spot(21, 34, 1, 1, 'h_pear', { touch: true, label: 'A pear tree' }); p.prop('grave', 17, 37); p.spot(16, 37, 3, 1, 'button1', { touch: true, label: "Button's stone", if: 'supped !button1 !met' }); p.spot(16, 37, 3, 1, 'button2', { touch: true, label: "Button's stone", if: 'sapling !button2' }); for (const c of ['button1 !sapling', 'button2']) p.spot(16, 37, 3, 1, 'button3', { touch: true, label: "Button's stone", if: c }); p.prop('c_peas1', 19, 38, { if: 'button2', soft: true }); });
extend('fernway', (p) => { p.prop('grave', 32, 14, { ox: 0 }); p.spot(31, 14, 3, 1, 'fw_pairs', { touch: true, label: 'Read' }); });
extend('clearing', (p) => { p.prop('logs', 13, 22, { if: '!met' }); p.prop('logs', 26, 21, { if: '!met' }); p.prop('fire', 27, 26, { if: '!met' }); p.light(27, 26, 5, '255,180,110', { if: '!met' }); });
extend('millroad', (p) => { p.spot(16, 5, 15, 2, 'road0', { if: '!road0', once: 'road0' }); });
