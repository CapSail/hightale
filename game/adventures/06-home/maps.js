import { map, extend } from '../../engine/world.js'; import { G } from '../../engine/core.js';
// ---------- the house and garden, grown ----------
extend('farmhouse', (p) => {
  p.thing('crateveg', 10, 10, '@larder', { label: 'The larder', if: 'visited', nope: true }); p.prop('stool', 5, 10, { if: 'visited' }); p.prop('papers2', 5, 10, { if: 'visited', soft: true, oy: 3, ox: -11, z: 0.1 });
  p.spot(5, 10, 1, 1, 'alm0', { touch: true, label: 'An old book', if: 'visited !almanac' }); p.spot(5, 10, 1, 1, '@almanac', { touch: true, label: "Gran's almanac", if: 'almanac' });
});
extend('orchard', (p, m) => {
  p.rect(7, 31, 14, 4); for (let i = 0; i < 6; i++) { m.farm.push([8 + i * 2, 33]); p.spot(8 + i * 2, 33, 1, 1, '@plot:' + (18 + i), { touch: true, quiet: true, label: 'Garden bed', if: 'fix_long' }); }
  p.prop('barrels', 6, 27, { if: 'fix_butts', nope: true }); p.thing('cratefruit', 37, 26, '@box', { label: 'Produce box', if: 'visited', nope: true });
  for (const [x, y] of [[22, 10], [32, 11]]) p.spot(x, y, 1, 1, '@shake', { touch: true, label: 'Shake it', if: 'freed' });
  // the dog
  p.foe('dog', 42, 26, '', { body: 1, still: true, if: 'home !q_dog0 calm', id: 'gatedog', sight: 0 }); p.spot(42, 26, 1, 1, 'q_dog0', { touch: true, label: 'A dog', if: 'home !q_dog0 calm' });
  p.foe('dog', 13, 20, '', { body: 1, still: true, if: 'q_dog', id: 'ourdog', sight: 0 }); for (const [f, n] of [['dog_biscuit', 'Biscuit'], ['dog_mister', 'Mister'], ['dog_pudding', 'Pudding']]) p.spot(13, 20, 1, 1, '@pet', { touch: true, label: n, if: 'q_dog ' + f });
  // Hollister's cart
  p.prop('stall', 43, 21, { if: 'q_holl calm' }); p.npc('fen', 43, 22, 'down', 'fen1', { if: 'q_holl calm' });
  p.thing('papers', 30, 34, 'q_duke0', { label: 'A wet card', if: 'home fix_pond !q_duke0 calm' });
});
extend('sill', (p) => { p.prop('longtable', 19, 29, { if: 'fullmoon' }); for (const [n, x] of [['c_pumpkin3', 16], ['c_cabbage3', 17.6], ['i_egg', 19], ['c_corn3', 20.4], ['c_leek3', 22]]) p.prop(n, x, 29, { if: 'fullmoon', soft: true, z: 0.1, oy: -34 }); p.spot(15, 28, 9, 2, '@fair', { touch: true, label: 'The fair', if: 'fullmoon' }); });
extend('mill', (p) => { p.spot(13, 18, 2, 2, '@fish:mill', { touch: true, label: 'Fish', if: 'slept calm' }); });
extend('fell', (p) => { p.spot(11, 41, 2, 2, '@fish:tarn', { touch: true, label: 'Fish', if: 'n_done calm' }); });
// ---------- side stories, out in the Vale ----------
extend('fernway', (p) => { p.prop('stall', 10, 9, { if: 'visited !q_holl calm' }); p.npc('fen', 10, 11, 'down', 'q_holl0', { if: 'visited !q_holl calm', hot: '!q_holl0' }); });
extend('millroad', (p) => {
  p.spot(31, 27, 1, 1, 'q_wheel', { touch: true, label: 'A cartwheel', if: 'q_holl0 !q_wheel calm' }); p.foe('slime', 31, 27, '', { still: true, if: 'q_holl0 !q_wheel calm' });
  p.foe('dog', 21, 31, '', { body: 1, still: true, if: 'q_dog0 !q_dog1 calm', sight: 0 }); p.spot(21, 31, 1, 1, 'q_dog1', { touch: true, label: 'The dog', if: 'q_dog0 !q_dog1 calm' });
  p.foe('dog', 21, 31, '', { body: 1, still: true, if: 'q_dog1 !q_dog calm', sight: 0 }); p.spot(21, 31, 1, 1, 'q_dog2', { touch: true, label: 'The dog', if: 'q_dog1 !q_dog calm' }); });
extend('oldrow', (p) => {
  p.thing('chest', 11, 18, 'q_gard0', { label: 'A tin box', if: 'won_gard !q_gard0', soft: true }); p.spot(7, 18, 4, 1, 'q_gard1', { touch: true, label: "Ezra's row", if: 'q_gard0 !q_gard' }); for (const [n, x] of [['c_turnip3', 6], ['c_beet3', 8], ['c_melon3', 10]]) p.prop(n, x, 19, { if: 'q_gard', soft: true });
  p.foe('pumpking', 34, 14, 'q_pump1', { still: true, if: 'q_pump0 !q_pump', sight: 0, big: 1.5 });
});
extend('hills', (p) => { p.foe('wolf', 12, 38, '', { still: true, if: 'q_cook0', walk: false }); });
extend('watch', (p) => { p.spot(14, 10, 6, 2, 'eg_1', { if: 'eg_0 !eg_1 calm' }); });
extend('farmhouse', (p) => { p.spot(3, 9, 9, 1, 'eg_2', { if: 'eg_1 !eg_2' }); p.foe('kit', 2, 8, '', { still: true, if: 'eg_done', sight: 0, big: 1.2 }); p.spot(2, 8, 1, 1, 'eg_pet', { touch: true, label: 'Say hello', if: 'eg_done' }); });
