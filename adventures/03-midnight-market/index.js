import { FOES, FIGHTS } from './foes.js'; import './maps.js'; import { script, addTo } from '../../engine/story.js'; import a from './script.js';
script(a);
addTo('evening', '[!home]', `[m_done !ev_mask] > then ev_mask`);
const lost = (n, l) => addTo(n, '', l.map((t) => '[m_pella !m_done] ' + t).join('\n'));
lost('pella', ["pella: Morning! New to Sill, are you? Try the pears. A lady up on the Row grows them. I forget her name.", '> shop pella', '> end']); lost('hesper', ["hesper: Two strangers. Good. I like strangers, they pay. Sit anywhere.", '> shop hesper', '> end']);
lost('bram2', ["bram: Morning! Only me! ...Sorry. I don't know why I said that. Have we met?", '> end']);
lost('maris_after', ["maris: Have you come about a room? I had two very nice guests in the spring. It's gone clean out of my head who.", '> end']); lost('merrow_after', ["merrow: Mind the step, ladies. First time down here?", '> end']); lost('pell', ["pell: Just looking? Everybody's just looking.", '> shop pell', '> end']);
lost('nan1', ["nan: Oh, hello, dears. Are you lost?", '> end']); lost('dorrit1', ["dorrit: You'll want the inn. People who are lost generally do.", '> end']); lost('tam3', ["tam: Evening. Mind the marks on the trees. They're for somebody.", '> end']);
addTo('tam3', '', '[m_shelf !m_tam] > then m_tam\n[m_shelf !m_tam] > end');
export default { id: 'market', name: 'The Midnight Market', foes: FOES, fights: FIGHTS, open: { if: 'd_card !m_in', goal: { map: 'sill', x: 45, y: 27, t: 'Find the Midnight Market, at the east end of Sill' } },
  cast: { mask1: 'A bone mask', mask2: 'A gold mask', mask3: 'A rose mask', usher: 'The Usher', auctioneer: 'The Auctioneer', hanne: 'Hanne', collector: 'The Collector' },
  looks: { collector: 'mask1' },
  recap: [
    ['m_in', 'The Midnight Market comes for three nights and sells things that cannot be sold. No faces, no names. Lot 19 is Juni and Ami.'],
    ['m_pella', 'People have begun to forget them. Pella went first.'],
    ['m_shelf', 'Ami sold her own name to the market when she was eleven. The price was that nobody would ever miss her when she left. She forgot she had done it. Now Juni is tied to her, so Juni is going too.'],
    ['m_tam', 'Tam did not know Ami. But he still marks the trees every night, for somebody, and he does not know who.'],
    ['m_night', 'They wrote their names on each other, so as not to lose them. In the morning Ami looked at Juni and, for a moment, had no word for her.'],
    ['m_done', 'Juni did not bid. She told the whole room who Ami was, until everybody knew, and a thing everybody has cannot be sold.'],
    ['m_moon', 'There was one more slip in the ledger. Lot 20, the moon. Sold. That night it did not rise.'],
  ], world: { at: { market: ['vale', 172, 122] } }, ways: [] };
