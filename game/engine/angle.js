// The pull, on its own, with nothing drawn: so tools/fish.mjs can play it ten thousand times. One step is a twentieth of a second.
// The line has a good middle. Too tight and it snaps. Too loose and the hook falls out. Reeling only bites when the line is in the middle.
export const LOW = 14, GOOD = [30, 78], TICK = 50;
export const bite = (pull, gentle) => (gentle ? 1500 : Math.max(560, 950 - 320 * pull)); // how long there is to set the hook
export const start = (f, k, gentle, rnd = Math.random) => { const far = 64 * f.long; return { dist: far, full: far * 1.6, strain: 42, mode: 'rest', left: 700 + rnd() * 700, slack: 0, k, gentle, end: null }; };
export function step(s, hold, rnd = Math.random) {
  if ((s.left -= TICK) <= 0) { const big = s.gentle ? 0.8 : 1; if (s.mode === 'rest') { s.mode = 'turn'; s.left = s.gentle ? 500 : 300; } else if (s.mode === 'turn') { s.mode = 'run'; s.left = (550 + rnd() * 900 * s.k) * big; } else { s.mode = 'rest'; s.left = 900 + rnd() * 1100; s.k *= 0.93; /* every run tires it */ } }
  const run = s.mode === 'run', k = s.k, good = s.strain >= GOOD[0] && s.strain <= GOOD[1];
  if (hold) { s.dist -= run ? 0.2 : good ? 1.45 : 0.6; s.strain += run ? 2.3 + 1.9 * k : 1.3 + 0.8 * k; } else { s.dist += run ? 0.62 * k : 0.12; s.strain += run ? 1.3 * k - 1.35 : -2.6; }
  s.strain = Math.max(0, s.strain); s.slack = s.strain < LOW ? s.slack + TICK : 0;
  if (s.strain >= 100) s.end = 'snap'; else if (s.slack > (s.gentle ? 2000 : 1100)) s.end = 'slip'; else if (s.dist > s.full) s.end = 'far'; else if (s.dist <= 0) s.end = 'won';
  return s;
}
