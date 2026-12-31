import { FOES, FIGHTS } from './foes.js'; import './maps.js'; import { script, addTo } from '../../engine/story.js'; import a from './script-1.js'; import b from './script-2.js'; import c from './script-3.js'; import d from './script-4.js'; import e from './script-5.js';
for (const s of [a, b, c, d, e]) script(s);
const S = (c, t, m, x, y) => [c, t, m, x, y];
addTo('bram2', '', '[n_done !y_start calm] > then y_start'); addTo('evening', '[!home]', '[y_done !ev_floor] > then ev_floor\n[y_done ev_floor !ev_wood] > then ev_wood\n[y_done ev_wood !ev_date] > then ev_date\n[ev_date t_done wk_done pk_done eg_done u_night !wd_0] > then wd_0\n[wd_0 !wd_1] > then wd_1\n[wd_1 !wd_2] > then wd_2\n[wed !wd_ask] > then wd_ask\n[wd_ask he_done !wd_end] > then wd_end');
addTo('bram2', '', "[wed !wd_s_bram calm] bram: I did the hens that morning. I never said a thing. Did you notice?\n[wed !wd_s_bram calm] juni.soft: I noticed.\n[wed !wd_s_bram calm] bram: It very nearly finished me.\n[wed !wd_s_bram calm] > set wd_s_bram\n[wed !wd_s_bram calm] > end");
addTo('nan1', '', "[wed !wd_s_nan calm] nan: We gave it first prize, dear. Both of us.\n[wed !wd_s_nan calm] dorrit: We never agree on a thing.\n[wed !wd_s_nan calm] nan: We don't, do we?\n[wed !wd_s_nan calm] dorrit: No.\n[wed !wd_s_nan calm] > set wd_s_nan\n[wed !wd_s_nan calm] > end");
addTo('nan1', '', "[y_done !y_s_nan calm] nan: We had a postcard. From a *tree*. It says that it's very well, and how are we.\n[y_done !y_s_nan calm] dorrit: She's written back. It's four pages.\n[y_done !y_s_nan calm] > set y_s_nan\n[y_done !y_s_nan calm] > end");
addTo('tam3', '', "[y_done !y_s_tam calm] tam: I hear you grew roots.\n[y_done !y_s_tam calm] juni: Only for a bit.\n[y_done !y_s_tam calm] tam: And that you got her out by sitting down. I told Grey. He said that's how he'd have done it.\n[y_done !y_s_tam calm] > set y_s_tam\n[y_done !y_s_tam calm] > end");
export default { id: 'slate', name: 'The City With No Trees', foes: FOES, fights: FIGHTS, open: { if: 'n_done !y_start', goal: { map: 'orchard', x: 40, y: 23, t: 'Bram has a letter. He is at the orchard gate' } },
  cast: { oldjuni: 'Juni', oldami: 'Ami', ivy: 'Ivy', cobb: 'Mrs Cobb', provost: 'The Provost', alder: 'Alder', sprig: 'Sprig', asking: 'The Asking', city1: 'A man in a hurry', city2: 'A woman with a bag', city3: 'A man', city4: 'An old lady', city5: 'A man by the canal', city6: 'A woman in the queue' },
  recap: [
    ['y_start', 'Ivy Marl, a clerk in the city of Slate, has found something green in the street. Slate has not had a tree for sixty years.'],
    ['y_alder', 'On the way there is a wood that stands in two straight lines, like a street. An old one called Alder asked if Juni ever sits down.'],
    ['y_swept', 'They saved the shoot from the Sweeper. Now everybody in Slate wants Juni for something, and she keeps saying yes.'],
    ['y_night1', 'They are staying a week, at Mrs Cobb\'s. Juni says that she is fine.'],
    ['y_rooted', 'Juni could not stop. She has taken root in the Great Street, with a thousand people asking. Pulling only makes it worse.'],
    ['y_wall', 'The trees of Slate were never cut down. They walked out, because in two hundred years nobody asked them how they were.'],
    ['y_told', 'Alder says that one more person asking will not help. Ami does not need Juni for anything. She just likes it when she is there.'],
    ['y_done', 'Ami sat down in the road and asked for nothing, and Juni came back. She has learned to say no. Slate has a tree, and it is called Sprig.'],
    ['wd_1', 'It was the next longest night, and the year had run out. Juni asked. Ami had been able to say it since May.'],
    ['wed', 'They were married under the pear blossom, by Wick, with a ribbon and a dreadful bow. The Pack stopped three nights.'],
    ['wd_ask', 'A year on, on the longest night, Juni asked again, as she had said she would. Ami took all evening to think about it.'],
  ], world: { sheets: [{ id: 'city', name: 'Slate' }], at: { standing: ['vale', 4, 72], slate: ['city', 0, 0], drains: ['under', 120, 0] } },
  ways: [{ map: 'slate', x: 29, y: 26, icon: 'oaktall', name: 'The Great Street', note: 'Slate. There is a tree in the middle of it. She is delighted.', if: 'y_done' }],
  jobs: [
    { id: 'ask', who: 'wick', name: 'All the same', if: 'wed', done: 'wd_end', end: 'She was always going to say yes.', steps: [S('!wd_ask', 'She has got to be asked again, every longest night. Spend an evening in, by the hearth.', 'farmhouse', 4, 5), S('!he_done', 'There is one more promise to see to. It is on a hook, behind the bar of the Slow Goose.', 'inn', 4, 8), S('', 'Spend an evening in, by the hearth.', 'farmhouse', 4, 5)] },
    { id: 'wed', who: 'wick', name: 'The next longest night', if: 'ev_date', done: 'wed', end: 'It was a very good cake.', steps: [S('!t_done', 'There is a supper to finish first. Everybody is waiting for it.'), S('!wk_done', "Nobody has seen Wick lately. Look at the edge of Grandmother's clearing.", 'clearing', 14, 28), S('!pk_done', 'It will snow before then, and somebody is coming when it does. Spend an evening in, by the hearth.', 'farmhouse', 4, 5), S('!eg_done', 'There is an egg to see to first, by the hearth at home.', 'farmhouse', 4, 5), S('', 'It is not long now. Spend an evening in, by the hearth.', 'farmhouse', 4, 5)] },
    { id: 'letter', who: 'ivy', name: 'Sixty years late', if: 'q_gard y_done', done: 'y_letter', end: 'It was in a pocket.', steps: [S('', 'Give Ivy the letter that Ezra Marl never posted. She is under the tree, in Slate.', 'slate', 25, 27)] },
    { id: 'party', who: 'sprig', name: 'A first party', if: 'y_done', done: 'y_party', end: 'Being somewhere.', steps: [S('!y_party0', 'Sprig wants something, in Slate. She will not mind if you say no.', 'slate', 30, 26), S('', 'Bring Sprig a honey cake, three blackberries and a carp.', 'slate', 30, 26)] },
  ] };
