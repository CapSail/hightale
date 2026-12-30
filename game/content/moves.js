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
  // Ami. She was brought up by wolves and fights like it. kind: teeth (herself, up close: every wolf with her bites whatever she bites, or only Nettle if the move is free), moon, or call (somebody comes when she whistles).
  // over: this one is the better way of doing that one, so once she knows it the old one is gone from her list. pack: how many more wolves come, for 3 of her turns
  dagger:  { by: 'ami', kind: 'teeth', name: 'Knife and Teeth', t: 'foe', el: 'claw', pow: 0.7, cost: 0, regain: 3, anim: 'slash', note: 'Fast and rude. Only Nettle joins in. Gives back 3 breath.' },
  bite:    { by: 'ami', kind: 'teeth', over: 'dagger', name: 'Snap', t: 'foe', el: 'claw', pow: 0.4, hits: 2, cost: 0, regain: 3, anim: 'slash', note: 'In low, twice, and out. Only Nettle joins in. Gives back 3 breath.' },
  maul:    { by: 'ami', kind: 'teeth', name: 'Go for the Throat', t: 'foe', el: 'claw', pow: 1.7, cost: 5, anim: 'thrust', note: 'All of her at once, teeth first.' },
  rend:    { by: 'ami', kind: 'teeth', over: 'maul', name: 'Cornered', t: 'foe', el: 'claw', pow: 1.7, bleed: 1.1, cost: 5, anim: 'thrust', note: 'For the throat. The more hurt she is, the harder it lands.' },
  pounce:  { by: 'ami', kind: 'teeth', name: 'Pounce', t: 'foe', el: 'claw', pow: 1.1, exec: true, cost: 4, anim: 'thrust', note: 'Double damage if the enemy is rattled.' },
  feint:   { by: 'ami', kind: 'teeth', name: 'Circle', t: 'self', cost: 3, rest: 2, fx: { dodge: 1 }, tw: 8, anim: 'emote', note: 'Round and round, just out of reach. The next blow at Ami misses, and she bites back.' },
  vanish:  { by: 'ami', kind: 'teeth', name: 'Into the Dark', t: 'pair', fxAll: { dodge: 1 }, cost: 7, rest: 3, anim: 'spellcast', note: 'The next blow at each of them misses, and is answered.' },
  roar:    { by: 'ami', kind: 'teeth', name: 'Snarl', t: 'self', cost: 3, fx: { taunt: 1, guard: 1 }, anim: 'emote', note: 'Everything goes for Ami this round. She takes half, and her wolves bite whoever hits her.' },
  // the moon
  moonlance: { by: 'ami', kind: 'moon', name: 'Moonlance', t: 'foe', el: 'moon', pow: 1.5, cost: 5, anim: 'shoot', note: 'A bright thin line of moon.' },
  lull:    { by: 'ami', kind: 'moon', name: 'Lullaby', t: 'foe', cost: 5, anim: 'emote', fx: { weak: 2 }, note: 'The enemy hits half as hard for 2 rounds.' },
  tide:    { by: 'ami', kind: 'moon', name: 'Turn the Sky', t: 'self', moon: 1, cost: 3, rest: 2, anim: 'spellcast', note: 'Pushes the moon one step on. Full moon for wolves, new moon for seeds.' },
  moonbath: { by: 'ami', kind: 'moon', name: 'Moonbath', t: 'self', healSelf: 1, cost: 4, anim: 'spellcast', note: 'Mends herself. Twice as much under a full moon. Juni feels half.' },
  // whoever comes. guest: who runs in and does it
  howl:    { by: 'ami', kind: 'call', name: 'Howl', t: 'foe', el: 'claw', pow: 0.8, pack: 2, cost: 5, rest: 3, anim: 'emote', note: 'Two more wolves come in through the enemy, and stay for 3 of her turns.' },
  packsong: { by: 'ami', kind: 'call', over: 'howl', name: 'Pack Song', t: 'foe', el: 'claw', pow: 0.9, pack: 2, fxAll: { brave: 3 }, cost: 7, rest: 3, anim: 'emote', note: 'Two more wolves come for 3 of her turns, and both of them hit a quarter harder.' },
  hug:     { by: 'ami', kind: 'call', name: 'Wolf Pile', t: 'ally', other: true, heal: 0.8, cost: 5, rest: 1, fx: { guard: 1 }, tw: 10, anim: 'emote', note: 'The wolves lean on Juni, all at once. Mends her and shields her.' },
  feather: { by: 'ami', kind: 'call', over: 'hug', name: 'Whole Pile', t: 'ally', heal: 1.1, cost: 5, rest: 1, fx: { guard: 1 }, tw: 6, anim: 'emote', note: 'Wolves on top of either of them. Mends her and shields her.' },
  pickpocket: { by: 'ami', kind: 'call', guest: 'fox', name: 'Call the Fox', t: 'foe', el: 'claw', pow: 0.7, cost: 3, steal: true, anim: 'emote', note: 'In, a nip, and out again with something in its mouth.' },
  hush:    { by: 'ami', kind: 'call', guest: 'owl', name: 'Call the Owl', t: 'foes', el: 'moon', pow: 0.92, cost: 5, anim: 'spellcast', note: 'It brings the moon in under its wings, and drops it on every enemy.' },
  gust:    { by: 'ami', kind: 'call', guest: 'owl', name: 'Big Wings', t: 'foes', el: 'wind', pow: 0.5, cost: 4, strip: true, anim: 'spellcast', note: 'The owl blows away shields and good magic.' },
  see:     { by: 'ami', kind: 'call', guest: 'owl', name: 'Owl\u2019s Eyes', t: 'foe', cost: 2, fx: { seen: 4 }, anim: 'emote', note: 'Shows its weakness. It takes a third more for 4 rounds.' },
  talons:  { by: 'ami', kind: 'call', guest: 'owl', name: 'Talons', t: 'foe', el: 'wind', pow: 1.5, cost: 5, anim: 'emote', note: 'The owl, straight down out of the dark.' },
  bear:    { by: 'ami', kind: 'call', guest: 'bear', name: 'Call the Bear', t: 'foe', el: 'claw', pow: 2.6, cost: 9, rest: 4, anim: 'emote', note: 'It takes a lot of asking. It only has to do it once.' },
};
export const DUETS = {
  hands:   { name: 'Hold Hands', cost: 45, t: 'pair', heal: 1.2, clean: true, note: 'Both mend, and every bad thing falls off.' },
  thicket: { name: 'Moonlit Thicket', cost: 60, t: 'foes', el: 'moon', el2: 'root', pow: 1.9, note: 'Her roots, her moon. Every enemy.' },
  trade:   { name: 'Trade Hearts', cost: 25, t: 'pair', even: true, fxAll: { guard: 1 }, note: 'Their health evens out between them, and both take half this round.' },
  harvest: { name: 'Harvest Moon', cost: 50, t: 'pair', ripenAll: true, full: true, note: 'The moon goes full. Everything planted ripens at once.' },
  kiss:    { name: 'Steal a Kiss', cost: 35, t: 'pair', heal: 0.7, clean: true, fxAll: { brave: 2 }, note: 'Both mend a bit, shake off anything bad, and hit harder for 2 turns.' },
  heart:   { name: 'One Heart', cost: 100, t: 'foe', el: 'moon', el2: 'root', pow: 5, stop: true, note: 'Everything they have, at the same time.' },
};
export const SEEDS = {
  thorn: { name: 'Thorn Wall', ripe: 1, uses: 1 }, pear: { name: 'Pear Tree', ripe: 2, rounds: 3, heal: 0.55 }, pod: { name: 'Burst Pod', ripe: 2, pow: 1.45, el: 'thorn' },
};
export const KINDS = { teeth: 'Teeth', moon: 'Moon', call: 'Calls' }; // the three pages of what Ami can do
export const BITE = 0.2; // what one wolf adds when Ami bites something
// what is really on her list: whatever has been bettered drops off it
export const current = (moves) => { const l = [...new Set(moves)]; return l.filter((m) => MOVES[m] && !l.some((x) => MOVES[x]?.over === m)); };
export const MOONS = ['New moon', 'Waxing', 'Full moon', 'Waning'];
