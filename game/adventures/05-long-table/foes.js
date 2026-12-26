const b = (name, pow, o = {}) => ({ name, pow, ...o }), big = (name, pow, o = {}) => ({ name, pow, big: true, wind: 1, ...o });
const mouse = { name: 'A mill mouse', art: 'mouse', hp: 34, atk: 19, def: 2, spd: 17, nerve: 1, weak: ['wind', 'thorn'], moves: [b('Nip', 0.6), { name: 'Squeak for help', t: 'friends', rage: 1 }, b('Nip', 0.6)] };
export const FOES = {
  mouse,
  chaff: { boss: true, hint: 'She calls her family. Hurt her while she is calling, and wall the Millstone.', name: 'Old Mother Chaff', turns: 2, art: 'rat', size: 1.7, hp: 430, atk: 37, def: 6, spd: 9, nerve: 4, weak: ['root', 'wind'], moves: [b('Bite', 0.95), { name: 'Children!', call: { kind: 'mouse', ...mouse } }, b('Bite', 0.95), big('Drop the millstone', 2.5)], half: [b('Bite', 1.05, { poison: 2 }), big('Drop the millstone', 2.5), { name: 'Not my babies', t: 'self', rage: 2 }] },
  aunt1: { name: 'Aunt Agaric', art: 'amanita', turns: 1, size: 1.25, hp: 250, atk: 36, def: 5, spd: 8, nerve: 3, weak: ['wind', 'claw'], tough: ['root'], moves: [b('Take your partner', 0.95), { name: 'And round again', t: 'friends', heal: 18 }, big('Swing her off her feet', 2.2)] },
  aunt2: { name: 'Aunt Morel', art: 'amanita', turns: 1, size: 1.1, hp: 220, atk: 34, def: 4, spd: 12, nerve: 3, weak: ['moon', 'claw'], tough: ['root'], moves: [{ name: 'Spores everywhere', t: 'all', pow: 0.5, poison: 1 }, b('Stamp', 1.05), { name: 'Faster!', t: 'friends', rage: 1 }] },
  grizz: { boss: true, hint: 'He is slow, and very strong. Snare or wall every red name. Lull works on him, too.', name: 'Somebody very large', art: 'grizzly', turns: 2, size: 1.35, hp: 500, atk: 40, def: 8, spd: 6, nerve: 5, weak: ['moon', 'thorn'], moves: [b('Swat', 1), { name: 'Stand up', t: 'self', shield: 1, rage: 1 }, big('Come down', 2.6)], half: [big('Come down', 2.7), b('Swat', 1.1), { name: 'Roar', t: 'all', pow: 0.6 }] },
  glim: { name: 'What comes when it is dark', art: 'eye', hp: 170, atk: 41, def: 5, spd: 11, nerve: 2, weak: ['moon', 'claw'], moves: [b('Stare', 0.8, { drain: 12 }), big('Put it out', 2.1), b('Stare', 0.8, { drain: 12 })] },
};
// the tales: old friends and enemies, as Hesper tells them
const again = (foes, lv, mul, o = {}) => ({ foes, lv, mul, xp: 220, coins: 90, ...o });
export const FIGHTS = {
  t_mice: { xp: 90, foes: ['mouse', 'mouse', 'mouse', 'mouse'], lv: 9, mul: [3.9, 2.7], hint: 'Gust, or a Burst Pod. There are always more mice than you think.', ask: 'Many and quick.' },
  t_chaff: { xp: 220, foes: ['chaff'], lv: 9, mul: [1.4, 2.04, 0.76], ask: 'Boss. She calls for help. Race her or sweep.' },
  t_aunts: { xp: 230, foes: ['aunt1', 'aunt2'], lv: 10, mul: [2, 2.42, 0.82], boss: true, hint: 'One of them mends the other. Stop the big Swing, and sit one of them down quickly.', ask: 'Two that help each other.' },
  t_grizz: { xp: 240, foes: ['grizz'], lv: 10, mul: [1.01, 1.96, 0.74], ask: 'Boss. Slow, enormous.' },
  t_glims: { xp: 260, foes: ['glim', 'glim', 'glim'], lv: 14, mul: [1.6, 2.4], hint: 'They drink the Twine. Spend it, or Ami can turn the moon on them.', ask: 'Three that drain.' },
  tl_bud: again(['bud', 'bee', 'bee'], 11, [1.25, 3.37]), tl_rats: again(['rat', 'rat', 'rat', 'rat', 'rat'], 11, [2.8, 3.35]), tl_queen: again(['queen'], 13, [1.91, 3.39, 0.65]), tl_wick: again(['wick'], 14, [1.35, 2.79, 0.74]),
  tl_reg: again(['registrar'], 16, [1.52, 2.8, 0.77]), tl_aunt: again(['shark'], 17, [1.91, 2.58, 0.74]), tl_vow: again(['vow'], 18, [1.34, 3.13, 0.71]), tl_coll: again(['collector'], 20, [1.52, 4.08, 0.63]), tl_lens: again(['lens'], 22, [1.51, 3.95, 0.77]), tl_night: again(['longnight'], 24, [0.74, 3.4, 1]),
};
