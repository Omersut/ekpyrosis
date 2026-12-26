/* Everything heavy comes in four packs (made by pack.mjs): a, b, c before the curtain, s (sound, drawings) behind it.
   A pack is gzip( u32 header length, JSON header, blobs ). {$b} is raw bytes, {$c} a set of packed meshes laid out again as the game expects them. */
import {MeshoptDecoder as D} from './lib/meshopt_decoder.module.js';
const got={a:0,b:0,c:0};let shown=0;
const tick=()=>{const T=Object.values(SIZE).reduce((a,b)=>a+b,0),v=Object.values(got).reduce((a,b)=>a+b,0)/T,n=Math.min(8,Math.floor(v*8+.02));while(shown<n){shown++;window.__L?.()}};
const SIZE={a:3267363,b:7122440,c:4885586},V='492bf1ee';
async function bytes(k,quiet){const get=async()=>{const r=await fetch(new URL(`./data/${k}.bin?v=${V}`,import.meta.url));if(!r.ok||!r.body)throw new Error(k+' '+r.status);if(quiet)return new Uint8Array(await r.arrayBuffer());const R=r.body.getReader(),P=[];let n=0;got[k]=0;for(;;){const{done,value}=await R.read();if(done)break;P.push(value);n+=value.length;got[k]=n;tick()}const u=new Uint8Array(n);let o=0;for(const p of P){u.set(p,o);o+=p.length}return u};
 let u;for(let i=0;;i++){try{u=await get();break}catch(e){if(i>2)throw e;await new Promise(r=>setTimeout(r,700*(i+1)))}}
 /* some servers unpack it on the way */if(u[0]===0x1f&&u[1]===0x8b)u=new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());return u}
async function pack(k,quiet){const u=await bytes(k,quiet);await D.ready;const dv=new DataView(u.buffer,u.byteOffset),hl=dv.getUint32(0,true),base=4+hl,H=JSON.parse(new TextDecoder().decode(u.subarray(4,base))),sub=([o,n])=>u.subarray(base+o,base+o+n);
 const mesh=(m,out,p)=>{const[nv,ni,isz]=m.$m;for(const[q,Q,o,n]of m.s){const t=new Uint8Array(nv*Q);D.decodeVertexBuffer(t,nv,Q,sub([o,n]));if(q===Q)out.set(t,p);else for(let i=0,a=p,b=0;i<nv;i++,b+=Q)for(let e=0;e<q;e++)out[a++]=t[b+e];p+=nv*q}const t=new Uint8Array(ni*isz);D.decodeIndexBuffer(t,ni,isz,sub(m.i));out.set(t,p)};
 const walk=v=>{if(Array.isArray(v)){for(let i=0;i<v.length;i++)v[i]=walk(v[i]);return v}if(v&&typeof v==='object'){if(v.$b){const b=sub(v.$b).slice();if(v.h)return URL.createObjectURL(new Blob([b],{type:v.h}));return b}if(v.$c){const out=new Uint8Array(v.n);for(const[p,m]of v.$c)mesh(m,out,p);return out}for(const q in v)v[q]=walk(v[q])}return v};
 for(const n in H)if(n!=='HSND')walk(H[n]);if(H.HSND)walk(H.HSND);Object.assign(window,H)}
export const ready=Promise.all(['a','b','c'].map(k=>pack(k))).then(()=>{pack('s',1).catch(()=>{window.HSND=window.HSND||{};window.HLEN=window.HLEN||{}})});
