// How hard is each fish? Three pretend players, each a quarter of a second or more behind the water. node tools/fish.mjs [gentle]
import { start, step } from '../game/engine/angle.js'; import { FISH } from '../game/content/between.js'; const gentle = process.argv[2] === 'gentle', N = 3000;
const WHO = { // hold? given what was seen a moment ago
  learning: { lag: 8, slip: 14, f: (o, h) => (o.mode === 'run' ? o.strain < 22 : h ? o.strain < 76 : o.strain < 45) },
  steady: { lag: 5, slip: 7, f: (o, h) => (o.mode === 'run' ? o.strain < 24 : o.mode === 'turn' ? o.strain < 42 : h ? o.strain < 66 : o.strain < 46) },
  mashing: { lag: 6, slip: 0, f: (o) => o.mode !== 'run' } }; // pulls whenever it rests, never looks at the line: this used to win nearly every time
for (const id in FISH) { const out = []; for (const w in WHO) { let won = 0, t = 0; const W = WHO[w]; for (let i = 0; i < N; i++) { const s = start(FISH[id], FISH[id].pull * (gentle ? 0.7 : 1), gentle), past = []; let h = false, n = 0; while (!s.end && n++ < 3000) { past.push({ mode: s.mode, strain: s.strain + (Math.random() - 0.5) * 2 * W.slip }); h = W.f(past[Math.max(0, past.length - 1 - W.lag)], h); step(s, h); } if (s.end === 'won') { won++; t += n / 20; } } out.push(`${w} ${String(Math.round((100 * won) / N)).padStart(3)}% ${won ? (t / won).toFixed(0) : '-'}s`); } console.log(id.padEnd(10), out.join('   ')); }
