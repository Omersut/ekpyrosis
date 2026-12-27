/* the light way of drawing, for phones and small cards. The same world, but every point asks one picture instead of ten: air, sky light and lamps are worked out at the corners of the triangles, the points only get the sun, its shadow and one look at the surface */
export const LITE={on:0,ev:{value:.92},nt:{value:null}};
const PV=A=>`#include <common>
#include <lights_pars_begin>
uniform float uEv;varying vec3 vIr;varying vec4 vHz;${A}`,
TV=`
 {vec3 n_=normalize(transformedNormal),w_=normalize((vec4(n_,0.)*viewMatrix).xyz);
 vIr=mix(vec3(.30,.16,.095),uFogC*vec3(1.42,1.22,1.12),w_.y*.5+.5)*uEv*(1.-uNight*.6);
 #if NUM_HEMI_LIGHTS>0
 vIr+=mix(hemisphereLights[0].groundColor,hemisphereLights[0].skyColor,dot(n_,hemisphereLights[0].direction)*.5+.5)*RECIPROCAL_PI;
 #endif
 #if NUM_DIR_LIGHTS>1
 for(int i=1;i<NUM_DIR_LIGHTS;i++)vIr+=directionalLights[i].color*max(dot(n_,directionalLights[i].direction),0.)*RECIPROCAL_PI;
 #endif
 #if NUM_POINT_LIGHTS>0
 for(int i=0;i<NUM_POINT_LIGHTS;i++){vec3 l_=pointLights[i].position-mvPosition.xyz;float d_=length(l_);vIr+=pointLights[i].color*getDistanceAttenuation(d_,pointLights[i].distance,pointLights[i].decay)*(max(dot(n_,l_/max(d_,1e-3)),0.)*.8+.2)*RECIPROCAL_PI;}
 #endif
 vec3 r_=normalize(vWp-cameraPosition);vec3 a_=air(normalize(vec3(r_.x,max(r_.y,.015)+.01,r_.z)));vHz=vec4(mix(a_,uFogC*.62,(uStorm*.75+uVeil*.55)*(1.-uNight)),1.-exp(-tau(vWp)));}
}`,
PF=`#include <common>
#include <packing>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphatest_pars_fragment>
#include <lights_pars_begin>
uniform vec3 diffuse;uniform float opacity;uniform vec3 uSun;uniform float uNight,uEv;uniform mat3 normalMatrix;varying vec3 vNormal,vViewPosition;varying vec3 vIr;varying vec4 vHz;
#if defined(USE_SHADOWMAP)&&NUM_DIR_LIGHT_SHADOWS>0
uniform sampler2D directionalShadowMap[NUM_DIR_LIGHT_SHADOWS];varying vec4 vDirectionalShadowCoord[NUM_DIR_LIGHT_SHADOWS];struct DirectionalLightShadow{float shadowIntensity;float shadowBias;float shadowNormalBias;float shadowRadius;vec2 shadowMapSize;};uniform DirectionalLightShadow directionalLightShadows[NUM_DIR_LIGHT_SHADOWS];
float shd(){vec3 c=vDirectionalShadowCoord[0].xyz;c.z+=directionalLightShadows[0].shadowBias;if(c.x<0.||c.y<0.||c.x>1.||c.y>1.||c.z>1.)return 1.;vec2 R=directionalLightShadows[0].shadowMapSize,p=c.xy*R-.5,f=fract(p);p=(floor(p)+.5)/R;vec2 e=1./R;
 #define SM(o) step(c.z,unpackRGBAToDepth(texture2D(directionalShadowMap[0],p+(o)*e)))
 return mix(mix(SM(vec2(0.)),SM(vec2(1.,0.)),f.x),mix(SM(vec2(0.,1.)),SM(vec2(1.)),f.x),f.y);}
#else
float shd(){return 1.;}
#endif
vec3 toV(vec3 w){return (viewMatrix*vec4(w,0.)).xyz;}
`,
/* al colour, rg rough, mt metal, ao, em light of its own, N the surface as the eye sees it, dk how much sun it may have */
END=`
 vec3 V_=normalize(vViewPosition);float nv=clamp(dot(N,V_),0.,1.),nv1=1.-nv;vec3 F0=mix(vec3(.04),al,mt),o_=al*(1.-mt)*vIr*ao+F0*vIr*(.35+.9*mt)*ao*(1.-rg*.45);
 #if NUM_DIR_LIGHTS>0
 {vec3 L_=directionalLights[0].direction;float nl=clamp(dot(N,L_),0.,1.)*dk;if(nl>.001&&receiveShadow)nl*=shd();float n_=2./max(rg*rg*rg*rg,.012)-1.;float sp=min((n_+8.)*.0398*pow(max(dot(N,normalize(L_+V_)),0.),n_),6.)*smoothstep(.03,.3,nv);vec3 s_=F0*sp;float m_=max(s_.r,max(s_.g,s_.b));s_*=.9/max(m_,.9);o_+=(al*(1.-mt)*RECIPROCAL_PI+s_)*directionalLights[0].color*nl;}
 #endif
 o_+=em;gl_FragColor=vec4(min(mix(o_,vHz.rgb,vHz.a*hz_),vec3(12.)),opacity);`,
CUT=`if(uCut.w>.0){float dt_=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));vec3 cw=vWp-cameraPosition,cd=uCut.xyz-cameraPosition;if(dot(cw,cw)<2.25+dt_*1.7)discard;float cl_=dot(cd,cd),ct=dot(cw,cd)/cl_;if(ct<.90){float cr=length(cw-cd*max(ct,0.));float ca=smoothstep(uCut.w*(.62+.38*ct),uCut.w*(1.15+.45*ct),cr)+smoothstep(.80,.90,ct);if(ca<dt_*.96+.02)discard;}}`,
/* which of three sides does the picture lie on */
SIDE=`vec2 side(vec3 n,vec3 p){vec3 a=abs(n);return a.x>a.y&&a.x>a.z?p.zy:a.y>a.z?p.xz:p.xy;}
vec3 bmp(vec3 n,vec2 t){vec3 a=abs(n);return a.x>a.y&&a.x>a.z?vec3(0.,t.y,t.x):a.y>a.z?vec3(t.x,0.,t.y):vec3(t,0.);}
`;
const F=(pars,body)=>PF+SIDE+pars+`
void main(){float rg=.9,mt=0.,ao=1.,dk=1.,hz_=1.;vec3 al=diffuse,em=vec3(0.);vec3 N=normalize(vNormal);
 #ifdef DOUBLE_SIDED
 if(!gl_FrontFacing)N=-N;
 #endif
${body}${END}
}`;
const KIND={
std(o){const b=o.baked;return F(`${b?'centroid varying vec3 vR;':''}centroid varying vec3 vOP,vON,vWp,vHP;uniform sampler2D uTx,uNT;uniform float uHit,uEm,uRim,uT,uDis,uLift,uKin;uniform vec4 uCut;${o.smoke?'uniform vec3 uHc;uniform float uPw;':''}`,
 `${o.cut?CUT:''}
 #ifdef USE_MAP
 {vec4 q=texture2D(map,vMapUv);al*=q.rgb;
 #ifdef USE_ALPHATEST
 if(q.a<alphaTest)discard;
 #endif
 al*=.55+.85*.5;}
 #endif
 ${b?`al*=pow(clamp(vColor.rgb,0.,1.),vec3(2.2));vec3 tx=texture2D(uTx,side(vON,vOP)*${(o.k??5).toFixed(2)}).xyz;al*=.62+.76*tx.b;mt=clamp(vR.y,0.,1.);rg=clamp(vR.x+(tx.b-.5)*.5,.2,1.);
 N=normalize(N+normalMatrix*bmp(vON,tx.xy*2.-1.)*${(o.bump??.42).toFixed(2)}*step(.12,vR.x));em=al*vR.z*uEm*(.82+.18*sin(uT*3.1+vOP.y*9.));
 ${o.gem||o.smoke?`{float mb=1.-smoothstep(.035,.060,abs(vR.y-.20)),q=texture2D(uNT,side(vON,vOP)*${((o.gk??1)*.45).toFixed(2)}).b;al*=mix(1.,.45+1.1*q,mb);mt*=1.-mb;
 ${o.gem?`float gz=1.-smoothstep(.02,.045,abs(vR.y-.32));if(gz>.02){vec2 bq=(side(vON,vOP)+(q-.5)*.06)*vec2(1.55,3.3);bq.x+=.5*step(1.,mod(floor(bq.y),2.))+.17*sin(floor(bq.y)*2.7);vec2 bi=floor(bq),bf=fract(bq);float hb=fract(sin(dot(bi,vec2(127.1,311.7)))*43758.5),mo=max(smoothstep(.055,.012,min(bf.x,1.-bf.x)),smoothstep(.095,.02,min(bf.y,1.-bf.y)));vec3 st=mix(vec3(.16,.115,.080),vec3(.40,.315,.235),hb)*(.55+tx.b)*(.7+.6*q);st=mix(st,vec3(.050,.150,.155)*(.55+tx.b),smoothstep(.72,.80,hb+(q-.5)*.5)*.85);st*=1.-.72*mo;al=mix(al,st,gz);mt*=1.-gz;rg=mix(rg,.9,gz);}`:''}}`:''}
 ${o.smoke?`{float sk=1.-smoothstep(.03,.07,abs(vR.y-.44));if(sk>.02){float q=texture2D(uNT,side(vON,vOP)*1.6).b;vec3 st=mix(vec3(.040,.041,.044),vec3(.300,.300,.295),q*q*1.5);al=mix(al,st*(clamp(vColor.g,0.,1.)/.56),sk);mt*=1.-sk;float ck=smoothstep(.030,.004,abs(q-.5))*step(.45,tx.b);al*=1.-.7*ck*sk;em+=uHc*sk*ck*(.5+uPw*4.);em+=uHc*sk*uPw*.35*pow(1.-clamp(dot(normalize(vViewPosition),N),0.,1.),2.);}}`:''}`:`rg=.85;${o.color&&!o.hair?'':''}`}
 {float e_=pow(1.-clamp(dot(normalize(vViewPosition),N),0.,1.),3.);${o.chr?'em+=(al*.8+e_*vec3(.20,.15,.11))*uLift;':''}em+=e_*uRim*(vec3(.040,.028,.020)+vec3(.62,.36,.20)*pow(max(dot(normalize(vWp-cameraPosition),uSun),0.),2.))*(1.-uNight*.8)+uHit*(e_*.9+.05)*vec3(1.,.55,.28);}
 ${o.dis?'if(uDis>0.){float dn=texture2D(uNT,vOP.xy*1.7+vOP.z).b;if(dn<uDis*1.05)discard;em+=vec3(1.,.74,.5)*2.6*smoothstep(uDis*1.05+.06,uDis*1.05,dn);}':''}`)},
gear(o){return F(`precision highp sampler2DArray;centroid varying vec4 vG;centroid varying vec3 vOP,vON,vWp;varying float vWy;uniform sampler2D uNT,uRk,uSd;uniform sampler2DArray uGt;uniform float uHit,uEm,uRim,uDis,uT,uLift,uDust,uPw,uRust;uniform vec3 uHc,uTint,uCo,uRd;`,
 `float id=floor(vG.x*255./16.+.5),tn=vG.z/.7,cv=(vG.w-.5)*2.;ao=vG.y;float L=id<.5?0.:id<1.5?1.:id<2.5?2.:id<3.5?3.:id<4.5?4.:id<5.5?2.:id>6.5&&id<7.5?1.:0.,k=id<.5?5.5:id<1.5?7.:id<2.5?3.2:id<3.5?9.5:id<4.5?5.:id<5.5?9.:id>6.5?6.:4.2;k*=${o.K.toFixed(2)};
 vec2 q=side(vON,vOP);vec4 t=id>7.5&&id<8.5?texture2D(uRk,q*.62):id>8.5&&id<9.5?texture2D(uSd,q*.85+vec2(0.,uT*.1)):texture(uGt,vec3(q*(id>9.5?1.7:k),L));float h=t.b,w=smoothstep(.10,.55,cv+(h-.5)*.5),bu=.7;vec3 a;
 if(id>7.5){if(id<8.5){a=mix(vec3(.075,.060,.048),vec3(.40,.325,.250),h)*(.62+.6*tn);rg=.86;}else if(id<9.5){a=mix(vec3(.120,.070,.038),vec3(.440,.290,.165),h);a*=mix(1.,.62,smoothstep(.0,-.35,cv));rg=.97;}else{a=mix(vec3(.030,.026,.022),vec3(.175,.145,.115),h*.7+.15)*.95;rg=.7;}a=mix(a,a*1.7+.03,w*.35);bu=1.2;}
 else if(id<.5||(id>5.5&&id<6.5)){a=(id<.5?vec3(.105,.058,.030)*tn*1.25:vec3(.050,.040,.034))*(.45+.85*h);a=mix(a,a*2.6+vec3(.030,.020,.012),w*.55);rg=.56;}
 else if(id<1.5||id>6.5){a=(id>6.5?uRd:mix(vec3(.0025,.0025,.003),mix(vec3(.060,.050,.045),vec3(.265,.215,.155),smoothstep(.70,1.25,tn)),smoothstep(.10,.45,tn)))*(.35+h);rg=.93;bu=.95;}
 else if(id<2.5||id>4.5){bool br=id>4.5;a=(br?vec3(.60,.38,.16):vec3(.40,.385,.37))*(.62+.4*h);a=mix(a,br?vec3(.74,.52,.26):vec3(.66,.64,.61),w*.75);float ru=smoothstep(.45,.75,texture2D(uNT,q*2.1).b+(1.-ao)*.2)*uRust;a=mix(a,br?vec3(.045,.050,.032):vec3(.14,.06,.025),ru*.8)*mix(1.,tn,.6);mt=1.-ru*.8;rg=mix(.42,.86,ru)+(.5-h)*.3;}
 else if(id<3.5){float r=smoothstep(.12,.45,h);a=mix(vec3(.012,.011,.010),vec3(.36,.34,.32),r);mt=r*.8;rg=mix(.9,.48,r);bu=1.;}
 else{a=mix(vec3(.20,.135,.080),vec3(.44,.36,.26),h)*.9;a=mix(a,a*.45,smoothstep(1.95,1.70,vOP.y)*.75);rg=.58;}
 a*=mix(.55,1.,smoothstep(.0,.5,ao));{float du=clamp(smoothstep(.62,.02,vWy+(h-.5)*.35),0.,1.)*.85*uDust;a=mix(a,vec3(.235,.158,.10),du);rg=mix(rg,.95,du);mt*=1.-du*.9;}
 if(id<7.5&&(abs(id-6.)<.5||abs(id-1.)<.5))a*=uCo;else if(id<.5)a*=mix(vec3(1.),uCo,.35);else if(id>9.5&&id<10.5&&uCo.r<.5){a=a*uCo*.55+vec3(.020,.018,.019);mt=.75;rg=.5;}
 /*GOLD*/al=a*uTint;rg=clamp(rg,.25,1.);N=normalize(N+normalMatrix*bmp(vON,t.xy*2.-1.)*bu*(gl_FrontFacing?1.:-1.));if(!gl_FrontFacing)ao*=.4;dk=mix(.4,1.,smoothstep(.0,.35,ao));
 {float e_=pow(1.-clamp(dot(normalize(vViewPosition),N),0.,1.),4.);em=al*uLift*.35*ao+e_*uRim*ao*vec3(.62,.36,.20)*pow(max(dot(normalize(vWp-cameraPosition),uSun),0.),2.)*(1.-uNight*.8)*.6+uHit*(e_*.8+.03)*vec3(1.,.55,.28)+uHc*uPw*e_*.8;if(vG.x>.72)em+=vec3(1.,.27,.05)*uEm*(1.1+.5*sin(uT*2.1+vOP.z*2.+vOP.y));}
 if(uDis>.30){float dn_=texture2D(uNT,vOP.xy*1.7+vOP.z).b,dD=(uDis-.30)/.70;if(dn_<dD*1.05)discard;em+=vec3(1.,.74,.5)*2.6*smoothstep(dD*1.05+.06,dD*1.05,dn_);}`)},
land(o){const K={rock:.25,god:.055,bronze:.25,ash:1.1}[o.kind],k=o.kind;return F(`varying vec4 vD;varying vec3 vWp,vWN;uniform sampler2D uNT,uTx;uniform vec3 uWind;uniform vec4 uCut;`,
 `${o.cut?CUT:''}
 vec3 N0=normalize(vWN);if(!gl_FrontFacing)N0=-N0;vec2 q=side(N0,vWp);vec3 tm=texture2D(uTx,q*${(K*1.7).toFixed(4)}).xyz;float mc=texture2D(uNT,vWp.xz*.017+vWp.y*.011).b,tone=tm.b,cav=vD.g;
 float dust=clamp(smoothstep(.45,.85,N0.y+(tone-.5)*.35+(mc-.5)*.5)*1.1+smoothstep(.55,.95,cav)*.45+smoothstep(.15,.95,vD.a+(tone-.5)*.6)*1.1,0.,1.);vec3 dc=mix(vec3(.180,.125,.085),vec3(.300,.212,.145),mc);
 ${k==='rock'?'al=mix(vec3(.052,.040,.033),vec3(.215,.165,.128),tone);al=mix(al,al*vec3(1.28,1.18,1.05),smoothstep(.45,.75,vD.b));al=mix(al,vec3(.055,.032,.026)*(.5+tone),smoothstep(.56,.78,mc+(tone-.5)*.4)*.55);rg=.87;'
 :k==='ash'?(o.c?`{float q_=clamp(vD.b*1.02+(tone-.5)*.16,0.,1.);al=mix(vec3(${o.c[0]}),vec3(${o.c[1]}),q_)*(.62+.76*tone);rg=mix(${(o.r||[.9,.7])[0].toFixed(2)},${(o.r||[.9,.7])[1].toFixed(2)},q_);mt=${(o.m||0).toFixed(2)};dust*=.75*${(o.d??.8).toFixed(2)};}`:'al=mix(vec3(.105,.075,.060),vec3(.30,.235,.190),tone)*(.8+.4*vD.b);dust*=.75;')
 :'al=mix(vec3(.036,.030,.026),vec3(.110,.086,.066),smoothstep(.2,.9,tone+(mc-.5)*.6));float ox=smoothstep(.50,.80,mc+(tone-.5)*.8);al=mix(al,vec3(.105,.042,.022),ox*.75);mt=mix(.42,.1,ox);rg=mix(.58,.90,ox);{float b=smoothstep(.25,.75,dot(N0,-normalize(uWind))+(tone-.5)*.5)*smoothstep(.62,.35,cav);al=mix(al,vec3(.26,.155,.080),b*.55);rg=mix(rg,.42,b*.8);mt=mix(mt,.9,b*.8);}'}
 al*=mix(1.,.55,smoothstep(.45,.95,cav));al=mix(al,dc,dust);mt*=1.-dust;rg=mix(rg,.97,dust);ao=vD.r*mix(1.,.72,smoothstep(.5,1.,vD.a));dk=mix(.55,1.,smoothstep(.15,.6,vD.r));
 N=normalize(toV(N0+bmp(N0,tm.xy*2.-1.)*${k==='bronze'?'.7':'.9'}*(1.-.75*dust)*(1.-vHz.a)));
 ${k==='god'?'dk*=vD.b;em=al*vec3(.60,.36,.21)*(.35+.65*max(0.,-N0.y))*vD.r*(1.-uNight)*1.3;hz_=.90;':o.far?`hz_=${o.far.toFixed(2)};`:''}`)},
ground(){return F(`varying vec4 vD;varying vec3 vWp,vWN;uniform sampler2D uNT,uSd,uSl;uniform vec4 uDec[6];uniform vec3 uOff;uniform float uGust;`,
 `vec2 p=vWp.xz;const vec2 UA=vec2(.785,-.619),VA=vec2(.619,.785);vec2 pw=vec2(dot(p,UA),dot(p,VA));float ds=length(vViewPosition),n1=texture2D(uNT,p*.0113).b,n2=texture2D(uNT,p*.047+.37).b;vec3 a1=texture2D(uSd,pw*.31).xyz,mg=texture2D(uSd,(pw+vec2(6.*n1,0.))*.043).xyz;vec3 N0=normalize(vWN);
 float lee=smoothstep(.02,.30,dot(normalize(N0.xz+1e-5),vec2(-.97,.24))*(1.-N0.y)*4.),wear=vD.z,calm=clamp(1.-lee*.85-wear*.62,0.,1.)*(.22+.88*smoothstep(.34,.64,n2+(n1-.5)*.5)),far=smoothstep(16.,75.,ds);
 vec3 sd=mix(vec3(.130,.088,.060),vec3(.300,.212,.142),clamp(.5+(a1.b-.5)*.62*calm*(1.-far*.6)+(mg.b-.5)*.35+(n1-.5)*.7,0.,1.));sd*=mix(vec3(1.),vec3(1.16,1.12,1.06),smoothstep(.5,.75,n2)*.8);sd=mix(sd,sd*vec3(.74,.70,.70),wear*.5);al=sd;rg=.97;
 if(vD.x>.02){float st=texture2D(uSl,p*.185).b,cv=smoothstep(.30,.62,vD.x+((st-.5)*.55+(n2-.5)*.75)*smoothstep(.0,.22,vD.x));vec3 sc=mix(vec3(.205,.155,.110),vec3(.66,.52,.40),clamp(st*.85+(n2-.5)*.5,0.,1.));sc=mix(sc,sd*1.05,smoothstep(.42,.78,n2+(.5-st)*.35)*.62);al=mix(sd,sc,cv);rg=mix(.97,.76,cv);}
 for(int i=0;i<6;i++){vec4 D=uDec[i];if(D.w<=40.){float r=length(p-D.xy)/D.z;al*=1.-.55*(1.-smoothstep(.1,1.1,r+(n2-.5)*.5));}}
 {vec2 wd=-UA,q=vec2(dot(p-uOff.xz,wd),dot(p,vec2(-wd.y,wd.x)));float s=smoothstep(.50,.80,texture2D(uNT,q*vec2(.016,.15)).b+uGust*.13-.02)*(.16+.84*uGust)*smoothstep(1.5,7.,ds);al=mix(al,vec3(.46,.34,.23),s*.38);}
 vec2 g=(a1.xy*2.-1.)*calm*(1.-smoothstep(14.,55.,ds))+(mg.xy*2.-1.)*.55*(1.-lee*.7)*(1.-smoothstep(60.,190.,ds));g=UA*g.x+VA*g.y;ao=vD.y;dk=vD.w;N=normalize(toV(N0+vec3(g.x,0.,g.y)));`)}};
/* m: a material whose rich shader is already attached. The light one waits beside it */
export function liteOf(m,kind,o={},A){const f=m.onBeforeCompile,k=m.customProgramCacheKey;m.onBeforeCompile=function(s,r){f.call(this,s,r);if(!LITE.on)return;s.uniforms.uEv=LITE.ev;s.vertexShader=s.vertexShader.replace('#include <common>',PV(A())).replace(/\}\s*$/,TV);s.fragmentShader=KIND[kind](o)};m.customProgramCacheKey=function(){return(LITE.on?'L':'')+k.call(this)+(LITE.on&&kind==='ground'?'g':'')};return m}
/* every drawn noise becomes one look at a noise picture */
export function liteNoise(T){const P=T.ShaderMaterial.prototype;P.onBeforeCompile=function(s){if(!LITE.on||this.keep)return;let f=s.fragmentShader;const n=/float (vn|gn)\(vec([23]) (\w+)\)\{/g;if(!/float vn\(vec[23] /.test(f))return;s.uniforms.uNz=LITE.nt;
 f=f.replace(/float vn\(vec3 (\w+)\)\{[^}]*\}/,(_,x)=>`uniform sampler2D uNz;float vn(vec3 ${x}){return texture2D(uNz,(${x}.xy+${x}.z*vec2(.37,.61))*.031).a;}`).replace(/float vn\(vec2 (\w+)\)\{[^}]*\}/,(_,x)=>`uniform sampler2D uNz;float vn(vec2 ${x}){return texture2D(uNz,${x}*.031).a;}`)
 .replace(/float fbm\(vec3 (\w+)\)\{float s=0\.[^}]*\}return s;\}/,(_,x)=>`float fbm(vec3 ${x}){return texture2D(uNz,(${x}.xy+${x}.z*vec2(.37,.61))*.0625).b;}`);s.fragmentShader=f};
 P.customProgramCacheKey=function(){return LITE.on?'L':''}}
