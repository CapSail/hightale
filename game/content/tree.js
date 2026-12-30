// give.up: the same move, stronger. It takes the old one's place: { move or duet: { name, note, x: { times }, add: { plus }, ...set } }. picks.js puts it on.
// The one tree. who: j roots (Juni), a boughs (Ami), b heartwood (both). need: any one of these; needAll: every one.
const n = (id, name, who, x, y, cost, need, give, icon, note, o) => ({ id, name, who, x, y, cost, need, give, icon, note, ...o });
const hp = (j, a) => ({ hp: { juni: j, ami: a } }), atk = (j, a) => ({ atk: { juni: j, ami: a } });
export const TREE = [
  // heartwood, bottom to top
  n('h0', 'Two Rings', 'b', 500, 860, 0, [], {}, 'stump', 'Where they were tied together. Everything grows from here.'),
  n('h1', 'Same Blood', 'b', 500, 790, 1, ['h0'], hp(6, 6), 'f_red', 'Both: +6 health.'),
  n('h2', 'Trade Hearts', 'b', 430, 735, 1, ['h1'], { duet: 'trade' }, 'w_pink', 'New duet. Even out their health when one of them is failing.'),
  n('h3', 'Quick Thread', 'b', 570, 735, 1, ['h1'], { perk: { twine: 1.2 } }, 'w_blue', 'The Twine fills a fifth faster.'),
  n('h4', 'Already Humming', 'b', 500, 680, 2, ['h2', 'h3'], { perk: { start: 20 } }, 'w_yellow', 'Every fight starts with 20 Twine.'),
  n('h5', 'I Felt That', 'b', 425, 625, 2, ['h4'], { perk: { sharePain: -0.09 } }, 'w_red', 'Less of the hurt crosses over.'),
  n('h6', 'So Did I', 'b', 575, 625, 2, ['h4'], { perk: { shareHeal: 0.2 }, up: { hands: { name: 'Hold On Tight', x: { heal: 1.25 }, note: 'Both mend a good deal, and every bad thing falls off.' } } }, 'w_white', 'More of the mending crosses over, and holding hands mends more.'),
  n('h7', 'Harvest Moon', 'b', 500, 570, 3, ['h5', 'h6'], { duet: 'harvest' }, 'c_pumpkin3', 'New duet. Full moon, and every plant ripe, now.'),
  n('h8', 'Not Without You', 'b', 430, 515, 2, ['h7'], { perk: { fury: 0.5, reach: 0.25 } }, 'f_orange', 'When one falls, the other hits even harder, and brings her back stronger.'),
  n('h9', 'Two Sets of Hands', 'b', 570, 515, 2, ['h7'], { ...atk(2, 2), up: { thicket: { name: 'Wild Thicket', x: { pow: 1.2 }, note: 'Her roots, her moon, and no path through. Every enemy.' } } }, 'f_yellow', 'Both: +2 strength.'),
  n('h10', 'One Heart', 'b', 500, 455, 5, ['h8', 'h9'], { duet: 'heart' }, 'f_pink', 'New duet. The biggest thing they can do.'),
  // roots: planting (left)
  n('p1', 'Good Dirt', 'j', 405, 930, 1, ['h0'], atk(1.5, 0), 'c_radish0', 'Juni: +1.5 strength.'),
  n('p2', 'Mulch', 'j', 330, 985, 1, ['p1'], { move: 'mulch' }, 'c_cabbage1', 'New move. Hurry everything she has planted.'),
  n('p3', 'Fat Pods', 'j', 250, 1030, 1, ['p2'], { perk: { pod: 0.3 }, up: { burstpod: { name: 'Fat Pod', note: 'Plant it. Ripe in 2: bursts hard over every enemy.' } } }, 'c_cabbage3', 'Hits a third harder.'),
  n('p4', 'Sweet Pears', 'j', 345, 1065, 1, ['p2'], { perk: { pear: 0.4 }, up: { peartree: { name: 'Sweet Pear Tree', note: 'Plant it. Ripe in 2: drops a big sweet pear every round for 3 rounds.' } } }, 'i_pear', 'Pears mend much more.'),
  n('p5', 'Fourth Row', 'j', 265, 1120, 2, ['p3', 'p4'], { perk: { plots: 1 }, up: { mulch: { name: 'Black Gold', add: { cost: -1 }, rest: 0, note: 'Everything she has planted grows one round closer. She can do it every turn.' } } }, 'c_corn2', 'Room for a fourth plant in every fight.'),
  n('p6', 'Windfall', 'j', 175, 1095, 2, ['p3'], { move: 'windfall' }, 'cratefruit', 'New move. Rains fruit, harder for every plant.'),
  n('p7', 'Deep Breath', 'j', 185, 1180, 1, ['p5', 'p6'], { breath: { juni: 6 } }, 'c_leek3', 'Juni: +6 breath.'),
  n('p8', 'Overnight Orchard', 'j', 270, 1220, 4, ['p5', 'p7'], { perk: { quick: 1 } }, 'blossom', 'Everything she plants ripens a round sooner.'),
  n('p9', 'Old Growth', 'j', 150, 1265, 5, ['p7'], { move: 'oldgrowth' }, 'oak', 'New move. Brings the whole forest down.'),
  // roots: thorn (middle)
  n('t1', 'Splinters', 'j', 500, 950, 1, ['h0'], { perk: { thorn: 0.4 }, up: { thornwall: { name: 'Splinter Wall', note: 'Plant it. Ripe in 1: takes the next blow for both, and badly hurts whoever threw it.' } } }, 'c_grapes1', 'It cuts deeper.'),
  n('t2', 'Brier', 'j', 460, 1030, 1, ['t1'], { move: 'brier' }, 'f_violet', 'New move. The enemy bleeds.'),
  n('t3', 'Strong Back', 'j', 545, 1035, 1, ['t1'], { ...atk(1, 0), up: { staff: { name: 'Oak Staff', x: { pow: 1.2 }, note: 'A great solid whack. Gives back 3 breath.' } } }, 'logs', 'Juni: +1 strength, and a heavier stick.'),
  n('t4', 'Hooks', 'j', 435, 1115, 1, ['t2'], { perk: { bleed: 0.5 }, up: { brier: { name: 'Hooked Brier', x: { pow: 1.3 }, note: 'Hooks in deep, and stays. The enemy bleeds for 4 turns.' } } }, 'c_strawberry2', 'Bleeding bites half again as hard.'),
  n('t5', 'Know the Grain', 'j', 520, 1120, 2, ['t2', 't3'], { perk: { weak: 0.2 }, up: { snare: { name: 'Deep Snare', x: { pow: 1.3 }, add: { cost: -1 } } } }, 'trunk', 'Weak spots take even more, from both of them. Her snare costs less and hurts more.'),
  n('t6', 'Heavier Timber', 'j', 595, 1130, 2, ['t3'], { ...atk(2, 0), up: { timber: { name: 'Great Timber', x: { pow: 1.2 }, note: 'Raise it now, bring it down next turn. The biggest thing she can lift.' } } }, 'stump', 'Juni: +2 strength.'),
  n('t7', 'Kick It While It Is Down', 'j', 480, 1210, 2, ['t4', 't5'], { perk: { rattled: 0.35 } }, 'rockbig', 'Rattled enemies take far more.'),
  n('t8', 'Queen of Thorns', 'j', 560, 1225, 4, ['t5', 't6'], { perk: { thorn: 0.8 }, ...atk(2, 0), up: { thornwall: { name: 'Queen\u2019s Wall', note: 'Plant it. Ripe in 1: takes the next blow for both, and hits back like a falling tree.' } } }, 'c_grapes3', 'It hits back like Timber. +2 strength.'),
  // roots: hearth (right)
  n('c1', 'Big Lunch', 'j', 595, 930, 1, ['h0'], hp(10, 0), 'i_pie', 'Juni: +10 health.'),
  n('c2', 'Hot Cider', 'j', 670, 985, 1, ['c1'], { move: 'cider' }, 'i_cider', 'New move. Breath back for both.'),
  n('c3', 'Barkskin', 'j', 740, 1035, 1, ['c2'], { move: 'bark' }, 'bare', 'New move. Half damage for two rounds.'),
  n('c4', 'Sit Down, Eat', 'j', 655, 1070, 1, ['c2'], { perk: { guardHeal: 0.08 }, up: { graft: { name: 'Deep Graft', x: { heal: 1.2 }, note: 'Mends one of them well. The other feels half of it.' } } }, 'table', 'Guarding mends them a little.'),
  n('c5', 'Thick Skin', 'j', 735, 1125, 2, ['c3'], { def: { juni: 3 }, up: { bark: { name: 'Ironbark', add: { fxGuard: 1 }, note: 'One of them takes half damage for 3 rounds.' } } }, 'rock', 'Juni: +3 toughness.'),
  n('c6', 'Second Helping', 'j', 825, 1095, 2, ['c3'], hp(14, 6), 'grain', 'Juni +14 health, Ami +6.'),
  n('c7', 'Lungs Like a Bellows', 'j', 815, 1185, 2, ['c5', 'c6'], { perk: { sip: 1 }, up: { cider: { name: 'Strong Cider', add: { breathAll: 3 }, note: 'A good swig each. Both get 9 breath back.' } } }, 'hearth', 'Both get 1 more breath back every round.'),
  n('c8', 'Matriarch', 'j', 725, 1225, 4, ['c5', 'c7'], { ...hp(18, 10), def: { juni: 2, ami: 2 } }, 'granny', 'Health and toughness for both.'),
  // boughs: teeth (left)
  n('f1', 'Light Feet', 'a', 400, 400, 1, ['h10', 'h8', 'h7', 'h0'], { spd: { ami: 3 } }, 'w_orange', 'Ami acts sooner.'),
  n('f2', 'Sharp Teeth', 'a', 325, 345, 1, ['f1'], { perk: { teeth: 0.2 } }, 'fox', 'Everything Ami does with her teeth hits a fifth harder.'),
  n('f3', 'Pounce', 'a', 245, 300, 1, ['f2'], { move: 'pounce' }, 'reeds', 'New move. Cruel to rattled enemies.'),
  n('f4', 'Deep Pockets', 'a', 330, 260, 1, ['f2'], { perk: { cheap: 1 }, coin: 0.5 }, 'sacks', 'Half again as many coins from every fight.'),
  n('f5', 'Night Air', 'a', 250, 205, 1, ['f3', 'f4'], { breath: { ami: 6 }, up: { feint: { name: 'Round and Round', add: { tw: 6 } } } }, 'fern', 'Ami: +6 breath, and circling fills more of the Twine.'),
  n('f6', 'Into the Dark', 'a', 170, 250, 2, ['f3'], { move: 'vanish' }, 'fernbig', 'New move. Neither of them is there.'),
  n('f7', 'Raised by Wolves', 'a', 175, 155, 2, ['f5', 'f6'], { perk: { teeth: 0.3 }, spd: { ami: 2 } }, 'f_orange', 'Her teeth hit harder, and she moves sooner.'),
  n('f8', 'Cut and Run', 'a', 265, 115, 4, ['f5', 'f7'], { ...atk(0, 4) }, 'w_red', 'Ami: +4 strength.'),
  // boughs: the moon and whoever comes (middle)
  n('o1', 'Long Sight', 'a', 500, 375, 1, ['h10', 'h8', 'h9', 'h7', 'h0'], atk(0, 1.5), 'w_white', 'Ami: +1.5 strength.'),
  n('o2', 'Turn the Sky', 'a', 455, 305, 1, ['o1'], { move: 'tide' }, 'crystal', 'New move. Choose the moon you want.'),
  n('o3', 'Talons', 'a', 545, 300, 1, ['o1'], { move: 'talons' }, 'crystals', 'New move. The owl, from above.'),
  n('o4', 'Moonbath', 'a', 430, 225, 1, ['o2'], { move: 'moonbath' }, 'lilypink', 'New move. Mends under moonlight.'),
  n('o5', 'White Feathers', 'a', 515, 220, 2, ['o2', 'o3'], { perk: { wild: 0.25 } }, 'whitebird', 'Whatever Ami calls hits a quarter harder.'),
  n('o6', 'Whole Pile', 'a', 595, 215, 2, ['o3'], { move: 'feather' }, 'f_white', 'Better than Wolf Pile. Either of them, and it mends more.'),
  n('o7', 'Harvest Eyes', 'a', 470, 140, 2, ['o4', 'o5'], { perk: { full: 0.3 }, up: { moonlance: { name: 'Moonspear', x: { pow: 1.2 }, note: 'A bright hard line of moon.' } } }, 'f_yellow', 'Full moons are stronger still.'),
  n('o8', 'Pack Song', 'a', 560, 130, 4, ['o5', 'o6'], { move: 'packsong' }, 'f_blue', 'Better than Howl. The wolves come, and both of them fight braver.'),
  n('o9', 'The Whole Moon', 'a', 515, 60, 4, ['o7', 'o8'], { perk: { full: 0.3, wild: 0.2 }, ...atk(0, 2) }, 'lamp', 'Ami at the full moon is a terrible thing to meet.'),
  // boughs: the pack (right)
  n('b1', 'Broad Shoulders', 'a', 600, 400, 1, ['h10', 'h9', 'h7', 'h0'], hp(0, 10), 'f_red', 'Ami: +10 health.'),
  n('b2', 'Cornered', 'a', 675, 345, 1, ['b1'], { move: 'rend' }, 'wolfstone', 'Better than Go for the Throat. Worse for them when she is hurt.'),
  n('b3', 'Winter Coat', 'a', 755, 300, 1, ['b2'], { def: { ami: 3 } }, 'pine', 'Ami: +3 toughness.'),
  n('b4', 'A Friend in the Woods', 'a', 670, 260, 1, ['b2'], { move: 'bear' }, 'bear', 'New move. Call the Bear. One enormous blow.'),
  n('b5', 'Slept in a Heap', 'a', 750, 205, 1, ['b3', 'b4'], hp(4, 14), 'trough', 'Ami +14 health, Juni +4.'),
  n('b6', 'Den Mother', 'a', 830, 250, 2, ['b3'], { def: { ami: 2, juni: 2 } }, 'hay', 'Both: +2 toughness.'),
  n('b7', 'Hibernate', 'a', 825, 155, 2, ['b5', 'b6'], { perk: { guardHeal: 0.08 }, up: { roar: { name: 'Big Snarl', add: { cost: -2 } } } }, 'bed', 'Guarding mends even more, and her snarl costs less.'),
  n('b8', 'The Pack Does Not Move', 'a', 735, 115, 4, ['b5', 'b7'], { perk: { pack: 0.6 }, ...hp(0, 10) }, 'rockbig', 'Every wolf bites far harder. +10 health.'),
  // where roots climb and boughs hang down: these need one of each
  n('x1', 'Kitchen Garden', 'b', 120, 640, 2, [], { perk: { pear: 0.3, sip: 1 } }, 'c_tomato3', 'Pears mend more, and both breathe easier.', { needAll: ['p6', 'f6'] }),
  n('x2', 'Wolf in the Thorns', 'b', 225, 700, 2, [], { perk: { thorn: 0.4, teeth: 0.2 } }, 'deer', 'Thorns and teeth both sharpen.', { needAll: ['p3', 'f3'] }),
  n('x3', 'Moonflower', 'b', 200, 560, 4, [], { perk: { pod: 0.4, full: 0.2 } }, 'f_violet', 'Pods and full moons both grow stronger.', { needAll: ['p5', 'f5'] }),
  n('x4', 'Bear in the Kitchen', 'b', 880, 640, 2, [], hp(16, 16), 'pot0', 'Both: +16 health.', { needAll: ['c6', 'b6'] }),
  n('x5', 'Barn Door', 'b', 775, 700, 2, [], { def: { juni: 3, ami: 3 } }, 'fence', 'Both: +3 toughness.', { needAll: ['c3', 'b3'] }),
  n('x6', 'Old Married Couple', 'b', 800, 560, 4, [], { perk: { twine: 1.25, start: 15 } }, 'stool', 'The Twine fills faster and starts fuller.', { needAll: ['c5', 'b5'] }),
  // when there is nothing left to grow it goes on getting thicker, for as long as they like
  n('ring', 'Another Ring', 'b', 640, 850, 3, [], hp(3, 3), 'logs', 'A year older, a year stronger. Both: +3 health, every time.', { many: true }),
];
export const ONCE = TREE.filter((t) => !t.many);
// points for the Tree. A level gives a few, and a heartseed gives one more. All of it costs about what somebody who finishes the story, and does some of the odd jobs, has by the end
export const ptsAt = (lv) => (lv > 1 ? (lv > 7 ? 4 : 3) : 0), earned = (lv) => { let s = 0; for (let l = 2; l <= lv; l++) s += ptsAt(l); return s; };
export const NODE = Object.fromEntries(TREE.map((t) => [t.id, t]));
export const canTake = (t, have) => t.many ? ONCE.every((q) => have.includes(q.id)) : !have.includes(t.id) && (t.needAll ? t.needAll.every((k) => have.includes(k)) : t.id === 'h0' || t.need.some((k) => k === 'h0' || have.includes(k)));
export const START = { juni: { max: 62, breath: 24, atk: 15, def: 8, spd: 7 }, ami: { max: 50, breath: 24, atk: 14, def: 7, spd: 11 } };
export const GROW = { juni: { max: 9, breath: 2, atk: 1.6, def: 0.8, spd: 0.4 }, ami: { max: 7, breath: 2, atk: 1.6, def: 0.8, spd: 0.6 } };
export function build(who, lv, nodes, moves) { const s = { id: who, name: who === 'juni' ? 'Juni' : 'Ami', moves: [...moves] }; for (const k in START[who]) s[k] = START[who][k] + GROW[who][k] * (lv - 1); for (const id of nodes) { const g = NODE[id]?.give; if (!g) continue; if (g.hp) s.max += g.hp[who]; for (const k of ['atk', 'def', 'breath', 'spd']) if (g[k]?.[who]) s[k] += g[k][who]; if (g.move && (NODE[id].who === 'j') === (who === 'juni') && NODE[id].who !== 'b') s.moves.push(g.move); } for (const k of ['max', 'breath']) s[k] = Math.round(s[k]); return s; }
export function perks(nodes) { const base = { twine: 1, sharePain: 0.25, shareHeal: 0.5, pod: 1, pear: 1, thorn: 1, quick: 0, plots: 3, full: 1.5, fury: 1.6, reach: 0.35, guardHeal: 0, sip: 0, weak: 1.5, rattled: 1.5, teeth: 0, wild: 0, pack: 0, start: 0, bleed: 1 }; for (const id of nodes) { const p = NODE[id]?.give.perk || {}; for (const k in p) if (k === 'twine') base.twine *= p[k]; else if (k in base) base[k] += p[k]; } return base; }
export const duetsOf = (nodes, first) => [...first, ...nodes.map((i) => NODE[i]?.give.duet).filter(Boolean)];