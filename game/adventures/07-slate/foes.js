const b = (name, pow, o = {}) => ({ name, pow, ...o }), big = (name, pow, o = {}) => ({ name, pow, big: true, wind: 1, ...o });
const note = { name: 'One more thing', art: 'asking', size: 0.8, hp: 120, atk: 44, def: 4, spd: 14, nerve: 1, weak: ['wind', 'claw'], moves: [b('Quick question', 0.65), b('While you\'re up', 0.65, { drain: 8 })] };
export const FOES = {
  note,
  elm: { name: 'A tree, talking in its sleep', art: 'bareelm', size: 1, hp: 250, atk: 50, def: 9, spd: 5, nerve: 3, weak: ['claw', 'moon'], tough: ['root'], moves: [b('Turn over', 0.95), { name: 'Pull the blanket up', t: 'self', shield: 1, heal: 14 }, big('Drop a branch', 2.3)] },
  sootbat: { name: 'A soot bat', art: 'bat', hp: 105, atk: 47, def: 3, spd: 18, nerve: 1, weak: ['wind', 'thorn'], moves: [b('Flap', 0.6), b('Bite', 0.75, { poison: 1 }), { name: 'Squeak', t: 'friends', rage: 1 }] },
  gutter: { name: 'What goes down the sink', art: 'slime', hp: 230, atk: 50, def: 5, spd: 4, nerve: 2, weak: ['moon', 'wind'], tough: ['claw'], moves: [{ name: 'Set', t: 'self', shield: 2 }, b('Overflow', 0.65, { t: 'all' }), b('Swallow', 1.2)] },
  sweeper: { boss: true, noflee: true, hint: 'It eats everything Juni plants. Wait for it to Reverse, then wall it or snare it. Wind and root jam the brushes.', name: 'Sweeper No. 4', turns: 2, art: 'beetle', size: 2.1, hp: 860, atk: 50, def: 11, spd: 7, nerve: 5, weak: ['root', 'wind'], moves: [b('Sweep up', 0.7, { eat: true }), b('Brushes', 0.95), { name: 'Reverse', t: 'self', shield: 2 }, big('Keep clear', 2.6)], half: [big('Keep clear', 2.3, { t: 'all' }), b('Sweep up', 0.75, { eat: true }), { name: 'Stoke', t: 'self', rage: 1 }, b('Brushes', 1.05)] },
  asking: { boss: true, noflee: true, hint: 'It calls more of itself, and drinks the Twine. Clear the small ones, and never face the big ask without a Guard or a wall.', name: 'The Asking', turns: 2, art: 'asking', size: 1.6, hp: 1000, atk: 51, def: 8, spd: 12, nerve: 6, weak: ['claw', 'moon'], moves: [b('Could you just', 0.8, { drain: 10 }), { name: 'One more thing', call: { kind: 'note', ...note } }, b('It won\'t take long', 1), big('Everybody\'s counting on you', 2.5)], half: [big('Everybody\'s counting on you', 2.3, { t: 'all' }), { name: 'You\'re so good at it', t: 'self', heal: 45, shield: 1 }, b('Could you just', 0.9, { drain: 14 }), b('Please', 1.15)] },
};
export const FIGHTS = {
  y_elms: { xp: 300, foes: ['elm', 'elm'], lv: 21, mul: [1.59, 3.06], hint: 'They are fast asleep. Claws and moonlight wake them up. Roots only make them comfortable.', ask: 'Two slow, heavy hitters.' },
  y_sweep: { mul: [1.18, 3.45, 0.81], xp: 460, foes: ['sweeper'], lv: 22, boss: true, ask: 'Boss. It eats the garden.' },
  y_bats: { xp: 300, foes: ['sootbat', 'sootbat', 'sootbat', 'sootbat'], lv: 22, mul: [1.45, 3.91], dark: true, hint: 'Four of them, and quick. Gust, or a Burst Pod.', ask: 'Many and quick.' },
  y_gutter: { xp: 300, foes: ['gutter', 'sootbat'], lv: 23, only: 'ami', mul: [0.8, 2.97], dark: true, hint: 'Ami is on her own. Use the moon on the slow one, and see to the bat first.', ask: 'Ami, alone.' },
  y_ask: { mul: [0.87, 3.09, 1], xp: 700, foes: ['asking'], lv: 24, boss: true, ask: 'Boss. It calls, it drinks, and it asks a great deal.' },
  y_stray: { xp: 200, foes: ['gutter', 'sootbat', 'sootbat'], lv: 23, mul: [2.52, 2.51], dark: true },
  tl_sweep: { xp: 220, coins: 90, foes: ['sweeper'], lv: 25, mul: [1.49, 3.68, 0.9] }, tl_ask: { xp: 260, coins: 110, foes: ['asking'], lv: 27, mul: [0.9, 3.91, 0.94] },
};
