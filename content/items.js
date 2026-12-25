export const ITEMS = {
  pear: { name: 'Fairweather pear', icon: 'i_pear', heal: 35, price: 12, sell: 6, note: 'Mends 35. The other one feels half.' },
  honeycake: { name: 'Honey cake', icon: 'i_cake', heal: 70, price: 30, kind: 'sweet', note: 'Mends 70. Pella uses too much honey on purpose.' },
  cider: { name: 'Flask of cider', icon: 'i_cider', breath: 14, price: 20, sell: 10, note: 'Gives back 14 breath.' },
  tonic: { name: 'Bitterleaf tonic', icon: 'i_tonic', heal: 15, clean: true, price: 16, note: 'Ends poison and mends 15. Tastes like a hedge.' },
  // growing and cooking
  ...Object.fromEntries([['carrot', 'Carrot', 5], ['radish', 'Radish', 4], ['leek', 'Leek', 6], ['pepper', 'Pepper', 8], ['pumpkin', 'Pumpkin', 14], ['corn', 'Corn', 10], ['strawberry', 'Strawberry', 9], ['tomato', 'Tomato', 7], ['cabbage', 'Cabbage', 6], ['grapes', 'Grapes', 11], ['potato', 'Potato', 5], ['onion', 'Onion', 5], ['garlic', 'Garlic', 7], ['turnip', 'Turnip', 5], ['beet', 'Beetroot', 6], ['peas', 'Peas', 7], ['aubergine', 'Aubergine', 12], ['melon', 'Melon', 17], ['raspberry', 'Raspberry', 10], ['blackberry', 'Blackberry', 9], ['artichoke', 'Artichoke', 16], ['pineapple', 'Pineapple', 24]].flatMap(([k, n, p]) => [[k, { name: n, icon: ['carrot', 'grapes', 'potato', 'onion', 'garlic', 'turnip', 'beet', 'aubergine', 'melon'].includes(k) ? `c_${k}3` : `i_${k}`, crop: true, sell: p }], ['s_' + k, { name: n + ' seed', icon: `c_${k}3`, seed: k, price: Math.ceil(p * 0.6) }]])),
  egg: { name: 'Egg', plain: true, icon: 'i_egg', crop: true, sell: 5 }, honey: { name: 'Honey', plain: true, icon: 'i_honey', crop: true, sell: 12 },
  prize: { name: 'A prize one', where: 'Now and then one bed grows something enormous. Most often under a full moon.', icon: 'c_pumpkin3', crop: true, sell: 60, note: 'It is the size of a hen. Nobody is sure what it is any more. Show it at the full moon fair in Sill, or give it to somebody.' },
  jam: { name: 'Jam', where: 'Out of the jam pan, in the larder.', icon: 'i_jam', crop: true, sell: 24, kind: 'sweet' }, pickle: { name: 'Pickle', where: 'Out of the pickle crock, in the larder.', icon: 'i_pickle', crop: true, sell: 20 }, wheel: { name: 'Cheese', where: 'Out of the cheese press, in the larder. It wants milk.', icon: 'i_wheel', crop: true, sell: 26 }, butter: { name: 'Butter', icon: 'i_butter', crop: true, sell: 12, note: 'It comes off the cheese press, along with the cheese.' },
  // wild things. first: what is said the first time. where: the hint in the almanac and the scrapbook
  ...Object.fromEntries(Object.entries({
    mint: ['Wild mint', 'i_mint', 4, 'Juni crushes a leaf, and holds it under Ami\'s nose until she sneezes.', 'Wild, by the orchard and the Mill Road.'],
    violet: ['Violet', 'w_violet', 5, 'You have to get right down on the ground to smell one. They both do.', 'Wild, in Old Row, by the clearing, and at home.'],
    hazelnut: ['Hazelnut', 'i_hazelnut', 6, 'A squirrel sees it happen, and says something unforgivable.', 'Wild, at home and by the mill.'],
    walnut: ['Walnut', 'i_walnut', 8, 'It looks like a very small brain. Ami says it has had one thought.', 'Wild, in Old Row and the Pale Hills.'],
    cherry: ['Wild cherry', 'i_cherry', 7, 'They always come in twos.', 'Wild, on the Mill Road and in Old Row.'],
    bilberry: ['Bilberry', 'i_bilberry', 6, 'Blue hands for the rest of the day. Blue everything, by the evening.', 'Wild, on the tops, and along the Fernway.'],
    morel: ['Morel', 'i_morel', 11, 'Like a tiny house for something with no taste.', 'Wild, on the Fernway and in Wolf Hollow.'],
    pennybun: ['Penny bun', 'i_pennybun', 9, 'Juni asks it first if it is anybody. It isn\'t.', 'Wild, near Grandmother and on the Fernway.'],
    chanterelle: ['Chanterelle', 'i_chanterelle', 9, 'It smells of apricots. It has never met an apricot.', 'Wild, on the Fernway and the path to the Mere.'],
    starflower: ['Starflower', 'w_white', 14, 'It only opens where there is nothing between it and the sky.', 'Wild, high up. Lantern Fell, or the top of a hill.'],
    cockle: ['Cockle', 'shell', 5, 'Shut tight. Whatever it is, it isn\'t telling.', 'On the sand, along Lantry Strand.'],
    whelk: ['Whelk', 'i_whelk', 7, 'Put it to your ear and you can hear somebody else\'s kitchen.', 'By the water: the Mere, the strand, or Hanne\'s cove.'],
  }).map(([k, [name, icon, sell, first, where]]) => [k, { name, icon, sell, first, where, crop: true, kind: 'wild' }])),
  milk: { name: 'Milk', icon: 'bucket', crop: true, sell: 9 }, flour: { name: 'Flour', icon: 'sacks', crop: true, sell: 4, price: 9, note: 'For bread, and for throwing.' },
  ...Object.fromEntries([['minnow', 'Minnow', 5], ['trout', 'Trout', 11], ['bream', 'Bream', 18], ['mackerel', 'Mackerel', 11], ['flounder', 'Flounder', 14], ['squid', 'Squid', 18], ['lobster', 'Lobster', 26], ['perch', 'Perch', 9], ['carp', 'Carp', 16], ['goldie', 'Goldie', 22], ['ghostfish', 'Ghostfish', 30], ['moonfish', 'Moonfish', 34], ['crab', 'Crab', 15], ['mussel', 'Mussel', 8], ['oyster', 'Oyster', 20], ['snapper', 'Snapper', 19], ['inkling', 'Inkling', 32], ['bluelob', 'Blue lobster', 48], ['sword', 'Swordfish', 55], ['char', 'Char', 24], ['lampfish', 'Lampfish', 30]].map(([k, n, p]) => [k, { name: n, icon: 'i_' + k, crop: true, sell: p, kind: 'fish', where: { trout: 'In the Mere, or the pond at home.', perch: 'In the pond at home, or below the mill.', carp: 'In the Mere, or below the mill.', moonfish: 'In the Mere, when the moon is full.', crab: 'Off the end of the strand.', mussel: 'Off the end of the strand.', mackerel: 'Off the strand, or Hanne\'s rocks.', minnow: 'Anywhere fresh, whether you like it or not.', bream: 'In the Mere.' }[k] || 'In the water somewhere.' }])),
  // story things, never used up by hand
  badpie: { name: "Bess's pie", icon: 'i_badpie', key: true, note: 'Grey. It has a radish in it. It has taken three attempts to get it this bad.' },
  whistle: { name: 'A tin whistle', icon: 'chest', key: true, note: 'Sixteen years under the sea. It sounds like a duck being brave.' },
  ring: { name: "Linnet's ring", icon: 'f_yellow', key: true, note: 'Plain silver, worn thin on one side by a thumb.' },
  pearl: { name: 'The one-breath pearl', icon: 'shell', key: true, note: 'Holds one breath, about an hour. Passes from mouth to mouth. No other way has been tried.' },
  letters: { name: "Pella's letters", icon: 'w_white', key: true, note: 'Three letters. Two are bills. One smells of soap.' },
};
// "3 carrots", "2 trout", "1 radish"
const SAME = new Set(['corn', 'grapes', 'trout', 'bream', 'mackerel', 'squid', 'flounder', 'milk', 'flour', 'honey', 'perch', 'carp', 'ghostfish', 'moonfish', 'snapper', 'swordfish', 'sword', 'char', 'lampfish', 'garlic', 'peas', 'jam', 'pickle', 'wheel', 'butter', 'mint', 'cider']);
export const many = (id, n) => { const w = ITEMS[id].name.toLowerCase(); return `${n} ${n === 1 || SAME.has(id) ? w : /y$/.test(w) ? w.slice(0, -1) + 'ies' : /(o|sh)$/.test(w) ? w + 'es' : w + 's'}`; };
