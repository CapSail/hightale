// Dev only. Can every person, thing and way out be walked to, and does anybody stand inside something? node tools/reach.mjs D:/_work/Hightale/game
import fs from 'fs';import {pathToFileURL} from 'url';const el=()=>new Proxy(function(){}, {get:(t,k)=>k===Symbol.toPrimitive?()=>'':k==='then'?undefined:el(),set:()=>true,apply:()=>el()});globalThis.document=el();globalThis.addEventListener=()=>{};globalThis.localStorage=el();globalThis.innerWidth=412;globalThis.innerHeight=860;globalThis.NodeFilter={};
const R=pathToFileURL(process.argv[2]+'/').href,core=await import(R+'engine/core.js'),{MAPS}=await import(R+'engine/world.js');await import(R+'adventures/index.js');for(const k of['props','foes','npcs','heroes'])core.J[k]=JSON.parse(fs.readFileSync(process.argv[2]+'/art/'+k+'.json'));
for(const id in MAPS)MAPS[id].build();const out=[];
for(const id in MAPS){const m=MAPS[id];const st=[];for(const k in MAPS)for(const e of MAPS[k].exits)if(e.to===id)st.push([e.tx,e.ty]);for(const k in MAPS)for(const s of MAPS[k].spots)if(s.run?.exit?.to===id)st.push([s.run.exit.tx,s.run.exit.ty]);if(!st.length)continue;
 const seen=new Set(),q=[];for(const[x,y]of st){if(m.block[y]?.[x])out.push(id+' arrives on something solid '+x+','+y);q.push([x,y]);seen.add(x+','+y)}while(q.length){const[x,y]=q.pop();for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=x+a,Y=y+b,k=X+','+Y;if(m.block[Y]?.[X]===false&&!seen.has(k)){seen.add(k);q.push([X,Y])}}}
 const near=(x,y,w=1,h=1)=>{for(let j=-1;j<=h;j++)for(let i=-1;i<=w;i++)if(seen.has((x+i)+','+(y+j)))return true;return false};
 for(const n of m.npcs){if(!near(n.x,n.y))out.push(`${id} cannot reach ${n.who} ${n.x},${n.y}`);if(m.block[Math.round(n.y)]?.[Math.round(n.x)])out.push(`${id} ${n.who} stands in something ${n.x},${n.y}`)}
 for(const s of m.spots)if(!near(s.x,s.y,s.w,s.h))out.push(`${id} cannot reach spot ${s.x},${s.y} ${JSON.stringify(s.run)}`);
 for(const s of m.exits)if(!near(s.x,s.y,s.w,s.h))out.push(`${id} cannot reach exit ${s.to}`);
 for(const f of m.foes)if(m.block[Math.round(f.y)]?.[Math.round(f.x)])out.push(`${id} foe ${f.art} in something ${f.x},${f.y}`)}
console.log(out.join('\n'));process.exit()
