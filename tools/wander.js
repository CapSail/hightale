// A nosy player. Dev only: load robot.js first, then await import('/dev/wander.js'). Before each step of the story it touches everything on the land that can be touched, and tries every way that is shut.
// TOLD holds every line in the order it was said. await TELL('name') writes it to shots/name.jpg (it is plain text) and empties it.
import { G, ok } from '/engine/core.js'; import { route, MAPS } from '/engine/world.js';
const HT = window.HT, W = HT.W, aim0 = HT.aim, did = new Set(); window.TOLD = []; let last = null, sc = '', gl = '', cur = null, tries = 0; window.DID = did;
setInterval(() => { const L = G.log || []; let i = last ? L.indexOf(last) : -1; if (last && i < 0 && L.length) i = -1; const n = G.sc?.n || ''; const g = HT.aim0()?.t || ''; if (n && n !== sc) { sc = n; TOLD.push(`\n## ${n} @${G.map}`); } if (!n) sc = ''; for (const e of L.slice(i + 1)) { TOLD.push(e[0] ? `${e[0]}: ${e[1]}` : e[1]); last = e; } if (g !== gl) { gl = g; TOLD.push(`   GOAL ${g}`); } }, 1);
HT.aim0 = aim0; const skip = /^(@|!)/;
const list = () => { const m = W.m, o = []; for (const s of m.spots) if (s.touch && ok(s.if) && !(s.once && G.flags[s.once]) && typeof s.run === 'string' && !skip.test(s.run)) o.push({ k: s.run, s, x: s.x + (s.w - 1) / 2, y: s.y + (s.h - 1) / 2 }); for (const n of W.npcs) if (n.talk && !skip.test(n.talk)) o.push({ k: n.talk, s: { x: Math.round(n.x), y: Math.round(n.y), w: 1, h: 1, run: n.talk, npc: n }, x: n.x, y: n.y }); for (const e of m.exits) if (e.else && !ok(e.if)) o.push({ k: e.else, e, x: e.x + (e.w >> 1), y: e.y + (e.h >> 1) }); return o; };
// each thing is tried again whenever its own words would be different
const sig = (o) => o.k + '|' + (HT.SCENES[o.k] || []).filter((l) => l.k === 'say' && (!l.c || ok(l.c))).map((l) => (l.t || '').slice(0, 8)).join('');
const isGoal = (o, a) => a && a.map === G.map && Math.hypot(o.x - a.x, o.y - a.y) < 2.2;
HT.aim = () => { const a = aim0(); if (!window.NOSY || W.busy || G.sc) return a; if (cur && cur.map !== G.map) cur = null;
  if (!cur) { const L = W.actors[G.lead], o = list().filter((q) => !did.has(sig(q)) && !isGoal(q, a)).sort((p, q) => Math.hypot(p.x - L.x, p.y - L.y) - Math.hypot(q.x - L.x, q.y - L.y))[0]; if (!o) return a; cur = { ...o, map: G.map, sig: sig(o), n0: last }; tries = 0; }
  const L = W.actors[G.lead], c = cur, dx = Math.max(c.s ? c.s.x - L.x : 0, 0, c.s ? L.x - (c.s.x + c.s.w - 1) : 0), dy = Math.max(c.s ? c.s.y - L.y : 0, 0, c.s ? L.y - (c.s.y + c.s.h - 1) : 0);
  if (c.s && Math.hypot(dx, dy) < 1.65) { did.add(c.sig); cur = null; W.path = []; HT.use(c.s); return null; }
  if (++tries > 90) { did.add(c.sig); TOLD.push(`   (could not get to ${c.k} on ${G.map})`); cur = null; return a; }
  if (c.e && last !== c.n0) { did.add(c.sig); cur = null; return a; }
  if (!W.path.length) { const r = route(Math.round(L.x), Math.round(L.y), Math.round(c.x), Math.round(c.y), !!c.s); W.path = r.p; } return null; };
window.TELL = async (n) => { const t = TOLD.splice(0).join('\n'); await fetch('/dev/shot/' + n, { method: 'POST', body: t }); return n + ' ' + t.length; };
