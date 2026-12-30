// Dev only. The whole story in order, with what a fight took out of them carried into the next one. node tools/campaign.mjs [runs] [pol] [patch] [pears]
// '+' is a scene that mends them. Between fights they do what a player would: rest when it is ready and they need it, and eat a pear when it is not.
import { play, FIGHTS, FOES } from './fair.mjs'; import { ARRIVE } from './balance.mjs'; import { MEND } from '../game/content/mend.js';
const [runs = 60, pol = 'steady', patch = MEND.win, food = 3] = process.argv.slice(2);
const ROAD = '+ bud bees ash + bog sorrow queen + roots + knot + worms wick + d_lamps + d_eels d_brides d_clerks d_registrar d_vow + m_crowd m_rows + m_collector m_auction + n_wolves + n_scraps n_brass n_lens n_last + y_elms y_sweep y_bats y_gutter y_ask'.split(' ');
const T = {}; let fails = 0, rests = 0, ate = 0; for (let g = 1; g <= +runs; g++) { let at = { juni: 1, ami: 1 }, wins = MEND.rest, bag = 0;
  for (const id of ROAD) { if (id === '+') { at = { juni: 1, ami: 1 }; continue; } const F = FIGHTS[id], boss = !!(F.boss || FOES[F.foes[0]].boss), lv = ARRIVE[id] || F.lv, avg = () => (at.juni + at.ami) / 2, t = (T[id] ||= { n: 0, in: 0, out: 0, lose: 0, r: 0, low: 0 }); bag = Math.min(+food, bag + 1);
    if (F.fresh) at = { juni: 1, ami: 1 }; if (wins >= MEND.rest && avg() < (boss ? 0.85 : 0.55)) { at = { juni: 1, ami: 1 }; wins = 0; rests++; }
    while (bag > 0 && avg() < (boss ? 0.75 : 0.5)) { bag--; ate++; for (const k in at) at[k] = Math.min(1, at[k] + (k === (at.juni < at.ami ? 'juni' : 'ami') ? 35 : 17) / (55 + lv * 9)); }
    const start = F.only ? { [F.only]: at[F.only] } : at; t.n++; t.in += avg(); if (avg() < 0.5) t.low++; let o = play(id, pol, g * 31 + 7, lv, { at: start }); if (o.how !== 'win') { t.lose++; fails++; for (let k = 1; k < 6 && o.how !== 'win'; k++) o = play(id, pol, g * 31 + 7 + k * 1000, lv); }
    t.r += o.r; wins++; for (const k in o.at) at[k] = Math.min(1, Math.max(o.at[k], 0) + +patch); t.out += avg(); } }
for (const id in T) { const t = T[id], p = (x) => String(Math.round((100 * x) / t.n)).padStart(3); console.log(id.padEnd(12), 'in', p(t.in), 'out', p(t.out), 'lost', p(t.lose), 'started under half', p(t.low), 'rounds', (t.r / t.n).toFixed(1)); } console.log('losses a run', (fails / runs).toFixed(2), 'rests', (rests / runs).toFixed(1), 'pears', (ate / runs).toFixed(1));
