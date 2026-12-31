import { FOES, FIGHTS } from './foes.js'; import './maps.js'; import './maps-2.js'; import './maps-3.js'; import './maps-4.js'; import z from './script-0.js'; import e5 from './script-5.js'; import e7 from './script-7.js'; import e8 from './script-8.js'; import e6, { CHATS } from './script-6.js'; import { SCORE } from './score.js'; import { script } from '../../engine/story.js'; import a from './script-1.js'; import b from './script-2.js'; import c from './script-3.js'; import d from './script-4.js';
for (const s of [z, a, b, c, d, e5, e6, e7, e8]) script(s);
const F = (...l) => l.join(' ');
export default { id: 'heartwood', name: 'The Heartwood', foes: FOES, fights: FIGHTS, start: { map: 'orchard', x: 22, y: 20, dir: 2, party: ['juni'], scene: 'start' }, cast: { bram: 'Bram', tam: 'Tam', fen: 'Hollister', pella: 'Pella', hesper: 'Hesper', nan: 'Nan', dorrit: 'Dorrit', wick: 'Wick', queen: 'The Lady', ghost: 'A sorrow' },
  chats: CHATS, score: SCORE,
  recap: [
    ['', 'Juni grows pears on Orchard Row. She mends things. Ami runs with the Pale Pack, up in the hills. She cuts things back.'],
    ['show', 'They were friends once, when the Pack wintered in Gran\'s barn. Then there was a row, and the Pack was gone by morning. Four years ago Ami burned Gran\'s last trees, and Juni nailed up a gate. They see each other once a year, at the May Show, and shout.'],
    ['pear', 'One morning the pears tasted of grief.'],
    ['voted', 'The rot is coming up through the roots from Grandmother, the oldest tree in the Vale. The Row has sent Juni to save her, by mending.'],
    ['wolves', 'The same night, up in the hills, the same black water got into the wolves. Ami runs with them, and had to fight her own friends.'],
    ['tamtold', 'The Pale Pack sent Ami to save the tree too, by burning the rot out.'],
    ['met', 'They both put their hands on the tree at once, and she tied them together. What one feels, both feel. If they go more than forty steps apart it hurts. This is the Twining.'],
    ['met', 'Grandmother can hold on until the full moon, five nights away. White flowers on her bark count the nights.'],
    ['nanstory', 'Forty years ago two other druids were Twined: Linnet and Wick. Linnet died. Wick felt all of it, threw her wedding ring in the Moonmere, and lay down under Grandmother. Her grief is the rot.'],
    ['nanstory', 'Wick has not heard anybody since. She would know her ring.'],
    ['letter', 'The trees had the rot. Ami knocked, and left a letter, and it fell down behind Margaret. She saved one tree, and has been watering it ever since.'],
    ['button2', 'That winter the Pack came down out of the snow and met the gate. Juni heard them knocking, and turned over.'],
    ['truce', 'They pulled the gate down together, and called a truce. Only until the full moon.'],
    ['ring', 'The Lady of the Mere had the ring. She offered to cut the thread for nothing. Neither of them said yes.'],
    ['wound', 'Ami hid a wound so that Juni would not stop for it. She has said she will not do that again.'],
    ['u_night', 'The first night down there, Juni told her about the bridge, and the boots. Ami told her about the wall. The Pack never stop two nights anywhere. They once stopped three, for her.'],
    ['knot', 'They nearly kissed. Ami wants to wait until the thread is gone, to be sure whose feeling it is.'],
    ['freed', 'They gave Wick her ring, and helped her carry it. Grandmother is well, and let them go.'],
    ['alone', 'The thread was gone, and neither of them said the right thing. So they both went home.'],
    ['kissed', 'Ami came back and knocked. There was a good deal of shouting, and then there was not. In the morning Grandmother offered the thread again, and they both said yes.'],
    ['wk_done', 'Wick went home at last. Nan and Dorrit had dusted round her two cups every week for forty years.'],
    ['sealetter', 'A wet letter has come, about a wedding under the sea on the longest night, and a bride who does not want it.'],
  ],
  world: { // where each land lies on the map: [sheet, x, y] in tiles. Leave one out and it finds its own place
    sheets: [{ id: 'vale', name: 'The Vale' }, { id: 'under', name: 'Underground' }], at: { orchard: ['vale', 0, 0], fernway: ['vale', 54, 10], clearing: ['vale', 112, 0], hills: ['vale', 156, -6], hollow: ['vale', 159, -42], millroad: ['vale', 110, 48], sill: ['vale', 106, 118], maygreen: ['vale', 168, 78], acre: ['vale', -50, 24], oldrow: ['vale', 56, 73], merepath: ['vale', 114, 172], mere: ['vale', 48, 178], under1: ['under', 40, 0], under2: ['under', 40, 54], heartwood: ['under', 92, 66], lair: ['under', 4, 60], cellar: ['under', 12, 0], inncellar: ['under', 12, 24] } },
  ways: [{ map: 'orchard', x: 31, y: 19, icon: 'blossom', name: 'Fairweather Orchard', note: 'Home. Hens, beds, a leaning house.' }, { map: 'clearing', x: 20, y: 25, icon: 'granny', name: "Grandmother's Clearing", note: 'The oldest tree in the Vale.' }, { map: 'hills', x: 12, y: 32, icon: 'pine', name: 'The Pale Hills', note: 'Wolves, wind, Tam.' }, { map: 'sill', x: 9, y: 29, icon: 'oak', name: 'Sill', note: 'Beds, cakes, opinions.' }, { map: 'mere', x: 8, y: 37, icon: 'reeds', name: 'Moonmere', note: 'Bring dry socks.' }] };
