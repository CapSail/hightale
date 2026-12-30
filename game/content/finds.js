// What turns up in barrels, baskets and chests. Kinds: what a thing is, how often it has something, and what it tends to hold. A list entry is [item, weight].
export const KINDS = {
  barrel: { as: 'barrel', say: 'Peek' }, barrels: { as: 'barrel', say: 'Peek' }, sacks: { as: 'sack', say: 'Rummage' }, grain: { as: 'sack', say: 'Rummage' }, hay: { as: 'hay', say: 'Rummage' },
  logs: { as: 'logs', say: 'Rummage' }, crateveg: { as: 'veg', say: 'Rummage' }, cratefruit: { as: 'fruit', say: 'Rummage' }, basket: { as: 'basket', say: 'Peek' }, drawers: { as: 'drawer', say: 'Peek' }, desk: { as: 'drawer', say: 'Peek' }, chest: { as: 'chest', say: 'Open' },
};
export const HOLDS = {
  barrel: { odds: 0.55, coins: 34, list: [['cider', 14], ['pear', 14], ['minnow', 6], ['cabbage', 10], ['s_leek', 6], ['tonic', 6], ['pepperpot', 6]] },
  sack: { odds: 0.55, coins: 14, list: [['flour', 30], ['corn', 16], ['s_corn', 14], ['s_pumpkin', 8], ['s_radish', 12]] },
  logs: { odds: 0.5, coins: 40, list: [['egg', 26], ['s_carrot', 12], ['s_radish', 12], ['honey', 6]] },
  hay: { odds: 0.5, coins: 30, list: [['egg', 40], ['s_carrot', 14], ['s_strawberry', 10]] },
  veg: { odds: 0.6, coins: 10, list: [['carrot', 16], ['leek', 16], ['radish', 16], ['pepper', 12], ['pumpkin', 6], ['tomato', 14]] },
  fruit: { odds: 0.6, coins: 8, list: [['pear', 34], ['grapes', 20], ['strawberry', 20]] },
  basket: { odds: 0.5, coins: 18, list: [['egg', 20], ['strawberry', 18], ['s_tomato', 12], ['s_grapes', 10], ['pear', 12]] },
  drawer: { odds: 0.5, coins: 44, list: [['tonic', 14], ['s_pepper', 12], ['honey', 8], ['s_strawberry', 10]] },
  chest: { odds: 0.88, coins: 40, rich: true, list: [['honeycake', 16], ['tonic', 16], ['cider', 16], ['pepperpot', 10], ['honey', 10], ['s_pumpkin', 8], ['s_grapes', 8]] },
};
export const EMPTY = {
  any: ['Dust, and the ghost of an onion.', 'A spider, who was here first.', 'Empty. Somebody has even swept it.', 'One bean. It looks settled.', 'One sock. Not hers.', 'Nails, all of them bent.', 'A note that says: nice try.', 'Nothing. It is very good at it, though.', 'A button. It goes back where it was.', 'Crumbs. Somebody got here first, and enjoyed it.', 'A mouse, a very small bed, and an awkward silence.'],
  barrel: ['Rainwater, and a beetle doing lengths.', 'It smells of cider. That is all the cider there is.', 'It used to be apples.', 'Empty. It says hello back, though.'],
  sack: ['Flour, once.', 'More sacks. It is a sack of sacks.', 'A hole at the bottom, which explains the rest.'],
  logs: ['Logs, and behind the logs, more logs.', 'A hedgehog, asleep. The log goes back very gently.', 'One splinter. It is in her thumb now.'],
  hay: ['Hay, all the way down.', 'A needle. Honestly, nobody was even looking.', 'A hen, who would like some privacy.'],
  veg: ['Leaves. Whatever was under them has been supper.', 'One potato with a face. Put it back.'],
  fruit: ['Stalks. A wasp, thinking it over.', 'Somebody has had one bite out of each and left.'],
  basket: ['Wicker, and air.', 'A cat-shaped dent, still warm.'],
  drawer: ['String. There is always a drawer that is only string.', 'Keys to something that is not here any more.', 'Three pencils, all broken in the same place.'],
  chest: ['A smaller chest. Empty as well.', 'All that lock, and nothing in it.'],
  sea: ['Water. In fairness, it is all water down here.', 'A crab, who points at the sign. There is no sign.'],
};
// odds and ends: each turns up once, anywhere. Every fourth one has a heartseed stuck to it
export const CURIOS = [
  { id: 'candle', icon: 'candle', name: 'A candle with teeth marks', note: 'Something tried it, then came back and tried the other end.' },
  { id: 'half1', icon: 'papers', name: 'Half a love letter', note: 'It stops at "and as for your knees".' },
  { id: 'summer', icon: 'vase', name: 'A bottle of last summer', note: 'Smells of cut hay and somebody laughing two fields away.' },
  { id: 'shell', icon: 'shell', name: 'A shell that hums', note: 'It only knows the one tune. It is getting better.' },
  { id: 'buttons', icon: 'shells', name: 'Two buttons and a snail', note: 'The snail is in charge.' },
  { id: 'stone', icon: 'i_egg', name: 'A stone egg', note: 'Worn smooth on top. Some hen was very patient with it.' },
  { id: 'half2', icon: 'papers2', name: 'The other half of the letter', note: '"They are the best in the valley, and I have asked around."', if: 'half1' },
  { id: 'shroom', icon: 'shroomred', name: 'A wooden mushroom', note: 'Hand painted. One of the spots is a thumbprint.' },
  { id: 'night', icon: 'crystal', name: 'A splinter of night', note: 'It stays dark at noon. Good for naps.' },
  { id: 'cheese', icon: 'i_cheese', name: 'A very old cheese', note: 'There is a date on it, and an apology.' },
  { id: 'gerald', icon: 'bucket', name: 'A bucket called Gerald', note: 'It is written on the side. There is a hole in Gerald.' },
  { id: 'gourd', icon: 'i_old', name: 'A gourd that looks like Bram', note: 'Nobody is to mention this to Bram.' },
  { id: 'saint', icon: 'statue', name: 'A saint the size of a thumb', note: 'Looks after things that were here a minute ago.' },
  { id: 'mirror', icon: 'mirror', name: 'A mirror with manners', note: 'It waits until you have done your hair.' },
  { id: 'fish', icon: 'i_minnow', name: 'A carved fish', note: 'On the bottom, in small letters: horse.' },
  { id: 'picture', icon: 'picture', name: 'A very small painting', note: 'Two people on a hill, sharing one coat.' },
];
