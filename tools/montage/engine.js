// ---- core engine (deterministic, render(t) per frame) ----
const W=1080,H=1920;
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const lerp=(a,b,k)=>a+(b-a)*k;
const oC=k=>1-Math.pow(1-k,3), oQ=k=>1-Math.pow(1-k,5), ioC=k=>k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;
const oB=k=>{const c=1.9,d=c+1;return 1+d*Math.pow(k-1,3)+c*Math.pow(k-1,2)};
const oE=k=>k===1?1:1-Math.pow(2,-10*k)*Math.cos(k*Math.PI*2/ .45)*1; // elastic-ish
const P=(t,t0,d=.35)=>clamp((t-t0)/d);
const stage=document.getElementById('stage');
function N(tag,cls,html,parent,css){const e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;if(css)e.style.cssText+=css;(parent||stage).appendChild(e);return e}
// transform helper : centred element
function T(e,o){const x=o.x||0,y=o.y||0,s=o.s==null?1:o.s,r=o.r||0;
  e.style.transform=`translate(-50%,-50%) translate(${x}px,${y}px) scale(${s}) rotate(${r}deg)`+(o.ry?` perspective(1400px) rotateY(${o.ry}deg)`:'')+(o.rx?` perspective(1400px) rotateX(${o.rx}deg)`:'');
  if(o.o!=null)e.style.opacity=o.o; if(o.b!=null)e.style.filter=o.b>0.05?`blur(${o.b}px)`:'';}
// generic pop-in at t0 (back ease) ; returns progress
function pop(e,t,t0,o={}){const d=o.d||.38,k=P(t,t0,d);const s=t<t0?0:oB(k);T(e,{x:(o.x||0)+(o.dx||0)*(1-oC(k)),y:(o.y||0)+(o.dy||0)*(1-oC(k)),s:(o.s||1)*lerp(o.from==null?0.3:o.from,1,s),r:(o.r||0)*(1-oC(k))+(o.rr||0),o:t<t0?0:clamp(k*2.5)*(o.o==null?1:o.o),b:(1-oC(k))*(o.blur||0)});return k}
function slide(e,t,t0,o={}){const d=o.d||.45,k=oQ(P(t,t0,d));T(e,{x:(o.x||0)+(o.dx||0)*(1-k),y:(o.y||0)+(o.dy||0)*(1-k),s:(o.s||1),o:t<t0?0:clamp(P(t,t0,d)*3),b:(1-k)*(o.blur==null?14:o.blur)});return k}
// SFX + FX registries (collected at build time, read by the audio mixer)
const SFXL=[],FL=[],SHK=[];
function sfx(t,type,g=1){SFXL.push([+t.toFixed(3),type,g])}
function flash(t,a=.55){FL.push([t,a*.5])}
function shake(t,a=14){SHK.push([t,a])}
// scenes
const SC=[];
function scene(a,b,build,upd,o={}){const el=N('div','scene');const s={a,b,el,upd,tin:o.tin==null?.28:o.tin,tout:o.tout==null?.18:o.tout,tr:o.tr||'zoom',col:o.col||'#f4c24d',ch:o.ch};build(el,s);SC.push(s);
  if(o.wh!==false)sfx(a-.06,o.wh||['whoosh','whoosh2','swish'][SC.length%3],.55);return s}
function sceneT(s,t){const ki=oC(P(t,s.a,s.tin)),ko=P(t,s.b-s.tout,s.tout);let x=0,y=0,sc=1,r=0,b=0,o=1;
  const kk=1-ki;
  if(s.tr=='zoom'){sc=1+.18*kk;b=kk*18}
  else if(s.tr=='left'){x=W*.45*kk;b=kk*22;r=kk*3}
  else if(s.tr=='up'){y=H*.3*kk;b=kk*20}
  else if(s.tr=='down'){y=-H*.3*kk;b=kk*20}
  else if(s.tr=='spin'){r=-12*kk;sc=1+.3*kk;b=kk*16}
  else if(s.tr=='out'){sc=.75+.25*ki;b=kk*14}
  o=clamp(ki*1.6);
  if(ko>0){sc*=1+.12*ko;b+=ko*14;o*=1-ko}
  s.el.style.transform=`translate(${x}px,${y}px) scale(${sc}) rotate(${r}deg)`;s.el.style.opacity=o;s.el.style.filter=b>.1?`blur(${b}px)`:'';}
