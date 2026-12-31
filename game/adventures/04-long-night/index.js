import { FOES, FIGHTS } from './foes.js'; import './maps.js'; import { script, addTo } from '../../engine/story.js'; import a from './script.js'; import b from './script-2.js';
for (const s of [a, b]) script(s);
const night = (n, l) => addTo(n, '', l.map((t) => '[m_moon !n_moon] ' + t).join('\n')), after = (n, l) => addTo(n, '', l.map((t) => '[n_done !' + 'n_s_' + n + '] ' + t).join('\n') + `\n[n_done !n_s_${n}] > set n_s_${n}\n[n_done !n_s_${n}] > end`);
addTo('tam3', '', '[m_moon !n_start] > then n_start\n[m_moon !n_start] > end\n[n_start !n_moon] tam: The old sheep road goes up from the east side of the camp. I would come. But somebody has to sit with the wolves.\n[n_start !n_moon] > end');
night('nan1', ["nan: Is it morning, Dorrit?", "dorrit: It's Thursday.", "nan: That's not what I asked.", '> end']); night('dorrit1', ["dorrit: I've knitted a whole night. Look at it. It's eleven foot long.", '> end']);
night('pella', ["pella: Evening! Morning. Whatever it is. I've sold every candle I've got, and two that weren't mine.", '> shop pella', '> end']); night('hesper', ["hesper: Everybody's been in bed since Tuesday, and nobody's asleep. It's the best week I've ever had.", '> shop hesper', '> end']);
night('bram2', ["bram: Only me! The hens won't get up. I've had a word with them. They had several words with me.", '> end']); night('merrow_after', ["merrow: The tide's stopped. I keep going to go out, and there's no out. Is it something I said?", '> end']); night('maris_after', ["maris: It's a very good dark. But I came up here for the other thing.", '> end']);
after('tam3', ["tam: It came up. We all just stood there. Grey cried. Grey says he had something in his eye, and it was the moon.", "ami.warm: It was in everybody's."]); after('nan1', ["nan: I hear somebody asked somebody something, on a roof.", "juni.soft: How do you know that?", "nan: Dear, we could hear you from here."]);
addTo('n_otto2', '', '[n_egg !n_week calm] > then n_week');
addTo('evening', '[!home]', `[n_done !ev_bow] > then ev_bow\n[n_done ev_bow !ev_egg] > then ev_egg`);
export default { id: 'longnight', name: 'The Long Night', foes: FOES, fights: FIGHTS, open: { if: 'm_moon !n_start', goal: { map: 'hills', x: 15, y: 33, t: 'The moon is gone. Find Tam in the Pale Hills' } },
  cast: { ottoline: 'Ottoline', bess: 'Bess', longnight: 'The Night That Stayed', grey: 'Grey' }, looks: { grey: 'wolf' },
  recap: [
    ['n_start', 'Somebody bought the moon. Without it the nights are getting longer. The last one was nineteen hours. The wolves will not get up, and the tide has stopped.'],
    ['n_start', 'The thread has gone quiet too. It still holds, but they cannot feel each other through it. For the first time they have to say things out loud.'],
    ['n_l1', 'There are three dead lamps on Lantern Fell. They burn on anything true, if somebody says it.'],
    ['n_otto', 'Ottoline keeps the observatory. She bought the moon. She will not say why.'],
    ['n_done', 'Her wife Bess was told she would go when the moon went down. So Ottoline bought it, and kept it in a tub by the bed, and the night never had to end. Bess woke, and asked her to let it go.'],
    ['n_week', 'They stayed with Ottoline for a week. She wrote down the last night in the log, in the end. She did not put the time. She drew a rabbit.'],
    ['n_asked', 'On the longest night Juni asked, as she had promised to. The thread came undone. Ami stayed anyway. Then they tied it again themselves, in a bow.'],
    ['n_egg', 'One of the hens has been sitting on something that is not an egg. Or not a hen\'s.'],
  ], world: { at: { fell: ['vale', 206, -34], leads: ['vale', 214, -70] } }, ways: [{ map: 'leads', x: 13, y: 24, icon: 'f_white', name: 'The roof of the world', note: 'A good place to be asked something.', if: 'n_done' }] };
