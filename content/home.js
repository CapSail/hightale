export const RECIPES = {
  soup: { name: 'Leek and carrot soup', icon: 'i_soup', need: { leek: 1, carrot: 1 }, buff: { hp: 18 }, note: 'Both: +18 health.' },
  eggs: { name: 'Eggs with peppers', icon: 'i_fried', need: { egg: 2, pepper: 1 }, buff: { atk: 3 }, note: 'Both: +3 strength.' },
  slaw: { name: 'Sharp slaw', icon: 'i_slaw', need: { cabbage: 1, radish: 1 }, buff: { breath: 8 }, note: 'Both: +8 breath.' },
  pie: { name: 'Pumpkin pie', icon: 'i_pie', need: { pumpkin: 1, egg: 1, honey: 1 }, buff: { hp: 25, def: 3 }, left: 4, note: 'Both: +25 health, +3 toughness.' },
  chowder: { name: 'Corn chowder', icon: 'i_chowder', need: { corn: 2, leek: 1 }, buff: { hp: 15, breath: 6 }, left: 4, note: 'Both: +15 health, +6 breath.' },
  tart: { name: 'Strawberry tart, two forks', icon: 'i_tart', need: { strawberry: 2, honey: 1 }, buff: { atk: 3, breath: 6 }, left: 4, note: 'Both: +3 strength, +6 breath.' },
  stew: { name: 'Everything stew', icon: 'i_stew', need: { tomato: 1, corn: 1, cabbage: 1, pepper: 1 }, buff: { hp: 30, atk: 4, def: 2 }, left: 5, note: 'Both: +30 health, +4 strength, +2 toughness.' },
};
export const FIXES = {
  coop: { name: 'Mend the hen coop', icon: 'hen', cost: 60, note: 'Somewhere for lost hens to be found to.' },
  beds: { name: 'Six more beds', icon: 'c_cabbage3', cost: 120, note: 'Vegetable beds. Calm down.' },
  hives: { name: 'Bring back the bees', icon: 'bee', cost: 140, note: 'Honey, every few hours.' },
  chair: { name: 'A second chair', icon: 'stool', cost: 50, note: 'There has only ever been one.' },
  compost: { name: 'A proper compost heap', icon: 'hay', cost: 160, note: 'One more of everything you pick.' },
  bed: { name: 'A wider bed', icon: 'bedred', cost: 220, note: 'For stretching out. Obviously.', if: 'kissed' },
  bath: { name: 'A copper bath by the fire', icon: 'cauldron', cost: 260, note: 'Big enough for one and a half people.', if: 'kissed' },
  terrace: { name: 'The lower terrace', icon: 'c_corn3', cost: 300, note: 'Six more beds, facing south.', if: 'kissed' },
};
FIXES.bath.icon = 'trough';
export const SHOPS = {
  pella: { name: "Pella's stall", note: 'Seeds, cakes, gossip. The gossip is free.', sells: ['pear', 'honeycake', 'cider', 'tonic', 's_carrot', 's_radish', 's_leek', 's_cabbage', 's_pepper', 's_tomato', 's_strawberry', 's_corn', 's_pumpkin', 's_grapes'] },
  pell: { name: 'Mrs Pell, Sundries', note: 'Everything is slightly damp. She has stopped apologising for it.', sells: ['pear', 'honeycake', 'cider', 'tonic'] },
  hesper: { name: 'The Slow Goose', note: 'Hesper pours. You pay.', sells: ['cider', 'honeycake', 'tonic'] },
};
