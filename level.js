/* EKPYROSIS, chapter 1: the road to the kneeling god. Static world, collision, wind and random events. */
import * as T from 'three';
import {liteGround,PM,W,U,WIND,AIR,airU,land,texOf} from './world.js';
const {sin,cos,abs,min,max,hypot,atan2,PI,floor,sqrt,exp}=Math;
const cl=(v,a=0,b=1)=>v<a?a:v>b?b:v,mix=(a,b,t)=>a+(b-a)*t,sm=t=>(t=cl(t),t*t*(3-2*t)),ss=(a,b,x)=>sm((x-a)/(b-a));

/* ---------- layout: x, z, half width, floor height, flat margin before the bank starts ---------- */
const MAIN=[[0,157,5.4,4,0],[0,150,7,4,0],[0,142,6.4,3.9,0],[3.5,134.5,4.6,3.4,0],[11,128,3.3,2.5,0],[15.5,120,3,1.6,0],[14.5,111,3.1,.9,0],[7,105,3.3,.4,0],[-2,101.5,3.5,0,.2],[-9,96,4.3,-.5,.8],[-12,88,5.6,-.8,2.2],[-12,79,6.2,-.9,2.6],[-11,70,6.2,-.9,2.6],[-10,62,5.5,-.5,2.2],[-6,56,4.3,.8,.6],[1,52.5,4.2,2.8,.4],[8.5,50.5,4.3,5.15,.4],[14.5,47.5,4.6,6.85,.4],[16.6,41.5,4.4,7.3,.4],[13,35.4,3.5,5.55,.4],[7.4,32,3.5,3.5,.3],[2.3,28.8,3.2,1.42,.2],[0,24.5,2.55,.25,0],[0,20,2.5,0,0],[0,14,2.5,0,0]];
const SIDE=[[-12,70.5,3,-.9,2],[-18,70,2.2,-.7,.2],[-22.5,68.5,2.1,-.3,0],[-27,66.5,3.6,-.2,.4],[-29.5,66,3.4,-.2,.4]];
const EAST=[[-6.5,84,3,-.9,1],[0,85,2.6,.2,.4],[7,85.5,2.6,1.4,.3],[16,86,3,2,.3],[24,86,7.5,2,.6],[31,86,8,2,.6],[29,77,2.6,2.8,.3],[29.5,70,2.4,5.2,.2],[27.5,64,3.4,7.4,.3],[24.5,57,2.6,8.3,.2],[21.5,50.5,2.6,8.2,.2],[18.8,46,3,7.3,.3]];
const POCK=[[5.2,105,2,.4,0],[4.6,108,1.5,.45,0],[4.2,110.2,1.45,.5,0]];
const spline=(P,n)=>{const o=[];for(let i=0;i<P.length-1;i++){const a=P[max(0,i-1)],b=P[i],c=P[i+1],d=P[min(P.length-1,i+2)];for(let k=0;k<n;k++){const t=k/n;o.push(b.map((_,j)=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t*t*t)))}}o.push(P[P.length-1].slice());return o};
const SP=spline(MAIN,7),SS=spline(SIDE,6),SN=spline(POCK,3),SE=spline(EAST,6);

/* ---------- height: long asymmetric dunes, steep on the lee side (-x), one line of a bent back repeated ---------- */
export const GOD={x:33,y:-7,z:-86};
const GX=-50,GZ=-50,GS=.5,GW=201,GH=453;let HG,DG;
const h2=(i,j)=>{const s=sin(i*127.1+j*311.7)*43758.5453;return s-floor(s)};
const vn=(x,z)=>{const i=floor(x),j=floor(z),f=x-i,g=z-j,u=f*f*(3-2*f),v=g*g*(3-2*g);return mix(mix(h2(i,j),h2(i+1,j),u),mix(h2(i,j+1),h2(i+1,j+1),u),v)};
/* profile across a dune, p in 0..1 along +x: slip face, sharp crest, long windward slope */
const prof=p=>{p-=floor(p);return p<.26?ss(-.03,.27,p):pow(1-(p-.26)/.74)};const pow=t=>t*t*.55+t*.45;
const rc=z=>z>14?mix(3,0,cl((z-100)/60))-4*sm((z-30)/30)*(1-sm((z-80)/30)):0;
export function wild(x,z){const cx=x-rc(z),bend=17*sin(z*.0165+.9)+6*sin(z*.041+2.1),u=(x+bend+9)/67+.35,k=floor(u);
 const r=ss(24,72,cx),l=ss(-22,-66,cx),A=1.6+(21*r+12*l)*(.62+.76*vn(z*.0135+k*7.3,k*3.1)),d=prof(u)*A;
 const v=(x*.55+z*.83+9*sin(x*.03))/23,s=prof(v)*(.7+1.6*vn(x*.03+4,z*.03));
 const rise=ss(-24,-64,z)*5.5*exp(-(((x-30)/70)**2))-ss(-90,-170,z)*4;/* sand heaped against the god */
 const far=max(0,hypot(x*.8,(z-55)*.62)-95)*.075*(1-.92*exp(-(((x-14+.12*(155-z))/40)**2))*(z<60?1:0));
 return 1.6+d+s+rise+far+.14*sin(x*.9+z*.4)*sin(z*.7-x*.2)-3.4*exp(-((x/19)**2)-((z-163)/16)**2)+ (z>120?1.6:0)*ss(120,140,z)}
const near=[0,0,0];function nearest(x,z){let bd=1e9,by=0,bm=0;for(const L of[SP,SS,SN,SE])for(let i=0;i<L.length-1;i++){const a=L[i],b=L[i+1],dx=b[0]-a[0],dz=b[1]-a[1],t=cl(((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz)),d=hypot(x-a[0]-dx*t,z-a[1]-dz*t)-mix(a[2],b[2],t);if(d<bd){bd=d;by=mix(a[3],b[3],t);bm=mix(a[4],b[4],t)}}near[0]=bd;near[1]=by;near[2]=bm}
function field(x,z){const r=hypot(x,z);nearest(x,z);const d=near[0]-near[2],n=vn(x*.11+3,z*.11);
 let B=wild(x,z);const berm=near[1]+(1.9+2.3*n)*sm(d/6);B=mix(max(berm,near[1]+.4),B,ss(5,30,d));/* the road is a trough between dunes */
 const rim=2.6+2.2*vn(atan2(z,x)*2.2+9,1)+(z<0?-1.5*exp(-((atan2(x,-z)/.7)**2)):0);if(r<60)B=mix(rim*sm((r-21)/7)+.0,B,ss(26,52,r));
 const w1=1-sm(d/5.2),w2=1-sm((r-21)/5);return mix(mix(B,0,w2),near[1],w1)+.05*sin(x*1.1+z*.5)*sin(z*.8)*cl((r-22)/4)}
/* working it out takes seconds on a slow machine, so the pack brings it ready (pk2/ground.py makes it from this very function; run it again when the road or the dunes change). Two bytes a point, each the difference from its neighbour */
function brought(){const D=globalThis.HGRD;if(!D||D.n!==GW*GH)return 0;const un=(b,lo,hi)=>{const N=GW*GH,o=new Float32Array(N),q=new Uint16Array(N),k=(hi-lo)/65535;for(let i=0;i<N;i++){const x=i%GW,v=b[i]|b[N+i]<<8,p=x?(i>=GW?q[i-1]+q[i-GW]-q[i-GW-1]:q[i-1]):i?q[i-GW]:0;q[i]=v+p;o[i]=lo+q[i]*k}return o};HG=un(D.h,D.hl,D.hh);DG=un(D.d,D.dl,D.dh);delete globalThis.HGRD;return 1}
export const grids=()=>{HG=DG=null;bake();return{HG,DG,GW,GH}};
function bake(){if(brought())return;HG=new Float32Array(GW*GH);DG=new Float32Array(GW*GH);for(let j=0;j<GH;j++)for(let i=0;i<GW;i++){const x=GX+i*GS,z=GZ+j*GS,r=hypot(x,z);HG[j*GW+i]=r<21.3?0:field(x,z);if(r<21.3)nearest(x,z);DG[j*GW+i]=near[0]}
 for(let k=0;k<3;k++){const q=HG.slice();for(let j=1;j<GH-1;j++)for(let i=1;i<GW-1;i++){const x=GX+i*GS,z=GZ+j*GS;if(x*x+z*z<21.6*21.6)continue;const n=j*GW+i;HG[n]=q[n]*.36+(q[n-1]+q[n+1]+q[n-GW]+q[n+GW])*.11+(q[n-GW-1]+q[n-GW+1]+q[n+GW-1]+q[n+GW+1])*.05}}}
function samp(G,x,z){let u=(x-GX)/GS,v=(z-GZ)/GS;u=cl(u,0,GW-1.001);v=cl(v,0,GH-1.001);const i=u|0,j=v|0,f=u-i,g=v-j,k=j*GW+i;return(G[k]*(1-f)+G[k+1]*f)*(1-g)+(G[k+GW]*(1-f)+G[k+GW+1]*f)*g}
const inG=(x,z)=>x>=GX&&z>=GZ&&x<=GX+(GW-1.01)*GS&&z<=GZ+(GH-1.01)*GS;
export function hgt(x,z){if(x*x+z*z<424)return 0;if(!HG)bake();return inG(x,z)?samp(HG,x,z):field(x,z)}
/* signed distance to the corridor edge, negative inside */
export function edge(x,z){if(!DG)bake();if(!inG(x,z)){nearest(x,z);return near[0]}return samp(DG,x,z)}
export const COL=[];/* x,z,r */
export function clampPos(p,r,zone,free){if(zone==='arena'){const d=hypot(p.x,p.z),m=20.5;if(d>m){p.x*=m/d;p.z*=m/d}return p}
 for(let it=0;it<5;it++){let hit=0;for(let i=0;i<COL.length;i++){const c=COL[i],dx=p.x-c[0],dz=p.z-c[1],R=c[2]+r;if(dx>R||dx<-R||dz>R||dz<-R)continue;const d=sqrt(dx*dx+dz*dz);if(d<R){const k=d>1e-4?(R-d)/d:0;p.x+=d>1e-4?dx*k:R;p.z+=dz*k;hit=1}}
  /* the one who carries everybody may leave the road. Only the bowl of the god and the end of the world hold him */
  if(free&&hypot(p.x,p.z)>31){const X=47.5,z0=27,z1=172;if(p.x>X)p.x=X;if(p.x<-X)p.x=-X;if(p.z>z1)p.z=z1;if(p.z<z0)p.z=z0;if(!hit)break;continue}
  const d=edge(p.x,p.z)+r;if(d>1e-3){const gx=edge(p.x+.3,p.z)-edge(p.x-.3,p.z),gz=edge(p.x,p.z+.3)-edge(p.x,p.z-.3),l=hypot(gx,gz)||1;p.x-=gx/l*d;p.z-=gz/l*d;hit=1}
  if(!LV.gate.open&&p.z<25.2+r&&p.z>22&&abs(p.x)<6){p.z=25.2+r;hit=1}
  if(!hit)break}return p}

/* ---------- where salt shows through the sand (shared by the shader data and the footsteps) ---------- */
const saltAt=(x,z)=>{const r=hypot(x,z);let s=0;if(r<30)s=1-ss(13.5,20.5,r+7*(vn(x*.16+5,z*.16)-.5));const d=hypot((x+12)*.95,(z-78)*.42);s=max(s,1-ss(5.2,8.6,d+5*(vn(x*.2,z*.2+9)-.5)));return s};
const LEDGE=[];
export function surfaceAt(x,z){for(const l of LEDGE)if(abs(x-l[0])<4.6&&abs(z-l[1])<4.6){const dx=x-l[0],dz=z-l[1],u=dx*l[2]-dz*l[3],v=dx*l[3]+dz*l[2];if(abs(u)<l[4]&&abs(v)<l[5])return'rock'}
 if(z<26.5&&z>21.5&&abs(x)<6)return'metal';if(saltAt(x,z)>.55)return'salt';return z>99&&z<131&&edge(x,z)>-1.1&&edge(x,z)<2?'rock':'sand'}

/* rock that stands between one and four metres over the sand: the camera must not go behind it */
let BG;function blk(P,I,kind){if(!BG)BG=new Uint8Array(GW*GH);for(let i=0;i<I.length;i+=3){const a=I[i]*3,b=I[i+1]*3,c=I[i+2]*3,y0=min(P[a+1],P[b+1],P[c+1]),y1=max(P[a+1],P[b+1],P[c+1]),l=max(hypot(P[a]-P[b],P[a+2]-P[b+2]),hypot(P[a]-P[c],P[a+2]-P[c+2])),n=min(12,1+Math.ceil(l/.4));
 for(let u=0;u<=n;u++)for(let v=0;v<=n-u;v++){const s=u/n,t=v/n,x=P[a]+(P[b]-P[a])*s+(P[c]-P[a])*t,y=P[a+1]+(P[b+1]-P[a+1])*s+(P[c+1]-P[a+1])*t,z=P[a+2]+(P[b+2]-P[a+2])*s+(P[c+2]-P[a+2])*t,q=Math.round((x-GX)/GS),r=Math.round((z-GZ)/GS);if(q<0||r<0||q>=GW||r>=GH)continue;const h=y-HG[r*GW+q];if(h>1.0&&h<4.0)BG[r*GW+q]=kind}}}
export const rockAt=(x,z)=>{if(!BG)return 0;const q=Math.round((x-GX)/GS),r=Math.round((z-GZ)/GS);return q>=0&&r>=0&&q<GW&&r<GH?BG[r*GW+q]:0};
export const LV={spawn:{x:0,z:150,yaw:PI},embers:[{x:-13.3,z:71,yaw:PI},{x:18.6,z:43.6,yaw:PI+.75}],gate:{x:0,z:24,open:true,fog:{value:1}},
 enemies:[{x:2.0,z:133.5,yaw:-2.2,k:'c1',wake:13},{x:.5,z:103,yaw:1.2,k:'c5',wake:10},{x:-10.5,z:89,yaw:.2,k:'c2',wake:10},{x:-26.8,z:66.6,yaw:1.35,k:'c4',wake:9},{x:6.5,z:51,yaw:-1.2,k:'c6',wake:14},{x:-17.6,z:76.6,yaw:1.6,k:'c3',wake:3,free:1},{x:27.5,z:64,yaw:0,k:'c5b',wake:10,free:1},{x:30,z:86,yaw:-1.57,k:'c8',wake:9},{x:4.6,z:103.4,yaw:.2,k:'c5',wake:12},{x:5.6,z:55.6,yaw:-.6,k:'c5',wake:13},{x:-1.2,z:50.0,yaw:.3,k:'c5',wake:14},{x:0,z:112,yaw:0,k:'c9',wake:0,free:1}],
 lore:[],
 path:SP.slice(7,-6).filter((_,i)=>i%2===0).map(p=>[+p[0].toFixed(2),+p[1].toFixed(2)])};

/* ---------- placement ---------- */
const o=new T.Object3D(),REG=[132,98,57,22,-1e9],reg=z=>REG.findIndex(q=>z>=q);
let seed=11;const R=(a=0,b=1)=>a+(seed=(seed*16807)%2147483647)/2147483647*(b-a);
const Q={};const put=(k,x,y,z,s=1,ry=0,rx=0,rz=0,sy=1)=>{(Q[k]=Q[k]||[]).push([x,y,z,s,ry,rx,rz,sy])};
const LEN=[0];for(let i=1;i<SP.length;i++)LEN[i]=LEN[i-1]+hypot(SP[i][0]-SP[i-1][0],SP[i][1]-SP[i-1][1]);
function at(s){let i=1;while(i<SP.length-1&&LEN[i]<s)i++;const a=SP[i-1],b=SP[i],t=cl((s-LEN[i-1])/(LEN[i]-LEN[i-1]||1)),dx=b[0]-a[0],dz=b[1]-a[1],l=hypot(dx,dz)||1;return{x:mix(a[0],b[0],t),z:mix(a[1],b[1],t),w:mix(a[2],b[2],t),y:mix(a[3],b[3],t),tx:dx/l,tz:dz/l,nx:-dz/l,nz:dx/l}}
const sAt=z=>{let b=0,d=1e9;SP.forEach((p,i)=>{const e=abs(p[1]-z);if(e<d){d=e;b=i}});return LEN[b]};
const FIRE=[],LAMP=[];
function layout(){
 /* the throat: a slot cut by wind between a few very large fins. Each is pushed out until it clears the road */
 const fin=(k,s,side,hl,hd,sc,sy,dy=0)=>{const q=at(s),ox=q.nx*side,oz=q.nz*side,yaw=atan2(-q.tz,q.tx);let off=q.w+hd*sc*.55,x,z;for(let t=0;t<30;t++){x=q.x+ox*off;z=q.z+oz*off;let m=9;for(const u of[-1,-.6,-.2,.2,.6,1])for(const v of[-1,0,1]){const a=u*hl*sc*.92,b=v*hd*sc*.92,c=cos(yaw),n=sin(yaw);m=min(m,edge(x+a*c+b*n,z-a*n+b*c))}if(m>.25)break;off+=.3}put(k,x,q.y-1.1+dy,z,sc,yaw+(side>0?PI:0),0,0,sy);for(let u=-.86;u<=.87;u+=.215){const R0=hd*sc*(1-.45*abs(u));COL.push([x+cos(yaw)*u*hl*sc,z-sin(yaw)*u*hl*sc,R0])}};
 fin('fin1',sAt(125.5),1,6,2.6,1.0,.80);fin('fin0',sAt(121),-1,8.5,2.5,.92,1.0);fin('fin2',sAt(108.5),-1,12,3.0,.72,1.15);fin('fin0',sAt(112.5),1,8.5,2.5,1.05,1.2);
 /* two outriders, half drowned, far enough to be read as one gesture */
 put('fin2',-62,hgt(-62,96)-4,96,2.6,.5,0,0,.95);put('fin1',74,hgt(74,30)-5,30,2.4,1.1,0,.10,1.15);put('fin0',-78,hgt(-78,-30)-4,-30,3.2,.3,0,-.05,.9);
 fin('fin0',sAt(36.5),1,8.5,2.5,.62,.75,-1.0);
 /* natural steps where the beds outcrop on the climb and the way down */
 const step=(s,u,k,j)=>{const q=at(s),x=q.x+q.nx*u,z=q.z+q.nz*u,a=atan2(-q.tx,-q.tz)+j;put('ledge',x,hgt(x,z)+.045,z,k,a,0,0,1/k);LEDGE.push([x,z,cos(a),sin(a),4.4*k,.95*k])};
 for(const[z0,z1]of[[56.8,46.5],[38.8,28.2]])for(let s=sAt(z0),i=0;s<sAt(z1);i++){step(s,R(-2.6,2.6),R(.42,.86),R(-.20,.20));if(R()<.45)step(s+R(.7,1.5),R(1.4,3.2)*(i%2?1:-1),R(.30,.5),R(-.3,.3));s+=R(1.9,3.7)}
 /* wind-cut stones, few */
 for(const[x,z,s]of[[6.9,152.6,.9],[-9.7,147.4,1.5],[10.6,99.8,1.1],[-19.7,93.4,1.3],[-4.4,66.2,.7],[2.8,57.7,1.2],[-23.5,12.5,1.7],[24.4,-9.6,2.1],[27.3,3.5,1.2],[-27.8,-6.4,2.6]]){put(R()<.5?'vent0':'vent1',x,hgt(x,z)-.16*s,z,s,R(0,6),0,0,.8);if(edge(x,z)<1)COL.push([x,z,1.0*s])}
 /* the gate: a fold of the fallen mantle */
 /* standing stones and dead trees, near enough to walk round */
 for(const[x,z,s,a]of[[-6.8,141.2,1.0,.4],[15,142,1.25,2.2],[-19.4,97.4,1.15,1.1],[22.8,68.4,1.3,.2],[-24.6,58.2,1.0,2.8],[24.2,36.6,.9,1.7]]){put('tree',x,hgt(x,z)-.12,z,s,a);COL.push([x,z,.42*s])}
 /* the mouth. In the old plays this was the door the lost went in by */
 put('mouth',0,hgt(0,26)-.7,21.5,1.5,0);COL.push([4.1,27.2,1.1],[-4.1,27.2,1.1],[4.3,25.0,1.5],[-4.3,25.0,1.5],[4.8,22,2.2],[-4.8,22,2.2],[4.8,18.8,1.6],[-4.8,18.8,1.6]);for(const[k,x,z,a,s,hl,hd]of[['fin0',-15.5,24.5,.25,.85,8.5,2.5],['fin1',16,24,-.25,1.15,6,2.6]]){put(k,x,hgt(x,z)-1.6,z,s,a);for(let u=-.86;u<=.87;u+=.215)COL.push([x+cos(a)*u*hl*s,z-sin(a)*u*hl*s,hd*s*(1-.45*abs(u))])}
 for(const e of LV.embers){const y=hgt(e.x,e.z);put('hearth',e.x,y+.02,e.z,1,R(0,6));FIRE.push([e.x,y+.10,e.z,.62,0,3],[e.x,y+.45,e.z,3.0,1,5]);LAMP.push([e.x,y+.75,e.z,1]);COL.push([e.x,e.z,.95])}}

/* ---------- held warmth: coals under ash, and the glow they give. Breathes, does not flicker ---------- */
const FNS=`float h1(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}float fb(vec2 p){return vn(p)*.55+vn(p*2.1+3.)*.3+vn(p*4.3+7.)*.15;}`;
function fires(S){const q=new T.InstancedBufferGeometry().copy(new T.PlaneGeometry(1,1)),a=new Float32Array(FIRE.length*4),b=new Float32Array(FIRE.length*2);FIRE.forEach((f,i)=>{a.set(f.slice(0,4),i*4);b.set(f.slice(4),i*2)});q.setAttribute('ia',new T.InstancedBufferAttribute(a,4));q.setAttribute('ib',new T.InstancedBufferAttribute(b,2));q.instanceCount=FIRE.length;
 const m=new T.Mesh(q,new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{t:U.time},vertexShader:`attribute vec4 ia;attribute vec2 ib;varying vec2 u;varying vec2 k;varying float f;void main(){u=uv;k=ib;vec4 v;if(ib.x<.5)v=viewMatrix*vec4(ia.xyz+vec3(position.x,0.,position.y)*ia.w*2.,1.);else{v=viewMatrix*vec4(ia.xyz,1.);v.xy+=position.xy*ia.w;v.z+=.5;}f=exp(-max(0.,-v.z)*.012);gl_Position=projectionMatrix*v;}`,
 fragmentShader:FNS+`uniform float t;varying vec2 u,k;varying float f;void main(){float d=length(u-.5)*2.;float br=.78+.22*sin(t*.9+k.y);vec3 c;if(k.x<.5){float n=fb(u*9.+k.y),e=smoothstep(.36,.62,n+.10*sin(t*.7+n*9.));c=mix(vec3(.5,.10,.015),vec3(4.6,1.75,.42),e*e)*e*smoothstep(1.,.45,d)*br;}else c=vec3(.95,.42,.13)*pow(max(1.-d,0.),2.6)*.20*br;gl_FragColor=vec4(c*f,1.);}`}));m.frustumCulled=false;m.renderOrder=3;S.add(m)}
function fogGate(S){const m=new T.Mesh(new T.PlaneGeometry(9,7),new T.ShaderMaterial({side:T.DoubleSide,transparent:true,depthWrite:false,uniforms:{...airU(),t:U.time,k:LV.gate.fog},vertexShader:'varying vec2 u;varying vec3 w;void main(){u=uv;vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}',fragmentShader:FNS+AIR+'uniform float t,k;varying vec2 u;varying vec3 w;void main(){float n=fb(vec2(u.x*5.+.5*fb(u*3.+t*.1),u.y*1.1+t*.55)),m=fb(vec2(u.x*11.,u.y*2.0+t*1.1));float e=smoothstep(0.,.22,u.x)*smoothstep(1.,.78,u.x)*smoothstep(1.,.45,u.y+(n-.5)*.6);vec3 c=mix(vec3(.30,.155,.085),vec3(.78,.48,.28),smoothstep(.25,.8,n*.7+m*.3));c=haze(c,w);gl_FragColor=vec4(c,e*k*(.42+.70*n));}'}));m.position.set(-.4,3.1,24.1);m.renderOrder=2;S.add(m);LV.gate.mesh=m}

/* ---------- terrain ---------- */
const G_={};
function ground(S){const xs=[],zs=[];const warp=(a,b,st,lo,hi,out)=>{let v=a,k=st;const l=[];while(v>lo){k*=1.19;v-=k;l.unshift(max(v,lo))}out.push(...l);for(v=a;v<=b;v+=st)out.push(v);k=st;v=out[out.length-1];while(v<hi){k*=1.19;v+=k;out.push(min(v,hi))}};warp(-30,28,1.0,-330,330,xs);warp(-27,160,1.05,-330,350,zs);
 const m=new T.MeshStandardMaterial({color:0xffffff,roughness:1,metalness:0});m.fog=true;m.onBeforeCompile=s=>{Object.assign(s.uniforms,airU(),{uNT:{value:texOf('noise')},uSd:{value:texOf('sand')},uSl:{value:texOf('salt')},uUt:{value:texOf('util')},uDec:U.dec,uOff:U.woff,uGust:U.gust,uQuake:U.quake,uT:U.time});
 s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec4 dat;varying vec4 vD;varying vec3 vWp,vWN;').replace('#include <fog_vertex>','vD=dat;vWp=(modelMatrix*vec4(transformed,1.)).xyz;vWN=normal;');
 s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
 varying vec4 vD;varying vec3 vWp,vWN;uniform sampler2D uNT,uSd,uSl,uUt;uniform vec4 uDec[6];uniform vec3 uOff;uniform float uGust,uQuake,uT;${AIR}`)
 .replace('#include <color_fragment>',`vec2 p=vWp.xz;float ds=length(vWp-cameraPosition),far=smoothstep(16.,75.,ds);float n1=texture2D(uNT,p*.0113).b,n2=texture2D(uNT,p*.047+.37).b,n3=texture2D(uNT,p*.21).b;
 /* wind ripples: two unrelated patches of the same sheet, chosen by a soft mask, so nothing repeats; a second train nine times larger carries the distance */
 float msk=smoothstep(.485,.515,n1+(n3-.5)*.10+(n2-.5)*.2);const vec2 UA=vec2(.785,-.619),VA=vec2(.619,.785);vec2 pw=vec2(dot(p,UA),dot(p,VA));vec2 p2=mat2(.978,.208,-.208,.978)*pw;vec3 a1=texture2D(uSd,pw*.31).xyz,a2=texture2D(uSd,p2*.27+.43).xyz;vec3 rp=mix(a1,a2,msk);vec3 mg=texture2D(uSd,(pw+vec2(6.*n1,0.))*.043).xyz;
 float lee=smoothstep(.02,.30,dot(normalize(vWN.xz+1e-5),vec2(-.97,.24))*(1.-vWN.y)*4.);float wear=vD.z;float calm=clamp(1.-lee*.85-wear*.62,0.,1.)*(.22+.88*smoothstep(.34,.64,n2+(n1-.5)*.5));
 vec3 sd=mix(vec3(.130,.088,.060),vec3(.300,.212,.142),clamp(.5+(rp.b-.5)*.62*calm*(1.-far*.6)+(mg.b-.5)*.35+(n1-.5)*.7,0.,1.));sd*=mix(vec3(1.),vec3(1.16,1.12,1.06),smoothstep(.5,.75,n2)*.8);sd=mix(sd,sd*vec3(.74,.70,.70),wear*.5);
 /* salt crust, red dust lying in it */
 vec3 st1=texture2D(uSl,p*.185).xyz,st2=texture2D(uSl,p2*.052+.2).xyz;float sl=vD.x;float cover=smoothstep(.30,.62,sl+((st1.b-.5)*.55+(n3-.5)*.5+(n2-.5)*.45)*smoothstep(.0,.22,sl));vec3 sc=mix(vec3(.205,.155,.110),vec3(.66,.52,.40),clamp(st1.b*.85+(st2.b-.5)*.35+(n2-.5)*.5,0.,1.));sc=mix(sc,sd*1.05,smoothstep(.42,.78,n2+(.5-st1.b)*.35)*.62);
 vec3 al=mix(sd,sc,cover);float rg=mix(.97,mix(.86,.58,st1.b),cover);
 /* blows leave torn ground, not light */
 float dh=0.,ej=0.;for(int i=0;i<6;i++){vec4 D=uDec[i];if(D.w>40.)continue;float r=length(p-D.xy)/D.z;if(r<1.6){float ck=texture2D(uUt,(p-D.xy)*.16+D.xy).b;float a=1.-smoothstep(.65,1.1,r+.3*(n3-.5));dh=max(dh,max((1.-smoothstep(.02,.09,ck))*a,.6*(1.-smoothstep(.1,.7,r))));ej=max(ej,smoothstep(.5,.9,r+.3*(n3-.5))*smoothstep(1.55,.95,r)*(.5+n3));}}al=mix(al,sd*.42,dh*.9);al=mix(al,sd*1.25,ej*.5);
 /* sand streams: thin snakes of saltating grains that hug the ground and follow the shared wind */
 vec2 wd=-UA;vec2 q=vec2(dot(p-uOff.xz,wd),dot(p,vec2(-wd.y,wd.x)));float bn=texture2D(uNT,q*vec2(.010,.016)).b;q.y+=(bn-.5)*9.;float s1=texture2D(uNT,q*vec2(.016,.15)).b,s2=texture2D(uNT,(q+vec2(3.,8.))*vec2(.045,.42)).b;float str=smoothstep(.50,.80,s1*.62+s2*.38+uGust*.13-.02)*(.16+.84*uGust)*smoothstep(1.5,7.,ds)*(1.-.6*cover);str*=(1.-.7*lee)*smoothstep(.80,.97,vWN.y);
 float sun_=pow(max(dot(normalize(vWp-cameraPosition),uSun),0.),3.);
 diffuseColor.rgb=mix(al,vec3(.46,.34,.23),str*.42);float gA=vD.y;`)
 .replace('#include <roughnessmap_fragment>','float roughnessFactor=rg;').replace('#include <metalnessmap_fragment>','float metalnessFactor=0.;')
 .replace('#include <normal_fragment_maps>',`{vec2 r1=a1.xy*2.-1.,r2=a2.xy*2.-1.;r2=mat2(.978,-.208,.208,.978)*r2;vec2 g=mix(r1,r2,msk);g=(UA*g.x+VA*g.y)*calm*1.0*(1.-smoothstep(14.,55.,ds));vec2 mb=mg.xy*2.-1.;vec2 b=(UA*mb.x+VA*mb.y)*.62*(1.-lee*.7)*(1.-wear*.4)*smoothstep(.70,.94,vWN.y)*(1.-smoothstep(60.,190.,ds));vec2 nz_=(texture2D(uNT,p*.33).xy*2.-1.)*(.05+.34*wear)*(1.-smoothstep(10.,40.,ds));vec2 s=g+b+nz_;s*=1.-.65*str;if(uQuake>.01)s+=(texture2D(uNT,p*1.7+fract(uT*vec2(13.1,17.7))).xy*2.-1.)*uQuake*.8;
  vec2 t=(st1.xy*2.-1.)*1.25*(1.-smoothstep(25.,90.,ds))+(st2.xy*2.-1.)*.35;s=mix(s,t,cover);float dd=dh*(1.-smoothstep(10.,30.,ds));s+=vec2(dFdx(dd),dFdy(dd))*0.;vec3 wn=normalize(vWN+vec3(s.x,0.,s.y)*vWN.y);normal=normalize((viewMatrix*vec4(wn,0.)).xyz);}`)
 .replace('#include <lights_fragment_end>','#include <lights_fragment_end>\n{float sv=vD.w*smoothstep(-.01,.10,dot(normalize(vWN),uSun));reflectedLight.directDiffuse*=sv;reflectedLight.directSpecular*=sv;}reflectedLight.indirectDiffuse*=gA;reflectedLight.indirectSpecular*=gA;reflectedLight.indirectDiffuse+=str*sun_*vec3(.48,.37,.25)*.55*(1.-uNight);')
 .replace('#include <fog_fragment>','gl_FragColor.rgb=haze(gl_FragColor.rgb,vWp);')};liteGround(m);
 const nx=xs.length,cuts=[0];zs.forEach((z,i)=>{for(const c of[22,96])if(z>=c&&zs[i-1]<c)cuts.push(i)});cuts.push(zs.length-1);
 /* one height sample per vertex, then sun visibility by marching the same field toward the sun: the far dunes get true long shadows without a second shadow map */
 const nz=zs.length,HH=new Float32Array(nx*nz);for(let j=0;j<nz;j++)for(let i=0;i<nx;i++)HH[j*nx+i]=hgt(xs[i],zs[j]);
 const fi=(A,v)=>{let a=0,b=A.length-1;while(b-a>1){const c=(a+b)>>1;A[c]<=v?a=c:b=c}return a},Hs=(x,z)=>{if(x<=xs[0]||x>=xs[nx-1]||z<=zs[0]||z>=zs[nz-1])return-9;const i=fi(xs,x),j=fi(zs,z),f=(x-xs[i])/(xs[i+1]-xs[i]),g=(z-zs[j])/(zs[j+1]-zs[j]),k=j*nx+i;return(HH[k]*(1-f)+HH[k+1]*f)*(1-g)+(HH[k+nx]*(1-f)+HH[k+nx+1]*f)*g};
 const sn=U.sun.value,sh=hypot(sn.x,sn.z),sx=sn.x/sh,sz=sn.z/sh,tn=sn.y/sh;
 for(let c=0;c<cuts.length-1;c++){const a=cuts[c],b=cuts[c+1],n=(b-a+1)*nx,P=new Float32Array(n*3),N=new Float32Array(n*3),D=new Uint8Array(n*4),I=[];let v=0;for(let j=a;j<=b;j++)for(let i=0;i<nx;i++,v++){const x=xs[i],z=zs[j],y=HH[j*nx+i];P.set([x,y,z],v*3);const e=max(.45,(xs[min(i+1,nx-1)]-xs[max(i-1,0)])*.35),dx=Hs(x+e,z)-Hs(x-e,z),dz=Hs(x,z+e)-Hs(x,z-e),l=hypot(dx,2*e,dz);N.set([-dx/l,2*e/l,-dz/l],v*3);
   let vis=1,w=1.2;for(let k=0;k<22&&vis>0;k++){const d=(Hs(x+sx*w,z+sz*w)-(y+.12+tn*w))/(.35+w*.030);vis=min(vis,cl(1-d));w*=1.24}
   let ao=1;for(const[r,q]of[[1.6,.30],[5,.30]]){let s=0;for(let k=0;k<6;k++)s+=max(0,Hs(x+cos(k*1.047)*r,z+sin(k*1.047)*r)-y);ao-=q*cl(s/6/r*2.2)}
   const E=edge(x,z),wear=z>13?cl(-E/2.2)*(.65+.35*vn(x*.5,z*.5)):0;D.set([saltAt(x,z)*255,ao*255,wear*255,(.06+.94*vis)*255],v*4);if(i<nx-1&&j<b){const k=(j-a)*nx+i;I.push(k,k+nx,k+1,k+1,k+nx,k+nx+1)}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('normal',new T.BufferAttribute(N,3));g.setAttribute('dat',new T.BufferAttribute(D,4,true));g.setIndex(I);g.computeBoundingSphere();const q=new T.Mesh(g,m);q.name='ground';q.receiveShadow=true;S.add(q)}G_.xs=xs;G_.H=Hs}

/* ---------- build ---------- */
function decode(){const D=window.HLVL;if(!D||!D.mesh)return;const b=(x=>typeof x==='string'?Uint8Array.from(atob(x),c=>c.charCodeAt(0)).buffer:x.buffer)(D.mesh);for(const[n,o_,nv,ni,lo,hi,big]of D.meta){const g=new T.BufferGeometry();let p=o_;const q=new Uint16Array(b.slice(p,p+=nv*6)),P=new Float32Array(nv*3);for(let i=0;i<nv*3;i++)P[i]=lo[i%3]+q[i]/65535*(hi[i%3]-lo[i%3]);const N=new Int8Array(b.slice(p,p+=nv*3)),C=new Uint8Array(b.slice(p,p+=nv*3)),D4=new Uint8Array(nv*4);for(let i=0;i<nv;i++){D4[i*4]=C[i*3];D4[i*4+1]=C[i*3+1];D4[i*4+2]=C[i*3+2]}
  g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('normal',new T.BufferAttribute(N,3,true));g.setAttribute('dat',new T.BufferAttribute(D4,4,true));g.setIndex(new T.BufferAttribute(big?new Uint32Array(b.slice(p,p+=ni*4)):new Uint16Array(b.slice(p,p+=ni*2)),1));PM['l'+n]=g}D.mesh=0;delete window.HLVL}
const BASE={};let LI=[];
export function buildLevel(S){const t0=performance.now();decode();if(!HG)bake();layout();ground(S);
 const MT={rock:land('rock',{cut:1}),bronze:land('bronze',{cut:1}),ash:land('ash',{cut:1}),step:land('rock'),mouth:land('ash',{cut:1,c:['.050,.044,.040','.30,.265,.235'],r:[.95,.8],d:.55}),tree:land('ash',{cut:1,c:['.030,.026,.024','.20,.175,.155'],r:[.95,.85],d:.35}),car:land('ash',{c:['.028,.022,.020','.20,.30,.29'],r:[.55,.42],m:.25,d:.7}),rocket:land('ash',{c:['.17,.028,.018','.46,.43,.38'],r:[.8,.5],m:.35,d:.75}),penguin:land('ash',{c:['.016,.017,.020','.60,.57,.52'],r:[.7,.8],d:.55}),phone:land('ash',{c:['.045,.026,.016','.36,.020,.016'],r:[.6,.28],d:.2}),door:land('ash',{c:['.07,.045,.03','.13,.27,.30'],r:[.9,.65],d:.4})},M={mouth:'mouth',tree:'tree',car:'car',rocket:'rocket',penguin:'penguin',phone:'phone',door:'door',lamp:'bronze',robot:'bronze',hand:'bronze',mantle:'bronze',pil0:'ash',pil1:'ash',hearth:'ash',ledge:'step'},B={},nm=new T.Matrix3(),v3=new T.Vector3();
 for(const k in Q)for(const a of Q[k]){const e=(M[k]||'rock')+'|'+reg(a[2]);(B[e]=B[e]||[]).push([PM['l'+k],a,k])}LV.tris=0;
 const merge=(L,mat,name,foot=1.5)=>{let nv=0,ni=0;for(const e of L){nv+=e[0].attributes.position.count;ni+=e[0].index.count}const P=new Float32Array(nv*3),N=new Int8Array(nv*3),D=new Uint8Array(nv*4),I=nv>65535?new Uint32Array(ni):new Uint16Array(ni);let v=0,q=0;
  for(const[g,a]of L){const A=g.attributes,X=g.index.array;o.position.set(a[0],a[1],a[2]);o.rotation.set(a[5],a[4],a[6],'YXZ');o.scale.set(a[3],a[3]*a[7],a[3]);o.updateMatrix();nm.getNormalMatrix(o.matrix);const f=max(.10,foot*min(1,a[3]));for(let j=0;j<X.length;j++)I[q++]=v+X[j];
   for(let j=0,n=A.position.count;j<n;j++,v++){v3.fromBufferAttribute(A.position,j).applyMatrix4(o.matrix).toArray(P,v*3);const h=v3.y-hgt(v3.x,v3.z);v3.fromBufferAttribute(A.normal,j).applyMatrix3(nm).normalize();N[v*3]=v3.x*127;N[v*3+1]=v3.y*127;N[v*3+2]=v3.z*127;for(let e=0;e<3;e++)D[v*4+e]=A.dat.array[j*4+e];D[v*4+3]=cl(1-h/f)*255}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('normal',new T.BufferAttribute(N,3,true));g.setAttribute('dat',new T.BufferAttribute(D,4,true));g.setIndex(new T.BufferAttribute(I,1));g.computeBoundingSphere();if(/^(rock|mouth)/.test(name))blk(P,I,/^mouth/.test(name)?2:1);const m=new T.Mesh(g,mat);m.castShadow=m.receiveShadow=true;m.name=name;if(/^mouth/.test(name))(LV.mo=LV.mo||[]).push(m);S.add(m);LV.tris+=ni/3;return m};
 for(const e in B){const k=e.split('|')[0];merge(B[e],MT[k],e,k==='ash'?.34:k==='bronze'?(L_=>L_)(B[e].some(q=>q[2]==='hand'||q[2]==='mantle')?1.6:.30):k==='step'?.14:2.2)}
 /* he does not cast into the arena: the sun reaches it under his bowed head */
 W.colossus=new T.Object3D();ruins(S);swords(S);columns(S);
 fires(S);living(S);audience(S);
 LI=LV.embers.map((e,i)=>{const l=new T.PointLight(0xffa050,0,11,1.7),a=LAMP[i];l.position.set(a[0],a[1],a[2]);S.add(l);return l}).slice(0,W.mobile?1:2);W.hl=W.hl||{intensity:0};
 LV.ms=performance.now()-t0;S.traverse(q=>{if(q.isMesh&&q.name==='ground')LV.tris+=q.geometry.index.count/3})}

/* a white bear in a red desert. It lies there as if this were the most natural thing, breathes, and follows you with its head */
const HD=[];LV.herd=HD;function herd(S){const mat=land('ash',{c:['.012,.010,.010','.74,.69,.60'],r:[.5,.92],d:.35});{const x=13.5,z=83.5,a=-1.75,s=1.55,g=new T.Group(),b=new T.Mesh(PM.lbear,mat),n=new T.Group(),h=new T.Mesh(PM.lbearhd,mat);b.castShadow=h.castShadow=b.receiveShadow=true;n.position.set(0,.98,.92);n.add(h);g.add(b,n);const d=hgt(x+sin(a),z+cos(a))-hgt(x-sin(a),z-cos(a));g.position.set(x,hgt(x,z)-.08,z);g.rotation.set(-Math.atan(d/2)*.9,a,0,'YXZ');g.scale.setScalar(s);S.add(g);COL.push([x,z,1.3],[x+sin(a)*1.6,z+cos(a)*1.6,1.0],[x-sin(a)*1.3,z-cos(a)*1.3,1.1]);HD.push({g,b,n,a,t:0,y:0,x:.1});LV.bear=[x,z]}}
function herdUp(dt,p){for(const h of HD){h.t+=dt;const d=hypot(p.x-h.g.position.x,p.z-h.g.position.z);const br=sin(h.t*1.05);h.b.scale.set(1+.012*br,1+.022*br,1);let ty=.35*sin(h.t*.16),tx=.16+.14*sin(h.t*.11);if(d<30){ty=atan2(p.x-h.g.position.x,p.z-h.g.position.z)-h.a;ty=cl(atan2(sin(ty),cos(ty)),-1.05,1.05);tx=d<8?-.05:.06}h.y+=(ty-h.y)*min(1,dt*1.1);h.x+=(tx-h.x)*min(1,dt*1.0);h.n.rotation.set(h.x+.02*br,h.y,h.y*.12,'YXZ')}}
LV.herdUp=(dt,p)=>{audUp(dt,p);lightUp(dt)};
/* ---------- the horizon: what a people leave standing. They are never named and never reached ---------- */
const RU=[ /* form, x, z, dy, yaw, scale, lights in the form's own space */
 ['fer',-118,-196,14,.35,1.5,(r)=>{const o=[];for(let i=0;i<20;i+=1){const a=i/20*6.283;if(r()<.62)o.push([cos(a)*38,sin(a)*38,3.4])}return o}],
 ['tow',84,-262,-2,.1,1.45,(r)=>{const o=[];for(let i=0;i<16;i++){const k=[[-34,10,84],[2,-8,118],[40,14,64]][i%3];o.push([k[0]+(r()-.5)*18,8+r()*(k[2]-20),k[1]+9.6])}return o}],
 ['road',150,-88,-6,-.75,1.05,(r)=>[-96,-69,-42,-15,60,87].map(x=>[x,24.5,10])],
 ['bridge',-218,-24,-6,1.05,1.25,(r)=>[-62,62].flatMap(x=>[[x,76,0],[x,45,7]]).concat([[-95,17,0],[-30,17,0],[95,17,0]])],
 ['stad',196,92,-6,-1.2,1.05,(r)=>{const o=[];for(let i=0;i<4;i++){if(i===2)continue;const g=.62+i*1.571;o.push([cos(g)*64,49,sin(g)*56],[cos(g)*64+2,47,sin(g)*56])}return o}],
 ['dish',-150,118,8,2.3,1.35,(r)=>[[-6,30,14],[4,8,8]]],
 ['coast',-86,226,-4,2.7,1.25,(r)=>[[-14,43,1],[-33,24,1],[44,30,0],[60,16,0],[20,12,0]]],
 ['plane',112,206,-2,2.4,1.15,(r)=>[[-12,2.4,4.4],[-8,2.4,4.4],[-2,2.4,4.4],[8,2.6,4.2],[42,18,0]]]];
function ruins(S){const F=W.FM;if(!F)return;let sd=5;const r=()=>(sd=(sd*16807)%2147483647)/2147483647;const MA={c:land('ash',{c:['.045,.042,.040','.23,.215,.20'],r:[.95,.85],d:.35,far:.86}),i:land('ash',{c:['.035,.020,.014','.17,.095,.06'],r:[.9,.8],d:.25,far:.86})};LV.lights=[];
 const tex=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'#fff');g.addColorStop(.16,'#ffe2b8');g.addColorStop(.45,'#ff9a4430');g.addColorStop(1,'#0000');x.fillStyle=g;x.fillRect(0,0,64,64);return new T.CanvasTexture(c)})();
 for(const[n,x,z,dy,a,s,L]of RU){if(!F[n])continue;const m=new T.Mesh(F[n],n==='fer'||n==='coast'?MA.i:MA.c),y=hgt(x,z)+dy;m.position.set(x,y,z);m.rotation.y=a;m.scale.setScalar(s);m.castShadow=m.receiveShadow=false;m.name='ruin';if(n==='bridge'||n==='road'||n==='stad'||n==='dish'){m.visible=false;m.layers.disableAll()}if(n==='fer')m.position.x=-230;if(n==='tow')m.position.x=150;m.updateMatrixWorld(true);S.add(m);const pts=L(r),g=new T.BufferGeometry(),A=new Float32Array(pts.length*3);pts.forEach((p,i)=>new T.Vector3(...p).applyMatrix4(m.matrixWorld).toArray(A,i*3));g.setAttribute('position',new T.BufferAttribute(A,3));const q=new T.Points(g,new T.PointsMaterial({map:tex,size:13,sizeAttenuation:true,transparent:true,depthWrite:false,blending:T.AdditiveBlending,fog:false,color:0xffffff}));q.frustumCulled=false;q.renderOrder=4;S.add(q);LV.lights.push({q,on:1,k:1,n,x,z,ph:r()*9})}}
/* three swords no one could have lifted. That is where the road goes */
function swords(S){const mt=land('ash',{c:['.040,.038,.040','.20,.19,.185'],r:[.9,.7],d:.3,far:.80}),tx=g=>{g.setAttribute('dat',new T.BufferAttribute(new Uint8Array(g.attributes.position.count*4).fill(150),4,true));return g};for(const[x,z,h,rz,ry]of[[-3,-44,50,.10,0],[9,-52,36,-.24,.5],[-17,-50,25,.38,-.4]]){const q=new T.Group(),k=h/50,A=(g,y)=>{const m=new T.Mesh(tx(g),mt);m.position.y=y*k;m.frustumCulled=false;q.add(m)};const b=new T.CylinderGeometry(2.3*k,1.2*k,36*k,4,14);b.scale(1,1,.3);const p=b.attributes.position;for(let i=0;i<p.count;i++){const n=sin(p.getY(i)*1.7/k+i)*.09+sin(p.getY(i)*.5/k)*.07;p.setX(i,p.getX(i)*(1-abs(n)))}b.computeVertexNormals();A(b,12);A(new T.BoxGeometry(9*k,1.5*k,1.9*k),30.5);A(new T.CylinderGeometry(.8*k,.95*k,11*k,8),36.5);A(new T.IcosahedronGeometry(1.7*k,1),42.6);q.position.set(x,-3,z);if(x===-3)LV.bigSword=q;q.rotation.set(0,ry,rz);S.add(q)}}
function columns(S){const g=new T.PlaneGeometry(1.9,15,1,1).translate(0,7.5,0),m=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,fog:false,uniforms:{t:U.time},vertexShader:'varying vec2 u;varying float f;void main(){u=uv;vec3 c=(modelMatrix*vec4(0.,0.,0.,1.)).xyz,d=cameraPosition-c;vec3 s=normalize(vec3(d.z,0.,-d.x));vec3 w=c+s*position.x+vec3(0.,position.y,0.);f=exp(-length(d)*.012)*smoothstep(3.,12.,length(d));gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}',fragmentShader:'varying vec2 u;varying float f;uniform float t;void main(){float x=abs(u.x-.5)*2.;float a=pow(max(1.-x,0.),2.2)*pow(max(1.-u.y,0.),1.3)*(.85+.15*sin(t*1.1+u.y*7.));gl_FragColor=vec4(vec3(1.15,.50,.15)*a*f*.42,1.);}'});for(const e of LV.embers){const q=new T.Mesh(g,m);q.position.set(e.x,hgt(e.x,e.z)+.3,e.z);q.frustumCulled=false;q.renderOrder=3;S.add(q)}}
/* somebody lives there. The game never says who puts them out */
function lightUp(dt){if(!LV.lights)return;for(const l of LV.lights){l.k+=((l.on?1:0)-l.k)*(1-Math.exp(-dt*(l.on?3:.55)));const f=l.k*(.88+.12*sin((performance.now()*.001+l.ph)*1.3))*(l.on?1:(Math.random()<.12?.3:1));l.q.material.color.setRGB(3.0*f,2.0*f,1.1*f);l.q.visible=l.k>.02}}
LV.setLights=n=>{LV.lights?.forEach((l,i)=>{l.on=!n.includes(i)?1:0;l.k=l.on})};LV.putOut=i=>{const l=LV.lights?.[i];if(l)l.on=0;return l};
/* ---------- the audience: masks on stakes. They turn to you, but only while you are not looking ---------- */
const AUD=[];LV.aud=AUD;function audience(S){const F=W.FM;if(!F)return;const mt=()=>new T.MeshStandardMaterial({color:0x2a211b,roughness:.95}),st=new T.CylinderGeometry(.022,.035,1,7).translate(0,.5,0),sm_=mt();const at_=[[-5.6,136.2,1.55],[17.6,124.6,1.7],...Array.from({length:10},(_,i)=>{const a=-1.35+i*.30;return[29+cos(a)*10.5,86+sin(a)*10.5,1.9+.35*(i%3)]}),[-16.9,90.2,1.9],[-3.7,71,2],[12.6,55,1.9],[5.6,34.8,2]];
 LV.S_=S;LV.sg_=st;LV.sm_=sm_;at_.forEach(([x,z,h],i)=>{const g=new T.Group(),s=new T.Mesh(st,sm_);s.scale.y=h;s.castShadow=true;const f=new T.Mesh(F[['mst','mpl','mab'][i%3]],W.maskMat);f.castShadow=true;f.position.set(0,h+.04,.05);f.scale.setScalar(1.35);g.add(s,f);g.position.set(x,hgt(x,z)-.12,z);g.rotation.set(.06*sin(i*3),i*2.1,.07*sin(i*5),'YXZ');S.add(g);AUD.push({g,f,x,z,y:i*2.1,i})})}
/* and every time you fall, one more is planted there, and it wears your face */
let SK=[];LV.graves=(L)=>{const F=W.FM,k=(L||[]).map(q=>q.x+','+q.z).join();if(!F||!LV.S_||LV.gk===k)return;LV.gk=k;for(const a of SK){LV.S_.remove(a.g);AUD.splice(AUD.indexOf(a),1)}SK=(L||[]).map((q,i)=>{const h=1.62,g=new T.Group(),s=new T.Mesh(LV.sg_,LV.sm_);s.scale.y=h;s.castShadow=true;const f=new T.Mesh(F[q.c]||F.mst,W.maskMat);f.castShadow=true;f.position.set(0,h+.04,.05);f.scale.setScalar(1.35);g.add(s,f);g.position.set(q.x,hgt(q.x,q.z)-.12,q.z);g.rotation.set(.05,i*2.1,.04,'YXZ');LV.S_.add(g);const a={g,f,x:q.x,z:q.z,y:i*2.1,i:-1};AUD.push(a);return a})};
/* you sit by the fire with your back to them. When you get up, one of them is closer */
LV.creep=(x,z,cx,cz)=>{let b=null,bd=0;for(const a of AUD){const e=hypot(a.x-x,a.z-z);if(a.i<0||a.i>=(LV.audN??16)||a.mv||e<16)continue;if(!b||e<bd){b=a;bd=e}}if(!b)return 0;const w=atan2(cx-x,cz-z);for(const[o,r]of[[.35,6.2],[-.4,6],[.9,5.6],[-1,5.4],[0,7.5]]){const X=x+sin(w+o)*r,Z=z+cos(w+o)*r;if(edge(X,Z)>.4||rockAt(X,Z))continue;b.x=X;b.z=Z;b.mv=1;b.y=atan2(x-X,z-Z);b.g.position.set(X,hgt(X,Z)-.12,Z);b.g.rotation.y=b.y;return 1}return 0};
const vq=new T.Vector3();function audUp(dt,p){const c=W.cam;for(const a of AUD){const d=hypot(p.x-a.x,p.z-a.z);a.g.visible=d<70&&(a.i<(LV.audN??16));if(!a.g.visible||d>45)continue;vq.set(a.x,a.g.position.y+1.7,a.z).project(c);const seen=vq.z<1&&abs(vq.x)<1.08&&abs(vq.y)<1.1;if(!seen||LV.stare){let t=atan2(p.x-a.x,p.z-a.z)-a.y;t=atan2(sin(t),cos(t));a.y+=t*min(1,dt*2.2)}a.g.rotation.y=a.y}}
/* ================= the living world ================= */
const L={};const PN=56;
function living(S){
 /* big soft dust: spindrift off the crests, plumes, falling sand. one draw call */
 const q=new T.InstancedBufferGeometry().copy(new T.PlaneGeometry(1,1));L.a=new Float32Array(PN*4);L.b=new Float32Array(PN*4);q.setAttribute('ia',new T.InstancedBufferAttribute(L.a,4));q.setAttribute('ib',new T.InstancedBufferAttribute(L.b,4));q.instanceCount=PN;
 const m=L.m=new T.Mesh(q,new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{...airU(),nt:{value:texOf('noise')},t:U.time},vertexShader:'attribute vec4 ia,ib;varying vec2 u;varying vec4 c;varying vec3 w;void main(){u=uv;c=ib;vec3 r=normalize(cross(vec3(0,1,0),cameraPosition-ia.xyz));w=ia.xyz+(r*position.x*ib.y+vec3(0,1,0)*(position.y+.38))*ia.w;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}',
  fragmentShader:AIR+'uniform sampler2D nt;uniform float t;varying vec2 u;varying vec4 c;varying vec3 w;void main(){vec2 q=u*2.-1.;float n=texture2D(nt,u*vec2(.34*c.y,.42)*.6+c.zz-vec2(t*.03,0.)).b,n2=texture2D(nt,u*vec2(.9*c.y,1.1)*.6+c.zz*3.).b;float d=length(q*vec2(1.,1.15));float a=smoothstep(1.,.15,d+(n-.5)*.9+(n2-.5)*.35);a*=smoothstep(-.02,.22,u.y);vec3 r=normalize(w-cameraPosition);float s=pow(max(dot(r,uSun),0.),4.);vec3 k=mix(vec3(.25,.125,.070),vec3(.95,.56,.32),.18+.32*n+s)*(1.-uNight*.9);k=haze(k,w);gl_FragColor=vec4(k,a*c.x);}'}));m.frustumCulled=false;m.renderOrder=2;S.add(m);
 L.p=Array.from({length:PN},()=>({on:0}));
 /* points along the dune crests where wind lifts sand */
 L.cr=[];for(let z=-70;z<170;z+=5)for(const sd of[-1,1]){let b=-1,bx=0;for(let x=16;x<95;x+=2.2){const h=G_.H(x*sd,z);if(h>b){b=h;bx=x*sd}}if(b>7)L.cr.push([bx,b,z])}
 /* far birds: twenty specks that glide as one body */
 {const n=26,g=new T.InstancedBufferGeometry(),P=new Float32Array([0,0,.25, 0,0,-.35, -1,.10,-.25, 0,0,.25, 1,.10,-.25, 0,0,-.35]),r=new Float32Array(n*4);g.setAttribute('position',new T.BufferAttribute(P,3));for(let i=0;i<n;i++){const s=i%2?1:-1,k=(i+1>>1);r.set([s*k*2.6+(h2(i,1)-.5)*3,(h2(i,2)-.5)*3.4,-k*1.9+(h2(i,3)-.5)*3,h2(i,4)],i*4)}g.setAttribute('ir',new T.InstancedBufferAttribute(r,4));g.instanceCount=n;
  L.bird=new T.Mesh(g,new T.ShaderMaterial({side:T.DoubleSide,uniforms:{...airU(),t:U.time,o:{value:new T.Vector3()},h:{value:new T.Vector2(1,0)}},vertexShader:'attribute vec4 ir;uniform float t;uniform vec3 o;uniform vec2 h;varying vec3 w;void main(){float b=sin(t*3.1+ir.w*20.)*smoothstep(-.2,.6,sin(t*.43+ir.w*6.));vec3 p=position*(1.15+.4*ir.w);p.y+=abs(position.x)*b*.75;p+=ir.xyz+vec3(sin(t*.31+ir.w*9.)*1.5,sin(t*.47+ir.w*5.)*1.2,0.);w=o+vec3(p.x*h.y+p.z*h.x,p.y,p.z*h.y-p.x*h.x);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}',fragmentShader:AIR+'varying vec3 w;void main(){gl_FragColor=vec4(haze(vec3(.020,.014,.012),w),1.);}'}));L.bird.frustumCulled=false;L.bird.visible=false;S.add(L.bird)}
 /* grains that jump when the ground moves */
 {const n=W.mobile?260:620,P=new Float32Array(n*3);for(let i=0;i<n;i++){P[i*3]=(h2(i,5)-.5)*22;P[i*3+1]=h2(i,6);P[i*3+2]=(h2(i,7)-.5)*22}const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(P,3));L.hop=new T.Points(g,new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{c:{value:new T.Vector3()},q:U.quake,t:U.time},vertexShader:'uniform vec3 c;uniform float q,t;varying float a;void main(){vec3 p=position;float r=p.y;p.xz=mod(p.xz-c.xz+11.,22.)-11.+c.xz;p.y=c.y+abs(sin(t*(9.+r*9.)+r*40.))*q*(.05+.24*r*r);vec4 v=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*v;gl_PointSize=min(9.,(16.+18.*r)/-v.z);a=min(1.,q*2.)*smoothstep(11.,7.,length(p.xz-c.xz));}',fragmentShader:'varying float a;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(.44,.21,.12,a*step(d,1.)*(1.-d*.6));}'}));L.hop.frustumCulled=false;L.hop.visible=false;S.add(L.hop)}
 /* stones that let go of the god */
 L.rk=new T.InstancedMesh(PM.lvent1,land('rock'),7);L.rk.frustumCulled=false;L.rk.visible=false;L.rv=[];S.add(L.rk);
 /* footprints: sheared little pits with a pushed-up rim, fade as the wind fills them */
 {const n=L.fn=W.mobile?28:64,g=new T.InstancedBufferGeometry().copy(new T.PlaneGeometry(1,1).rotateX(-PI/2));L.fa=new Float32Array(n*4);L.fb=new Float32Array(n*2);g.setAttribute('ia',new T.InstancedBufferAttribute(L.fa,4));g.setAttribute('ib',new T.InstancedBufferAttribute(L.fb,2));g.instanceCount=n;L.fi=0;L.fl=new T.Vector3(1e9,0,0);
  L.ft=new T.Mesh(g,new T.ShaderMaterial({transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2,uniforms:{t:U.time,sun:U.sun},vertexShader:'attribute vec4 ia;attribute vec2 ib;uniform float t;varying vec2 u,s;varying float a;uniform vec3 sun;void main(){u=position.xz*2.;float c=cos(ia.w),d=sin(ia.w);vec2 q=vec2(position.x*c+position.z*d,position.z*c-position.x*d)*vec2(.56);s=vec2(sun.x*c-sun.z*d,sun.z*c+sun.x*d);a=(1.-smoothstep(9.,26.,t-ib.x))*ib.y;gl_Position=projectionMatrix*viewMatrix*vec4(ia.xyz+vec3(q.x,0.,q.y),1.);}',fragmentShader:'varying vec2 u,s;varying float a;float f(vec2 p){float w=.36+.07*p.y-.10*smoothstep(.0,-.25,abs(p.y+.05)-.25);return length(vec2(p.x/w,(p.y)/.80));}void main(){float d=f(u),e=f(u+normalize(s)*.10);float pit=smoothstep(1.,.72,d),rim=smoothstep(.95,1.08,d)*smoothstep(1.5,1.12,d);float sh=clamp((d-e)*2.2,-1.,1.);float dark=pit*(.42+.5*max(sh,0.))+rim*max(-sh,0.)*.0;float li=rim*max(-sh,0.)*.55+pit*max(-sh,0.)*.35;vec3 c=mix(vec3(.045,.018,.010),vec3(.62,.31,.17),li/(li+dark+1e-4));gl_FragColor=vec4(c,clamp(dark*.62+li*.6,0.,1.)*a);}'}));L.ft.frustumCulled=false;L.ft.renderOrder=1;S.add(L.ft)}
 L.g=0;L.gt=4;L.gd=0;L.ev=18;L.ea=0;L.last='';L.sp=0}
/* one puff of dust. s size in metres, a peak opacity, l life, w stretch along the wind */
function puff(x,y,z,s,a,l,w=1,v=[0,0,0],k=1){const p=L.p.find(p=>!p.on)||L.p[(Math.random()*PN)|0];Object.assign(p,{on:1,x,y,z,s,a,l,w,t:0,n:Math.random(),vx:v[0],vy:v[1],vz:v[2],k})}
const say=(n,p)=>{try{window.__h?.onEvent?.(n,p)}catch(e){}};
const EV={
 rockfall(){const a=Math.random()<.5,s=[GOD.x+(a?-30:22),a?58:80,GOD.z+(a?26:10)];L.rv=[];for(let i=0;i<7;i++)L.rv.push({p:new T.Vector3(s[0]+R(-5,5),s[1]+R(-4,4),s[2]+R(-3,3)),v:new T.Vector3(R(-3,3),R(-2,2),R(2,8)),r:new T.Vector3(R(0,6),R(0,6),0),s:R(.8,2.6)*(i?1:1.5),t:-i*.16-R(0,.2),h:0});L.rk.visible=true;puff(s[0],s[1],s[2],16,.35,5,1.3,[0,-3,1]);say('rockfall',new T.Vector3(...s))},
 birds(){return;const s=Math.random()<.5?1:-1;L.bt=0;L.bs=s;L.by=30+Math.random()*26;L.bz=-46-Math.random()*20;L.bird.visible=true;say('birds',new T.Vector3(-s*110,L.by,L.bz))},
 sandwall(){L.vt=0;say('sandwall',new T.Vector3(120,6,-30))},
 quake(){L.qt=0;const c=W.cam.position;for(let i=0;i<6;i++){const a=Math.random()*6.28,r=14+Math.random()*30,x=c.x+cos(a)*r,z=c.z+sin(a)*r;puff(x,hgt(x,z),z,6+Math.random()*5,.22,4,1.4,[0,.5,0])}say('quake',c.clone())},
 star(){L.st=0;say('star',null)}};
if(typeof window!=='undefined'&&window.__notest){window.__we=n=>worldEvent(n);window.__gust=()=>{L.gt=0};window.__hgt=hgt;window.__sf=surfaceAt;window.__up=updateLevel;window.__wind=()=>WIND}
export function worldEvent(n){if(!L.p||!EV[n])return false;L.last=n;EV[n]();return true}
export function updateLevel(dt,t,cam){if(!L.p||!(dt>0))return;const w=WIND.v;
 /* gusts: rise in about a second, fall over three */
 L.gt-=dt;if(L.gt<=0){L.gt=8+Math.random()*7;L.gd=1.1+Math.random()*1.3;L.gp=.65+Math.random()*.35}if(L.gd>0){L.gd-=dt;L.g+=(L.gp-L.g)*min(1,dt*2.1)}else L.g+=(.10+.06*sin(t*.5)-L.g)*min(1,dt*.62);
 const st=U.storm.value,sp=2.6+9.5*L.g+st*9+U.veil.value*7,di=.66+.14*sin(t*.07);w.set(-cos(di)*sp,0,sin(di)*sp);WIND.gust=U.gust.value=cl(L.g+U.veil.value*.5+st*.5);U.woff.value.addScaledVector(w,dt);
 /* events */
 if(!LV.hush){L.ev-=dt;if(L.ev<=0){L.ev=20+Math.random()*20;const K=Object.keys(EV).filter(k=>k!==L.last&&(k!=='sandwall'||st<.1));worldEvent(K[(Math.random()*K.length)|0])}}
 if(L.vt!==undefined){L.vt+=dt;const k=L.vt/17;U.veil.value=k<1?sm(k/.38)*sm((1-k)/.42):0;const x=130-L.vt*17;if(Math.random()<dt*7&&k<.8){const z=cam.z-20-Math.random()*90;puff(x+cam.x+Math.random()*20,hgt(cl(x+cam.x,-300,300),z)-2,z,38+Math.random()*24,.55,6.5,1.5,[-15,.6,-2],.4)}if(k>=1){L.vt=undefined;U.veil.value=0}}
 if(L.qt!==undefined){L.qt+=dt;const k=L.qt/2.6;U.quake.value=k<1?sm(k*6)*(1-k)**1.4:0;if(k>=1)L.qt=undefined}L.hop.visible=U.quake.value>.01;if(L.hop.visible)L.hop.material.uniforms.c.value.set(cam.x,hgt(cam.x,cam.z-3)+.01,cam.z-5);
 if(L.st!==undefined){L.st+=dt;const k=L.st;U.star.value=k<.5?1+k*1.2:k<3.2?max(0,1.6-(k-.5)*.62)*(k>2.4?.35:1):0;if(k>40){U.star.value=min(1,(k-40)/12);if(k>52)L.st=undefined}}
 if(L.bird.visible){L.bt+=dt;const u=L.bird.material.uniforms,x=-L.bs*120+L.bs*L.bt*9.5;u.o.value.set(x,L.by+4*sin(L.bt*.35),L.bz+10*sin(L.bt*.12));u.h.value.set(L.bs,.12*L.bs);if(L.bt>26)L.bird.visible=false}
 if(L.rk.visible){let al=0;L.rv.forEach((r,i)=>{r.t+=dt;if(r.t>0&&r.h<3){al=1;r.v.y-=9.8*dt;r.p.addScaledVector(r.v,dt);r.r.x+=dt*2.4;r.r.z+=dt*1.5;const g=hgt(r.p.x,r.p.z);if(r.p.y<g+r.s*.4){r.p.y=g+r.s*.4;if(r.v.y<-6){puff(r.p.x,g,r.p.z,7+r.s*5,.5,5.5,1.5,[w.x*.4,.8,0]);if(!i)say('rockhit',r.p.clone())}r.h++;r.v.multiplyScalar(.35);r.v.y=abs(r.v.y)*.5}}else if(r.t<=0)al=1;o.position.copy(r.p);o.rotation.set(r.r.x,r.r.y,r.r.z);o.scale.setScalar(r.s);o.updateMatrix();L.rk.setMatrixAt(i,o.matrix)});L.rk.instanceMatrix.needsUpdate=true;if(!al&&(L.rh=(L.rh||0)+dt)>30){L.rk.visible=false;L.rh=0}}
 /* spindrift, only while it blows */
 L.sp-=dt*(.5+5*WIND.gust);if(L.sp<0&&L.cr.length){L.sp=.55;for(let k=0;k<6;k++){const c=L.cr[(Math.random()*L.cr.length)|0],d=hypot(c[0]-cam.x,c[2]-cam.z);if(d<26||d>170)continue;puff(c[0]-3,c[1]-.6,c[2],7+Math.random()*9,.10+.36*WIND.gust,2.8+Math.random()*2,2.4,[w.x*.62,-.5,w.z*.5]);break}
  if(WIND.gust>.45&&Math.random()<.7){const a=Math.random()*6.28,r=12+Math.random()*26,x=cam.x+cos(a)*r+8,z=cam.z-abs(sin(a))*r;puff(x,hgt(x,z)-.4,z,3.5+Math.random()*4,.16*WIND.gust,2.2,2.8,[w.x*.8,.1,w.z*.8])}}
 let n=0;const P=L.p;for(const p of P)if(p.on){p.t+=dt;if(p.t>p.l){p.on=0;continue}p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;p.d=(p.x-cam.x)**2+(p.z-cam.z)**2}const V=P.filter(p=>p.on).sort((a,b)=>b.d-a.d);for(const p of V){const k=p.t/p.l;L.a.set([p.x,p.y,p.z,p.s*(.55+.75*sqrt(k)*p.k+.45*(1-p.k))],n*4);L.b.set([p.a*sm(k/.22)*sm((1-k)/.6)*ss(5,14,sqrt(p.d)),p.w,p.n,0],n*4);n++}L.m.geometry.instanceCount=n;L.m.visible=n>0;L.m.geometry.attributes.ia.needsUpdate=L.m.geometry.attributes.ib.needsUpdate=true;
 /* footprints of the player, on sand only */
 const pl=window.__h?.P;if(pl&&pl.p&&L.ft){const q=pl.p,d=hypot(q.x-L.fl.x,q.z-L.fl.z);if(d>.72){const jump=d>4;if(!jump&&(pl.y||0)<.1&&surfaceAt(q.x,q.z)==='sand'){const a=atan2(q.x-L.fl.x,q.z-L.fl.z),s=L.fi%2?1:-1,x=q.x+cos(a)*s*.13,z=q.z-sin(a)*s*.13,i=L.fi%L.fn;L.fa.set([x,hgt(x,z)+.018,z,a+s*.12],i*4);L.fb.set([U.time.value,1],i*2);L.ft.geometry.attributes.ia.needsUpdate=L.ft.geometry.attributes.ib.needsUpdate=true}L.fi++;L.fl.copy(q)}}
 for(const l of LI)l.intensity=5.2*(.80+.20*sin(t*.9+l.position.x));LV.dark=1}
