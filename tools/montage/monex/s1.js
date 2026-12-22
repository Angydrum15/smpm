const C1='01 · LE RETOUR',C2="02 · L'HISTOIRE",C3='03 · LA BIÈRE',C4='04 · LE KONGOSSA',C5='05 · ARCHANGE THE STORE',C6='06 · LES CARTES',C7='07 · CONTACT',C8='08 · À TOI';
const PLANE=w=>`<svg viewBox="-60 -60 120 120" width="${w}"><path d="M-50 4 L-8 2 L10 -40 L20 -40 L12 2 L40 2 Q54 2 54 8 Q54 14 40 14 L12 14 L20 52 L10 52 L-8 14 L-50 12 L-56 24 L-62 24 L-58 8 L-62 -8 L-56 -8Z" fill="#fff" transform="rotate(-20) translate(0,-8)"/></svg>`;
const BOT=(w,lbl)=>`<svg viewBox="0 0 80 260" width="${w}"><defs><linearGradient id="bg${lbl}" x1="0" x2="1"><stop offset="0" stop-color="#5a3208"/><stop offset=".45" stop-color="#a8640f"/><stop offset="1" stop-color="#4a2905"/></linearGradient></defs><rect x="30" y="0" width="20" height="14" rx="3" fill="#d9d9de"/><path d="M31 14 H49 V60 Q49 74 64 92 Q72 104 72 120 V246 Q72 258 60 258 H20 Q8 258 8 246 V120 Q8 104 16 92 Q31 74 31 60Z" fill="url(#bg${lbl})"/><rect x="8" y="140" width="64" height="62" fill="#f4c24d"/><text x="40" y="178" font-size="14" font-weight="900" text-anchor="middle" fill="#7a1a10" font-family="Inter Tight">${lbl}</text>${[...Array(9)].map((_,i)=>`<circle cx="${14+(i*23)%54}" cy="${110+(i*41)%140}" r="${1.6+(i%3)}" fill="rgba(255,255,255,.75)"/>`).join('')}<path d="M16 100 V240" stroke="rgba(255,255,255,.35)" stroke-width="5" stroke-linecap="round"/></svg>`;
const LOCK=w=>`<svg viewBox="-60 -90 120 160" width="${w}"><path class="sh" d="M-32 -10 L-32 -40 Q-32 -76 0 -76 Q32 -76 32 -40 L32 -10" fill="none" stroke="#fff" stroke-width="14"/><rect x="-50" y="-14" width="100" height="80" rx="16" fill="#f4c24d"/><circle cy="18" r="11" fill="#111"/><rect x="-4" y="20" width="8" height="24" rx="3" fill="#111"/></svg>`;
const STOR=(lbl,col)=>`<div style="width:860px;padding:28px 36px;text-align:left"><div style="display:flex;align-items:center;gap:18px">${ico('icloud',70,'#3693f3')}<div class="h" style="font-size:44px">${lbl}</div><div class="h sv" style="margin-left:auto;font-size:44px;font-family:JB;color:${col}">0 %</div></div><div class="bar" style="height:30px;margin-top:16px;border-radius:15px"><i class="fill" style="width:0;background:${col};border-radius:15px"></i></div></div>`;
function bar(s,pct,col){const f=s.querySelector('.fill'),v=s.querySelector('.sv');f.style.width=pct+'%';f.style.background=col;v.textContent=Math.round(pct)+' %';v.style.color=col}
const GAUGE=`<div style="width:860px;padding:26px 36px;text-align:left"><div style="display:flex;justify-content:space-between;align-items:baseline"><div class="m" style="font-size:28px;color:#bbb">NIVEAU DE KONGOSSA</div><div class="h sv" style="font-size:56px;font-family:JB;color:#f4c24d">0 %</div></div><div class="bar" style="height:30px;margin-top:14px;border-radius:15px"><i class="fill" style="width:0;border-radius:15px"></i></div></div>`;
function gauge(e,v){const c=v>85?'#ff3b3b':v>60?'#ff9a3b':'#f4c24d';e.querySelector('.fill').style.width=v+'%';e.querySelector('.fill').style.background=c;const sv=e.querySelector('.sv');sv.textContent=Math.round(v)+' %';sv.style.color=c}
const PIN=(w,col='#ff3b3b')=>`<svg viewBox="-30 -40 60 80" width="${w}"><path d="M0 38 Q-28 4 -28 -12 A28 28 0 1 1 28 -12 Q28 4 0 38Z" fill="${col}"/><circle cy="-12" r="11" fill="#fff"/></svg>`;

// 1. UN BON BOUT DE TEMPS HORS DU GABON
scene(0,2.0,(el,s)=>{s.ft=['s6',153];
  s.k=N('div','c m',`<span style="color:#2bd97c">●</span> UN BON BOUT DE TEMPS`,el,'top:420px;font-size:42px;color:#ddd');
  s.t=N('div','c h',`HORS DU <span class="green">GABON</span>`,el,'top:580px;font-size:120px');
  s.pl=N('div','c',PLANE(160),el,'top:800px');
  sfx(.03,'boom',.9);sfx(.2,'whoosh2',.6);sfx(1.46,'pop',.8);
},(t,s)=>{slide(s.k,t,.05,{dy:-40});pop(s.t,t,1.44,{from:1.8,blur:14});const k=P(t,.2,1.7);T(s.pl,{x:lerp(-700,700,ioC(k)),y:lerp(100,-100,k),o:t>.2?1:0})},{tr:'zoom',col:'#2bd97c',ch:C1,wh:false});

// 2. EN RENTRANT — MON EX — LA PLUS BELLE FILLE DU QUARTIER
scene(2.0,6.6,(el,s)=>{s.ft=['s17',193];
  s.r=N('div','c m',`✈️ EN RENTRANT, J'APPRENDS QUE…`,el,'top:400px;font-size:40px;color:#ddd');
  s.ex=N('div','c',`<div style="text-align:center"><div class="em" style="font-size:150px">💔</div><div class="h rose glow" style="font-size:150px;line-height:1">MON EX</div></div>`,el,'top:760px');
  s.q=N('div','c card',`<div style="padding:26px 40px;width:860px"><div class="m" style="font-size:28px;color:#f4c24d">👑 À L'ÉPOQUE</div><div class="h" style="font-size:58px;margin-top:6px">LA PLUS BELLE FILLE<br>DU QUARTIER</div></div>`,el,'top:1180px');
  sfx(2.06,'whoosh',.5);sfx(3.74,'impact',1);sfx(3.78,'pop2',.6);shake(3.74,8);sfx(4.66,'shine',.7);sfx(5.3,'pop',.8);
},(t,s)=>{slide(s.r,t,2.08,{dy:-40});pop(s.ex,t,3.72,{from:.3,blur:14});pop(s.q,t,4.64,{dy:80,from:.9})},{tr:'up',col:'#ff5c8a',ch:C1});

// 3. EST DEVENUE BRAQUEUSE — UNE NDOSS
scene(6.6,9.8,(el,s)=>{s.ft=['s1',127];s.frz=7.18;
  s.t=N('div','c h',`EST DEVENUE…`,el,'top:480px;font-size:110px');
  s.br=N('div','c',`<div style="border:12px solid #ff3b3b;border-radius:20px;padding:10px 40px"><div class="h" style="font-size:120px;color:#ff3b3b">BRAQUEUSE</div></div>`,el,'top:780px');
  s.cq=N('div','c m',`COMME ON DIT AU QUARTIER…`,el,'top:1000px;font-size:38px;color:#ddd');
  s.nd=N('div','c',`<div style="text-align:center"><div class="tag" style="display:inline-block;background:#fff;color:#111;font-size:32px">📖 ARGOT DU QUARTIER</div><div class="h gold glow" style="font-size:170px;line-height:1;margin-top:14px">UNE NDOSS</div></div>`,el,'top:1240px');
  sfx(6.7,'pop',.7);sfx(7.16,'stamp',1.2);sfx(7.18,'thud',1);shake(7.16,16);flash(7.16,.3);sfx(7.9,'pop2',.6);sfx(9.18,'boom',1);sfx(9.22,'shine',.7);flash(9.18,.35);
},(t,s)=>{pop(s.t,t,6.68,{dy:-50,blur:12});stampIn(s.br,t,7.14,-6);slide(s.cq,t,7.88,{dy:30});pop(s.nd,t,9.16,{from:.3,blur:16})},{tr:'zoom',col:'#ff3b3b',ch:C1});

// 4a. JE VOUS RACONTE L'HISTOIRE — IL Y A QUELQUES TEMPS
scene(9.8,11.9,(el,s)=>{s.ft=['s3',150];
  s.t=N('div','c h',`JE VOUS RACONTE<br><span class="gold">L'HISTOIRE</span> 📖`,el,'top:600px;font-size:104px;line-height:1');
  s.q=N('div','c tag',`⏳ IL Y A QUELQUES TEMPS…`,el,'top:1000px;background:#f4c24d;color:#111;font-size:44px');
  sfx(9.86,'whoosh',.6);sfx(10.28,'paper',.8);sfx(10.96,'pop2',.8);
},(t,s)=>{pop(s.t,t,9.86,{from:1.6,blur:12});pop(s.q,t,10.94,{dy:40})},{tr:'zoom',col:'#f4c24d',ch:C2});

// 4b. RENDRE VISITE À MES ANCIENS AMIS DU QUARTIER
scene(11.9,15.75,(el,s)=>{s.ft=['s9',196];
  s.t=N('div','c h',`RENDRE <span class="green">VISITE</span>`,el,'top:450px;font-size:110px');
  s.p=N('div','c',PIN(150,'#2bd97c'),el,'top:760px');
  s.am=N('div','c card',`<div style="padding:26px 44px;width:860px"><div class="m" style="font-size:28px;color:#2bd97c">🏘️ MON ANCIEN QUARTIER</div><div class="h" style="font-size:62px;margin-top:6px">MES ANCIENS AMIS</div></div>`,el,'top:1080px');
  sfx(12.3,'pop',.7);sfx(12.76,'pop2',.8);sfx(13.6,'thud',.8);sfx(14.6,'pop',.6);
},(t,s)=>{pop(s.t,t,12.28,{dy:-50,blur:12});T(s.p,{y:t<12.9?-900:lerp(-900,0,oB(P(t,12.9,.45))),o:t>12.9?1:0,s:1});pop(s.am,t,13.6,{dy:80,from:.9})},{tr:'left',col:'#2bd97c',ch:C2});

// 5. J'AI CROISÉ UN AVEC QUI J'ÉTAIS TRÈS PROCHE — ON A DISCUTÉ
scene(15.75,18.9,(el,s)=>{s.ft=['s19',141];
  s.t=N('div','c h',`J'AI CROISÉ UN POTE…`,el,'top:450px;font-size:92px');
  s.hs=N('div','c em',`🤝`,el,'top:760px;font-size:220px');
  s.pr=N('div','c tag',`TRÈS PROCHE À L'ÉPOQUE`,el,'top:960px;background:#2bd97c;color:#04150b;font-size:44px');
  s.b1=N('div','c',bubble('Ça fait longtemps !','l','#2a2a33'),el,'top:1170px;left:440px');
  s.b2=N('div','c',bubble('Tu deviens quoi ?','r','#0a84ff'),el,'top:1330px;left:640px');
  sfx(15.84,'pop',.7);sfx(16.62,'impact',.8);sfx(17.46,'pop2',.8);sfx(18.06,'notif',.7);sfx(18.4,'notif',.6);
},(t,s)=>{pop(s.t,t,15.82,{dy:-50,blur:12});pop(s.hs,t,16.6,{from:0,r:-20});pop(s.pr,t,17.44,{dy:40});pop(s.b1,t,18.02,{from:.4,dx:-200});pop(s.b2,t,18.36,{from:.4,dx:200})},{tr:'zoom',col:'#2bd97c',ch:C2});

// 6. JE L'AI INVITÉ PRENDRE UNE BIÈRE ET MANGER — ROND-POINT DE NZENG-AYONG
scene(18.9,23.0,(el,s)=>{s.ft=['s16',139];
  s.t=N('div','c h',`JE L'INVITE…`,el,'top:420px;font-size:100px');
  s.L=[['🍺','UNE BIÈRE',20.48],['🍽️','MANGER UN MORCEAU',21.0]].map((r,i)=>{const e=N('div','c card',`<div style="display:flex;align-items:center;gap:24px;padding:20px 40px;width:760px"><span class="em" style="font-size:80px">${r[0]}</span><div class="h" style="font-size:56px">${r[1]}</div></div>`,el,`top:${640+i*170}px`);e._t=r[2];return e});
  s.loc=N('div','c',`<div style="display:flex;align-items:center;gap:18px;background:#fff;color:#111;border-radius:26px;padding:20px 36px;box-shadow:0 20px 60px rgba(0,0,0,.5)">${PIN(70)}<div style="text-align:left"><div class="m" style="font-size:24px;color:#777">ROND-POINT DE</div><div class="h" style="font-size:66px;color:#111">NZENG-AYONG</div></div></div>`,el,'top:1180px');
  sfx(19.84,'pop',.7);sfx(20.48,'pop2',.9);sfx(21.0,'pop2',.9);sfx(21.74,'stamp',.9);sfx(22.24,'success',.7);
},(t,s)=>{pop(s.t,t,19.8,{dy:-50,blur:12});s.L.forEach((e,i)=>pop(e,t,e._t-.05,{dx:i?700:-700,from:.9,blur:10}));pop(s.loc,t,21.72,{from:1.8,blur:10})},{tr:'zoom',col:'#ff3b3b',ch:C2});

// 7. UN BON PETIT COIN — ON COMMANDE NOS PLATS ET NOS BOISSONS
scene(23.0,26.35,(el,s)=>{s.ft=['s1',127,.8,40];
  s.t=N('div','c h',`UN BON <span class="gold">PETIT COIN</span>`,el,'top:430px;font-size:96px');
  s.r=N('div','c',`<div style="width:700px;background:#f7f5ef;color:#111;border-radius:16px;padding:34px 40px;text-align:left;box-shadow:0 40px 100px rgba(0,0,0,.6);font-family:JB"><div style="font-weight:700;font-size:30px;text-align:center;letter-spacing:.2em">COMMANDE</div><div style="border-top:3px dashed #bbb;margin:18px 0"></div>
    <div class="l1" style="display:flex;justify-content:space-between;font-weight:700;font-size:40px;opacity:0"><span>🍽️ PLATS</span><span>x2</span></div>
    <div class="l2" style="display:flex;justify-content:space-between;font-weight:700;font-size:40px;margin-top:14px;opacity:0"><span>🍺 BOISSONS</span><span>x2</span></div>
    <div style="border-top:3px dashed #bbb;margin:18px 0"></div><div style="font-weight:700;font-size:26px;text-align:center;color:#777">TABLE 4 · NZENG-AYONG</div></div>`,el,'top:960px');
  sfx(23.62,'pop',.7);sfx(24.9,'paper',.9);sfx(25.4,'key',.7);sfx(25.86,'key',.7);
},(t,s)=>{pop(s.t,t,23.6,{dy:-50,blur:12});pop(s.r,t,24.9,{dy:400,from:.9,r:-4});s.r.querySelector('.l1').style.opacity=t>25.4?1:0;s.r.querySelector('.l2').style.opacity=t>25.86?1:0},{tr:'up',col:'#f4c24d',ch:C3});

// 8. LES BOISSONS SONT ARRIVÉES — BIEN GLACÉES
scene(26.35,28.98,(el,s)=>{s.bg=['s3',150];
  s.t=N('div','c h',`LES BOISSONS<br>SONT ARRIVÉES`,el,'top:430px;font-size:96px;line-height:1');
  s.b1=N('div','c',BOT(150,'BIÈRE'),el,'top:880px;left:440px');
  s.b2=N('div','c',BOT(150,'BIÈRE'),el,'top:880px;left:640px');
  s.fr=N('div','c',``,el,'top:880px;width:600px;height:500px;border-radius:40px;background:radial-gradient(circle,rgba(160,210,255,.35),transparent 70%);opacity:0');
  s.g=N('div','c h blue glow',`BIEN GLACÉES ❄️`,el,'top:1260px;font-size:96px');
  sfx(26.4,'pop',.6);sfx(27.0,'thud',.9);sfx(27.2,'thud',.8);sfx(28.46,'shine',1);flash(28.46,.3);
},(t,s)=>{pop(s.t,t,26.38,{dy:-50,blur:12});pop(s.b1,t,26.98,{dy:-600,from:1});pop(s.b2,t,27.18,{dy:-600,from:1});T(s.fr,{o:t>28.46?.9:0,s:1});pop(s.g,t,28.44,{from:1.8,blur:10})},{tr:'zoom',col:'#5aa9ff',ch:C3});

// 9. MON AMI A COMMENCÉ À ME RACONTER LES HISTOIRES DU QUARTIER — DURANT MON ABSENCE
scene(28.98,33.95,(el,s)=>{s.ft=['s19',141,1,40];
  s.t=N('div','c h',`ET LÀ, IL COMMENCE<br>À <span class="gold">RACONTER</span>…`,el,'top:400px;font-size:86px;line-height:1');
  s.h=N('div','c tag',`🏘️ LES HISTOIRES DU QUARTIER`,el,'top:620px;background:#f4c24d;color:#111;font-size:42px');
  const B=[['Le fils du voisin a…',30.9,-140,800],['Tu connais la fille de…',31.5,160,960],['Pendant ton absence…',32.4,-120,1120],['Et tout…',33.6,140,1280]];
  s.B=B.map((b,i)=>{const e=N('div','c',bubble(b[0],i%2?'r':'l',i%2?'#0a84ff':'#2a2a33'),el,`top:${b[3]}px;left:${540+b[2]}px`);e._t=b[1];return e});
  sfx(29.04,'pop',.6);sfx(30.76,'pop2',.8);B.forEach(b=>sfx(b[1],'notif',.6));
},(t,s)=>{pop(s.t,t,29.02,{dy:-50,blur:12});pop(s.h,t,30.74,{dy:30});s.B.forEach((e,i)=>pop(e,t,e._t,{from:.4,dx:i%2?200:-200}))},{tr:'left',col:'#f4c24d',ch:C4});

// 10. LE PLAT EST ARRIVÉ — LE MEC EST MONTÉ D'UN CRAN
scene(33.95,37.42,(el,s)=>{s.bg=['s1',127];
  s.t=N('div','c h',`LE PLAT ARRIVE 🍽️`,el,'top:450px;font-size:96px');
  s.c=N('div','c h red glow',`IL MONTE D'UN CRAN`,el,'top:760px;font-size:90px');
  s.g=N('div','c card',GAUGE,el,'top:1080px');
  sfx(34.86,'pop',.8);sfx(35.4,'pop2',.5);sfx(36.0,'riser',.6);sfx(36.9,'impact',1);shake(36.9,12);flash(36.9,.25);
},(t,s)=>{pop(s.t,t,34.82,{dy:-50,blur:12});stampIn(s.c,t,36.88,-3);pop(s.g,t,35.3,{dy:60});gauge(s.g,t<36.9?lerp(20,40,clamp((t-35.4)/1.4)):lerp(40,75,oB(P(t,36.9,.4))))},{tr:'zoom',col:'#ff3b3b',ch:C4});

// 11. LES SECRETS LES PLUS INTIMES DES GENS DU MAPANE
scene(37.42,41.58,(el,s)=>{s.ft=['s17',193,.8,60];
  s.t=N('div','c h',`IL ME RÉVÈLE MÊME…`,el,'top:400px;font-size:84px');
  s.lk=N('div','c',LOCK(190),el,'top:670px');
  s.sc=N('div','c h',`LES <span class="red">SECRETS</span><br>LES PLUS INTIMES`,el,'top:930px;font-size:84px;line-height:1');
  s.m=N('div','c tag',`🏚️ DES GENS DU MAPANE`,el,'top:1130px;background:#fff;color:#111;font-size:44px');
  s.g=N('div','c card',GAUGE,el,'top:1330px');
  sfx(37.46,'pop',.6);sfx(39.4,'click',1);sfx(39.44,'error',.6);flash(39.4,.25);sfx(40.84,'pop2',.9);sfx(41.0,'alarm',.4);
},(t,s)=>{pop(s.t,t,37.46,{dy:-50,blur:12});pop(s.lk,t,38.4,{from:.3});s.lk.querySelector('.sh').setAttribute('transform',`translate(${t>39.4?20*oC(P(t,39.4,.25)):0},${t>39.4?-26*oB(P(t,39.4,.3)):0})`);pop(s.sc,t,39.4,{from:1.6,blur:10});pop(s.m,t,40.82,{dy:30});T(s.g,{o:1,s:1});gauge(s.g,lerp(75,100,clamp((t-39.4)/1.6)))},{tr:'up',col:'#ff3b3b',ch:C4});

// 12. JUSQU'À CE QU'IL ARRIVE SUR LE SUJET DE MON EX
scene(41.58,43.58,(el,s)=>{s.ft=['s1',127,1,80];s.frz=43.19;
  s.t=N('div','c h',`JUSQU'AU SUJET DE…`,el,'top:540px;font-size:90px');
  s.ex=N('div','c',`<div style="text-align:center"><div class="em" style="font-size:150px">💔</div><div class="h rose glow" style="font-size:160px;line-height:1">MON EX</div></div>`,el,'top:960px');
  sfx(41.64,'whoosh',.6);sfx(42.4,'riser',.5);sfx(43.18,'glitch',.8);sfx(43.2,'boom',1.1);shake(43.18,16);flash(43.18,.4);
},(t,s)=>{pop(s.t,t,41.62,{dy:-50,blur:12});stampIn(s.ex,t,43.16,-4)},{tr:'zoom',col:'#ff5c8a',ch:C4});

// 13. AU GABON : UNE BIÈRE OFFERTE = LES SECRETS DE TOUT LE QUARTIER
scene(43.58,48.52,(el,s)=>{s.bg=['s12',87];
  s.t=N('div','c h',`À CROIRE QU'AU <span class="green">GABON</span>…`,el,'top:400px;font-size:80px');
  s.m=N('div','c',gabonSVG(180,'#2bd97c'),el,'top:640px');
  s.a1=N('div','c card',`<div style="display:flex;align-items:center;gap:24px;padding:24px 44px"><span class="em" style="font-size:96px">🍺</span><div class="h" style="font-size:60px">1 BIÈRE OFFERTE</div></div>`,el,'top:900px');
  s.eq=N('div','c h',`=`,el,'top:1060px;font-size:110px;color:#f4c24d');
  s.a2=N('div','c',`<div style="background:#ff3b3b;border-radius:30px;padding:24px 44px;box-shadow:0 20px 60px rgba(255,59,59,.35)"><div class="h" style="font-size:56px">📂 LES SECRETS DE<br>TOUT LE QUARTIER</div></div>`,el,'top:1240px');
  sfx(43.64,'pop',.6);sfx(44.16,'pop2',.6);sfx(45.18,'pop',.9);sfx(46.4,'whoosh2',.5);sfx(47.24,'stamp',1);sfx(47.96,'success',.6);
},(t,s)=>{pop(s.t,t,43.62,{dy:-50,blur:12});mapU(s.m,t,44.1);pop(s.a1,t,45.16,{dx:-700,from:.9});pop(s.eq,t,46.4,{from:0});stampIn(s.a2,t,47.22,-3)},{tr:'zoom',col:'#f4c24d',ch:C4});

// 14. AVANT TOUT ÇA — IL ÉTAIT POLI — CE QUE JE FAISAIS — MON ACTIVITÉ
scene(48.52,54.7,(el,s)=>{s.ft=['s19',141];
  s.rw=N('div','c tag',`⏪ RETOUR EN ARRIÈRE`,el,'top:400px;background:#fff;color:#111;font-size:40px');
  s.t=N('div','c h',`AVANT TOUT ÇA…`,el,'top:560px;font-size:100px');
  s.p=N('div','c h green',`IL A ÉTÉ POLI 🎩`,el,'top:740px;font-size:76px');
  s.b1=N('div','c',bubble('Et toi, tu fais quoi maintenant ?','l','#2a2a33'),el,'top:960px;left:470px');
  s.b2=N('div','c',bubble('Laisse-moi te parler de mon activité…','r','#0a84ff'),el,'top:1180px;left:610px');
  sfx(48.56,'glitch',.7);sfx(48.6,'whoosh',.8);flash(48.56,.3);sfx(50.38,'pop',.8);sfx(51.05,'notif',.8);sfx(53.5,'notif',.8);
},(t,s)=>{pop(s.rw,t,48.54,{from:1.8});pop(s.t,t,48.6,{dy:-50,blur:12});if(t<49.2)T(s.t,{x:Math.sin(t*80)*12*(t>48.6?1:0),o:t>48.6?1:0});pop(s.p,t,50.36,{from:1.6});pop(s.b1,t,51.02,{from:.4,dx:-200});pop(s.b2,t,53.48,{from:.4,dx:200})},{tr:'zoom',col:'#2bd97c',ch:C5});

// 15. J'AVAIS CRÉÉ ARCHANGE THE STORE — LE STORE EN LIGNE DE RÉFÉRENCE AU GABON
scene(54.7,58.62,(el,s)=>{s.bg=['s17',193];
  s.t=N('div','c m',`J'AI CRÉÉ`,el,'top:380px;font-size:44px;color:#2bd97c');
  s.logo=N('div','c',LOGO(780),el,'top:860px');
  s.ln=N('div','c',`<div style="width:760px;height:3px;background:linear-gradient(90deg,transparent,#f4c24d,transparent)"></div>`,el,'top:1080px');
  s.ref=N('div','c m',`LE STORE EN LIGNE DE RÉFÉRENCE AU GABON`,el,'top:1130px;font-size:32px;color:#f4c24d');
  sfx(54.86,'pop',.6);sfx(55.2,'riser',.5);sfx(55.7,'boom',1);sfx(55.74,'shine',.8);flash(55.7,.45);shake(55.7,10);sfx(56.9,'whoosh2',.4);
},(t,s)=>{slide(s.t,t,54.84,{dy:-40});const lk=P(t,55.67,.5);T(s.logo,{s:t<55.67?0:lerp(1.6,1,oQ(lk)),o:clamp(lk*3),b:(1-oQ(lk))*24});
  s.ln.firstChild.style.width=760*oC(P(t,56.8,.5))+'px';T(s.ln,{o:1});slide(s.ref,t,56.95,{dy:30})},{tr:'zoom',col:'#f4c24d',ch:C5});

// 16a. ON PROPOSE DES CARTES APPLE
scene(58.62,61.45,(el,s)=>{s.bg=['s12',87];
  s.t=N('div','c h',`ON PROPOSE DES`,el,'top:340px;font-size:80px');
  s.rays=N('div','c',RAYS,el,'top:760px');
  s.card=N('div','c',appleCard(300),el,'top:760px');
  s.lb=N('div','c h gold glow',`CARTES APPLE`,el,'top:1080px;font-size:104px');
  sfx(58.66,'whoosh',.5);sfx(59.26,'boom',1.1);sfx(59.3,'shine',.8);flash(59.26,.45);shake(59.26,14);
},(t,s)=>{pop(s.t,t,58.66,{dy:-50,blur:12});T(s.rays,{r:t*25,s:t<59.26?0:oB(P(t,59.26,.4)),o:t>59.26?1:0});pop(s.card,t,59.22,{from:.2,r:-25,blur:16});if(t>59.6)T(s.card,{ry:Math.sin(t*1.8)*16,rx:6,o:1,s:1});pop(s.lb,t,59.52,{from:1.8,blur:10})},{tr:'zoom',col:'#f4c24d',ch:C6});

// 16b. PLUS DE STOCKAGE iCLOUD — PROBLÈMES DE MÉMOIRE
scene(61.45,64.98,(el,s)=>{s.bg=['s12',87];
  s.i=N('div','c',`<div style="display:flex;align-items:center;gap:24px">${ico('icloud',140,'#3693f3')}<div class="h" style="font-size:120px">iCLOUD<span class="blue">+</span></div></div>`,el,'top:520px');
  s.r=N('div','c h',`PLUS DE <span class="blue">STOCKAGE</span><br>SUR TON iPHONE`,el,'top:760px;font-size:76px;line-height:1.02');
  s.st=N('div','c card',STOR('STOCKAGE iPHONE','#ff3b3b'),el,'top:1060px');
  s.pm=N('div','c tag',`⚠️ PROBLÈMES DE MÉMOIRE ? RÉGLÉ`,el,'top:1260px;background:#2bd97c;color:#04150b;font-size:40px');
  sfx(61.5,'whoosh',.5);sfx(61.86,'boom',.9);sfx(61.9,'shine',.7);flash(61.86,.3);sfx(63.14,'pop',.8);sfx(64.18,'error',.7);sfx(64.5,'success',1);
},(t,s)=>{pop(s.i,t,61.84,{from:.3,blur:14});pop(s.r,t,62.2,{dy:50,blur:10});pop(s.st,t,63.1,{dy:60});const k=oC(P(t,64.5,.4));bar(s.st,t<64.5?lerp(80,99,clamp((t-63.1)/1.1)):lerp(99,24,k),t>64.5?'#2bd97c':'#ff3b3b');pop(s.pm,t,64.48,{dy:40})},{tr:'up',col:'#3693f3',ch:C6});

// 17. APPLE MUSIC, SNAPCHAT+, CAPCUT PRO ET BIEN D'AUTRES
scene(64.98,69.32,(el,s)=>{
  s.t=N('div','c h',`SOUSCRIRE À…`,el,'top:380px;font-size:86px');
  const D=[[tileI(IMG('applemusic.png'),'APPLE MUSIC','#fa2d48'),65.68,330,760],[tileI(IMG('snapplus.jpg'),'SNAPCHAT+','#fffc00'),66.62,750,760],[tileI(IMG('capcut.jpg'),'CAPCUT PRO','#fff'),67.52,540,1080]];
  s.D=D.map((d,i)=>{const e=N('div','c',d[0],el,`top:${d[3]}px;left:${d[2]}px`);e._t=d[1];return e});
  s.more=N('div','tag c',`+ BIEN D'AUTRES`,el,'top:1390px;background:#f4c24d;color:#111;font-size:48px');
  sfx(65.02,'whoosh',.5);D.forEach(d=>{sfx(d[1],'popup',.9);sfx(d[1]+.03,'click',.5)});sfx(68.68,'pop',.9);
},(t,s)=>{pop(s.t,t,65.04,{dy:-50,blur:12});s.D.forEach((e,i)=>{pop(e,t,e._t-.05,{from:0,dy:-120,r:(i%2?12:-12)});if(t>e._t+.4)T(e,{y:Math.sin(t*2.5+i*1.7)*9,o:1,r:Math.sin(t*1.5+i)*3})});pop(s.more,t,68.66,{from:2})},{tr:'spin',col:'#a07cff',ch:C6});

// 18. PAS BESOIN DE CARTE BANCAIRE
scene(69.32,70.55,(el,s)=>{s.bg=['s3',150];
  s.cb=N('div','c',`<div style="width:460px;height:290px;border-radius:30px;background:linear-gradient(135deg,#3a3a44,#15151a);box-shadow:0 30px 80px rgba(0,0,0,.6);position:relative"><div style="position:absolute;left:40px;top:70px;width:80px;height:60px;border-radius:10px;background:#d4b25a"></div><div class="m" style="position:absolute;left:40px;bottom:50px;font-size:34px;color:#ccc">•••• •••• •••• 4821</div></div>`,el,'top:820px');
  s.x=N('div','c',xmark(360),el,'top:820px');
  s.t=N('div','c h',`PAS BESOIN DE<br><span class="red">CARTE BANCAIRE</span>`,el,'top:1140px;font-size:88px;line-height:1');
  sfx(69.36,'pop',.8);sfx(69.82,'slash',1);sfx(69.86,'error',.6);
},(t,s)=>{pop(s.cb,t,69.34,{from:.5});drawX(s.x,t,69.82);pop(s.t,t,69.5,{dy:50,blur:10})},{tr:'zoom',col:'#ff3b3b',ch:C6});

// 19. CARTES PLAYSTATION — DES JEUX SUR TA PLAY — GAME PASS
scene(70.55,75.62,(el,s)=>{s.bg=['s1',127];
  s.t=N('div','c h',`ET AUSSI DES CARTES`,el,'top:360px;font-size:74px');
  s.ps=N('div','c',PSC(330),el,'top:800px');
  s.lb=N('div','c h blue glow',`PLAYSTATION`,el,'top:1120px;font-size:100px');
  s.j=N('div','c tag',`🎮 DES JEUX SUR TA PLAY`,el,'top:1270px;background:#0070d1;color:#fff;font-size:42px');
  s.g=N('div','c tag',`✓ ABONNEMENTS GAME PASS`,el,'top:1390px;background:#fff;color:#111;font-size:42px');
  sfx(70.6,'whoosh',.5);sfx(72.08,'boom',1);sfx(72.12,'shine',.7);flash(72.08,.4);shake(72.08,10);sfx(73.44,'pop2',.8);sfx(75.02,'pop2',.8);
},(t,s)=>{pop(s.t,t,70.6,{dy:-50,blur:12});pop(s.ps,t,72.04,{from:.2,r:-20,blur:16});if(t>72.5)T(s.ps,{ry:Math.sin(t*1.8)*14,o:1,s:1});pop(s.lb,t,72.3,{from:1.8,blur:10});pop(s.j,t,73.42,{dy:40});pop(s.g,t,75.0,{dy:40})},{tr:'zoom',col:'#0070d1',ch:C6});

// 20. TU PEUX MÊME ACHETER GTA 6
scene(75.62,77.62,(el,s)=>{s.bg=['s17',193];
  s.t=N('div','c h',`TU PEUX MÊME<br>ACHETER…`,el,'top:450px;font-size:96px;line-height:1');
  s.g=N('div','c',`<div style="width:620px;height:360px;border-radius:34px;background:linear-gradient(160deg,#ff5c8a,#7a2cff 50%,#ffb347);display:flex;align-items:center;justify-content:center;box-shadow:0 30px 90px rgba(122,44,255,.5)"><div class="h" style="font-size:150px">GTA 6</div></div>`,el,'top:920px');
  sfx(75.7,'pop',.7);sfx(76.3,'riser',.5);sfx(76.78,'boom',1.1);sfx(76.82,'shine',.8);flash(76.78,.45);shake(76.78,14);
},(t,s)=>{pop(s.t,t,75.68,{dy:-50,blur:12});pop(s.g,t,76.76,{from:.2,r:-10,blur:14});if(t>77.1)T(s.g,{r:Math.sin(t*3)*2,s:1+.02*Math.sin(t*5),o:1})},{tr:'zoom',col:'#ff5c8a',ch:C6});

// 21. CARTES ROBLOX, XBOX, ET BIEN D'AUTRES
scene(77.62,80.88,(el,s)=>{
  s.t=N('div','c h',`ON A AUSSI…`,el,'top:380px;font-size:90px');
  s.rb=N('div','c',RBC(300),el,'top:840px;left:330px');
  s.xb=N('div','c',XBC(300),el,'top:840px;left:750px');
  s.more=N('div','tag c',`+ BIEN D'AUTRES`,el,'top:1200px;background:#f4c24d;color:#111;font-size:48px');
  sfx(77.66,'pop',.6);sfx(78.34,'popup',1);sfx(79.4,'popup',1);sfx(80.4,'pop',.9);
},(t,s)=>{pop(s.t,t,77.66,{dy:-50,blur:12});pop(s.rb,t,78.32,{from:0,dy:-150,r:-12});pop(s.xb,t,79.4,{from:0,dy:-150,r:12});[s.rb,s.xb].forEach((e,i)=>{if(t>(i?79.8:78.7))T(e,{y:Math.sin(t*2.4+i*2)*9,r:Math.sin(t*1.4+i)*3,o:1})});pop(s.more,t,80.38,{from:2})},{tr:'spin',col:'#a07cff',ch:C6});

// 22. AIRTEL MONEY — TU REÇOIS TA CARTE TRANQUILLEMENT
scene(80.88,84.32,(el,s)=>{
  s.ph=N('div','c',phone(560,980,`<div style="position:absolute;inset:0;background:linear-gradient(180deg,#e40000,#8a0000)"></div>
   <div style="position:absolute;top:100px;left:0;right:0;text-align:center">${ico('airtel',120)}<div class="h" style="font-size:56px;margin-top:10px">AIRTEL MONEY</div></div>
   <div style="position:absolute;left:36px;right:36px;top:420px;background:rgba(0,0,0,.25);border-radius:26px;padding:26px;text-align:left"><div class="m" style="font-size:22px;opacity:.8;letter-spacing:.05em">BÉNÉFICIAIRE</div><div style="font-weight:800;font-size:38px">Archange The Store</div><div class="m" style="font-size:22px;opacity:.8;margin-top:14px;letter-spacing:.05em">PAIEMENT</div><div style="font-weight:800;font-size:38px">Carte cadeau</div></div>
   <div class="st" style="position:absolute;left:36px;right:36px;bottom:90px;height:110px;border-radius:26px;background:#fff;color:#c00000;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:40px">PAYER</div>
   <div class="ok" style="position:absolute;inset:0;background:#0f9d58;display:flex;flex-direction:column;align-items:center;justify-content:center;opacity:0"><div style="width:200px;height:200px;border-radius:50%;background:#fff;color:#0f9d58;font-size:130px;font-weight:900;display:flex;align-items:center;justify-content:center">✓</div><div class="h" style="font-size:56px;margin-top:30px">CARTE<br>REÇUE 🎁</div></div>`),el,'top:860px');
  s.tq=N('div','c h',`PAIEMENT PAR`,el,'top:240px;font-size:80px');
  s.j=N('div','tag c',`TRANQUILLEMENT ✨`,el,'top:1420px;background:#f4c24d;color:#111;font-size:40px');
  sfx(81.0,'pop',.6);sfx(81.78,'click',.8);sfx(82.7,'success',1);sfx(82.72,'coin',.6);flash(82.7,.3);sfx(83.62,'pop',.9);
},(t,s)=>{T(s.ph,{y:(1-oQ(P(t,80.88,.45)))*500,ry:Math.sin(t*1.5)*8,o:1,s:1});slide(s.tq,t,81.0,{dx:-300});
  const st=s.ph.querySelector('.st');st.style.transform=`scale(${t>81.78&&t<81.95?.93:1})`;st.textContent=t>81.95?'…':'PAYER';
  const ok=s.ph.querySelector('.ok');ok.style.opacity=clamp((t-82.7)/.15);ok.firstChild.style.transform=`scale(${t<82.7?0:oB(P(t,82.7,.35))})`;pop(s.j,t,83.6,{from:2})},{tr:'up',col:'#e40000',ch:C6});

// 23. CONTACTS
scene(84.32,91.5,(el,s)=>{s.bg=['s19',141];
  s.e=N('div','c h',`INTÉRESSÉ ?<br>ÉCRIS-<span class="green">NOUS</span>`,el,'top:360px;font-size:100px;line-height:1');
  s.wa=N('div','c card',`<div style="display:flex;align-items:center;gap:30px;padding:36px 46px;width:940px"><div style="width:150px;height:150px;border-radius:40px;background:#25D366;display:flex;align-items:center;justify-content:center">${ico('whatsapp',100)}</div><div style="text-align:left"><div class="m" style="font-size:28px;color:#25D366">WHATSAPP</div><div class="h num" style="font-size:72px;font-family:JB;letter-spacing:-.03em"></div></div></div>`,el,'top:760px');
  s.ig=N('div','c card',`<div style="display:flex;align-items:center;gap:30px;padding:36px 46px;width:940px"><div style="width:150px;height:150px;border-radius:40px;background:radial-gradient(circle at 30% 107%,#fdf497 0%,#fd5949 45%,#d6249f 60%,#285AEB 90%);display:flex;align-items:center;justify-content:center">${ico('instagram',96)}</div><div style="text-align:left"><div class="m" style="font-size:28px;color:#ff5c8a">INSTAGRAM</div><div class="h" style="font-size:60px;text-transform:none">@archangethestore_</div></div></div>`,el,'top:1060px');
  s.sc=N('div','tag c',`📲 LE NUMÉRO EST À L'ÉCRAN`,el,'top:1290px;background:rgba(37,211,102,.18);color:#7dffb0');
  s.pc=N('div','tag c',`🎁 PROCURE-TOI TA CARTE`,el,'top:1290px;background:#f4c24d;color:#111');
  sfx(84.9,'pop',.8);sfx(87.14,'notif',.9);for(let i=0;i<14;i++)sfx(87.22+i*.06,'key',.3);sfx(87.86,'pop2',.5);sfx(89.92,'pop',.9);sfx(90.5,'pop2',.7);
},(t,s)=>{pop(s.e,t,84.38,{dy:-60,blur:12});pop(s.wa,t,87.06,{dx:-700,from:.9,blur:10});
  const num='+33 7 51 23 78 53';s.wa.querySelector('.num').textContent=num.slice(0,Math.floor(clamp((t-87.22)/.85)*num.length))||' ';
  pop(s.ig,t,89.5,{dx:700,from:.9,blur:10});pop(s.sc,t,87.84,{dy:30});if(t>90.48)s.sc.style.opacity=0;pop(s.pc,t,90.48,{from:1.6})},{tr:'zoom',col:'#25D366',ch:C7});

// 24. ET TOI ? QUAND ON T'OFFRE UNE BIÈRE, TU DÉVOILES TOUT ? — FIN
scene(91.5,101.0,(el,s)=>{s.ft=['s1',127,.8,20];
  s.t=N('div','c h',`ET TOI ?`,el,'top:400px;font-size:130px');
  s.q=N('div','c h',`QUAND ON T'OFFRE<br>UNE <span class="gold">BIÈRE</span> 🍺`,el,'top:690px;font-size:80px;line-height:1.02');
  s.d=N('div','c h',`TU DÉVOILES TOUS<br>LES <span class="red">SECRETS</span> ?`,el,'top:930px;font-size:80px;line-height:1.02');
  s.cm=N('div','c card',`<div style="width:900px;padding:30px 36px;text-align:left;white-space:normal;background:rgba(10,10,14,.75);border-radius:36px"><div class="m" style="font-size:24px;color:#888">COMMENTAIRES</div>
    <div style="display:flex;align-items:center;gap:20px;margin-top:22px"><div style="width:90px;height:90px;border-radius:50%;background:#2a2a33;display:flex;align-items:center;justify-content:center;font-size:50px">👤</div>
    <div style="flex:1;background:rgba(255,255,255,.08);border-radius:40px;padding:20px 28px;font-weight:800;font-size:40px"><span class="ty" style="color:#f4c24d"></span><span class="cu" style="color:#f4c24d">|</span></div></div></div>`,el,'top:1200px');
  s.end=N('div','c',`<div style="background:rgba(5,5,6,.82);padding:60px 70px;border-radius:40px">${LOGO(600)}<div class="m" style="font-size:30px;margin-top:30px;color:#25D366">WHATSAPP · +33 7 51 23 78 53</div><div class="m" style="font-size:30px;margin-top:10px;color:#ff5c8a;text-transform:none">IG · @archangethestore_</div></div>`,el,'top:860px');
  sfx(91.58,'impact',.8);sfx(94.5,'pop',.8);sfx(95.24,'pop2',.6);sfx(95.78,'pop',.8);sfx(97.4,'pop2',.8);for(let i=0;i<12;i++)sfx(97.6+i*.07,'key',.35);sfx(98.5,'notif',.9);sfx(99.0,'boom',.9);sfx(99.04,'shine',.6);flash(99.0,.4);
},(t,s)=>{
  const ph=t<98.95?0:1;[s.t,s.q,s.d,s.cm].forEach(e=>e.style.display=ph==0?'':'none');s.end.style.display=ph==1?'':'none';
  stampIn(s.t,t,91.58,-4);pop(s.q,t,94.48,{dy:50,blur:12});pop(s.d,t,95.76,{dy:50,blur:12});pop(s.cm,t,97.38,{dy:120,from:.9});const tx='Après 2 bières je raconte tout 🍺';s.cm.querySelector('.ty').textContent=tx.slice(0,Math.floor(clamp((t-97.6)/.85)*tx.length));s.cm.querySelector('.cu').style.opacity=Math.floor(t*3)%2;
  pop(s.end,t,99.0,{from:.5,blur:18});
},{tr:'zoom',col:'#f4c24d',ch:C8});
