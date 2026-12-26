// Dev only. Plays a whole new game in real Chrome (headless, own profile) at any screen size, with a picture of every place and fight.
// node tools/full.mjs <name> <w> <h> <port> <1 phone|0 pc> "{spice:true}" <seconds> <folder to write in>. The game server (4801) must be running. Several can run at once, on different ports.
// PLAIN=1 follows only the story: no side jobs, no chests.
// It plays on a very fast clock: pale washes, black bars (the swipe into a fight) and an old place name left over are the clock, not bugs.
import { spawn } from 'child_process'; import fs from 'fs';
const [name,W,H,port,mob,settings,secs,S]=process.argv.slice(2), D=`${S}/run/${name}`; fs.mkdirSync(D,{recursive:true});
const p=spawn('C:/Program Files/Google/Chrome/Application/chrome.exe',['--headless=new',`--remote-debugging-port=${port}`,'--no-first-run','--mute-audio',`--user-data-dir=${S}/prof_${name}_${Date.now()}`,'about:blank'],{stdio:'ignore'}),z=ms=>new Promise(r=>setTimeout(r,ms));
try{let t;for(let i=0;i<60&&!t;i++){await z(300);try{t=(await(await fetch(`http://127.0.0.1:${port}/json`)).json()).find(x=>x.type==='page')}catch{}}
const w=new WebSocket(t.webSocketDebuggerUrl);await new Promise(r=>w.onopen=r);let n=0;const wait={},net=[],con=[];w.onmessage=e=>{const m=JSON.parse(e.data);if(m.id)wait[m.id]?.(m.result||m.error);if(m.method==='Network.responseReceived'&&m.params.response.status>=400)net.push(m.params.response.status+' '+m.params.response.url);if(m.method==='Runtime.exceptionThrown')con.push(m.params.exceptionDetails.exception?.description||m.params.exceptionDetails.text);if(m.method==='Runtime.consoleAPICalled'&&/error|warn/.test(m.params.type))con.push(m.params.args.map(a=>a.value||a.description).join(' ').slice(0,300))};
const cmd=(method,params={})=>new Promise(r=>{wait[++n]=r;w.send(JSON.stringify({id:n,method,params}))}),ev=async x=>{const q=await cmd('Runtime.evaluate',{expression:x,awaitPromise:true,returnByValue:true});return q.result?.value??JSON.stringify(q).slice(0,600)};
const shot=async f=>{const q=await cmd('Page.captureScreenshot',{format:'jpeg',quality:70});if(q.data)fs.writeFileSync(`${D}/${f}.jpg`,Buffer.from(q.data,'base64'))};
await cmd('Page.enable');await cmd('Runtime.enable');await cmd('Network.enable');await cmd('Emulation.setDeviceMetricsOverride',{width:+W,height:+H,deviceScaleFactor:1,mobile:mob==='1'});
await cmd('Page.navigate',{url:'http://localhost:4801/'});await z(3000);await shot('00-title');
await ev(`(async()=>{await import('/dev/look.js');await import('/dev/robot.js');await import('/dev/wander.js');await import('/dev/early.js');window.EYES=1;window.NOSY=${process.env.PLAIN?0:1};window.KEEP=1;window.EARLYWATCH=1;return 1})()`);
let done=null;const t0=Date.now();
ev(`(async()=>{await T0(()=>Object.keys(HT.G().flags).length>1,8000);Object.assign(HT.G().set,${settings});return (await T1('y_done',${(+secs)*1000}))})()`).then(r=>done=r);
const maps=new Set();while(done===null&&Date.now()-t0<(+secs+15)*1000){await z(350);const q=await cmd('Runtime.evaluate',{expression:`(()=>{const G=HT.G();return JSON.stringify([HT.F.on?'fight-'+HT.F.id:G.map,G.lv,document.querySelector('#fade').classList.contains('on')])})()`,returnByValue:true});let v;try{v=JSON.parse(q.result.value)}catch{continue}if(v[0]&&!v[2]&&!maps.has(v[0])){maps.add(v[0]);await shot(String(maps.size).padStart(2,'0')+'-'+v[0])}}
await shot('99-end');
const rest=await ev(`JSON.stringify({goal:HT.G().goal,map:HT.G().map,lv:HT.G().lv,coins:HT.G().coins,seen:window.SEEN,odd:window.ODD,early:window.EARLYSEEN,saved:Object.keys(localStorage)})`);
fs.writeFileSync(`${D}/log.txt`,String(done));console.log(name,((Date.now()-t0)/1000).toFixed(0)+'s',String(done).split('\n')[0].slice(0,400),'\nLOST:',(String(done).match(/LOST .*/g)||[]).join(','),'\nmaps',maps.size,'\nnet',[...new Set(net)].slice(0,9),'\ncon',[...new Set(con)].slice(0,8),'\n',rest.slice(0,3000));
}finally{p.kill()}
