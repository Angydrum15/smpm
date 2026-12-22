const C1='01 · LE 24 DÉCEMBRE',C2='02 · LA SORTIE',C3='03 · LE DERNIER TOUR',C4='04 · TU ES OÙ ?',C5='05 · LES SOUVENIRS',C6='06 · LA CARTE APPLE',C7='07 · ARCHANGE THE STORE',C8='08 · CONTACT',C9='09 · À TOI';
const CAL=(d,m,col='#ff3b3b')=>`<div style="width:340px;border-radius:30px;overflow:hidden;background:#f7f5ef;box-shadow:0 40px 100px rgba(0,0,0,.6);text-align:center"><div class="cm" style="background:${col};color:#fff;font-weight:900;font-size:44px;padding:16px 0;font-family:JB">${m}</div><div class="cd" style="font-weight:900;font-size:190px;color:#111;line-height:1.1;padding:10px 0 20px">${d}</div></div>`;
const STOR=(lbl,col)=>`<div style="width:860px;padding:28px 36px;text-align:left"><div style="display:flex;align-items:center;gap:18px">${ico('icloud',70,'#3693f3')}<div class="h" style="font-size:44px">${lbl}</div><div class="h sv" style="margin-left:auto;font-size:44px;font-family:JB;color:${col}">0 %</div></div><div class="bar" style="height:30px;margin-top:16px;border-radius:15px"><i class="fill" style="width:0;background:${col};border-radius:15px"></i></div></div>`;
function bar(s,pct,col){const f=s.querySelector('.fill'),v=s.querySelector('.sv');f.style.width=pct+'%';f.style.background=col;v.textContent=Math.round(pct)+' %';v.style.color=col}
const MSG=(txt,col,side='l')=>bubble(txt,side,col);
const STEP=(em,lbl,sub,col)=>`<div style="display:flex;align-items:center;gap:26px;padding:18px 36px;width:780px;border-left:10px solid ${col};border-radius:22px"><span class="em" style="font-size:78px">${em}</span><div style="text-align:left"><div class="m" style="font-size:26px;color:#bbb">${sub}</div><div class="h" style="font-size:58px">${lbl}</div></div></div>`;

// 1. CETTE FIN D'ANNÉE, DANS CE GABON-LÀ
scene(0,1.95,(el,s)=>{s.ft=['s1',127];
  s.k=N('div','c m',`<span style="color:#f4c24d">●</span> CETTE FIN D'ANNÉE`,el,'top:520px;font-size:46px;color:#ddd');
  s.t=N('div','c h',`DANS CE <span class="green">GABON</span>-LÀ 🇬🇦`,el,'top:720px;font-size:104px');
  sfx(.03,'boom',.9);sfx(.1,'whoosh2',.5);sfx(1.22,'impact',.9);flash(1.22,.3);
},(t,s)=>{slide(s.k,t,.05,{dy:-40});pop(s.t,t,1.2,{from:1.8,blur:14})},{tr:'zoom',col:'#f4c24d',ch:C1,wh:false});

// 2. ILS VONT SORTIR LE 24 DÉCEMBRE : « J'ARRIVE JE NE DURE PAS »
scene(1.95,6.7,(el,s)=>{s.ft=['s17',193];
  s.t=N('div','c h',`IL Y A DES GENS QUI<br>VONT ENCORE <span class="gold">SORTIR</span>`,el,'top:400px;font-size:76px;line-height:1.02');
  s.cl=N('div','c',CAL('24','DÉCEMBRE'),el,'top:790px');
  s.m=N('div','c',MSG("J'arrive, je ne dure pas !",'#25a35a','l'),el,'top:1180px;left:520px');
  sfx(2.0,'pop',.6);sfx(3.5,'pop2',.6);sfx(3.9,'stamp',1);shake(3.9,8);sfx(5.28,'notif',1);
},(t,s)=>{pop(s.t,t,2.0,{dy:-50,blur:12});pop(s.cl,t,3.88,{from:.3,r:-8,rr:-3});pop(s.m,t,5.26,{from:.4,dx:-200})},{tr:'up',col:'#ff3b3b',ch:C1});

// 3. ILS VONT RENTRER LE 1ER JANVIER 2027
scene(6.7,9.55,(el,s)=>{s.ft=['s3',150];
  s.t=N('div','c h',`… ET RENTRER<br>CHEZ EUX LE`,el,'top:430px;font-size:92px;line-height:1');
  s.cl=N('div','c',CAL('24','DÉCEMBRE'),el,'top:860px');
  s.y=N('div','c h gold glow',`2027`,el,'top:1180px;font-size:120px');
  sfx(6.8,'pop',.6);for(let i=0;i<8;i++)sfx(7.6+i*.08,'flip',.6);sfx(8.3,'stamp',1.1);shake(8.3,12);flash(8.3,.3);sfx(8.64,'shine',.8);
},(t,s)=>{pop(s.t,t,6.76,{dy:-50,blur:12});T(s.cl,{o:1,s:1,r:t>8.3?-4:0});const d=['24','25','26','27','28','29','30','31','1'];const k=t<7.6?0:Math.min(8,Math.floor((t-7.6)/.09)+1);s.cl.querySelector('.cd').textContent=d[k];const jan=k==8;s.cl.querySelector('.cm').textContent=jan?'JANVIER':'DÉCEMBRE';s.cl.querySelector('.cm').style.background=jan?'#0a84ff':'#ff3b3b';if(jan)T(s.cl,{s:lerp(1.25,1,oB(P(t,8.3,.3))),r:-4,o:1});pop(s.y,t,8.62,{from:1.8,blur:10})},{tr:'zoom',col:'#0a84ff',ch:C1});

// 4. AU GABON, UNE SORTIE N'EST JAMAIS UNE SIMPLE SORTIE
scene(9.55,13.45,(el,s)=>{s.ft=['s16',139];
  s.k=N('div','c m',`🇬🇦 AU GABON, EN FIN D'ANNÉE`,el,'top:430px;font-size:42px;color:#2bd97c');
  s.t=N('div','c h',`UNE SORTIE N'EST<br><span class="red">JAMAIS</span> JUSTE UNE`,el,'top:700px;font-size:88px;line-height:1.02');
  s.s=N('div','c',`<div style="border:10px solid #f4c24d;border-radius:20px;padding:10px 40px"><div class="h" style="font-size:100px;color:#f4c24d">SIMPLE SORTIE</div></div>`,el,'top:1000px');
  sfx(9.6,'whoosh',.5);sfx(11.44,'pop',.8);sfx(11.96,'thud',.8);sfx(12.7,'stamp',1);
},(t,s)=>{slide(s.k,t,9.6,{dy:-30});pop(s.t,t,11.42,{dy:-50,blur:12});stampIn(s.s,t,12.68,-4)},{tr:'zoom',col:'#f4c24d',ch:C2});

// 5a. UN VERRE → ANNIVERSAIRE → BOÎTE → MAQUIS
scene(13.45,20.6,(el,s)=>{s.bg=['s9',196];
  s.ln=N('div','',``,el,'position:absolute;left:150px;top:390px;width:8px;height:0;background:linear-gradient(#f4c24d,#ff5c8a);border-radius:4px');
  const L=[['🍹','UN VERRE','TU SORS POUR',14.08,'#f4c24d'],['🎂','UN ANNIVERSAIRE','UN AMI T\'APPELLE POUR',15.58,'#ff5c8a'],['🪩','LA BOÎTE','ENSUITE…',17.78,'#a07cff'],['🍗','LE MAQUIS','POUR MANGER',19.62,'#2bd97c']];
  s.L=L.map((r,i)=>{const e=N('div','c card',STEP(r[0],r[1],r[2],r[4]),el,`top:${470+i*215}px;left:560px`);e._t=r[3];return e});
  s.L.forEach(e=>{sfx(e._t,'pop2',.9);sfx(e._t-.05,'whoosh2',.4)});sfx(18.0,'boom',.6);
},(t,s)=>{s.L.forEach((e,i)=>{pop(e,t,e._t-.06,{dx:700,from:.9,blur:10});if(t>e._t+.5)e.style.opacity=(i==s.L.filter(x=>t>x._t).length-1)?1:.55});const n=s.L.filter(x=>t>x._t).length;s.ln.style.height=Math.max(0,(n-1)*215+80)+'px'},{tr:'left',col:'#ff5c8a',ch:C2});

// 5b. AU MATIN LA PLAGE — LE SOIR, ENCORE UNE FÊTE
scene(20.6,25.3,(el,s)=>{s.ft=['s6',153];
  s.n=N('div','',``,el,'position:absolute;left:-100px;top:-100px;width:1280px;height:2120px;background:#050a1e;opacity:0');
  s.sun=N('div','c em',`☀️`,el,'top:470px;font-size:170px');
  s.p=N('div','c',STEP('🏖️','LA PLAGE','AU MATIN, QUELQU\'UN PROPOSE','#5aa9ff'),el,'top:720px');
  s.mo=N('div','c em',`🌙`,el,'top:470px;font-size:170px');
  s.f=N('div','c',STEP('🎉','ENCORE UNE FÊTE','ET LE SOIR…','#a07cff'),el,'top:960px');
  sfx(20.66,'shine',.6);sfx(22.08,'pop2',.9);sfx(22.7,'whoosh',.6);sfx(24.38,'pop2',.9);sfx(24.42,'confetti',.6);
},(t,s)=>{const k=oC(P(t,22.62,.6));s.n.style.opacity=k*.55;pop(s.sun,t,20.64,{from:.3});if(t>22.62)T(s.sun,{y:k*500,o:1-k,s:1});pop(s.mo,t,22.9,{dy:-300,from:.6});pop(s.p,t,22.06,{dx:-700,from:.9,blur:10});pop(s.f,t,24.36,{dx:700,from:.9,blur:10})},{tr:'zoom',col:'#5aa9ff',ch:C2});

// 6a. TU NE SAIS PLUS QUEL JOUR ON EST — DORMI CHEZ 3 PERSONNES
scene(25.3,28.62,(el,s)=>{s.ft=['s17',193,1,60];
  s.t=N('div','c h',`TU NE SAIS PLUS<br>QUEL <span class="gold">JOUR</span> ON EST`,el,'top:430px;font-size:88px;line-height:1');
  s.d=N('div','c',`<div class="h dd" style="font-family:JB;font-size:110px;background:#0b0b0e;border-radius:24px;padding:10px 40px;color:#f4c24d">LUN ?</div>`,el,'top:720px');
  s.H=[0,1,2].map(i=>N('div','c em','🏠',el,`top:1020px;left:${320+i*220}px;font-size:140px`));
  s.l=N('div','c tag',`DORMI CHEZ 3 PERSONNES DIFFÉRENTES`,el,'top:1200px;background:#fff;color:#111;font-size:38px');
  sfx(25.36,'pop',.6);for(let i=0;i<10;i++)sfx(25.9+i*.07,'tick',.4);[27.3,27.5,27.7].forEach(x=>sfx(x,'pop2',.7));
},(t,s)=>{pop(s.t,t,25.34,{dy:-50,blur:12});pop(s.d,t,25.86,{from:.5});const D=['LUN ?','MAR ?','MER ?','JEU ?','VEN ?','SAM ?','DIM ?'];s.d.querySelector('.dd').textContent=t<26.6?D[Math.floor(t*14)%7]:'???';s.H.forEach((e,i)=>pop(e,t,27.3+i*.2,{from:0,dy:-200}));pop(s.l,t,27.78,{dy:40})},{tr:'up',col:'#f4c24d',ch:C2});

// 6b. TON TÉLÉPHONE A VÉCU PLUS QUE TOI
scene(28.62,30.55,(el,s)=>{s.bg=['s3',150];
  s.t=N('div','c h',`TON <span class="blue">TÉLÉPHONE</span><br>A VÉCU PLUS QUE TOI`,el,'top:430px;font-size:84px;line-height:1');
  s.ph=N('div','c',phone(380,700,`<div style="position:absolute;inset:0;background:linear-gradient(180deg,#1c1c22,#0a0a0d)"></div><div class="m" style="position:absolute;right:30px;top:40px;font-size:30px;color:#ff3b3b">🔋 3 %</div><div style="position:absolute;left:24px;right:24px;top:150px;display:flex;flex-direction:column;gap:14px">${['📸 2 847 photos','🎥 412 vidéos','💬 99+ messages','📞 23 appels manqués'].map((x,i)=>`<div class="nt" style="background:rgba(255,255,255,.12);border-radius:20px;padding:16px 20px;font-weight:800;font-size:30px;text-align:left;opacity:0">${x}</div>`).join('')}</div>`),el,'top:1030px');
  sfx(28.66,'whoosh',.5);[29.1,29.3,29.5,29.7].forEach(x=>sfx(x,'notif',.5));sfx(29.9,'pop',.7);
},(t,s)=>{pop(s.t,t,28.66,{dy:-50,blur:12});T(s.ph,{y:(1-oQ(P(t,28.7,.4)))*700,r:Math.sin(t*20)*(t>29.1&&t<29.9?2:0),o:1,s:1});s.ph.querySelectorAll('.nt').forEach((e,i)=>{const x=29.1+i*.2;e.style.opacity=t>x?1:0;e.style.transform=`translateY(${t>x?0:-30}px)`})},{tr:'zoom',col:'#5aa9ff',ch:C2});

// 7. CHAQUE FOIS QUE TU PENSES RENTRER : « ATTENDS, ON FAIT JUSTE UN DERNIER TOUR »
scene(30.55,34.8,(el,s)=>{s.ft=['s19',141];
  s.t=N('div','c h',`CHAQUE FOIS QUE TU<br>PENSES <span class="green">RENTRER</span>… 🏠`,el,'top:430px;font-size:80px;line-height:1.02');
  s.m=N('div','c',MSG('Attends, on fait juste un dernier tour !','#2a2a33','l'),el,'top:900px;left:500px');
  s.r=N('div','c em',`🔄`,el,'top:1150px;font-size:150px');
  sfx(30.6,'pop',.7);sfx(32.96,'notif',.9);sfx(34.2,'swish',.8);
},(t,s)=>{pop(s.t,t,30.58,{dy:-50,blur:12});pop(s.m,t,32.94,{from:.4,dx:-200});pop(s.r,t,34.18,{from:0});if(t>34.4)T(s.r,{r:(t-34.4)*360,o:1,s:1})},{tr:'up',col:'#2bd97c',ch:C3});

// 8. LE DERNIER TOUR DURE UNE SEMAINE
scene(34.8,36.85,(el,s)=>{s.ft=['s19',141,2,50];
  s.t=N('div','c h',`LE DERNIER TOUR DURE…`,el,'top:500px;font-size:80px');
  s.c=N('div','c',`<div class="h cc" style="font-family:JB;font-size:120px;color:#fff">JOUR 1</div>`,el,'top:780px');
  s.w=N('div','c',`<div style="border:12px solid #ff3b3b;border-radius:20px;padding:10px 40px"><div class="h" style="font-size:118px;color:#ff3b3b">UNE SEMAINE</div></div>`,el,'top:1060px');
  sfx(34.86,'pop',.6);for(let i=0;i<7;i++)sfx(35.5+i*.12,'tick',.5);sfx(36.38,'stamp',1.2);sfx(36.4,'impact',.9);shake(36.38,14);flash(36.38,.3);
},(t,s)=>{pop(s.t,t,34.84,{dy:-50,blur:12});pop(s.c,t,35.4,{from:.5});s.c.querySelector('.cc').textContent='JOUR '+Math.min(7,1+Math.max(0,Math.floor((t-35.5)/.12)));stampIn(s.w,t,36.36,-5)},{tr:'zoom',col:'#ff3b3b',ch:C3});

// 9. PENDANT CE TEMPS, À LA MAISON — « TU ES OÙ ? » — « J'ARRIVE »
scene(36.85,42.55,(el,s)=>{
  s.t=N('div','c h',`PENDANT CE TEMPS,<br>À LA <span class="gold">MAISON</span> 🏠`,el,'top:330px;font-size:78px;line-height:1.02');
  s.ph=N('div','c',phone(440,800,`<div style="position:absolute;inset:0;background:linear-gradient(180deg,#2b2b38,#0d0d14)"></div>
    <div class="cl" style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;padding-top:90px"><div class="m" style="font-size:26px;color:#aaa">APPEL ENTRANT…</div><div style="width:150px;height:150px;border-radius:50%;background:#3a3a48;margin-top:30px;display:flex;align-items:center;justify-content:center;font-size:80px">🏠</div><div class="h" style="font-size:52px;margin-top:20px">LA MAISON</div><div style="position:absolute;bottom:70px;display:flex;gap:110px"><div style="width:100px;height:100px;border-radius:50%;background:#ff3b30;display:flex;align-items:center;justify-content:center;font-size:50px">✕</div><div class="ac" style="width:100px;height:100px;border-radius:50%;background:#34c759;display:flex;align-items:center;justify-content:center;font-size:50px">📞</div></div></div>
    <div class="ch2" style="position:absolute;inset:0;padding:110px 24px 0;opacity:0;display:flex;flex-direction:column;gap:22px"><div class="q" style="align-self:flex-start;background:#3a3a48;border-radius:28px 28px 28px 6px;padding:18px 26px;font-weight:800;font-size:40px">Tu es où ?!</div><div class="r" style="align-self:flex-end;background:#25a35a;border-radius:28px 28px 6px 28px;padding:18px 26px;font-weight:900;font-size:48px;opacity:0">J'arrive !</div></div>`),el,'top:1000px');
  s.tg=N('div','c tag',`LA RÉPONSE EST TOUJOURS LA MÊME`,el,'top:1460px;background:#fff;color:#111;font-size:36px');
  sfx(36.9,'whoosh',.5);sfx(38.78,'notif',1);sfx(38.98,'notif',.9);sfx(39.18,'notif',.8);sfx(39.5,'pop2',.9);sfx(40.4,'pop',.7);sfx(41.9,'success',.9);
},(t,s)=>{pop(s.t,t,36.9,{dy:-50,blur:12});T(s.ph,{y:(1-oQ(P(t,37.0,.5)))*800,x:t>38.78&&t<39.45?Math.sin(t*70)*10:0,o:1,s:1});
  const ch=s.ph.querySelector('.ch2');ch.style.opacity=t>39.45?1:0;s.ph.querySelector('.cl').style.opacity=t>39.45?0:1;s.ph.querySelector('.ac').style.transform=`scale(${1+.12*Math.abs(Math.sin(t*8))})`;
  const q=ch.querySelector('.q');q.style.transform=`scale(${t<39.5?0:oB(P(t,39.5,.3))})`;const r=ch.querySelector('.r');r.style.opacity=t>41.88?1:0;r.style.transform=`scale(${t<41.88?0:oB(P(t,41.88,.3))})`;pop(s.tg,t,40.38,{dy:40})},{tr:'up',col:'#25a35a',ch:C4});

// 10a. TU T'AMUSES TELLEMENT — PHOTOS, SNAPS, VIDÉOS — POUR LES SOUVENIRS
scene(42.55,49.62,(el,s)=>{s.ft=['s6',153,1,40];
  s.t=N('div','c h',`TU T'AMUSES<br><span class="gold">TELLEMENT</span>…`,el,'top:380px;font-size:96px;line-height:1');
  s.rec=N('div','',`<div style="position:absolute;inset:40px 30px 30px;border:3px solid rgba(255,255,255,.7);border-radius:30px"></div><div class="m" style="position:absolute;left:70px;top:300px;font-size:34px;display:flex;align-items:center;gap:14px"><span class="rd" style="width:24px;height:24px;border-radius:50%;background:#ff3b30;display:inline-block"></span>REC</div>`,el,'position:absolute;inset:0;opacity:0');
  s.L=[['📸 DES PHOTOS',46.8,'#f4c24d'],[`<span style="display:inline-flex;align-items:center;gap:14px">${ico('snapchat',52,'#111')} DES SNAPS</span>`,47.56,'#fffc00'],['🎥 DES VIDÉOS',48.46,'#ff5c8a']].map((r,i)=>{const e=N('div','c tag',r[0],el,`top:${640+i*160}px;background:${r[2]};color:#111;font-size:54px;padding:18px 36px`);e._t=r[1];return e});
  s.sv=N('div','c m',`💾 POUR LES SOUVENIRS`,el,'top:1140px;font-size:40px;color:#fff');
  sfx(42.6,'pop',.6);sfx(44.8,'riser',.4);[46.8,47.56,48.46].forEach(x=>{sfx(x,'shutter',1);flash(x,.2)});sfx(48.98,'pop',.7);
},(t,s)=>{pop(s.t,t,42.58,{dy:-50,blur:12});s.rec.style.opacity=t>46.3?1:0;s.rec.querySelector('.rd').style.opacity=Math.floor(t*2)%2?.2:1;s.L.forEach((e,i)=>stampIn(e,t,e._t-.03,i%2?3:-3));slide(s.sv,t,48.96,{dy:30})},{tr:'zoom',col:'#f4c24d',ch:C5});

// 10b. METTRE DES STORIES POUR UN PETIT PARAÎTRE
scene(49.62,51.3,(el,s)=>{s.bg=['s12',87];
  s.st=N('div','c',`<div style="display:flex;gap:30px">${[0,1,2,3].map(i=>`<div style="width:170px;height:170px;border-radius:50%;padding:8px;background:conic-gradient(#fdf497,#fd5949,#d6249f,#285AEB,#fdf497)"><div style="width:100%;height:100%;border-radius:50%;background:#15151a;border:6px solid #15151a;display:flex;align-items:center;justify-content:center;font-size:70px" class="em">${['🎉','🏖️','🪩','🎂'][i]}</div></div>`).join('')}</div>`,el,'top:700px');
  s.t=N('div','c h',`DES <span class="rose">STORIES</span>`,el,'top:500px;font-size:110px');
  s.p=N('div','c tag',`✨ POUR UN PETIT PARAÎTRE`,el,'top:960px;background:#ff5c8a;color:#fff;font-size:46px');
  sfx(49.66,'pop',.8);sfx(50.0,'popup',.8);sfx(50.8,'shine',.8);
},(t,s)=>{pop(s.t,t,49.64,{from:1.6,blur:10});pop(s.st,t,49.96,{from:.3});pop(s.p,t,50.78,{dy:40})},{tr:'zoom',col:'#ff5c8a',ch:C5});

// 11. TON iPHONE N'A PLUS DE STOCKAGE — MÉMOIRE SATURÉE
scene(51.3,56.3,(el,s)=>{
  s.t=N('div','c h',`ET À UN MOMENT<br>DONNÉ…`,el,'top:330px;font-size:84px;line-height:1');
  s.ph=N('div','c',phone(480,860,`<img src="clips/s6/0080.jpg" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover"><div class="m" style="position:absolute;left:24px;top:40px;font-size:28px;display:flex;align-items:center;gap:10px"><span class="rd" style="width:20px;height:20px;border-radius:50%;background:#ff3b30;display:inline-block"></span>REC 00:47</div>
    <div style="position:absolute;left:24px;right:24px;bottom:40px;background:rgba(0,0,0,.65);border-radius:20px;padding:16px 20px"><div style="display:flex;justify-content:space-between;font-weight:800;font-size:26px"><span>Stockage iPhone</span><span class="sv">0 %</span></div><div style="height:16px;border-radius:8px;background:rgba(255,255,255,.2);margin-top:10px;overflow:hidden"><i class="fill" style="display:block;height:100%;width:0"></i></div></div>
    <div class="al" style="position:absolute;left:30px;right:30px;top:280px;background:rgba(245,245,247,.97);color:#111;border-radius:30px;padding:30px;text-align:center;opacity:0"><div style="font-size:70px">⚠️</div><div style="font-weight:900;font-size:40px;margin-top:8px">Stockage saturé</div><div style="font-weight:600;font-size:26px;color:#555;margin-top:10px">Impossible de prendre la photo.</div></div>`),el,'top:960px');
  sfx(51.4,'whoosh',.5);sfx(53.4,'pop',.6);sfx(54.6,'riser',.5);sfx(55.66,'error',1.1);sfx(55.7,'glitch',.6);shake(55.66,16);flash(55.66,.25);
},(t,s)=>{pop(s.t,t,51.38,{dy:-50,blur:12});T(s.ph,{y:(1-oQ(P(t,51.5,.5)))*700,ry:Math.sin(t*1.5)*6,o:1,s:1});
  s.ph.querySelector('.rd').style.opacity=Math.floor(t*2)%2?.2:1;const v=lerp(70,100,oC(P(t,52.2,3.3)));const col=v>95?'#ff3b3b':v>85?'#f4c24d':'#2bd97c';const f=s.ph.querySelector('.fill');f.style.width=v+'%';f.style.background=col;s.ph.querySelector('.sv').textContent=Math.round(v)+' %';
  const al=s.ph.querySelector('.al');al.style.opacity=t>55.66?1:0;al.style.transform=`scale(${t<55.66?.6:oB(P(t,55.66,.3))})`},{tr:'up',col:'#ff3b3b',ch:C5});

// 12. C'EST LÀ QU'INTERVIENT LA CARTE APPLE
scene(56.3,58.15,(el,s)=>{s.bg=['s12',87];
  s.t=N('div','c h',`C'EST LÀ QU'INTERVIENT`,el,'top:360px;font-size:72px');
  s.rays=N('div','c',RAYS,el,'top:760px');
  s.card=N('div','c',appleCard(300),el,'top:760px');
  s.lb=N('div','c h gold glow',`LA CARTE APPLE`,el,'top:1080px;font-size:104px');
  sfx(56.34,'whoosh',.5);sfx(57.4,'boom',1.1);sfx(57.44,'shine',.8);flash(57.4,.45);shake(57.4,14);
},(t,s)=>{pop(s.t,t,56.34,{dy:-50,blur:12});T(s.rays,{r:t*25,s:t<57.4?0:oB(P(t,57.4,.4)),o:t>57.4?1:0});pop(s.card,t,57.36,{from:.2,r:-25,blur:16});if(t>57.75)T(s.card,{ry:Math.sin(t*1.8)*16,rx:6,o:1,s:1});pop(s.lb,t,57.66,{from:1.8,blur:10})},{tr:'zoom',col:'#f4c24d',ch:C6});

// 13. PLUS DE STOCKAGE iCLOUD — GARDER TOUTES TES PHOTOS ET VIDÉOS
scene(58.15,63.25,(el,s)=>{s.bg=['s12',87];
  s.k=N('div','c m',`AVEC ELLE, TU POURRAS ACHETER`,el,'top:380px;font-size:36px;color:#ddd');
  s.i=N('div','c',`<div style="display:flex;align-items:center;gap:24px">${ico('icloud',140,'#3693f3')}<div class="h" style="font-size:120px">iCLOUD<span class="blue">+</span></div></div>`,el,'top:600px');
  s.r=N('div','c h',`PLUS DE <span class="blue">STOCKAGE</span>`,el,'top:800px;font-size:80px');
  s.st=N('div','c card',STOR('STOCKAGE iPHONE','#ff3b3b'),el,'top:1030px');
  s.g=N('div','c tag',`📸 GARDE TOUTES TES PHOTOS & VIDÉOS`,el,'top:1230px;background:#2bd97c;color:#04150b;font-size:36px');
  sfx(58.2,'pop',.6);sfx(60.56,'boom',.9);sfx(60.6,'shine',.7);flash(60.56,.3);sfx(61.0,'click',.8);sfx(61.5,'success',1);sfx(62.46,'pop2',.7);
},(t,s)=>{slide(s.k,t,58.2,{dy:-30});pop(s.r,t,60.2,{dy:50,blur:10});pop(s.i,t,60.54,{from:.3,blur:14});pop(s.st,t,60.8,{dy:60});const k=oC(P(t,61.5,.4));bar(s.st,t<61.5?100:lerp(100,22,k),t>61.5?'#2bd97c':'#ff3b3b');pop(s.g,t,61.54,{dy:40})},{tr:'zoom',col:'#3693f3',ch:C6});

// 14. APPLE MUSIC, SNAPCHAT+, CAPCUT PRO ET BIEN D'AUTRES
scene(63.25,68.7,(el,s)=>{
  s.t=N('div','c h',`ET T'ABONNER À…`,el,'top:380px;font-size:86px');
  const D=[[tileI(IMG('applemusic.png'),'APPLE MUSIC','#fa2d48'),64.96,330,760],[tileI(IMG('snapplus.jpg'),'SNAPCHAT+','#fffc00'),66.04,750,760],[tileI(IMG('capcut.jpg'),'CAPCUT PRO','#fff'),66.96,540,1080]];
  s.D=D.map((d,i)=>{const e=N('div','c',d[0],el,`top:${d[3]}px;left:${d[2]}px`);e._t=d[1];return e});
  s.more=N('div','tag c',`+ BIEN D'AUTRES`,el,'top:1390px;background:#f4c24d;color:#111;font-size:48px');
  sfx(63.3,'whoosh',.5);D.forEach(d=>{sfx(d[1],'popup',.9);sfx(d[1]+.03,'click',.5)});sfx(68.08,'pop',.9);
},(t,s)=>{pop(s.t,t,63.3,{dy:-50,blur:12});s.D.forEach((e,i)=>{pop(e,t,e._t-.05,{from:0,dy:-120,r:(i%2?12:-12)});if(t>e._t+.4)T(e,{y:Math.sin(t*2.5+i*1.7)*9,o:1,r:Math.sin(t*1.5+i)*3})});pop(s.more,t,68.06,{from:2})},{tr:'spin',col:'#a07cff',ch:C6});

// 15. POUR L'AVOIR AU GABON, C'EST SIMPLE
scene(68.7,71.1,(el,s)=>{s.bg=['s17',193];
  s.t=N('div','c h',`POUR L'AVOIR<br>AU <span class="green">GABON</span>`,el,'top:520px;font-size:100px;line-height:1');
  s.m=N('div','c',gabonSVG(260,'#2bd97c'),el,'top:850px');
  s.s=N('div','c tag',`C'EST SIMPLE ✓`,el,'top:1100px;background:#2bd97c;color:#04150b;font-size:52px');
  sfx(69.26,'pop',.8);sfx(70.12,'success',.8);
},(t,s)=>{pop(s.t,t,68.76,{dy:-50,blur:12});mapU(s.m,t,69.1);pop(s.s,t,70.1,{from:1.8})},{tr:'zoom',col:'#2bd97c',ch:C7});

// 16. CONTACTE ARCHANGE THE STORE
scene(71.1,74.8,(el,s)=>{s.bg=['s17',193];
  s.t=N('div','c m',`IL TE SUFFIT DE CONTACTER`,el,'top:380px;font-size:40px;color:#2bd97c');
  s.logo=N('div','c',LOGO(780),el,'top:860px');
  s.ln=N('div','c',`<div style="width:760px;height:3px;background:linear-gradient(90deg,transparent,#f4c24d,transparent)"></div>`,el,'top:1080px');
  s.ref=N('div','c m',`LE STORE EN LIGNE DE RÉFÉRENCE AU GABON`,el,'top:1130px;font-size:32px;color:#f4c24d');
  sfx(71.16,'pop',.6);sfx(71.3,'riser',.5);sfx(71.84,'boom',1);sfx(71.88,'shine',.8);flash(71.84,.45);shake(71.84,10);sfx(73.1,'whoosh2',.4);
},(t,s)=>{slide(s.t,t,71.14,{dy:-40});const lk=P(t,71.81,.5);T(s.logo,{s:t<71.81?0:lerp(1.6,1,oQ(lk)),o:clamp(lk*3),b:(1-oQ(lk))*24});
  s.ln.firstChild.style.width=760*oC(P(t,73.0,.5))+'px';T(s.ln,{o:1});slide(s.ref,t,73.14,{dy:30})},{tr:'zoom',col:'#f4c24d',ch:C7});

// 17. AIRTEL MONEY — LE TOUR EST JOUÉ
scene(74.8,77.45,(el,s)=>{
  s.ph=N('div','c',phone(560,980,`<div style="position:absolute;inset:0;background:linear-gradient(180deg,#e40000,#8a0000)"></div>
   <div style="position:absolute;top:100px;left:0;right:0;text-align:center">${ico('airtel',120)}<div class="h" style="font-size:56px;margin-top:10px">AIRTEL MONEY</div></div>
   <div style="position:absolute;left:36px;right:36px;top:420px;background:rgba(0,0,0,.25);border-radius:26px;padding:26px;text-align:left"><div class="m" style="font-size:22px;opacity:.8;letter-spacing:.05em">BÉNÉFICIAIRE</div><div style="font-weight:800;font-size:38px">Archange The Store</div><div class="m" style="font-size:22px;opacity:.8;margin-top:14px;letter-spacing:.05em">PAIEMENT</div><div style="font-weight:800;font-size:38px">Carte Apple</div></div>
   <div class="st" style="position:absolute;left:36px;right:36px;bottom:90px;height:110px;border-radius:26px;background:#fff;color:#c00000;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:40px">PAYER</div>
   <div class="ok" style="position:absolute;inset:0;background:#0f9d58;display:flex;flex-direction:column;align-items:center;justify-content:center;opacity:0"><div style="width:200px;height:200px;border-radius:50%;background:#fff;color:#0f9d58;font-size:130px;font-weight:900;display:flex;align-items:center;justify-content:center">✓</div><div class="h" style="font-size:60px;margin-top:30px">PAIEMENT<br>RÉUSSI</div></div>`),el,'top:860px');
  s.tq=N('div','c h',`TRANQUILLEMENT`,el,'top:240px;font-size:80px');
  s.j=N('div','tag c',`ET LE TOUR EST JOUÉ ✨`,el,'top:1420px;background:#f4c24d;color:#111;font-size:40px');
  sfx(75.24,'pop',.8);sfx(75.74,'click',.8);sfx(76.26,'success',1);sfx(76.28,'coin',.6);flash(76.26,.3);
},(t,s)=>{T(s.ph,{y:(1-oQ(P(t,74.8,.45)))*500,ry:Math.sin(t*1.5)*8,o:1,s:1});slide(s.tq,t,75.22,{dx:-300});
  const st=s.ph.querySelector('.st');st.style.transform=`scale(${t>75.74&&t<75.9?.93:1})`;st.textContent=t>75.9?'…':'PAYER';
  const ok=s.ph.querySelector('.ok');ok.style.opacity=clamp((t-76.26)/.15);ok.firstChild.style.transform=`scale(${t<76.26?0:oB(P(t,76.26,.35))})`;pop(s.j,t,76.9,{from:2})},{tr:'up',col:'#e40000',ch:C7});

// 18. CONTACTS
scene(77.45,82.95,(el,s)=>{s.bg=['s19',141];
  s.e=N('div','c h',`ENVOIE-NOUS<br>UN <span class="green">MESSAGE</span>`,el,'top:360px;font-size:100px;line-height:1');
  s.wa=N('div','c card',`<div style="display:flex;align-items:center;gap:30px;padding:36px 46px;width:940px"><div style="width:150px;height:150px;border-radius:40px;background:#25D366;display:flex;align-items:center;justify-content:center">${ico('whatsapp',100)}</div><div style="text-align:left"><div class="m" style="font-size:28px;color:#25D366">WHATSAPP</div><div class="h num" style="font-size:72px;font-family:JB;letter-spacing:-.03em"></div></div></div>`,el,'top:760px');
  s.ig=N('div','c card',`<div style="display:flex;align-items:center;gap:30px;padding:36px 46px;width:940px"><div style="width:150px;height:150px;border-radius:40px;background:radial-gradient(circle at 30% 107%,#fdf497 0%,#fd5949 45%,#d6249f 60%,#285AEB 90%);display:flex;align-items:center;justify-content:center">${ico('instagram',96)}</div><div style="text-align:left"><div class="m" style="font-size:28px;color:#ff5c8a">INSTAGRAM</div><div class="h" style="font-size:60px;text-transform:none">@archangethestore_</div></div></div>`,el,'top:1060px');
  s.sc=N('div','tag c',`📲 LE NUMÉRO EST À L'ÉCRAN`,el,'top:1290px;background:rgba(37,211,102,.18);color:#7dffb0');
  s.pc=N('div','tag c',`🎁 PROCURE-TOI TA CARTE`,el,'top:1290px;background:#f4c24d;color:#111');
  sfx(78.66,'notif',.9);for(let i=0;i<14;i++)sfx(78.74+i*.06,'key',.3);sfx(79.44,'pop2',.5);sfx(81.44,'pop',.9);sfx(82.0,'pop2',.7);
},(t,s)=>{pop(s.e,t,77.5,{dy:-60,blur:12});pop(s.wa,t,78.58,{dx:-700,from:.9,blur:10});
  const num='+33 7 51 23 78 53';s.wa.querySelector('.num').textContent=num.slice(0,Math.floor(clamp((t-78.74)/.85)*num.length))||' ';
  pop(s.ig,t,81.0,{dx:700,from:.9,blur:10});pop(s.sc,t,79.42,{dy:30});if(t>81.98)s.sc.style.opacity=0;pop(s.pc,t,81.98,{from:1.6})},{tr:'zoom',col:'#25D366',ch:C8});

// 19. ET TOI, TU CONNAIS QUELQU'UN QUI VA DIRE « J'ARRIVE » ET DISPARAÎTRE ? — FIN
scene(82.95,90.5,(el,s)=>{s.ft=['s1',127,.8,20];
  s.t=N('div','c h',`ET TOI ?`,el,'top:400px;font-size:130px');
  s.q=N('div','c h',`TU CONNAIS QUELQU'UN<br>QUI VA DIRE…`,el,'top:650px;font-size:70px;line-height:1.02');
  s.m=N('div','c',MSG("J'arrive !",'#25a35a','l'),el,'top:880px');
  s.pf=N('div','c em',`💨`,el,'top:880px;font-size:180px');
  s.d=N('div','c tag',`… ET DISPARAÎTRE 👻`,el,'top:1050px;background:#fff;color:#111;font-size:44px');
  s.cm=N('div','c card',`<div style="width:900px;padding:30px 36px;text-align:left;white-space:normal;background:rgba(10,10,14,.75);border-radius:36px"><div class="m" style="font-size:24px;color:#888">TAGUE-LE EN COMMENTAIRE</div>
    <div style="display:flex;align-items:center;gap:20px;margin-top:22px"><div style="width:90px;height:90px;border-radius:50%;background:#2a2a33;display:flex;align-items:center;justify-content:center;font-size:50px">👤</div>
    <div style="flex:1;background:rgba(255,255,255,.08);border-radius:40px;padding:20px 28px;font-weight:800;font-size:40px"><span class="ty" style="color:#5aa9ff"></span><span class="cu" style="color:#5aa9ff">|</span></div></div></div>`,el,'top:1250px');
  s.end=N('div','c',`<div style="background:rgba(5,5,6,.82);padding:60px 70px;border-radius:40px">${LOGO(600)}<div class="m" style="font-size:30px;margin-top:30px;color:#25D366">WHATSAPP · +33 7 51 23 78 53</div><div class="m" style="font-size:30px;margin-top:10px;color:#ff5c8a;text-transform:none">IG · @archangethestore_</div></div>`,el,'top:860px');
  sfx(83.0,'impact',.8);sfx(83.74,'pop',.7);sfx(84.98,'notif',.9);sfx(85.88,'whoosh',1);sfx(85.9,'pop2',.6);sfx(87.0,'pop2',.8);for(let i=0;i<12;i++)sfx(87.2+i*.07,'key',.35);sfx(88.1,'notif',.9);sfx(88.5,'boom',.9);sfx(88.54,'shine',.6);flash(88.5,.4);
},(t,s)=>{
  const ph=t<88.45?0:1;[s.t,s.q,s.m,s.pf,s.d,s.cm].forEach(e=>e.style.display=ph==0?'':'none');s.end.style.display=ph==1?'':'none';
  stampIn(s.t,t,83.0,-4);pop(s.q,t,83.72,{dy:50,blur:12});pop(s.m,t,84.96,{from:.4});if(t>85.88){const k=oC(P(t,85.88,.35));T(s.m,{s:1-k*.6,o:1-k,b:k*20,x:k*300,y:-k*80})}T(s.pf,{o:t>85.88&&t<86.6?1-P(t,86.2,.4):0,s:lerp(.4,1.2,oC(P(t,85.88,.5))),x:200});pop(s.d,t,85.9,{dy:40});
  pop(s.cm,t,86.98,{dy:120,from:.9});const tx="@mon_cousin c'est toi 💨";s.cm.querySelector('.ty').textContent=tx.slice(0,Math.floor(clamp((t-87.2)/.85)*tx.length));s.cm.querySelector('.cu').style.opacity=Math.floor(t*3)%2;
  pop(s.end,t,88.5,{from:.5,blur:18});
},{tr:'zoom',col:'#25a35a',ch:C9});
