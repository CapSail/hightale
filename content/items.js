export const ITEMS = {
  pear: { name: 'Fairweather pear', icon: 'i_pear', heal: 35, price: 12, note: 'Mends 35. The other one feels half.' },
  honeycake: { name: 'Honey cake', icon: 'i_cake', heal: 70, price: 30, note: 'Mends 70. Pella uses too much honey on purpose.' },
  cider: { name: 'Flask of cider', icon: 'i_cider', breath: 14, price: 20, note: 'Gives back 14 breath.' },
  tonic: { name: 'Bitterleaf tonic', icon: 'i_tonic', heal: 15, clean: true, price: 16, note: 'Ends poison and mends 15. Tastes like a hedge.' },
  // growing and cooking
  ...Object.fromEntries([['carrot', 'Carrot', 5], ['radish', 'Radish', 4], ['leek', 'Leek', 6], ['pepper', 'Pepper', 8], ['pumpkin', 'Pumpkin', 14], ['corn', 'Corn', 10], ['strawberry', 'Strawberry', 9], ['tomato', 'Tomato', 7], ['cabbage', 'Cabbage', 6], ['grapes', 'Grapes', 11]].flatMap(([k, n, p]) => [[k, { name: n, icon: ['carrot', 'grapes'].includes(k) ? `c_${k}3` : `i_${k}`, crop: true, sell: p }], ['s_' + k, { name: n + ' seed', icon: `c_${k}3`, seed: k, price: Math.ceil(p * 0.6) }]])),
  egg: { name: 'Egg', icon: 'i_egg', crop: true, sell: 5 }, honey: { name: 'Honey', icon: 'i_honey', crop: true, sell: 12 },
  // story things, never used up by hand
  ring: { name: "Linnet's ring", icon: 'f_yellow', key: true, note: 'Plain silver, worn thin on one side by a thumb.' },
  pearl: { name: 'The one-breath pearl', icon: 'i_egg', key: true, note: 'Holds one breath, about an hour. Passes from mouth to mouth. No other way has been tried.' },
  letters: { name: "Pella's letters", icon: 'w_white', key: true, note: 'Three letters. Two are bills. One smells of soap.' },
};
