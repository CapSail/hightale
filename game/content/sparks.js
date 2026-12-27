// Sparks: what they strike off each other in a fight, and what comes of it. Every so many, they get a minute to themselves (script-sparks.js), and from then on they fight a little better together.
// worth: what each thing they do for each other counts for, up to CAP in one fight. need: how many it takes from the one before. after: a flag that has to have happened.
export const WORTH = { onetwo: 1, stepin: 3, duet: 2, reach: 2, nottoday: 2, free: 1 }, CAP = 9;
export const MINUTES = [
  { id: 'mi_1', need: 8, name: 'The splinter', gift: 'They start every fight with 10 Twine.', perks: { start: 10 } },
  { id: 'mi_2', need: 12, name: 'Two extra apples', gift: 'Stepping in costs 5 Twine less.', perks: { stepOff: 5 } },
  { id: 'mi_3', need: 16, name: 'How to throw somebody', gift: 'A one-two gives them each 2 breath back.', perks: { air: 2 } },
  { id: 'mi_4', need: 20, name: 'The bruise', after: 'kissed', gift: 'Not Today. Once in a fight, when a blow would put one of them down, the other holds her up.', perks: { save: 1 } },
  { id: 'mi_5', need: 24, name: 'Tactics', after: 'kissed', gift: 'A new Duet: Steal a Kiss.', duet: 'kiss' },
  { id: 'mi_6', need: 28, name: 'The hay barn', after: 'kissed', gift: 'When one of them reaches for the other, she gets up with much more of her health.', perks: { reach: 0.25 } },
  { id: 'mi_7', need: 32, name: 'The bet', after: 'kissed', gift: 'They start every fight with 10 more Twine.', perks: { start: 10 } },
  { id: 'mi_8', need: 36, name: 'The way home', after: 'kissed', gift: 'A one-two hits harder still.', perks: { two: 0.15 } },
];
export const done = (flags) => MINUTES.filter((m) => flags[m.id]); export const nextOne = (flags) => MINUTES.find((m) => !flags[m.id]);
export const ready = (flags, n) => { const m = nextOne(flags); return m && n >= m.need && (!m.after || flags[m.after]) ? m : null; };
export const sceneOf = (m, flags) => (SCENED.has(m.id) ? m.id + (flags.kissed ? 'b' : 'a') : m.id); const SCENED = new Set(['mi_1', 'mi_2', 'mi_3']); // these three can come before they have kissed or after, and go differently
export const giftPerks = (flags) => { const o = {}; for (const m of done(flags)) for (const k in m.perks || {}) o[k] = (o[k] || 0) + m.perks[k]; return o; }; export const giftDuets = (flags) => done(flags).map((m) => m.duet).filter(Boolean);
