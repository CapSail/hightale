// State, saving, art, sound, small helpers shared by every screen.
export const $ = (q, r = document) => r.querySelector(q);
export const el = (t, c = '', h = '', p) => { const e = document.createElement(t); if (c) e.className = c; if (h) e.innerHTML = h; if (p) p.append(e); return e; };
export const wait = (ms) => new Promise((r) => setTimeout(r, G.set.still && ms > 200 ? ms * 0.5 : ms));
export const clamp = (n, a, b) => Math.max(a, Math.min(b, n)), lerp = (a, b, t) => a + (b - a) * t;
export const hash = (x, y, s = 0) => { let h = (x * 374761393 + y * 668265263 + s * 2147483647) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
export const esc = (s) => String(s).replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]);
// Dec 24: Cap asked for everybody to start fresh. New drawer names, and the first drawers are emptied
const KEY = 'hightale-save-2', BAK = 'hightale-save-2b', OLD = 'hightale-save-2old'; try { for (const k of ['', 'b', 'old']) localStorage.removeItem('hightale-save-1' + k); } catch {}
export const fresh = () => ({ v: 1, map: null, x: 0, y: 0, dir: 2, lead: 'juni', party: ['juni'], flags: {}, lv: 1, xp: 0, pts: 0, nodes: [], bag: {}, coins: 0, hurt: {}, goal: null, farm: { plots: {}, fixed: [], hens: 0 }, side: null, days: { n: 1, t: 1, w: 0, did: 0, box: {}, mach: {}, got: {}, wild: {}, pages: {}, hearts: {}, gift: {}, taste: {} }, board: { open: [], n: 0 }, fish: {}, meal: null, sc: null, fight: null, seen: {}, wins: {}, log: [], time: 0, started: Date.now(), set: { sound: true, music: true, still: false, low: false, gentle: false, fast: false, mini: true, spice: false, gifts: false, zoom: 1 } });
export let G = fresh();
export const setG = (g) => { G = g; };
export const me = Math.random().toString(36).slice(2);
export let parked = false; export const park = () => { parked = true; };
export function save() { if (parked || !G.map) return; G.at = Date.now(); try { const s = JSON.stringify(G); localStorage.setItem(KEY, s); } catch {} }
export function backup() { try { const s = localStorage.getItem(KEY); if (s) localStorage.setItem(BAK, s); } catch {} }
export function load() { for (const k of [KEY, BAK]) try { const s = JSON.parse(localStorage.getItem(k)); if (s && s.v === 1 && s.map) { const f = fresh(); if (s.flags?.home) s.flags.visited ||= 1; return { ...f, ...s, set: { ...f.set, ...s.set }, farm: { ...f.farm, ...s.farm }, days: { ...f.days, ...s.days } }; } } catch {} return null; }
// a wiped story goes in its own drawer, so it cannot come back by itself but a slip of the thumb can be undone
export const wipe = () => { try { const s = localStorage.getItem(KEY) || localStorage.getItem(BAK); if (s) localStorage.setItem(OLD, s); } catch {} localStorage.removeItem(KEY); localStorage.removeItem(BAK); };
export const oldStory = () => { try { const s = JSON.parse(localStorage.getItem(OLD)); return !!(s && s.map); } catch { return false; } }; export const bringBack = () => localStorage.setItem(KEY, localStorage.getItem(OLD));
// art
export const IMG = {}, J = {};
const FILES = ['juni', 'ami', 'owl', 'npcs', 'foes', 'props', 'spring', 'summer', 'caves', 'fx', 'slate'];
export async function loadArt(tick) { let n = 0; const all = FILES.length + 4, one = () => tick?.(++n / all); await Promise.all([...FILES.map((f) => new Promise((ok, no) => { const i = new Image(); i.onload = () => { IMG[f] = i; one(); ok(); }; i.onerror = () => no(new Error('art ' + f)); i.src = `art/${f}.webp`; })), ...['heroes', 'npcs', 'foes', 'props'].map((f) => fetch(`art/${f}.json`).then((r) => r.json()).then((j) => { J[f] = j; one(); }))]); }
export const DIR = { up: 0, left: 1, down: 2, right: 3 };
// people: any LPC body. returns [img, sx, sy]
export function person(who, anim, frame, dir) { const own = who === 'juni' || who === 'ami' || who === 'owl', m = own ? J.heroes[who] : J.npcs[who], a = m[anim] || m.idle, img = own ? IMG[who] : IMG.npcs; return [img, (a[3] || 0) + (frame % a[1]) * 64, a[0] + (a[2] === 1 ? 0 : dir * 64)]; }
export const frames = (who, anim) => { const own = who === 'juni' || who === 'ami' || who === 'owl', m = own ? J.heroes[who] : J.npcs[who]; return (m[anim] || m.idle)[1]; };
// a small still picture for menus: prop, foe or crop
export function pic(name, size = 40, cls = '') { const c = document.createElement('canvas'), p = J.props[name], f = !p && J.foes[name], b = p || (f ? (f.front || f.idle)[0] : null); if (!b) return c; let [x, y, w, h] = b; if (p && /^c_/.test(name)) { const t = document.createElement('canvas'); t.width = w; t.height = h; const q = t.getContext('2d', { willReadFrequently: true }); q.drawImage(IMG.props, x, y, w, h, 0, 0, w, h); const d = q.getImageData(0, 0, w, h).data; let a = w, m = h, r = 0, o = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 40) { const X = ((i - 3) / 4) % w, Y = Math.floor((i - 3) / 4 / w); a = Math.min(a, X); r = Math.max(r, X); m = Math.min(m, Y); o = Math.max(o, Y); } if (r > a) { x += a; y += m; w = r - a + 1; h = o - m + 1; } } c.width = w; c.height = h; c.getContext('2d').drawImage(p ? IMG.props : IMG.foes, x, y, w, h, 0, 0, w, h); const k = size / Math.max(w, h); c.style.cssText = `width:${Math.round(w * k)}px;height:${Math.round(h * k)}px;image-rendering:pixelated`; c.className = 'pic ' + cls; return c; }
// sound
let AC, buf = {}, mus, musName; const VAR = { blade: 3, blunt: 3, claw: 2, miss: 3, oof_f: 3, oof_m: 3, goblin: 2, wolf: 2, ogre: 2, bones: 2 };
export function wake() { if (!AC) try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch {} AC?.resume?.(); if (mus && G.set.music && mus.paused && !document.hidden) mus.play().catch(() => {}); }
export async function snd(n, vol = 0.6, rate = 1) { if (!G.set.sound || !AC || document.hidden) return; const f = n + Math.floor(Math.random() * (VAR[n] || 1)); try { buf[f] ||= fetch(`snd/${f}.mp3`).then((r) => r.arrayBuffer()).then((b) => AC.decodeAudioData(b)); const s = AC.createBufferSource(), g = AC.createGain(); s.buffer = await buf[f]; s.playbackRate.value = rate * (0.95 + Math.random() * 0.1); g.gain.value = vol; s.connect(g).connect(AC.destination); s.start(); } catch {} }
// soft notes for menus and feelings, made on the spot
export function note(f, d = 0.5, v = 0.08, type = 'sine', at = 0) { if (!G.set.sound || !AC) return; const t = AC.currentTime + at, o = AC.createOscillator(), g = AC.createGain(); o.type = type; o.frequency.value = f; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, t + d); o.connect(g).connect(AC.destination); o.start(t); o.stop(t + d + 0.05); }
export const chord = (l, gap = 0.09, d = 0.9, v = 0.06) => l.forEach((f, i) => note(f, d, v, 'sine', i * gap));
export const tap = () => note(520, 0.07, 0.03, 'triangle');
export function music(n) { if (n === musName) return; musName = n; if (n && G.map) G.seen['m_' + n] = 1; const old = mus; if (old) { let v = old.volume; const k = setInterval(() => { v -= 0.05; if (v <= 0) { old.pause(); clearInterval(k); } else old.volume = v; }, 40); } mus = null; if (!n) return; mus = new Audio(`snd/m_${n}.mp3`); mus.loop = !['win', 'lose'].includes(n); mus.volume = 0.32; if (G.set.music && !document.hidden) mus.play().catch(() => {}); }
export function musicOn(on) { if (!mus) return; if (on) mus.play().catch(() => {}); else mus.pause(); }
document.addEventListener('visibilitychange', () => { if (document.hidden) { mus?.pause(); save(); } else if (G.set.music) mus?.play().catch(() => {}); });
// toast
export function toast(h, ms = 2600) { const t = el('div', 'toast', h, $('#ui')); requestAnimationFrame(() => t.classList.add('on')); setTimeout(() => { t.classList.remove('on'); setTimeout(() => t.remove(), 400); }, ms); }
export const give = (id, n = 1) => { G.bag[id] = (G.bag[id] || 0) + n; if (G.bag[id] <= 0) delete G.bag[id]; };
export const has = (id) => G.bag[id] || 0;
// is a condition true? "a !b lv3 item:pear item:leek:2 calm" all must hold. calm = nobody is forgetting anybody, and there is a moon. fair = the people of Sill are at the Midnight Market, so nobody may be standing at home as well. spice = love scenes are switched on in Settings. fullmoon = it is one of the three nights of the full moon, by the calendar at home
export const ok = (c) => !c || c.split(/\s+/).every((w) => { if (w[0] === '!') return !ok(w.slice(1)); if (w.startsWith('item:')) { const [, i, n] = w.split(':'); return has(i) >= +(n || 1); } if (w === 'spice') return !!G.set.spice; if (w === 'calm') return !(G.flags.m_pella && !G.flags.m_done) && !(G.flags.m_moon && !G.flags.n_moon) && !(G.flags.y_alone && !G.flags.y_done); if (w === 'fullmoon') return !!G.flags.home && ok('calm') && Math.floor((Math.max(1, G.days.n) - 1) / 3) % 4 === 2; if (w === 'fair') return !!(G.flags.m_dance && !G.flags.m_done && !(G.flags.m_shelf && !G.flags.m_night)); if (/^lv\d/.test(w)) return G.lv >= +w.slice(2); return !!G.flags[w]; });
