// Re-edit overlay engine: source frames + transitions + attention overlays (subtitles untouched)
const W=1080,H=1920,FPS=30,NF=1116,DUR=37.2;
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lerp=(a,b,k)=>a+(b-a)*k;
const oC=k=>1-Math.pow(1-k,3),oQ=k=>1-Math.pow(1-k,5),ioC=k=>k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;
const oB=k=>{const c=1.9,d=c+1;return 1+d*Math.pow(k-1,3)+c*Math.pow(k-1,2)};
const P=(t,t0,d)=>clamp((t-t0)/d);
const fx=document.getElementById('fx');
function N(tag,cls,html,parent,css){const e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;if(css)e.style.cssText+=css;(parent||fx).appendChild(e);return e}
function T(e,x,y,s=1,r=0,o=1,b=0){e.style.transform=`translate(${x}px,${y}px) translate(-50%,-50%) scale(${s}) rotate(${r}deg)`;e.style.opacity=o;e.style.filter=b>.1?`blur(${b}px)`:''}
const ico=(n,s,c='#fff')=>`<svg viewBox="0 0 24 24" width="${s}" height="${s}"><path d="${IC[n]}" fill="${c}"/></svg>`;
const SFXL=[];const sfx=(t,ty,g=1)=>SFXL.push([+t.toFixed(3),ty,g]);
const U=[];const upd=f=>U.push(f);
// in/out life: back-ease pop at t0, shrink-fade at t1
function life(e,t,t0,t1,x,y,o={}){
  if(t<t0-.01||t>t1+.25){e.style.opacity=0;return -1}
  const k=P(t,t0,o.d||.36),ko=P(t,t1,.22);let s=(o.s||1)*lerp(o.from==null?.35:o.from,1,oB(k));
  let dx=(o.dx||0)*(1-oC(k)),dy=(o.dy||0)*(1-oC(k)),r=(o.r||0)+(o.rr||0)*(1-oC(k));
  if(o.float)dy+=Math.sin((t-t0)*2.6)*o.float;
  s*=1-.35*oC(ko);T(e,x+dx,y+dy-ko*20,s,r,clamp(k*3)*(1-ko),(1-oC(k))*(o.blur||0)+ko*10);return k}
const RBX=(w,c='#f7c548')=>`<svg viewBox="-50 -50 100 100" width="${w}"><polygon points="${[0,1,2,3,4,5].map(i=>{const a=Math.PI/3*i+Math.PI/6;return (44*Math.cos(a)).toFixed(1)+','+(44*Math.sin(a)).toFixed(1)}).join(' ')}" fill="none" stroke="${c}" stroke-width="13" stroke-linejoin="round"/><rect x="-13" y="-13" width="26" height="26" rx="3" fill="${c}"/></svg>`;
const fmt=n=>Math.round(n).toLocaleString('fr-FR').replace(/ | /g,' ');

// ---------------- transitions on the source layer ----------------
// kind: whip | zoom | glitch | flash | burn | up | blurswap
const TR=[[41/30,'zoom',.16],[87/30,'whip',.2],[149/30,'glitch',.2],[182/30,'burn',.3],[223/30,'flash',.12],[272/30,'whip',.2],
 [319/30,'flash',.14],[339/30,'zoom',.18],[509/30,'zoom',.14],[573/30,'zoom',.14],[614/30,'up',.24],[677/30,'whip',.2],[746/30,'glitch',.2],
 [771/30,'zoom',.18],[812/30,'flash',.14],[886/30,'burn',.3],[915/30,'zoom',.14],[977/30,'blurswap',.28]];
const TRS={whip:'whs1',zoom:'whs2',glitch:'glitch',flash:'whs3',burn:'boomdeep',up:'whs2',blurswap:'boomdeep'};
const TRG={whip:1.2,zoom:.9,glitch:.55,flash:.9,burn:1.2,up:1.1,blurswap:1.3};
TR.forEach(([tc,k])=>sfx(tc-(k=='burn'||k=='blurswap'?0:.08),TRS[k],TRG[k]));
sfx(977/30-1.05,'riser2',1.0);sfx(886/30-1.05,'riser2',.7);
// emphasis punch-ins (tiny zoom so subtitles stay readable)
const PUNCH=[[3.62,.06],[4.62,.05],[8.3,.045],[13.4,.05],[16.33,.055],[16.72,.07],[23.33,.06],[28.85,.06]];
const SHK=[[182/30,16],[886/30,16],[977/30,12],[3.62,8],[16.72,10],[23.33,10]];
const v=document.getElementById('v'),vr=document.getElementById('vr'),vc=document.getElementById('vc'),vw=document.getElementById('vw');
const fl=document.getElementById('fl'),leak=document.getElementById('leak'),mbg=document.getElementById('mbg');
let curF=-1;
function srcFrame(f){f=clamp(f,0,NF-1);if(f>=971&&f<=973)f=970;if(f>=974&&f<=976)f=977;return f}
function vidFX(t){
  let s=1,x=0,y=0,r=0,mbx=0,mby=0,gl=0,fla=0,lk=0;
  for(const [tc,k,d] of TR){const u=(t-tc)/d;if(Math.abs(u)>1)continue;const e=1-Math.abs(u),ee=e*e*(3-2*e),sg=u<0?-1:1;
    if(k=='whip'){x+=(u<0?-1:1)*0.11*W*ee;s+=.24*ee;mbx+=60*ee}
    else if(k=='zoom'){s+=.16*ee;mby+=0;mbx+=0;gl+=0;fla+=.12*ee;r+=sg*1.5*ee;mbx+=8*ee;mby+=8*ee}
    else if(k=='glitch'){gl+=ee;s+=.05*ee;x+=(Math.sin(t*173)*30)*ee}
    else if(k=='flash'){fla+=.75*ee;s+=.06*ee}
    else if(k=='burn'){s+=.12*ee;lk+=ee;fla+=.25*ee}
    else if(k=='up'){y+=(u<0?-1:1)*0.10*H*ee;s+=.22*ee;mby+=55*ee}
    else if(k=='blurswap'){s+=.35*ee;mbx+=22*ee;mby+=22*ee;fla+=.55*Math.pow(ee,3);r+=sg*-3*ee;lk+=.6*ee}}
  for(const [tp,a] of PUNCH){const d=t-tp;if(d<0||d>.6)continue;s+=a*(d<.08?oC(d/.08):1-oC((d-.08)/.52))}
  for(const [ts,a] of SHK){const d=t-ts;if(d<0||d>.4)continue;const k=1-d/.4;x+=Math.sin(d*90)*a*k;y+=Math.cos(d*77)*a*k*.7}
  vw.style.transform=`translate(${x}px,${y}px) scale(${s}) rotate(${r}deg)`;
  if(mbx+mby>.5){mbg.setAttribute('stdDeviation',`${mbx.toFixed(1)} ${mby.toFixed(1)}`);v.style.filter='url(#mb)'}else v.style.filter='';
  vr.style.opacity=vc.style.opacity=(gl*.8).toFixed(3);vr.style.transform=`translateX(${gl*26}px)`;vc.style.transform=`translateX(${-gl*26}px)`;
  fl.style.opacity=clamp(fla).toFixed(3);leak.style.opacity=clamp(lk*.7).toFixed(3);
}

// ---------------- overlays ----------------
// A/B hook chips
{const a=N('div','o chip','<span class="em">📍</span> AU GABON');const b=N('div','o chip','<span class="em">🔥</span> TENDANCE <span class="gold">N°1</span>');
 sfx(.12,'popup',1);sfx(1.47,'popup',1);
 upd(t=>{life(a,t,.12,1.25,540,150,{dy:-40,float:4});life(b,t,1.47,2.8,540,150,{dy:-40,float:4})})}
// C Roblox sparkle burst
{const g=N('div','o','',fx,'width:10px;height:10px');const ps=[];for(let i=0;i<22;i++){ps.push([N('div','o em',['✨','⭐','💫'][i%3],g,'font-size:'+(40+(i*37%30))+'px'),i])}
 sfx(3.62,'shine',1.0);
 upd(t=>{const d=t-3.62;if(d<0||d>1.1){g.style.opacity=0;return}g.style.opacity=1;T(g,540,930,1,0,1);
  ps.forEach(([e,i])=>{const a=i/22*Math.PI*2+i*.3,R=oC(clamp(d/.7))*(260+(i*53%160));T(e,Math.cos(a)*R*1.5,Math.sin(a)*R*.55,lerp(.3,1,oB(clamp(d/.3))),d*90*(i%2?1:-1),clamp((1.1-d)/.35))})})}
// D "Moi" emoji
{const e=N('div','o em','🙅‍♀️',fx,'font-size:150px');sfx(4.58,'popup',1);upd(t=>life(e,t,4.58,4.94,880,330,{rr:-25}))}
// E ChatGPT marker on "1. Roblox" + sticker
{const box=N('div','o','',fx,'width:300px;height:78px;border:6px solid #f7c548;border-radius:16px;box-shadow:0 0 30px rgba(247,197,72,.7);background:rgba(247,197,72,.10)');
 const st=N('div','o chip','<span class="em">🏆</span> N°1',fx,'font-size:46px;background:#f7c548;color:#111;border:none');
 sfx(5.08,'scan',.9);sfx(5.35,'popup',1);
 upd(t=>{if(t<5.05||t>6.1){box.style.opacity=0;st.style.opacity=0;return}const f=t*30;const y=753-7.5*(f-150);
  const k=oC(P(t,5.08,.25));box.style.clipPath=`inset(0 ${100-k*100}% 0 0)`;T(box,175,y,1,0,clamp((6.07-t)/.08));
  life(st,t,5.35,6.0,500,y,{rr:-12,r:-6})})}
// G 👀  H 👦 👧
{const a=N('div','o em','👀',fx,'font-size:130px'),b=N('div','o em','👦🏾',fx,'font-size:130px'),c=N('div','o em','👧🏾',fx,'font-size:130px');
 sfx(7.0,'popup',1);sfx(8.0,'popup',1);sfx(8.3,'popup',1);
 upd(t=>{life(a,t,7.0,7.9,540,200,{float:6});life(b,t,8.0,9.0,240,230,{rr:-20,float:5});life(c,t,8.3,9.0,840,230,{rr:20,float:5})})}
// I car / J classroom
{const a=N('div','o chip','<span class="em">👦🏾</span> OU <span class="em">👧🏾</span> ?');const b=N('div','o em','🎮',fx,'font-size:140px');
 sfx(9.3,'popup',1);sfx(10.66,'popup',1);
 upd(t=>{life(a,t,9.3,10.5,540,150,{dy:-40});life(b,t,10.66,11.2,860,200,{rr:30,float:5})})}
// K défi
{const c=N('div','o card','',fx,'padding:30px 50px;display:flex;align-items:center;gap:26px');c.innerHTML='<span class="em" style="font-size:110px">🏆</span><div><div class="m vio" style="font-size:30px">objectif</div><div style="font-weight:900;font-size:70px;line-height:1">LE GRAND DÉFI</div></div>';
 sfx(11.68,'whs1',1);upd(t=>life(c,t,11.7,12.95,540,1660,{dy:160,from:.8,blur:10}))}
// L Robux counter
{const c=N('div','o card','',fx,'padding:30px 54px;display:flex;align-items:center;gap:28px');c.innerHTML=RBX(120)+'<div><div class="m gold" style="font-size:30px">tes robux</div><div class="num" style="font-weight:900;font-size:96px;line-height:1;font-variant-numeric:tabular-nums;min-width:470px">0</div></div>';
 const n=c.querySelector('.num');for(let i=0;i<10;i++)sfx(13.1+i*.13,'coin',.35+i*.03);sfx(14.45,'success',.8);
 upd(t=>{life(c,t,13.0,14.6,540,1660,{dy:160,from:.8,blur:10});const k=ioC(P(t,13.05,1.35));n.textContent=fmt(k*999999)})}
// M power meter
{const c=N('div','o card','',fx,'width:860px;padding:34px 46px');c.innerHTML='<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:22px"><div class="m" style="font-size:32px">niveau de puissance</div><div class="lv" style="font-weight:900;font-size:56px">LV 1</div></div><div class="bar"><i style="width:0;background:linear-gradient(90deg,#b98cff,#f7c548)"></i></div><div class="ems" style="position:absolute;right:30px;top:-80px;font-size:110px" ></div>';
 const bi=c.querySelector('.bar i'),lv=c.querySelector('.lv'),ems=c.querySelector('.ems');ems.className='em';ems.style.cssText+=';position:absolute;right:20px;top:-95px;font-size:120px';
 const steps=[[14.7,.2,'LV 12'],[15.4,.42,'LV 35'],[16.0,.62,'LV 60'],[16.33,.8,'LV 80'],[16.72,1,'MAX']];
 steps.forEach(([ts],i)=>sfx(ts,i==4?'impact':'click',i==4?1:1.1));sfx(16.33,'coin',.8);
 upd(t=>{life(c,t,14.6,17.05,540,1650,{dy:160,from:.8,blur:10});let w=0,l='LV 1';for(const [ts,v,lb] of steps){const k=oQ(P(t,ts,.25));if(t>=ts){l=lb}w=Math.max(w,lerp(w,v,k))}
  bi.style.width=(w*100).toFixed(1)+'%';lv.textContent=l;lv.className=l=='MAX'?'lv gold':'lv';
  ems.textContent=t>=16.72?'💪🏾':t>=16.33?'💰':'';const ke=t>=16.72?P(t,16.72,.3):P(t,16.33,.3);ems.style.transform=`scale(${t>=16.33?oB(ke):0})`})}
// N growth chart
{const c=N('div','o card','',fx,'width:760px;height:400px;padding:30px 40px');
 c.innerHTML='<div class="m green" style="font-size:32px">+ de robux ▲</div><div class="bars" style="position:absolute;left:50px;right:170px;bottom:40px;height:250px;display:flex;align-items:flex-end;gap:22px"></div><div class="ar" style="position:absolute;right:46px;bottom:60px;font-size:150px;font-weight:900;color:#33e08a;text-shadow:0 0 40px #33e08a">↗</div>';
 const bs=c.querySelector('.bars'),ar=c.querySelector('.ar');const B=[];for(let i=0;i<5;i++)B.push(N('div','','',bs,'flex:1;border-radius:12px 12px 4px 4px;background:linear-gradient(0deg,#1f9e5f,#33e08a);height:0'));
 for(let i=0;i<5;i++)sfx(17.45+i*.22,'tick',1.1);sfx(18.0,'riser',.6);sfx(18.6,'success',.7);
 upd(t=>{life(c,t,17.25,19.0,540,1640,{dy:160,from:.8,blur:10});B.forEach((b,i)=>{b.style.height=(oB(P(t,17.45+i*.22,.3))*(18+i*20)).toFixed(1)+'%'});const k=P(t,18.55,.3);ar.style.transform=`scale(${oB(k)}) translate(${-30*(1-k)}px,${30*(1-k)}px)`;ar.style.opacity=clamp(k*3)})}
// O contact card (+ end card)
function contactCard(){const c=N('div','o card','',fx,'width:900px;padding:34px 44px;display:flex;align-items:center;gap:34px');
 c.innerHTML=`<img src="a/logo.png" style="width:220px;display:block">
 <div style="display:flex;flex-direction:column;gap:16px"><div class="m gold" style="font-size:28px">archange the store</div>
 <div style="display:flex;align-items:center;gap:16px;font-weight:900;font-size:50px">${ico('whatsapp',56,'#33e08a')}+33 7 51 23 78 53</div>
 <div style="display:flex;align-items:center;gap:16px;font-weight:900;font-size:50px">${ico('instagram',56,'#ff5c8a')}@archangethestore_</div></div>`;return c}
{const c=contactCard();sfx(19.2,'whs2',1);sfx(20.0,'notif',.9);
 upd(t=>{const k=life(c,t,19.2,20.42,540,1660,{dy:180,from:.8,blur:10});if(k>=0&&t>20){const p=P(t,20,.4);c.style.transform+=` scale(${1+.06*Math.sin(p*Math.PI)})`}})}
// P/Q Instagram taps
function ripple(t0,x,y){const r=N('div','o','',fx,'width:150px;height:150px;border-radius:50%;border:7px solid #fff;box-shadow:0 0 30px rgba(255,255,255,.8)');
 const d=N('div','o','',fx,'width:70px;height:70px;border-radius:50%;background:rgba(255,255,255,.75)');sfx(t0,'click',1.3);
 upd(t=>{const q=t-t0;if(q<-.25||q>.6){r.style.opacity=d.style.opacity=0;return}
  if(q<0){T(d,x,y,lerp(1.4,1,oC(P(q,-.25,.25))),0,clamp((q+.25)*6));r.style.opacity=0;return}
  T(d,x,y,1-.3*clamp(q/.15),0,clamp(1-q/.4));T(r,x,y,lerp(.4,1.8,oC(clamp(q/.5))),0,clamp(1-q/.55))})}
sfx(20.5,'typew',.9);sfx(20.68,'typew',.9);sfx(20.86,'typew',.9);
ripple(21.18,330,262);
{const ring=N('div','o','',fx,'width:330px;height:92px;border-radius:22px;border:6px solid #f7c548;box-shadow:0 0 34px rgba(247,197,72,.8)');
 const lab=N('div','o chip','<span class="em">👆</span> ÉCRIS-NOUS ICI',fx,'font-size:42px;background:#f7c548;color:#111;border:none');sfx(21.6,'popup',1);
 upd(t=>{if(t<21.55||t>22.55){ring.style.opacity=lab.style.opacity=0;return}const k=oB(P(t,21.6,.35));T(ring,792,734,lerp(1.4,1,k)*(1+.04*Math.sin(t*14)),0,clamp((t-21.55)*8)*clamp((22.55-t)*8));
  life(lab,t,21.7,22.4,640,1170,{dy:40})})}
ripple(22.15,792,734);
// R Roblox gift card
{const c=N('div','o','',fx,'width:600px;height:370px;border-radius:34px;overflow:hidden;background:linear-gradient(135deg,#222630,#0d0f14 60%,#2a2f3a);border:3px solid rgba(255,255,255,.22);box-shadow:0 34px 80px rgba(0,0,0,.6)');
 c.innerHTML=`<div style="position:absolute;right:-60px;top:-60px;width:300px;height:300px;border-radius:50%;background:radial-gradient(#b98cff66,transparent 70%)"></div>
 <div class="m" style="position:absolute;left:40px;top:36px;font-size:26px;color:#c9a7ff">carte cadeau</div>
 <div style="position:absolute;left:40px;top:80px;font-weight:900;font-size:92px;letter-spacing:-.02em">ROBLOX</div>
 <div style="position:absolute;left:40px;bottom:36px;display:flex;align-items:center;gap:14px;font-weight:900;font-size:44px" class="gold">${RBX(58)} ROBUX</div>
 <div class="sh" style="position:absolute;top:-50%;bottom:-50%;width:140px;background:linear-gradient(90deg,transparent,rgba(255,255,255,.45),transparent);transform:rotate(20deg)"></div>`;
 const sh=c.querySelector('.sh');sfx(23.33-1.05,'riser2',.9);sfx(23.33,'boomdeep',1.1);sfx(23.55,'shine',.9);
 upd(t=>{const k=P(t,23.3,.5);if(t<23.28||t>24.95){c.style.opacity=0;return}const ko=P(t,24.65,.22);
  c.style.transform=`translate(540px,1640px) translate(-50%,-50%) perspective(1400px) rotateY(${lerp(-80,0,oC(k))+Math.sin(t*2)*6}deg) rotate(-4deg) scale(${lerp(.5,1,oB(k))*(1-.4*ko)})`;c.style.opacity=clamp(k*4)*(1-ko);
  sh.style.left=lerp(-200,800,clamp((t-23.5)/.6))+'px'})}
// S recharge loader (top, salon shot)
{const c=N('div','o card','',fx,'width:760px;padding:28px 40px');c.innerHTML='<div style="display:flex;justify-content:space-between;font-weight:900;font-size:46px;margin-bottom:18px"><span><span class="em">⚡</span> RECHARGE</span><span class="pc">0%</span></div><div class="bar"><i style="width:0;background:linear-gradient(90deg,#33e08a,#f7c548)"></i></div>';
 const bi=c.querySelector('i'),pc=c.querySelector('.pc');sfx(24.92,'popup',1);sfx(25.55,'success',.9);
 upd(t=>{life(c,t,24.9,25.68,540,230,{dy:-60,from:.8});const k=ioC(P(t,25.0,.55));bi.style.width=k*100+'%';pc.textContent=k>=1?'✓ 100%':Math.round(k*100)+'%'})}
// T floating +R$
{const C=[];for(let i=0;i<7;i++){const e=N('div','o','',fx,'display:flex;align-items:center;gap:10px;font-weight:900;font-size:60px;color:#f7c548;text-shadow:0 4px 20px rgba(0,0,0,.6)');e.innerHTML='+'+RBX(56)+' '+[100,400,800,1700,2500,4500,10000][i].toLocaleString('fr-FR').replace(/ | /g,' ');C.push(e);sfx(25.9+i*.15,'coin',.5)}
 upd(t=>C.forEach((e,i)=>{const t0=25.9+i*.15,d=t-t0;if(d<0||d>1.0){e.style.opacity=0;return}T(e,[230,820,380,700,280,860,540][i],1780-d*420,oB(clamp(d/.25)),0,clamp((1-d)/.3))}))}
// U PlayStation card
{const c=N('div','o','',fx,'width:300px;border-radius:24px;overflow:hidden;box-shadow:0 30px 70px rgba(0,0,0,.6);border:3px solid rgba(255,255,255,.3)');c.innerHTML='<img src="ps.jpg" style="width:100%;display:block">';
 sfx(28.85,'popup',1.1);sfx(28.95,'shine',.8);upd(t=>life(c,t,28.85,29.45,800,1560,{rr:25,r:8,dy:120,blur:8}))}
// V catalog chips
{const items=[[RBX(60),'ROBLOX'],['<img src="ps.jpg" style="height:66px;border-radius:8px">','PLAYSTATION'],['<img src="xbox.png" style="height:66px;border-radius:8px">','XBOX'],[ico('apple',60),'APPLE']];
 const E=items.map(([ic,l],i)=>{const e=N('div','o chip','',fx,'display:flex;align-items:center;gap:18px;font-size:46px;padding:14px 30px 14px 18px');e.innerHTML=ic+l;sfx(30.0+i*.32,'popup',1);return e});
 const lab=N('div','o m',`dispo chez archange the store`,fx,'font-size:32px;color:#f7c548;text-shadow:0 3px 14px #000');
 const pos=[[300,1520],[760,1520],[300,1660],[760,1660]];
 upd(t=>{E.forEach((e,i)=>life(e,t,30.0+i*.32,32.25,pos[i][0],pos[i][1],{dy:60,float:4}));life(lab,t,31.3,32.25,540,1780,{from:.8})})}
// W end card
{const c=contactCard();const btn=N('div','o chip','<span class="em">📩</span> COMMANDE EN DM',fx,'font-size:50px;background:linear-gradient(90deg,#b98cff,#f7c548);color:#111;border:none');
 const bell=N('div','o em','🔔',fx,'font-size:110px');
 sfx(32.75,'whs1',1);sfx(33.4,'popup',1);sfx(34.2,'notif',.9);sfx(35.6,'notif',.7);
 upd(t=>{const k=life(c,t,32.75,37.6,540,1560,{dy:200,from:.8,blur:10});life(btn,t,33.4,37.6,540,1790,{dy:60});if(t>33.6){btn.style.transform+=` scale(${1+.05*Math.sin((t-33.6)*7)})`}
  const kb=life(bell,t,34.2,37.6,930,1370,{rr:-30});if(kb>=0)bell.style.transform+=` rotate(${Math.sin((t-34.2)*24)*18*Math.max(0,1-(t-34.2)/1.2)}deg)`})}

const prog=document.getElementById('prog');
async function render(t){
  const f=srcFrame(Math.round(t*FPS));
  if(f!==curF){curF=f;const src='src/f/'+String(f).padStart(5,'0')+'.jpg';v.src=vr.src=vc.src=src;await Promise.all([v.decode(),vr.decode(),vc.decode()]).catch(()=>{})}
  vidFX(t);U.forEach(u=>u(t));prog.style.width=(t/DUR*100).toFixed(2)+'%';
}
window.render=render;window.SFXL=SFXL;
