/* Ekpyrosis sound engine. No dependencies. Data: window.HSND (base64 MP3), HLEN (loop lengths), HGN (gain of each file) from sound.js.
   Everything here may be called at any time: before the first gesture, while data is still loading, after a failure. It then does nothing. */
const cl=(v,a=0,b=1)=>v<a?a:v>b?b:v,lerp=(a,b,k)=>a+(b-a)*k,rnd=(a=1,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a),sm=v=>{v=cl(v);return v*v*(3-2*v)};
export let AC=null;export const A={G:null,W:null,set:{mus:8,sfx:8},test:()=>false,ready:false,BUF:{},voices:[],stat:{played:0,stolen:0,dropped:0,peak:0},max:44};
let hush_,hushG,heartG,sfxB,musB,scoreB,ambB,uiB,duckM,duckA,duckS,revIn,lim,meter,V={},last={},cool={},song_={},wind_=null,hk=0,starT=-1,heart_={on:0,bpm:52,at:0},zone='',conv=null,motifAt=0,tick=0,crowd=0,quiet=0,loadP=null;
const now=()=>AC?AC.currentTime:0,ok=()=>!!AC&&AC.state!=='closed',lin=(p,v,t=.05)=>{try{const x=p.value;p.cancelScheduledValues(now());p.setValueAtTime(x,now());p.setTargetAtTime(v,now(),Math.max(.002,t))}catch(e){p.value=v}};
/* ---- start and load ---- */
export function bind(o){Object.assign(A,o)}
export async function audio(){
 if(AC){if(AC.state!=='running'&&AC.state!=='closed')AC.resume().catch(()=>{});return loadP}
 const C=typeof window!=='undefined'&&(window.AudioContext||window.webkitAudioContext);if(!C)return;
 try{AC=new C({latencyHint:'interactive'})}catch(e){try{AC=new C()}catch(e2){AC=null;return}}
 try{graph()}catch(e){console.warn('audio graph',e);try{AC.close()}catch(_){}AC=null;return}
 AC.resume?.().catch(()=>{});vol();zoneSet(zone||'desert',0);
 if(typeof document!=='undefined')document.addEventListener('visibilitychange',()=>{if(!AC)return;document.hidden?AC.suspend().catch(()=>{}):AC.resume().catch(()=>{})});
 return loadP=load()}
/* the first gesture anywhere wakes the sound, whatever the menus do */
if(typeof addEventListener!=='undefined')for(const e of['pointerdown','pointerup','touchend','keydown'])addEventListener(e,()=>{if(!AC||AC.state!=='running')audio()},{capture:true,passive:true});
const dec=k=>{const s=window.HSND?.[k];if(!s||A.BUF[k])return Promise.resolve(A.BUF[k]);if(dec[k])return dec[k];return dec[k]=new Promise(r=>{try{let u;if(typeof s==='string'){const b=atob(s);u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i)}else u=s.slice();const f=x=>{try{seam(x,window.HLEN?.[k])}catch(e){}A.BUF[k]=x;const m=/^(.*)_(\d+)$/.exec(k);if(m)(V[m[1]]||=[]).push(k);r(x)};const p=AC.decodeAudioData(u.buffer,f,()=>r(null));p?.catch?.(()=>r(null))}catch(e){r(null)}})};
/* a loop is stored with 0.1 s of itself at both ends. MP3 decodes the two sides of the join slightly differently, so blend them once here: the join becomes exact */
const seam=(b,L)=>{if(!b||!L)return;const sr=b.sampleRate,n=Math.round(L*sr),o=Math.round(Math.max(0,(b.duration-L)/2)*sr),w=Math.min(o,Math.round(.06*sr));for(let c=0;c<b.numberOfChannels;c++){const x=b.getChannelData(c);for(let i=0;i<w;i++){const k=(i+1)/w,e=o+n-w+i;if(e<x.length)x[e]=x[e]*(1-k)+x[o-w+i]*k}}};
const MUS=['rebirth','prologue','road','bossa','bossb','ending'],first=['windlo','road'];
async function load(){while(!window.HSND)await new Promise(r=>setTimeout(r,100));for(const k of first){await dec(k);kick(k)}
 /* small sounds in groups, so that decoding never blocks a frame for long; long music only when it is near */
 const L=Object.keys(window.HSND).filter(k=>!MUS.includes(k)&&!first.includes(k));for(let i=0;i<L.length;i+=6){await Promise.all(L.slice(i,i+6).map(dec));await new Promise(r=>setTimeout(r,4))}A.ready=true;kick();(async()=>{for(const z in ZN){await new Promise(r=>setTimeout(r,60));if(ok())ir(z)}})();if(song_.want)prep(song_.want)}
const PIECE={menu:['sc_calm'],end:['ending'],rebirth:['rebirth'],story:['rebirth'],ending:['ending']};
/** decode a piece ahead of time (call it a few seconds before it is needed) */
export async function prep(k){for(const n of PIECE[k]||[k]){if(!ok()||!window.HSND)return;await dec(n);kick(n)}}
function kick(k){if(!wind_&&A.BUF.windlo)windStart();if(song_.want&&!song_.s?.length&&(PIECE[song_.want]||[]).every(n=>A.BUF[n]))song(song_.want,song_.at||0,1)}
/* ---- graph ---- */
const gn=(v=1,to)=>{const g=AC.createGain();g.gain.value=v;to&&g.connect(to);return g},flt=(t,f,q=.7,to)=>{const b=AC.createBiquadFilter();b.type=t;b.frequency.value=Math.min(f,AC.sampleRate*.48);b.Q.value=q;to&&b.connect(to);return b};
function graph(){
 const clip=AC.createWaveShaper(),n=2049,c=new Float32Array(n);for(let i=0;i<n;i++){const x=i/(n-1)*2-1,a=Math.abs(x);c[i]=Math.sign(x)*(a<.8?a:.8+.18*Math.tanh((a-.8)/.18))}clip.curve=c;clip.connect(AC.destination);
 meter=AC.createAnalyser();meter.fftSize=1024;clip.connect(meter);
 /* limiter: browsers add make-up gain to the compressor, .82 takes it back */
 const post=gn(.82,clip);lim=AC.createDynamicsCompressor();lim.threshold.value=-7;lim.knee.value=5;lim.ratio.value=18;lim.attack.value=.002;lim.release.value=.16;lim.connect(post);
 A.out=gn(1,lim);
 /* the Hush: everything but the heart and the menus goes through here */
 hushG=gn(1,A.out);const h2=flt('lowpass',21000,.5,hushG);hush_=[flt('lowpass',21000,.6,h2),h2];
 heartG=gn(1,A.out);scoreB=gn(1,A.out);uiB=gn(1,A.out);
 duckS=gn(1,hush_[0]);duckM=gn(1,hush_[0]);duckA=gn(1,hush_[0]);sfxB=gn(1,duckS);musB=gn(1,duckM);ambB=gn(1,duckA);
 revIn=gn(1);revIn.pre=flt('highpass',120,.5);revIn.connect(revIn.pre)}
export const vol=()=>{if(!ok()||!sfxB)return;const s=A.set||{},m=(cl((s.mus??8)/10))**1.5*1.25,x=(cl((s.sfx??8)/10))**1.3*1.25;lin(musB.gain,m);lin(scoreB.gain,m);lin(sfxB.gain,x);lin(ambB.gain,x);lin(uiB.gain,x);lin(heartG.gain,x)};
/* ---- space: impulse responses drawn here, nothing to download ---- */
const ZN={ /* length, decay, brightness, density, predelay, wet, reflections [s,gain] */
 desert:{d:1.3,t:.42,b:3600,n:.10,p:.02,w:.16,r:[[.19,.05],[.43,.035]]},
 canyon:{d:3.4,t:1.05,b:3000,n:.45,p:.035,w:.42,r:[[.09,.22],[.16,.19],[.27,.15],[.42,.11],[.63,.08],[.95,.05]]},
 hall:{d:5.6,t:2.1,b:1700,n:1,p:.05,w:.55,r:[[.12,.14],[.21,.12],[.36,.08]]},
 void:{d:7,t:3,b:900,n:1,p:.08,w:.75,r:[]}},IR={};
function ir(z){if(IR[z])return IR[z];const o=ZN[z],sr=AC.sampleRate,n=Math.ceil(o.d*sr),b=AC.createBuffer(2,n,sr);for(let c=0;c<2;c++){const x=b.getChannelData(c);let y=0,y2=0,e=0;for(let i=0;i<n;i++){const t=i/sr-o.p;if(t<0)continue;const f=o.b*Math.exp(-t*1.1/o.t)+160,a=1-Math.exp(-6.283*f/sr);const v=Math.random()<o.n?(Math.random()*2-1)/Math.sqrt(o.n):0;y+=(v-y)*a;y2+=(y-y2)*a;x[i]=y2*Math.exp(-t/o.t)*Math.min(1,t/.012)*(1/Math.sqrt(a));e+=x[i]*x[i]}
  const g=1/Math.sqrt((e||1)*sr/2/(o.b*.8)); /* unit gain in the low band: energy alone would make heavy sounds four times too wet */
  for(let i=0;i<n;i++)x[i]*=g*Math.min(1,(n-i)/(sr*.2));for(const[t,v]of o.r){const s=Math.floor((t+Math.random()*.012)*sr);let q=0;for(let i=0;i<sr*.03&&s+i<n;i++){q+=((Math.random()*2-1)-q)*.25;x[s+i]+=q*v*Math.exp(-i/(sr*.005))*.6}}}
 return IR[z]=b}
/** zone('desert'|'canyon'|'hall'|'void', seconds): the space every sound stands in */
function zoneSet(z,t=1.5){if(!ZN[z])return;if(!ok()){zone=z;return}if(conv&&zone===z)return;zone=z;const old=conv,g=gn(0,duckS),c=AC.createConvolver();c.normalize=false;c.buffer=ir(z);revIn.pre.connect(c);c.connect(g);g.gain.setValueAtTime(old?0:ZN[z].w,now());if(old){g.gain.linearRampToValueAtTime(ZN[z].w,now()+t);old.g.gain.cancelScheduledValues(now());old.g.gain.setTargetAtTime(0,now(),t*.4);setTimeout(()=>{try{revIn.pre.disconnect(old.c);old.c.disconnect();old.g.disconnect()}catch(e){}},t*2600+400)}conv={c,g}}
export{zoneSet as zone};
/* ---- one sound ---- */
/* old names still work: name -> [new name, gain, rate] */
const OLD={swing:['swingl'],swing2:['swingh'],bswing:['swingg'],hit:['hit_dust_l'],crit:['hit_dust_h',1.1],step:['gstep'],foot:['h_sand'],glint:['tell'],red:['dread'],grunt:['groan'],shatter:['dissolve',1.2],wake:['warm'],dead:['die'],horn:['deepmetal',1.7,.8],qte:['tell',.7,.75],land:['land']};
const PRI={ui:9,pick:9,heart:9,tell:8,dread:8,parry:8,slam:7,roar:7,hurt:7,die:9,gstep:6,break:7,block:6,star:8,quake:6},CD={gsand:.4,hit_dust_l:.03,crowd_soft:.18,crowd_hard:.18,slam:.08,parry:.08};
function choose(k){const L=V[k];if(!L)return A.BUF[k]?k:null;if(L.length<2)return L[0];const h=last[k]||=[];let c=L.filter(x=>!h.includes(x));if(!c.length)c=L;const r=c[Math.random()*c.length|0];h.push(r);while(h.length>Math.min(L.length-1,Math.ceil(L.length*.6)))h.shift();return r}
const cam=()=>A.W?.cam;
/** where a point is for the ear: distance, side, front */
function place(p){const c=cam();if(!c||!p)return null;const e=c.matrixWorld.elements,x=p.x-e[12],y=p.y-e[13],z=p.z-e[14],d=Math.hypot(x,y,z)||.001;return{d,pan:(x*e[0]+y*e[1]+z*e[2])/d,front:-(x*e[8]+y*e[9]+z*e[10])/d}}
const free=v=>{const i=A.voices.indexOf(v);if(i>=0)A.voices.splice(i,1);for(const n of v.n)try{n.disconnect()}catch(e){}};
/** play(name,{v,r,p,ref,wet,lp,at,pan,bus,j,off,far}) returns a voice or null.
 v gain, r rate, p world position {x,y,z}, ref distance of full loudness, wet reverb send, lp lowpass Hz, at delay s, pan -1..1, bus 'sfx'|'ui'|'amb'|'heart', j random pitch (0.04), far 1: sound arrives after light */
export function play(k,o={}){
 if(!ok()||A.test()||!sfxB)return null;const m=OLD[k];let v=o.v??1,r=o.r??1;if(m){k=m[0];v*=m[1]??1;r*=m[2]??1}
 const t=now()+(o.at||0);if(Math.abs(t-(cool[k]??-9))<(CD[k]??.012))return null;const n=choose(k);if(!n)return null;
 let lpf=o.lp||21000,wet=o.wet??1,pan=o.pan??0,dl=o.at||0;const q=place(o.p);
 if(q){const ref=o.ref||5,x=Math.max(0,q.d-ref);v*=ref/(ref+x*.9);lpf=Math.min(lpf,20000*Math.exp(-q.d/(ref*7))+350)*(q.front<0?.72:1);wet*=1+Math.min(1.6,q.d/(ref*4));pan=cl(q.pan*Math.min(1,q.d/2.5),-1,1)*.75;if(o.far!==0&&q.d>14)dl+=Math.min(.6,q.d/343)}
 v*=window.HGN?.[n]??1;if(v<.0006)return null;const pri=(PRI[k]??3)+Math.min(1,v);
 if(A.voices.length>=A.max){let w=null;for(const c of A.voices)if(!w||c.pri<w.pri)w=c;if(!w||w.pri>pri){A.stat.dropped++;return null}A.stat.stolen++;try{w.g.gain.cancelScheduledValues(now());w.g.gain.setTargetAtTime(0,now(),.012);w.s.stop(now()+.06)}catch(e){}A.voices.splice(A.voices.indexOf(w),1)}
 cool[k]=t;const s=AC.createBufferSource(),g=AC.createGain(),N=[s,g];s.buffer=A.BUF[n];s.playbackRate.value=cl(r*(1+rnd(-1,1)*(o.j??.07)),.2,4);{const ui=o.bus==='ui'||o.bus==='mus';if(!ui&&o.j!==0){v*=rnd(.82,1.08);if(lpf>12000&&Math.random()<.6)lpf=rnd(6500,15000)}}g.gain.value=v;let e=g;s.connect(g);
 if(lpf<19000){const f=flt('lowpass',lpf,.4);e.connect(f);e=f;N.push(f)}
 if(pan&&AC.createStereoPanner){const p=AC.createStereoPanner();p.pan.value=pan;e.connect(p);e=p;N.push(p)}
 const b=o.bus==='ui'?uiB:o.bus==='heart'?heartG:o.bus==='mus'?musB:o.bus==='amb'?ambB:sfxB;e.connect(b);if(wet>0&&b===sfxB){const w=gn(wet*sfxB.gain.value,revIn);e.connect(w);N.push(w)}
 const vo={s,g,n:N,pri,k:n};s.onended=()=>free(vo);s.start(now()+dl,o.off||0);A.voices.push(vo);A.stat.played++;return vo}
/** duck(amount 0..1, seconds): a heavy blow pushes music and air away */
export function duck(a=.6,t=.5,hold=.05){if(!ok()||!duckM)return;for(const[n,k]of[[duckM,.22],[duckA,1]]){const g=n.gain,v=cl(1-a*k,.05,1);g.cancelScheduledValues(now());g.setValueAtTime(g.value,now());g.linearRampToValueAtTime(v,now()+.018);g.setTargetAtTime(1,now()+.018+hold,t*.4)}}
/** the old call: snd(name, volume, rate, position). Heavy names bring their weight with them */
export function snd(k,v=1,r=1,p){if(k==='foot')return step({v:v*2.2});if(k==='step')return godStep({p,v:v*1.3});const n=OLD[k]?.[0]??k,ui=n==='ui'||n==='pick';const s=play(k,{v:v*(ui?1.2:1.15),r,p,bus:ui?'ui':undefined,j:ui||n==='tell'?.012:undefined,ref:/roar|slam|groan|gstep/.test(n)?11:5});if(!s)return s;if(n==='slam'||n==='roar')duck(.75*Math.min(1,v),1.3,.12);else if(n==='parry')duck(.7,.9,.06);else if(n==='break')duck(.7,1);else if(/_[hk]$/.test(n))duck(.4,.4);return s}
/* ---- feet ---- */
const SOFT={sand:1,salt:1,water:1};let stepN=0,movedAt=0,lastSurf='sand';
/** crowdSet(0..1): how many others walk under the hero's steps. Grow it slowly over the chapter */
export const crowdSet=v=>{crowd=cl(v)};
/** step({surf,v,speed,p,foot}) one footfall. surf sand|rock|metal|salt|water, speed in m/s, foot 0 left 1 right */
export function step(o={}){const s=o.surf||A.surf||'sand',sp=o.speed??A.speed??4,run=cl((sp-1.5)/4),v=(o.v??1)*.34*lerp(.55,1,run)*rnd(.72,1.12),f=o.foot??(stepN++&1),pn=(f?.07:-.07);lastSurf=s;movedAt=now();
 /* one soft layer that is always there, one that is sometimes there. A step you notice every time is too loud */
 const b={p:o.p,ref:4,far:0,j:.11},lp=rnd(2600,7000);const h=play('h_'+s,{...b,v:v*lerp(.7,1,run),pan:pn,wet:.3,lp});
 if(Math.random()<.6)play('t_'+s,{...b,v:v*rnd(.35,.7),at:lerp(.15,.055,run)*rnd(.8,1.2),pan:pn,wet:.2,lp});
 if(o.hero)tuneStep(sp);return h}
/** the hero stops: a scuff, and the others take a moment longer to stand still */
export function stopStep(o={}){const s=o.surf||A.surf||lastSurf;play(SOFT[s]?'stop_soft':'stop_hard',{v:(o.v??1)*.34,p:o.p,ref:4,wet:.3,j:.1});}
export function roll(o={}){const s=o.surf||A.surf||lastSurf;play('roll',{v:(o.v??1)*.55,p:o.p,ref:4,wet:.4,j:.1});if(Math.random()<.6)play('g_'+s,{v:.45,at:.12,j:.1});play('h_'+s,{v:.32,at:.5,j:.1});if(Math.random()<.4)play('gear',{v:.35,at:.2})}
export function land(o={}){const s=o.surf||A.surf||lastSurf;const v=o.v??.5;play('land',{v:v*.9,p:o.p,ref:5,j:.08});play('h_'+s,{v:v,r:.88,j:.1});play('g_'+s,{v:v*.8,at:.03});if(Math.random()<.5)play('gear',{v:v*.6,at:.04})}
/** a god puts a foot down: the air is pressed away first, then the ground, then sand that needs time to fall */
export function godStep(o={}){const v=(o.v??1)*.62,q=place(o.p),near=q?cl(1-(q.d-4)/34):1;duck(.3*near*v,.7,.08);const s=play('gstep',{v,p:o.p,ref:12,wet:.5,j:.05});if(Math.random()<.55)play('gmetal',{v:v*rnd(.5,1),p:o.p,ref:9,at:rnd(.0,.2),r:rnd(.8,1.1)});return s}
/* ---- fight ---- */
/** swing(kind,{v,p,speed}) kind light|heavy|god, speed 0..1.5 raises pitch and level */
export const swing=(k='light',o={})=>{const s=o.speed??1;return play({light:'swingl',heavy:'swingh',god:'swingg'}[k]||'swingl',{v:(o.v??1)*lerp(.5,1,cl(s)),r:lerp(.72,1,cl(s,0,1.6)),p:o.p,ref:k==='god'?11:5,wet:.5,j:.07})};
/** hit(material, weight,{p,v}) material stone|salt|metal|dust, weight light|heavy|kill */
export function hit(m='dust',w='light',o={}){const c={light:'l',heavy:'h',kill:'k'}[w]||'l';const s=play(`hit_${m}_${c}`,{v:(o.v??1)*1.35,p:o.p,ref:8,wet:.7});if(c==='h')duck(.35,.35);if(c==='k'){duck(.85,1.6,.16);play('dissolve',{v:.6,p:o.p,ref:8,at:.10})}return s}
export const parry=(o={})=>{duck(.75,1.1,.07);return play('parry',{v:o.v??1,p:o.p,ref:9,wet:1.5,j:.008})};
export const block=(o={})=>{duck(.25,.25);return play('block',{v:o.v??1,p:o.p,ref:7})};
/** drink, armour plate, dust: names as in the table. assemble(n, seconds) lays n plates out, later ones closer together */
export function assemble(n=6,d=2.4){play('gather',{v:1.1});for(let i=0;i<n;i++)play1('lock',{v:lerp(.6,1.1,i/n),at:d*(1-(1-i/n)**1.6)+.25,r:lerp(.92,1.08,i/n)})}const play1=(k,o)=>{cool[k]=-9;return play(k,o)};
/* ---- air ---- */
const loopS=(b,L)=>{const s=AC.createBufferSource();s.buffer=b;s.loop=true;if(!L||L>b.duration)L=b.duration;const sr=b.sampleRate,o=Math.round(Math.max(0,(b.duration-L)/2)*sr);s.loopStart=o/sr;s.loopEnd=(o+Math.round(L*sr))/sr;return s};
const LV={speed:.35,gust:.4,sand:.3,storm:0,g:0,gT:0,at:0,wall:0};
function windStart(){if(wind_||!sfxB)return;wind_={};for(const k of['windlo']){const s=loopS(A.BUF[k],window.HLEN[k]),f=flt(k==='windlo'?'lowpass':'bandpass',k==='windlo'?160:k==='windhi'?1100:5200,k==='windlo'?.4:.45),g=gn(0,ambB);s.connect(f);f.connect(g);s.start(0,s.loopStart+rnd(2));wind_[k]={s,f,g,k:window.HGN[k]}}}
/** wind(speed 0..1, gust 0..1, sand 0..1, now): sets the weather. Without `now` the gusts are made here; with it (0..1, the picture's own gust) sound and picture move together */
export const wind=(s,g_,sand,live)=>{LV.live=live;if(s!==undefined)LV.speed=cl(s);if(g_!==undefined)LV.gust=cl(g_);if(sand!==undefined)LV.sand=cl(sand)};
/** storm(0..1): the sandstorm */
export const storm=v=>{LV.storm=cl(v)};
/** loopOn(name,volume,position|null): a held sound such as 'fire'; loopOff(name) lets it go */
const HL={};export function loopOn(k,v=1,p=null){const h=HL[k];if(h){h.v=v;h.p=p;return}HL[k]={v,p}}export function loopOff(k,t=.6){const h=HL[k];if(!h)return;delete HL[k];if(h.s){lin(h.g.gain,0,t/3);const s=h.s;setTimeout(()=>{try{s.stop();s.disconnect();h.g.disconnect()}catch(e){}},t*1500+200)}}
/** event(name,position): the world's random events. rockfall quake sandwall star metal */
export function event(n,p){if(n==='rockfall'){play('rockfall',{v:2.2,p,ref:30,wet:1.2,at:.5});play('rockfall',{v:1.2,p,ref:30,at:1.6,r:.8,wet:1.5})}else if(n==='quake'){play('quake',{v:1,wet:.5});duck(.4,3,1.5)}else if(n==='sandwall')LV.wall=16;else if(n==='star')starOut();else if(n==='metal')play('deepmetal',{v:1.4,wet:1.4,pan:rnd(-.6,.6)})}
/* ---- the Hush ---- */
/** hush(k,time) 0 the world as it is; .3 no treble; .6 no echo, music leaving; 1 nothing but a heartbeat */
export function hush(k,t=.35){k=cl(k);if(Math.abs(k-hk)<.004&&k!==0&&k!==1||k===hk)return;hk=k;if(!(A.cutTo>now()))applyHush(t)}
function applyHush(t){if(!ok()||!hushG)return;const k=Math.max(hk,quiet),f=k<=.001?21000:20000*Math.pow(150/20000,sm(k*1.15));for(const h of hush_)lin(h.frequency,Math.min(f,AC.sampleRate*.48),t);lin(revIn.gain,(1-cl(k/.6))**1.5,t);lin(hushG.gain,k<.45?1:k>=.995?0:(1-(k-.45)/.55)**1.7,t)}
/** cut(seconds of silence, seconds to come back): an edit. Everything stops in 12 ms. No heartbeat unless it was on */
export function cut(s=.8,back=.02){if(!ok()||!hushG)return;const g=hushG.gain;g.cancelScheduledValues(now());g.setValueAtTime(g.value,now());g.linearRampToValueAtTime(0,now()+.012);if(s!==Infinity){g.setValueAtTime(0,now()+s);g.linearRampToValueAtTime(1,now()+s+Math.max(.01,back))}A.cutTo=now()+s+back}
/** a star goes out: the sky gets a little thinner, stops, and the world comes back slower than it left */
export function starOut(){if(!ok())return;play('star',{v:1.6,wet:0,j:0,bus:'heart'});starT=now()+1.9}
/** heart(on, beats a minute): the one sound the Hush cannot take */
export const heart=(on=1,bpm=52)=>{if(on&&!heart_.on)heart_.at=now();heart_.on=on;heart_.bpm=bpm};
/* ---- music ---- */
const MV={road:.62,menu:.5,prologue:1,rebirth:1,story:1,boss:.62,fight:.62,ending:1,pro:1,end:1},FD={rebirth:.012,story:.012,boss:.05,fight:.05,ending:.05,end:.05};
/** song(name|null, from second) names: menu road prologue rebirth boss ending. Loops except rebirth and ending. null: silence */
export function song(k,at=0,again){tune.want=k;if(k==='ending'||k==='rebirth')T_.i=0;if(k==='road'||k==='boss'||k==='fight'||k==='prologue'||k==='pro'){stopSong(1.2);song_={want:null,s:[],g:[]};return}if(k&&song_.want===k&&song_.s?.length&&!again)return;stopSong(k==='rebirth'||k==='story'||k==='ending'||k==='end'?.05:k===null?.5:.9);song_={want:k||null,at,s:[],g:[]};motifAt=now()+rnd(12,26);if(!ok()||!k||!PIECE[k])return;const P=PIECE[k];if(!P.every(n=>A.BUF[n])){song_.t0=undefined;prep(k);return}
 const t0=now()+.03;for(const n of P){const L=window.HLEN[n],s=L?loopS(A.BUF[n],L):AC.createBufferSource();if(!s.buffer)s.buffer=A.BUF[n];const g=gn(0,n==='rebirth'?scoreB:musB),v=(n==='bossb'?0:MV[k]??1)*(window.HGN?.[n]??1);g.gain.setValueAtTime(0,t0);g.gain.linearRampToValueAtTime(v,t0+(at?.05:FD[k]??2.5));s.connect(g);s.start(t0,L?s.loopStart+at%L:at);s.onended=()=>{if(!L&&song_.s?.includes(s)){song_={want:null,s:[],g:[]};drop(k)}};song_.s.push(s);song_.g.push(g)}song_.t0=t0-at}
function stopSong(t){if(!song_.s?.length)return;const{s,g,want:w}=song_;for(const x of g)lin(x.gain,0,t/3);setTimeout(()=>{for(const x of s)try{x.onended=null;x.stop();x.disconnect()}catch(e){}for(const x of g)x.disconnect();drop(w)},t*1400+200)}
/* pieces heard once are let go from memory; the file itself stays and can be decoded again */
const drop=w=>{for(const n of PIECE[w]||[])if((n==='rebirth'||n==='ending')&&!(PIECE[song_.want]||[]).includes(n)){delete A.BUF[n];delete dec[n]}};
/** layer(0..1): the second boss intensity, laid over the first in time with it */
export const layer=v=>{if(song_.g?.[1])lin(song_.g[1].gain,cl(v)*.6*(window.HGN?.bossb??1),.7);song_.lay=v};
/** seconds into the running piece, for pictures that must land on it; -1 if none. want() its name */
export const songTime=()=>song_.t0!==undefined&&song_.s?.length?now()-song_.t0:-1,want=()=>song_.want;
/** exact seconds inside the pieces */
export const CUE={rebirth:{apart:.35,worlds:[7.6,11.2,14.8],gather:16.9,silence:22.40,warm:23.48,eight:24.98,armour:[27,28.5,29.8,30.9,31.8,32.5,33],cut:34.60,hit:35.50,picture:38,end:42},ending:{dust:0,voices:4,god:13,weight:20.2,open:25.6,hit:31.8,star:36,far:39.6,end:48},boss:{beat:.75,loop:48,blows:[0,2.25,8.25,12,14.25,21.375,24,26.25,27,32.25,36,37.5,38.25,45]}};
/* ---- things that make their own sound: drawn here, nothing to download ---- */
function tone_(dst,f,t,d,v,type='sine',a=.004){const o=AC.createOscillator(),g=gn(0,dst);o.type=type;o.frequency.value=f;o.connect(g);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.start(t);o.stop(t+d+.05);return o}
let ringN=null;
/** an old bell telephone, two strokes, far away in open air */
export function ring(p){if(!ok()||A.test()||!sfxB)return;if(!p){if(ringN){lin(ringN.gain,0,.01);ringN=null}return}const q=place(p),v=q?.55*7/(7+Math.max(0,q.d-3)):.4,f=flt('lowpass',q?600+5200*Math.exp(-q.d/26):5000,.5,sfxB),g=ringN=gn(v,f),w=gn(.7*v,revIn);for(const s of[0,.62]){for(let i=0;i<12;i++){const t=now()+s+i*.034;for(const[fr,k]of[[1180,.10],[1475,.09],[2960,.035],[4310,.016]]){tone_(g,fr*(i%2?1.012:1),t,.42,k);if(i%4===0)tone_(w,fr,t,.6,k*.7)}}}}
/** a car radio nobody turned off: a slow waltz inside a small speaker, half of it is static */
let rad=null;export function radio(p){if(!ok()||A.test()||!sfxB){return}if(!p){if(rad){lin(rad.g.gain,0,.3);const r=rad;rad=null;setTimeout(()=>{try{r.n.stop();r.g.disconnect()}catch(e){}},1500)}return}
 if(!rad){const g=gn(0,sfxB),b=flt('bandpass',1500,.9,g),n=AC.createBufferSource(),B=AC.createBuffer(1,AC.sampleRate*2,AC.sampleRate),x=B.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=(Math.random()*2-1)*(Math.random()<.002?1:.10);n.buffer=B;n.loop=true;const ng=gn(.35,b);n.connect(ng);n.start();rad={g,b,n,ng,t:now()+.2,i:0}}
 const q=place(p);lin(rad.g.gain,.30*4/(4+Math.max(0,q.d-2)*1.3),.2);const N=[[0,[57,60,64],76],[0,[53,57,60],72],[0,[48,55,60],74],[0,[52,56,59],71],[0,[57,60,64],72],[0,[50,53,57],69],[0,[52,56,59],68],[0,[45,52,57],69]],hz=m=>440*2**((m-69)/12);while(rad.t<now()+.6){const[,c,m]=N[rad.i%8],w=Math.sin(rad.t*.7)*.004+1,d=.56;tone_(rad.b,hz(c[0]-12)*w,rad.t,.7,.20,'triangle');for(const k of[1,2])for(const n of c.slice(1))tone_(rad.b,hz(n)*w,rad.t+d*k,.35,.07,'triangle');if(Math.random()<.86)tone_(rad.b,hz(m)*w,rad.t+(Math.random()<.3?d:0),1.5,.13,'sawtooth',.05);rad.t+=d*3;rad.i++}rad.ng.gain.value=.25+.25*Math.max(0,Math.sin(now()*.6))}
/** the sound each creature stands in, drawn from noise: metal rubbing, wood under load, stone on stone, a clock, a whisper inside your own head */
let mur=null,nbuf=null;const MU={inward:{b:[[1900,5,.5],[2900,7,.4],[950,3,.35]],am:[3.1,5.3],d:.9,v:.16,head:1},want:{b:[[620,14,.9],[934,16,.7],[1870,20,.4],[240,4,.5]],am:[1.1,7.7],d:.7,v:.15},clock:{b:[[3200,9,.8],[1400,8,.5]],am:[2,2],d:1,v:.42,tick:1},grind:{b:[[90,1.2,1],[310,2.5,.8],[720,4,.25]],am:[.23,.71],d:.75,v:.30},creak:{b:[[410,26,1],[655,30,.8],[1210,24,.35],[140,3,.4]],am:[.37,2.9],d:.95,v:.24,w:1},nothing:{b:[[58,2,1],[116,5,.5]],am:[.09,.13],d:.4,v:.34},iron:{b:[[520,28,.9],[1370,34,.7],[2240,36,.45],[74,1.5,.8],[3300,30,.3]],am:[.31,.47],d:.8,v:.26,w:1}};
export function murmur(k,p,v=1){if(!ok()||A.test()||!sfxB)return;if(!k){if(mur){const m=mur;mur=null;lin(m.g.gain,0,.5);setTimeout(()=>{try{m.s.forEach(x=>x.stop());m.g.disconnect()}catch(e){}},2500)}return}
 if(mur&&mur.k!==k){murmur(null)}if(!mur){const o=MU[k];if(!o)return;if(!nbuf){nbuf=AC.createBuffer(1,AC.sampleRate*5,AC.sampleRate);const x=nbuf.getChannelData(0);let y=0;for(let i=0;i<x.length;i++){y=y*.6+(Math.random()*2-1)*.4;x[i]=y*2}}
  const g=gn(0),pn=AC.createStereoPanner?AC.createStereoPanner():gn();g.connect(pn);pn.connect(o.head?uiB:sfxB);const S=[],n=null;const am=gn(1-o.d*.5,g);if(!o.tick)o.am.forEach((f,i)=>{const l=AC.createOscillator(),d=gn(o.d*(i?.2:.32),am.gain);l.type=i&&!o.head?'triangle':'sine';l.frequency.value=f*rnd(.93,1.07);l.connect(d);l.start();S.push(l)});else{const l=AC.createOscillator();l.type='square';l.frequency.value=2;const sh=AC.createWaveShaper(),c=new Float32Array(257);for(let i=0;i<257;i++)c[i]=i>250?1:0;sh.curve=c;const d=gn(1.0,am.gain);am.gain.value=.03;const s2=AC.createOscillator();s2.type='sawtooth';s2.frequency.value=2;s2.connect(sh);sh.connect(d);s2.start();S.push(s2)}
  const F=o.b.map(([f,q,a])=>{const b=AC.createOscillator(),h=gn(a*.20,am),l=flt('lowpass',f*1.6,.6,h);b.type=f<400?'triangle':'sine';b.frequency.value=f*.5;b.connect(l);b.start();S.push(b);return{b,f:f*.5}});mur={k,g,pn,s:S,F,o,t:0}}
 const o=mur.o,q=o.head?null:place(p);let a=o.v*v*1.7;if(q){a*=7/(7+Math.max(0,q.d-3));if(mur.pn.pan)lin(mur.pn.pan,cl(q.pan)*.7,.1)}if((mur.t++)%6===0){lin(mur.g.gain,a,.18);if(o.w)for(const f of mur.F)lin(f.b.frequency,f.f*(1+.10*Math.sin(now()*.9+f.f)+.05*Math.sin(now()*3.7+f.f*2)),.12)}}
/** thunder far behind the weather */
export function thunder(d=1){if(!ok()||A.test())return;play('quake',{v:.75,at:d,lp:420,wet:1.5,r:.7});play('rockfall',{v:.5,at:d+.25,lp:300,wet:1.6,r:.45})}
/* ---- every frame ---- */
/** update(dt): call once a frame, also in menus. Reads A.W.cam for places */
export function update(dt=.016){if(!ok()||!sfxB)return;const t=now();tick++;
 if(wind_){if(t>LV.at){LV.gT=Math.random()<.35+.4*LV.gust?rnd(.4,1)*LV.gust:rnd(.0,.25)*LV.gust;LV.at=t+rnd(1.2,5.5)}if(LV.live!==undefined)LV.g=LV.live*LV.gust;else LV.g+=(LV.gT-LV.g)*(1-Math.exp(-dt*(LV.gT>LV.g?1.1:.5)));LV.wall=Math.max(0,LV.wall-dt);const wl=Math.sin(Math.PI*cl(LV.wall/16))**2*.5,stm=cl(LV.storm+wl);const s=cl(LV.speed*.75+LV.g*.6+stm*.5,0,1.5),W=wind_;
  if(tick%3===0){lin(W.windlo.g.gain,W.windlo.k*(.02+.07*s),.4);lin(W.windlo.f.frequency,110+110*s,.4)}
  }
 for(const k in HL){const h=HL[k];if(!h.s){if(!A.BUF[k])continue;h.s=loopS(A.BUF[k],window.HLEN[k]);h.g=gn(0);h.pn=AC.createStereoPanner?AC.createStereoPanner():gn();h.s.connect(h.g);h.g.connect(h.pn);h.pn.connect(ambB);h.s.start(0,h.s.loopStart)}if(tick%4===0){const q=place(h.p);let v=h.v*(window.HGN[k]||1);if(q){v*=4/(4+Math.max(0,q.d-2)*1.6);if(h.pn.pan)lin(h.pn.pan,cl(q.pan)*.6,.1)}lin(h.g.gain,v,.15)}}
 /* a removal of sound: .35 s down, 1.7 s of nothing much, then four seconds back */
 let q=0;if(starT>0){const a=t-starT;if(a>7)starT=-1;else if(a>=0)q=a<.12?a/.12*.93:a<1.7?.93:.93*(1-sm((a-1.7)/4.6))}if(q!==quiet){quiet=q;if(!(A.cutTo>t))applyHush(.03)}
 const dead=PIECE[song_.want]?.[0]==='rebirth'&&songTime()>4.3,hb=!dead&&(heart_.on||hk>.6);if(hb&&t>=heart_.at){play('heart',{v:1.25*(typeof heart_.on==='number'&&heart_.on?heart_.on:1),bus:'heart',wet:0,j:.015});const lub=60/heart_.bpm;heart_.at=t+lub*rnd(.97,1.03)}
 if(song_.want==='road'&&song_.s?.length&&t>motifAt){motifAt=t+rnd(45,110);play('mo',{wet:0,j:0,pan:rnd(-.4,.4),bus:'mus'})}
 if(tick%30===0&&song_.want&&!song_.s?.length)kick()}
/** the loudest sample now (0..1), for tests */
export const level=()=>{if(!meter)return 0;const b=new Float32Array(meter.fftSize);meter.getFloatTimeDomainData(b);let m=0;for(const v of b)m=Math.max(m,Math.abs(v));A.stat.peak=Math.max(A.stat.peak,m);return m};
export const state=()=>({ctx:AC?.state||'none',ready:A.ready,bufs:Object.keys(A.BUF).length,voices:A.voices.length,want:song_.want,playing:song_.s?.length||0,time:songTime(),hush:hk,quiet,zone,crowd,...A.stat});
if(typeof window!=='undefined')window.__snd={A,play,snd,step,stopStep,roll,land,godStep,swing,hit,parry,block,assemble,wind,storm,loopOn,loopOff,hush,cut,starOut,heart,song,layer,songTime,prep,zone:zoneSet,crowdSet,update,level,state,vol,audio,bind,CUE};

/* ================= the score =================
   Six layers written on one clock: calm, unease, drums, bows, everyone, and the night. Nothing you press makes a note.
   What changes is how much of the orchestra is awake, and it takes a breath to get there and longer to leave. */
export const tune={want:null,mode:'',i:0,to:0,cls:'',fight:0,hold:0,up:0,g:{}};
const T_=tune,SC=['sc_calm','sc_pulse','sc_drum','sc_bow','sc_epic','sc_night'];
function boot(){if(T_.bus)return true;if(!ok()||!musB)return false;if(!SC.every(k=>A.BUF[k])){if(!T_.ld){T_.ld=1;SC.forEach(k=>dec(k))}return false}
 T_.bus=gn(0,musB);T_.lp=flt('lowpass',20000,.5,T_.bus);const t=now()+.08;for(const k of SC){const s=loopS(A.BUF[k],window.HLEN[k]),g=gn(0,T_.lp);s.connect(g);s.start(t,s.loopStart);T_.g[k]=g}return true}
export function tuneSet(m,o={}){Object.assign(T_,o);if(!ok()||!boot())return;if(m!==T_.mode){T_.mode=m;lin(T_.bus.gain,m?1:0,m?1.2:.7)}}
/** how the fight goes, not which button: it only leans on the balance */
export function tuneAct(k){if(!T_.mode)return;if(k==='kill')T_.hold=now()+1.5;else if(k==='hurt')T_.dip=now()+.9;else if(k==='F')T_.lift=now()+2.5}
export function tuneUlt(){T_.lift=now()+5}
export function tuneCall(){}
function tuneStep(){}
export function tuneUp(dt){if(!T_.bus||!ok()||!T_.mode)return;const t=now(),m=T_.mode,to=T_.fight?Math.max(.55,T_.up||0):(T_.near||0)*.28;const r=to>T_.i?(T_.fight?1.1:.45):(t<T_.hold?.05:.16);T_.i+=(to-T_.i)*(1-Math.exp(-dt*r));const i=T_.i;
 if((T_.n=(T_.n||0)+1)%4)return;const s=(a,b)=>{const x=cl((i-a)/(b-a));return x*x*(3-2*x)},lf=t<(T_.lift||0)?1:0,dp=t<(T_.dip||0)?.55:1,nt=m==='night',vd=m==='void';
 const v={sc_calm:nt?0:(vd?.26:.44)*(1-s(.22,.5)),sc_night:nt||vd?.55*(1-.6*s(.3,.7)):0,sc_pulse:.46*s(.08,.30)*(1-.45*s(.6,.9)),sc_drum:.52*s(.36,.60)*dp,sc_bow:.42*s(.30,.55)*(vd?.6:1),sc_epic:Math.max(.52*s(.66,.95),lf*.48*s(.2,.4))};
 for(const k of SC)lin(T_.g[k].gain,v[k],k==='sc_drum'?.25:.6)}
