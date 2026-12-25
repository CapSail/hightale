import { FOES, FIGHTS } from './foes.js'; import './maps.js'; import { script, addTo } from '../../engine/story.js'; import a from './script-1.js'; import b from './script-2.js';
for (const s of [a, b]) script(s);
addTo('evening', '[!home]', `[d_done !ev_salt] > then ev_salt\n[d_done ev_salt !ev_year] > then ev_year`);
export default { id: 'drowned', name: 'The Drowned Wedding', foes: FOES, fights: FIGHTS, open: { if: 'sealetter !d_charm', goal: { map: 'mere', x: 27, y: 15, t: 'Show the wet letter to the Lady of Moonmere' } },
  cast: { corin: 'Corin', maris: 'Maris', registrar: 'The Registrar', merrow: 'Merrow', osk: 'Osk', pell: 'Mrs Pell', vow: 'The Vow', annick: 'Annick', eel: 'An eel', shark: 'The Grey Aunt' },
  looks: { annick: 'ghost' },
  recap: [
    ['d_charm', 'The letter was about Lantry, a town at the bottom of the sea. Once in a hundred years a bride from the town marries the Tide, and that keeps the town alive under the water.'],
    ['d_charm', 'The Lady of Moonmere gave them a pearl that holds one breath of air. It only passes from mouth to mouth. One kiss lasts about an hour.'],
    ['d_night', 'On the shore, Juni asked about weddings. Ami cannot say the word promise. Juni said that was fine. The thread said otherwise.'],
    ['d_maris', 'Maris is the bride. She does not love anybody else. She wants to see a hill. But if she runs, the poor streets drown first.'],
    ['d_brides', 'Annick, the last bride, crossed her fingers when she swore. The Tide never asked for her. It was the Vow itself that came to fetch her.'],
    ['d_page', 'The first page of the Vow never said wedding. The sea needs one true promise, freely made, once in a hundred years. The wedding was added later, in different ink.'],
    ['d_quarrel', 'Juni said the promise could be theirs. Ami could not say it. They quarrelled, and then they had to share a breath anyway.'],
    ['d_deep', 'Merrow, the Tide, is shy and kind and never wanted a bride. He goes away twice a day, and nobody calls it leaving, because he says when he will be back.'],
    ['d_done', 'They beat the Vow. Then Ami made a promise: till the next longest night, and then ask me again. The sea took it. Maris climbed a hill.'],
    ['d_card', 'A card has come. The Midnight Market is on its way to Sill, and somebody there is selling their names.'],
  ],
  world: { sheets: [{ id: 'sea', name: 'Undersea' }], at: { strand: ['vale', 108, 232], hilltop: ['vale', 126, -60], lantry: ['sea', 0, 0], kelp: ['sea', -52, 4], deep: ['sea', 22, 58], chapel: ['sea', 16, -34] } },
  ways: [{ map: 'strand', x: 33, y: 20, icon: 'reeds', name: 'Lantry Strand', note: 'The sea, and a long way down.' }, { map: 'hilltop', x: 13, y: 22, icon: 'w_yellow', name: 'The top of a hill', note: 'Nothing on top of you.', if: 'd_done' }] };
