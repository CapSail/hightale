// Pure rules. battle(setup) -> {S, order(), menu(who), act(choice) -> events[], foeTurn() -> events[]}. No screen, no clock.
import { MOVES, DUETS, SEEDS, SHAPES } from '../content/moves.js';
export const rng = (s) => () => { s |= 0; s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
// foes keep up a little with somebody who comes back stronger, but always by less than a level is worth, so a level always helps
export const grown = (lv, at) => 1 + (0.4 / Math.max(8, at)) * Math.max(0, lv - at);
// how big a foe is in this fight. Whoever it calls comes in at the same size
export const sized = (f, mh, ma, mb = 1) => { f = structuredClone(f); for (const l of [f.moves, f.half]) for (const m of l || []) if (m.big && m.pow) m.pow *= mb; f.hp = Math.round(f.hp * mh); f.atk *= ma; for (const l of [f.moves, f.half]) for (const m of l || []) if (m.call) m.call = { ...m.call, hp: Math.round(m.call.hp * mh), atk: m.call.atk * ma }; return f; };
export function battle({ heroes, foes, seed = 1, moon = 0, dark = false, twine = 0, perks: PK = {}, duets = ['hands', 'thicket'] }) {
  const perks = { twine: 1, sharePain: 0.25, shareHeal: 0.5, pod: 1, pear: 1, thorn: 1, quick: 0, plots: 3, full: 1.5, fury: 1.6, reach: 0.35, guardHeal: 0, sip: 0, weak: 1.5, rattled: 1.5, fox: 0, owl: 0, bear: 0, start: 0, bleed: 1, cheap: 0, ...PK };
  const R = rng(seed), S = { round: 0, moon: dark ? 0 : moon, dark, lend: 0, twine: Math.min(100, twine + perks.start), plot: [], queue: [], over: null, loot: [], heroes: {}, foes: [] }; let ev = [];
  const say = (k, o = {}) => ev.push({ k, ...o });
  for (const h of heroes) S.heroes[h.id] = { side: 'us', fx: {}, rest: {}, shape: h.id === 'ami' ? 'woman' : null, shifted: false, wind: null, ...h, hp: h.hp ?? h.max, br: h.br ?? h.breath };
  S.foes = foes.map((f, i) => ({ side: 'them', fx: {}, rattle: 0, step: 0, known: false, ...f, uid: 'f' + i, max: f.hp }));
  const J = S.heroes.juni, A = S.heroes.ami, us = () => [J, A].filter(Boolean), live = (l) => l.filter((x) => x.hp > 0), foe = (id) => S.foes.find((f) => f.uid === id), other = (h) => (h === J ? A : J), uid = (u) => u.uid || u.id;
  let gain = 0; // one action can only fill the Twine so much
  const twineUp = (n) => { if (!J || !A) return; n = Math.min(n, 18 - gain); if (n <= 0) return; gain += n; const b = S.twine; S.twine = Math.max(0, Math.min(100, S.twine + Math.round(n * perks.twine))); if (S.twine !== b) say('twine', { n: S.twine }); };
  const spd = (u) => (u.fx.slow ? -99 : 0) + u.spd + (u === A ? SHAPES[A.shape].spd : 0);
  const beast = () => (A && A.shape !== 'woman' ? (S.moon === 2 ? perks.full : S.moon === 0 ? 0.85 : 1) * (1 + (perks[A.shape] || 0)) : 1);
  const end = () => { if (S.over) return true; if (!live(S.foes).length) S.over = 'win'; else if (!live(us()).length) S.over = 'lose'; if (S.over) say('over', { how: S.over }); return !!S.over; };
  function fall(u) { u.hp = 0; u.fx = {}; u.poison = 0; u.wind = null; say('fall', { a: uid(u) }); if (u.mourn) for (const x of live(S.foes)) if (x.mourn) { x.rage = (x.rage || 0) + 3; say('rage', { a: x.uid }); } if (u.side === 'us') { const o = other(u); if (o && o.hp > 0) { o.fx.fury = 2; say('fury', { a: uid(o) }); twineUp(25); } if (u === A) A.shape = 'woman'; } }
  function lose(u, n, why, by) { n = Math.max(1, Math.round(n)); u.hp = Math.max(0, u.hp - n); say('hurt', { a: uid(u), n, why, by }); if (!u.hp) fall(u); return n; }
  function mend(u, n, echo) { if (u.hp <= 0) return; n = Math.round(Math.min(n, u.max - u.hp)); if (n > 0) { u.hp += n; say('heal', { a: uid(u), n, echo }); } const o = u.side === 'us' && other(u); if (!echo && o && o.hp > 0) mend(o, (n || 0) * perks.shareHeal, true); }
  function hit(from, to, pow, els, o = {}) {
    if (to.hp <= 0) return 0;
    if (to.side === 'us') {
      const w = S.plot.find((p) => p.seed === 'thorn' && p.left <= 0);
      if (w && !o.sure) { S.plot = S.plot.filter((p) => p !== w); say('wall', { b: uid(from) }); if (from.side === 'them') lose(from, J.atk * 0.9 * perks.thorn, 'thorn'); twineUp(6); return 0; }
      if (to.fx.dodge && !o.sure) { delete to.fx.dodge; say('dodge', { a: uid(to) }); if (from.hp > 0) lose(from, to.atk * 0.8, 'claw', uid(to)); twineUp(10); return 0; }
    }
    if (to.shield > 0 && !o.sure) { to.shield--; say('block', { a: uid(to), left: to.shield }); return 0; }
    let n = from.atk * pow * (0.95 + R() * 0.1), weak = false; if (from === A) n *= SHAPES[A.shape].atk * beast(); if (from.fx.weak) n *= 0.5; if (from.fx.fury) n *= perks.fury; if (from.fx.brave) n *= 1.25; if (from.rage) n *= 1 + from.rage * 0.15;
    if (to.side === 'them') { weak = els.some((e) => (to.weak || []).includes(e)); if (weak) n *= perks.weak; if (els.some((e) => (to.tough || []).includes(e))) n *= 0.5; if (to.fx.seen) n *= 1.33; if (to.fx.rattled) n *= perks.rattled; }
    if (to.fx.guard) n *= 0.5; n *= 20 / (20 + to.def * (to === A ? SHAPES[A.shape].def : 1)); n = lose(to, n, els[0], uid(from));
    if (weak) { to.known = true; say('weak', { a: uid(to), e: els.filter((e) => to.weak.includes(e)) }); twineUp(6); if (to.hp > 0 && !to.fx.rattled && ++to.rattle >= to.nerve) { to.rattle = 0; to.nerve++; to.fx.rattled = 1; to.wind = null; to.skip = true; say('rattled', { a: uid(to) }); twineUp(12); } }
    if (to.side === 'us') { twineUp(Math.min(12, 3 + (n / to.max) * 30)); const x = other(to); if (x && x.hp > 0 && !o.echo) { const e = Math.round(n * perks.sharePain); if (e > 0 && x.hp > e) { x.hp -= e; say('echo', { a: uid(x), n: e }); } } }
    return n;
  }
  function tickSeeds() {
    for (const p of [...S.plot]) { p.left -= S.moon === 0 ? 2 : 1; if (p.left > 0) { say('grow', { slot: p.slot, left: p.left }); continue; } if (!p.said) { p.said = true; say('ripe', { slot: p.slot, seed: p.seed }); }
      if (p.seed === 'pod') { S.plot = S.plot.filter((q) => q !== p); say('burst', { slot: p.slot }); for (const f of live(S.foes)) hit(J, f, SEEDS.pod.pow * perks.pod, ['thorn']); if (end()) return; }
      if (p.seed === 'pear') { const u = live(us()).sort((a, b) => a.hp / a.max - b.hp / b.max)[0]; say('pear', { slot: p.slot, a: uid(u) }); mend(u, J.atk * SEEDS.pear.heal * perks.pear); if (--p.rounds <= 0) { S.plot = S.plot.filter((q) => q !== p); say('gone', { slot: p.slot }); } } }
  }
  function newRound() { if (dark) { S.moon = S.lend > 0 ? 2 : 0; S.lend--; } else if (S.round) S.moon = (S.moon + 1) % 4; S.round++; say('round', { n: S.round, moon: S.moon }); if (S.round > 1) { tickSeeds(); if (S.over) return; } for (const u of live(us())) { u.shifted = false; u.br = Math.min(u.breath, u.br + 2 + perks.sip); }
    for (const f of live(S.foes)) plan(f); S.queue = [...live(us()), ...live(S.foes)].sort((a, b) => spd(b) - spd(a) || (a.side === 'us' ? -1 : 1)).map(uid); for (const f of live(S.foes)) if (f.turns > 1) S.queue.push(f.uid); } // big things act again at the end of the round
  // a foe always shows what it means to do before you act
  function plan(f) { if (f.wind) { f.next = f.wind; return; } const seq = f.moves; let m = seq[f.step % seq.length]; if (f.half && f.hp <= f.max / 2) m = f.half[f.step % f.half.length]; f.step++; f.next = { ...m }; if (m.t !== 'all' && m.t !== 'self' && m.t !== 'friends') f.next.at = pick(f, m); }
  function pick(f, m) { const l = live(us()); if (!l.length) return null; const t = l.find((u) => u.fx.taunt); if (t) return uid(t); if (m.at) return l.some((u) => u.id === m.at) ? m.at : uid(l[0]); if (f.mind === 'mean') return uid([...l].sort((a, b) => a.hp - b.hp)[0]); return uid(l[Math.floor(R() * l.length)]); }
  const tidy = (u) => { for (const k in u.rest || {}) if (u.rest[k] > 0) u.rest[k]--; for (const k of Object.keys(u.fx)) if (k !== 'dodge' && --u.fx[k] <= 0) { delete u.fx[k]; say('fade', { a: uid(u), fx: k }); } if (u.poison > 0 && u.hp > 0) { u.poison--; lose(u, u.side === 'them' ? (J ? J.atk : 14) * 0.38 * perks.bleed : u.max * 0.05, 'rot'); } };
  function next() { if (end()) return null; for (let i = 0; i < 40; i++) { if (!S.queue.length) { newRound(); if (S.over) return null; } const u = us().find((x) => x.id === S.queue[0]) || foe(S.queue[0]); if (!u || u.hp <= 0) { S.queue.shift(); continue; } S.who = uid(u); return u; } return null; }
  const done = (u) => { gain = 0; tidy(u); S.queue.shift(); if (!end() && u.side === 'them' && u.hp > 0 && S.queue.includes(u.uid)) { plan(u); say('replan', { a: u.uid }); } };
  const coming = (f) => !!f.wind || S.queue.includes(f.uid); // a blow that has already landed cannot be stopped
  const flush = () => { const e = ev; ev = []; return e; };
  const has = (h) => (h.moves || []).filter((m) => { const d = MOVES[m]; return d && (!d.shape || d.shape === A?.shape); });
  const menu = (id) => { const h = S.heroes[id]; if (h.wind) return { forced: h.wind }; const o = other(h); return { moves: has(h).map((m) => ({ id: m, ...MOVES[m], rest: h.rest[m] || 0, off: MOVES[m].cost > h.br || h.rest[m] > 0 || (!!MOVES[m].other && !(o && o.hp > 0)) || (MOVES[m].t === 'plot' && (S.plot.length >= perks.plots || (MOVES[m].one && S.plot.some((p) => p.seed === MOVES[m].seed)))) })), shapes: id === 'ami' && !h.shifted ? h.shapes.filter((x) => x !== h.shape) : [], duets: o && o.hp > 0 ? duets.map((d) => ({ id: d, ...DUETS[d], off: DUETS[d].cost > S.twine })) : [], guard: true, reach: !!o && o.hp <= 0, wait: false }; };
  function act(c) {
    const h = S.heroes[S.who]; if (!h || S.over) return flush();
    if (c.shape) { if (h.shifted) return flush(); h.shape = c.shape; h.shifted = true; say('shift', { a: uid(h), shape: c.shape }); return flush(); } // free, still her turn
    if (h.wind) c = { move: h.wind.move, at: foe(h.wind.at)?.hp > 0 ? h.wind.at : live(S.foes)[0]?.uid, go: true };
    if (c.guard) { h.fx.guard = 1 + 1; h.br = Math.min(h.breath, h.br + 5); say('guard', { a: uid(h) }); if (perks.guardHeal) mend(h, h.max * perks.guardHeal); twineUp(4); }
    else if (c.reach) { const o = other(h); o.hp = Math.round(o.max * perks.reach); o.fx = {}; say('reach', { a: uid(h), b: uid(o) }); if (!S.queue.includes(uid(o))) S.queue.push(uid(o)); }
    else if (c.item) { const i = c.item; say('item', { a: uid(h), id: i.id }); if (i.heal) mend(S.heroes[c.at], i.heal); if (i.breath) { const u = S.heroes[c.at]; u.br = Math.min(u.breath, u.br + i.breath); say('breath', { a: c.at, n: i.breath }); } if (i.clean) S.heroes[c.at].poison = 0; }
    else if (c.duet) { const d = DUETS[c.duet]; S.twine -= d.cost; say('duet', { id: c.duet, at: c.at }); say('twine', { n: S.twine }); if (d.even) { const f = (J.hp + A.hp) / (J.max + A.max); for (const u of [J, A]) { const t = Math.max(1, Math.round(u.max * f)), dd = t - u.hp; u.hp = t; say(dd >= 0 ? 'heal' : 'echo', { a: uid(u), n: Math.abs(dd), echo: true }); } } if (d.fxAll) for (const u of live(us())) for (const k in d.fxAll) u.fx[k] = d.fxAll[k] + 1; if (d.full) { if (dark) S.lend = 2; S.moon = 2; say('moon', { moon: 2 }); } if (d.ripenAll) { for (const p of S.plot) p.left = Math.min(p.left, 0) + (S.moon === 0 ? 2 : 1); tickSeeds(); } if (d.heal) for (const u of live(us())) { if (d.clean) { u.poison = 0; delete u.fx.weak; } mend(u, ((J.atk + A.atk) / 2) * d.heal, true); } if (d.pow) { const l = d.t === 'foes' ? live(S.foes) : [foe(c.at)]; const both = { ...J, atk: (J.atk + A.atk) / 2, fx: J.fx.brave || A.fx.brave ? { brave: 1 } : {}, side: 'us', id: 'both' }; for (const f of l) { if (d.stop && f.next?.big && coming(f)) { f.next = null; f.wind = null; f.skip = true; say('stopped', { a: f.uid }); } hit(both, f, d.pow, [d.el, d.el2], { sure: true }); } } }
    else { const m = MOVES[c.move]; if (!m || (!c.go && (m.cost > h.br || h.rest[c.move] > 0 || (m.other && !(other(h)?.hp > 0))))) return flush(); if (!c.go) h.br -= m.cost; if (m.rest) h.rest[c.move] = m.rest + 1;
      if (m.wind && !c.go) { h.wind = { move: c.move, at: c.at }; say('windup', { a: uid(h), move: c.move }); done(h); return flush(); } h.wind = null;
      say('move', { a: uid(h), move: c.move, at: c.at }); if (m.regain) h.br = Math.min(h.breath, h.br + m.regain); if (m.tw) twineUp(m.tw); if (m.ripen) for (const p of S.plot) if (p.left > 0) { p.left -= m.ripen; say('grow', { slot: p.slot, left: p.left }); if (p.left <= 0 && !p.said) { p.said = true; say('ripe', { slot: p.slot, seed: p.seed }); } } if (m.moon) { if (dark) S.lend = 2; S.moon = dark ? 2 : (S.moon + m.moon) % 4; say('moon', { moon: S.moon }); } if (m.breathAll) for (const u of live(us())) { u.br = Math.min(u.breath, u.br + m.breathAll); say('breath', { a: uid(u), n: m.breathAll }); } if (m.fxAll) for (const u of live(us())) { for (const k in m.fxAll) u.fx[k] = m.fxAll[k] + (k === 'dodge' ? 0 : 1); say('mark', { a: uid(u), fx: Object.keys(m.fxAll)[0] }); } if (m.healSelf) mend(h, h.atk * m.healSelf * (S.moon === 2 ? 2 : 1));
      if (m.t === 'plot') { const slot = [0, 1, 2, 3].find((i) => !S.plot.some((p) => p.slot === i)); S.plot.push({ slot, seed: m.seed, left: SEEDS[m.seed].ripe - perks.quick, rounds: SEEDS[m.seed].rounds }); say('plant', { slot, seed: m.seed }); }
      else if (m.heal) { mend(S.heroes[m.other ? uid(other(h)) : c.at], h.atk * m.heal); if (m.fx) for (const k in m.fx) (m.other ? other(h) : h).fx[k] = m.fx[k] + 1; }
      else if (m.t === 'ally' && m.fx) { const u = S.heroes[c.at]; for (const k in m.fx) u.fx[k] = m.fx[k] + 1; say('mark', { a: c.at, fx: Object.keys(m.fx)[0] }); }
      else { const l = m.t === 'foes' ? live(S.foes) : m.t === 'self' || m.t === 'pair' ? [] : [foe(c.at)].filter(Boolean);
        if (m.t === 'self') { for (const k in m.fx || {}) h.fx[k] = m.fx[k] + 1; if (m.fx?.taunt) for (const f of live(S.foes)) if (f.next?.at) f.next.at = uid(h); }
        for (const f of l) { if (m.strip && f.shield) { f.shield = 0; say('strip', { a: f.uid }); } if (m.strip && f.rage) f.rage = 0; if (m.fx) for (const k in m.fx) { f.fx[k] = m.fx[k]; say('mark', { a: f.uid, fx: k }); } if (m.fx?.seen) f.known = true; if (m.stop && f.next?.big && coming(f)) { f.next = null; f.wind = null; f.skip = true; say('stopped', { a: f.uid }); } if (m.steal && f.pocket) { S.loot.push(f.pocket); say('stole', { a: f.uid, id: f.pocket }); f.pocket = null; } for (let i = 0; i < (m.hits || 1); i++) if (m.pow) hit(h, f, (m.pow + (m.perPlant || 0) * S.plot.length + (m.bleed || 0) * (1 - h.hp / h.max)) * (m.exec && f.fx.rattled ? 2 : 1), [m.el]); if (m.bleedFoe && f.hp > 0) { f.poison = m.bleedFoe; say('poison', { a: f.uid }); } } } }
    done(h); return flush();
  }
  function foeTurn() {
    const f = foe(S.who); if (!f || S.over) return flush(); if (f.skip) { f.skip = false; say('stunned', { a: f.uid }); done(f); return flush(); } let m = f.next || f.moves[0];
    if (m.wind && !f.wind) { f.wind = { ...m, wind: 0 }; say('foewind', { a: f.uid, name: m.name }); done(f); return flush(); } f.wind = null;
    let at = m.at; const l = live(us()), tk = l.find((u) => u.fx.taunt); if (tk && at) at = uid(tk); if (at && !(S.heroes[at]?.hp > 0)) at = uid(l[0]); say('foemove', { a: f.uid, name: m.name, at, big: m.big, kind: m.kind });
    if (m.shield) { for (const x of m.t === 'friends' ? live(S.foes) : [f]) { x.shield = m.shield; say('shield', { a: x.uid, n: m.shield }); } } if (m.rage) { f.rage = (f.rage || 0) + m.rage; say('rage', { a: f.uid }); }
    if (m.heal) for (const x of live(S.foes)) { const n = Math.min(x.max - x.hp, m.heal); if (n > 0) { x.hp += n; say('heal', { a: x.uid, n }); } }
    if (m.eat && S.plot.length) { const p = S.plot.pop(); say('eaten', { slot: p.slot, a: f.uid }); f.hp = Math.min(f.max, f.hp + 8); }
    if (m.pow) for (const u of m.t === 'all' ? l : [S.heroes[at]]) { const n = hit(f, u, m.pow, [m.el || 'blunt'], { sure: m.sure }); if (n && m.poison && u.hp > 0) { u.poison = m.poison; say('poison', { a: uid(u) }); } if (n && m.drain) S.twine = Math.max(0, S.twine - m.drain); if (f.hp <= 0) break; }
    if (m.call && live(S.foes).length < 4) { const x = { side: 'them', fx: {}, rattle: 0, step: 0, ...m.call, uid: 'f' + S.foes.length, max: m.call.hp }; S.foes.push(x); say('call', { a: x.uid }); }
    if (f.hp > 0) done(f); else { S.queue.shift(); end(); } return flush();
  }
  const dmg = (f, m, u) => Math.max(1, Math.round((f.atk * m.pow * (f.fx.weak ? 0.5 : 1) * (f.rage ? 1 + f.rage * 0.15 : 1) * (u.fx.guard ? 0.5 : 1) * 20) / (20 + u.def * (u === A ? SHAPES[A.shape].def : 1))));
  // as things stand right now, whose blows this round will come to nothing? Looks ahead only, changes nothing. uid -> { why, safe: [who it will not touch] }
  function forecast() {
    let plot = [...S.plot]; const out = {}, dodge = {}; for (const u of live(us())) dodge[uid(u)] = !!u.fx.dodge;
    for (const f of live(S.foes)) { const i = S.queue.indexOf(f.uid); out[f.uid] = i < 0 ? { spent: !f.wind } : null; }
    for (const id of new Set(S.queue)) { const f = foe(id); if (!f || f.hp <= 0 || f.skip) continue; const m = f.next; if (!m || (m.wind && !f.wind)) continue; if (m.eat) plot.pop(); if (!m.pow) continue;
      let l = live(us()); if (m.t !== 'all') { const t = l.find((u) => u.fx.taunt) || l.find((u) => uid(u) === m.at) || l[0]; l = [t]; } const safe = []; let why = null, hp = f.hp; if (!m.sure) for (const u of l.filter(Boolean)) { const k = uid(u), w = plot.find((p) => p.seed === 'thorn' && p.left <= 0); if (hp <= 0) safe.push(k); else if (w) { plot = plot.filter((p) => p !== w); safe.push(k); why = 'wall'; hp -= Math.max(1, Math.round(J.atk * 0.9 * perks.thorn)); } else if (dodge[k]) { dodge[k] = false; safe.push(k); why ||= 'miss'; hp -= Math.max(1, Math.round(u.atk * 0.8)); } }
      if (safe.length) out[id] = { why, safe, all: safe.length === l.length }; }
    return out; }
  // roughly what a move would do, using only what the player already knows
  const est = (h, m, f) => { if (!m.pow || !f) return 0; let n = h.atk * (m.pow + (m.perPlant || 0) * S.plot.length + (m.bleed || 0) * (1 - h.hp / h.max)) * (m.hits || 1) * (m.exec && f.fx.rattled ? 2 : 1); if (h === A) n *= SHAPES[A.shape].atk * beast(); if (h.fx.weak) n *= 0.5; if (h.fx.fury) n *= perks.fury; if (h.fx.brave) n *= 1.25; const el = [m.el, m.el2]; if (f.known && el.some((e) => f.weak.includes(e))) n *= perks.weak; if (f.known && el.some((e) => (f.tough || []).includes(e))) n *= 0.5; if (f.fx.seen) n *= 1.33; if (f.fx.rattled) n *= perks.rattled; return Math.round((n * 20) / (20 + f.def)); };
  return { S, dmg, est, forecast, perks, next, menu, act, foeTurn, flush, foe, live: () => ({ us: live(us()), them: live(S.foes) }) };
}
