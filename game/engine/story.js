// Plays scenes written as plain text. Format is described in BIBLE.md under "Script".
import { G, $, el, esc, wait, ok, save, give, toast, snd, note, chord, music, tap, IMG, J, person, DIR, backup } from './core.js';
import { W, enter, refresh, actor, walkTo, burst, at, MAPS } from './world.js';
export const SCENES = {}, CAST = { juni: 'Juni', ami: 'Ami' }, HOOK = {};
export function script(txt) { let cur = null; for (const raw of txt.split('\n')) { let s = raw.trim(); if (!s || s.startsWith('//')) continue; if (s.startsWith('# ')) { cur = SCENES[s.slice(2).trim()] = []; continue; } let c = null; const m = s.match(/^\[([^\]]+)\]\s*/); if (m) { c = m[1]; s = s.slice(m[0].length); } if (s[0] === '>') { const a = s.slice(1).trim().split(/\s+/); cur.push({ k: 'do', a, c }); } else if (s[0] === '?') { const [t, l] = s.slice(1).split('=>'); cur.push({ k: 'opt', t: t.trim(), l: l.trim(), c }); } else if (s[0] === '=') cur.push({ k: 'lab', l: s.slice(1).trim() }); else if (s[0] === ':') cur.push({ k: 'say', who: null, t: s.slice(1).trim(), c }); else { const q = s.match(/^([a-z_0-9]+)(?:\.([a-z]+))?:\s*(.+)$/); if (!q) throw new Error('script: ' + s); cur.push({ k: 'say', who: q[1], m: q[2], t: q[3], c }); } } }
// a later adventure can slip lines into an older scene, just before the first line whose condition starts the same way
export function addTo(name, before, txt) { script('# _add\n' + txt); const S = SCENES[name], k = S.findIndex((s) => '[' + s.c + ']' === before); S.splice(k < 0 ? 0 : k, 0, ...SCENES._add); delete SCENES._add; }
const PORT = { juni: { warm: 'juni_warm', look: 'juni_look', soft: 'juni_look' }, ami: { warm: 'ami_warm', look: 'ami_look', soft: 'ami_warm' } };
export const LOOKS = {};
function face(who, mood) { who = LOOKS[who] || who; const d = el('div', 'face'); if (PORT[who]) { d.style.backgroundImage = `url(art/p_${PORT[who][mood] || who}.webp)`; return d; } if (J.npcs[who]) { const c = el('canvas', 'pix', '', d); c.width = c.height = 30; const [im, x, y] = person(who, 'idle', 0, 2); c.getContext('2d').drawImage(im, x + 17, y + 11, 30, 30, 0, 0, 30, 30); d.classList.add('npc'); return d; } if (J.foes[who]) { const c = el('canvas', 'pix', '', d), b = (J.foes[who].front || J.foes[who].idle)[0]; c.width = b[2]; c.height = b[3]; c.getContext('2d').drawImage(IMG.foes, ...b, 0, 0, b[2], b[3]); d.classList.add('npc'); return d; } return null; }
const fmt = (t) => esc(t).replace(/\*([^*]+)\*/g, '<i>$1</i>');
let tapFn = null; const tapped = () => new Promise((r) => (tapFn = r));
export function initTalk() { $('#talk').addEventListener('click', (e) => { if (e.target.closest('button')) return; const f = tapFn; tapFn = null; f?.(); }); addEventListener('keydown', (e) => { if (!$('#talk').hidden && (e.key === 'Enter' || e.key === ' ')) { const o = $('#talk .opts button'); if (o) return; e.preventDefault(); const f = tapFn; tapFn = null; f?.(); } }); }
async function say(who, text, mood) {
  const T = $('#talk'), box = $('#talk .box'), nm = $('#talk .name'), p = $('#talk .text'); T.hidden = false; T.className = who === 'ami' ? 'right' : who ? 'left' : 'plain'; const old = $('#talk .face'); const f = who && face(who, mood); if (old) old.remove(); if (f) $('#talk').prepend(f); nm.textContent = CAST[who] || (who ? who[0].toUpperCase() + who.slice(1) : ''); nm.hidden = !who; $('#talk .opts').innerHTML = ''; const a = who && actor(who); W.speaker = a || null; G.log.push([who, text]); if (G.log.length > 60) G.log.shift();
  p.innerHTML = fmt(text); const L = []; const walk = document.createTreeWalker(p, NodeFilter.SHOW_TEXT); while (walk.nextNode()) L.push(walk.currentNode); const spans = []; for (const n of L) { const fr = document.createDocumentFragment(); for (const w of n.textContent.split(/(\s+)/)) { if (!w.trim()) { fr.append(w); continue; } const wd = el('span', 'w'); for (const ch of w) { const s = el('span', 'c'); s.textContent = ch; wd.append(s); spans.push(s); } fr.append(wd); } n.replaceWith(fr); }
  $('#talk .more').hidden = true; let done = false; const hurry = tapped().then(() => (done = true)); const rate = G.set.fast ? 5 : 2, base = who === 'ami' ? 330 : who === 'juni' ? 247 : who ? 190 + (who.charCodeAt(0) % 9) * 12 : 0; let i = 0; while (i < spans.length && !done && !G.set.still) { for (let k = 0; k < rate && i < spans.length; k++) spans[i++].classList.add('on'); if (base && i % 6 < rate) note(base * (1 + ((spans[i - 1]?.textContent.charCodeAt(0) || 0) % 5) * 0.045), 0.05, 0.014, 'triangle'); const ch = spans[i - 1]?.textContent; await Promise.race([new Promise((r) => setTimeout(r, '.!?'.includes(ch) ? 190 : ',;:'.includes(ch) ? 90 : 28)), hurry]); }
  for (const s of spans) s.classList.add('on'); $('#talk .more').hidden = false; if (!done || i >= spans.length) { if (done) { } else tapFn = null; await tapped(); } else await tapped();
}
async function choose(opts) { const T = $('#talk'); T.hidden = false; const o = $('#talk .opts'); o.innerHTML = ''; $('#talk .more').hidden = true; return new Promise((r) => { let armed = false; setTimeout(() => (armed = true), 260); opts.forEach((x) => { const b = el('button', 'wood', fmt(x.t), o); b.onclick = () => { if (!armed) return; armed = false; tap(); o.innerHTML = ''; G.log.push(['>', x.t]); r(x); }; }); }); }
const hideTalk = () => { $('#talk').hidden = true; W.speaker = null; };
export async function fade(on, ms = 450) { const f = $('#fade'); f.style.transitionDuration = (G.set.still ? 120 : ms) + 'ms'; f.classList.toggle('on', on); await wait(G.set.still ? 130 : ms + 30); }
export async function card(n) { const c = $('#card'); if (!n || n === 'off') { c.classList.remove('on'); await wait(600); c.hidden = true; return; } c.hidden = false; const i = $('#card img'); i.src = `art/c_${n}.webp`; await i.decode?.().catch(() => {}); void c.offsetWidth; c.classList.add('on'); await wait(900); }
export async function title(t, sub) { const d = el('div', 'chapter', `<div><b>${esc(t)}</b><span>${esc(sub || '')}</span></div>`, $('#ui')); void d.offsetWidth; d.classList.add('on'); chord([196, 247, 294, 392], 0.16, 1.8, 0.05); await wait(2900); d.classList.remove('on'); await wait(700); d.remove(); }
export const emote = (a, k) => { if (!a) return; a.emo = { k, t: 0 }; note({ '!': 660, '?': 440, heart: 523, '...': 220, anger: 160, sweat: 300, note: 587 }[k] || 400, 0.18, 0.05, 'triangle'); };
const STAGE = new Set(['move', 'face', 'anim', 'idle', 'spawn', 'unspawn', 'look', 'hide', 'show', 'lift', 'glow', 'place']);
export async function doCmd(a, quiet) {
  const [c, ...r] = a, w = r[0] && actor(r[0]);
  switch (c) {
    case 'move': { if (!w) return; const x = +r[1], y = +r[2]; if (quiet) { w.x = x; w.y = y; return; } const p = walkTo(w, x, y, r.includes('slow') ? 1.6 : r.includes('run') ? 5.5 : 3.2); if (!r.includes('and')) await p; return; }
    case 'place': if (w) { w.x = +r[1]; w.y = +r[2]; if (r[3]) w.dir = DIR[r[3]]; } return;
    case 'face': { if (!w) return; if (DIR[r[1]] !== undefined) w.dir = DIR[r[1]]; else { const o = actor(r[1]); if (o) { const dx = o.x - w.x, dy = o.y - w.y; w.dir = Math.abs(dx) >= Math.abs(dy) ? (dx < 0 ? 1 : 3) : dy < 0 ? 0 : 2; } } return; }
    case 'anim': if (w) { w.anim = r[1]; w.hold = true; w.loop = r.includes('loop'); w.fps = +(r.find((x) => /^\d+$/.test(x)) || 8); w.t = quiet ? 99 : 0; w.f = 0; if (w.loop && quiet) w.t = 0; } return;
    case 'idle': for (const n of r) { const q = actor(n); if (q) { q.hold = q.loop = false; q.anim = 'idle'; q.f = 0; } } return;
    case 'spawn': { const n = { who: r[0], id: r[4] || r[0], x: +r[1], y: +r[2], dir: DIR[r[3]] ?? 2, anim: 'idle', f: 0, t: 0, guest: true }; W.actors[n.id] = n; return; }
    case 'unspawn': for (const n of r) delete W.actors[n]; return;
    case 'hide': for (const n of r) { const q = actor(n); if (q) q.hide = true; } return; case 'show': for (const n of r) { const q = actor(n); if (q) q.hide = false; } return;
    case 'glow': if (w) w.glow = r[1] === 'off' ? null : r[1] || '#ffd98a'; return; case 'lift': if (w) w.lift = +r[1]; return;
    case 'look': W.look = r[0] === 'off' ? null : { x: +r[0], y: +r[1] }; if (quiet) return; await wait(500); return;
  }
  if (quiet && !['goto', 'party', 'lead'].includes(c)) return;
  switch (c) {
    case 'set': r.forEach((f) => (G.flags[f] = 1)); refresh(); return; case 'unset': r.forEach((f) => delete G.flags[f]); refresh(); return;
    case 'give': { const n = +(r[1] || 1); give(r[0], n); HOOK.got?.(r[0], n); return; } case 'take': give(r[0], -(+r[1] || 1)); return; case 'coins': G.coins += +r[0]; snd('gold', 0.5); toast(`${+r[0] > 0 ? '+' : ''}${r[0]} coins`); return;
    case 'heartseed': G.pts++; snd('faerie', 0.5); toast('<b>Heartseed!</b> +1 point for the Tree'); return; case 'xp': HOOK.xp?.(+r[0]); return; case 'level': HOOK.level?.(+r[0]); return;
    case 'goal': G.goal = r[0] === 'none' ? null : { map: r[0], x: +r[1], y: +r[2], t: r.slice(3).join(' ') }; HOOK.goal?.(true); return;
    case 'fight': { hideTalk(); const how = await HOOK.fight(r[0]); if (how === 'fled') throw 'stop'; W.busy = true; return; }
    case 'goto': { if (!quiet) await fade(true); const gs = Object.values(W.actors).filter((x) => x.guest && r.includes('with')); enter(r[0], +r[1], +r[2], DIR[r[3]] ?? 2, true); gs.forEach((x) => (W.actors[x.id] = x)); if (!quiet && !r.includes('dark')) await fade(false); return; }
    case 'party': { const L = W.actors[G.lead], q = L && [L.x, L.y, L.dir]; G.party = r.slice(); if (!r.includes(G.lead)) G.lead = r[0]; for (const p of r) if (W.actors[p]) W.actors[p].guest = false; if (q && W.actors[G.lead]) { G.x = Math.round(W.actors[G.lead].x); G.y = Math.round(W.actors[G.lead].y); } refresh(); HOOK.party?.(); return; } case 'lead': G.lead = r[0]; HOOK.party?.(); return;
    case 'wait': await wait(+r[0]); return; case 'fade': await fade(r[0] === 'out', +(r[1] || 450)); return; case 'card': hideTalk(); await card(r[0]); return; case 'title': { hideTalk(); const [t, s] = r.join(' ').split('|'); await title(t.trim(), s?.trim()); return; }
    case 'hush': hideTalk(); return; case 'music': music(r[0] === 'off' ? null : r[0] === 'map' ? (typeof W.m.music === 'function' ? W.m.music() : W.m.music || 'road') : r[0]); return; case 'sound': snd(r[0], +(r[1] || 0.6)); return; case 'shake': W.shake = +(r[0] || 1); snd('rumble', 0.6); return; case 'flash': { const f = $('#flash'); f.style.background = r[0] || '#fff'; f.classList.remove('on'); void f.offsetWidth; f.classList.add('on'); return; }
    case 'emote': emote(w, r[1]); await wait(650); return; case 'burst': { const q = w || { x: +r[0], y: +r[1] }, k = w ? r[1] : r[2]; burst(q.x, q.y, { gold: ['#ffe08a', '#fff6d0', '#f3b04a'], moon: ['#cfe0ff', '#ffffff', '#93a8f0'], leaf: ['#9ad05a', '#5a9a3a', '#d8f0a0'], petal: ['#ffc2cf', '#ff9db4', '#fff0ee'], dark: ['#3a2840', '#1c1420', '#6a4a70'] }[k] || ['#fff'], 40, 2.6); return; }
    case 'learn': HOOK.learn?.(r); return; case 'heal': G.hurt = {}; snd('heal', 0.4); return; case 'twine': W.twine = r[0] !== 'off'; return; case 'backup': backup(); return;
    default: if (HOOK[c]) { hideTalk(); return HOOK[c](...r); } throw new Error('unknown command ' + c);
  }
}
export let running = null;
export async function play(name, trace) { // trace = the steps already seen, when coming back after a reload
  let S = SCENES[name]; if (!S) throw new Error('no scene ' + name); W.busy = true; running = name; W.path = []; W.held = null; $('#hud').classList.add('away'); const tr = [], was = G.sc?.n === name && G.sc.b; G.sc = { n: name, tr, m: G.map, x: G.x, y: G.y, d: G.dir, lead: G.lead, party: G.party.slice() }; let i = 0;
  try {
    if (trace?.length) { for (const j of trace.slice(0, -1)) if (S[j]?.k === 'do') await doCmd(S[j].a, true); tr.push(...trace.slice(0, -1)); i = trace[trace.length - 1]; if (was) G.sc.b = [was[0], i - 1, was[2]]; }
    while (i < S.length) {
      const s = S[i]; if (s.k !== 'opt') { const b = G.sc.b; if (!s.c) G.sc.b = null; else if (!b || b[0] !== s.c || b[1] !== i - 1) G.sc.b = [s.c, i, ok(s.c)]; else b[1] = i; if (s.c && !G.sc.b[2]) { i++; continue; } } /* a run of lines with one condition is decided once */ tr.push(i); if (s.k === 'say') { save(); await say(s.who, s.t, s.m); i++; } else if (s.k === 'lab') i++;
      else if (s.k === 'opt') { const o = []; while (S[i]?.k === 'opt') { if (ok(S[i].c)) o.push(S[i]); i++; } save(); const c = await choose(o); i = S.findIndex((x) => x.k === 'lab' && x.l === c.l); if (i < 0) throw new Error(`${name}: no label ${c.l}`); }
      else if (s.a[0] === 'go') { i = S.findIndex((x) => x.k === 'lab' && x.l === s.a[1]); if (i < 0) throw new Error(`${name}: no label ${s.a[1]}`); } else if (s.a[0] === 'end') break; else if (s.a[0] === 'then') { S = SCENES[(name = s.a[1])]; if (!S) throw new Error('no scene ' + name); running = name; tr.length = 0; Object.assign(G.sc, { b: null, n: name, m: G.map, x: G.x, y: G.y, d: G.dir, lead: G.lead, party: G.party.slice() }); i = 0; }
      else { if (!STAGE.has(s.a[0]) && !['wait', 'emote', 'sound', 'burst', 'shake'].includes(s.a[0])) save(); if (['move', 'anim', 'goto', 'emote', 'wait', 'shake', 'burst', 'flash'].includes(s.a[0]) && $('#talk .opts').children.length === 0) hideTalk(); await doCmd(s.a); i++; }
    }
  } catch (e) { if (e !== 'stop') throw e; const s = G.sc, l = W.actors[G.lead]; if (s && l && s.m === G.map) { l.x = s.x; l.y = s.y; } } finally {
    hideTalk(); W.look = null; for (const a of Object.values(W.actors)) { a.hold = a.loop = false; a.go = null; a.hide = false; a.lift = 0; } for (const n of W.npcs) { n.hold = false; } for (const k in W.actors) if (W.actors[k].guest) delete W.actors[k]; const L = W.actors[G.lead]; if (L) { L.x = G.x = Math.round(L.x); L.y = G.y = Math.round(L.y); G.dir = L.dir; } W.trail = []; G.sc = null; running = null; W.busy = false; refresh(); $('#hud').classList.remove('away'); HOOK.goal?.(); save();
  }
}
export function resume() { const s = G.sc; if (!s) return false; G.lead = s.lead; G.party = s.party.slice(); if (!SCENES[s.n]) { G.sc = null; return false; } enter(s.m, s.x, s.y, s.d, true); play(s.n, s.tr); return true; }
