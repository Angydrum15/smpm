
window.PEND=[];
const CRATE=(w,col='#c8202a')=>{let caps='';for(let r=0;r<3;r++)for(let c=0;c<4;c++)caps+=`<rect x="${22+c*40}" y="${8+r*9}" width="22" height="30" rx="5" fill="#3b2a12"/><circle cx="${33+c*40}" cy="${8+r*9}" r="9" fill="#e6e6ea" stroke="#999" stroke-width="2"/>`;
  return `<svg viewBox="0 0 200 150" width="${w}">${caps}<path d="M8 40 H192 L184 146 H16 Z" fill="${col}" stroke="#7a0f15" stroke-width="4" stroke-linejoin="round"/><rect x="70" y="56" width="60" height="18" rx="9" fill="#7a0f15"/><path d="M28 92 H172 M24 120 H176" stroke="#9a141c" stroke-width="5"/></svg>`};
const PHOTO=(src,w,lbl)=>`<div style="background:#f4f1ea;padding:14px 14px ${lbl?54:14}px;border-radius:8px;box-shadow:0 30px 70px rgba(0,0,0,.65);position:relative"><img src="${src}" style="width:${w}px;display:block;border-radius:3px">${lbl?`<div class="m" style="position:absolute;left:0;right:0;bottom:14px;font-size:24px;color:#333;text-align:center;letter-spacing:.1em">${lbl}</div>`:''}</div>`;
function stampIn(e,t,t0,r=-8){T(e,{s:t<t0?0:lerp(2.4,1,oB(P(t,t0,.28))),r,o:t<t0?0:clamp(P(t,t0,.12)*3)})}
function confetti(el,n=30){return [...Array(n)].map((_,i)=>N('div','',``,el,`position:absolute;left:${(i*37)%1080}px;top:300px;width:16px;height:26px;border-radius:3px;background:${['#f4c24d','#ff5c8a','#5aa9ff','#2bd97c'][i%4]}`))}
function confU(C,t,t0){C.forEach((c,i)=>{const d=t-t0;if(d<0){c.style.opacity=0;return}c.style.opacity=clamp(2.5-d);c.style.transform=`translate(${Math.sin(i*7+d*3)*60}px,${d*(500+(i%5)*120)-100}px) rotate(${d*(200+i*20)}deg)`})}

// 1. AU GABON, UNE TRADITION D'ANNIVERSAIRE
scene(0,3.99,(el,s)=>{s.bg=['s2',132];
  s.k=N('div','c m',`<span style="color:#2bd97c">●</span> AU GABON`,el,'top:400px;font-size:40px;color:#bbb');
  s.map=N('div','c',gabonSVG(300),el,'top:620px');
  s.t=N('div','c h',`UNE <span class="gold">TRADITION</span><br>D'ANNIVERSAIRE 🎂`,el,'top:900px;font-size:92px;line-height:1.02');
  s.w=N('div','c',`<div style="display:flex;align-items:center;gap:20px"><span class="em" style="font-size:90px">🌍</span><div class="h" style="font-size:44px;text-align:left;color:#ddd">QUE LE MONDE ENTIER<br>NE COMPRENDRAIT <span class="red">PAS</span></div><span class="h" style="font-size:110px;color:#ff3b3b">?</span></div>`,el,'top:1190px');
  sfx(.03,'boom',1);sfx(.24,'pop',.6);sfx(1.21,'stamp',.8);shake(1.21,10);sfx(1.6,'shine',.5);sfx(2.4,'whoosh2',.5);sfx(3.14,'popup',.7);sfx(3.6,'pop',.7);
},(t,s)=>{
  slide(s.k,t,0,{dy:-40});s.map.querySelector('.gline').style.strokeDashoffset=1000*(1-oC(P(t,.05,1)));s.map.querySelector('.gfill').style.opacity=oC(P(t,.4,.5));
  const pr=s.map.querySelector('.ring');const pk=(t*1.5)%1;pr.setAttribute('r',16+40*pk);pr.style.opacity=1-pk;T(s.map,{ry:Math.sin(t*1.4)*14,rx:10,o:1,s:lerp(.7,1,oB(P(t,.05,.5)))});
  pop(s.t,t,1.2,{from:2,blur:16});pop(s.w,t,2.4,{dy:60,blur:10});
},{tr:'zoom',col:'#f4c24d',ch:'01 · LA TRADITION',wh:false});

// 2. AILLEURS : PARFUM, MONTRE, VÊTEMENT
scene(3.99,8.72,(el,s)=>{
  s.a1=N('div','c h',`AILLEURS…`,el,'top:410px;font-size:100px;color:#ddd');
  s.u=N('div','c m',`QUAND C'EST TON ANNIVERSAIRE, ON T'OFFRE :`,el,'top:560px;font-size:32px;color:#aaa');
  const perf=`<svg viewBox="0 0 100 130" width="130"><rect x="38" y="6" width="24" height="20" rx="4" fill="#d9b25a"/><rect x="44" y="26" width="12" height="12" fill="#bbb"/><rect x="14" y="38" width="72" height="86" rx="18" fill="rgba(255,180,210,.75)" stroke="#fff" stroke-width="4"/><rect x="28" y="68" width="44" height="26" rx="6" fill="#fff" opacity=".85"/></svg>`;
  const G=[[perf,'UN PARFUM','#ff5c8a',7.0],['<span style="font-size:120px">⌚</span>','UNE MONTRE','#5aa9ff',7.74],['<span style="font-size:120px">👕</span>','UN VÊTEMENT','#2bd97c',8.26]];
  s.G=G.map((g,i)=>{const e=N('div','c card',`<div style="width:270px;height:330px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px">${g[0]}<div class="h" style="font-size:36px;color:${g[2]}">${g[1]}</div></div>`,el,`top:900px;left:${210+i*330}px`);e._t=g[3];return e});
  s.r=N('div','c',`<div style="display:flex;gap:12px">${'🎀🎀🎀'.split('').filter(x=>x.trim()).map(x=>`<span style="font-size:60px">${x}</span>`).join('')}</div>`,el,'top:1170px');
  sfx(3.99,'whoosh',.5);sfx(5.4,'popup',.6);[7.0,7.74,8.26].forEach(x=>{sfx(x,'pop',.9);sfx(x+.03,'click',.5)});
},(t,s)=>{
  pop(s.a1,t,4.0,{from:1.6,blur:12});slide(s.u,t,5.3,{dy:30});s.G.forEach((e,i)=>{pop(e,t,e._t-.05,{from:0,dy:-150,r:(i-1)*12});if(t>e._t+.35)T(e,{y:Math.sin(t*2.5+i)*8,o:1})});T(s.r,{o:0});
},{tr:'left',col:'#ff5c8a',ch:'01 · LA TRADITION'});

// 3. CHEZ NOUS ? UN CASIER DE BIÈRE
scene(8.72,10.92,(el,s)=>{
  s.c=N('div','c h',`CHEZ NOUS ?`,el,'top:430px;font-size:110px');
  s.o=N('div','c h',`ON T'OFFRE…`,el,'top:600px;font-size:80px;color:#ddd');
  s.cr=N('div','c',CRATE(560),el,'top:900px');
  s.t=N('div','c h glow',`UN CASIER DE BIÈRE`,el,'top:1220px;font-size:92px;color:#f4c24d');
  sfx(8.72,'impact',.7);sfx(9.6,'whoosh2',.5);sfx(9.4,'riser',.6);sfx(10.02,'boom',1.2);shake(10.02,22);flash(10.02,.4);sfx(10.46,'stamp',.6);
},(t,s)=>{
  pop(s.c,t,8.75,{from:1.8,blur:14});pop(s.o,t,9.6,{dy:40});
  const k=P(t,9.85,.3);T(s.cr,{y:t<9.85?-1400:lerp(-1400,0,oB(k)),r:(1-oC(k))*-15,s:1,o:t>9.85?1:0});if(t>10.2)T(s.cr,{s:1+.03*Math.sin(t*6),o:1});
  pop(s.t,t,10.3,{from:2,blur:16});
},{tr:'zoom',col:'#f4c24d',ch:'02 · LE CASIER'});

// 4. TOUT LE MONDE TROUVE ÇA NORMAL (photo)
scene(10.92,12.46,(el,s)=>{
  s.t=N('div','c h',`ET TOUT LE MONDE<br>TROUVE ÇA…`,el,'top:420px;font-size:84px;line-height:1.02');
  s.ph=N('div','c',PHOTO('img/ceremonie.jpg',820),el,'top:860px');
  s.st=N('div','c stR',`NORMAL ✓`,el,'top:1170px;font-size:84px;color:#2bd97c;border:8px solid #2bd97c;padding:10px 30px;border-radius:16px;font-family:JB;font-weight:700;background:rgba(0,0,0,.55)');
  sfx(10.92,'whoosh',.5);sfx(11.2,'shutter',.9);sfx(12.02,'stamp',1);shake(12.02,12);
},(t,s)=>{
  pop(s.t,t,10.95,{dy:-50,blur:12});pop(s.ph,t,11.15,{from:1.4,r:-6,rr:-2,blur:12});stampIn(s.st,t,12.02,-8);
},{tr:'up',col:'#2bd97c',ch:'02 · LE CASIER'});

// 5. TU OUVRES LA PORTE — TON AMI AVEC LE CASIER
scene(12.46,17.0,(el,s)=>{
  s.t=N('div','c h',`TU OUVRES LA <span class="gold">PORTE</span>…`,el,'top:400px;font-size:84px');
  s.fr=N('div','c',`<div style="position:relative;width:520px;height:760px;border:14px solid #5a3a22;border-bottom:none;border-radius:10px 10px 0 0;background:linear-gradient(180deg,#f6c76a,#e09a3c);overflow:hidden">
    <svg viewBox="0 0 200 300" width="492" style="position:absolute;left:0;bottom:0"><circle cx="100" cy="98" r="34" fill="#141418"/><path d="M30 300 Q32 150 100 140 Q168 150 170 300Z" fill="#141418"/></svg>
    <div class="cr" style="position:absolute;left:250px;top:120px;transform:rotate(-10deg)">${CRATE(240)}</div>
    <div class="dr" style="position:absolute;inset:0;background:linear-gradient(90deg,#7b4a28,#6a3e20);transform-origin:0 50%;border-right:6px solid #4a2a14"><div style="position:absolute;right:40px;top:380px;width:26px;height:26px;border-radius:50%;background:#e6c25a"></div><div style="position:absolute;left:60px;right:60px;top:70px;height:240px;border:6px solid #5a3418;border-radius:8px"></div><div style="position:absolute;left:60px;right:60px;top:380px;height:300px;border:6px solid #5a3418;border-radius:8px"></div></div></div>`,el,'top:930px');
  s.bu=N('div','c',`<div style="background:linear-gradient(135deg,#f4c24d,#ff9a3c);color:#111;padding:24px 34px;border-radius:36px 36px 36px 8px;font-weight:900;font-size:50px;box-shadow:0 20px 50px rgba(0,0,0,.5);white-space:nowrap">« JOYEUX ANNIV', MON FRÈRE ! » 🎉</div>`,el,'top:1290px');
  s.C=confetti(el,30);
  sfx(12.46,'whoosh2',.5);sfx(12.9,'click',.9);sfx(13.0,'whs3',.8);sfx(13.55,'popup',.6);sfx(14.38,'impact',.6);sfx(15.44,'pop',.9);sfx(15.5,'confetti',.8);sfx(15.79,'success',.6);
},(t,s)=>{
  pop(s.t,t,12.5,{dy:-50,blur:12});pop(s.fr,t,12.55,{dy:300,from:.9});
  const dk=oC(P(t,13.0,.6));s.fr.querySelector('.dr').style.transform=`perspective(1200px) rotateY(${-dk*100}deg)`;
  const cr=s.fr.querySelector('.cr');cr.style.transform=`rotate(-10deg) translateY(${Math.sin(t*4)*6}px)`;
  pop(s.bu,t,15.44,{from:.4,dy:40});confU(s.C,t,15.44);
},{tr:'zoom',col:'#f4c24d',ch:'02 · LE CASIER'});

// 6. UN DEUXIÈME… PUIS UN TROISIÈME
scene(17.0,20.25,(el,s)=>{
  s.ct=N('div','c h',`<span class="cv" style="font-family:JB;color:#f4c24d">1</span> CASIER`,el,'top:430px;font-size:110px');
  s.cs=[0,1,2].map(i=>N('div','c',CRATE(380),el,`top:${1180-i*230}px`));
  s.lb=N('div','c h',`UN DEUXIÈME…`,el,'top:1380px;font-size:60px;color:#ddd');
  sfx(17.01,'popup',.7);sfx(17.13,'impact',.9);shake(17.13,10);sfx(19.0,'popup',.7);sfx(19.54,'impact',1);sfx(19.56,'boom',.6);shake(19.54,14);
},(t,s)=>{
  T(s.cs[0],{o:1,s:1,y:Math.sin(t*3)*3});
  [[17.13,1],[19.54,2]].forEach(([x,i])=>{const k=P(t,x-.15,.3);T(s.cs[i],{y:t<x-.15?-1500:lerp(-1500,0,oB(k)),r:(1-oC(k))*(i%2?12:-12),o:t>x-.15?1:0,s:1})});
  const n=t<17.13?1:t<19.54?2:3;s.ct.querySelector('.cv').textContent=n;s.ct.lastChild.textContent=n>1?' CASIERS':' CASIER';T(s.ct,{s:1+.15*Math.exp(-(t-(n==2?17.13:n==3?19.54:17))*8),o:1});
  s.lb.textContent=t<19.0?'UN DEUXIÈME…':'PUIS UN TROISIÈME !';pop(s.lb,t,17.05,{dy:30});
},{tr:'up',col:'#f4c24d',ch:'03 · LA SOIRÉE'});

// 7. À LA FIN DE LA SOIRÉE : 5 CASIERS
scene(20.25,22.87,(el,s)=>{s.bg=['s1',127];
  s.t=N('div','c h',`À LA FIN DE LA <span class="blue">SOIRÉE</span> 🌙`,el,'top:430px;font-size:80px');
  s.cs=[...Array(5)].map((_,i)=>N('div','c',CRATE(230),el,`top:${880+(i>2?180:0)}px;left:${i>2?400+(i-3)*280:260+i*280}px`));
  s.n=N('div','c h glow',`5 CASIERS`,el,'top:1300px;font-size:120px;color:#f4c24d;font-family:JB');
  sfx(20.3,'whoosh',.5);for(let i=0;i<5;i++)sfx(21.3+i*.12,'pop',.5);sfx(21.94,'boom',1);shake(21.94,14);flash(21.94,.3);
},(t,s)=>{
  pop(s.t,t,20.3,{dy:-50,blur:12});s.cs.forEach((c,i)=>pop(c,t,21.3+i*.12,{from:0,dy:-200,r:(i%2?10:-10)}));pop(s.n,t,21.94,{from:2.4,blur:18});
},{tr:'zoom',col:'#5aa9ff',ch:'03 · LA SOIRÉE'});

// 8. LE PLUS DRÔLE : CEUX QUI LES ONT OFFERTS LES ONT BUS
scene(22.87,26.18,(el,s)=>{
  s.t=N('div','c h',`ET LE PLUS <span class="red">DRÔLE</span> 😂`,el,'top:420px;font-size:96px');
  s.loop=N('div','c',`<svg viewBox="-220 -160 440 320" width="760"><path class="lp" d="M-150 0 A150 110 0 1 1 150 0 A150 110 0 1 1 -150 0" fill="none" stroke="#f4c24d" stroke-width="10" stroke-dasharray="26 18" pathLength="100"/><g class="ar"><path d="M0 -12 L22 0 L0 12Z" fill="#f4c24d"/></g></svg>`,el,'top:820px');
  s.g1=N('div','c card',`<div style="padding:20px 26px;text-align:center"><div style="font-size:70px">🎁</div><div class="h" style="font-size:34px">OFFERT PAR…</div></div>`,el,'top:820px;left:250px');
  s.g2=N('div','c card',`<div style="padding:20px 26px;text-align:center"><div style="font-size:70px">🔁</div><div class="h" style="font-size:34px">…BU PAR EUX</div></div>`,el,'top:820px;left:830px');
  s.cr=N('div','c',CRATE(170),el,'top:820px');
  s.st=N('div','c stR',`RETOUR À L'ENVOYEUR`,el,'top:1180px;font-size:52px;font-family:JB;font-weight:700;color:#ff3b3b;border:7px solid #ff3b3b;padding:10px 26px;border-radius:14px');
  sfx(22.87,'impact',.7);sfx(23.29,'pop',.6);sfx(24.28,'whs1',.8);sfx(25.19,'popup',.7);sfx(25.87,'stamp',1);shake(25.87,12);
},(t,s)=>{
  pop(s.t,t,22.9,{from:1.8,blur:14});pop(s.loop,t,23.7,{from:.6});pop(s.g1,t,24.2,{dx:-300,from:.8});pop(s.g2,t,25.1,{dx:300,from:.8});
  const a=(t-24.0)*2.2;const x=Math.cos(a)*150*(1),y=Math.sin(a)*110;T(s.cr,{x:x*760/440,y:y*760/440,r:Math.sin(a)*10,o:t>24.0?1:0,s:1});
  s.loop.querySelector('.lp').style.strokeDashoffset=-t*40;stampIn(s.st,t,25.87,-6);
},{tr:'spin',col:'#ff3b3b',ch:'03 · LA SOIRÉE'});

// 9. LE LENDEMAIN MATIN : IL NE RESTE RIEN
scene(26.18,30.78,(el,s)=>{
  s.t=N('div','c h',`LE LENDEMAIN MATIN ☀️`,el,'top:410px;font-size:80px');
  s.r=N('div','c h',`IL NE RESTE <span class="red">RIEN</span>.`,el,'top:560px;font-size:80px');
  s.ph=N('div','c',PHOTO('img/vides.jpg',600,'PIÈCE N°1 · BOUTEILLES VIDES'),el,'top:960px');
  s.fl=N('div','c h',`DES SOUVENIRS FLOUS…`,el,'top:1290px;font-size:66px;color:#ddd');
  sfx(26.18,'whoosh',.5);sfx(27.77,'down',.7);sfx(28.5,'shutter',.9);sfx(28.69,'thud',.6);sfx(29.84,'whs3',.7);
},(t,s)=>{
  pop(s.t,t,26.2,{dy:-50,blur:12});pop(s.r,t,27.6,{from:1.6,blur:12});pop(s.ph,t,28.45,{from:1.4,r:7,rr:3,blur:12});
  pop(s.fl,t,29.8,{dy:30});if(t>30.0){const b=4+3*Math.sin(t*5);s.fl.style.filter=`blur(${b}px)`;s.fl.style.transform+=` translateX(${Math.sin(t*3)*14}px)`}
},{tr:'left',col:'#ff9a3c',ch:'04 · LE LENDEMAIN'});

// 10. ET DES PHOTOS SUR TON TÉLÉPHONE
scene(30.78,32.29,(el,s)=>{
  let g='';const cols=['#f4c24d','#ff5c8a','#5aa9ff','#2bd97c','#a07cff','#ff9a3c'];for(let i=0;i<15;i++)g+=`<div class="gi" style="display:inline-block;width:120px;height:120px;margin:5px;border-radius:12px;background:linear-gradient(${(i*53)%360}deg,${cols[i%6]},${cols[(i+3)%6]}66);filter:blur(${i%3?2:0}px);transform:scale(0)"></div>`;
  s.ph=N('div','c',phone(520,900,`<div style="position:absolute;inset:0;background:#000"></div><div style="position:absolute;top:60px;left:30px;right:30px;display:flex;justify-content:space-between;align-items:baseline"><div class="h" style="font-size:42px">Photos</div><div class="m" style="font-size:22px;color:#f4c24d">HIER · 23:47</div></div><div style="position:absolute;top:130px;left:16px;right:16px;line-height:0;white-space:normal;text-align:left">${g}</div>`),el,'top:860px');
  s.t=N('div','c h',`📸 ET DES <span class="blue">PHOTOS</span>`,el,'top:330px;font-size:80px');
  sfx(30.78,'whoosh2',.5);sfx(31.05,'shutter',.9);for(let i=0;i<6;i++)sfx(31.2+i*.05,'pop2',.2);
},(t,s)=>{
  pop(s.t,t,30.8,{dy:-40,blur:10});T(s.ph,{s:1,y:(1-oQ(P(t,30.78,.4)))*600,o:t>30.78?1:0,ry:Math.sin(t*1.5)*6});
  [...s.ph.querySelectorAll('.gi')].forEach((e,i)=>e.style.transform=`scale(${t<31.1+i*.03?0:oB(P(t,31.1+i*.03,.25))})`);
},{tr:'up',col:'#5aa9ff',ch:'04 · LE LENDEMAIN'});

// 11. ON NE VA PAS CHANGER LA TRADITION
scene(32.29,35.21,(el,s)=>{
  s.t=N('div','c h',`BON… ON NE VA PAS<br>CHANGER LA <span class="gold">TRADITION</span>`,el,'top:430px;font-size:76px;line-height:1.05');
  s.cr=N('div','c',CRATE(420),el,'top:860px');
  s.cw=N('div','c em',`👑`,el,'top:670px;font-size:130px');
  s.r=N('div','c h',`LE CASIER RESTERA<br>TOUJOURS LE <span class="gold">CASIER</span>`,el,'top:1200px;font-size:70px;line-height:1.05');
  sfx(32.29,'whoosh',.5);sfx(33.55,'popup',.7);sfx(34.1,'riser',.4);sfx(34.86,'impact',.9);shake(34.86,10);sfx(34.9,'shine',.6);
},(t,s)=>{
  pop(s.t,t,32.3,{dy:-50,blur:12});pop(s.cr,t,33.4,{from:.4,dy:100});if(t>33.8)T(s.cr,{y:Math.sin(t*3)*6,o:1});pop(s.cw,t,34.6,{from:0,dy:-200,r:-20});pop(s.r,t,34.1,{dy:50,blur:10});
},{tr:'zoom',col:'#f4c24d',ch:'04 · LE LENDEMAIN'});

// 12. QUELQUE CHOSE EN PLUS, QUI DURE PLUS LONGTEMPS
scene(35.21,40.7,(el,s)=>{
  s.t=N('div','c h',`MAIS SI CETTE ANNÉE…`,el,'top:410px;font-size:80px');
  s.p=N('div','c',`<div style="display:flex;align-items:center;gap:24px">${CRATE(220)}<div class="h" style="font-size:120px;color:#2bd97c">+</div><div style="width:200px;height:200px;border-radius:40px;border:5px dashed rgba(255,255,255,.4);display:flex;align-items:center;justify-content:center;font-size:110px">🎁</div></div>`,el,'top:690px');
  s.ep=N('div','c h',`QUELQUE CHOSE <span class="green">EN PLUS</span>`,el,'top:900px;font-size:76px');
  s.tl=N('div','c card',`<div style="width:860px;padding:28px 36px;text-align:left"><div style="display:flex;align-items:center;gap:20px"><div class="m" style="width:200px;font-size:24px;color:#aaa">UNE SOIRÉE</div><div style="flex:1;height:28px;background:rgba(255,255,255,.06);border-radius:14px;overflow:hidden"><i class="b1" style="display:block;height:100%;width:0;background:#ff9a3c;border-radius:14px"></i></div><div class="m" style="font-size:22px;color:#ff9a3c">1 NUIT</div></div><div style="display:flex;align-items:center;gap:20px;margin-top:20px"><div class="m" style="width:200px;font-size:24px;color:#aaa">TON CADEAU</div><div style="flex:1;height:28px;background:rgba(255,255,255,.06);border-radius:14px;overflow:hidden"><i class="b2" style="display:block;height:100%;width:0;background:linear-gradient(90deg,#2bd97c88,#2bd97c);border-radius:14px"></i></div><div class="m" style="font-size:22px;color:#2bd97c">∞</div></div></div>`,el,'top:1170px');
  sfx(35.21,'whoosh',.5);sfx(36.66,'popup',.7);sfx(37.03,'pop',.8);sfx(38.46,'whoosh2',.5);sfx(39.07,'riser',.4);sfx(39.53,'success',.6);
},(t,s)=>{
  pop(s.t,t,35.25,{dy:-50,blur:12});pop(s.p,t,36.6,{from:.5});pop(s.ep,t,37.03,{from:1.6,blur:12});pop(s.tl,t,38.4,{dy:100});
  s.tl.querySelector('.b1').style.width=(14*oC(P(t,38.7,.4)))+'%';s.tl.querySelector('.b2').style.width=(100*oC(P(t,39.1,.9)))+'%';
},{tr:'left',col:'#2bd97c',ch:'05 · LA CARTE APPLE'});

// 13. LA CARTE APPLE — LA PERSONNE CHOISIT
scene(40.7,43.6,(el,s)=>{s.bg=['s12',87];
  s.t=N('div','c h',`LA CARTE <span class="gold">APPLE</span>`,el,'top:400px;font-size:110px');
  s.rays=N('div','c',`<svg viewBox="-300 -300 600 600" width="950">${[...Array(16)].map((_,i)=>`<path d="M0 0 L${Math.cos(i*Math.PI/8-.08)*300} ${Math.sin(i*Math.PI/8-.08)*300} L${Math.cos(i*Math.PI/8+.08)*300} ${Math.sin(i*Math.PI/8+.08)*300}Z" fill="#fff" opacity=".12"/>`).join('')}</svg>`,el,'top:860px');
  s.card=N('div','c',appleCard(380),el,'top:860px');
  s.ch_=N('div','tag c',`ELLE CHOISIT CE QU'ELLE VEUT ✓`,el,'top:1270px;background:#f4c24d;color:#111');
  sfx(39.9,'riser',.8);sfx(40.95,'boom',1.1);sfx(40.99,'shine',.8);flash(40.95,.5);shake(40.95,16);sfx(42.59,'pop',.8);
},(t,s)=>{
  pop(s.t,t,40.8,{from:2,blur:16});T(s.rays,{r:t*25,s:t<40.95?0:oB(P(t,40.95,.4)),o:t>40.95?1:0});
  pop(s.card,t,40.8,{from:.2,r:-25,blur:16});if(t>41.2){T(s.card,{ry:Math.sin(t*1.8)*16,rx:6,o:1,s:1});s.card.firstChild.style.setProperty('--sh',(lerp(-120,140,P(t,41.1,.8)))+'%')}
  pop(s.ch_,t,42.55,{from:2});
},{tr:'zoom',col:'#f4c24d',ch:'05 · LA CARTE APPLE'});

// 14. iCLOUD, APPLE MUSIC, SNAPCHAT+, CAPCUT PRO
scene(43.6,49.53,(el,s)=>{
  s.t=N('div','c h',`AVEC ELLE, ON PEUT…`,el,'top:380px;font-size:80px');
  const tileI=(inner,lbl,col)=>`<div style="width:240px;height:240px;border-radius:58px;overflow:hidden;box-shadow:0 26px 60px rgba(0,0,0,.6),0 0 0 3px rgba(255,255,255,.12);display:flex;align-items:center;justify-content:center;position:relative">${inner}</div><div class="h" style="font-size:34px;margin-top:16px;color:${col}">${lbl}</div>`;
  const img=f=>`<img src="a/${f}" style="width:100%;height:100%;object-fit:cover">`;
  const D=[[tileI(`<div style="position:absolute;inset:0;background:linear-gradient(180deg,#fff,#dfe8f5)"></div><div style="position:relative">${ico('icloud',160,'#3693f3')}</div>`,'iCLOUD','#9cc8ff'),44.64],[tileI(img('applemusic.png'),'APPLE MUSIC','#ff4e6b'),46.76],[tileI(img('snapplus.jpg'),'SNAPCHAT+','#fffc00'),47.55],[tileI(img('capcut.jpg'),'CAPCUT PRO','#fff'),48.11]];
  s.D=D.map((d,i)=>{const e=N('div','c',d[0],el,`top:${720+Math.floor(i/2)*380}px;left:${330+(i%2)*420}px`);e._t=d[1];return e});
  s.more=N('div','tag c',`+ BIEN D'AUTRES`,el,'top:1460px;background:#f4c24d;color:#111');
  sfx(43.6,'whoosh',.5);D.forEach(d=>{sfx(d[1],'popup',.9);sfx(d[1]+.03,'click',.5)});sfx(48.74,'pop',.7);
},(t,s)=>{
  pop(s.t,t,43.65,{dy:-50,blur:12});s.D.forEach((e,i)=>{pop(e,t,e._t-.05,{from:0,dy:-120,r:(i%2?12:-12)});if(t>e._t+.4)T(e,{y:Math.sin(t*2.5+i*1.7)*9,o:1,r:Math.sin(t*1.5+i)*3})});pop(s.more,t,48.7,{from:2});
},{tr:'spin',col:'#a07cff',ch:'05 · LA CARTE APPLE'});

// 15. UN CADEAU QU'ELLE UTILISERA BIEN APRÈS LA FÊTE
scene(49.53,52.88,(el,s)=>{
  s.t=N('div','c h',`UN <span class="gold">CADEAU</span> QUI DURE`,el,'top:450px;font-size:96px');
  const S=[['🎂','LA FÊTE','#ff5c8a'],['📅','1 MOIS APRÈS','#5aa9ff'],['🗓️','3 MOIS APRÈS','#2bd97c']];
  s.S=S.map((v,i)=>N('div','c card',`<div style="width:270px;padding:26px 0;text-align:center"><div style="font-size:80px">${v[0]}</div><div class="h" style="font-size:30px;color:${v[2]};margin-top:10px">${v[1]}</div><div class="m ok" style="font-size:26px;color:#2bd97c;margin-top:8px">ENCORE UTILISÉ ✓</div></div>`,el,`top:860px;left:${210+i*330}px`));
  s.ln=N('div','c',`<div style="width:800px;height:6px;border-radius:3px;background:linear-gradient(90deg,#ff5c8a,#5aa9ff,#2bd97c)"></div>`,el,'top:1100px');
  sfx(49.53,'impact',.7);[50.4,51.0,51.7].forEach(x=>sfx(x,'popup',.7));sfx(52.29,'success',.7);
},(t,s)=>{
  pop(s.t,t,49.6,{from:1.8,blur:14});[50.4,51.0,51.7].forEach((x,i)=>pop(s.S[i],t,x,{dy:120,from:.7}));
  s.S[0].querySelector('.ok').style.opacity=0;s.ln.firstChild.style.width=(800*oC(P(t,50.5,1.6)))+'px';T(s.ln,{o:1});
},{tr:'up',col:'#2bd97c',ch:'05 · LA CARTE APPLE'});
