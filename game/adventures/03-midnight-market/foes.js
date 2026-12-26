const b = (name, pow, o = {}) => ({ name, pow, ...o }), big = (name, pow, o = {}) => ({ name, pow, big: true, wind: 1, ...o });
export const FOES = {
  buyer: { name: 'A keen buyer', art: 'mask2', hp: 150, atk: 46, def: 6, spd: 12, nerve: 2, weak: ['root', 'moon'], moves: [b('Elbow in', 0.9), big('Outbid', 2.2), b('Elbow in', 0.9)] },
  seller: { name: 'A seller of small things', art: 'mask1', hp: 160, atk: 42, def: 7, spd: 9, nerve: 3, weak: ['wind', 'claw'], moves: [{ name: 'Throw in a free one', t: 'friends', heal: 22 }, b('Hatpin', 0.8, { poison: 2 }), { name: 'Wrap it up', t: 'friends', shield: 1 }] },
  sweet: { name: 'Somebody charming', art: 'mask3', hp: 140, atk: 44, def: 4, spd: 16, nerve: 2, weak: ['thorn', 'moon'], moves: [b('Sweet nothing', 0.8, { drain: 14 }), b('Sweet nothing', 0.8, { drain: 14 }), { name: 'Laugh with the others', t: 'self', rage: 1 }] },
  collector: { boss: true, noflee: true, hint: 'It drinks the Twine and digs up the garden. Spend both before it can.', name: 'The Collector', turns: 2, art: 'mask1', size: 1.35, hp: 560, atk: 50, def: 8, spd: 11, nerve: 5, weak: ['claw', 'thorn'], moves: [b('One of those', 0.8, { eat: true }), b('And one of those', 0.9, { drain: 18 }), big('Pin it to a card', 2.5), { name: 'Admire', t: 'self', shield: 2 }], half: [big('Pin it to a card', 2.6), b('The whole set', 0.65, { t: 'all', drain: 12 }), { name: 'Admire', t: 'self', shield: 2 }, b('One of those', 0.9, { eat: true })] },
  auctioneer: { boss: true, noflee: true, hint: 'He counts. Going once, going twice, and then Gone hits you both. Be ready to snare him, wall it, or guard together on the third.', name: 'The Auctioneer', turns: 2, art: 'auctioneer', size: 1.25, hp: 720, atk: 44, def: 8, spd: 12, nerve: 5, weak: ['wind', 'moon'], moves: [b('Going once', 0.7), { name: 'Going twice', t: 'self', shield: 2 }, big('Gone', 2.3, { t: 'all' }), b('Hammer', 1.1)], half: [{ name: 'Going once', t: 'self', rage: 1 }, b('Going twice', 0.9, { drain: 12 }), big('Gone', 2.4, { t: 'all' }), b('Hammer', 1.2)] },
};
export const FIGHTS = {
  m_crowd: { mul: [3.43, 2.07], xp: 230, foes: ['buyer', 'sweet'], lv: 14, hint: 'Snare the buyer when he goes to Outbid you.', ask: 'One big blow, one Twine thief.' },
  m_rows: { mul: [1.39, 1.95], xp: 240, foes: ['seller', 'seller', 'buyer'], lv: 14, hint: 'The sellers mend everybody. Take them first.', ask: 'Healers first.' },
  m_collector: { mul: [1.13, 2.71, 0.64], xp: 330, foes: ['collector'], lv: 15, ask: 'Boss. It takes what you save up.' },
  m_auction: { mul: [1.12, 2.51, 0.91], xp: 480, foes: ['auctioneer'], lv: 16, ask: 'Boss. Count with him.' },
  m_stray: { mul: [2.46, 2.87], xp: 140, foes: ['sweet', 'sweet'], lv: 14 },
};
