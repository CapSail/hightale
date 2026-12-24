// Small things to do. All words and numbers; the working parts are in engine/between.js.
// ---------- the noticeboard ----------
export const BOARD = [
  { id: 'nan_leek', who: 'nan', want: { leek: 2 }, pay: 30, ask: 'Two leeks, please. Dorrit says she can\'t stand leeks. She has said so over every bowl for forty-one years.', thanks: 'Lovely. Don\'t tell her what\'s in it. She knows what\'s in it. Just don\'t tell her.' },
  { id: 'bram_carrot', who: 'bram', want: { carrot: 3 }, pay: 34, ask: 'Only me! Three carrots. They\'re not for me. They\'re for a horse I\'m trying to get on the right side of.', thanks: 'Only me! He took all three, and then he sat on my hat. I think it\'s going well.' },
  { id: 'hes_egg', who: 'hesper', want: { egg: 4 }, pay: 45, ask: 'Eggs, four. The last lot went to a gentleman who said he could juggle.', thanks: 'He couldn\'t, by the way.' },
  { id: 'pel_rad', who: 'pella', want: { radish: 3 }, pay: 28, give: ['s_strawberry', 2], ask: 'Radishes! Three! I told somebody I had radishes, and I haven\'t, and he\'s coming back at two!', thanks: 'You\'ve saved my life! Well, you\'ve saved a radish. Have some seeds!' },
  { id: 'dor_cab', who: 'dorrit', want: { cabbage: 2 }, pay: 30, ask: 'Two cabbages, good and hard. Never mind what for.', thanks: 'Skittles. If you must know. I won.' },
  { id: 'tam_honey', who: 'tam', want: { honey: 1 }, pay: 40, ask: 'One pot of honey. Grey has a sore throat, and he will not stop telling everybody about it.', thanks: 'He\'s better. He\'s still telling everybody about it.', if: 'freed' },
  { id: 'hes_trout', who: 'hesper', want: { trout: 1 }, pay: 38, ask: 'One trout. There\'s a man in the corner who says there are no fish in the Mere. I want to put it down in front of him.', thanks: 'I put it down in front of him. He said, "That\'s not a trout." It winked at me, I swear.' },
  { id: 'nan_pump', who: 'nan', want: { pumpkin: 1 }, pay: 32, ask: 'One pumpkin, as big as you like. It\'s for the step. I want to give the post boy a turn.', thanks: 'He screamed, dear. It was all I\'d hoped.' },
  { id: 'pel_corn', who: 'pella', want: { corn: 3 }, pay: 52, ask: 'Three corn! I\'ve worked out a way to make it go bang! On purpose!', thanks: 'It went bang! It went bang all over! There\'s some in the church! You can eat it!' },
  { id: 'bram_eggs', who: 'bram', want: { egg: 2, pepper: 1 }, pay: 40, give: ['honeycake', 1], ask: 'Only me. Two eggs and a pepper. My sister\'s coming, and I\'ve told her I can cook.', thanks: 'She said it was the best thing I\'d ever made. She\'s had everything I\'ve ever made, so that\'s fair.' },
  { id: 'dor_wool', who: 'dorrit', want: { grapes: 2 }, pay: 38, ask: 'Two bunches of grapes, the purple. I\'m dyeing something. It\'s a surprise, so don\'t go looking at her feet.', thanks: 'One sock\'s purple and one\'s more of a bruise. She\'ll say she loves them. She will, too.' },
  { id: 'tam_shoe', who: 'tam', want: { carrot: 2, leek: 2 }, pay: 44, ask: 'Something green, for sixty wolves. I\'ve been reading about vegetables.', thanks: 'They buried them. All of them, in a row, quite respectfully. I think it was a funeral.', if: 'freed' },
  { id: 'hes_all', who: 'hesper', want: { tomato: 3 }, pay: 40, ask: 'Three tomatoes, ripe. There\'s a fiddler booked. I like to be ready.', thanks: 'He was very good. We ate them.' },
  { id: 'nan_straw', who: 'nan', want: { strawberry: 3 }, pay: 50, ask: 'Three strawberries. Two for us, and one to fall out over.', thanks: 'We cut it in half, in the end. It took all afternoon. It was a lovely afternoon.' },
  // the shore and the town under it
  { id: 'cor_bait', who: 'corin', want: { minnow: 3 }, pay: 42, ask: 'Three minnows, for bait. I know I\'m a fisherwoman. I\'m busy.', thanks: 'I caught four minnows with them. I don\'t know why I do this.', if: 'd_done' },
  { id: 'mar_red', who: 'maris', want: { tomato: 1, strawberry: 1, pepper: 1 }, pay: 46, ask: 'Something red. Anything red. Several, if there are several. It all goes blue where I come from, and nobody told me.', thanks: 'They\'re all different! There\'s more than one red! Does everybody *know?*', if: 'd_done' },
  { id: 'osk_soup', who: 'osk', want: { leek: 1, carrot: 1, cabbage: 1 }, pay: 44, ask: 'The makings of a soup. A hot one, if there\'s such a thing. I\'ve only had it cold.', thanks: 'It was hot! I held it for an hour. I didn\'t like to eat it. Then it was cold, and I ate it. Best I\'ve had.', if: 'd_done' },
  { id: 'pel2_dry', who: 'pell', want: { corn: 2 }, pay: 40, ask: 'Anything dry. Corn\'s dry, I\'m told. I\'d just like to put my hand in it.', thanks: 'It rustles! I\'ve got it under the counter, dear. I give it a rustle when it\'s quiet.', if: 'd_done' },
  { id: 'mer_pear', who: 'merrow', want: { pear: 2 }, pay: 45, ask: 'Two pears, please, if that\'s all right. If it isn\'t all right, no pears. I\'m sorry. Thank you.', thanks: 'I ate one, and I gave one to a lobster. We\'re both very happy. He\'s easier to tell.', if: 'd_done' },
  { id: 'reg_form', who: 'registrar', want: { egg: 1 }, pay: 60, ask: 'One (1) egg. Form attached. The purpose of the egg is not a matter for the public.', thanks: 'It was breakfast. I have filled in a form to say that I enjoyed it.', if: 'd_done' },
  { id: 'han_onion', who: 'hanne', want: { mackerel: 2 }, pay: 52, ask: 'Two mackerel. My hands are bad this week. Tell that girl of mine she can bring them herself, and stop for a cup of tea.', thanks: 'You stayed for two cups. I counted.', if: 'm_done' },
  { id: 'han_milk', who: 'hanne', want: { milk: 1 }, pay: 45, ask: 'A drop of milk. It\'s for next door\'s kittens. I haven\'t got a next door. I found some kittens.', thanks: 'They\'ve called me all sorts of names. I believe I\'m the mother.', if: 'm_done' },
  // the Fell
  { id: 'ott_ink', who: 'ottoline', want: { grapes: 3 }, pay: 60, ask: 'Three bunches of dark grapes, for ink. I have a great many stars to put right. I was rather sloppy that week.', thanks: 'I\'ve put them all back. One was upside down.', if: 'n_done' },
  { id: 'ott_cheer', who: 'ottoline', want: { honey: 1, egg: 2 }, pay: 62, ask: 'Honey and two eggs. Bess wrote down a cake. She\'s left out what to do with them. She\'s only put *you know.*', thanks: 'I did know, as it turned out.', if: 'n_done' },
  { id: 'tam_flask', who: 'tam', want: { cider: 1, honey: 1 }, pay: 60, ask: 'Cider and honey, for a cold night. I\'m going to sit up with somebody on the Fell, and look at the moon with her. She says I may bring one wolf.', thanks: 'We took nine. She said nothing. She had biscuits out for ten.', if: 'n_done' },
  { id: 'nan_fish', who: 'nan', want: { bream: 1, lobster: 1 }, pay: 85, ask: 'One bream and one lobster. It\'s Thursday on Sunday. I mean it\'s the day we met. I want to do it properly.', thanks: 'We put the lobster back in the end. He\'d started to look like Dorrit\'s uncle. The bream was beautiful.', if: 'd_done' },
];
export const AGAIN = ['The same again, please, if you have it. It went down very well.', 'More of those. I won\'t say what happened to the last lot.', 'Me again! Same again!'];
// ---------- fishing ----------
export const FISH = { // odds, long: how far out, pull: how strongly it runs, size in inches
  minnow: { odds: 10, long: 0.6, pull: 0.5, size: 3, first: 'It looks at you as though this has happened to it before.' },
  trout: { odds: 7, long: 0.9, pull: 0.8, size: 14, first: 'Ami says he is annoyed, but fair.' },
  bream: { odds: 4, long: 1.1, pull: 1, size: 18, first: 'Blue as a plate. Juni apologises to it.' },
  mackerel: { odds: 8, long: 0.9, pull: 0.9, size: 13, first: 'It goes like a slapped drum. There are more. There are always more.' },
  flounder: { odds: 6, long: 0.8, pull: 0.6, size: 15, first: 'Both of its eyes are on the same side. It has clearly had to make its peace with that.' },
  squid: { odds: 4, long: 1.1, pull: 1, size: 20, first: 'It has got hold of Juni\'s hand. It is being quite nice about it.' },
  lobster: { odds: 3, long: 1.2, pull: 1.15, size: 17, first: 'He arrives already in the middle of an argument.' },
  old: { boss: true, long: 2.1, pull: 1.35, size: 71, first: '' },
};
export const WATERS = {
  pond: { at: [35, 36], fish: ['minnow', 'trout'], look: 'The pond at home. It is about as deep as Juni.' },
  mere: { at: [20, 30], fish: ['minnow', 'trout', 'bream'], look: 'The Moonmere, by the reeds. The Lady says you may have the small ones.' },
  strand: { at: [30, 28], fish: ['mackerel', 'flounder', 'squid'], look: 'The end of the strand. Merrow has asked everybody to come up one at a time.' },
  cove: { at: [17, 24], fish: ['mackerel', 'flounder', 'squid', 'lobster'], look: 'Hanne\'s rocks. She fishes here by sitting still and being cross.', boss: { id: 'old', if: 't_hanne0 !t_net', after: 2, run: 't_net' } },
};
export const JUNK = [
  { t: 'It is a boot. There are eleven coins in it, and an apology.', coins: 11 }, { t: 'It is a teapot. Something in it says, *Occupied.* They put it back.', coins: 0 }, { t: 'A bottle, corked, and still quite full of cider.', item: 'cider' },
  { t: 'A purse. It has a note in it. *Good for you.*', coins: 22 }, { t: 'A tin of seeds, dry as a bone.', item: 's_corn', n: 2 }, { t: 'It is the other radish.', item: 'radish' },
];
// ---------- minding the Goose ----------
export const DISHES = { soup: { name: 'The soup', icon: 'i_soup' }, stew: { name: 'The stew', icon: 'i_stew' }, eggs: { name: 'The eggs', icon: 'i_fried' }, pie: { name: 'The pie', icon: 'i_pie' }, cake: { name: 'The cake', icon: 'i_cake' }, cider: { name: 'Just cider', icon: 'i_cider' } };
export const ORDERS = [
  { who: 'nan', t: 'I\'ll have the stew. No. The soup. Dorrit\'s having the stew, and I\'ll want some of hers.', want: 'soup' },
  { who: 'dorrit', t: 'Not the soup. She\'ll be having the soup. I\'ll have the stew, and I\'ll have it in peace.', want: 'stew', no: 'I said in *peace*.' },
  { who: 'bram', t: 'Only me! Whatever\'s easiest. As long as it\'s pie.', want: 'pie', yes: 'You guessed!' },
  { who: 'pella', t: 'Eggs! No, I had eggs. Did I have eggs? I\'ve *sold* eggs. I\'ll have eggs!', want: 'eggs' },
  { who: 'tam', t: 'Is there meat in the pie? There is? Then the cake, please. I\'ve had a long week with meat.', want: 'cake' },
  { who: 'corin', if: 'd_corin', t: 'Anything that never swam. And nothing I\'d have to chew. In a mug.', want: 'cider', yes: 'That\'s the one. That\'s dinner.' },
  { who: 'nan', t: 'Something sweet, dear, and two forks, and don\'t look at me like that.', want: 'cake' },
  { who: 'dorrit', t: 'What\'s she having? The cake? Then I don\'t want any. I\'ll just have an egg or two.', want: 'eggs', yes: 'She\'s only gone and eaten my egg.' },
  { who: 'pella', t: 'I\'m not hungry! I\'m just going to sit here with a drink, and *be* somebody!', want: 'cider' },
  { who: 'bram', t: 'I was going to say the pie. But I\'ve got my good shirt on. Something I can\'t spill. No, I\'ll spill anything. The stew.', want: 'stew', yes: 'Straight down the front. Marvellous.' },
  { who: 'tam', t: 'Is that the soup? It smells like the inside of a house. I\'ll have that.', want: 'soup' },
  { who: 'corin', if: 'd_corin', t: 'The one with the crust on. I don\'t care what\'s under it.', want: 'pie' },
  { who: 'nan', t: 'I fancy an egg. Just the one. Well, they come in twos.', want: 'eggs' },
  { who: 'dorrit', t: 'I\'m not stopping. Don\'t bring me a plate. If you brought me a *bowl*, now. With a spoon. And no lumps.', want: 'soup' },
  { who: 'pella', t: 'Which is bigger, the pie or the cake? The *pie?* The pie, then!', want: 'pie' },
  { who: 'tam', t: 'I promised Grey I\'d bring him something. He can\'t have onions, and he can\'t have eggs. He likes a sponge.', want: 'cake', yes: 'He\'ll cry. He always cries at sponge.' },
];
export const SERVED = {
  yes: ['Oh, that\'s it. That\'s the very thing.', 'You remembered!', 'Lovely. Is that my fork? It is now.', 'I\'d nearly forgotten what I\'d said.', 'Well, look at you.'],
  no: ['...I\'ll eat it. I didn\'t ask for it. But I\'ll eat it.', 'That\'s next door\'s. Never mind. I like next door\'s.', 'Is this what I said? I must have been in a mood.', 'Close, love. Not very close.', 'I shall swap with whoever\'s got mine.'],
};
// ---------- tall tales: old fights, made bigger by the telling. Scenes are tl_<id> ----------
export const TALES = [
  { id: 'bud', name: 'The Flower As Big As A Church', icon: 'flower', lv: 11, if: 'home', dare: { k: 'rounds', n: 9, t: 'Inside nine rounds' } },
  { id: 'rats', name: 'The Four Hundred Rats', icon: 'rat', lv: 11, if: 'won_cel', dare: { k: 'standing', t: 'Nobody falls' } },
  { id: 'queen', name: 'The Lady, In A Temper', icon: 'queen', lv: 13, if: 'home', dare: { k: 'noguard', t: 'Never once on Guard' } },
  { id: 'wick', name: 'What The Tree Dreamed', icon: 'ghost', lv: 14, if: 'home', dare: { k: 'standing', t: 'Nobody falls' } },
  { id: 'reg', name: 'The Man Who Was Mostly Forms', icon: 'w_white', lv: 16, if: 'd_done', dare: { k: 'noduet', t: 'Not one Duet' } },
  { id: 'aunt', name: 'Two Grey Aunts', icon: 'shark', lv: 17, if: 'd_done won_aunt', dare: { k: 'standing', t: 'Nobody falls' } },
  { id: 'vow', name: 'The Dress That Would Not Take No', icon: 'f_white', lv: 18, if: 'd_done', dare: { k: 'noplant', t: 'With nothing planted' } },
  { id: 'coll', name: 'Going, Going', icon: 'f_red', lv: 20, if: 'm_done calm', dare: { k: 'rounds', n: 9, t: 'Inside nine rounds' } },
  { id: 'lens', name: 'The Eye On The Hill', icon: 'eye', lv: 22, if: 'n_done', dare: { k: 'noguard', t: 'Never once on Guard' } },
  { id: 'night', name: 'The Night That Was Asked Back', icon: 'lamp', lv: 24, if: 'n_done', dare: { k: 'standing', t: 'Nobody falls' } },
];
