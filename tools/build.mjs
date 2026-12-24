// Writes game/sw.js: the list of every file, and a version that changes when any of them does.
import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs'; import { createHash } from 'node:crypto';
const R = new URL('../game/', import.meta.url), l = []; const walk = (d) => { for (const f of readdirSync(new URL(d || '.', R))) { const p = d + f; if (statSync(new URL(p, R)).isDirectory()) walk(p + '/'); else if (p !== 'sw.js' && f[0] !== '.') l.push(p); } }; walk('');
const h = createHash('sha1'); for (const f of l.sort()) h.update(f).update(readFileSync(new URL(f, R))); const v = h.digest('hex').slice(0, 10);
writeFileSync(new URL('sw.js', R), `// Made by tools/build.mjs. Keeps the whole game on the phone so it plays with no signal.
const V = 'hightale-${v}', FILES = ${JSON.stringify(['./', ...l])};
const get = async (f, n = 0) => { const r = await fetch(f, { cache: 'reload' }).catch(() => null); if (r && r.ok) return r; if (n > 4) throw new Error(f); await new Promise((q) => setTimeout(q, 700 * (n + 1))); return get(f, n + 1); };
self.addEventListener('install', (e) => e.waitUntil(caches.open(V).then((c) => { const q = [...FILES]; return Promise.all(Array.from({ length: 8 }, async () => { while (q.length) { const f = q.shift(); await c.put(f, await get(f)); } })); }).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((n) => n.startsWith('hightale-') && n !== V).map((n) => caches.delete(n)))).then(() => self.clients.claim()).then(async () => { const old = (await self.caches.keys()).includes('ht-fresh-2'); if (old) return; await caches.open('ht-fresh-2'); for (const c of await self.clients.matchAll({ type: 'window' })) c.navigate(c.url).catch(() => {}); /* never wait for this: the page waits for us, and both would hang */ })));
self.addEventListener('fetch', (e) => { if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return; e.respondWith(caches.open(V).then(async (c) => (await c.match(e.request, { ignoreSearch: true })) || fetch(e.request))); });
`); console.log(l.length, 'files, version', v);
