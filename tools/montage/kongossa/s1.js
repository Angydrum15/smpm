window.PEND=[];
function stampIn(e,t,t0,r=-8){T(e,{s:t<t0?0:lerp(2.4,1,oB(P(t,t0,.28))),r,o:t<t0?0:clamp(P(t,t0,.12)*3)})}
function mapU(m,t,t0){m.querySelector('.gline').style.strokeDashoffset=1000*(1-oC(P(t,t0,1)));m.querySelector('.gfill').style.opacity=oC(P(t,t0+.4,.5));const pr=m.querySelector('.ring');const pk=(t*1.5)%1;pr.setAttribute('r',16+40*pk);pr.style.opacity=1-pk;T(m,{ry:Math.sin(t*1.4)*14,rx:10,o:t<t0?0:1,s:lerp(.7,1,oB(P(t,t0,.5)))})}
const RAYS=`<svg viewBox="-300 -300 600 600" width="950">${[...Array(16)].map((_,i)=>`<path d="M0 0 L${Math.cos(i*Math.PI/8-.08)*300} ${Math.sin(i*Math.PI/8-.08)*300} L${Math.cos(i*Math.PI/8+.08)*300} ${Math.sin(i*Math.PI/8+.08)*300}Z" fill="#fff" opacity=".12"/>`).join('')}</svg>`;
const RULE=(n)=>`<div class="tag" style="background:#ff5c8a;color:#fff;font-size:38px">📜 RÈGLE N°${n}</div>`;
const QUOTE=(cls)=>`<div class="card" style="width:900px;padding:40px 46px;white-space:normal;text-align:left"><div class="h" style="font-size:120px;color:#ff5c8a;line-height:.6">“</div><div class="h ${cls}" style="font-size:72px;line-height:1.08;text-transform:none"></div></div>`;
function typeQ(e,cls,t,t0,t1,full){e.querySelector('.'+cls).textContent=full.slice(0,Math.floor(clamp((t-t0)/(t1-t0))*full.length))}
const tileI=(inner,lbl,col,w=230)=>`<div style="width:${w}px;height:${w}px;border-radius:${w*.24}px;overflow:hidden;box-shadow:0 26px 60px rgba(0,0,0,.6),0 0 0 3px rgba(255,255,255,.12);display:flex;align-items:center;justify-content:center;position:relative">${inner}</div><div class="h" style="font-size:32px;margin-top:14px;color:${col}">${lbl}</div>`;
const IMG=f=>`<img src="a/${f}" style="width:100%;height:100%;object-fit:cover">`;
const CH='01 · LE SPORT NATIONAL',C2="02 · L'INFO QUI VOLE",C3='03 · LES RÈGLES',C4='04 · VERSION 2.0',C5='05 · LA CARTE APPLE';

// 1. AU GABON, UNE ACTIVITÉ QUE TOUT LE MONDE PRATIQUE — TOUS LES JOURS
scene(0,4.85,(el,s)=>{s.bg=['s2',132];
  s.k=N('div','c m',`<span style="color:#2bd97c">●</span> AU GABON`,el,'top:380px;font-size:40px;color:#bbb');
  s.map=N('div','c',gabonSVG(260),el,'top:600px');
  s.t=N('div','c h',`UNE ACTIVITÉ QUE<br><span class="gold">TOUT LE MONDE</span><br>PRATIQUE`,el,'top:960px;font-size:84px;line-height:1.0');
  s.j=N('div','c tag',`📅 TOUS LES JOURS · SANS EXCEPTION`,el,'top:1200px;background:#ff3b3b;color:#fff;font-size:38px;border:4px solid #fff');
  sfx(.03,'boom',.9);sfx(.14,'pop',.6);sfx(1.2,'whoosh2',.5);sfx(2.0,'impact',.8);sfx(3.14,'tick',.7);sfx(3.5,'tick',.7);sfx(4.42,'stamp',1);shake(4.42,10);
},(t,s)=>{slide(s.k,t,0,{dy:-40});mapU(s.map,t,.05);pop(s.t,t,1.18,{from:2,blur:16});stampIn(s.j,t,4.4,-5)},{tr:'zoom',col:'#f4c24d',ch:CH,wh:false});

// 2. LES JEUNES COMME LES VIEUX, LES RICHES COMME LES PAUVRES
scene(4.85,7.7,(el,s)=>{
  const G=[['🎒','LES JEUNES','#5aa9ff',5.18],['🦯','LES VIEUX','#aaa',5.76],['💎','LES RICHES','#f4c24d',6.66],['🪙','LES PAUVRES','#2bd97c',7.18]];
  s.G=G.map((g,i)=>{const e=N('div','c card',`<div style="width:400px;height:330px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px"><span class="em" style="font-size:130px">${g[0]}</span><span class="h" style="font-size:52px;color:${g[2]}">${g[1]}</span></div>`,el,`top:${640+Math.floor(i/2)*380}px;left:${320+(i%2)*440}px`);e._t=g[3];return e});
  s.vs=[0,1].map(i=>N('div','c h',`=`,el,`top:${640+i*380}px;font-size:90px;color:#888`));
  G.forEach(g=>sfx(g[3],'pop',.9));
},(t,s)=>{s.G.forEach((e,i)=>{pop(e,t,e._t-.05,{from:.3,r:i%2?10:-10});if(t>e._t+.4)T(e,{y:Math.sin(t*2+i)*6,o:1,s:1})});s.vs.forEach((e,i)=>pop(e,t,[5.6,7.0][i],{from:0}))},{tr:'up',col:'#5aa9ff',ch:CH});

// 3. AU BUREAU, AU MARCHÉ, À L'ÉGLISE, DANS LES TAXIS… ET MÊME AUX ENTERREMENTS
scene(7.7,12.35,(el,s)=>{s.bg=['s9',196];
  s.t=N('div','c m',`📍 LIEUX D'ENTRAÎNEMENT`,el,'top:380px;font-size:38px;color:#f4c24d');
  const L=[['🏢','AU BUREAU',8.08],['🛒','AU MARCHÉ',8.98],['⛪','À L\'ÉGLISE',9.64],['🚕','DANS LES TAXIS',10.66]];
  s.L=L.map((l,i)=>{const e=N('div','c card',`<div style="display:flex;align-items:center;gap:24px;padding:18px 36px;width:720px"><span class="em" style="font-size:80px">${l[0]}</span><span class="h" style="font-size:58px">${l[1]}</span><span class="h" style="margin-left:auto;font-size:56px;color:#2bd97c">✓</span></div>`,el,`top:${560+i*150}px`);e._t=l[2];return e});
  s.en=N('div','c h red glow',`ET MÊME AUX<br>ENTERREMENTS 😳`,el,'top:1230px;font-size:84px;line-height:1.02');
  L.forEach(l=>sfx(l[2],'popup',.8));sfx(11.48,'riser',.4);sfx(11.84,'impact',1);shake(11.84,12);flash(11.84,.25);
},(t,s)=>{slide(s.t,t,7.75,{dy:-30});s.L.forEach((e,i)=>pop(e,t,e._t-.05,{dx:i%2?-400:400,blur:10}));pop(s.en,t,11.82,{from:2.2,blur:14})},{tr:'left',col:'#2bd97c',ch:CH});

// 4. PAS BESOIN DE DIPLÔME — ON L'APPREND EN ÉCOUTANT LES MAMANS DEVANT LA MAISON
scene(12.35,17.25,(el,s)=>{
  s.dp=N('div','c',`<div style="width:560px;background:#f4ecd8;color:#2a1c0a;border-radius:18px;padding:30px;border:8px double #b08a3e;text-align:center"><div class="m" style="font-size:22px;color:#8a6a2e">DIPLÔME</div><div class="h" style="font-size:48px;margin-top:8px">EN KONGOSSA</div></div>`,el,'top:500px');
  s.x=N('div','c',xmark(260),el,'top:500px');
  s.nb=N('div','c h',`PAS BESOIN ✋🏾`,el,'top:700px;font-size:70px');
  s.ho=N('div','c',`<svg viewBox="-200 -150 400 300" width="560"><path d="M-150 -20 L0 -130 L150 -20 L150 120 L-150 120Z" fill="#2a2a3a" stroke="#f4c24d" stroke-width="5"/><rect x="-30" y="40" width="60" height="80" fill="#ffcf5a"/><rect x="-115" y="10" width="55" height="50" rx="6" fill="#ffcf5a"/><rect x="60" y="10" width="55" height="50" rx="6" fill="#ffcf5a"/></svg>`,el,'top:1000px');
  s.ch2=N('div','c em','🪑🪑',el,'top:1170px;font-size:90px');
  s.b1=N('div','c',bubble('Tu as vu ce qui s\'est passé ?','l','#ff5c8a'),el,'top:880px;left:330px;transform-origin:0 100%');
  s.b2=N('div','c',bubble('Ma chérie… 🫢','r','#5aa9ff'),el,'top:980px;left:780px');
  s.ec=N('div','c tag',`🎓 L'ÉCOLE DES MAMANS · DEVANT LA MAISON`,el,'top:1320px;background:#f4c24d;color:#111;font-size:34px');
  sfx(12.45,'whoosh2',.5);sfx(12.96,'paper',.8);sfx(13.42,'error',.7);sfx(14.42,'whs3',.6);sfx(15.76,'notif',.7);sfx(16.1,'notif',.7);sfx(16.9,'pop',.8);
},(t,s)=>{pop(s.dp,t,12.9,{from:.4,r:-8});drawX(s.x,t,13.4);pop(s.nb,t,13.4,{dy:30});
  const ph=t>14.3;[s.dp,s.x,s.nb].forEach(e=>{if(ph)T(e,{o:0})});pop(s.ho,t,14.4,{from:.5,dy:100});pop(s.ch2,t,15.3,{from:0});pop(s.b1,t,15.76,{from:0});pop(s.b2,t,16.1,{from:0});pop(s.ec,t,16.88,{dy:40})},{tr:'zoom',col:'#f4c24d',ch:CH});

// 5. CETTE ACTIVITÉ, C'EST LE KONGOSSA
scene(17.25,19.7,(el,s)=>{s.bg=['s12',87];
  s.t=N('div','c h',`CETTE ACTIVITÉ, C'EST LE…`,el,'top:520px;font-size:70px;color:#ccc');
  s.rays=N('div','c',RAYS,el,'top:860px');
  s.k=N('div','c h rose glow',`<span class="kk"></span>`,el,'top:860px;font-size:180px');
  s.em=N('div','c em','🗣️👂🏾',el,'top:1110px;font-size:120px');
  sfx(17.3,'whoosh',.5);sfx(17.9,'riser',.7);sfx(18.78,'boom',1.2);flash(18.78,.45);shake(18.78,16);sfx(18.82,'shine',.8);sfx(19.2,'pop',.7);
},(t,s)=>{pop(s.t,t,17.4,{dy:-40,blur:12});T(s.rays,{r:t*25,s:t<18.78?0:oB(P(t,18.78,.4)),o:t>18.78?1:0});
  s.k.querySelector('.kk').textContent='KONGOSSA'.slice(0,t<18.78?0:Math.ceil(clamp((t-18.78)/.3)*8));T(s.k,{s:t<18.78?0:lerp(1.5,1,oB(P(t,18.78,.35))),o:1});pop(s.em,t,19.15,{from:0,dy:60})},{tr:'zoom',col:'#ff5c8a',ch:CH});

// 6. UNE INFO NE CIRCULE PAS. ELLE S'ENVOLE.
scene(19.7,22.7,(el,s)=>{
  s.t=N('div','c h',`ICI, UNE <span class="gold">INFO</span>…`,el,'top:460px;font-size:96px');
  s.nc=N('div','c',`<div class="card" style="display:flex;align-items:center;gap:20px;padding:22px 36px"><span class="h" style="font-size:66px;color:#ff3b3b">✕</span><span class="h" style="font-size:58px">NE CIRCULE PAS</span></div>`,el,'top:700px');
  s.pl=N('div','c em','🕊️',el,'top:1000px;font-size:220px');
  s.tr2=N('div','c',`<svg viewBox="0 0 600 300" width="700"><path class="tp" d="M20 280 C 180 260, 300 120, 580 20" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="14 14" opacity=".5"/></svg>`,el,'top:1000px');
  s.en=N('div','c h blue glow',`ELLE S'ENVOLE`,el,'top:1260px;font-size:110px');
  sfx(19.75,'whoosh2',.5);sfx(21.44,'error',.6);sfx(22.1,'whs1',1.1);sfx(22.15,'swish',.8);
},(t,s)=>{pop(s.t,t,19.8,{dy:-50,blur:12});pop(s.nc,t,21.4,{from:1.6});
  const k=P(t,22.1,.6);T(s.pl,{x:lerp(-260,320,oC(k)),y:lerp(140,-320,oC(k)),r:-15,o:t>21.9?1:0,s:lerp(.7,1.1,k)});T(s.tr2,{o:t>22.1?.8:0});pop(s.en,t,22.08,{from:2,blur:14})},{tr:'up',col:'#5aa9ff',ch:C2});

// 7. CE MATIN À NZENG-AYONG, À MIDI À OWENDO, LE SOIR LA DIASPORA
scene(22.7,29.0,(el,s)=>{
  s.t=N('div','c m',`⏱ VITESSE DE L'INFO`,el,'top:340px;font-size:40px;color:#f4c24d');
  s.ln=N('div','c',`<div style="width:8px;height:820px;border-radius:4px;background:rgba(255,255,255,.12);position:relative;overflow:hidden"><i class="lf" style="position:absolute;left:0;top:0;width:100%;height:0;background:linear-gradient(180deg,#2bd97c,#f4c24d,#ff5c8a);display:block"></i></div>`,el,'top:900px;left:200px');
  const N3=[['08:00','CE MATIN','NZENG-AYONG','#2bd97c',23.94],['12:00','À MIDI','OWENDO','#f4c24d',25.86],['20:00','LE SOIR','TOUTE LA DIASPORA 🇫🇷🇨🇦🇺🇸','#ff5c8a',27.54]];
  s.N=N3.map((n,i)=>{const e=N('div','c',`<div style="display:flex;align-items:center;gap:30px;width:860px"><div style="width:60px;height:60px;border-radius:50%;background:${n[3]};box-shadow:0 0 30px ${n[3]}"></div><div style="text-align:left"><div class="m" style="font-size:30px;color:${n[3]}">${n[0]} · ${n[1]}</div><div class="h" style="font-size:${i==2?50:68}px;white-space:normal">${n[2]}</div></div></div>`,el,`top:${560+i*330}px;left:600px`);e._t=n[4];return e});
  s.ok=N('div','c tag',`✓ DÉJÀ AU COURANT`,el,'top:1480px;background:#ff5c8a;color:#fff;font-size:42px');
  sfx(22.75,'whoosh',.5);N3.forEach(n=>{sfx(n[4],'popup',.9);sfx(n[4]+.05,'notif',.5)});sfx(28.65,'stamp',.9);shake(28.65,8);
},(t,s)=>{slide(s.t,t,22.8,{dy:-30});s.N.forEach(e=>pop(e,t,e._t-.05,{dx:300,blur:10}));T(s.ln,{o:1});s.ln.querySelector('.lf').style.height=(lerp(0,30,P(t,23.9,.5))+lerp(0,40,oC(P(t,24.8,1.1)))+lerp(0,30,oC(P(t,26.5,1.0))))+'%';stampIn(s.ok,t,28.62,-5)},{tr:'zoom',col:'#2bd97c',ch:C2});

// 8. ET LE KONGOSSA A SES RÈGLES
scene(29.0,30.6,(el,s)=>{
  s.t=N('div','c h',`LE KONGOSSA A SES`,el,'top:620px;font-size:80px');
  s.bk=N('div','c',`<div style="width:620px;background:#3a1020;border:4px solid #ff5c8a;border-radius:22px;padding:40px;text-align:center;box-shadow:0 30px 80px rgba(0,0,0,.6)"><div class="em" style="font-size:100px">📜</div><div class="h rose" style="font-size:110px">RÈGLES</div><div class="m" style="font-size:24px;color:#ff9ab8">RÈGLEMENT OFFICIEUX</div></div>`,el,'top:960px');
  sfx(29.1,'whoosh2',.5);sfx(30.23,'boom',.9);shake(30.23,10);
},(t,s)=>{pop(s.t,t,29.1,{dy:-40,blur:12});pop(s.bk,t,30.2,{from:2,blur:14})},{tr:'zoom',col:'#ff5c8a',ch:C3});

// 9. RÈGLE 1 — « JE NE VAIS PAS CITER DE NOM, MAIS… » — 2 MIN PLUS TARD
scene(30.6,37.2,(el,s)=>{
  s.rl=N('div','c',RULE(1),el,'top:350px');
  s.t=N('div','c h',`ÇA COMMENCE TOUJOURS PAR…`,el,'top:480px;font-size:62px');
  s.q=N('div','c',QUOTE('q1'),el,'top:780px');
  s.tm=N('div','c h',`<span class="tv" style="font-family:JB;color:#f4c24d">00:00</span>`,el,'top:1080px;font-size:110px');
  s.tml=N('div','c m',`PLUS TARD…`,el,'top:1180px;font-size:34px;color:#aaa');
  s.ev=N('div','c tag',`👀 TOUT LE MONDE SAIT DE QUI ON PARLE`,el,'top:1320px;background:#ff3b3b;color:#fff;font-size:36px');
  sfx(30.65,'whoosh',.5);for(let i=0;i<14;i++)sfx(32.61+i*.09,'key',.3);sfx(33.93,'pop',.8);for(let i=0;i<8;i++)sfx(34.6+i*.1,'tick',.45);sfx(36.25,'impact',.9);shake(36.25,8);
},(t,s)=>{pop(s.rl,t,30.65,{from:0});pop(s.t,t,30.85,{dy:40,blur:10});pop(s.q,t,32.4,{dy:80});typeQ(s.q,'q1',t,32.61,33.95,'Je ne vais pas citer de nom, mais…');
  pop(s.tm,t,34.6,{from:.6});const sec=Math.round(120*oC(P(t,34.7,.9)));s.tm.querySelector('.tv').textContent=`0${Math.floor(sec/60)}:${String(sec%60).padStart(2,'0')}`;pop(s.tml,t,34.7,{dy:20});pop(s.ev,t,36.22,{from:2})},{tr:'up',col:'#ff5c8a',ch:C3});

// 10. RÈGLE 2 — « CE N'EST PAS MOI QUI L'AI DIT, HEIN » — ALORS QUE C'EST ELLE
scene(37.2,41.4,(el,s)=>{
  s.rl=N('div','c',RULE(2),el,'top:350px');
  s.q=N('div','c',QUOTE('q2'),el,'top:640px');
  s.al=N('div','c h',`ALORS QUE…`,el,'top:930px;font-size:70px;color:#ccc');
  s.so=N('div','c card',`<div style="display:flex;align-items:center;gap:22px;padding:24px 40px;border:3px solid #ff3b3b;border-radius:36px"><span class="em" style="font-size:76px">🫵🏾</span><div style="text-align:left"><div class="m" style="font-size:26px;color:#ff3b3b">SOURCE IDENTIFIÉE</div><div class="h" style="font-size:58px">C'EST EXACTEMENT ELLE</div></div></div>`,el,'top:1140px');
  sfx(37.25,'whoosh2',.5);for(let i=0;i<14;i++)sfx(38.13+i*.07,'key',.3);sfx(39.43,'whs3',.6);sfx(40.29,'stamp',1);shake(40.29,10);sfx(41.15,'pop',.7);
},(t,s)=>{pop(s.rl,t,37.25,{from:0});pop(s.q,t,37.9,{dy:80});typeQ(s.q,'q2',t,38.13,39.2,'Ce n\'est pas moi qui l\'ai dit, hein.');pop(s.al,t,39.41,{dy:30});stampIn(s.so,t,40.27,-3)},{tr:'left',col:'#ff3b3b',ch:C3});

// 11. RÈGLE 3 — LA PLUS DANGEREUSE — « GARDE ÇA POUR TOI » — TOUT LE QUARTIER
scene(41.4,46.6,(el,s)=>{
  s.rl=N('div','c',RULE(3),el,'top:350px');
  s.t=N('div','c h red',`LA PLUS DANGEREUSE ☢️`,el,'top:480px;font-size:76px');
  s.q=N('div','c',bubble('Garde ça pour toi. 🤫','l','#2b2b36'),el,'top:660px');
  s.h1=N('div','c h',`= DANS <span class="gold">1 HEURE</span>…`,el,'top:850px;font-size:76px');
  s.hs=N('div','c',`<div style="display:grid;grid-template-columns:repeat(6,110px);gap:18px">${[...Array(12)].map(()=>`<div class="hh2 em" style="font-size:84px;filter:grayscale(1) brightness(.5);text-align:center">🏠</div>`).join('')}</div>`,el,'top:1080px');
  s.qr=N('div','c tag',`📢 TOUT LE QUARTIER AU COURANT`,el,'top:1310px;background:#f4c24d;color:#111;font-size:40px');
  sfx(41.45,'whoosh',.5);sfx(41.95,'alarm',.5);sfx(42.81,'notif',.8);sfx(44.51,'impact',.7);for(let i=0;i<12;i++)sfx(45.2+i*.07,'pop',.35);sfx(46.13,'success',.6);
},(t,s)=>{pop(s.rl,t,41.45,{from:0});pop(s.t,t,41.93,{from:1.8,blur:10});pop(s.q,t,42.78,{from:0});pop(s.h1,t,44.48,{dy:40});T(s.hs,{o:t>44.9?1:0,s:1});
  s.hs.querySelectorAll('.hh2').forEach((h,i)=>{const on=t>45.2+i*.07;h.style.filter=on?'none':'grayscale(1) brightness(.5)';h.style.transform=`scale(${on?1+.15*Math.max(0,1-(t-45.2-i*.07)*4):1})`});pop(s.qr,t,46.1,{from:2})},{tr:'zoom',col:'#f4c24d',ch:C3});

// 12. AUJOURD'HUI LE KONGOSSA A CHANGÉ DE TERRAIN — LIVE TIKTOK, WHATSAPP
scene(46.6,51.5,(el,s)=>{s.bg=['s5',78];
  s.v=N('div','c tag',`KONGOSSA 2.0`,el,'top:360px;background:#a07cff;color:#fff;font-size:44px');
  s.t=N('div','c h',`A CHANGÉ DE <span class="gold">TERRAIN</span>`,el,'top:520px;font-size:86px');
  s.tk=N('div','c',`<div style="display:flex;align-items:center;gap:24px"><div style="width:200px;height:200px;border-radius:50px;background:#000;display:flex;align-items:center;justify-content:center;box-shadow:0 0 0 3px #333">${ico('tiktok',120)}</div><div style="text-align:left"><div class="tag" style="background:#ff2d55;color:#fff;font-size:40px;display:inline-block">● LIVE</div><div class="h vw" style="font-size:54px;margin-top:12px">👁 0</div></div></div>`,el,'top:820px');
  s.wa=N('div','c',`<div style="display:flex;align-items:center;gap:24px"><div style="width:200px;height:200px;border-radius:50px;background:#25D366;display:flex;align-items:center;justify-content:center">${ico('whatsapp',130)}</div><div class="h" style="font-size:66px;color:#25D366">WHATSAPP</div></div>`,el,'top:1100px');
  sfx(46.67,'impact',.7);sfx(48.11,'whoosh2',.6);sfx(49.71,'popup',.9);sfx(50.07,'shine',.6);sfx(51.07,'notif',.9);
},(t,s)=>{pop(s.v,t,46.67,{from:0});pop(s.t,t,48.1,{dy:40,blur:12});pop(s.tk,t,49.68,{dx:-500,from:.8});s.tk.querySelector('.vw').textContent='👁 '+Math.round(2384*oC(P(t,49.8,1.4))).toLocaleString('fr-FR');
  s.tk.querySelector('.tag').style.opacity=Math.floor(t*3)%2?1:.6;pop(s.wa,t,51.03,{dx:500,from:.8})},{tr:'up',col:'#a07cff',ch:C4});

// 13. CAPTURES, NOTES VOCALES DE 5 MIN, VUES UNIQUES, VIDÉOS
scene(51.5,56.65,(el,s)=>{
  s.ph=N('div','c',phone(620,1060,`<div style="position:absolute;inset:0;background:#0b141a"></div><div style="position:absolute;top:70px;left:0;right:0;padding:20px 30px;background:#1f2c34;display:flex;align-items:center;gap:20px"><div style="width:70px;height:70px;border-radius:50%;background:#ff5c8a;display:flex;align-items:center;justify-content:center;font-size:40px">🗣️</div><div style="text-align:left"><div style="font-weight:800;font-size:34px">Groupe Kongossa 🤫</div><div class="m" style="font-size:20px;color:#25D366;letter-spacing:.04em">256 participants</div></div></div>
   <div style="position:absolute;top:220px;left:26px;right:26px;display:flex;flex-direction:column;gap:22px;align-items:flex-start">
   <div class="it" style="background:#1f2c34;border-radius:8px 26px 26px 26px;padding:16px;width:380px"><div style="height:200px;border-radius:14px;background:linear-gradient(160deg,#3a3a50,#1a1a24);display:flex;align-items:center;justify-content:center;font-size:30px;font-weight:800">📸 Capture d'écran</div></div>
   <div class="it" style="background:#1f2c34;border-radius:8px 26px 26px 26px;padding:20px 24px;width:460px;display:flex;align-items:center;gap:18px"><span style="font-size:44px">▶️</span><div style="flex:1;height:8px;border-radius:4px;background:#8696a0"></div><span class="m" style="font-size:26px;color:#8696a0;letter-spacing:0">5:00</span></div>
   <div class="it" style="background:#1f2c34;border-radius:8px 26px 26px 26px;padding:20px 24px;display:flex;align-items:center;gap:16px"><div style="width:56px;height:56px;border-radius:50%;border:4px dashed #25D366;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:28px;color:#25D366">1</div><span style="font-weight:700;font-size:32px">Photo · vue unique</span></div>
   <div class="it" style="background:#1f2c34;border-radius:8px 26px 26px 26px;padding:16px;width:380px"><div style="height:200px;border-radius:14px;background:linear-gradient(160deg,#4a2f12,#120c08);display:flex;align-items:center;justify-content:center;font-size:30px;font-weight:800">🎬 Vidéo · 87 Mo</div></div></div>`),el,'top:930px');
  [51.99,53.21,54.5,55.8].forEach(x=>{sfx(x,'notif',.7);sfx(x+.02,'pop',.5)});
},(t,s)=>{T(s.ph,{y:(1-oQ(P(t,51.5,.45)))*900,ry:Math.sin(t*1.3)*6,o:1,s:1});s.ph.querySelectorAll('.it').forEach((e,i)=>{const t0=[51.99,53.21,54.5,55.8][i];e.style.opacity=t>t0?1:0;e.style.transform=`translateY(${t<t0?40:(1-oC(P(t,t0,.3)))*40}px) scale(${t<t0?.8:lerp(.8,1,oB(P(t,t0,.3)))})`;e.style.transformOrigin='0 0'})},{tr:'left',col:'#25D366',ch:C4});

// 14. TOUT ÇA POUR NOUS REMPLIR LA MÉMOIRE
scene(56.65,59.0,(el,s)=>{
  s.t=N('div','c h',`TOUT ÇA POUR<br>NOUS <span class="red">REMPLIR</span> LA MÉMOIRE`,el,'top:560px;font-size:86px;line-height:1.02');
  s.m=N('div','c card',`<div style="width:860px;padding:30px 38px;text-align:left"><div style="display:flex;justify-content:space-between;align-items:baseline"><div class="m" style="font-size:28px;color:#bbb">STOCKAGE iPHONE</div><div class="h mv" style="font-size:70px;font-family:JB;color:#ff3b3b">0 %</div></div><div class="bar" style="height:34px;margin-top:16px;border-radius:17px"><i class="fill" style="width:0;background:linear-gradient(90deg,#f4c24d,#ff3b3b);border-radius:17px"></i></div></div>`,el,'top:960px');
  s.w=N('div','c tag',`⚠️ STOCKAGE SATURÉ`,el,'top:1160px;background:#ff3b3b;color:#fff;font-size:50px');
  sfx(56.7,'whoosh2',.5);sfx(57.6,'riser',.5);sfx(58.64,'error',1);sfx(58.64,'boom',.9);shake(58.64,14);flash(58.64,.3);
},(t,s)=>{pop(s.t,t,56.72,{dy:-40,blur:12});pop(s.m,t,57.0,{dy:60});const k=oC(P(t,57.5,1.14));s.m.querySelector('.fill').style.width=(k*100)+'%';s.m.querySelector('.mv').textContent=Math.round(k*100)+' %';stampIn(s.w,t,58.62,-4)},{tr:'zoom',col:'#ff3b3b',ch:C4});

// 15. EN TOUT CAS… VOICI UN NOUVEAU KGS — TU ES CERTAINEMENT CONCERNÉE
scene(59.0,64.45,(el,s)=>{
  s.t=N('div','c h',`EN TOUT CAS…`,el,'top:460px;font-size:90px;color:#ccc');
  s.br=N('div','c',`<div style="width:1000px;background:#d6243a;padding:26px 0;display:flex;align-items:center;justify-content:center;gap:24px;box-shadow:0 20px 60px rgba(214,36,58,.5)"><span class="m" style="font-size:34px;background:#fff;color:#d6243a;padding:8px 16px;border-radius:8px">FLASH</span><span class="h" style="font-size:76px">🚨 NOUVEAU KGS</span></div>`,el,'top:800px');
  s.c=N('div','c h',`TU ES <span class="rose">CERTAINEMENT</span><br>CONCERNÉE 😏`,el,'top:1120px;font-size:84px;line-height:1.02');
  sfx(59.1,'whoosh2',.5);sfx(60.58,'riser',.5);sfx(61.26,'alarm',.6);sfx(61.3,'impact',1);shake(61.3,12);flash(61.3,.3);sfx(63.04,'whs3',.6);sfx(63.52,'pop',.9);
},(t,s)=>{pop(s.t,t,59.08,{dy:-40,blur:12});T(s.br,{x:lerp(1100,0,oQ(P(t,61.26,.35))),o:t>61.2?1:0,s:1,r:-3});pop(s.c,t,63.5,{from:2,blur:12})},{tr:'up',col:'#d6243a',ch:C4});

// 16. AVEC UNE CARTE APPLE — PLUS DE STOCKAGE iCLOUD — PLUS DE SOUCI DE MÉMOIRE
scene(64.45,70.3,(el,s)=>{s.bg=['s12',87];
  s.t=N('div','c h',`SACHE QU'AVEC UNE`,el,'top:340px;font-size:76px');
  s.rays=N('div','c',RAYS,el,'top:700px');
  s.card=N('div','c',appleCard(300),el,'top:700px');
  s.lb=N('div','c h gold',`CARTE APPLE`,el,'top:960px;font-size:96px');
  s.st=N('div','c card',`<div style="width:860px;padding:28px 36px;text-align:left"><div style="display:flex;align-items:center;gap:18px">${ico('icloud',70,'#3693f3')}<div class="h" style="font-size:44px">STOCKAGE iCLOUD</div><div class="h sv" style="margin-left:auto;font-size:44px;font-family:JB;color:#ff3b3b">100 %</div></div><div class="bar" style="height:30px;margin-top:16px;border-radius:15px"><i class="fill" style="width:100%;background:#ff3b3b;border-radius:15px"></i></div></div>`,el,'top:1170px');
  s.ok=N('div','c tag',`✓ PLUS DE SOUCI DE MÉMOIRE`,el,'top:1360px;background:#2bd97c;color:#04150b;font-size:44px');
  sfx(64.5,'riser',.7);sfx(65.0,'boom',1.1);sfx(65.04,'shine',.8);flash(65.0,.45);shake(65.0,14);sfx(66.92,'click',.8);sfx(67.2,'success',.9);sfx(69.42,'pop',.9);
},(t,s)=>{pop(s.t,t,64.5,{dy:-50,blur:12});T(s.rays,{r:t*25,s:t<65?0:oB(P(t,65,.4)),o:t>65?1:0});pop(s.card,t,64.95,{from:.2,r:-25,blur:16});if(t>65.4){T(s.card,{ry:Math.sin(t*1.8)*16,rx:6,o:1,s:1});s.card.firstChild.style.setProperty('--sh',(lerp(-120,140,P(t,65.4,.8)))+'%')}
  pop(s.lb,t,65.34,{from:1.8,blur:10});pop(s.st,t,66.5,{dy:60});const k=oC(P(t,67.2,.6));s.st.querySelector('.fill').style.width=lerp(100,25,k)+'%';s.st.querySelector('.fill').style.background=t>67.2?'#2bd97c':'#ff3b3b';const sv=s.st.querySelector('.sv');sv.textContent=Math.round(lerp(100,25,k))+' %';sv.style.color=t>67.2?'#2bd97c':'#ff3b3b';
  pop(s.ok,t,69.4,{from:2})},{tr:'zoom',col:'#f4c24d',ch:C5});

// 17. SNAPCHAT+, CAPCUT PRO, APPLE MUSIC, BOOST TIKTOK, ET BIEN D'AUTRES
scene(70.3,78.1,(el,s)=>{
  s.t=N('div','c h',`AVEC CETTE MÊME<br><span class="gold">CARTE APPLE</span>`,el,'top:360px;font-size:84px;line-height:1.02');
  const D=[[tileI(IMG('snapplus.jpg'),'SNAPCHAT+','#fffc00'),73.1,330,760],[tileI(IMG('capcut.jpg'),'CAPCUT PRO','#fff'),73.88,750,760],[tileI(IMG('applemusic.png'),'APPLE MUSIC','#fa2d48'),74.78,330,1080],[tileI(`<div style="width:100%;height:100%;background:#000;display:flex;align-items:center;justify-content:center">${ico('tiktok',130)}</div>`,'🚀 BOOST TIKTOK','#ff5c8a'),75.82,750,1080]];
  s.D=D.map((d,i)=>{const e=N('div','c',d[0],el,`top:${d[3]}px;left:${d[2]}px`);e._t=d[1];return e});
  s.more=N('div','tag c',`+ BIEN D'AUTRES`,el,'top:1370px;background:#f4c24d;color:#111;font-size:48px');
  sfx(70.4,'whoosh',.5);D.forEach(d=>{sfx(d[1],'popup',.9);sfx(d[1]+.03,'click',.5)});sfx(77.5,'pop',.9);
},(t,s)=>{pop(s.t,t,70.45,{dy:-50,blur:12});s.D.forEach((e,i)=>{pop(e,t,e._t-.05,{from:0,dy:-120,r:(i%2?12:-12)});if(t>e._t+.4)T(e,{y:Math.sin(t*2.5+i*1.7)*9,o:1,r:Math.sin(t*1.5+i)*3})});pop(s.more,t,77.48,{from:2})},{tr:'spin',col:'#a07cff',ch:C5});

// 18. TU PAIES PAR AIRTEL MONEY — LE TOUR EST JOUÉ
scene(78.1,80.95,(el,s)=>{
  s.ph=N('div','c',phone(560,980,`<div style="position:absolute;inset:0;background:linear-gradient(180deg,#e40000,#8a0000)"></div>
   <div style="position:absolute;top:100px;left:0;right:0;text-align:center">${ico('airtel',120)}<div class="h" style="font-size:56px;margin-top:10px">AIRTEL MONEY</div></div>
   <div style="position:absolute;left:36px;right:36px;top:420px;background:rgba(0,0,0,.25);border-radius:26px;padding:26px;text-align:left"><div class="m" style="font-size:22px;opacity:.8;letter-spacing:.05em">BÉNÉFICIAIRE</div><div style="font-weight:800;font-size:38px">Archange The Store</div><div class="m" style="font-size:22px;opacity:.8;margin-top:14px;letter-spacing:.05em">PAIEMENT</div><div style="font-weight:800;font-size:38px">Carte Apple</div></div>
   <div class="st" style="position:absolute;left:36px;right:36px;bottom:90px;height:110px;border-radius:26px;background:#fff;color:#c00000;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:40px">PAYER</div>
   <div class="ok" style="position:absolute;inset:0;background:#0f9d58;display:flex;flex-direction:column;align-items:center;justify-content:center;opacity:0"><div style="width:200px;height:200px;border-radius:50%;background:#fff;color:#0f9d58;font-size:130px;font-weight:900;display:flex;align-items:center;justify-content:center">✓</div><div class="h" style="font-size:60px;margin-top:30px">PAIEMENT<br>RÉUSSI</div></div>`),el,'top:860px');
  s.tq=N('div','c h',`TRANQUILLEMENT`,el,'top:240px;font-size:80px');
  s.j=N('div','tag c',`ET LE TOUR EST JOUÉ ✨`,el,'top:1420px;background:#f4c24d;color:#111;font-size:40px');
  sfx(79.12,'pop',.8);sfx(79.7,'click',.8);sfx(79.98,'success',1);sfx(80.0,'coin',.6);flash(79.98,.3);
},(t,s)=>{T(s.ph,{y:(1-oQ(P(t,78.1,.45)))*500,ry:Math.sin(t*1.5)*8,o:1,s:1});slide(s.tq,t,78.58,{dx:-300});
  const st=s.ph.querySelector('.st');st.style.transform=`scale(${t>79.7&&t<79.85?.93:1})`;st.textContent=t>79.85?'…':'PAYER';
  const ok=s.ph.querySelector('.ok');ok.style.opacity=clamp((t-79.98)/.15);ok.firstChild.style.transform=`scale(${t<79.98?0:oB(P(t,79.98,.35))})`;pop(s.j,t,80.5,{from:2})},{tr:'up',col:'#e40000',ch:'06 · ARCHANGE THE STORE'});

// 19. DISPONIBLE CHEZ ARCHANGE THE STORE — LE STORE DE RÉFÉRENCE AU GABON
scene(80.95,84.7,(el,s)=>{s.bg=['s17',193];
  s.t=N('div','c m',`DISPONIBLE CHEZ`,el,'top:330px;font-size:44px;color:#2bd97c');
  s.map=N('div','c',gabonSVG(300,'#2bd97c'),el,'top:600px');
  s.logo=N('div','c',LOGO(780),el,'top:1040px');
  s.ln=N('div','c',`<div style="width:760px;height:3px;background:linear-gradient(90deg,transparent,#f4c24d,transparent)"></div>`,el,'top:1240px');
  s.ref=N('div','c m',`LE STORE EN LIGNE DE RÉFÉRENCE AU GABON`,el,'top:1290px;font-size:32px;color:#f4c24d');
  sfx(81.03,'pop',.6);sfx(81.2,'riser',.5);sfx(81.83,'boom',1);sfx(81.9,'shine',.8);flash(81.83,.45);shake(81.83,10);sfx(83.09,'whoosh2',.4);sfx(84.17,'click',.5);
},(t,s)=>{slide(s.t,t,81.0,{dy:-40});mapU(s.map,t,81.0);const lk=P(t,81.83,.5);T(s.logo,{s:t<81.83?0:lerp(1.6,1,oQ(lk)),o:clamp(lk*3),b:(1-oQ(lk))*24});
  s.ln.firstChild.style.width=760*oC(P(t,82.9,.5))+'px';T(s.ln,{o:1});slide(s.ref,t,83.05,{dy:30})},{tr:'zoom',col:'#f4c24d',ch:'06 · ARCHANGE THE STORE'});

// 20. CONTACTS
scene(84.7,89.9,(el,s)=>{s.bg=['s19',141];
  s.e=N('div','c h',`ENVOIE-NOUS<br>UN <span class="green">MESSAGE</span>`,el,'top:360px;font-size:100px;line-height:1');
  s.wa=N('div','c card',`<div style="display:flex;align-items:center;gap:30px;padding:36px 46px;width:940px"><div style="width:150px;height:150px;border-radius:40px;background:#25D366;display:flex;align-items:center;justify-content:center">${ico('whatsapp',100)}</div><div style="text-align:left"><div class="m" style="font-size:28px;color:#25D366">WHATSAPP</div><div class="h num" style="font-size:72px;font-family:JB;letter-spacing:-.03em"></div></div></div>`,el,'top:760px');
  s.ig=N('div','c card',`<div style="display:flex;align-items:center;gap:30px;padding:36px 46px;width:940px"><div style="width:150px;height:150px;border-radius:40px;background:radial-gradient(circle at 30% 107%,#fdf497 0%,#fd5949 45%,#d6249f 60%,#285AEB 90%);display:flex;align-items:center;justify-content:center">${ico('instagram',96)}</div><div style="text-align:left"><div class="m" style="font-size:28px;color:#ff5c8a">INSTAGRAM</div><div class="h" style="font-size:60px;text-transform:none">@archangethestore_</div></div></div>`,el,'top:1060px');
  s.sc=N('div','tag c',`📲 LE NUMÉRO EST À L'ÉCRAN`,el,'top:1290px;background:rgba(37,211,102,.18);color:#7dffb0');
  s.pc=N('div','tag c',`🎁 POUR TE PROCURER TA CARTE`,el,'top:1420px;background:#f4c24d;color:#111;font-size:38px');
  sfx(85.93,'notif',.9);for(let i=0;i<14;i++)sfx(86.03+i*.06,'key',.3);sfx(86.59,'pop2',.5);sfx(88.53,'pop',.9);sfx(89.07,'popup',.8);
},(t,s)=>{pop(s.e,t,84.75,{dy:-60,blur:12});pop(s.wa,t,85.85,{dx:-700,from:.9,blur:10});
  const num='+33 7 51 23 78 53';s.wa.querySelector('.num').textContent=num.slice(0,Math.floor(clamp((t-86.0)/.85)*num.length))||' ';
  pop(s.ig,t,88.48,{dx:700,from:.9,blur:10});pop(s.sc,t,86.59,{dy:30});pop(s.pc,t,89.05,{dy:30})},{tr:'zoom',col:'#25D366',ch:'07 · CONTACT'});

// 21. TAGUE LE PLUS GRAND KONGOSSEUR — FIN
scene(89.9,95.0,(el,s)=>{
  s.t=N('div','c h',`EN ATTENDANT…`,el,'top:400px;font-size:80px;color:#ccc');
  s.q=N('div','c h',`TAGUE LE PLUS GRAND<br><span class="rose">KONGOSSEUR</span> 🗣️`,el,'top:620px;font-size:92px;line-height:1.02');
  s.cr=N('div','c em','👑',el,'top:840px;font-size:120px');
  s.cm=N('div','c card',`<div style="width:900px;padding:30px 36px;text-align:left;white-space:normal"><div class="m" style="font-size:24px;color:#888">COMMENTAIRES</div>
    <div style="display:flex;align-items:center;gap:20px;margin-top:22px"><div style="width:90px;height:90px;border-radius:50%;background:#2a2a33;display:flex;align-items:center;justify-content:center;font-size:50px">👤</div>
    <div style="flex:1;background:rgba(255,255,255,.08);border-radius:40px;padding:20px 28px;font-weight:800;font-size:42px"><span class="ty" style="color:#5aa9ff"></span><span class="cu" style="color:#5aa9ff">|</span></div></div></div>`,el,'top:1080px');
  s.end=N('div','c',`${LOGO(600)}<div class="m" style="font-size:30px;margin-top:30px;color:#25D366">WHATSAPP · +33 7 51 23 78 53</div><div class="m" style="font-size:30px;margin-top:10px;color:#ff5c8a;text-transform:none">IG · @archangethestore_</div>`,el,'top:860px');
  sfx(89.95,'impact',.7);sfx(90.73,'whoosh2',.6);sfx(91.59,'boom',.8);shake(91.59,8);sfx(91.65,'shine',.6);for(let i=0;i<10;i++)sfx(92.1+i*.08,'key',.35);sfx(92.75,'notif',.9);sfx(93.45,'boom',.9);sfx(93.49,'shine',.6);flash(93.45,.4);
},(t,s)=>{
  const ph=t<93.4?0:1;[s.t,s.q,s.cr,s.cm].forEach(e=>e.style.display=ph==0?'':'none');s.end.style.display=ph==1?'':'none';
  pop(s.t,t,89.98,{dy:-40,blur:12});pop(s.q,t,90.7,{dy:50,blur:12});pop(s.cr,t,91.57,{from:0,dy:-80});if(t>92)T(s.cr,{r:Math.sin(t*3)*8,y:Math.sin(t*4)*6,o:1,s:1});
  pop(s.cm,t,91.95,{dy:120,from:.9});const tx='@le_roi_du_kgs 👀';s.cm.querySelector('.ty').textContent=tx.slice(0,Math.floor(clamp((t-92.1)/.7)*tx.length));s.cm.querySelector('.cu').style.opacity=Math.floor(t*3)%2;
  pop(s.end,t,93.45,{from:.5,blur:18});
},{tr:'zoom',col:'#ff5c8a',ch:'08 · À TOI'});
