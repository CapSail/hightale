// Pretend players for testing fights.
import { battle } from '../game/engine/battle.js'; import { FOES as F1, FIGHTS as G1, START } from '../game/adventures/01-heartwood/foes.js'; import { FOES as F2, FIGHTS as G2 } from '../game/adventures/02-drowned-wedding/foes.js'; import { FOES as F3, FIGHTS as G3 } from '../game/adventures/03-midnight-market/foes.js'; import { FOES as F4, FIGHTS as G4 } from '../game/adventures/04-long-night/foes.js'; import { FOES as F5, FIGHTS as G5 } from '../game/adventures/05-long-table/foes.js'; const FOES = { ...F1, ...F2, ...F3, ...F4, ...F5 }, FIGHTS = { ...G1, ...G2, ...G3, ...G4, ...G5 }; import { MOVES } from '../game/content/moves.js';
const known = { 1: [['staff', 'snare', 'thornwall'], ['dagger', 'moonlance', 'maul', 'roar'], ['woman', 'bear']], 2: [['burstpod', 'graft'], ['bite', 'feint', 'hush', 'gust'], ['fox', 'owl']], 4: [['peartree'], ['hug', 'see']], 5: [['timber'], ['lull', 'pickpocket']] };
export const team = (lv, only) => ['juni', 'ami'].filter((k) => !only || k === only).map((k) => { const s = START[k], i = k === 'juni' ? 0 : 1, mv = [], sh = []; for (const l in known) if (+l <= lv) { mv.push(...known[l][i]); if (i) sh.push(...(known[l][2] || [])); } return { ...s, max: s.max + (lv - 1) * (i ? 7 : 9), breath: s.breath + (lv - 1) * 2, atk: s.atk + (lv - 1) * 1.6, def: s.def + (lv - 1) * 0.8, moves: mv, ...(i ? { shapes: sh } : {}) }; });
const low = (l) => [...l].sort((a, b) => a.hp - b.hp)[0];
// every sensible thing she could do now
export function options(B, u) { const M = B.menu(u.id), { us, them } = B.live(), o = []; if (M.forced) return [{}]; if (M.reach) o.push({ reach: true }); o.push({ guard: true });
  const add = (id, d, pre) => { if (d.t === 'foe') for (const f of them) o.push({ ...pre, move: id, at: f.uid }); else if (d.t === 'ally' && !d.other) for (const a of us) o.push({ ...pre, move: id, at: a.id }); else o.push({ ...pre, move: id }); };
  for (const m of M.moves) if (!m.off) add(m.id, m, {}); for (const s of M.shapes) for (const id of u.moves) if (MOVES[id].shape === s && (!MOVES[id].other || us.length > 1) && MOVES[id].cost <= u.br && !u.rest[id]) add(id, MOVES[id], { first: s });
  for (const d of M.duets) if (!d.off) { if (d.t === 'foe') for (const f of them) o.push({ duet: d.id, at: f.uid }); else o.push({ duet: d.id }); } return o; }
export const doit = (B, c) => { let e = []; if (c.first) e = B.act({ shape: c.first }); const { first, ...r } = c; return e.concat(B.act(r)); };
const worth = (B) => { const S = B.S; if (S.over === 'win') return 100 + 20 * B.live().us.reduce((a, u) => a + u.hp / u.max, 0) - S.round; if (S.over === 'lose') return -100; const us = Object.values(S.heroes); return us.reduce((a, u) => a + (u.hp > 0 ? 12 + 30 * (u.hp / u.max) + u.br * 0.25 : 0), 0) - S.foes.reduce((a, f) => a + (f.hp > 0 ? 6 + (60 * f.hp) / S.foes.reduce((x, y) => x + y.max, 0) : 0), 0) + S.twine * 0.12 + S.plot.length * 4; };
export const POL = {
  masher: (B, u) => (B.menu(u.id).reach ? { reach: true } : { move: u.id === 'juni' ? 'staff' : 'dagger', at: B.live().them[0].uid }),
  rusher: (B, u) => { const M = B.menu(u.id); if (M.forced) return {}; if (M.reach) return { reach: true }; const o = M.moves.filter((m) => m.pow && !m.off && !m.wind).sort((a, b) => b.pow * (b.hits || 1) - a.pow * (a.hits || 1))[0]; return o ? { move: o.id, at: low(B.live().them).uid } : { guard: true }; },
};
export const setup = (id, seed, lv, K = {}) => { const F = FIGHTS[id]; return { heroes: team(lv || F.lv, F.only), foes: F.foes.map((k) => { const f = structuredClone(FOES[k]); return { kind: k, ...f, hp: Math.round(f.hp * (K.hp || 1) * (F.mul?.[0] || 1)), atk: f.atk * (K.atk || 1) * (F.mul?.[1] || 1) }; }), seed, moon: seed % 4, dark: !!F.dark }; };
export function play(id, pol, seed, lv, K) {
  const cfg = setup(id, seed, lv, K), hist = []; let B = battle(structuredClone(cfg)), g = 0; const run = (B, stop) => { let u; while ((u = B.next()) && u.side !== 'us') { B.foeTurn(); if (B.S.over) return null; } return u; };
  while (g++ < 120) { const u = run(B); if (!u) break; let c;
    if (pol === 'planner') { // tries each choice, then looks to the end of the next round with a plain follow-up
      let best = -1e9; for (const o of options(B, u)) { const C = battle({ ...structuredClone(cfg), seed: cfg.seed }); for (const h of hist) { run(C); doit(C, h); } run(C); doit(C, o); const r = C.S.round; for (let i = 0; i < 6 && !C.S.over && C.S.round <= r + 1; i++) { const v = run(C); if (!v) break; doit(C, POL.rusher(C, v)); } const w = worth(C); if (w > best) { best = w; c = o; } } }
    else c = POL[pol](B, u);
    hist.push(c); doit(B, c); if (B.S.over) break; }
  return { how: B.S.over || 'stuck', rounds: B.S.round, hp: B.live().us.reduce((a, x) => a + x.hp / x.max, 0) / (FIGHTS[id].only ? 1 : 2), used: hist.map((h) => h.move || h.duet || (h.guard ? 'guard' : h.reach ? 'reach' : '')) };
}
export const rate = (id, p, n, lv, K) => { let w = 0, r = 0, h = 0, st = 0; const used = {}; for (let i = 1; i <= n; i++) { const o = play(id, p, i, lv, K); if (o.how === 'win') { w++; h += o.hp; } if (o.how === 'stuck') st++; r += o.rounds; for (const m of o.used) used[m] = (used[m] || 0) + 1; } return { win: w / n, rounds: r / n, hp: h / Math.max(1, w), st, used }; };
