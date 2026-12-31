// The turning of days at home: moons, wild things, the larder, Gran's almanac, the fair. Words and numbers only; the working parts are in engine/days.js.
export const PHASES = [
  { name: 'New moon', icon: 'i_inkling', note: 'Good for sowing. Seeds get a head start.' },
  { name: 'Waxing moon', icon: 'i_moonfish', note: 'Good for picking. One more of everything.' },
  { name: 'Full moon', icon: 'f_white', note: 'Strange fish, prize vegetables, and the fair in Sill.' },
  { name: 'Waning moon', icon: 'i_pennybun', note: 'Good for gathering. More in the hedges.' },
];
// ---------- wild things: what grows where. A few turn up on each map, and new ones after every night or few fights ----------
export const WILD = {
  orchard: ['mint', 'violet', 'hazelnut'], fernway: ['morel', 'pennybun', 'chanterelle', 'bilberry'], clearing: ['pennybun', 'mint', 'violet'], hills: ['bilberry', 'walnut', 'mint'], hollow: ['morel', 'bilberry'], millroad: ['cherry', 'hazelnut', 'mint'],
  merepath: ['chanterelle', 'mint', 'violet'], mere: ['whelk', 'mint'], oldrow: ['walnut', 'cherry', 'violet'], mill: ['hazelnut', 'chanterelle'], ring: ['pennybun', 'chanterelle', 'morel'], strand: ['cockle', 'whelk'], cove: ['cockle', 'whelk', 'cockle'], fell: ['bilberry', 'starflower'], leads: ['starflower'], hilltop: ['violet', 'starflower'], standing: ['walnut', 'morel', 'hazelnut'],
};
// ---------- the larder: things that take a night ----------
const FRUIT = ['strawberry', 'raspberry', 'blackberry', 'cherry', 'bilberry', 'grapes', 'melon', 'pear', 'pineapple'], VEG = ['radish', 'carrot', 'leek', 'cabbage', 'turnip', 'beet', 'onion', 'garlic', 'peas', 'pepper', 'tomato', 'aubergine', 'artichoke', 'corn', 'potato', 'pumpkin'];
export const LARDER = {
  pan: { name: 'The jam pan', icon: 'i_jam', any: FRUIT, n: 3, gives: { jam: 2 }, what: 'three of any one fruit', wait: 'It is ticking over. Ami keeps lifting the lid.' },
  crock: { name: 'The pickle crock', icon: 'i_pickle', any: VEG, n: 3, gives: { pickle: 2 }, what: 'three of any one vegetable', wait: 'Best not to look. Best not to breathe in, either.' },
  press: { name: 'The cheese press', icon: 'i_wheel', any: ['milk'], n: 2, gives: { wheel: 1, butter: 1 }, what: 'two pails of milk', wait: 'It is thinking about being cheese.' },
  cask: { name: 'The cider cask', icon: 'i_cider', any: ['pear'], n: 3, gives: { cider: 3 }, what: 'three pears', wait: 'It is muttering.' },
};
// ---------- Gran's almanac: a page is done when one of each thing has been pressed into it. Scenes are pg_<id> ----------
export const PAGES = [
  { id: 'bed', name: 'The first bed', icon: 'i_radish', want: ['carrot', 'radish', 'leek', 'cabbage', 'pepper'], perk: 'Everything you plant gets a head start.' },
  { id: 'hedge', name: 'Free, if you bend down', icon: 'i_bilberry', want: ['morel', 'chanterelle', 'hazelnut', 'cherry', 'mint'], perk: 'Three more wild things on every map.' },
  { id: 'water', name: 'What lives in the wet', icon: 'i_trout', want: ['minnow', 'trout', 'bream', 'carp', 'perch'], perk: 'Fish pull less hard.' },
  { id: 'summer', name: 'Things with the sun in', icon: 'i_strawberry', want: ['strawberry', 'tomato', 'corn', 'peas', 'raspberry'], perk: 'One more of everything you pick.' },
  { id: 'dark', name: 'Things that keep', icon: 'c_potato3', want: ['potato', 'onion', 'garlic', 'beet', 'pumpkin'], perk: 'Meals last two more fights.' },
  { id: 'shelf', name: 'The shelf by the door', icon: 'i_jam', want: ['jam', 'pickle', 'wheel', 'honey', 'egg'], perk: 'The produce box pays a quarter more.' },
  { id: 'shore', name: 'Downhill, till it stops', icon: 'shells', want: ['cockle', 'whelk', 'mackerel', 'crab', 'mussel'], perk: 'Strange fish bite in any moon.' },
  { id: 'last', name: 'The last page', icon: 'f_white', want: ['starflower', 'violet', 'artichoke', 'moonfish', 'prize'], perk: 'It has something tucked in the back.' },
];
// ---------- mornings: a small scene on waking, each only once. Scenes are mo_<n> ----------
export const MORNINGS = [['mo_1'], ['mo_2'], ['mo_3'], ['mo_4'], ['mo_5', 'hensdone fix_coop'], ['mo_6'], ['mo_7'], ['mo_8', 'fix_cow'], ['mo_9'], ['mo_10', 'q_dog'], ['mo_11', 'd_done'], ['mo_12'], ['mo_13', 'fix_bed'], ['mo_14', 'm_done'], ['mo_15'], ['mo_16', 'n_done'], ['mo_17', 'n_egg !eg_0'], ['mo_18', 'fix_pan'], ['mo_19'], ['mo_20', 'y_done']];
export const NIGHTS = ['Something walked round the house in the night, and wiped its feet.', 'It rained a bit at three, and then thought better of it.', 'The wind took somebody\'s hat past the window, going south.', 'An owl sat on the chimney and asked who, until Ami told it.', 'Nothing happened all night. It was lovely.', 'The gate was open this morning. The gate was shut last night.', 'There was a frost on the slates, gone by breakfast.', 'The moon got in at the window and lay on the floor like a cat.', 'Somebody up the Row was playing a fiddle, badly, with great feeling.', 'There are small wet footprints on the step. They only go one way.'];
// ---------- the fair: who else is showing. [who, how good, what with] ----------
export const RIVALS = [['dorrit', 62, 'a cabbage with a ribbon round it'], ['bram', 34, 'a carrot that looks like Bram'], ['pella', 54, 'corn, in a dress'], ['hesper', 48, 'one onion, and a story about it'], ['corin', 45, 'something in a bucket, under a cloth'], ['tam', 38, 'a bone. He says it is a very good bone']];
export const VERDICT = ['*First.* Nan pins the ribbon on. Dorrit doesn\'t say anything, very loudly.', '*Second.* Nan says it was close. Dorrit says it was not.', '*Third.* There is a ribbon for third. It has been washed a few times.', 'Not placed. Nan says it has a kind face.'];
