// for each fight, find the toughness where planning wins and mashing does not
import { rate } from './players.mjs'; import { FIGHTS } from '../game/adventures/01-heartwood/foes.js';
const only = process.argv[2]?.split(','); const pc = (x) => String(Math.round(x * 100)).padStart(3);
for (const id of only || Object.keys(FIGHTS)) { const out = []; for (const hp of [1.3, 1.8, 2.4]) for (const atk of [1.4, 1.8, 2.3, 2.9, 3.6]) { const K = { hp, atk }, m = rate(id, 'masher', 24, 0, K).win, r = rate(id, 'rusher', 24, 0, K).win; if (m > 0.15 || r > 0.5) continue; const p = rate(id, 'planner', 6, 0, K); if (p.win >= 0.85) out.push([p.win * 2 - Math.abs(p.rounds - 6) * 0.12 - r * 0.4, `hp${hp} atk${atk} mash${pc(m)} rush${pc(r)} plan${pc(p.win)} ${p.rounds.toFixed(1)}r left${pc(p.hp)}`]); }
  out.sort((a, b) => b[0] - a[0]); console.log(id.padEnd(8), out.slice(0, 3).map((x) => x[1]).join(' | ') || 'none'); }
