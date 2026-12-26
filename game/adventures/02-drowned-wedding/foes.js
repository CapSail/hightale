const b = (name, pow, o = {}) => ({ name, pow, ...o }), big = (name, pow, o = {}) => ({ name, pow, big: true, wind: 1, ...o });
export const FOES = {
  lampeye: { name: 'Drowned lamp', art: 'eye', hp: 128, atk: 32, def: 5, spd: 9, nerve: 2, weak: ['wind', 'claw'], tough: ['moon'], moves: [b('Glare', 0.85, { drain: 10 }), b('Glare', 0.85, { drain: 10 }), big('Burn cold', 2.1, { t: 'all' })] },
  eel: { name: 'Bride-lace eel', art: 'eel', hp: 104, atk: 30, def: 3, spd: 15, nerve: 2, weak: ['thorn', 'claw'], moves: [b('Bite', 0.9), b('Sting', 0.75, { poison: 2 }), { name: 'Coil up', t: 'self', rage: 1 }] },
  bride: { name: 'Somebody\u2019s bride', art: 'ghost', hp: 150, atk: 33, def: 4, spd: 8, nerve: 3, weak: ['moon'], tough: ['root', 'claw', 'thorn'], mourn: true, moves: [b('Cold ring', 1), { name: 'Hum the hymn', t: 'friends', heal: 16 }, big('You go instead', 2.2)] },
  clerk: { name: 'Under-clerk', art: 'registrar', hp: 132, atk: 31, def: 7, spd: 7, nerve: 2, weak: ['wind', 'root'], moves: [{ name: 'In triplicate', t: 'friends', shield: 2 }, b('Ruler', 1.05), b('Paper cut', 0.75, { poison: 2 })] },
  registrar: { boss: true, noflee: true, hint: 'His stamps are shields. Gust blows every one of them off. Snare him before he Refuses you.', name: 'The Registrar', turns: 2, art: 'registrar', size: 1.15, hp: 430, atk: 45, def: 8, spd: 9, nerve: 5, weak: ['wind', 'thorn'], moves: [{ name: 'Stamp', t: 'self', shield: 2 }, b('Ruler', 1), big('Refused', 2.5), b('Paper cut', 0.75, { poison: 2 })], half: [{ name: 'Stamp, stamp', t: 'self', shield: 2 }, big('Refused', 2.6), { name: 'Clear the hall', t: 'all', pow: 0.7 }, b('Ruler', 1.1)] },
  shark: { name: 'The Grey Aunt', turns: 2, art: 'shark', size: 1.1, hp: 560, atk: 50, def: 6, spd: 14, nerve: 4, weak: ['moon', 'root'], boss: true, moves: [b('Brush past', 0.8), big('From underneath', 2.7), { name: 'Go round again', t: 'self', rage: 1 }, b('Bite', 1.1)] },
  vow: { boss: true, noflee: true, hint: 'The clauses are shields: Gust strips them. When it says Till Death, snare it, wall it, or guard whoever it names.', name: 'The Vow', turns: 2, art: 'vow', size: 1.35, hp: 540, atk: 49, def: 8, spd: 10, nerve: 5, weak: ['claw', 'wind'], tough: ['root'], moves: [{ name: 'To have', t: 'self', shield: 2 }, b('To hold', 1, { drain: 10 }), { name: 'In sickness', t: 'all', pow: 0.5, poison: 2 }, big('Till death', 2.6)], half: [b('To hold', 1.05, { drain: 15 }), big('Till death', 2.7, { at: 'ami' }), { name: 'Forsaking all others', t: 'all', pow: 0.7 }, { name: 'Read it again', t: 'self', shield: 2 }] },
};
export const FIGHTS = {
  d_lamps: { mul: [1.53, 2.2], xp: 170, foes: ['lampeye', 'lampeye'], lv: 9, hint: 'They drink the Twine. Gust puts them right off.', ask: 'Twine drain and a slow blow at both of you.' },
  d_eels: { mul: [1.53, 2.06], xp: 170, foes: ['eel', 'eel', 'eel'], lv: 9, hint: 'Quick and thin-skinned. Hit all three at once.', ask: 'Three fast ones. Clear them.' },
  d_brides: { mul: [1.37, 1.79], xp: 200, foes: ['bride', 'bride', 'bride'], lv: 10, hint: 'They grieve for each other. Bring them down together, by moonlight.', ask: 'They heal each other, and mourn.' },
  d_clerks: { mul: [2.22, 2.35], xp: 180, foes: ['clerk', 'clerk'], lv: 10, hint: 'Gust sends all that paper flying.', ask: 'Shields on both.' },
  d_registrar: { mul: [1.06, 1.79, 0.77], xp: 260, foes: ['registrar'], lv: 10, ask: 'Boss. Strip, then strike.' },
  d_vow: { mul: [0.93, 1.86, 0.71], xp: 360, foes: ['vow'], lv: 11, ask: 'Boss. Shields, poison, and a blow that kills.' },
  // for anybody who goes looking
  d_low: { mul: [2.3, 2.14], xp: 110, foes: ['eel', 'lampeye'], lv: 9 },
  d_nest: { xp: 120, foes: ['eel', 'eel', 'eel', 'eel'], lv: 10, mul: [1, 2.01] },
  d_aunt: { mul: [1.25, 1.7, 0.74], xp: 260, foes: ['shark'], lv: 11, boss: true, hint: 'When she goes quiet she is underneath you. Snare her, or guard.' },
};
