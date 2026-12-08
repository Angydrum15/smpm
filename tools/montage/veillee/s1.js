window.PEND=[];
function stampIn(e,t,t0,r=-8){T(e,{s:t<t0?0:lerp(2.4,1,oB(P(t,t0,.28))),r,o:t<t0?0:clamp(P(t,t0,.12)*3)})}
const CLOCK=(w,col='#f4c24d')=>`<svg viewBox="-110 -110 220 220" width="${w}"><circle r="100" fill="#121218" stroke="${col}" stroke-width="8"/>${[...Array(12)].map((_,i)=>`<line x1="0" y1="-86" x2="0" y2="${i%3?-78:-70}" stroke="#fff" stroke-width="${i%3?3:6}" transform="rotate(${i*30})"/>`).join('')}<line class="hh" x1="0" y1="10" x2="0" y2="-48" stroke="#fff" stroke-width="9" stroke-linecap="round"/><line class="mm" x1="0" y1="14" x2="0" y2="-74" stroke="${col}" stroke-width="5" stroke-linecap="round"/><circle r="8" fill="${col}"/></svg>`;
function setClock(e,h,m){e.querySelector('.hh').setAttribute('transform',`rotate(${(h%12)*30+m*.5})`);e.querySelector('.mm').setAttribute('transform',`rotate(${m*6})`)}
function clockTo(e,t,ta,tb,h0,m0,h1,m1){const k=ioC(P(t,ta,tb-ta));const tot=lerp(h0*60+m0,h1*60+m1,k);setClock(e,Math.floor(tot/60),tot%60);return tot}
const hhmm=tot=>`${String(Math.floor(tot/60)%24).padStart(2,'0')}:${String(Math.floor(tot%60)).padStart(2,'0')}`;
const DIG=(txt,col='#f4c24d',fs=130)=>`<div class="h dg" style="font-family:JB;font-size:${fs}px;color:${col};text-shadow:0 0 40px ${col}88;letter-spacing:-.02em">${txt}</div>`;
// dossier "type" card
const TYPE=(n,col)=>`<div class="tag" style="background:${col};color:#0b0b10;font-size:36px">PROFIL N°${n}</div>`;
// church svg (no people)
const CHURCH=(w)=>`<svg viewBox="-160 -230 320 330" width="${w}"><defs><linearGradient id="cg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a2a3a"/><stop offset="1" stop-color="#15151f"/></linearGradient></defs>
<rect x="-30" y="-230" width="8" height="60" fill="#f4c24d" transform="translate(26 0)"/><rect x="-26" y="-212" width="40" height="8" fill="#f4c24d" transform="translate(6 0)"/>
<path d="M-40 -150 L0 -185 L40 -150 L40 -40 L-40 -40Z" fill="url(#cg)" stroke="#f4c24d" stroke-width="4"/>
<path d="M-140 -40 L0 -120 L140 -40 L140 100 L-140 100Z" fill="url(#cg)" stroke="#f4c24d" stroke-width="5"/>
${[-95,-50,50,95].map(x=>`<rect class="win" x="${x-14}" y="-10" width="28" height="50" rx="14" fill="#ffcf5a"/>`).join('')}
<path d="M-26 100 L-26 40 Q0 10 26 40 L26 100Z" fill="#ffcf5a"/><circle cx="0" cy="-130" r="14" fill="#ffcf5a" class="win"/></svg>`;
// sound waves
const WAVES=(col)=>`<svg viewBox="-100 -100 200 200" width="520">${[0,1,2].map(i=>`<circle class="wv" r="40" fill="none" stroke="${col}" stroke-width="5"/>`).join('')}</svg>`;
function wavesU(e,t,sp=1.2){e.querySelectorAll('.wv').forEach((c,i)=>{const k=((t*sp)+i/3)%1;c.setAttribute('r',30+70*k);c.style.opacity=1-k})}
// phone recording UI (no people: stage lights + bokeh)
const REC=(w,h,extra='')=>phone(w,h,`<div style="position:absolute;inset:0;background:radial-gradient(circle at 50% 30%,#4a2f12,#120c08 70%)"></div>
 ${[...Array(9)].map((_,i)=>`<div class="bk" style="position:absolute;left:${10+((i*37)%80)}%;top:${12+((i*23)%50)}%;width:${40+(i%3)*30}px;height:${40+(i%3)*30}px;border-radius:50%;background:${['#ffcf5a','#ff8a3d','#fff2c4'][i%3]};opacity:.45;filter:blur(${6+i%4*3}px)"></div>`).join('')}
 <div class="em" style="position:absolute;left:50%;top:46%;transform:translate(-50%,-50%);font-size:${w*.34}px">🎤</div>
 <div style="position:absolute;top:80px;left:30px;display:flex;align-items:center;gap:12px;font-family:JB;font-weight:700;font-size:30px"><span class="rec" style="width:24px;height:24px;border-radius:50%;background:#ff3b30;display:inline-block"></span><span class="tc">00:00</span></div>
 <div style="position:absolute;bottom:60px;left:50%;transform:translateX(-50%);width:120px;height:120px;border-radius:50%;border:8px solid #fff;display:flex;align-items:center;justify-content:center"><div class="rb" style="width:76px;height:76px;border-radius:16px;background:#ff3b30"></div></div>${extra}`);
function recU(e,t,t0,stop=1e9){const on=t>t0&&t<stop;e.querySelector('.rec').style.opacity=on?(Math.floor(t*3)%2?1:.3):.3;const sec=Math.floor((Math.min(t,stop)-t0)*9+754);e.querySelector('.tc').textContent=t<t0?'00:00':`${String(Math.floor(sec/60)).padStart(2,'0')}:${String(sec%60).padStart(2,'0')}`;e.querySelectorAll('.bk').forEach((b,i)=>b.style.transform=`translate(${Math.sin(t*.8+i)*20}px,${Math.cos(t*.6+i*2)*16}px)`)}

// 1. ACTUELLEMENT AU GABON — LA SAISON DES VEILLÉES DE PRIÈRE
scene(0,2.9,(el,s)=>{s.bg=['s2',132];
  s.k=N('div','c m',`<span style="color:#2bd97c">●</span> EN CE MOMENT AU GABON`,el,'top:400px;font-size:38px;color:#bbb');
  s.map=N('div','c',gabonSVG(280),el,'top:640px');
  s.t=N('div','c h',`LA SAISON DES<br><span class="gold">VEILLÉES</span> DE PRIÈRE`,el,'top:1000px;font-size:96px;line-height:1.0');
  s.em=N('div','c em','🙏🏾',el,'top:1200px;font-size:130px');
  sfx(.03,'boom',.9);sfx(.62,'pop',.7);sfx(1.9,'riser',.5);sfx(2.04,'impact',.9);shake(2.04,9);flash(2.04,.25);sfx(2.3,'shine',.6);
},(t,s)=>{
  slide(s.k,t,0,{dy:-40});s.map.querySelector('.gline').style.strokeDashoffset=1000*(1-oC(P(t,.05,1)));s.map.querySelector('.gfill').style.opacity=oC(P(t,.4,.5));
  const pr=s.map.querySelector('.ring');const pk=(t*1.5)%1;pr.setAttribute('r',16+40*pk);pr.style.opacity=1-pk;T(s.map,{ry:Math.sin(t*1.4)*14,rx:10,o:1,s:lerp(.7,1,oB(P(t,.05,.5)))});
  pop(s.t,t,2.02,{from:2,blur:16});pop(s.em,t,2.3,{from:0,r:-15});
},{tr:'zoom',col:'#f4c24d',ch:'01 · LA VEILLÉE',wh:false});

// 2. TOUTE LA NUIT : ON CHANTE, ON PRIE, ON LOUE
scene(2.9,6.05,(el,s)=>{s.bg=['s9',196];
  s.mo=N('div','c em','🌙',el,'top:420px;font-size:170px');
  s.t=N('div','c h',`TOUTE LA <span class="blue">NUIT</span>`,el,'top:640px;font-size:120px');
  const C=[['🎤','ON CHANTE','#f4c24d',4.04],['🙏🏾','ON PRIE','#5aa9ff',4.92],['🙌🏾','ON LOUE','#2bd97c',5.74]];
  s.C=C.map((c,i)=>{const e=N('div','c card',`<div style="display:flex;align-items:center;gap:26px;padding:22px 40px;width:640px"><span class="em" style="font-size:86px">${c[0]}</span><span class="h" style="font-size:70px;color:${c[2]}">${c[1]}</span></div>`,el,`top:${900+i*170}px`);e._t=c[3];return e});
  sfx(2.95,'whoosh2',.5);sfx(3.42,'shine',.6);C.forEach(c=>{sfx(c[3],'pop',.9)});
},(t,s)=>{pop(s.mo,t,2.95,{from:0,r:-30});T(s.mo,{y:Math.sin(t*1.5)*10,o:t>2.95?1:0,s:t>3.2?1:oB(P(t,2.95,.3))});pop(s.t,t,2.98,{dy:-60,blur:12});
  s.C.forEach((e,i)=>pop(e,t,e._t-.05,{dx:i%2?-300:300,blur:10}))},{tr:'up',col:'#5aa9ff',ch:'01 · LA VEILLÉE'});

// 3. LES ÉGLISES SONT PLEINES, LES CHORALES À FOND
scene(6.05,8.5,(el,s)=>{
  s.ch1=N('div','c',CHURCH(560),el,'top:640px');
  s.st=N('div','c tag',`COMPLET`,el,'top:620px;background:#ff3b3b;color:#fff;font-size:70px;border:5px solid #fff');
  s.t=N('div','c h',`ÉGLISES <span class="gold">PLEINES</span>`,el,'top:1000px;font-size:100px');
  s.cr=N('div','c',`<div style="display:flex;gap:14px;align-items:flex-end;height:180px">${[...Array(14)].map(()=>`<i class="eb" style="display:block;width:40px;border-radius:12px;background:linear-gradient(0deg,#ff8a3d,#ffcf5a);height:20px"></i>`).join('')}</div>`,el,'top:1170px');
  s.ct=N('div','c tag',`🎶 CHORALE · VOLUME MAX`,el,'top:1330px;background:#ff8a3d;color:#1a0a00;font-size:40px');
  sfx(6.8,'stamp',1);shake(6.8,9);sfx(7.6,'whoosh2',.5);sfx(8.24,'impact',.8);
},(t,s)=>{pop(s.ch1,t,6.1,{from:.5,dy:80});s.ch1.querySelectorAll('.win').forEach((w,i)=>w.style.opacity=.55+.45*Math.abs(Math.sin(t*3+i)));stampIn(s.st,t,6.78,-10);pop(s.t,t,6.3,{dy:50,blur:12});
  T(s.cr,{o:t>7.6?1:0});s.cr.querySelectorAll('.eb').forEach((b,i)=>b.style.height=(t<7.7?20:30+Math.abs(Math.sin(t*(6+i*.6)+i*1.3))*150*(t>8.24?1:.5))+'px');pop(s.ct,t,8.22,{from:2})},{tr:'zoom',col:'#ff8a3d',ch:'01 · LA VEILLÉE'});

// 4. LE PASTEUR A DE LA VOIX JUSQU'À 5H DU MATIN
scene(8.5,11.0,(el,s)=>{s.bg=['s5',78];
  s.t=N('div','c h',`ET LE <span class="gold">PASTEUR</span>…`,el,'top:400px;font-size:100px');
  s.mic=N('div','c em','🎤',el,'top:720px;font-size:220px');
  s.wv=N('div','c',WAVES('#f4c24d'),el,'top:720px');
  s.ck=N('div','c',CLOCK(300),el,'top:1080px');
  s.dg=N('div','c',DIG('05:00','#f4c24d',110),el,'top:1300px');
  s.tg=N('div','c tag',`JUSQU'À 5H DU MATIN 😮‍💨`,el,'top:1440px;background:#f4c24d;color:#111;font-size:42px');
  sfx(8.9,'pop',.8);sfx(9.48,'whoosh',.5);for(let i=0;i<5;i++)sfx(9.6+i*.12,'tick',.5);sfx(10.16,'impact',.9);shake(10.16,8);sfx(10.68,'popup',.8);
},(t,s)=>{pop(s.t,t,8.55,{dy:-60,blur:12});pop(s.mic,t,8.88,{from:0,r:-20});if(t>9.3)T(s.mic,{r:Math.sin(t*9)*6,o:1,s:1});T(s.wv,{o:t>9.4?1:0});wavesU(s.wv,t,1.6);
  pop(s.ck,t,9.45,{from:.5});const tot=clockTo(s.ck,t,9.5,10.16,22,0,29,0);s.dg.querySelector('.dg').textContent=hhmm(t<9.5?22*60:tot);pop(s.dg,t,9.5,{from:.6});pop(s.tg,t,10.66,{dy:40})},{tr:'left',col:'#f4c24d',ch:'01 · LA VEILLÉE'});

// 5. DANS CHAQUE VEILLÉE, LES MÊMES TYPES DE PERSONNES
scene(11.0,13.95,(el,s)=>{
  s.k=N('div','c m',`DOSSIER · VEILLÉE`,el,'top:420px;font-size:40px;color:#f4c24d');
  s.t=N('div','c h',`LES <span class="gold">MÊMES</span><br>TYPES DE PERSONNES`,el,'top:620px;font-size:92px;line-height:1.02');
  const E=['📢','💍','💤','📱'];
  s.P=E.map((e,i)=>N('div','c card',`<div style="width:330px;height:300px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px"><div class="em" style="font-size:120px;filter:blur(0)">${e}</div><div class="m" style="font-size:28px;color:#aaa">PROFIL N°${i+1}</div></div>`,el,`top:${980+Math.floor(i/2)*330}px;left:${360+(i%2)*360}px`));
  sfx(11.1,'scan',.6);sfx(12.44,'impact',.8);[0,1,2,3].forEach(i=>sfx(11.6+i*.2,'click',.8));
},(t,s)=>{slide(s.k,t,11.05,{dy:-40});pop(s.t,t,12.42,{from:2,blur:14});s.P.forEach((e,i)=>{pop(e,t,11.6+i*.2,{from:.3,r:i%2?8:-8});if(t>12.6)T(e,{y:Math.sin(t*2+i)*6,o:1,s:1})});
  if(t<12.4)T(s.t,{o:0})},{tr:'zoom',col:'#f4c24d',ch:'02 · LES PROFILS'});

// 6. CELUI QUI PRIE PLUS FORT QUE TOUT LE MONDE
scene(13.95,17.2,(el,s)=>{
  s.ty=N('div','c',TYPE(1,'#ff3b3b'),el,'top:380px');
  s.t=N('div','c h',`CELUI QUI PRIE<br><span class="red">PLUS FORT</span> 📢`,el,'top:580px;font-size:100px;line-height:1.02');
  s.mt=N('div','c card',`<div style="width:820px;padding:30px 38px;text-align:left"><div style="display:flex;justify-content:space-between;align-items:baseline"><div class="m" style="font-size:28px;color:#bbb">NIVEAU SONORE</div><div class="h mv" style="font-size:80px;font-family:JB;color:#ff3b3b">0 dB</div></div><div class="bar" style="height:34px;margin-top:16px;border-radius:17px"><i class="fill" style="width:0;background:linear-gradient(90deg,#2bd97c,#f4c24d,#ff3b3b);border-radius:17px"></i></div></div>`,el,'top:930px');
  s.d=N('div','c h',`POUR QUE <span class="gold">DIEU</span><br>L'ENTENDE BIEN`,el,'top:1180px;font-size:76px;line-height:1.02');
  sfx(14.0,'whoosh2',.5);sfx(15.28,'boom',1);shake(15.28,16);flash(15.28,.3);sfx(16.46,'shine',.7);sfx(16.5,'pop',.7);
},(t,s)=>{pop(s.ty,t,14.0,{from:0});pop(s.t,t,14.3,{dy:50,blur:12});pop(s.mt,t,14.6,{dy:60});
  const k=t<15.28?oC(P(t,14.7,.58))*.55:clamp(.55+oB(P(t,15.28,.3))*.45);const j=t>15.28?Math.sin(t*40)*.02:0;s.mt.querySelector('.fill').style.width=(clamp(k+j)*100)+'%';s.mt.querySelector('.mv').textContent=Math.round(k*120)+' dB';
  if(t>15.28)T(s.t,{x:Math.sin(t*50)*4,o:1,s:1});pop(s.d,t,16.44,{dy:50,blur:10})},{tr:'zoom',col:'#ff3b3b',ch:'02 · LES PROFILS'});

// 7. CELLE QUI DEMANDE UN MARI POUR L'ANNÉE PROCHAINE
scene(17.2,19.5,(el,s)=>{
  s.ty=N('div','c',TYPE(2,'#ff5c8a'),el,'top:380px');
  s.t=N('div','c h',`CELLE QUI DEMANDE<br>UN <span class="rose">MARI</span>`,el,'top:580px;font-size:96px;line-height:1.02');
  s.rg=N('div','c em','💍',el,'top:900px;font-size:240px');
  s.sp=N('div','c',`${[...Array(8)].map((_,i)=>`<i class="spk" style="position:absolute;left:${Math.cos(i*.785)*200}px;top:${Math.sin(i*.785)*200}px;font-style:normal;font-size:60px;color:#ffd6e4">✦</i>`).join('')}`,el,'top:900px');
  s.y=N('div','c tag',`📅 POUR L'ANNÉE PROCHAINE`,el,'top:1170px;background:#ff5c8a;color:#fff;font-size:44px');
  sfx(17.25,'whoosh',.5);sfx(18.44,'popup',1);sfx(18.48,'shine',.9);sfx(18.74,'pop',.8);
},(t,s)=>{pop(s.ty,t,17.25,{from:0});pop(s.t,t,17.5,{dy:50,blur:12});pop(s.rg,t,18.42,{from:0,r:-25});if(t>18.8)T(s.rg,{r:Math.sin(t*2)*8,y:Math.sin(t*3)*8,o:1,s:1});
  s.sp.querySelectorAll('.spk').forEach((e,i)=>{const k=((t-18.44)*1.3+i/8)%1;e.style.opacity=t>18.44?Math.sin(k*Math.PI):0;e.style.transform=`scale(${.5+k})`});pop(s.y,t,18.72,{dy:40})},{tr:'left',col:'#ff5c8a',ch:'02 · LES PROFILS'});

// 8. VENU POUR PRIER… MAIS DORT PROFONDÉMENT DÈS 1H
scene(19.5,24.35,(el,s)=>{s.bg=['s11',69];
  s.ty=N('div','c',TYPE(3,'#5aa9ff'),el,'top:380px');
  s.t=N('div','c h',`VENU POUR <span class="blue">PRIER</span> 🙏🏾`,el,'top:560px;font-size:90px');
  s.m2=N('div','c h',`MAIS…`,el,'top:700px;font-size:90px;color:#aaa');
  s.ch2=N('div','c em','🪑',el,'top:950px;font-size:260px');
  s.z=N('div','c',`${[0,1,2].map(i=>`<span class="zz h" style="position:absolute;font-size:${70+i*30}px;color:#5aa9ff">Z</span>`).join('')}`,el,'top:820px;left:640px');
  s.dp=N('div','c h blue glow',`DORT PROFONDÉMENT 💤`,el,'top:1180px;font-size:76px');
  s.hr=N('div','c tag',`🕐 DÈS 01:00 DU MATIN`,el,'top:1340px;background:#5aa9ff;color:#06121f;font-size:44px');
  sfx(19.55,'whoosh2',.5);sfx(20.8,'pop',.8);sfx(21.28,'down',.8);sfx(21.6,'thud',.9);shake(21.6,6);sfx(22.08,'whs3',.6);sfx(23.6,'tick',.9);sfx(23.72,'popup',.8);
},(t,s)=>{pop(s.ty,t,19.55,{from:0});pop(s.t,t,20.75,{dy:50,blur:12});pop(s.m2,t,21.26,{from:1.6});pop(s.ch2,t,21.55,{dy:-200});
  s.z.querySelectorAll('.zz').forEach((z,i)=>{const k=((t-22.0)*.6+i/3)%1;z.style.opacity=t>22?Math.sin(k*Math.PI):0;z.style.transform=`translate(${k*120+i*20}px,${-k*260}px) rotate(${-15+k*20}deg)`});
  pop(s.dp,t,22.06,{dy:50,blur:12});if(t>22.4)T(s.dp,{s:1+Math.sin(t*2)*.03,o:1});pop(s.hr,t,23.58,{dy:40})},{tr:'down',col:'#5aa9ff',ch:'02 · LES PROFILS'});

// 9. LE TÉLÉPHONE QUI SONNE — SONNERIE DE NTCHAM À FOND
scene(24.35,29.9,(el,s)=>{
  s.ty=N('div','c',TYPE(4,'#2bd97c'),el,'top:330px');
  s.t=N('div','c h',`SON <span class="green">TÉLÉPHONE</span> SONNE`,el,'top:480px;font-size:84px');
  s.ph=N('div','c',phone(460,760,`<div style="position:absolute;inset:0;background:linear-gradient(180deg,#1d3b2a,#0a120d)"></div>
    <div style="position:absolute;top:120px;left:0;right:0;text-align:center"><div class="m" style="font-size:22px;color:#9fd">APPEL ENTRANT…</div><div style="font-weight:800;font-size:44px;margin-top:14px">Numéro inconnu</div></div>
    <div class="em" style="position:absolute;left:50%;top:44%;transform:translate(-50%,-50%);font-size:150px">🎶</div>
    <div style="position:absolute;bottom:80px;left:0;right:0;display:flex;justify-content:space-around"><div style="width:110px;height:110px;border-radius:50%;background:#ff3b30;display:flex;align-items:center;justify-content:center;font-size:56px">✕</div><div style="width:110px;height:110px;border-radius:50%;background:#34c759;display:flex;align-items:center;justify-content:center;font-size:56px">✆</div></div>`),el,'top:960px');
  s.wv=N('div','c',WAVES('#2bd97c'),el,'top:960px');
  s.pr=N('div','c tag',`🙏🏾 EN PLEIN MOMENT DE PRIÈRE`,el,'top:1390px;background:#fff;color:#111;font-size:40px');
  s.nt=N('div','c card',`<div style="display:flex;align-items:center;gap:22px;padding:22px 36px"><span class="em" style="font-size:70px">🔊</span><div style="text-align:left"><div class="m" style="font-size:22px;color:#aaa">SONNERIE</div><div class="h" style="font-size:56px;color:#2bd97c">NTCHAM · À FOND</div></div></div>`,el,'top:1390px');
  for(let i=0;i<9;i++){sfx(26.39+i*.38,'notif',.55)}sfx(26.91,'pop',.6);sfx(28.93,'impact',.9);shake(28.93,10);sfx(29.63,'boom',.8);
},(t,s)=>{pop(s.ty,t,24.45,{from:0});pop(s.t,t,25.4,{dy:50,blur:12});
  const ring=t>26.39;T(s.ph,{y:(1-oQ(P(t,25.6,.45)))*800,x:ring?Math.sin(t*60)*7:0,r:ring?Math.sin(t*45)*3:0,o:1,s:t>29.63?1+.03*Math.sin(t*30):1});T(s.wv,{o:ring?1:0});wavesU(s.wv,t,2.2);
  pop(s.pr,t,26.89,{dy:40});if(t>28.85)T(s.pr,{o:0});pop(s.nt,t,28.9,{from:2,blur:10})},{tr:'up',col:'#2bd97c',ch:'02 · LES PROFILS'});

// 10. MAIS SURTOUT… CEUX QUI FILMENT
scene(29.9,35.4,(el,s)=>{
  s.t=N('div','c h',`MAIS SURTOUT…`,el,'top:330px;font-size:80px;color:#ccc');
  s.t2=N('div','c h',`CEUX QUI <span class="gold">FILMENT</span> 📱`,el,'top:450px;font-size:96px');
  s.ph=N('div','c',REC(480,800),el,'top:1000px');
  const L=[['LA CHORALE',32.23,-1],['LA LOUANGE',32.97,1],['LE PASTEUR',33.81,-1],['LES MOMENTS FORTS',34.67,1]];
  s.L=L.map((l,i)=>{const e=N('div','c tag',`● ${l[0]}`,el,`top:${720+i*170}px;left:${l[2]<0?250:830}px;background:${i%2?'#f4c24d':'#fff'};color:#111;font-size:36px`);e._t=l[1];e._d=l[2];return e});
  sfx(29.95,'whoosh',.5);sfx(31.49,'impact',.8);sfx(31.6,'shutter',.8);L.forEach(l=>sfx(l[1],'popup',.8));
},(t,s)=>{pop(s.t,t,29.95,{dy:-40,blur:10});pop(s.t2,t,31.0,{from:2,blur:14});T(s.ph,{y:(1-oQ(P(t,31.1,.45)))*800,r:Math.sin(t*1.3)*2,o:1,s:1});recU(s.ph,t,31.6);
  s.L.forEach(e=>pop(e,t,e._t-.04,{dx:e._d*-200,from:.6}))},{tr:'zoom',col:'#f4c24d',ch:'03 · CEUX QUI FILMENT'});

// 11. POUR LES GARDER, LES PARTAGER EN STORY, POUR LES PARENTS PAÏENS
scene(35.4,38.85,(el,s)=>{
  const R=[['💾','POUR LES GARDER','#5aa9ff',35.85],['⭕','EN STORY','#ff5c8a',36.71],['📤','AUX PARENTS PAÏENS 😅','#2bd97c',37.79]];
  s.R=R.map((r,i)=>{const e=N('div','c card',`<div style="display:flex;align-items:center;gap:26px;padding:24px 40px;width:860px"><span class="em" style="font-size:90px">${r[0]}</span><span class="h" style="font-size:60px;color:${r[2]};text-align:left;white-space:normal">${r[1]}</span><span class="ok h" style="margin-left:auto;font-size:60px;color:#2bd97c">✓</span></div>`,el,`top:${560+i*260}px`);e._t=r[3];return e});
  s.sent=N('div','c m',`ENVOYÉ ✓✓`,el,'top:1360px;font-size:40px;color:#5aa9ff');
  R.forEach(r=>{sfx(r[3],'pop',.9);sfx(r[3]+.35,'click',.6)});sfx(38.53,'notif',.8);
},(t,s)=>{s.R.forEach((e,i)=>{pop(e,t,e._t-.05,{dx:i%2?-400:400,blur:10});e.querySelector('.ok').style.opacity=t>e._t+.35?1:0});pop(s.sent,t,38.5,{dy:30})},{tr:'left',col:'#5aa9ff',ch:'03 · CEUX QUI FILMENT'});

// 12. AU PLUS BEAU MOMENT DE LA LOUANGE… « STOCKAGE SATURÉ »
scene(38.85,42.7,(el,s)=>{
  s.t=N('div','c h',`AU PLUS <span class="gold">BEAU</span> MOMENT…`,el,'top:330px;font-size:84px');
  s.ph=N('div','c',REC(500,840,`<div class="al" style="position:absolute;left:30px;right:30px;top:40%;background:rgba(240,240,245,.96);color:#111;border-radius:28px;padding:30px;text-align:center;white-space:normal;opacity:0"><div style="font-weight:800;font-size:38px">Stockage saturé</div><div style="font-size:26px;margin-top:10px;color:#444">Impossible d'enregistrer la vidéo. Libérez de l'espace.</div><div style="margin-top:20px;border-top:1px solid #ccc;padding-top:16px;color:#0a84ff;font-weight:700;font-size:30px">OK</div></div>`),el,'top:960px');
  s.x=N('div','c',xmark(560),el,'top:960px;opacity:.5');
  s.big=N('div','c h red glow',`STOCKAGE<br>SATURÉ`,el,'top:960px;font-size:150px;line-height:.95');
  sfx(38.9,'whoosh2',.5);sfx(40.4,'riser',.7);sfx(41.63,'error',1);sfx(41.63,'boom',1.1);shake(41.63,18);flash(41.63,.4);sfx(41.7,'glitch',.8);sfx(42.19,'stamp',.9);
},(t,s)=>{pop(s.t,t,38.9,{dy:-50,blur:12});T(s.ph,{y:(1-oQ(P(t,39.0,.45)))*800,o:t>42.15?lerp(1,.35,P(t,42.15,.3)):1,s:t<41.63?lerp(1,1.12,P(t,39.6,2.0)):1.12,x:t>41.63&&t<42.0?Math.sin(t*90)*12:0});recU(s.ph,t,39.0,41.63);
  const al=s.ph.querySelector('.al');al.style.opacity=t>41.63?1:0;al.style.transform=`scale(${t<41.63?.6:oB(P(t,41.63,.3))})`;s.ph.querySelector('.rb').style.background=t>41.63?'#555':'#ff3b30';
  pop(s.big,t,42.15,{from:2.4,blur:16});if(t<42.15)T(s.big,{o:0});drawX(s.x,t,42.2)},{tr:'zoom',col:'#ff3b3b',ch:'03 · CEUX QUI FILMENT'});

// 13. C'EST LÀ QU'INTERVIENT LA CARTE APPLE — TU L'AJOUTES À TON COMPTE
scene(42.7,45.4,(el,s)=>{s.bg=['s12',87];
  s.t=N('div','c h',`C'EST LÀ QU'INTERVIENT…`,el,'top:380px;font-size:76px');
  s.rays=N('div','c',`<svg viewBox="-300 -300 600 600" width="950">${[...Array(16)].map((_,i)=>`<path d="M0 0 L${Math.cos(i*Math.PI/8-.08)*300} ${Math.sin(i*Math.PI/8-.08)*300} L${Math.cos(i*Math.PI/8+.08)*300} ${Math.sin(i*Math.PI/8+.08)*300}Z" fill="#fff" opacity=".12"/>`).join('')}</svg>`,el,'top:860px');
  s.card=N('div','c',appleCard(360),el,'top:860px');
  s.lb=N('div','c h gold',`LA CARTE APPLE`,el,'top:1170px;font-size:90px');
  s.ad=N('div','c card',`<div style="display:flex;align-items:center;gap:20px;padding:20px 34px">${ico('apple',64,'#fff')}<div class="h" style="font-size:46px">AJOUTÉE À TON COMPTE <span class="green">✓</span></div></div>`,el,'top:1340px');
  sfx(42.6,'riser',.7);sfx(43.67,'boom',1.1);sfx(43.71,'shine',.8);flash(43.67,.45);shake(43.67,14);sfx(44.49,'click',.8);sfx(45.19,'success',.8);
},(t,s)=>{pop(s.t,t,42.75,{dy:-50,blur:12});T(s.rays,{r:t*25,s:t<43.67?0:oB(P(t,43.67,.4)),o:t>43.67?1:0});
  pop(s.card,t,43.6,{from:.2,r:-25,blur:16});if(t>44.0){T(s.card,{ry:Math.sin(t*1.8)*16,rx:6,o:1,s:1});s.card.firstChild.style.setProperty('--sh',(lerp(-120,140,P(t,44.0,.8)))+'%')}
  pop(s.lb,t,43.9,{from:1.8,blur:10});pop(s.ad,t,45.15,{dy:60})},{tr:'zoom',col:'#f4c24d',ch:'04 · LA CARTE APPLE'});

// 14. PLUS DE STOCKAGE iCLOUD
scene(45.4,49.6,(el,s)=>{
  s.t=N('div','c h',`NON SEULEMENT…`,el,'top:300px;font-size:84px');
  s.ph=N('div','c',phone(520,900,`<div style="position:absolute;inset:0;background:#f2f2f7"></div>
    <div style="position:absolute;top:90px;left:36px;right:36px;color:#111;text-align:left;white-space:normal">
      <div style="font-weight:800;font-size:44px">Stockage iPhone</div>
      <div style="margin-top:28px;background:#fff;border-radius:22px;padding:24px">
        <div style="display:flex;justify-content:space-between;font-weight:700;font-size:28px"><span>iCloud</span><span class="gb">5 Go / 5 Go</span></div>
        <div style="height:24px;border-radius:12px;background:#e5e5ea;margin-top:14px;overflow:hidden"><div class="sb" style="height:100%;width:100%;background:#ff3b30;border-radius:12px"></div></div>
        <div class="al" style="margin-top:16px;font-weight:700;font-size:26px;color:#ff3b30">⚠️ Stockage saturé</div></div>
      <div class="up" style="margin-top:28px;background:#fff;border-radius:22px;padding:24px;display:flex;align-items:center;gap:20px">${ico('icloud',84,'#3693f3')}<div><div style="font-weight:800;font-size:34px">iCloud+</div><div style="font-size:26px;color:#666">Plus de stockage</div></div><div class="ok" style="margin-left:auto;width:64px;height:64px;border-radius:50%;background:#34c759;color:#fff;font-size:40px;font-weight:900;display:flex;align-items:center;justify-content:center">✓</div></div>
    </div>`),el,'top:940px');
  s.tg=N('div','tag c',`PLUS DE STOCKAGE iCLOUD`,el,'top:1490px;background:#3693f3;color:#fff;font-size:40px');
  sfx(45.45,'whoosh',.6);sfx(48.15,'click',.8);sfx(48.45,'success',.9);sfx(48.5,'shine',.6);
},(t,s)=>{pop(s.t,t,46.42,{dy:-50,blur:12});T(s.ph,{y:(1-oQ(P(t,45.5,.45)))*700,ry:Math.sin(t*1.4)*7,o:1,s:1});
  const k=oC(P(t,48.45,.5));const sb=s.ph.querySelector('.sb');sb.style.width=lerp(100,22,k)+'%';sb.style.background=t>48.45?'#34c759':'#ff3b30';
  s.ph.querySelector('.gb').textContent=t>48.45?'iCloud+ ✓':'5 Go / 5 Go';const al=s.ph.querySelector('.al');al.textContent=t>48.45?'✓ Espace libéré':'⚠️ Stockage saturé';al.style.color=t>48.45?'#34c759':'#ff3b30';
  const up=s.ph.querySelector('.up');up.style.opacity=t>48.15?1:0;up.style.transform=`scale(${t<48.15?.6:oB(P(t,48.15,.3))})`;s.ph.querySelector('.ok').style.transform=`scale(${t<48.45?0:oB(P(t,48.45,.3))})`;
  pop(s.tg,t,48.5,{dy:40})},{tr:'up',col:'#3693f3',ch:'04 · LA CARTE APPLE'});

// 15. SNAPCHAT+ ET APPLE MUSIC — TES LOUANGES EN HAUTE QUALITÉ
scene(49.6,55.1,(el,s)=>{
  s.t=N('div','c h',`MAIS AUSSI<br>T'ABONNER À…`,el,'top:360px;font-size:80px;line-height:1.02');
  const tileI=(inner,lbl,col)=>`<div style="width:260px;height:260px;border-radius:62px;overflow:hidden;box-shadow:0 26px 60px rgba(0,0,0,.6),0 0 0 3px rgba(255,255,255,.12);display:flex;align-items:center;justify-content:center;position:relative">${inner}</div><div class="h" style="font-size:36px;margin-top:16px;color:${col}">${lbl}</div>`;
  const img=f=>`<img src="a/${f}" style="width:100%;height:100%;object-fit:cover">`;
  const D=[[tileI(img('snapplus.jpg'),'SNAPCHAT+','#fffc00'),51.28,330,800],[tileI(img('applemusic.png'),'APPLE MUSIC','#fa2d48'),52.38,750,800]];
  s.D=D.map((d,i)=>{const e=N('div','c',d[0],el,`top:${d[3]}px;left:${d[2]}px`);e._t=d[1];return e});
  s.eq=N('div','c',`<div style="display:flex;gap:16px;align-items:flex-end;height:150px">${[...Array(12)].map(()=>`<i class="eb" style="display:block;width:44px;border-radius:12px;background:linear-gradient(0deg,#fa2d48,#ff8aa0);height:20px"></i>`).join('')}</div>`,el,'top:1130px');
  s.hq=N('div','tag c',`🎧 TES LOUANGES EN HAUTE QUALITÉ`,el,'top:1300px;background:#fa2d48;color:#fff;font-size:40px');
  sfx(49.65,'whoosh',.5);D.forEach(d=>{sfx(d[1],'popup',.9);sfx(d[1]+.03,'click',.5)});sfx(53.6,'whs3',.6);sfx(54.42,'shine',.9);sfx(54.45,'pop',.7);
},(t,s)=>{pop(s.t,t,49.65,{dy:-50,blur:12});s.D.forEach((e,i)=>{pop(e,t,e._t-.05,{from:0,dy:-120,r:(i%2?12:-12)});if(t>e._t+.4)T(e,{y:Math.sin(t*2.5+i*1.7)*9,o:1,r:Math.sin(t*1.5+i)*3})});
  T(s.eq,{o:t>53.5?1:0});s.eq.querySelectorAll('.eb').forEach((b,i)=>b.style.height=(t<53.6?20:30+Math.abs(Math.sin(t*(5+i*.7)+i*1.3))*120)+'px');pop(s.hq,t,54.4,{from:2})},{tr:'spin',col:'#a07cff',ch:'04 · LA CARTE APPLE'});
