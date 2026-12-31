import { FOES, FIGHTS } from './foes.js'; import './maps.js'; import { script, addTo } from '../../engine/story.js'; import a from './script-1.js'; import b from './script-2.js'; import c from './script-3.js'; import d from './script-4.js';
for (const s of [a, b, c, d]) script(s);
const S = (c, t, m, x, y) => [c, t, m, x, y];
addTo('bram2', '', '[n_done !y_start calm] > then y_start'); addTo('evening', '[!home]', '[y_done !ev_floor] > then ev_floor\n[y_done ev_floor !ev_wood] > then ev_wood\n[y_done ev_wood !ev_date] > then ev_date');
addTo('nan1', '', "[y_done !y_s_nan calm] nan: We had a postcard. From a *tree*. It says that it's very well, and how are we.\n[y_done !y_s_nan calm] dorrit: She's written back. It's four pages.\n[y_done !y_s_nan calm] > set y_s_nan\n[y_done !y_s_nan calm] > end");
addTo('tam3', '', "[y_done !y_s_tam calm] tam: I hear you grew roots.\n[y_done !y_s_tam calm] juni: Only for a bit.\n[y_done !y_s_tam calm] tam: And that you got her out by sitting down. I told Grey. He said that's how he'd have done it.\n[y_done !y_s_tam calm] > set y_s_tam\n[y_done !y_s_tam calm] > end");
export default { id: 'slate', name: 'The City With No Trees', foes: FOES, fights: FIGHTS, open: { if: 'n_done !y_start', goal: { map: 'orchard', x: 40, y: 23, t: 'Bram has a letter. He is at the orchard gate' } },
  cast: { ivy: 'Ivy', cobb: 'Mrs Cobb', provost: 'The Provost', alder: 'Alder', sprig: 'Sprig', asking: 'The Asking', city1: 'A man in a hurry', city2: 'A woman with a bag', city3: 'A man', city4: 'An old lady', city5: 'A man by the canal', city6: 'A woman in the queue' },
  recap: [
    ['y_start', 'Ivy Marl, a clerk in the city of Slate, has found something green in the street. Slate has not had a tree for sixty years.'],
    ['y_alder', 'On the way there is a wood that stands in two straight lines, like a street. An old one called Alder asked if Juni ever sits down.'],
    ['y_swept', 'They saved the shoot from the Sweeper. Now everybody in Slate wants Juni for something, and she keeps saying yes.'],
    ['y_night1', 'They are staying a week, at Mrs Cobb\'s. Juni says that she is fine.'],
    ['y_rooted', 'Juni could not stop. She has taken root in the Great Street, with a thousand people asking. Pulling only makes it worse.'],
    ['y_wall', 'The trees of Slate were never cut down. They walked out, because in two hundred years nobody asked them how they were.'],
    ['y_told', 'Alder says that one more person asking will not help. Ami does not need Juni for anything. She just likes it when she is there.'],
    ['y_done', 'Ami sat down in the road and asked for nothing, and Juni came back. She has learned to say no. Slate has a tree, and it is called Sprig.'],
  ], world: { sheets: [{ id: 'city', name: 'Slate' }], at: { standing: ['vale', 4, 72], slate: ['city', 0, 0], drains: ['under', 120, 0] } },
  ways: [{ map: 'slate', x: 29, y: 26, icon: 'oaktall', name: 'The Great Street', note: 'Slate. There is a tree in the middle of it. She is delighted.', if: 'y_done' }],
  jobs: [
    { id: 'letter', who: 'ivy', name: 'Sixty years late', if: 'q_gard y_done', done: 'y_letter', end: 'It was in a pocket.', steps: [S('', 'Give Ivy the letter that Ezra Marl never posted. She is under the tree, in Slate.', 'slate', 25, 27)] },
    { id: 'party', who: 'sprig', name: 'A first party', if: 'y_done', done: 'y_party', end: 'Being somewhere.', steps: [S('!y_party0', 'Sprig wants something, in Slate. She will not mind if you say no.', 'slate', 30, 26), S('', 'Bring Sprig a honey cake, three blackberries and a carp.', 'slate', 30, 26)] },
  ] };
