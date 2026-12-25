import { map } from '../../engine/world.js'; import { G } from '../../engine/core.js';
const GREEN = { w_white: 10, w_yellow: 9, w_pink: 5, fern: 6, bush: 5, shroombrown: 3 };
// ---------- Fairweather Orchard ----------
map('orchard', { name: 'Fairweather Orchard', w: 48, h: 46, season: 'spring', music: 'camp', farm: Array.from({ length: 18 }, (_, i) => [8 + (i % 6) * 2, 27 + Math.floor(i / 6) * 2]) }, (p, m) => {
  p.clear(22, 23, 18, 17); p.rect(5, 18, 34, 14); p.trail([[22, 22], [30, 24], [38, 24], [47, 24]], 6); p.path([[17, 19], [22, 22], [16, 26]], 2); p.path([[22, 22], [30, 18]], 2); p.path([[30, 24], [33, 34]], 2); p.water(36, 36, 3.4, 2.4);
  p.prop('house3', 15, 17); p.spot(16, 17, 2, 1, { exit: { to: 'farmhouse', tx: 7, ty: 10, dir: 0 } }, { touch: true, label: 'Go in' });
  p.prop('logs', 10, 17); p.prop('barrel', 20, 17); p.thing('well', 25, 17, 'o_well', { label: 'Look' });
  p.thing('blossomtall', 31, 17, 'pear', { label: 'Pick one', if: '!pear', hot: 1 }); p.prop('blossomtall', 31, 17, { if: 'pear' }); p.spot(31, 17, 1, 1, 'o_margaret', { touch: true, if: 'pear !ways', label: 'Pat her' }); p.spot(31, 17, 1, 1, 'letters1', { touch: true, if: 'pellaquest !gotletters', label: 'Look behind' }); p.spot(31, 17, 1, 1, '@travel', { touch: true, if: 'ways', label: 'Rootway' });
  for (const [x, y, n] of [[8, 11, 'oak'], [12, 10, 'blossom'], [17, 9, 'oak'], [22, 10, 'blossom'], [27, 11, 'oak'], [32, 11, 'blossom'], [35, 14, 'oak'], [36, 19, 'blossom'], [35, 29, 'oak']]) p.prop(n, x, y);
  p.spot(12, 10, 1, 1, 'o_beatrice', { touch: true }); p.spot(17, 9, 1, 1, 'o_tom', { touch: true });
  p.prop('barrels', 25, 36); p.thing('cellar', 28, 35, 'o_cellar', { label: 'Go down', soft: false }); p.path([[33, 35], [28, 37]], 2); m.doors = [{ x: 28, y: 36, w: 1, h: 1, to: 'cellar' }];
  m.farm.forEach(([x, y], k) => p.spot(x, y, 1, 1, '@plot:' + k, { touch: true, quiet: true, label: 'Garden bed', if: k > 11 ? 'fix_terrace' : k > 5 ? 'fix_beds' : '' })); p.thing('trough', 21, 27, '@water', { label: 'Water all', quiet: true });
  p.prop('fence', 34, 32, { if: '!fix_coop' }); p.prop('planks', 38, 34, { if: '!fix_coop' }); p.thing('coop', 35, 33, 'o_coop', { label: 'Coop', if: '!fix_coop' }); for (const [i, x, y] of [[1, 33, 34], [2, 32, 32], [3, 33, 30]]) p.foe('hen', x, y, null, { if: 'hensdone fix_coop', sight: 0, id: 'home' + i }); p.thing('coop', 35, 33, '@hens', { label: 'Coop', if: 'fix_coop' }); p.thing('hive', 9, 22, '@hive', { label: 'Beehive', if: 'fix_hives' });
  p.thing('wolfstone', 7, 14, 'stone1', { label: 'Look', once: 'stone1', keep: true }); p.thing('w_blue', 39, 13, 'hs1', { once: 'hs1', label: 'Look' });
  p.npc('bram', 27, 21, 'left', 'bram1', { if: 'cellar !voted', hot: 'cellar' }); p.npc('bram', 40, 22, 'left', 'bram2', { if: 'voted' }); p.npc('bram', 34, 20, 'left', 'bram_rats', { if: 'pear !cellar' });
  p.exit(46, 21, 2, 8, 'fernway', 2, 12, { if: 'packed', else: 'notyet', dir: 3 }); p.scatter({ ...GREEN, f_white: 3, f_pink: 3 }, 3);
});
map('farmhouse', { name: "Juni's kitchen", w: 15, h: 13, indoors: 'room', floor: 2, music: 'camp', tint: '#8a7868', first: { if: 'ways !home', once: 'visit1', run: 'visit1' } }, (p) => {
  p.rect(2, 4, 11, 7); p.rect(7, 11, 1, 1); p.prop('rug', 9, 8); p.prop('hearth', 4, 4); p.light(4, 3, 5); p.prop('fire', 4, 4, { z: 0.1, oy: -6, soft: true }); p.spot(3, 4, 3, 1, 'f_hearth', { touch: true, if: '!visited', label: 'Hearth' }); p.spot(3, 4, 3, 1, 'evening', { touch: true, if: 'visited', label: 'An evening in' });
  p.prop('table', 9, 7); p.spot(8, 7, 3, 1, 'pack', { touch: true, if: 'voted !packed', label: 'Pack' }); p.spot(8, 7, 3, 1, 'f_table', { touch: true, if: '!voted', label: 'Look' }); p.spot(8, 7, 3, 1, '@repair', { touch: true, if: 'packed', label: 'Mend things' }); p.prop('stool', 9, 9); p.prop('stool', 11, 8, { if: 'fix_chair' });
  p.prop('bed', 11, 5, { if: '!fix_bed' }); p.prop('bedred', 11, 5, { if: 'fix_bed' }); p.spot(10, 5, 2, 1, 'f_bed', { touch: true, label: 'Bed', if: '!visited' }); p.spot(10, 5, 2, 1, '@sleep', { touch: true, label: 'Turn in', if: 'visited' }); p.thing('pot', 7, 4, '@cook', { label: 'Cook' }); p.prop('trough', 3, 10, { if: 'fix_bath' }); p.prop('basket', 2, 7); p.prop('barrel', 12, 10);
  p.exit(7, 11, 1, 1, 'orchard', 17, 19, { dir: 2 });
});
map('cellar', { name: 'The pear cellar', w: 18, h: 17, indoors: 'cave', music: 'deep', tint: '#4a4048' }, (p) => {
  p.rect(3, 5, 12, 10); p.rect(8, 15, 2, 1); p.prop('barrels', 4, 6); p.prop('barrel', 13, 6); p.prop('cratefruit', 7, 6); p.prop('grain', 13, 11); p.prop('basket', 3, 12); p.light(9, 14, 5, '255,230,180'); p.light(4, 10, 3); p.spot(3, 8, 12, 2, 'rats', { if: '!cellar', once: 'cellar' }); p.foe('rat', 7, 8, '', { still: true, if: '!cellar' }); p.foe('rat', 10, 7, '', { still: true, if: '!cellar' });
  p.prop('roots', 11, 6); p.light(11, 5, 4.4, '255,205,150'); p.spot(10, 5, 3, 1, 'c_root', { touch: true, label: 'Look', if: 'cellar' }); p.exit(8, 15, 2, 1, 'orchard', 28, 37, { dir: 2 });
});
map('fernway', { name: 'The Fernway', w: 52, h: 26, season: 'spring', trees: ['oak', 'dark', 'oak'], music: 'road' }, (p) => {
  p.trail([[0, 12], [10, 12], [18, 16], [28, 14], [36, 9], [44, 11], [51, 11]], 6); p.clear(18, 15, 6, 4); p.clear(36, 9, 6, 4); p.clear(26, 7, 4, 3); p.trail([[28, 14], [26, 8]], 3); p.water(14, 19, 3, 1.6); p.thing('chest', 26, 5, 'fw_chest', { alt: 'chestopen', once: 'fw_chest', label: 'Open' }); p.thing('statue', 38, 7, 'fw_saint', { label: 'Look' });
  p.spot(43, 7, 2, 9, 'ridge', { if: '!met', once: 'ridge' }); p.exit(0, 8, 1, 9, 'orchard', 44, 24, { dir: 1 }); p.exit(50, 7, 2, 9, 'clearing', 5, 24, { dir: 3 }); p.foe('hen', 20, 14, 'hen1', { if: 'henquest !hen1', sight: 0, id: 'hen1' }); p.scatter({ fern: 16, w_white: 12, w_blue: 9, shroomred: 5, bush: 8, fernbig: 3 }, 5);
});
// ---------- Pale Hills ----------
map('hills', { name: 'The Pale Hills', w: 44, h: 46, season: 'summer', trees: ['pine', 'pinetall', 'pine'], music: 'deep', air: 'fly', tint: '#4a5a94' }, (p) => {
  p.clear(14, 34, 9, 7); p.clear(24, 22, 10, 7); p.clear(20, 9, 9, 5); p.clear(34, 12, 6, 5); p.trail([[14, 34], [20, 26], [24, 20], [20, 10]], 5); p.trail([[24, 20], [34, 13]], 4); p.trail([[24, 24], [34, 30], [43, 30]], 4); p.trail([[19, 28], [9, 26], [0, 26]], 5); p.trail([[20, 10], [20, 0]], 5); p.exit(16, 0, 9, 1, 'hollow', 17, 28, { dir: 0, if: 'tamquest', else: 'h_north' }); p.prop('pinetall', 10, 31); p.spot(10, 31, 1, 1, '@travel', { touch: true, if: 'ways', label: 'Rootway' }); p.water(29, 24, 3, 2);
  p.prop('fire', 13, 34); p.light(13, 34, 6); p.prop('logs', 10, 35); p.prop('sacks', 17, 32); p.prop('hay', 9, 32); p.prop('basket', 15, 36); p.spot(13, 34, 1, 1, 'h_fire', { touch: true });
  p.npc('tam', 15, 33, 'left', 'tam0', { if: '!wolves' }); p.npc('tam', 15, 33, 'left', 'tam1', { if: 'wolves !tamtold', hot: 'wolves' }); p.npc('tam', 15, 33, 'left', 'tam2', { if: 'tamtold !met' }); p.npc('tam', 15, 33, 'left', 'tam3', { if: 'met' });
  p.foe('wolf', 18, 8, '', { still: true, if: '!wolves' }); p.foe('wolf', 21, 7, '', { still: true, if: '!wolves', flip: true }); p.rect(30, 4, 1, 11, '#'); p.spot(8, 10, 22, 2, 'wolves', { if: '!wolves', once: 'wolves' }); p.thing('wolfstone', 35, 9, 'stone2', { label: 'Look', once: 'stone2', keep: true }); p.thing('w_blue', 7, 38, 'hs2', { once: 'hs2', label: 'Look' }); p.thing('chest', 37, 13, 'h_chest', { alt: 'chestopen', once: 'h_chest', label: 'Open' });
  p.exit(0, 22, 2, 9, 'clearing', 34, 24, { if: 'tamtold met', via: 'tamtold', else: 'h_leave', dir: 1 }); p.exit(42, 27, 2, 7, 'fell', 3, 57, { if: 'n_road', via: 'n_start', else: 'h_sheep', dir: 3 }); p.scatter({ rock: 8, fern: 8, reedlow: 12, w_white: 14, rockbig: 3 }, 8);
});
// ---------- Grandmother ----------
map('clearing', { name: "Grandmother's Clearing", w: 40, h: 40, season: 'summer', music: 'camp', air: 'ash', first: { if: 'dried', once: 'down', run: 'g_return' }, tint: () => (G.flags.home ? null : G.flags.freed ? '#6470a8' : G.flags.dried ? '#a08898' : '#b4acbc') }, (p) => {
  p.clear(20, 21, 14, 12); p.trail([[0, 24], [8, 24], [20, 27]], 6); p.trail([[39, 24], [31, 24], [20, 27]], 6); p.trail([[20, 27], [20, 39]], 5);
  p.prop('granny_sick', 20, 21, { if: '!freed' }); p.prop('granny', 20, 21, { if: 'freed' }); p.light(20, 14, 11, '255,225,215'); p.spot(18, 21, 5, 1, 'g_touch', { touch: true, if: 'met !ways', label: 'Touch her' }); p.spot(18, 21, 5, 1, '@travel', { touch: true, if: 'ways !down', label: 'Rootway' }); p.spot(18, 21, 2, 1, '@travel', { touch: true, if: 'down', label: 'Rootway' }); p.spot(21, 21, 2, 1, 'g_down', { touch: true, if: 'down', label: 'Go under' });
  p.props('bare', [[9, 15], [31, 16], [10, 31], [30, 32]]); p.exit(0, 20, 1, 9, 'fernway', 48, 11, { dir: 1 }); p.exit(38, 20, 2, 9, 'hills', 4, 26, { dir: 3 }); p.exit(16, 38, 9, 2, 'millroad', 23, 3, { if: 'met', dir: 2 }); p.scatter({ fern: 8, rock: 4, w_violet: 14, shroomwhite: 8, reedlow: 6 }, 11);
});
