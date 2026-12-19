const C1='01 · LES TÉLÉNOVELAS',C2='02 · LES K-DRAMAS',C3='03 · LES MINI-DRAMAS',C4='04 · ACCRO',C5='05 · LES APPLIS',C6='06 · LA CARTE APPLE',C7='07 · ARCHANGE THE STORE',C8='08 · CONTACT',C9='09 · À TOI';
const UMB=w=>`<svg viewBox="-120 -110 240 230" width="${w}"><path d="M-110 0 Q-100 -100 0 -100 Q100 -100 110 0 Q92 -16 73 0 Q55 -16 37 0 Q18 -16 0 0 Q-18 -16 -37 0 Q-55 -16 -73 0 Q-92 -16 -110 0Z" fill="#ff5c8a"/><path d="M0 -100 L0 -112" stroke="#fff" stroke-width="6"/><path d="M0 0 L0 90 Q0 110 -18 110 Q-34 110 -34 94" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"/></svg>`;
const LOCK=w=>`<svg viewBox="-60 -90 120 160" width="${w}"><path class="sh" d="M-32 -10 L-32 -40 Q-32 -76 0 -76 Q32 -76 32 -40 L32 -10" fill="none" stroke="#fff" stroke-width="14"/><rect x="-50" y="-14" width="100" height="80" rx="16" fill="#f4c24d"/><circle cy="18" r="11" fill="#111"/><rect x="-4" y="20" width="8" height="24" rx="3" fill="#111"/></svg>`;
const APP=(n,g,glyph,w=230)=>`<div style="width:${w}px;height:${w}px;border-radius:${w*.24}px;background:${g};box-shadow:0 26px 60px rgba(0,0,0,.6),0 0 0 3px rgba(255,255,255,.12);display:flex;align-items:center;justify-content:center;font-size:${w*.42}px;font-weight:900;color:#fff">${glyph}</div><div class="h" style="font-size:40px;margin-top:16px;text-align:center">${n}</div>`;
const STOR=(lbl,col)=>`<div style="width:860px;padding:28px 36px;text-align:left"><div style="display:flex;align-items:center;gap:18px">${ico('icloud',70,'#3693f3')}<div class="h" style="font-size:44px">${lbl}</div><div class="h sv" style="margin-left:auto;font-size:44px;font-family:JB;color:${col}">0 %</div></div><div class="bar" style="height:30px;margin-top:16px;border-radius:15px"><i class="fill" style="width:0;background:${col};border-radius:15px"></i></div></div>`;
function bar(s,pct,col){const f=s.querySelector('.fill'),v=s.querySelector('.sv');f.style.width=pct+'%';f.style.background=col;v.textContent=Math.round(pct)+' %';v.style.color=col}
const CLIPI=f=>`<img src="clips/${f}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover">`;

// 1. IL Y A QUELQUES ANNÉES — LES JEUNES GABONAISES — TÉLÉNOVELAS
scene(0,3.74,(el,s)=>{s.ft=['nov2',75,.9];
  s.k=N('div','c m',`<span style="color:#ff5c8a">●</span> IL Y A QUELQUES ANNÉES`,el,'top:400px;font-size:42px;color:#ddd');
  s.g=N('div','c tag',`🇬🇦 LES JEUNES GABONAISES`,el,'top:560px;background:#fff;color:#111;font-size:46px');
  s.t=N('div','c',`<div style="border:8px solid #f4c24d;border-radius:40px;padding:26px 46px;background:rgba(0,0,0,.55)"><div class="m" style="font-size:30px;color:#f4c24d;letter-spacing:.2em">📺 TOUS LES SOIRS</div><div class="h" style="font-size:118px;line-height:1">TÉLÉNOVELAS</div></div>`,el,'top:1100px');
  sfx(.03,'boom',.9);sfx(.1,'whoosh2',.5);sfx(1.6,'pop',.8);sfx(2.86,'impact',.9);flash(2.86,.3);
},(t,s)=>{slide(s.k,t,.05,{dy:-40});pop(s.g,t,1.55,{dy:40});pop(s.t,t,2.82,{from:1.8,blur:14,r:-4,rr:-2})},{tr:'zoom',col:'#f4c24d',ch:C1,wh:false});

// 2. PUIS, SANS PRÉVENIR, TOUT A CHANGÉ
scene(3.74,6.0,(el,s)=>{s.ft=['nov4',105,1,20];s.frz=5.58;
  s.t=N('div','c h',`PUIS, SANS<br>PRÉVENIR…`,el,'top:520px;font-size:110px;line-height:1');
  s.c=N('div','c h red glow',`TOUT A CHANGÉ`,el,'top:1080px;font-size:104px');
  sfx(3.82,'whoosh',.6);sfx(5.56,'glitch',.8);sfx(5.58,'thud',1.2);shake(5.58,14);flash(5.58,.3);
},(t,s)=>{pop(s.t,t,3.8,{dy:-50,blur:12});stampIn(s.c,t,5.56,-4)},{tr:'left',col:'#ff3b3b',ch:C1});

// 3. D'ABORD, IL Y A EU LES K-DRAMAS
scene(6.0,7.98,(el,s)=>{s.ft=['s1',127];
  s.t=N('div','c h',`D'ABORD…`,el,'top:560px;font-size:110px');
  s.k=N('div','c',`<div style="text-align:center"><div class="tag" style="background:#fff;color:#111;font-size:40px;display:inline-block">🇰🇷 CORÉE DU SUD</div><div class="h gold glow" style="font-size:150px;line-height:1;margin-top:20px">K-DRAMAS</div></div>`,el,'top:960px');
  sfx(6.08,'pop',.7);sfx(7.24,'boom',1);sfx(7.28,'shine',.8);flash(7.24,.4);shake(7.24,10);
},(t,s)=>{pop(s.t,t,6.04,{dy:-50,blur:12});pop(s.k,t,7.22,{from:.3,blur:16})},{tr:'zoom',col:'#ff5c8a',ch:C2});

// 4. UNE SCÈNE SOUS LA PLUIE VUE SUR TIKTOK — LE PARAPLUIE — LA CURIOSITÉ
scene(7.98,14.36,(el,s)=>{s.ft=['s17',193,.7];
  s.dk=N('div','',``,el,'position:absolute;left:-100px;top:-100px;width:1280px;height:2120px;background:rgba(4,8,20,.55)');
  s.R=[...Array(46)].map((_,i)=>N('div','',``,el,`position:absolute;left:${(i*97)%1080}px;top:0;width:3px;height:${70+(i*37)%60}px;background:linear-gradient(180deg,transparent,rgba(170,200,255,.8));opacity:0`));
  s.t=N('div','c h',`UNE SCÈNE SOUS<br>LA <span class="blue">PLUIE</span> 🌧️`,el,'top:400px;font-size:96px;line-height:1');
  s.tk=N('div','c tag',`<span style="display:inline-flex;align-items:center;gap:14px">${ico('tiktok',44,'#fff')} VUE SUR TIKTOK</span>`,el,'top:620px;background:#111;color:#fff;font-size:44px;border:2px solid #25f4ee');
  s.u=N('div','c',UMB(380),el,'top:900px');
  s.lb=N('div','c m',`UN HOMME · SON PARAPLUIE · UNE FEMME`,el,'top:1130px;font-size:34px;color:#ff5c8a');
  s.c=N('div','c',`<div class="card" style="padding:24px 40px"><div class="h" style="font-size:60px">LA <span class="gold">CURIOSITÉ</span><br>ÉTAIT LANCÉE</div></div>`,el,'top:1330px');
  sfx(8.1,'whoosh',.6);sfx(9.46,'pop2',.9);sfx(11.08,'swish',.8);sfx(11.12,'pop',.8);sfx(12.2,'pop',.6);sfx(12.86,'riser',.5);sfx(13.8,'success',.9);
},(t,s)=>{s.R.forEach((e,i)=>{const sp=1500+(i%7)*160,y=((t*sp+i*233)%2300)-200;e.style.transform=`translate(${-y*.12}px,${y}px) rotate(7deg)`;e.style.opacity=.75});
  pop(s.t,t,8.05,{dy:-50,blur:12});pop(s.tk,t,9.45,{from:1.8});pop(s.u,t,11.06,{dy:-400,from:.6,r:-25});if(t>11.5)T(s.u,{r:Math.sin(t*2)*4,o:1,s:1});slide(s.lb,t,12.18,{dy:30});pop(s.c,t,12.86,{dy:60,blur:10})},{tr:'zoom',col:'#5aa9ff',ch:C2});

// 5. UN ÉPISODE, PUIS DEUX, PUIS TOUTE LA SAISON EN UN WEEK-END
scene(14.36,18.0,(el,s)=>{s.bg=['s3',150];
  s.n=N('div','c',`<div style="text-align:center"><div class="m" style="font-size:36px;color:#bbb">ÉPISODE</div><div class="h ep" style="font-size:260px;font-family:JB;line-height:1">1</div></div>`,el,'top:620px');
  s.br=N('div','c card',`<div style="width:820px;padding:26px 36px;text-align:left"><div style="display:flex;justify-content:space-between"><div class="m" style="font-size:28px;color:#bbb">SAISON 1</div><div class="h sv" style="font-family:JB;font-size:36px;color:#f4c24d">1/16</div></div><div class="bar" style="height:26px;margin-top:12px"><i class="fill" style="width:0;background:linear-gradient(90deg,#ff5c8a,#f4c24d)"></i></div></div>`,el,'top:980px');
  s.w=N('div','c tag',`📅 EN UN WEEK-END · SAM → DIM`,el,'top:1200px;background:#f4c24d;color:#111;font-size:46px');
  sfx(14.76,'pop',.9);sfx(15.66,'pop2',.9);for(let i=0;i<14;i++)sfx(16.1+i*.05,'tick',.5);sfx(16.8,'success',.8);sfx(17.36,'stamp',.9);
},(t,s)=>{pop(s.n,t,14.74,{from:.3});const ep=t<15.66?1:t<16.1?2:Math.min(16,2+Math.floor(clamp((t-16.1)/.7)*14));const e=s.n.querySelector('.ep');e.textContent=ep;e.style.color=ep==16?'#f4c24d':'#fff';if(t>15.66&&t<15.8)T(s.n,{s:1.12,o:1});
  pop(s.br,t,16.0,{dy:60});s.br.querySelector('.fill').style.width=(ep/16*100)+'%';s.br.querySelector('.sv').textContent=ep+'/16';stampIn(s.w,t,17.34,-3)},{tr:'up',col:'#f4c24d',ch:C2});

// 6. AUJOURD'HUI À LIBREVILLE, CERTAINES DISENT « OPPA »
scene(18.0,22.4,(el,s)=>{s.ft=['s16',139];
  s.t=N('div','c h',`AUJOURD'HUI,<br>À <span class="green">LIBREVILLE</span>`,el,'top:430px;font-size:96px;line-height:1');
  s.m=N('div','c',gabonSVG(200,'#2bd97c'),el,'top:700px');
  s.bb=N('div','c',`<div style="position:relative;background:#ff5c8a;border-radius:60px;padding:30px 70px"><div class="h" style="font-size:150px;color:#fff;line-height:1">« OPPA »</div><div style="position:absolute;left:90px;bottom:-40px;width:0;height:0;border-left:30px solid transparent;border-right:30px solid transparent;border-top:50px solid #ff5c8a"></div></div>`,el,'top:1000px');
  s.c=N('div','c tag',`SANS MÊME S'EN RENDRE COMPTE`,el,'top:1260px;background:#fff;color:#111;font-size:42px');
  sfx(18.1,'pop',.7);sfx(18.84,'pop2',.6);sfx(20.46,'popup',1.1);sfx(20.5,'shine',.6);flash(20.46,.25);sfx(21.4,'pop',.7);
},(t,s)=>{pop(s.t,t,18.05,{dy:-50,blur:12});mapU(s.m,t,18.8);pop(s.bb,t,20.44,{from:0,r:-12});if(t>20.9)T(s.bb,{r:Math.sin(t*3)*3,s:1+.03*Math.sin(t*6),o:1});pop(s.c,t,21.38,{dy:40})},{tr:'zoom',col:'#ff5c8a',ch:C2});

// 7. PUIS SONT ARRIVÉS LES MINI-DRAMAS — 1-2 MIN — FORMAT VERTICAL — TÉLÉPHONE
scene(22.4,29.7,(el,s)=>{s.bg=['s12',87];
  s.t=N('div','c m',`ET PUIS SONT ARRIVÉS…`,el,'top:330px;font-size:44px;color:#ddd');
  s.md=N('div','c h gold glow',`LES MINI-DRAMAS`,el,'top:440px;font-size:110px');
  s.ph=N('div','c',phone(420,750,`${CLIPI('rich/0100.jpg')}<div style="position:absolute;left:0;right:0;bottom:0;height:200px;background:linear-gradient(transparent,rgba(0,0,0,.85))"></div><div class="m" style="position:absolute;left:24px;bottom:70px;font-size:26px">ÉPISODE 1 / 80</div><div style="position:absolute;left:24px;right:24px;bottom:40px;height:8px;border-radius:4px;background:rgba(255,255,255,.25)"><i class="pg" style="display:block;height:100%;width:0;background:#ff5c8a;border-radius:4px"></i></div><div class="tm" style="position:absolute;right:20px;top:30px;background:#ff3b3b;border-radius:14px;padding:6px 14px;font-weight:900;font-size:30px;opacity:0">⏱ 1-2 MIN</div>`),el,'top:960px');
  s.v=N('div','c tag',`📱 FORMAT VERTICAL`,el,'top:1420px;background:#5aa9ff;color:#04101f;font-size:46px');
  s.p=N('div','c tag',`POUR LE TÉLÉPHONE`,el,'top:1420px;background:#fff;color:#111;font-size:46px');
  sfx(22.48,'whoosh',.5);sfx(23.74,'boom',1);sfx(23.78,'shine',.7);flash(23.74,.4);shake(23.74,10);sfx(24.6,'pop',.7);sfx(26.7,'pop2',.9);sfx(28.3,'swish',.8);sfx(28.4,'pop',.7);sfx(29.24,'click',.8);
},(t,s)=>{slide(s.t,t,22.45,{dy:-40});stampIn(s.md,t,23.72,-3);
  const rk=oB(P(t,28.3,.5));T(s.ph,{y:(1-oQ(P(t,24.55,.5)))*900,r:t<28.3?-90:lerp(-90,0,rk),s:t<28.3?.9:1,o:t>24.55?1:0});
  s.ph.querySelector('.pg').style.width=clamp((t-24.6)/5)*100+'%';s.ph.querySelector('.tm').style.opacity=t>26.7?1:0;
  pop(s.v,t,28.32,{dy:40});if(t>29.2)s.v.style.opacity=0;pop(s.p,t,29.2,{from:1.6})},{tr:'up',col:'#f4c24d',ch:C3});

// 8a. LE MILLIARDAIRE QUI TOMBE AMOUREUX DE LA SERVEUSE
scene(29.7,31.95,(el,s)=>{s.ft=['rich',180,1,40];
  s.n=N('div','c m',`SCÉNARIO N°1`,el,'top:380px;font-size:34px;color:#f4c24d');
  s.t=N('div','c h',`💰 LE <span class="gold">MILLIARDAIRE</span>`,el,'top:480px;font-size:92px');
  s.l=N('div','c h',`❤️`,el,'top:1020px;font-size:120px');
  s.s=N('div','c tag',`TOMBE AMOUREUX DE LA SERVEUSE`,el,'top:1200px;background:#ff5c8a;color:#fff;font-size:44px');
  sfx(29.74,'whoosh2',.6);sfx(29.96,'coin',.9);sfx(29.98,'pop',.8);sfx(30.84,'pop2',.7);sfx(31.4,'pop',.8);
},(t,s)=>{slide(s.n,t,29.75,{dy:-30});pop(s.t,t,29.94,{from:1.8,blur:12});pop(s.l,t,30.82,{from:0});if(t>31.2)T(s.l,{s:1+.12*Math.abs(Math.sin(t*6)),o:1});pop(s.s,t,31.38,{dy:40})},{tr:'zoom',col:'#f4c24d',ch:C3});

// 8b. LE MARIAGE ARRANGÉ QUI DEVIENT UNE VRAIE HISTOIRE D'AMOUR
scene(31.95,34.7,(el,s)=>{s.ft=['wide',90,1,40];
  s.n=N('div','c m',`SCÉNARIO N°2`,el,'top:380px;font-size:34px;color:#ff5c8a');
  s.t=N('div','c h',`💍 LE MARIAGE<br><span class="gold">ARRANGÉ</span>`,el,'top:530px;font-size:96px;line-height:1');
  s.c=N('div','c',`<div style="background:#f7f5ef;color:#111;border-radius:24px;padding:24px 40px;box-shadow:0 30px 80px rgba(0,0,0,.6)"><div class="m" style="font-size:24px;color:#888">CONTRAT</div><div class="h st" style="font-size:54px;color:#111">SANS SENTIMENTS</div></div>`,el,'top:1000px');
  s.v=N('div','c h glow',`VRAIE HISTOIRE<br>D'<span style="color:#ff5c8a">AMOUR</span> ❤️`,el,'top:1250px;font-size:74px;line-height:1');
  sfx(32.2,'pop',.8);sfx(32.9,'paper',.8);sfx(33.66,'slash',.8);sfx(34.1,'shine',.8);
},(t,s)=>{slide(s.n,t,32.0,{dy:-30});pop(s.t,t,32.18,{dy:-50,blur:12});pop(s.c,t,32.88,{dy:200,from:.9,r:-5});const st=s.c.querySelector('.st');st.style.textDecoration=t>33.66?'line-through':'none';st.style.textDecorationColor='#ff3b3b';st.style.textDecorationThickness='8px';pop(s.v,t,33.95,{from:1.8,blur:10})},{tr:'left',col:'#ff5c8a',ch:C3});

// 8c. L'HÉROÏNE HUMILIÉE QUI REVIENT SE VENGER
scene(34.7,37.3,(el,s)=>{s.ft=['nov5',90,.9];
  s.n=N('div','c m',`SCÉNARIO N°3`,el,'top:380px;font-size:34px;color:#ff3b3b');
  s.t=N('div','c h',`L'HÉROÏNE<br><span class="red">HUMILIÉE</span>`,el,'top:530px;font-size:104px;line-height:1');
  s.v=N('div','c',`<div style="border:10px solid #ff3b3b;border-radius:20px;padding:14px 40px"><div class="h" style="font-size:96px;color:#ff3b3b">SE VENGER</div></div>`,el,'top:1180px');
  sfx(34.8,'pop',.8);sfx(35.7,'thud',.9);sfx(36.74,'stamp',1.1);sfx(36.76,'impact',.9);shake(36.74,14);flash(36.74,.3);
},(t,s)=>{slide(s.n,t,34.75,{dy:-30});pop(s.t,t,34.78,{dy:-50,blur:12});if(t>35.7&&t<35.9)T(s.t,{x:Math.sin(t*90)*10,o:1});stampIn(s.v,t,36.72,-6)},{tr:'zoom',col:'#ff3b3b',ch:C3});

// 9. CHAQUE ÉPISODE SE TERMINE… AU MOMENT OÙ TU NE PEUX PLUS T'ARRÊTER
scene(37.3,40.4,(el,s)=>{s.ft=['bank',51,.9];s.frz=39.82;
  s.t=N('div','c h',`CHAQUE ÉPISODE<br>SE TERMINE…`,el,'top:470px;font-size:96px;line-height:1');
  s.su=N('div','c',`<div class="m" style="font-size:40px;letter-spacing:.3em;color:#ddd">À SUIVRE…</div>`,el,'top:1020px');
  s.x=N('div','c',`<div style="background:#ff3b3b;padding:18px 34px;border-radius:16px"><div class="h" style="font-size:66px">IMPOSSIBLE DE<br>T'ARRÊTER</div></div>`,el,'top:1200px');
  sfx(37.4,'pop',.7);sfx(39.0,'riser',.6);sfx(39.82,'boom',1.1);sfx(39.84,'glitch',.6);shake(39.82,12);flash(39.82,.4);
},(t,s)=>{pop(s.t,t,37.36,{dy:-50,blur:12});slide(s.su,t,39.82,{dy:30});stampIn(s.x,t,39.86,-3)},{tr:'up',col:'#ff3b3b',ch:C3});

// 10a. TU COMMENCES DANS LE TAXI, TU CONTINUES AU TRAVAIL
scene(40.4,42.8,(el,s)=>{s.ft=['s7',48,.8];
  s.L=[['🚕','TU COMMENCES','DANS LE TAXI',41.16,'#f4c24d'],['💼','TU CONTINUES','AU TRAVAIL',42.36,'#5aa9ff']].map((r,i)=>{const e=N('div','c card',`<div style="display:flex;align-items:center;gap:28px;padding:26px 44px;width:820px;border-left:12px solid ${r[4]};border-radius:24px"><span class="em" style="font-size:96px">${r[0]}</span><div style="text-align:left"><div class="m" style="font-size:30px;color:#bbb">${r[1]}</div><div class="h" style="font-size:66px">${r[2]}</div></div></div>`,el,`top:${640+i*300}px`);e._t=r[3];return e});
  s.L.forEach(e=>{sfx(e._t-.04,'whoosh2',.5);sfx(e._t,'pop2',.9)});
},(t,s)=>{s.L.forEach((e,i)=>pop(e,t,e._t-.45,{dx:i?700:-700,from:.9,blur:10}))},{tr:'left',col:'#f4c24d',ch:C4});

// 10b. ET À DEUX HEURES DU MATIN, ÉPISODE 80
scene(42.8,46.0,(el,s)=>{s.ft=['clock',75,.6];
  s.d=N('div','',``,el,'position:absolute;left:-100px;top:-100px;width:1280px;height:2120px;background:rgba(3,6,18,.45)');
  s.c=N('div','c',`<div style="background:#0b0b0e;border-radius:26px;padding:16px 40px;box-shadow:0 0 60px rgba(90,169,255,.4)"><span class="h" style="font-family:JB;font-size:150px;color:#5aa9ff">🌙 02:00</span></div>`,el,'top:560px');
  s.e=N('div','c',`<div style="text-align:center"><div class="m" style="font-size:36px;color:#bbb">TU ES ENCORE À L'ÉPISODE</div><div class="h ep" style="font-size:280px;font-family:JB;line-height:1;color:#ff5c8a">1</div></div>`,el,'top:1080px');
  sfx(43.1,'boom',.9);sfx(43.12,'alarm',.4);flash(43.1,.25);sfx(44.7,'riser',.5);for(let i=0;i<10;i++)sfx(44.75+i*.07,'tick',.45);sfx(45.47,'impact',1);shake(45.47,12);
},(t,s)=>{pop(s.c,t,43.06,{from:1.8,blur:12});pop(s.e,t,44.68,{dy:80});const n=Math.max(1,Math.round(80*oC(P(t,44.75,.72))));s.e.querySelector('.ep').textContent=n;if(t>45.47&&t<45.7)T(s.e,{s:1.12,o:1})},{tr:'zoom',col:'#5aa9ff',ch:C4});

// 11. LES APPLICATIONS DE RÉFÉRENCE : DRAMAWAVE, REELSHORT, WETV
scene(46.0,53.4,(el,s)=>{s.bg=['s3',150];
  s.t=N('div','c h',`LES APPLIS DE<br><span class="gold">RÉFÉRENCE</span>`,el,'top:360px;font-size:92px;line-height:1');
  s.k=N('div','c m',`TOUT LE MONDE LES CONNAÎT`,el,'top:560px;font-size:36px;color:#ff5c8a');
  const A=[[APP('DRAMAWAVE','linear-gradient(135deg,#7b2ff7,#f107a3)','〰'),48.6,300,820,"L'INCONTOURNABLE",'#f107a3'],[APP('REELSHORT','linear-gradient(135deg,#ff3b3b,#ff9a3b)','▶'),50.18,780,820,'MINI-DRAMAS','#ff6a3b'],[APP('WETV','linear-gradient(135deg,#1e90ff,#00d1b2)','W'),51.96,540,1220,'K-DRAMAS','#1eb0e0']];
  s.A=A.map(r=>{const e=N('div','c',r[0],el,`top:${r[3]}px;left:${r[2]}px`);e._t=r[1];const g=N('div','c tag',r[4],el,`top:${r[3]+210}px;left:${r[2]}px;background:${r[5]};color:#fff;font-size:30px`);e._g=g;return e});
  s.A[0]._gt=49.18;s.A[1]._gt=51.04;s.A[2]._gt=52.76;
  sfx(46.42,'pop',.7);sfx(47.5,'pop2',.6);A.forEach(r=>{sfx(r[1],'popup',1);sfx(r[1]+.03,'click',.5)});[49.18,51.04,52.76].forEach(x=>sfx(x,'pop',.6));
},(t,s)=>{pop(s.t,t,46.4,{dy:-50,blur:12});slide(s.k,t,47.48,{dy:30});s.A.forEach((e,i)=>{pop(e,t,e._t-.05,{from:0,dy:-120,r:i%2?12:-12});if(t>e._t+.4)T(e,{y:Math.sin(t*2.5+i*1.7)*9,o:1});pop(e._g,t,e._gt,{from:1.6})})},{tr:'spin',col:'#f107a3',ch:C5});

// 12. MAIS IL Y A TOUJOURS LE MÊME MOMENT — ÉPISODES GRATUITS S'ARRÊTENT
scene(53.4,58.7,(el,s)=>{
  s.t=N('div','c h',`MAIS IL Y A TOUJOURS<br>LE MÊME <span class="red">MOMENT</span>…`,el,'top:330px;font-size:76px;line-height:1.02');
  s.ph=N('div','c',phone(460,820,`${CLIPI('humil/0045.jpg')}<div style="position:absolute;left:0;right:0;bottom:0;height:220px;background:linear-gradient(transparent,rgba(0,0,0,.85))"></div><div class="m" style="position:absolute;left:24px;bottom:70px;font-size:26px">ÉPISODE 12 / 80</div><div style="position:absolute;left:24px;right:24px;bottom:40px;height:8px;border-radius:4px;background:rgba(255,255,255,.25)"><i class="pg" style="display:block;height:100%;width:0;background:#ff5c8a;border-radius:4px"></i></div>
    <div class="pw" style="position:absolute;inset:0;background:rgba(8,8,12,.88);display:flex;flex-direction:column;align-items:center;justify-content:center;opacity:0"><div class="lk">${LOCK(170)}</div><div class="h" style="font-size:44px;margin-top:20px;text-align:center">ÉPISODES GRATUITS<br><span style="color:#ff3b3b">TERMINÉS</span></div></div>`),el,'top:960px');
  s.i=N('div','c tag',`⚠️ AU MOMENT LE PLUS IMPORTANT`,el,'top:1450px;background:#ff3b3b;color:#fff;font-size:42px');
  sfx(53.48,'pop',.7);sfx(53.7,'whoosh',.5);sfx(56.2,'error',1.1);sfx(56.22,'thud',1);shake(56.2,14);flash(56.2,.3);sfx(57.12,'pop2',.8);sfx(58.48,'impact',.8);
},(t,s)=>{pop(s.t,t,53.45,{dy:-50,blur:12});T(s.ph,{y:(1-oQ(P(t,53.6,.5)))*800,ry:Math.sin(t*1.4)*6,o:1,s:1});
  s.ph.querySelector('.pg').style.width=Math.min(96,lerp(30,96,clamp((t-53.6)/2.6)))+'%';const pw=s.ph.querySelector('.pw');pw.style.opacity=clamp((t-56.2)/.12);s.ph.querySelector('.lk').style.transform=`scale(${t<56.2?0:oB(P(t,56.2,.35))})`;
  pop(s.i,t,57.1,{dy:40});if(t>58.46&&t<58.66)T(s.i,{s:1.1,o:1})},{tr:'up',col:'#ff3b3b',ch:C5});

// 13. POUR CONNAÎTRE LA SUITE : DES PIÈCES OU UN ABONNEMENT
scene(58.7,61.85,(el,s)=>{s.bg=['s3',150];
  s.t=N('div','c h',`POUR CONNAÎTRE<br>LA <span class="gold">SUITE</span>…`,el,'top:430px;font-size:96px;line-height:1');
  s.C=[0,1,2,3,4].map(i=>N('div','c em','🪙',el,`top:780px;left:${300+i*120}px;font-size:110px`));
  s.p=N('div','c h gold',`DES PIÈCES`,el,'top:960px;font-size:84px');
  s.o=N('div','c m',`OU`,el,'top:1090px;font-size:40px;color:#bbb');
  s.ab=N('div','c',`<div style="background:linear-gradient(135deg,#f4c24d,#ff9a3b);color:#111;border-radius:26px;padding:22px 46px;box-shadow:0 20px 60px rgba(244,194,77,.35)"><div class="h" style="font-size:60px;color:#111">👑 ABONNEMENT VIP</div></div>`,el,'top:1240px');
  sfx(58.8,'pop',.7);[60.4,60.48,60.56,60.64,60.72].forEach(x=>sfx(x,'coin',.6));sfx(61.04,'pop2',.6);sfx(61.3,'stamp',1);
},(t,s)=>{pop(s.t,t,58.76,{dy:-50,blur:12});s.C.forEach((e,i)=>{const x=60.4+i*.08;T(e,{y:t<x?-900:lerp(-900,0,oB(P(t,x,.4))),r:(t-x)*120,o:t>x?1:0,s:1})});pop(s.p,t,60.44,{from:1.6});slide(s.o,t,61.0,{dy:20});stampIn(s.ab,t,61.28,-3)},{tr:'zoom',col:'#f4c24d',ch:C5});

// 14. C'EST LÀ QU'INTERVIENT LA CARTE APPLE
scene(61.85,64.5,(el,s)=>{s.bg=['s12',87];
  s.t=N('div','c h',`C'EST LÀ QU'INTERVIENT`,el,'top:360px;font-size:72px');
  s.rays=N('div','c',RAYS,el,'top:760px');
  s.card=N('div','c',appleCard(300),el,'top:760px');
  s.lb=N('div','c h gold glow',`LA CARTE APPLE`,el,'top:1080px;font-size:104px');
  sfx(61.9,'whoosh',.5);sfx(62.3,'riser',.5);sfx(62.98,'boom',1.1);sfx(63.0,'shine',.8);flash(62.98,.45);shake(62.98,14);
},(t,s)=>{pop(s.t,t,61.92,{dy:-50,blur:12});T(s.rays,{r:t*25,s:t<62.98?0:oB(P(t,62.98,.4)),o:t>62.98?1:0});pop(s.card,t,62.94,{from:.2,r:-25,blur:16});if(t>63.35)T(s.card,{ry:Math.sin(t*1.8)*16,rx:6,o:1,s:1});pop(s.lb,t,63.24,{from:1.8,blur:10})},{tr:'zoom',col:'#f4c24d',ch:C6});

// 15. SUR iPHONE, TU L'AJOUTES À APPLE STORE
scene(64.5,66.1,(el,s)=>{
  s.ph=N('div','c',phone(480,860,`<div style="position:absolute;inset:0;background:linear-gradient(180deg,#1c1c22,#0a0a0d)"></div><div style="position:absolute;top:90px;left:0;right:0;text-align:center">${ico('apple',110,'#fff')}<div class="h" style="font-size:44px;margin-top:10px">APPLE STORE</div></div>
    <div class="cd" style="position:absolute;left:50%;top:330px;transform:translateX(-50%)">${appleCard(170)}</div>
    <div class="ok" style="position:absolute;left:30px;right:30px;bottom:60px;height:100px;border-radius:24px;background:#0a84ff;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:36px">AJOUTER</div>`),el,'top:900px');
  s.t=N('div','c h',`SUR <span class="blue">iPHONE</span>`,el,'top:330px;font-size:84px');
  sfx(64.1,'pop',.6);sfx(64.6,'whoosh',.5);sfx(65.3,'click',1);sfx(65.4,'success',.9);
},(t,s)=>{pop(s.t,t,64.52,{dy:-50,blur:12});T(s.ph,{y:(1-oQ(P(t,64.5,.45)))*700,ry:Math.sin(t*1.5)*6,o:1,s:1});
  const cd=s.ph.querySelector('.cd');cd.style.transform=`translateX(-50%) translateY(${t<64.75?-700:lerp(-700,0,oB(P(t,64.75,.45)))}px) rotate(${t<65.2?-8:0}deg)`;
  const ok=s.ph.querySelector('.ok');ok.textContent=t>65.36?'✓ AJOUTÉE':'AJOUTER';ok.style.background=t>65.36?'#2bd97c':'#0a84ff';ok.style.transform=`scale(${t>65.28&&t<65.38?.93:1})`},{tr:'up',col:'#0a84ff',ch:C6});

// 16. DÉBLOQUER TES ÉPISODES ET T'ABONNER À TES APPLIS DE DRAMAS
scene(66.1,70.5,(el,s)=>{s.bg=['s12',87];
  s.t=N('div','c m',`AVEC ELLE, NON SEULEMENT TU POURRAS…`,el,'top:340px;font-size:34px;color:#f4c24d');
  s.lk=N('div','c',LOCK(220),el,'top:620px');
  s.d=N('div','c h green glow',`DÉBLOQUER<br>TES ÉPISODES`,el,'top:900px;font-size:92px;line-height:1');
  s.ab=N('div','c',`<div style="display:flex;gap:26px">${[['〰','linear-gradient(135deg,#7b2ff7,#f107a3)'],['▶','linear-gradient(135deg,#ff3b3b,#ff9a3b)'],['W','linear-gradient(135deg,#1e90ff,#00d1b2)']].map(a=>`<div style="position:relative;width:170px;height:170px;border-radius:40px;background:${a[1]};display:flex;align-items:center;justify-content:center;font-size:76px;font-weight:900">${a[0]}<div class="ck" style="position:absolute;right:-14px;bottom:-14px;width:64px;height:64px;border-radius:50%;background:#2bd97c;color:#04150b;font-size:40px;display:flex;align-items:center;justify-content:center;opacity:0">✓</div></div>`).join('')}</div>`,el,'top:1240px');
  s.ta=N('div','c tag',`T'ABONNER À TES APPLIS DE DRAMAS`,el,'top:1440px;background:#fff;color:#111;font-size:40px');
  sfx(66.2,'pop',.6);sfx(67.76,'click',1);sfx(67.8,'success',1);flash(67.76,.25);sfx(68.96,'pop2',.8);[69.5,69.65,69.8].forEach(x=>sfx(x,'blip',.7));sfx(70.06,'pop',.6);
},(t,s)=>{slide(s.t,t,66.15,{dy:-30});pop(s.lk,t,66.5,{from:.3});s.lk.querySelector('.sh').setAttribute('transform',`translate(${t>67.76?20*oC(P(t,67.76,.25)):0},${t>67.76?-26*oB(P(t,67.76,.3)):0})`);
  pop(s.d,t,67.74,{from:1.8,blur:10});pop(s.ab,t,68.94,{dy:80});s.ab.querySelectorAll('.ck').forEach((c,i)=>{const x=69.5+i*.15;c.style.opacity=t>x?1:0;c.style.transform=`scale(${t<x?0:oB(P(t,x,.3))})`});pop(s.ta,t,69.0,{dy:40})},{tr:'zoom',col:'#2bd97c',ch:C6});

// 17. PLUS DE STOCKAGE iCLOUD SUR TON iPHONE
scene(70.5,73.86,(el,s)=>{s.bg=['s12',87];
  s.t=N('div','c m',`MAIS TU POURRAS ÉGALEMENT`,el,'top:380px;font-size:38px;color:#ddd');
  s.i=N('div','c',`<div style="display:flex;align-items:center;gap:24px">${ico('icloud',140,'#3693f3')}<div class="h" style="font-size:120px">iCLOUD<span class="blue">+</span></div></div>`,el,'top:620px');
  s.r=N('div','c h',`ACHÈTE PLUS DE <span class="blue">STOCKAGE</span>`,el,'top:830px;font-size:72px');
  s.st=N('div','c card',STOR('STOCKAGE iPHONE','#ff3b3b'),el,'top:1080px');
  sfx(70.55,'whoosh',.5);sfx(71.5,'pop',.8);sfx(72.2,'boom',.9);sfx(72.24,'shine',.7);flash(72.2,.3);sfx(73.0,'click',.8);sfx(73.44,'success',1);
},(t,s)=>{slide(s.t,t,70.55,{dy:-30});pop(s.r,t,71.5,{dy:50,blur:10});pop(s.i,t,72.18,{from:.3,blur:14});pop(s.st,t,72.6,{dy:60});const k=oC(P(t,73.44,.4));bar(s.st,t<73.44?lerp(70,98,clamp((t-72.6)/.8)):lerp(98,22,k),t>73.44?'#2bd97c':'#ff3b3b')},{tr:'zoom',col:'#3693f3',ch:C6});

// 18. T'ABONNER À APPLE MUSIC, SNAPCHAT+, ET BIEN D'AUTRES
scene(73.86,77.3,(el,s)=>{
  s.t=N('div','c h',`T'ABONNER À…`,el,'top:400px;font-size:86px');
  const D=[[tileI(IMG('applemusic.png'),'APPLE MUSIC','#fa2d48'),74.52,330,800],[tileI(IMG('snapplus.jpg'),'SNAPCHAT+','#fffc00'),75.6,750,800]];
  s.D=D.map((d,i)=>{const e=N('div','c',d[0],el,`top:${d[3]}px;left:${d[2]}px`);e._t=d[1];return e});
  s.more=N('div','tag c',`+ BIEN D'AUTRES`,el,'top:1200px;background:#f4c24d;color:#111;font-size:52px');
  sfx(73.9,'whoosh',.5);D.forEach(d=>{sfx(d[1],'popup',.9);sfx(d[1]+.03,'click',.5)});sfx(76.84,'pop',.9);
},(t,s)=>{pop(s.t,t,73.92,{dy:-50,blur:12});s.D.forEach((e,i)=>{pop(e,t,e._t-.05,{from:0,dy:-120,r:(i%2?12:-12)});if(t>e._t+.4)T(e,{y:Math.sin(t*2.5+i*1.7)*9,o:1,r:Math.sin(t*1.5+i)*3})});pop(s.more,t,76.8,{from:2})},{tr:'spin',col:'#a07cff',ch:C6});

// 19. POUR L'AVOIR AU GABON, C'EST SIMPLE
scene(77.3,79.62,(el,s)=>{s.bg=['s17',193];
  s.t=N('div','c h',`POUR L'AVOIR<br>AU <span class="green">GABON</span>`,el,'top:520px;font-size:100px;line-height:1');
  s.m=N('div','c',gabonSVG(260,'#2bd97c'),el,'top:850px');
  s.s=N('div','c tag',`C'EST SIMPLE ✓`,el,'top:1100px;background:#2bd97c;color:#04150b;font-size:52px');
  sfx(77.84,'pop',.8);sfx(78.64,'success',.8);
},(t,s)=>{pop(s.t,t,77.36,{dy:-50,blur:12});mapU(s.m,t,77.7);pop(s.s,t,78.6,{from:1.8})},{tr:'zoom',col:'#2bd97c',ch:C7});

// 20. CONTACTE ARCHANGE THE STORE
scene(79.62,83.2,(el,s)=>{s.bg=['s17',193];
  s.t=N('div','c m',`IL TE SUFFIT DE CONTACTER`,el,'top:380px;font-size:40px;color:#2bd97c');
  s.logo=N('div','c',LOGO(780),el,'top:860px');
  s.ln=N('div','c',`<div style="width:760px;height:3px;background:linear-gradient(90deg,transparent,#f4c24d,transparent)"></div>`,el,'top:1080px');
  s.ref=N('div','c m',`LE STORE EN LIGNE DE RÉFÉRENCE AU GABON`,el,'top:1130px;font-size:32px;color:#f4c24d');
  sfx(79.7,'pop',.6);sfx(79.8,'riser',.5);sfx(80.26,'boom',1);sfx(80.3,'shine',.8);flash(80.26,.45);shake(80.26,10);sfx(81.5,'whoosh2',.4);
},(t,s)=>{slide(s.t,t,79.66,{dy:-40});const lk=P(t,80.23,.5);T(s.logo,{s:t<80.23?0:lerp(1.6,1,oQ(lk)),o:clamp(lk*3),b:(1-oQ(lk))*24});
  s.ln.firstChild.style.width=760*oC(P(t,81.4,.5))+'px';T(s.ln,{o:1});slide(s.ref,t,81.5,{dy:30})},{tr:'zoom',col:'#f4c24d',ch:C7});

// 21. AIRTEL MONEY — LE TOUR EST JOUÉ
scene(83.2,85.9,(el,s)=>{
  s.ph=N('div','c',phone(560,980,`<div style="position:absolute;inset:0;background:linear-gradient(180deg,#e40000,#8a0000)"></div>
   <div style="position:absolute;top:100px;left:0;right:0;text-align:center">${ico('airtel',120)}<div class="h" style="font-size:56px;margin-top:10px">AIRTEL MONEY</div></div>
   <div style="position:absolute;left:36px;right:36px;top:420px;background:rgba(0,0,0,.25);border-radius:26px;padding:26px;text-align:left"><div class="m" style="font-size:22px;opacity:.8;letter-spacing:.05em">BÉNÉFICIAIRE</div><div style="font-weight:800;font-size:38px">Archange The Store</div><div class="m" style="font-size:22px;opacity:.8;margin-top:14px;letter-spacing:.05em">PAIEMENT</div><div style="font-weight:800;font-size:38px">Carte Apple</div></div>
   <div class="st" style="position:absolute;left:36px;right:36px;bottom:90px;height:110px;border-radius:26px;background:#fff;color:#c00000;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:40px">PAYER</div>
   <div class="ok" style="position:absolute;inset:0;background:#0f9d58;display:flex;flex-direction:column;align-items:center;justify-content:center;opacity:0"><div style="width:200px;height:200px;border-radius:50%;background:#fff;color:#0f9d58;font-size:130px;font-weight:900;display:flex;align-items:center;justify-content:center">✓</div><div class="h" style="font-size:60px;margin-top:30px">PAIEMENT<br>RÉUSSI</div></div>`),el,'top:860px');
  s.tq=N('div','c h',`TRANQUILLEMENT`,el,'top:240px;font-size:80px');
  s.j=N('div','tag c',`ET LE TOUR EST JOUÉ ✨`,el,'top:1420px;background:#f4c24d;color:#111;font-size:40px');
  sfx(83.62,'pop',.8);sfx(84.24,'click',.8);sfx(84.6,'success',1);sfx(84.62,'coin',.6);flash(84.6,.3);
},(t,s)=>{T(s.ph,{y:(1-oQ(P(t,83.2,.45)))*500,ry:Math.sin(t*1.5)*8,o:1,s:1});slide(s.tq,t,83.6,{dx:-300});
  const st=s.ph.querySelector('.st');st.style.transform=`scale(${t>84.24&&t<84.4?.93:1})`;st.textContent=t>84.4?'…':'PAYER';
  const ok=s.ph.querySelector('.ok');ok.style.opacity=clamp((t-84.6)/.15);ok.firstChild.style.transform=`scale(${t<84.6?0:oB(P(t,84.6,.35))})`;pop(s.j,t,85.5,{from:2})},{tr:'up',col:'#e40000',ch:C7});

// 22. CONTACTS
scene(85.9,90.2,(el,s)=>{s.bg=['s19',141];
  s.e=N('div','c h',`ENVOIE-NOUS<br>UN <span class="green">MESSAGE</span>`,el,'top:360px;font-size:100px;line-height:1');
  s.wa=N('div','c card',`<div style="display:flex;align-items:center;gap:30px;padding:36px 46px;width:940px"><div style="width:150px;height:150px;border-radius:40px;background:#25D366;display:flex;align-items:center;justify-content:center">${ico('whatsapp',100)}</div><div style="text-align:left"><div class="m" style="font-size:28px;color:#25D366">WHATSAPP</div><div class="h num" style="font-size:72px;font-family:JB;letter-spacing:-.03em"></div></div></div>`,el,'top:760px');
  s.ig=N('div','c card',`<div style="display:flex;align-items:center;gap:30px;padding:36px 46px;width:940px"><div style="width:150px;height:150px;border-radius:40px;background:radial-gradient(circle at 30% 107%,#fdf497 0%,#fd5949 45%,#d6249f 60%,#285AEB 90%);display:flex;align-items:center;justify-content:center">${ico('instagram',96)}</div><div style="text-align:left"><div class="m" style="font-size:28px;color:#ff5c8a">INSTAGRAM</div><div class="h" style="font-size:60px;text-transform:none">@archangethestore_</div></div></div>`,el,'top:1060px');
  s.sc=N('div','tag c',`📲 LE NUMÉRO EST À L'ÉCRAN`,el,'top:1290px;background:rgba(37,211,102,.18);color:#7dffb0');
  sfx(87.08,'notif',.9);for(let i=0;i<14;i++)sfx(87.16+i*.06,'key',.3);sfx(87.8,'pop2',.5);sfx(89.72,'pop',.9);
},(t,s)=>{pop(s.e,t,85.95,{dy:-60,blur:12});pop(s.wa,t,87.0,{dx:-700,from:.9,blur:10});
  const num='+33 7 51 23 78 53';s.wa.querySelector('.num').textContent=num.slice(0,Math.floor(clamp((t-87.16)/.85)*num.length))||' ';
  pop(s.ig,t,89.3,{dx:700,from:.9,blur:10});pop(s.sc,t,87.76,{dy:30});if(t>89.25)s.sc.style.opacity=0},{tr:'zoom',col:'#25D366',ch:C8});

// 23. ET TOI, C'EST QUOI LA SÉRIE QUI T'A FAIT VEILLER JUSQU'AU MATIN ? — FIN
scene(90.2,96.5,(el,s)=>{s.ft=['s1',127,.8,20];
  s.t=N('div','c h',`ET TOI ?`,el,'top:420px;font-size:130px');
  s.q=N('div','c h',`C'EST QUOI LA <span style="color:#ff5c8a">SÉRIE</span><br>QUI T'A FAIT VEILLER<br>JUSQU'AU <span class="gold">MATIN</span> ? 🌙`,el,'top:740px;font-size:70px;line-height:1.05');
  s.cm=N('div','c card',`<div style="width:900px;padding:30px 36px;text-align:left;white-space:normal;background:rgba(10,10,14,.75);border-radius:36px"><div class="m" style="font-size:24px;color:#888">COMMENTAIRES</div>
    <div style="display:flex;align-items:center;gap:20px;margin-top:22px"><div style="width:90px;height:90px;border-radius:50%;background:#2a2a33;display:flex;align-items:center;justify-content:center;font-size:50px">👤</div>
    <div style="flex:1;background:rgba(255,255,255,.08);border-radius:40px;padding:20px 28px;font-weight:800;font-size:40px"><span class="ty" style="color:#ff5c8a"></span><span class="cu" style="color:#ff5c8a">|</span></div></div></div>`,el,'top:1120px');
  s.end=N('div','c',`<div style="background:rgba(5,5,6,.82);padding:60px 70px;border-radius:40px">${LOGO(600)}<div class="m" style="font-size:30px;margin-top:30px;color:#25D366">WHATSAPP · +33 7 51 23 78 53</div><div class="m" style="font-size:30px;margin-top:10px;color:#ff5c8a;text-transform:none">IG · @archangethestore_</div></div>`,el,'top:860px');
  sfx(90.24,'impact',.8);sfx(91.3,'pop',.8);sfx(92.56,'shine',.5);sfx(93.05,'pop2',.8);for(let i=0;i<12;i++)sfx(93.2+i*.07,'key',.35);sfx(94.1,'notif',.9);sfx(94.6,'boom',.9);sfx(94.64,'shine',.6);flash(94.6,.4);
},(t,s)=>{
  const ph=t<94.55?0:1;[s.t,s.q,s.cm].forEach(e=>e.style.display=ph==0?'':'none');s.end.style.display=ph==1?'':'none';
  stampIn(s.t,t,90.24,-4);pop(s.q,t,91.3,{dy:50,blur:12});pop(s.cm,t,93.0,{dy:120,from:.9});const tx='Mariée au milliardaire 🌙 3h du mat';s.cm.querySelector('.ty').textContent=tx.slice(0,Math.floor(clamp((t-93.2)/.85)*tx.length));s.cm.querySelector('.cu').style.opacity=Math.floor(t*3)%2;
  pop(s.end,t,94.6,{from:.5,blur:18});
},{tr:'zoom',col:'#ff5c8a',ch:C9});
