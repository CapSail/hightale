// Dev only. Does every named big blow leave them a turn to answer it? node tools/tell.mjs
import { config, POL, FIGHTS } from './fair.mjs'; import { ARRIVE } from './balance.mjs'; import { battle } from '../game/engine/battle.js'; import { doit } from './players.mjs';
let land=0,blind=0,own=0,bad={};
for(const id in FIGHTS){if(/^bout/.test(id))continue;for(let s=1;s<=20;s++){const B=battle(config(id,s,ARRIVE[id]||FIGHTS[id].lv+1));const since={};let g=0;while(g++<200&&!B.S.over){const u=B.next();if(!u)break;for(const f of B.live().them){if(f.next?.big){since[f.uid]||={t:0,me:{}}}else delete since[f.uid]}
 if(u.side==='us'){for(const k in since){since[k].t++;since[k].me[u.id]=1}doit(B,POL.steady(B,u));continue}
 const nx=u.next,q=since[u.uid];const e=B.foeTurn()||[];if(nx?.big&&e.some(x=>['hit','hurt','dmg'].includes(x.k)&&(x.a==='juni'||x.a==='ami'))){land++;if(!q||!q.t){blind++;bad[id]=(bad[id]||0)+1}else if(nx.at&&!q.me[nx.at])own++;delete since[u.uid]}}}}
console.log('big blows landed',land,'with no turn to answer',blind,JSON.stringify(bad),'aimed at somebody who had not moved yet (her friend had)',own);
