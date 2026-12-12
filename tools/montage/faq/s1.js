window.PEND=[];
function stampIn(e,t,t0,r=-8){T(e,{s:t<t0?0:lerp(2.4,1,oB(P(t,t0,.28))),r,o:t<t0?0:clamp(P(t,t0,.12)*3)})}
const RAYS=`<svg viewBox="-300 -300 600 600" width="950">${[...Array(16)].map((_,i)=>`<path d="M0 0 L${Math.cos(i*Math.PI/8-.08)*300} ${Math.sin(i*Math.PI/8-.08)*300} L${Math.cos(i*Math.PI/8+.08)*300} ${Math.sin(i*Math.PI/8+.08)*300}Z" fill="#fff" opacity=".12"/>`).join('')}</svg>`;
const PSC=(w)=>`<div style="width:${w}px;height:${w*1.396}px;border-radius:${w*.07}px;overflow:hidden;box-shadow:0 40px 100px rgba(0,0,0,.7),0 0 0 3px rgba(255,255,255,.15)"><img src="img/ps.jpg" style="width:100%;height:100%;object-fit:cover"></div>`;
const XBC=(w)=>`<div style="width:${w}px;height:${w*1.44}px;border-radius:${w*.07}px;overflow:hidden;box-shadow:0 40px 100px rgba(0,0,0,.7),0 0 0 3px rgba(255,255,255,.15)"><img src="img/xbox.png" style="width:100%;height:100%;object-fit:cover"></div>`;
const RBC=(w)=>`<div style="width:${w}px;height:${w*1.4}px;border-radius:${w*.07}px;overflow:hidden;box-shadow:0 40px 100px rgba(0,0,0,.7),0 0 0 3px rgba(255,255,255,.15);background:linear-gradient(160deg,#3a3f4a,#111318);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:${w*.06}px"><div style="width:${w*.42}px;height:${w*.42}px;background:#e2231a;border-radius:${w*.05}px;transform:rotate(15deg);display:flex;align-items:center;justify-content:center"><div style="width:${w*.14}px;height:${w*.14}px;background:#111318"></div></div><div class="h" style="font-size:${w*.17}px">ROBLOX</div><div class="m" style="font-size:${w*.06}px;color:#aaa">CARTE CADEAU</div></div>`;
const DM=(txt)=>`<div style="width:900px;display:flex;justify-content:flex-start"><div style="display:flex;align-items:flex-end;gap:16px"><div style="width:70px;height:70px;border-radius:50%;background:#2a2a33;display:flex;align-items:center;justify-content:center;font-size:40px">👤</div>${bubble(txt,'l','#2b2b36')}</div></div>`;
const NO=(txt,fs=54)=>`<div class="card" style="display:flex;align-items:center;gap:20px;padding:22px 36px;border-color:#ff3b3b66"><span class="h" style="font-size:${fs+10}px;color:#ff3b3b">✕</span><span class="h" style="font-size:${fs}px">${txt}</span></div>`;
const YES=(txt,fs=54)=>`<div class="card" style="display:flex;align-items:center;gap:20px;padding:22px 36px;border-color:#2bd97c66"><span class="h" style="font-size:${fs+10}px;color:#2bd97c">✓</span><span class="h" style="font-size:${fs}px">${txt}</span></div>`;

// 1. FAQ — LES QUESTIONS QUI REVIENNENT
scene(0,4.6,(el,s)=>{s.bg=['s2',132];
  s.k=N('div','c m',`<span style="color:#f4c24d">●</span> QUESTIONS FRÉQUENTES`,el,'top:380px;font-size:38px;color:#bbb');
  s.f=N('div','c h gold glow',`FAQ`,el,'top:600px;font-size:260px');
  s.t=N('div','c h',`ON RÉPOND À <span class="gold">TOUT</span>`,el,'top:800px;font-size:80px');
  const Q=[['C\'est combien ? 🤔',2.02,-80],['Vous vendez le stockage ?',2.82,60],['Vous vendez GTA 6 ? 🎮',3.48,-40]];
  s.Q=Q.map((q,i)=>{const e=N('div','c',DM(q[0]),el,`top:${1000+i*150}px`);e._t=q[1];return e});
  sfx(.03,'boom',.9);sfx(.3,'pop',.7);sfx(1.32,'whoosh2',.5);Q.forEach(q=>{sfx(q[1],'notif',.7)});
},(t,s)=>{slide(s.k,t,0,{dy:-40});pop(s.f,t,.28,{from:2.4,blur:18});if(t>.7)T(s.f,{s:1+Math.sin(t*3)*.02,o:1});pop(s.t,t,1.3,{dy:40,blur:10});
  s.Q.forEach((e,i)=>pop(e,t,e._t-.04,{dx:-300,from:.7}))},{tr:'zoom',col:'#f4c24d',ch:'01 · LA FAQ',wh:false});

// 2. SPÉCIALISÉS DANS LES CARTES CADEAUX DIGITALES AU GABON
scene(4.6,9.0,(el,s)=>{
  s.t=N('div','c h',`IL FAUT SAVOIR…`,el,'top:380px;font-size:80px;color:#ccc');
  s.sp=N('div','c h',`ON EST <span class="gold">SPÉCIALISÉS</span> DANS`,el,'top:520px;font-size:74px');
  s.c1=N('div','c',appleCard(250),el,'top:880px;left:330px');
  s.c2=N('div','c',PSC(240),el,'top:880px;left:540px');
  s.c3=N('div','c',XBC(230),el,'top:880px;left:750px');
  s.lb=N('div','c h',`LES CARTES CADEAUX<br><span class="gold">DIGITALES</span>`,el,'top:1180px;font-size:84px;line-height:1.02');
  s.gb=N('div','c tag',`📍 AU GABON`,el,'top:1380px;background:#2bd97c;color:#04150b;font-size:44px');
  sfx(4.7,'whoosh2',.5);sfx(6.02,'impact',.8);sfx(7.22,'whs2',.7);[7.25,7.4,7.55].forEach(x=>sfx(x,'flip',.6));sfx(7.98,'shine',.8);sfx(8.48,'pop',.9);
},(t,s)=>{pop(s.t,t,4.7,{dy:-40,blur:10});pop(s.sp,t,6.0,{dy:40,blur:10});
  [s.c1,s.c2,s.c3].forEach((e,i)=>{pop(e,t,7.22+i*.15,{from:.2,dy:300,r:[-20,0,20][i]});if(t>7.8)T(e,{r:[-10,0,10][i]+Math.sin(t*1.6+i)*3,y:Math.sin(t*2+i)*8,o:1,s:1})});
  pop(s.lb,t,7.96,{from:2,blur:14});pop(s.gb,t,8.46,{dy:40})},{tr:'up',col:'#f4c24d',ch:"02 · CE QU'ON VEND"});

// 3. PRINCIPALEMENT LES CARTES APPLE — PLUS DE STOCKAGE
scene(9.0,12.73,(el,s)=>{s.bg=['s12',87];
  s.t=N('div','c h',`PRINCIPALEMENT…`,el,'top:360px;font-size:80px');
  s.rays=N('div','c',RAYS,el,'top:820px');
  s.card=N('div','c',appleCard(360),el,'top:820px');
  s.lb=N('div','c h gold',`LES CARTES APPLE`,el,'top:1140px;font-size:96px');
  s.st=N('div','c card',`<div style="display:flex;align-items:center;gap:20px;padding:20px 34px">${ico('icloud',70,'#3693f3')}<div class="h" style="font-size:48px">+ DE STOCKAGE iPHONE</div></div>`,el,'top:1320px');
  sfx(9.05,'riser',.7);sfx(10.08,'boom',1.1);sfx(10.11,'shine',.8);flash(10.08,.45);shake(10.08,14);sfx(11.60,'popup',.9);
},(t,s)=>{pop(s.t,t,9.06,{dy:-50,blur:12});T(s.rays,{r:t*25,s:t<10.08?0:oB(P(t,10.08,.4)),o:t>10.08?1:0});
  pop(s.card,t,10.02,{from:.2,r:-25,blur:16});if(t>10.31){T(s.card,{ry:Math.sin(t*1.8)*16,rx:6,o:1,s:1});s.card.firstChild.style.setProperty('--sh',(lerp(-120,140,P(t,10.31,.8)))+'%')}
  pop(s.lb,t,10.06,{from:1.8,blur:10});pop(s.st,t,11.57,{dy:60})},{tr:'zoom',col:'#f4c24d',ch:"02 · CE QU'ON VEND"});

// 4. SNAPCHAT+, CAPCUT PRO, BOOST TIKTOK — APPAREILS APPLE UNIQUEMENT
scene(12.73,19.29,(el,s)=>{
  s.t=N('div','c h',`ELLE PERMET AUSSI…`,el,'top:340px;font-size:76px');
  const tileI=(inner,lbl,col)=>`<div style="width:240px;height:240px;border-radius:58px;overflow:hidden;box-shadow:0 26px 60px rgba(0,0,0,.6),0 0 0 3px rgba(255,255,255,.12);display:flex;align-items:center;justify-content:center;position:relative">${inner}</div><div class="h" style="font-size:34px;margin-top:14px;color:${col}">${lbl}</div>`;
  const img=f=>`<img src="a/${f}" style="width:100%;height:100%;object-fit:cover">`;
  const D=[[tileI(img('snapplus.jpg'),'SNAPCHAT+','#fffc00'),13.46,230],[tileI(img('capcut.jpg'),'CAPCUT PRO','#fff'),14.38,540],[tileI(`<div style="width:100%;height:100%;background:#000;display:flex;align-items:center;justify-content:center">${ico('tiktok',140)}</div>`,'🚀 BOOST TIKTOK','#ff5c8a'),15.56,850]];
  s.D=D.map((d,i)=>{const e=N('div','c',d[0],el,`top:780px;left:${d[2]}px`);e._t=d[1];return e});
  s.ap=N('div','c card',`<div style="display:flex;align-items:center;gap:22px;padding:26px 40px;border:3px solid #f4c24d;border-radius:36px">${ico('apple',80,'#fff')}<div style="text-align:left"><div class="m" style="font-size:26px;color:#f4c24d">⚠️ IMPORTANT</div><div class="h" style="font-size:54px">APPAREILS APPLE UNIQUEMENT</div></div></div>`,el,'top:1220px');
  sfx(12.77,'whoosh',.5);D.forEach(d=>{sfx(d[1],'popup',.9);sfx(d[1]+.03,'click',.5)});sfx(17.30,'whs2',.6);sfx(17.96,'alarm',.4);sfx(18.66,'impact',.9);shake(18.66,8);
},(t,s)=>{pop(s.t,t,12.77,{dy:-50,blur:12});s.D.forEach((e,i)=>{pop(e,t,e._t-.05,{from:0,dy:-120,r:(i%2?12:-12)});if(t>e._t+.4)T(e,{y:Math.sin(t*2.5+i*1.7)*9,o:1,r:Math.sin(t*1.5+i)*3})});
  pop(s.ap,t,17.91,{from:1.8,blur:10});if(t>18.66&&t<19.04)T(s.ap,{x:Math.sin(t*60)*6,o:1,s:1})},{tr:'left',col:'#a07cff',ch:"02 · CE QU'ON VEND"});

// 5. NOUS NE VENDONS PAS D'ABONNEMENTS — LES QUESTIONS EN DM
scene(19.29,26.21,(el,s)=>{
  s.no=N('div','c',NO(`ON NE VEND PAS<br>D'<span class="red">ABONNEMENTS</span>`,70),el,'top:470px');
  s.k=N('div','c m',`📥 CE QU'ON REÇOIT SOUVENT`,el,'top:740px;font-size:34px;color:#aaa');
  const Q=[['Combien coûte le stockage ? 💾',23.16],['Combien coûte Snapchat+ ? 👻',24.31],['Et CapCut Pro ? Et… 🤔',25.62]];
  s.Q=Q.map((q,i)=>{const e=N('div','c',DM(q[0]),el,`top:${900+i*170}px`);e._t=q[1];return e});
  sfx(19.76,'stamp',1.1);shake(19.76,12);sfx(21.16,'whoosh2',.5);Q.forEach(q=>sfx(q[1],'notif',.8));
},(t,s)=>{stampIn(s.no,t,19.74,-4);slide(s.k,t,21.14,{dy:30});s.Q.forEach(e=>pop(e,t,e._t-.04,{dx:-300,from:.7}))},{tr:'zoom',col:'#ff3b3b',ch:"03 · CE QU'ON NE VEND PAS"});

// 6. NON — ON VEND LA CARTE APPLE, TU FAIS TES ACHATS SUR TON IPHONE
scene(26.21,32.32,(el,s)=>{
  s.n=N('div','c h red glow',`NON.`,el,'top:760px;font-size:260px');
  s.nv=N('div','c',NO(`LE STOCKAGE, SNAPCHAT+…`,46),el,'top:340px');
  s.ys=N('div','c',YES(`LA <span class="gold">CARTE APPLE</span>`,64),el,'top:340px');
  s.card=N('div','c',appleCard(260),el,'top:720px;left:290px');
  s.ar=N('div','c',`<svg viewBox="0 0 200 60" width="220"><path class="ap" d="M5 30 L180 30 M150 8 L185 30 L150 52" fill="none" stroke="#f4c24d" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" pathLength="100" stroke-dasharray="100"/></svg>`,el,'top:720px;left:545px');
  s.ph=N('div','c',phone(280,520,`<div style="position:absolute;inset:0;background:linear-gradient(160deg,#1c2b4a,#0b0f1a)"></div><div style="position:absolute;top:90px;left:24px;right:24px;display:grid;grid-template-columns:1fr 1fr;gap:18px">${[`<div style="background:#3693f3;border-radius:22px;height:100px;display:flex;align-items:center;justify-content:center">${ico('icloud',60)}</div>`,`<img src="a/snapplus.jpg" style="width:100%;height:100px;object-fit:cover;border-radius:22px">`,`<img src="a/capcut.jpg" style="width:100%;height:100px;object-fit:cover;border-radius:22px">`,`<div style="background:#000;border-radius:22px;height:100px;display:flex;align-items:center;justify-content:center">${ico('tiktok',60)}</div>`].map((x,i)=>`<div class="ap2" style="opacity:0">${x}</div>`).join('')}</div>`),el,'top:720px;left:800px');
  s.lb=N('div','c h',`TU FAIS <span class="gold">TOUS TES ACHATS</span><br>SUR TON iPHONE`,el,'top:1110px;font-size:72px;line-height:1.04');
  sfx(26.37,'boom',1);shake(26.37,14);flash(26.37,.25);sfx(26.85,'error',.6);sfx(27.71,'whoosh2',.6);sfx(28.51,'success',.9);sfx(28.53,'shine',.7);sfx(30.05,'whs3',.7);[30.37,30.69,30.87,31.11].forEach(x=>sfx(x,'pop',.6));sfx(31.63,'click',.6);
},(t,s)=>{
  const ph=t<27.68?0:1;s.n.style.display=ph?'none':'';[s.card,s.ar,s.ph,s.lb,s.ys].forEach(e=>e.style.display=ph?'':'none');s.nv.style.display=ph?'none':'';
  pop(s.n,t,26.35,{from:2.6,blur:18});pop(s.nv,t,26.82,{dy:-40});
  pop(s.ys,t,28.48,{from:2});pop(s.card,t,28.48,{from:.2,r:-20});if(t>28.79)T(s.card,{ry:Math.sin(t*1.8)*14,o:1,s:1});
  T(s.ar,{o:t>29.99?1:0});s.ar.querySelector('.ap').style.strokeDashoffset=100*(1-oC(P(t,29.99,.35)));
  pop(s.ph,t,30.04,{from:.5,dy:80});s.ph.querySelectorAll('.ap2').forEach((e,i)=>{const t0=30.37+i*.25;e.style.opacity=t>t0?1:0;e.style.transform=`scale(${t<t0?0:oB(P(t,t0,.3))})`});
  pop(s.lb,t,30.33,{dy:50,blur:10})},{tr:'zoom',col:'#2bd97c',ch:"03 · CE QU'ON NE VEND PAS"});

// 7. PAREIL POUR GTA 6 — ON VEND LA CARTE PLAYSTATION — SANS CARTE BANCAIRE
scene(32.32,40.58,(el,s)=>{s.bg=['s5',78];
  s.t=N('div','c h',`PAREIL POUR <span class="rose">GTA 6</span>`,el,'top:340px;font-size:96px');
  s.g=N('div','c',`<div style="width:560px;height:300px;border-radius:30px;background:linear-gradient(160deg,#ff5c8a,#7a2cff 50%,#ffb347);display:flex;align-items:center;justify-content:center;box-shadow:0 30px 80px rgba(0,0,0,.6)"><div class="h" style="font-size:120px">GTA 6</div></div>`,el,'top:680px');
  s.x=N('div','c',xmark(300),el,'top:680px');
  s.nv=N('div','c',NO(`ON NE VEND PAS LE JEU`,52),el,'top:940px');
  s.rays=N('div','c',RAYS,el,'top:800px');
  s.ps=N('div','c',PSC(330),el,'top:800px');
  s.ys=N('div','c',YES(`ON VEND LA <span class="blue">CARTE PLAYSTATION</span>`,50),el,'top:1170px');
  s.cb=N('div','c tag',`💳 SANS CARTE BANCAIRE`,el,'top:1330px;background:#0070d1;color:#fff;font-size:46px');
  sfx(32.37,'whoosh',.5);sfx(32.89,'pop',.9);sfx(34.43,'error',.8);sfx(34.58,'slash',.7);sfx(35.11,'whoosh2',.6);sfx(35.69,'boom',1);flash(35.69,.35);shake(35.69,12);sfx(36.17,'shine',.8);sfx(38.43,'click',.6);sfx(39.79,'success',.9);
},(t,s)=>{
  const ph=t<35.10?0:1;[s.g,s.x,s.nv].forEach(e=>e.style.display=ph?'none':'');[s.rays,s.ps,s.ys,s.cb].forEach(e=>e.style.display=ph?'':'none');
  pop(s.t,t,32.37,{dy:-50,blur:12});pop(s.g,t,32.82,{from:.4,r:-8});drawX(s.x,t,34.43);pop(s.nv,t,34.40,{dy:50});
  T(s.rays,{r:t*25,s:t<35.69?0:oB(P(t,35.69,.4)),o:t>35.69?1:0});pop(s.ps,t,35.63,{from:.2,r:-20,blur:16});if(t>36.18)T(s.ps,{ry:Math.sin(t*1.8)*14,o:1,s:1});
  pop(s.ys,t,36.12,{dy:50});pop(s.cb,t,39.77,{from:2})},{tr:'left',col:'#0070d1',ch:'04 · PLAYSTATION'});

// 8. VOUS PAYEZ PAR AIRTEL MONEY — VOUS RECEVEZ VOTRE CARTE
scene(40.58,43.47,(el,s)=>{
  s.ph=N('div','c',phone(560,980,`<div style="position:absolute;inset:0;background:linear-gradient(180deg,#e40000,#8a0000)"></div>
   <div style="position:absolute;top:100px;left:0;right:0;text-align:center">${ico('airtel',120)}<div class="h" style="font-size:56px;margin-top:10px">AIRTEL MONEY</div></div>
   <div style="position:absolute;left:36px;right:36px;top:420px;background:rgba(0,0,0,.25);border-radius:26px;padding:26px;text-align:left"><div class="m" style="font-size:22px;opacity:.8;letter-spacing:.05em">BÉNÉFICIAIRE</div><div style="font-weight:800;font-size:38px">Archange The Store</div><div class="m" style="font-size:22px;opacity:.8;margin-top:14px;letter-spacing:.05em">PAIEMENT</div><div style="font-weight:800;font-size:38px">Carte cadeau</div></div>
   <div class="st" style="position:absolute;left:36px;right:36px;bottom:90px;height:110px;border-radius:26px;background:#fff;color:#c00000;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:40px">PAYER</div>
   <div class="ok" style="position:absolute;inset:0;background:#0f9d58;display:flex;flex-direction:column;align-items:center;justify-content:center;opacity:0"><div style="width:200px;height:200px;border-radius:50%;background:#fff;color:#0f9d58;font-size:130px;font-weight:900;display:flex;align-items:center;justify-content:center">✓</div><div class="h" style="font-size:60px;margin-top:30px">PAIEMENT<br>RÉUSSI</div></div>`),el,'top:860px');
  s.tq=N('div','c h',`TU PAIES PAR <span style="color:#ff4a4a">AIRTEL MONEY</span>`,el,'top:240px;font-size:70px');
  s.j=N('div','tag c',`📩 ET TU REÇOIS TA CARTE`,el,'top:1420px;background:#f4c24d;color:#111;font-size:42px');
  sfx(41.29,'pop',.8);sfx(41.90,'click',.8);sfx(42.17,'success',1);sfx(42.20,'coin',.6);flash(42.17,.3);sfx(42.83,'notif',.9);
},(t,s)=>{
  T(s.ph,{y:(1-oQ(P(t,40.58,.45)))*500,ry:Math.sin(t*1.5)*8,o:1,s:1});slide(s.tq,t,40.78,{dx:-300});
  const st=s.ph.querySelector('.st');st.style.transform=`scale(${t>41.90&&t<42.05?.93:1})`;st.textContent=t>42.05?'…':'PAYER';
  const ok=s.ph.querySelector('.ok');ok.style.opacity=clamp((t-42.17)/.15);ok.firstChild.style.transform=`scale(${t<42.17?0:oB(P(t,42.17,.35))})`;
  pop(s.j,t,42.45,{from:2})},{tr:'up',col:'#e40000',ch:'05 · PAIEMENT & PRIX'});

// 9. À PARTIR DE 10 500 FRANCS
scene(43.47,49.91,(el,s)=>{
  s.t=N('div','c h',`TOUTES NOS CARTES`,el,'top:380px;font-size:86px');
  s.ap=N('div','c m',`À PARTIR DE`,el,'top:560px;font-size:50px;color:#f4c24d');
  s.pr=N('div','c h gold glow',`<span class="pv" style="font-family:JB">0</span>`,el,'top:780px;font-size:200px');
  s.fc=N('div','c h',`FRANCS CFA`,el,'top:960px;font-size:70px;color:#ddd');
  s.ch1=N('div','c',`<div style="display:flex;gap:26px;align-items:center"><div class="cc1">${appleCard(180)}</div><div class="cc2">${PSC(170)}</div><div class="cc3">${RBC(170)}</div></div>`,el,'top:1250px');
  sfx(43.55,'whoosh2',.5);sfx(44.65,'pop',.8);for(let i=0;i<8;i++)sfx(45.11+i*.07,'tick',.5);sfx(45.79,'coin',1);sfx(45.79,'impact',.9);shake(45.79,10);flash(45.79,.25);sfx(48.03,'popup',.8);sfx(48.69,'popup',.8);sfx(49.31,'popup',.8);
},(t,s)=>{pop(s.t,t,43.57,{dy:-50,blur:12});slide(s.ap,t,44.62,{dy:30});pop(s.pr,t,45.05,{from:.6});
  const v=Math.round(10500*oC(P(t,45.11,.68))/100)*100;s.pr.querySelector('.pv').textContent=v.toLocaleString('fr-FR').replace(/ | /g,' ');pop(s.fc,t,45.76,{dy:30});
  T(s.ch1,{o:t>48.0?1:0,s:1});s.ch1.querySelector('.cc3').style.transform=`scale(${t<49.31?0:oB(P(t,49.31,.35))}) rotate(4deg)`;const c1=s.ch1.querySelector('.cc1'),c2=s.ch1.querySelector('.cc2');c1.style.transform=`scale(${t<48.03?0:oB(P(t,48.03,.35))}) rotate(-8deg)`;c2.style.transform=`scale(${t<48.69?0:oB(P(t,48.69,.35))}) rotate(8deg)`},{tr:'zoom',col:'#f4c24d',ch:'05 · PAIEMENT & PRIX'});

// 10. CONTACTS
scene(49.91,54.18,(el,s)=>{s.bg=['s19',141];
  s.e=N('div','c h',`ENVOIE-NOUS<br>UN <span class="green">MESSAGE</span>`,el,'top:360px;font-size:100px;line-height:1');
  s.wa=N('div','c card',`<div style="display:flex;align-items:center;gap:30px;padding:36px 46px;width:940px"><div style="width:150px;height:150px;border-radius:40px;background:#25D366;display:flex;align-items:center;justify-content:center">${ico('whatsapp',100)}</div><div style="text-align:left"><div class="m" style="font-size:28px;color:#25D366">WHATSAPP</div><div class="h num" style="font-size:72px;font-family:JB;letter-spacing:-.03em"></div></div></div>`,el,'top:760px');
  s.ig=N('div','c card',`<div style="display:flex;align-items:center;gap:30px;padding:36px 46px;width:940px"><div style="width:150px;height:150px;border-radius:40px;background:radial-gradient(circle at 30% 107%,#fdf497 0%,#fd5949 45%,#d6249f 60%,#285AEB 90%);display:flex;align-items:center;justify-content:center">${ico('instagram',96)}</div><div style="text-align:left"><div class="m" style="font-size:28px;color:#ff5c8a">INSTAGRAM</div><div class="h" style="font-size:60px;text-transform:none">@archangethestore_</div></div></div>`,el,'top:1060px');
  s.sc=N('div','tag c',`📲 LE NUMÉRO EST À L'ÉCRAN`,el,'top:1290px;background:rgba(37,211,102,.18);color:#7dffb0');
  sfx(51.22,'notif',.9);for(let i=0;i<14;i++)sfx(51.34+i*.06,'key',.3);sfx(51.98,'pop2',.5);sfx(53.78,'pop',.9);
},(t,s)=>{
  pop(s.e,t,50.02,{dy:-60,blur:12});pop(s.wa,t,51.12,{dx:-700,from:.9,blur:10});
  const num='+33 7 51 23 78 53';s.wa.querySelector('.num').textContent=num.slice(0,Math.floor(clamp((t-51.29)/.85)*num.length))||' ';
  pop(s.ig,t,53.73,{dx:700,from:.9,blur:10});pop(s.sc,t,51.98,{dy:30});
},{tr:'zoom',col:'#25D366',ch:'06 · CONTACT'});

// 11. DIS-NOUS EN COMMENTAIRE QUELLE CARTE T'INTÉRESSE — À BIENTÔT — FIN
scene(54.18,60.46,(el,s)=>{
  s.t=N('div','c h',`DIS-NOUS EN <span class="gold">COMMENTAIRE</span>`,el,'top:380px;font-size:80px');
  s.q=N('div','c h',`QUELLE CARTE<br>T'INTÉRESSE ?`,el,'top:560px;font-size:100px;line-height:1.0');
  s.C=[appleCard(220),PSC(200),RBC(200)].map((c,i)=>N('div','c',c,el,`top:930px;left:${270+i*270}px`));
  s.cm=N('div','c card',`<div style="width:900px;padding:26px 34px;text-align:left;white-space:normal"><div style="display:flex;align-items:center;gap:20px"><div style="width:80px;height:80px;border-radius:50%;background:#2a2a33;display:flex;align-items:center;justify-content:center;font-size:44px">👤</div>
    <div style="flex:1;background:rgba(255,255,255,.08);border-radius:40px;padding:18px 28px;font-weight:800;font-size:42px"><span class="ty" style="color:#5aa9ff"></span><span class="cu" style="color:#5aa9ff">|</span></div></div></div>`,el,'top:1250px');
  s.nx=N('div','c tag',`👋 À TRÈS VITE POUR UNE NOUVELLE VIDÉO`,el,'top:1420px;background:#f4c24d;color:#111;font-size:38px');
  s.end=N('div','c',`${LOGO(600)}<div class="m" style="font-size:30px;margin-top:30px;color:#25D366">WHATSAPP · +33 7 51 23 78 53</div><div class="m" style="font-size:30px;margin-top:10px;color:#ff5c8a;text-transform:none">IG · @archangethestore_</div>`,el,'top:860px');
  sfx(54.22,'impact',.8);sfx(55.22,'pop',.9);[55.50,55.73,55.87].forEach(x=>sfx(x,'popup',.7));for(let i=0;i<10;i++)sfx(56.34+i*.08,'key',.35);sfx(57.06,'notif',.8);sfx(57.16,'whoosh2',.5);sfx(59.06,'boom',.9);sfx(59.10,'shine',.6);flash(59.06,.4);
},(t,s)=>{
  const ph=t<59.01?0:1;[s.t,s.q,...s.C,s.cm,s.nx].forEach(e=>e.style.display=ph==0?'':'none');s.end.style.display=ph==1?'':'none';
  pop(s.t,t,54.22,{dy:-50,blur:12});pop(s.q,t,55.20,{from:2,blur:14});
  s.C.forEach((e,i)=>{pop(e,t,55.50+i*.15,{from:0,dy:200,r:[-14,0,14][i]});if(t>56.05)T(e,{r:[-8,0,8][i]+Math.sin(t*1.8+i)*3,y:Math.sin(t*2+i)*8,o:1,s:1})});
  pop(s.cm,t,56.24,{dy:100,from:.9});const tx='Carte PlayStation 🎮';s.cm.querySelector('.ty').textContent=tx.slice(0,Math.floor(clamp((t-56.34)/.8)*tx.length));s.cm.querySelector('.cu').style.opacity=Math.floor(t*3)%2;
  pop(s.nx,t,57.14,{dy:40});pop(s.end,t,59.06,{from:.5,blur:18});
},{tr:'zoom',col:'#f4c24d',ch:'07 · À TOI'});
