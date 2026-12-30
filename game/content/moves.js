// Every move is data. t: foe | foes | ally | self | pair | plot. el: weakness word. cost: breath. pow: strength. tw: Twine gained.
export const MOVES = {
  // Juni
  staff:   { by: 'juni', name: 'Staff', t: 'foe', el: 'root', pow: 1, cost: 0, anim: 'slash', note: 'A good solid whack. Gives back 3 breath.', regain: 3 },
  thornwall: { by: 'juni', name: 'Thorn Wall', t: 'plot', seed: 'thorn', cost: 4, rest: 1, one: true, anim: 'spellcast', note: 'Plant it. Ripe in 1: takes the next blow for both, and hurts whoever threw it.' },
  peartree: { by: 'juni', name: 'Pear Tree', t: 'plot', seed: 'pear', cost: 6, one: true, anim: 'spellcast', note: 'Plant it. Ripe in 2: drops a warm pear every round for 3 rounds.' },
  burstpod: { by: 'juni', name: 'Burst Pod', t: 'plot', seed: 'pod', cost: 5, anim: 'spellcast', note: 'Plant it. Ripe in 2: bursts over every enemy.' },
  snare:   { by: 'juni', name: 'Root Snare', t: 'foe', el: 'root', pow: 0.7, cost: 4, rest: 1, anim: 'thrust', hold: 1, note: 'Holds it fast: it does nothing at all for a whole round. Nothing can be held twice running.' },
  graft:   { by: 'juni', name: 'Graft', t: 'ally', heal: 1.25, cost: 6, anim: 'spellcast', note: 'Mends one of them. The other feels half of it.' },
  timber:  { by: 'juni', name: 'Timber', t: 'foe', el: 'root', pow: 2.4, cost: 8, wind: 1, anim: 'slash', note: 'Raise it now, bring it down next turn. Enormous.' },
  mulch:   { by: 'juni', name: 'Mulch', t: 'self', ripen: 1, cost: 3, rest: 1, anim: 'thrust', note: 'Everything she has planted grows one round closer.' },
  cider:   { by: 'juni', name: 'Hot Cider', t: 'pair', breathAll: 6, cost: 2, rest: 3, anim: 'emote', note: 'A swig each. Both get 6 breath back.' },
  bark:    { by: 'juni', name: 'Barkskin', t: 'ally', fx: { guard: 2 }, cost: 4, anim: 'spellcast', note: 'One of them takes half damage for 2 rounds.' },
  brier:   { by: 'juni', name: 'Brier', t: 'foe', el: 'thorn', pow: 0.7, cost: 4, bleedFoe: 4, anim: 'thrust', note: 'Hooks in and stays. The enemy bleeds for 4 turns.' },
  windfall: { by: 'juni', name: 'Windfall', t: 'foes', el: 'thorn', pow: 0.55, perPlant: 0.3, cost: 6, anim: 'spellcast', note: 'Fruit falls on every enemy. Stronger for each thing planted.' },
  oldgrowth: { by: 'juni', name: 'Old Growth', t: 'foes', el: 'root', pow: 1.7, cost: 10, wind: 1, anim: 'slash', note: 'Raise it now, bring the forest down on all of them next turn.' },
  // Ami, as herself
  tide:    { by: 'ami', shape: 'woman', name: 'Turn the Sky', t: 'self', moon: 1, cost: 3, rest: 2, anim: 'spellcast', note: 'Pushes the moon one step on. Full moon for beasts, new moon for seeds.' },
  moonbath: { by: 'ami', shape: 'woman', name: 'Moonbath', t: 'self', healSelf: 1, cost: 4, anim: 'spellcast', note: 'Mends herself. Twice as much under a full moon. Juni feels half.' },
  packsong: { by: 'ami', shape: 'woman', name: 'Pack Song', t: 'pair', fxAll: { brave: 3 }, cost: 6, rest: 3, anim: 'emote', note: 'Both hit a quarter harder for 3 rounds.' },
  dagger:  { by: 'ami', shape: 'woman', name: 'Quick Knife', t: 'foe', el: 'claw', pow: 0.9, cost: 0, regain: 3, anim: 'slash', note: 'Fast and rude. Gives back 3 breath.' },
  moonlance: { by: 'ami', shape: 'woman', name: 'Moonlance', t: 'foe', el: 'moon', pow: 1.5, cost: 5, anim: 'shoot', note: 'A bright thin line of moon.' },
  lull:    { by: 'ami', shape: 'woman', name: 'Lullaby', t: 'foe', cost: 5, anim: 'emote', fx: { weak: 2 }, note: 'The enemy hits half as hard for 2 rounds.' },
  // fox
  bite:    { by: 'ami', shape: 'fox', name: 'Snap', t: 'foe', el: 'claw', pow: 0.65, hits: 2, cost: 0, regain: 2, note: 'Two quick bites.' },
  pickpocket: { by: 'ami', shape: 'fox', name: 'Pickpocket', t: 'foe', el: 'claw', pow: 0.6, cost: 3, steal: true, note: 'Bite, and come away with something.' },
  feint:   { by: 'ami', shape: 'fox', name: 'Feint', t: 'self', cost: 3, rest: 2, fx: { dodge: 1 }, tw: 8, note: 'The next blow at Ami misses, and she bites back.' },
  pounce:  { by: 'ami', shape: 'fox', name: 'Pounce', t: 'foe', el: 'claw', pow: 1.1, exec: true, cost: 4, note: 'Double damage if the enemy is rattled.' },
  vanish:  { by: 'ami', shape: 'fox', name: 'Vanish', t: 'pair', fxAll: { dodge: 1 }, cost: 7, rest: 3, note: 'The next blow at each of them misses, and is answered.' },
  // owl
  hush:    { by: 'ami', shape: 'owl', name: 'Hush', t: 'foes', el: 'moon', pow: 0.85, cost: 5, note: 'Moonlight falls on every enemy.' },
  see:     { by: 'ami', shape: 'owl', name: 'Night Eyes', t: 'foe', cost: 2, fx: { seen: 4 }, note: 'Shows its weakness. It takes a third more for 4 rounds.' },
  gust:    { by: 'ami', shape: 'owl', name: 'Gust', t: 'foes', el: 'wind', pow: 0.45, cost: 4, strip: true, note: 'Blows away shields and good magic.' },
  talons:  { by: 'ami', shape: 'owl', name: 'Talons', t: 'foe', el: 'wind', pow: 1.35, cost: 5, note: 'Straight down out of the dark.' },
  feather: { by: 'ami', shape: 'owl', name: 'Underwing', t: 'ally', heal: 1, cost: 5, note: 'Folds a wing round one of them and mends her.' },
  // bear
  rend:    { by: 'ami', shape: 'bear', name: 'Rend', t: 'foe', el: 'claw', pow: 1, bleed: 1.6, cost: 4, note: 'The more hurt she is, the harder it lands.' },
  maul:    { by: 'ami', shape: 'bear', name: 'Maul', t: 'foe', el: 'claw', pow: 1.7, cost: 5, note: 'Both paws.' },
  roar:    { by: 'ami', shape: 'bear', name: 'Roar', t: 'self', cost: 3, fx: { taunt: 1, guard: 1 }, note: 'Everything goes for the bear this round. She takes half.' },
  hug:     { by: 'ami', shape: 'bear', name: 'Bear Hug', t: 'ally', other: true, heal: 0.8, cost: 5, fx: { guard: 1 }, tw: 10, note: 'Holds Juni close: mends her and shields her.' },
};
export const DUETS = {
  hands:   { name: 'Hold Hands', cost: 45, t: 'pair', heal: 1.2, clean: true, note: 'Both mend, and every bad thing falls off.' },
  thicket: { name: 'Moonlit Thicket', cost: 60, t: 'foes', el: 'moon', el2: 'root', pow: 1.9, note: 'Her roots, her moon. Every enemy.' },
  trade:   { name: 'Trade Hearts', cost: 25, t: 'pair', even: true, fxAll: { guard: 1 }, note: 'Their health evens out between them, and both take half this round.' },
  harvest: { name: 'Harvest Moon', cost: 50, t: 'pair', ripenAll: true, full: true, note: 'The moon goes full. Everything planted ripens at once.' },
  kiss:    { woman: true, name: 'Steal a Kiss', cost: 35, t: 'pair', heal: 0.7, clean: true, fxAll: { brave: 2 }, note: 'Both mend a bit, shake off anything bad, and hit harder for 2 turns.' },
  heart:   { name: 'One Heart', cost: 100, t: 'foe', el: 'moon', el2: 'root', pow: 5, stop: true, note: 'Everything they have, at the same time.' },
};
export const SEEDS = {
  thorn: { name: 'Thorn Wall', ripe: 1, uses: 1 }, pear: { name: 'Pear Tree', ripe: 2, rounds: 3, heal: 0.55 }, pod: { name: 'Burst Pod', ripe: 2, pow: 1.45, el: 'thorn' },
};
export const SHAPES = { woman: { name: 'Ami', atk: 1, def: 1, spd: 0 }, fox: { name: 'Fox', atk: 1, def: 0.85, spd: 5 }, owl: { name: 'Owl', atk: 1.1, def: 0.8, spd: 2 }, bear: { name: 'Bear', atk: 1.1, def: 1.5, spd: -4 } };
export const MOONS = ['New moon', 'Waxing', 'Full moon', 'Waning'];
