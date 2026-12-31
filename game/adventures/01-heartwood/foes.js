// kind fields: art, hp, atk, def, spd, nerve (weak hits before it rattles), weak, tough, moves (in order, always shown first), half (moves once under half health)
const b = (name, pow, o = {}) => ({ name, pow, ...o }), big = (name, pow, o = {}) => ({ name, pow, big: true, wind: 1, ...o });
export const FOES = {
  amib: { noflee: true, name: 'Ami', art: 'ami', hp: 112, atk: 27, def: 4, spd: 11, nerve: 3, weak: ['root'], moves: [b('Crack on the shins', 0.85), b('Rap on the knuckles', 0.75), big('Sweep your legs', 1.7), { name: 'Dance about', t: 'self', shield: 1 }] },
  junib: { name: 'Juni', art: 'juni', hp: 110, atk: 16, def: 7, spd: 7, nerve: 3, weak: ['moon'], moves: [b('Apologetic thump', 0.9), { name: 'Honey', t: 'self', heal: 14 }, big('Two hands, like a gatepost', 1.8), b('Apologetic thump', 0.9)] },
  ash: { name: 'What was under the ash', art: 'flower', hp: 104, atk: 25, def: 4, spd: 5, nerve: 2, weak: ['thorn', 'moon', 'claw'], tough: ['root'], moves: [b('Lash', 0.85), b('Black sap', 0.6, { poison: 2 }), big('Pull you under', 1.9)] },
  rat: { name: 'Pear rat', art: 'rat', hp: 39, atk: 15, def: 3, spd: 6, nerve: 2, weak: ['root', 'claw'], pocket: 'pear', moves: [b('Nip', 0.8), b('Nip', 0.8), big('Leap for the throat', 1.9)] },
  wolf: { name: 'Hill wolf', art: 'wolf', hp: 41, atk: 14, def: 4, spd: 12, nerve: 2, weak: ['moon'], moves: [b('Bite', 0.9), { name: 'Howl', t: 'self', rage: 1 }, b('Bite', 1)] },
  bud: { noflee: true, hint: "Swallow is the one to fear. Root Snare stops it. Teeth hurt it most, Ami's and the wolf's.", name: 'Blightbud', turns: 2, art: 'flower', hp: 163, atk: 21, def: 5, spd: 4, nerve: 3, weak: ['claw', 'thorn'], tough: ['root'], moves: [b('Lash', 0.9), big('Swallow', 2.4), b('Lash', 0.9, { poison: 2 })] },
  bee: { name: 'Sour bee', art: 'bee', hp: 48, atk: 18, def: 1, spd: 15, nerve: 1, weak: ['thorn', 'wind'], moves: [b('Sting', 0.75), b('Sting', 0.75, { poison: 1 })] },
  jelly: { name: 'Bog jelly', art: 'slime', hp: 130, atk: 32, def: 2, spd: 3, nerve: 2, weak: ['moon', 'wind'], tough: ['claw'], moves: [{ name: 'Harden', t: 'self', shield: 2 }, b('Engulf', 1.3), b('Slap', 0.9)] },
  ghost: { name: 'Somebody\u2019s sorrow', art: 'ghost', hp: 86, atk: 22, def: 2, spd: 8, nerve: 2, weak: ['moon'], tough: ['root', 'claw', 'thorn'], mind: 'mean', mourn: true, moves: [b('Cold hand', 0.95), { name: 'Weep', t: 'friends', heal: 9 }, b('Cold hand', 0.95)] },
  beetle: { name: 'Root beetle', art: 'beetle', hp: 128, atk: 37, def: 8, spd: 5, nerve: 2, weak: ['root', 'wind'], moves: [b('Eat what is planted', 0.6, { eat: true }), b('Crunch', 1.05), { name: 'Close up', t: 'friends', shield: 1 }] },
  queen: { boss: true, hint: 'Every time she says Wrap and Drink, stop it: snare, wall or guard.', name: 'The Lady of Moonmere', turns: 2, art: 'queen', hp: 368, atk: 32, def: 6, spd: 8, nerve: 4, weak: ['moon', 'thorn'], boss: true, moves: [b('Needle', 1), { name: 'Web', t: 'all', pow: 0.55 }, big('Wrap and drink', 2.8)], half: [b('Needle', 1, { poison: 3 }), big('Wrap and drink', 2.8), { name: 'Web', t: 'all', pow: 0.7 }] },
  eye: { name: 'The Watching Knot', turns: 2, art: 'eye', hp: 168, atk: 29, def: 4, spd: 10, nerve: 2, weak: ['claw', 'moon'], moves: [b('Stare', 0.8, { drain: 15 }), big('Look straight through you', 2.2, { sure: true }), b('Stare', 0.8, { drain: 15 })] },
  worm: { name: 'Rot worm', turns: 2, art: 'worm', hp: 163, atk: 26, def: 6, spd: 4, nerve: 3, weak: ['root', 'moon'], moves: [b('Bite', 1), b('Spit', 0.7, { t: 'all', poison: 2 }), big('Come up underneath', 2.3)] },
  wick: { boss: true, noflee: true, hint: 'She hurts one of you to hurt both. Guard whoever she names.', name: 'Wick', turns: 2, art: 'wick', hp: 551, atk: 38, def: 7, spd: 9, nerve: 5, weak: ['moon', 'root'], boss: true, moves: [b('Black branch', 1), { name: 'Forty winters', t: 'all', pow: 0.6 }, big('What it felt like', 2.5, { at: 'juni' }), { name: 'Hold still, love', t: 'self', shield: 2 }], half: [big('What it felt like', 2.7, { at: 'ami' }), b('Black branch', 1.1, { drain: 10 }), { name: 'Forty winters', t: 'all', pow: 0.75 }] },
  alpha: { name: 'The White Lady of the hill', turns: 2, art: 'wolf', size: 1.4, hp: 300, atk: 27, def: 5, spd: 13, nerve: 3, weak: ['moon', 'root'], boss: true, moves: [b('Bite', 1), { name: 'Howl', t: 'self', rage: 1 }, big('Go for the throat', 2.5), b('Shake', 0.9)], half: [b('Bite', 1.1), big('Go for the throat', 2.6), { name: 'Run them down', t: 'all', pow: 0.65 }] },
  gardener: { name: 'Ezra Marl', turns: 2, art: 'ghost', size: 1.3, hp: 300, atk: 30, def: 4, spd: 6, nerve: 4, weak: ['thorn', 'moon'], tough: ['claw'], boss: true, moves: [b('Spade', 1.2), b('Pull it up by the root', 0.7, { eat: true }), big('Bury', 1.8), { name: 'Water them', t: 'self', heal: 20 }] },
};
const J = { id: 'juni', name: 'Juni', max: 62, breath: 24, atk: 15, def: 8, spd: 7, moves: ['staff'] }, A = { id: 'ami', name: 'Ami', max: 50, breath: 24, atk: 14, def: 7, spd: 11, moves: ['dagger'] };
export const START = { juni: J, ami: A };
// lv: where they should be by then; the tester uses it. ask: the question this fight asks.
export const FIGHTS = {
  bout: { sport: true, noflee: true, xp: 20, only: 'juni', foes: ['amib'], lv: 1, ask: 'A friendly. Losing is allowed.' },
  ash: { mul: [1.39, 1.77, 0.78], noflee: true, hint: 'Snare the one that means to pull you under. Moonlight and thorns do the rest.', xp: 110, foes: ['ash', 'ash'], lv: 3, ask: 'Two at once, both with a big blow.' },
  bout2: { sport: true, noflee: true, xp: 40, only: 'juni', foes: ['amib'], lv: 8, mul: [3.2, 2] },
  bout3: { sport: true, noflee: true, xp: 40, only: 'ami', foes: ['junib'], lv: 8, mul: [2.6, 1.65] },
  pears: { noflee: true, hint: 'When a name turns red, use Root Snare or Guard before it lands.', xp: 50, only: 'juni', foes: ['rat', 'rat'], lv: 1, ask: 'Learn the big blow warning. Snare or guard it.' },
  hill: { mul: [1, 0.74], noflee: true, hint: 'Snarl before they bite, and Ami takes half. Moonlance is what they are weak to.', xp: 60, only: 'ami', foes: ['wolf', 'wolf'], lv: 1, ask: 'Learn the pack. Snarl for the hits, moonlance for the weakness.' },
  bud: { mul: [1.11, 2.08, 0.63], foes: ['bud'], lv: 2, ask: 'First fight together. Stop Swallow.' },
  bees: { mul: [0.93, 1.11], hint: 'Burst Pod or Gust hits all of them at once.', xp: 100, foes: ['bee', 'bee', 'bee', 'bee'], lv: 2, ask: 'Too many to swat one at a time. Plant, or gust.' },
  bog: { mul: [2.16, 1.18], hint: 'Gust strips a shield clean off. Do not waste a big hit on one.', xp: 120, foes: ['jelly', 'jelly'], lv: 3, ask: 'Shields. Blow them off, or waste hits.' },
  sorrow: { mul: [1.03, 1.37], hint: 'Roots go straight through them. Let Ami use the moon, and Juni keep her standing.', xp: 130, foes: ['ghost', 'ghost', 'ghost'], lv: 4, ask: 'Roots do nothing. Juni keeps Ami standing.' },
  queen: { end: { t: 'The Lady is down. One of her hats has rolled to Juni\'s feet.', opts: [{ t: 'Give her back her hat', flag: 'e_queen_hat', say: ['Juni dusts it off, and holds it out. Nobody has ever handed the Lady anything.'] }, { t: 'Show her their empty hands', flag: 'e_queen_hands', say: ['Ami tells the wolf to sit, and they both hold out their empty hands. The Lady looks at them for a long time.'] }] }, mul: [1.14, 1.63, 0.57], xp: 200, foes: ['queen'], lv: 5, ask: 'Boss. Wall or snare every Wrap.' },
  roots: { mul: [1.5, 1.44], hint: 'They eat gardens. Leave the seeds in your pocket and hit hard.', xp: 130, foes: ['beetle', 'beetle', 'beetle'], lv: 6, ask: 'They eat the garden. Fight without it.' },
  knot: { mul: [0.87, 1.53], hint: 'They drink the Twine. Spend it on Duets before they can.', xp: 140, foes: ['eye', 'eye'], lv: 6, ask: 'They drink the Twine. Spend it before they do.' },
  worms: { mul: [1, 1.25], hint: 'Kill one quickly. Two sets of poison is what gets you.', xp: 150, foes: ['worm', 'worm'], lv: 7, ask: 'Poison and big blows at once. Burn one down.' },
  wick: { end: { t: 'Wick lifts her hand again, and it won\'t come down. She\'s only tired.', opts: [{ t: 'Catch her hand', flag: 'e_wick_hand', say: ['Juni catches it. It\'s freezing. It holds on.'] }, { t: 'Put the staff down', flag: 'e_wick_staff', say: ['Juni lays her staff on the floor. The knife goes down next to it. Wick looks at them as if nobody\'s ever done that.'] }] }, mul: [1.37, 1.59, 0.65], xp: 260, foes: ['wick'], lv: 8, ask: 'Boss. She hurts one to hurt both.' },
  // out in the world, for anybody who goes looking
  strays: { xp: 50, foes: ['rat', 'rat', 'rat', 'wolf'], lv: 2, mul: [1.35, 2.41] },
  cellar: { xp: 60, foes: ['rat', 'rat', 'rat', 'rat'], lv: 3, mul: [1.45, 2.46] },
  pack: { xp: 60, foes: ['wolf', 'wolf', 'wolf'], lv: 3, mul: [3.95, 2.91] },
  lurk: { xp: 60, foes: ['ghost', 'jelly'], lv: 3, mul: [1.6, 1.18] },
  bog2: { mul: [1.94, 1.16], xp: 60, foes: ['jelly', 'jelly', 'bee'], lv: 4 },
  row: { xp: 60, foes: ['ghost', 'ghost'], lv: 4, mul: [0.84, 2.66] },
  weeds: { mul: [0.87, 1.79], xp: 60, foes: ['bud', 'bee', 'bee'], lv: 4 },
  gardener: { end: { t: 'Ezra Marl has stopped. He\'s leaning on his spade, and he can\'t see where he was up to.', opts: [{ t: 'Step off his seedlings', flag: 'e_gardener_step', say: ['They step off, very carefully, one foot at a time. He looks at their boots. He nods.'] }, { t: 'Tell him it\'s good soil', flag: 'e_gardener_soil', say: ['Juni crumbles a bit of it, and says so. "It is," says Ezra Marl. "It is good soil."'] }] }, xp: 110, foes: ['gardener'], lv: 5, mul: [1.44, 1.83, 1.07], boss: true, tint: '#7c88b8', hint: 'He pulls up whatever Juni plants. Moonlight and thorns get through to him.' },
  alpha: { end: { t: 'The white wolf is down, and shaking. She shows her teeth, but she\'s crying while she does it.', opts: [{ t: 'Put the knife down', flag: 'e_alpha_knife', say: ['Ami throws it a long way off, so the wolf can see it go.'] }, { t: 'Howl, very quietly', flag: 'e_alpha_howl', say: ['Ami does the one she knows. It\'s not a good one. The wolf\'s ears go up.'] }] }, xp: 110, foes: ['alpha'], lv: 5, mul: [1.79, 2.09, 0.72], boss: true, hint: 'Snare her before she goes for the throat. Moonlight hurts what is in her.' },
  grubs: { xp: 70, foes: ['beetle', 'beetle'], lv: 6, mul: [2.25, 1.78] },
  grubs2: { mul: [1.16, 1.78], xp: 80, foes: ['worm', 'beetle'], lv: 6 },
  deep: { mul: [1, 1.71], xp: 90, foes: ['worm', 'eye'], lv: 7 },
};
