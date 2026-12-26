const b = (name, pow, o = {}) => ({ name, pow, ...o }), big = (name, pow, o = {}) => ({ name, pow, big: true, wind: 1, ...o });
export const FOES = {
  scrap: { name: 'A scrap of the dark', art: 'ghost', hp: 170, atk: 48, def: 5, spd: 13, nerve: 2, weak: ['moon', 'thorn'], moves: [b('Lean on the light', 0.85, { drain: 12 }), b('Cold hand', 0.95), { name: 'Gather', t: 'self', rage: 1 }] },
  awake: { name: 'Something still awake', art: 'eye', hp: 185, atk: 44, def: 6, spd: 9, nerve: 2, weak: ['claw', 'wind'], moves: [b('Stare', 0.8, { drain: 14 }), big('See everything', 2.2, { t: 'all' })] },
  lost: { name: 'A wolf with nothing to howl at', art: 'wolf', hp: 180, atk: 52, def: 6, spd: 15, nerve: 2, weak: ['root', 'moon'], moves: [b('Snap', 0.9), { name: 'Look up', t: 'self', rage: 1 }, b('Snap', 0.9), big('Run at nothing', 2.1)] },
  brass: { name: 'A brass beetle', art: 'beetle', hp: 210, atk: 48, def: 11, spd: 7, nerve: 3, weak: ['root', 'wind'], moves: [{ name: 'Wind up', t: 'self', shield: 1 }, b('Eat what is planted', 0.7, { eat: true }), b('Tick', 1), b('Tock', 1.15)] },
  lens: { boss: true, noflee: true, hint: 'It drinks the Twine, then Focuses. Guard or snare it when it Focuses. Bear hits it hardest, and harder still under a full moon.', name: 'The Great Lens', turns: 2, art: 'eye', size: 1.7, hp: 760, atk: 47, def: 9, spd: 10, nerve: 5, weak: ['claw', 'wind'], moves: [b('Peer', 0.75, { drain: 14 }), { name: 'Turn a wheel', t: 'self', shield: 2 }, big('Focus', 2.6), b('Peer', 0.8)], half: [{ name: 'Turn a wheel', t: 'self', shield: 2 }, big('Focus', 2.5, { t: 'all' }), b('Crack', 1.1), b('Peer', 0.8, { drain: 18 })] },
  longnight: { boss: true, noflee: true, hint: 'It mends itself whenever it says Stay. Hit hard just before, or strip its shields with wind. It hates a full moon, so save Ami\'s best for one.', name: 'The Night That Stayed', turns: 2, art: 'longnight', size: 1.45, hp: 900, atk: 48, def: 8, spd: 11, nerve: 6, weak: ['moon', 'thorn'], moves: [b('A little longer', 0.85), { name: 'Stay', t: 'self', heal: 45, shield: 1 }, big('Shut your eyes', 2.4), b('A little longer', 0.85, { drain: 12 })], half: [big('Shut your eyes', 2.3, { t: 'all' }), { name: 'Stay', t: 'self', heal: 40, shield: 1 }, b('Not yet', 1.1), b('Not yet', 1.1, { drain: 14 })] },
};
export const FIGHTS = {
  n_scraps: { mul: [1.89, 2.86], xp: 260, dark: true, foes: ['scrap', 'scrap'], lv: 18, hint: 'Moon and thorns tear them. Do not let them Gather.', ask: 'Fast, and they drink the Twine.' },
  n_wolves: { mul: [2.62, 2.26], xp: 280, dark: true, foes: ['lost', 'lost', 'scrap'], lv: 18, hint: 'Lull the wolves or root them. They only want something to howl at.', ask: 'Snare the runners.' },
  n_brass: { mul: [1.05, 2.17], xp: 300, dark: true, foes: ['brass', 'brass', 'awake'], lv: 19, hint: 'The beetles eat gardens. Gust strips the shields.', ask: 'Fight without the garden.' },
  n_lens: { mul: [1.18, 3.37, 0.77], xp: 420, dark: true, foes: ['lens'], lv: 19, ask: 'Boss. A big slow blow, twice.' },
  n_last: { mul: [0.5, 2.74, 1], xp: 620, dark: true, foes: ['longnight'], lv: 20, ask: 'Boss. It heals. Out-hit it.' },
  n_stray: { mul: [1.59, 3.5], xp: 170, dark: true, foes: ['awake', 'scrap'], lv: 18 },
};
