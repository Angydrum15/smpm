// ---------- background, HUD, captions, render ----------
const DUR=96.5;
const interp=(x,xs,ys)=>{if(x<=xs[0])return ys[0];for(let i=1;i<xs.length;i++){if(x<=xs[i]){const k=(x-xs[i-1])/(xs[i]-xs[i-1]||1);return ys[i-1]+k*(ys[i]-ys[i-1])}}return ys[ys.length-1]};
const N2O=t=>interp(t,WARP.n,WARP.o),O2N=t=>interp(t,WARP.o,WARP.n);
const tint=document.getElementById('tint');
const hud=document.getElementById('hud');
hud.innerHTML=`<div class="m" style="position:absolute;left:64px;top:152px;font-size:22px;color:#5b5b62;font-weight:500;letter-spacing:.16em">DOSSIER · LES DRAMAS</div>
<div class="m" style="position:absolute;right:64px;top:152px;font-size:22px;color:#5b5b62;font-weight:500;letter-spacing:.16em"><span id="rec" style="color:#ff3b3b">●</span> DÉCEMBRE 2026</div>
<div class="m" style="position:absolute;left:64px;top:200px;font-size:27px;color:#cfcfd4;font-weight:500;letter-spacing:.18em"><span id="chd" style="display:inline-block;width:14px;height:14px;margin-right:14px;vertical-align:2px"></span><span id="chl"></span></div>
<div style="position:absolute;left:64px;right:64px;top:250px;height:2px;background:rgba(255,255,255,.08)"><i id="prg" style="display:block;height:100%;width:0"></i></div>`;
const chl=document.getElementById('chl'),chd=document.getElementById('chd'),prg=document.getElementById('prg'),rec=document.getElementById('rec');
const grain=document.getElementById('grain'),fl=document.getElementById('fl'),root=document.getElementById('root');
// captions
const cap=document.getElementById('cap');
const KW=[[/gabon|airtel|money|joué|whatsapp|débloquer|simple|libreville|tranquillement/i,'#2bd97c'],[/télénovelas|k-dramas|mini-dramas|apple|archange|store|carte|milliardaire|dramas|référence|suite|saison/i,'#f4c24d'],[/humiliée|venger|arrêter|s'arrêtent|important|pièces|abonnement|changé|moment\./i,'#ff3b3b'],[/icloud|iphone|stockage|music|snapchat|instagram|commentaire|tiktok|vertical|téléphone/i,'#5aa9ff'],[/oppa|amour|pluie|parapluie|serveuse|série|matin|dramawave|reelshort|wetv|curiosité/i,'#ff5c8a']];
const G=[];{let cur=[];WW.forEach((w,i)=>{cur.push(w);const txt=cur.map(x=>x.w).join(' ');const brk=/[.,!?…:»]$/.test(w.w)||cur.length>=3||txt.length>17;if(brk||i==WW.length-1){G.push(cur);cur=[]}});}
G.forEach((g,i)=>{g.s=g[0].s;g.e=i<G.length-1?Math.min(G[i+1][0].s,g[g.length-1].e+.6):g[g.length-1].e+.5;g.html=g.map(w=>{const c=(KW.find(k=>k[0].test(w.w))||[])[1];return [w.w.replace(/[«»"]/g,'').trim(),c]})});
let lastG=-1;
function caption(t){let gi=-1;for(let i=0;i<G.length;i++){if(t>=G[i].s-0.03&&t<G[i].e){gi=i;break}}
  if(gi<0||t>94.3){cap.style.opacity=0;return}cap.style.opacity=1;const g=G[gi];
  if(gi!==lastG){cap.innerHTML=g.html.map(h=>`<span>${h[0]}</span>`).join(' ');lastG=gi}
  const sp=cap.children;
  g.forEach((w,j)=>{const on=t>=w.s-0.02;const act=on&&(j==g.length-1||t<g[j+1].s);const c=g.html[j][1];const e=sp[j];if(!e)return;
    const k=P(t,w.s-.02,.14);e.style.color=c||'#fff';e.style.opacity=on?clamp(k*1.5):0;if(c)e.style.textShadow=`0 0 28px ${c}66,0 4px 30px rgba(0,0,0,.9)`;else e.style.textShadow='';
    e.style.transform=`translateY(${(1-oC(k))*22}px) scale(${on?lerp(.7,1,oB(k))*(act?1+.1*Math.exp(-(t-w.s)*7):1):.7}) rotate(${act?(j%2?1.2:-1.2)*Math.exp(-(t-w.s)*6):0}deg)`})}
// keyword punches + chapter glitches
const KWT=[];G.forEach(g=>g.forEach((w,j)=>{if(g.html[j][1])KWT.push(w.s)}));
const KS=['tick','blip','pop2','click'];KWT.forEach((tn,i)=>{const to=N2O(tn);if(!SFXL.some(x=>Math.abs(x[0]-to)<.12))sfx(to,KS[i%4],.32)});
const CHG=[];SC.forEach((s,i)=>{if(i&&s.ch!==SC[i-1].ch){CHG.push(s.a);sfx(s.a+.02,'glitch',.45);sfx(s.a-.5,'riser',.25)}});
const WH=SC.map(s=>s.a);
// punch from SFX
const PUNCH={boom:.06,impact:.045,stamp:.05,slash:.03,pop:.018,pop2:.018,thud:.02,success:.02};
const bgv=document.getElementById('bgv');let bgSrc='',ftSrc='';
function render(tn){const t=N2O(tn);
  // background
  let col='#f4c24d';for(const s of SC){if(t>=s.a)col=s.col}
  tint.style.background=`radial-gradient(circle at 50% 42%, ${col}55 0%, ${col}22 30%, transparent 62%)`;tint.style.transform=`scale(${1+.03*Math.sin(t*.8)})`;
  // scenes
  let ch='';
  for(const s of SC){const vis=t>=s.a-0.001&&t<s.b+0.0;s.el.style.display=vis?'':'none';if(vis){sceneT(s,t);s.upd(t,s);ch=s.ch||ch}}
  const cc=(SC.find(s=>t>=s.a&&t<s.b)||SC[0]).col;chl.textContent=ch.replace(/^(\d+) · /,'$1 · ');chd.style.background=cc;prg.style.background=cc;prg.style.width=(clamp(tn/94.3)*100)+'%';rec.style.opacity=Math.floor(t*2)%2?0.25:1;
  caption(tn);
  let bs=null;for(const s of SC){if(s.bg&&t>=s.a&&t<s.b)bs=s}
  let pr=null;
  if(bs){const fi=Math.min(bs.bg[1],Math.floor((t-bs.a)*30)%bs.bg[1]+1);const src=`a/bg/${bs.bg[0]}/${String(fi).padStart(4,'0')}.jpg`;
    const ki=clamp((t-bs.a)/.3),ko=clamp((bs.b-t)/.25);bgv.style.opacity=.36*Math.min(ki,ko);
    bgv.style.filter='brightness(.55) saturate(.8) blur(1.5px)';bgv.style.transform=`scale(${1.04+.05*(t-bs.a)/(bs.b-bs.a)})`;
    if(src!==bgSrc){bgSrc=src;bgv.src=src;pr=bgv.decode().catch(()=>{})}}
  else bgv.style.opacity=0;
  let fs=null;for(const s of SC){if(s.ft&&t>=s.a&&t<s.b)fs=s}
  const ftd=document.getElementById('ft'),ftv=document.getElementById('ftv');
  if(fs){const [nm,n,sp=1,off=0]=fs.ft;const tt=fs.frz&&t>fs.frz?fs.frz:t;const idx=Math.floor(off+(tt-fs.a)*30*sp);const m=2*n-2;const ii=idx%m;const fi=(ii<n?ii:m-ii)+1;
    const src=`clips/${nm}/${String(fi).padStart(4,'0')}.jpg`;const ki=clamp((t-fs.a)/.18),ko=clamp((fs.b-t)/.12);ftd.style.opacity=Math.min(ki,ko);
    const fz=fs.frz&&t>fs.frz?P(t,fs.frz,.3):0;
    ftv.style.transform=`scale(${1.05+.07*(t-fs.a)/(fs.b-fs.a)+.06*oC(fz)})`;ftv.style.filter=fz>0?`grayscale(${fz}) brightness(${.85-.25*fz}) contrast(1.15)`:'brightness(.88) saturate(1.12) contrast(1.06)';
    if(src!==ftSrc){ftSrc=src;ftv.src=src;const q=ftv.decode().catch(()=>{});pr=pr?Promise.all([pr,q]):q}}
  else ftd.style.opacity=0;
  // punch, shake, flash
  let pz=0;for(const [ts,ty,g] of SFXL){const d=t-ts;if(d>=0&&d<.5&&PUNCH[ty])pz+=PUNCH[ty]*g*Math.exp(-d*9)}
  let sx=0,sy=0;for(const [ts,a] of SHK){const d=t-ts;if(d>=0&&d<.45){const e=Math.exp(-d*9)*a;sx+=Math.sin(d*90)*e;sy+=Math.cos(d*75)*e}}
  for(const kt of KWT){const d=tn-kt;if(d>=0&&d<.4)pz+=.022*Math.exp(-d*10)}
  const breathe=1+.012*Math.sin(t*1.7);const dr=Math.sin(t*.9)*.6,dx=Math.sin(t*.7)*10,dy=Math.cos(t*.6)*8;
  let rgb=0;for(const c of CHG){const d=t-c;if(d>=-.05&&d<.22)rgb=Math.max(rgb,1-Math.abs(d)/.22)}
  stage.style.transform=`translate(${sx+dx}px,${sy+dy}px) scale(${(breathe+pz)*.76}) rotate(${dr}deg)`;stage.style.transformOrigin='540px 425px';
  stage.style.filter=rgb>0.02?`drop-shadow(${10*rgb}px 0 0 rgba(255,40,60,.75)) drop-shadow(${-10*rgb}px 0 0 rgba(40,180,255,.75))`:'';
  let wk=-1;for(const a of WH){const d=t-a;if(d>=-.08&&d<.3)wk=(d+.08)/.38}
  const whip=document.getElementById('whip');if(wk>=0){whip.style.opacity=Math.sin(Math.PI*wk);whip.style.transform=`translateX(${wk*2300}px) skewX(-18deg)`}else whip.style.opacity=0;
  const leak=document.getElementById('leak');let lk=0;for(const c of CHG){const d=t-c;if(d>=0&&d<.8)lk=Math.max(lk,Math.sin(Math.PI*d/.8))}
  leak.style.opacity=lk*.35;leak.style.background=`radial-gradient(circle at ${20+60*((t*.37)%1)}% 30%, rgba(255,150,60,.9), transparent 55%)`;
  let fa=0;for(const [ts,a] of FL){const d=t-ts;if(d>=0&&d<.3)fa=Math.max(fa,a*(1-d/.3))}fl.style.opacity=fa;
  grain.style.backgroundImage=`url(a/g${Math.floor(t*30)%6}.png)`;
  const PD=(window.PEND||[]).splice(0);if(PD.length)return Promise.all([pr,...PD]);
  return pr;
}
window.render=render;window.SFXL=SFXL;window.DUR=DUR;
render(0);
