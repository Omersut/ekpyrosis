/* films the game by stepping its clock. Every shot stands alone */
window.SH2=async(WX=-2,WZ=121,WY=Math.PI)=>{const {hgt}=await import(new URL('level.js',document.baseURI).href);const G=window.__h,W=G.W,c=W.cam,sm=k=>{k=Math.max(0,Math.min(1,k));return k*k*(3-2*k)},L=(a,b,k)=>a+(b-a)*k,P=()=>G.P,PI=Math.PI;let keep=null;
const V=P().p.constructor;const look=(p,q,f)=>{keep=[p,q,f]};let hs=0;let hd=1/96,ha=.55;const hand=()=>{hs+=hd;return[(Math.sin(hs*1.7)*.012+Math.sin(hs*3.1)*.006)*ha,(Math.sin(hs*2.1+1)*.010+Math.sin(hs*4.3)*.004)*ha]};
const ap=()=>{if(!keep)return;const[p,q,f]=keep,h=hand();c.position.set(p[0]+h[0],Math.max(p[1]+h[1],G.wld==='pro'?-99:hgt(p[0],p[2])+.32),p[2]);c.up.set(0,1,0);c.lookAt(q[0]+h[1],q[1]+h[0],q[2]);const s=G.shake||0;if(s>.01){c.position.x+=(Math.random()-.5)*s*.10;c.position.y+=(Math.random()-.5)*s*.10}c.fov=f;c.updateProjectionMatrix();c.updateMatrixWorld(true)};
const st=(n=1)=>{for(let i=0;i<n;i++)G.step(1/60)},rel=()=>{for(const k in G.K)G.K[k]=0},tap=a=>{G.K[a]=0;G.press(a);G.rel(a)};
const base=()=>{rel();G.stk(0,0);G.CI.s=[];G.CI.cb=null;G.CI.act=null;G.fcs&&(G.fcs.on&&(G.mode='menu',st(1)));G.save.cls='stoic';P().r.fhide=0;P().y=0;P().vy=0;P().pl=null;P().hoist=null;G.UI.close();G.cwind=null;G.save.back=0;G.save.last=0;G.save.ach=G.save.ach||[];G.aq=[];G.spawn(-1);G.start();G.PRO.R.value=.165;G.hud(0);G.to(P(),'idle');P().inv=999;G.teach=null;G.W.flash=0;G.W.fade=0;G.fadeTo=null;G.cbl=null;G.save.tut={all:1,lock:1,strike:1,parry:1,roll:1,jump:1,throw:1};G.TUT.stop()};
const land=(x,z,cy)=>{base();P().p.set(x,0,z);G.cy=cy;P().yaw=P().lmy=cy;G.camSnap=0;G.lock=null;st(30)};
const near=(w,d,yaw)=>{base();const f=G.F.find(q=>q.who===w);f.on=true;const y=yaw??PI;P().p.set(f.p.x-Math.sin(y)*d,0,f.p.z-Math.cos(y)*d);P().yaw=G.cy=y;f.awake=1;f.said={near:1,near2:1,touch:1};G.to(f,'idle');f.wait=99;f.yaw=y+PI;f.hp=f.mhp=9999;G.lock=f;G.camSnap=0;st(30);G.sF=f};
const arena=(gold)=>{base();if(gold){G.save.gsw=1;G.setFace()}G.gs=1;G.gate();G.skip();G.to(P(),'idle');st(6);P().inv=999;G.B.wait=99;G.B.hp=G.B.mhp=99999;st(20)};
const till=(f,n=600)=>{for(let i=0;i<n&&!f();i++)st()};const mid=(a,b,k=.5)=>[L(a.x,b.x,k),L(a.y,b.y,k),L(a.z,b.z,k)];const gold=v=>{G.save.gsw=v;G.setFace()};
const arezAtk=(rem)=>{const b=G.B;b.wait=0;b.q=[];till(()=>b.st==='atk'&&b.mv.w-b.t<rem&&b.mv.w-b.t>0,900)};
return{
/* d: seconds of film, v: speed of the world, m: pictures blended into one (motion blur), ex: exposure trim */
imp:{d:2.5,v:1,m:3,i:()=>{base();gold(0);G.skyfall();till(()=>G.CI.i===1)}},
body:{d:2.8,v:1.0,m:3,i:()=>{base();gold(0);G.skyfall();till(()=>G.CI.i===2);st(20)}},
boot:{d:1.5,v:1,m:4,i:()=>{land(-2,121,PI+.25);G.K.u=1;G.walk=1;st(70);G.w0=P().p.clone()},c:k=>{const p=P().p;look([p.x+.55,p.y+.28,p.z+1.35],[p.x-.05,p.y+.42,p.z-.6],38)}},
walk:{d:4.7,v:.8,m:3,i:()=>{land(1.1,152.3,PI);G.stk(0,-.45);st(50)},n0:()=>G.stk(0,-.45),c:k=>{look([2.5-.25*k,Math.max(hgt(2.6,160),0)+.60+.10*k,160.4-1.3*k],[-1.0,Math.max(hgt(2.6,160),0)+3.9,140],38)}},
skull:{d:2.6,v:.9,m:3,i:()=>{land(.6,41.5,PI);for(const f of G.F){f.on=false;f.r.g.visible=false}G.stk(0,-.45);st(20)},c:k=>{const y=hgt(0,40);look([-1.1+.35*k,y+1.35+.30*k,49.5-.8*k],[-1.3,y+4.4,26],44)}},
hero:{d:3.4,v:.85,m:3,i:()=>{base();gold(0);G.skyfall();till(()=>G.CI.i===2);till(()=>G.CI.i===2&&G.CI.t>5.2)},c:k=>{const o=P().r.g.position,e=sm(k);look([o.x+1.0-.2*k,o.y+.30,o.z+4.2-.75*k],[o.x+.35,o.y+1.75,o.z-1.5],44)}},
sword:{d:1.8,v:.7,m:3,i:()=>{base();G.save.gsw=0;G.setFace();const q=G.PK.pl.find(q=>q.k==='top');P().p.set(q.px,0,q.pz);P().y=q.y+.1;st(4);G.gswTake(q);till(()=>G.CI.i===0&&G.CI.t>.60)},c:k=>{const o=P().r.g.position;look([o.x+1.0-k*.2,o.y+.35+k*.2,o.z+2.4],[o.x+.05,o.y+1.95+k*.15,o.z],40)}},
angel:{d:5,v:.8,m:3,i:()=>{base();gold(1);G.save.bout=[];G.goBack(0);st(20);G.AG.t=9;G.AG.st=0;st(3);const a=P().yaw;G.AG.p.copy(P().p);G.AG.p.x+=Math.sin(a)*6;G.AG.p.z+=Math.cos(a)*6;st(100)},c:k=>{const r=G.AG.foe().r,h=r.bone('head'),p=P().p,dx=p.x-h.x,dz=p.z-h.z,l=Math.hypot(dx,dz),e=k*k*(1.6-.6*k),d=L(4.2,1.05,e);look([h.x+dx/l*d+.2*(1-e),h.y-.45+.38*e,h.z+dz/l*d],[h.x,h.y+.02,h.z],L(46,30,e))}},
arez:{d:4.4,v:.56,m:3,i:()=>{base();gold(1);G.gs=0;G.gate();till(()=>G.CI.i===3,3000);st(10)}},
f1:{d:1,v:1,m:5,i:()=>{arena(1);P().p.set(1.5,0,12);G.lock=G.B;G.K.u=1;G.K.run=1;G.run=1;st(16)},c:k=>{const p=P().p;look([p.x+2.3,p.y+.55,p.z+2.6-k*1.2],[p.x-.7,p.y+2.0,p.z-6],52)}},
f2:{d:1,v:.9,m:5,i:()=>{arena(1);G.lock=G.B;P().p.set(G.B.p.x+.8,0,G.B.p.z+5.6);st(10);arezAtk(.42);G.K.r=1;tap('roll')},c:k=>{const b=G.B.p;look([b.x+7.4,.9,b.z+7.6-k],[b.x+.3,2.1,b.z+2.2],46)}},
f3:{d:1,v:.8,m:5,i:()=>{arena(1);G.lock=G.B;P().p.set(G.B.p.x+.4,0,G.B.p.z+4.3);P().yaw=PI;st(10);tap('heavy');st(8)},c:k=>{const p=P().p;look([p.x-2.4+k*.4,p.y+.45,p.z+1.7],[p.x+.4,p.y+1.9,p.z-1.8],50)}},
f4:{d:1.5,v:.62,m:4,i:()=>{arena(1);G.lock=G.B;P().p.set(G.B.p.x,0,G.B.p.z+8);st(10);G.B.cq={p:-.36,by:.5,h:-.5,fl:.55,fr:.55,ff:.2};G.to(G.B,'roar');st(20)},c:k=>{const h=G.B.r.bone('head');look([h.x+1.2,h.y-.9,h.z+4.9-k*.9],[h.x,h.y+.05,h.z],42)}},
strike:{d:1,v:.7,m:5,i:()=>{near('c1',2.5);gold(1);st(4);tap('strike');st(4)},c:k=>{const p=P().p,f=G.sF.p,m=mid(p,f);look([m[0]+2.5-k*.4,m[1]+.7,m[2]+1.7],[m[0],m[1]+1.25,m[2]],44)}},
evil:{d:1,v:.9,m:5,i:()=>{base();gold(1);G.save.bout=[];G.goBack(0);st(20);const f=G.AG.foe();G.AG.p.copy(P().p);G.AG.p.z+=4;G.AG.st=2;G.AG.turn(f);G.skip();st(20);P().inv=999;f.wait=0;till(()=>f.st==='atk'&&f.mv.w-f.t<.34,900);G.sF=f},c:k=>{const f=G.sF,h=f.r.bone('head'),p=P().p,dx=p.x-h.x,dz=p.z-h.z,l=Math.hypot(dx,dz)||1;look([p.x+dx/l*1.5+dz/l*.9,p.y+1.0,p.z+dz/l*1.5-dx/l*.9],[h.x,h.y-.35,h.z],54)}},
heavy:{d:1,v:.7,m:5,i:()=>{arena(1);G.lock=G.B;P().p.set(G.B.p.x-1.0,0,G.B.p.z+4.6);P().yaw=PI;st(10);tap('jump');st(16);tap('heavy');st(6)},c:k=>{const o=P().r.g.position;look([o.x+2.1,.35,o.z+2.9],[o.x-.2,o.y+1.5,o.z-1.3],52)}},
duel:{d:1,v:.6,m:5,i:()=>{base();gold(1);G.lastFight();G.skip();st(10);const b=G.B;P().inv=999;b.hp=b.mhp=9999;P().p.set(b.p.x+.2,0,b.p.z+2.7);P().yaw=PI;G.lock=b;b.wait=99;st(16);tap('strike');st(5)},c:k=>{const p=P().p,b=G.B.p,m=mid(p,b);look([m[0]+2.9-k*.4,.5,m[2]+4.0],[m[0]+.1,1.75,m[2]],46)}},
ereb:{d:4.6,v:.8,m:3,i:()=>{base();gold(1);G.lastFight();till(()=>G.CI.i===1);st(6)}},
last:{d:3,v:.6,m:3,i:()=>{base();gold(1);G.gs=0;G.gate();till(()=>G.CI.i===3,3000);st(40)},c:k=>{const h=P().r.bone('head');look([h.x+.75-.18*k,h.y-.12,h.z-1.75+.55*k],[h.x+.02,h.y+.03,h.z],34)}}
,ap,set:()=>{keep=null;G.walk=0;hs=0},hd:v=>{hd=v}}};
