/* films the game by stepping its clock */
window.FILM=async(o={})=>{const G=window.__h,W=G.W,FPS=30,sm=k=>{k=Math.max(0,Math.min(1,k));return k*k*(3-2*k)},L=(a,b,k)=>a+(b-a)*k,wait=ms=>new Promise(r=>setTimeout(r,ms));
G.film=1;const W_=o.w||1920,H_=o.h||1080;for(const[k,v]of[['innerWidth',W_],['innerHeight',H_],['devicePixelRatio',1]])Object.defineProperty(window,k,{get:()=>v,configurable:true});
const raf=window.requestAnimationFrame;window.requestAnimationFrame=()=>0;await wait(300);/* its own loop stands still from here */
dispatchEvent(new Event('resize'));G.test=1;G.set.lang='tr';G.set.diff=0;G.set.sfx=0;G.set.mus=0;G.set.cls='stoic';G.save.cls='stoic';G.save.story=1;if(o.gfx!==undefined)G.set.gfx=o.gfx;const cv=[...document.querySelectorAll('canvas')].sort((a,b)=>b.width*b.height-a.width*a.height)[0];
const c=W.cam;let keep=null;const look=(p,q,f)=>{keep=[p,q,f]},ap=()=>{if(!keep)return;const[p,q,f]=keep;c.position.set(...p);c.up.set(0,1,0);c.lookAt(...q);if(c.fov!==f){c.fov=f;c.updateProjectionMatrix()}c.updateMatrixWorld(true)};
const st=(n=1)=>{for(let i=0;i<n;i++)G.step(1/60)},P=()=>G.P,rel=()=>{for(const k in G.K)G.K[k]=0};const tap=a=>{G.K[a]=0;G.press(a);G.rel&&G.rel(a)};
const land=(x,z,cy)=>{rel();G.UI.close();G.spawn(-1);G.start();G.foe0?.();P().p.set(x,P().p.y,z);G.cy=cy;P().yaw=cy;G.camSnap=1;P().inv=99;G.lock=null;st(20)};
const F=(y)=>[Math.sin(y),Math.cos(y)];const foe=w=>G.F.find(f=>f.who===w&&f.on)||G.F.find(f=>f.who===w);
const calm=()=>{for(const f of G.F){f.wait=9;f.awake=f.awake&&0}};
const near=(f,d,a=0)=>{const y=Math.PI+a;P().p.set(f.p.x-Math.sin(y)*d,f.p.y,f.p.z-Math.cos(y)*d);G.cy=y;P().yaw=y;G.camSnap=1;P().inv=99;f.awake=1;G.to(f,'idle');f.wait=99;f.yaw=y+Math.PI;G.lock=f;st(24)};
const arena=()=>{rel();G.UI.close();G.spawn(-1);G.start();G.gate();G.skip();st(40);P().inv=99;G.B.wait=99;G.teach=null};
const S=[
{n:'sky',d:3.5,i:()=>{G.skyfall()}},{n:'dive',d:1.75},{n:'body',d:2.75},
{n:'run',d:1.5,i:()=>{G.skip?.();land(0,150,Math.PI);G.K.u=1;G.run=1;G.K.run=1;st(70)},c:k=>{const p=P().p;look([p.x+2.6,p.y+1.0,p.z-5.6+k*3.4],[p.x-.2,p.y+1.25,p.z],34)}},
{n:'hit',d:1.5,i:()=>{land(0,150,Math.PI);const f=foe('c1')||G.F.find(f=>f.on);near(f,2.3);G.sF=f},e:n=>{if(n===4||n===22)tap('strike');if(n===36)tap('heavy')},c:k=>{const p=P().p,f=G.sF.p;look([p.x+3.6-k*.8,p.y+1.1,p.z+1.3],[(p.x+f.x)/2,p.y+1.35,(p.z+f.z)/2],42)}},
{n:'parry',d:.75,i:()=>{const f=G.sF;near(f,2.6);f.wait=0;for(let i=0;i<150&&f.st!=='atk';i++)st();for(let i=0;i<90&&f.st==='atk'&&f.mv.w-f.t>.32;i++)st()},e:n=>{if(n===3)tap('parry')},c:k=>{const p=P().p,f=G.sF.p;look([p.x-2.5,p.y+.8,p.z+1.8],[(p.x+f.x)/2,p.y+1.5,(p.z+f.z)/2],44)}},
{n:'giant',d:2.25,i:()=>{land(0,150,Math.PI);const f=foe('c4'),a=0;G.sF=f;P().p.set(f.p.x+Math.sin(a)*13,f.p.y,f.p.z+Math.cos(a)*13);G.cy=P().yaw=a+Math.PI;G.camSnap=1;f.wait=99;f.yaw=a+.5;f.r.g.visible=true;G.K.u=1;st(40);G.gA=a},c:k=>{const p=P().p,f=G.sF.p,a=G.gA,ux=Math.sin(a),uz=Math.cos(a);look([p.x+ux*(4.6-k)+uz*1.6,p.y+.8+k*.3,p.z+uz*(4.6-k)-ux*1.6],[f.x,f.y+4.2-k*1.3,f.z],54)}},
{n:'arez',d:1.5,i:()=>{arena();const b=G.B;P().p.set(b.p.x,P().p.y,b.p.z+7.5);G.lock=b;st(20);b.wait=0;for(let i=0;i<200&&b.st!=='atk';i++)st();b.wait=99},c:k=>{const p=P().p,b=G.B.p;look([p.x+2.0,p.y+.55,p.z+3.6-k],[b.x*.6+p.x*.4,p.y+2.3,b.z],50)}},
{n:'roll',d:1.5,i:()=>{const b=G.B;b.wait=0;for(let i=0;i<260&&b.st==='atk';i++)st();b.wait=0;for(let i=0;i<260&&b.st!=='atk';i++)st()},e:n=>{if(n===2){G.K.r=1;tap('roll');G.K.r=0}if(n===26)tap('heavy')},c:k=>{const p=P().p,b=G.B.p,q=[(p.x+b.x)/2,(p.z+b.z)/2];look([q[0]+9.5-k*1.5,p.y+2.2,q[1]+4.5],[q[0],p.y+1.9,q[1]],46)}},
{n:'eye',d:3.05,i:()=>{G.K.r=0;G.B2=0;G.B.hp=G.B.mhp*.6;keep=null;G.swap();G.slow=0}},{n:'pov',d:2.2},{n:'take',d:.9,skipTo:3},
{n:'smash',d:2.25,e:n=>{if(n===3||n===30)tap(n===3?'heavy':'strike');G.P.inv=0}},
{n:'mask',d:2.6,i:()=>{G.P.hp=0;G.demoEnd();G.slow=0;while(G.CI.s.length&&G.CI.i<1)st()}},{n:'stomp',d:1.0,cut:2}
];
const evs=[];let enc=null,chunks=[],nf=0,err=null;if(!o.still){enc=new VideoEncoder({output:q=>{const u=new Uint8Array(q.byteLength);q.copyTo(u);chunks.push(u)},error:e=>{err=String(e)}});enc.configure({codec:'avc1.640033',width:W_,height:H_,bitrate:o.br||28e6,framerate:FPS,latencyMode:'quality',avc:{format:'annexb'}})}
const out=[];
for(const s of S){if(s.cut){while(G.CI.s.length&&G.CI.i<s.cut)st()}if(s.skipTo){while(G.CI.s.length&&G.CI.i<s.skipTo)st()}keep=null;s.i&&s.i();if(!s.c)keep=null;const N=Math.round(s.d*FPS);evs.push([s.n,nf,N]);const pick=o.still?(o.still[s.n]||o.still.all||[.5]).map(k=>Math.min(N-1,k*N|0)):null;if(o.only&&!o.only.includes(s.n)&&o.still){for(let n=0;n<N;n++){s.e&&s.e(n);st(2)}continue}
 for(let n=0;n<N;n++){s.e&&s.e(n);st(2);G.teach=null;if(s.c)s.c(n/N);if(!pick||pick.includes(n)){ap();G.draw();if(pick)out.push([s.n+' '+n,cv.toDataURL('image/jpeg',.85),G.mode+' '+G.CI.i]);else{const v=new VideoFrame(cv,{timestamp:nf*1e6/FPS,duration:1e6/FPS});enc.encode(v,{keyFrame:nf%30===0});v.close();if(enc.encodeQueueSize>6)await new Promise(r=>{const c=new MessageChannel();c.port1.onmessage=()=>enc.encodeQueueSize>3?c.port2.postMessage(0):r();c.port2.postMessage(0)});if(n%5===0)await new Promise(r=>{const c=new MessageChannel();c.port1.onmessage=r;c.port2.postMessage(0)})}}nf++;window.FILMN=nf}}
if(o.still)return{evs,out};await enc.flush();window.FILMB=new Blob(chunks,{type:'video/h264'});return{evs,nf,size:window.FILMB.size,err,cv:[cv.width,cv.height]}};
