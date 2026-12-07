const bubble=(txt,side,col)=>`<div style="max-width:780px;white-space:normal;text-align:left;background:${col};color:${side=='r'?'#fff':'#fff'};padding:24px 34px;border-radius:${side=='r'?'36px 36px 8px 36px':'36px 36px 36px 8px'};font-weight:800;font-size:52px;line-height:1.15;box-shadow:0 20px 50px rgba(0,0,0,.5)">${txt}</div>`;
const meter=(lbl,col)=>`<div class="card" style="width:820px;padding:30px 38px;text-align:left"><div style="display:flex;justify-content:space-between;align-items:baseline"><div class="m" style="font-size:28px;color:#bbb;letter-spacing:.08em">${lbl}</div><div class="h mv" style="font-size:70px;font-family:JB;color:${col}">0 %</div></div><div class="bar" style="height:30px;margin-top:16px;border-radius:15px"><i class="fill" style="width:0;background:linear-gradient(90deg,${col}88,${col});border-radius:15px"></i></div></div>`;
const xmark=(w)=>`<svg viewBox="-50 -50 100 100" width="${w}"><path class="x1" d="M-40 -40 L40 40" stroke="#ff3b3b" stroke-width="12" stroke-linecap="round" pathLength="100" stroke-dasharray="100"/><path class="x2" d="M40 -40 L-40 40" stroke="#ff3b3b" stroke-width="12" stroke-linecap="round" pathLength="100" stroke-dasharray="100"/></svg>`;
function drawX(e,t,t0){e.querySelector('.x1').style.strokeDashoffset=100*(1-P(t,t0,.16));e.querySelector('.x2').style.strokeDashoffset=100*(1-P(t,t0+.1,.16));e.style.opacity=t>t0?1:0}

window.PEND=[];
function clipCard(el,w,h,css){const c=N('div','c',`<div style="width:${w}px;height:${h}px;border-radius:30px;overflow:hidden;box-shadow:0 30px 80px rgba(0,0,0,.6),0 0 0 4px rgba(255,255,255,.12);position:relative;background:#000"><img class="ci" style="width:100%;height:100%;object-fit:cover;object-position:50% 0%"><div class="m" style="position:absolute;left:18px;top:14px;font-size:22px;color:#fff;background:rgba(0,0,0,.45);padding:4px 10px;border-radius:8px"><span style="color:#ff3b3b">●</span> LIVE</div></div>`,el,css);c._src='';return c}
function clipU(c,t,t0,sp=1){const f=Math.floor(Math.max(0,t-t0)*30*sp)%608+1;const src=`a/bg/santa/${String(f).padStart(4,'0')}.jpg`;if(src!==c._src){c._src=src;const im=c.querySelector('.ci');im.src=src;window.PEND.push(im.decode().catch(()=>{}))}}
function snow(el,n=40){return [...Array(n)].map((_,i)=>N('div','',``,el,`position:absolute;left:0;top:0;width:${6+(i%4)*3}px;height:${6+(i%4)*3}px;border-radius:50%;background:#fff;opacity:${.25+(i%5)*.1}`))}
function snowU(F,t){F.forEach((f,i)=>{const sp=60+(i%7)*25;const y=((t*sp+i*137)%1700)+150;const x=(i*97)%1080+Math.sin(t*1.3+i)*30;f.style.transform=`translate(${x}px,${y}px)`})}

// 1. NOËL, C'EST DANS 2 SEMAINES
scene(0,2.87,(el,s)=>{s.bg=['s3',150];
  s.F=snow(el,45);
  s.cl=clipCard(el,800,300,'top:600px');
  s.t=N('div','c h',`<span class="gold">NOËL</span>, C'EST DANS…`,el,'top:880px;font-size:88px');
  s.j=N('div','c h glow',`J-14`,el,'top:1130px;font-size:220px;color:#ff3b3b;font-family:JB');
  sfx(.03,'boom',1);sfx(.4,'pop',.6);sfx(1.38,'shine',.7);sfx(1.1,'riser',.6);sfx(2.09,'boom',1);shake(2.09,16);flash(2.09,.4);
},(t,s)=>{
  snowU(s.F,t);pop(s.cl,t,.05,{from:.6,r:-4,rr:-1.5,blur:12});clipU(s.cl,t,0);pop(s.t,t,1.3,{dy:50,blur:12});
  const k=P(t,2.09,.4);T(s.j,{s:t<2.09?0:lerp(2.5,1,oB(k)),o:t<2.09?0:1,b:(1-oC(k))*20});
},{tr:'zoom',col:'#ff3b3b',ch:'01 · J-14',wh:false});

// 2. ROIS DES RETARDATAIRES — RIEN ACHETÉ
scene(2.87,7.31,(el,s)=>{
  s.g=N('div','c m',`<span style="color:#2bd97c">●</span> NOUS, LES GABONAIS…`,el,'top:390px;font-size:38px;color:#ccc');
  s.cr=N('div','c em',`👑`,el,'top:590px;left:400px;font-size:170px');
  s.ck=N('div','c',`<svg viewBox="-80 -80 160 160" width="190"><circle r="70" fill="#15151a" stroke="#ff3b3b" stroke-width="9"/><path class="h1" d="M0 0 L0 -50" stroke="#fff" stroke-width="8" stroke-linecap="round"/><path class="h2" d="M0 0 L32 0" stroke="#ff3b3b" stroke-width="8" stroke-linecap="round"/></svg>`,el,'top:590px;left:690px');
  s.r=N('div','c h',`LES ROIS DES<br><span class="red">RETARDATAIRES</span>`,el,'top:830px;font-size:96px;line-height:1');
  s.ls=N('div','c card',`<div style="padding:26px 36px;width:760px;text-align:left"><div class="m" style="font-size:24px;color:#aaa;display:flex;justify-content:space-between"><span>🎁 LISTE DE CADEAUX</span><span style="color:#ff3b3b">0 ACHETÉ</span></div>${['Maman','Chéri(e)','Les enfants'].map(n=>`<div style="display:flex;align-items:center;gap:16px;margin-top:16px;font-size:36px;font-weight:700"><span style="width:38px;height:38px;border:3px solid #666;border-radius:8px;display:inline-block"></span>${n}<span style="margin-left:auto;color:#ff3b3b;font-family:JB;font-size:26px">RIEN ✕</span></div>`).join('')}</div>`,el,'top:1180px');
  sfx(2.9,'whoosh',.5);sfx(4.4,'pop',.8);sfx(4.53,'stamp',.8);shake(4.53,10);for(let i=0;i<6;i++)sfx(4.6+i*.12,'tick',.4);sfx(6.2,'whoosh2',.5);sfx(6.64,'error',.6);
},(t,s)=>{
  slide(s.g,t,2.9,{dx:-300});pop(s.cr,t,4.4,{from:0,r:-25});pop(s.ck,t,4.6,{from:0,r:25});s.ck.querySelector('.h1').setAttribute('transform',`rotate(${t*400})`);s.ck.querySelector('.h2').setAttribute('transform',`rotate(${t*40})`);
  pop(s.r,t,4.53,{from:2,blur:16});pop(s.ls,t,6.2,{dy:200,from:.9});
},{tr:'left',col:'#ff3b3b',ch:'02 · LES RETARDATAIRES'});

// 3. TU N'ES PAS LE SEUL — ON ATTEND, ON ATTEND
scene(7.31,11.62,(el,s)=>{
  s.t=N('div','c h',`TU N'ES PAS <span class="rose">LE SEUL</span>`,el,'top:410px;font-size:96px');
  let g='';for(let i=0;i<24;i++)g+=`<div class="pp" style="display:inline-block;margin:8px;transform:scale(0)"><div style="width:56px;height:56px;border-radius:50%;background:${['#5aa9ff','#ff5c8a','#2bd97c','#f4c24d'][i%4]}"></div><div style="width:76px;height:44px;border-radius:38px 38px 10px 10px;background:${['#5aa9ff','#ff5c8a','#2bd97c','#f4c24d'][i%4]};opacity:.6;margin:6px auto 0"></div></div>`;
  s.g=N('div','c',`<div style="width:760px;white-space:normal;line-height:0">${g}</div>`,el,'top:690px');
  s.cal=N('div','c',`<div style="width:240px;border-radius:26px;overflow:hidden;background:#fff;color:#111;box-shadow:0 30px 70px rgba(0,0,0,.6)"><div style="background:#ff3b3b;color:#fff;font-family:JB;font-weight:700;font-size:28px;padding:10px">DÉCEMBRE</div><div class="h dd" style="font-size:120px;padding:4px 0 14px;font-family:JB">10</div></div>`,el,'top:1080px;left:330px');
  s.w=N('div','c h',`ON ATTEND…<br>ON ATTEND…`,el,'top:1080px;left:720px;font-size:62px;line-height:1.1;color:#ddd');
  sfx(7.31,'whoosh2',.5);for(let i=0;i<24;i++)sfx(7.6+i*.03,'pop2',.15);sfx(8.15,'whoosh',.4);for(let i=0;i<13;i++)sfx(9.9+i*.12,'flip',.35);
},(t,s)=>{
  pop(s.t,t,7.35,{from:1.8,blur:14});[...s.g.querySelectorAll('.pp')].forEach((e,i)=>e.style.transform=`scale(${t<7.6+i*.03?0:oB(P(t,7.6+i*.03,.3))})`);
  const sh=oC(P(t,9.6,.35));T(s.g,{y:-sh*120,s:1-sh*.35,o:1-sh*.6});
  pop(s.cal,t,9.7,{from:0,r:-15});s.cal.querySelector('.dd').textContent=10+Math.min(13,Math.floor(clamp((t-9.9)/1.6)*13));
  pop(s.w,t,9.93,{dx:300,from:.9});s.w.style.opacity=(t>9.93?1:0)*(.6+.4*Math.abs(Math.sin(t*3)));
},{tr:'up',col:'#ff5c8a',ch:'02 · LES RETARDATAIRES'});

// 4. LE 24, ON COURT PARTOUT
scene(11.62,13.36,(el,s)=>{s.bg=['s20',70];
  s.cal=N('div','c',`<div style="width:300px;border-radius:30px;overflow:hidden;background:#fff;color:#111;box-shadow:0 30px 70px rgba(0,0,0,.6)"><div style="background:#ff3b3b;color:#fff;font-family:JB;font-weight:700;font-size:32px;padding:12px">DÉCEMBRE</div><div class="h" style="font-size:170px;padding:4px 0 16px;font-family:JB">24</div></div>`,el,'top:560px');
  s.cl=clipCard(el,820,300,'top:960px');
  s.t=N('div','c h',`ON <span class="red">COURT</span> PARTOUT !`,el,'top:1250px;font-size:96px');
  sfx(11.62,'impact',.8);sfx(11.84,'boom',1);shake(11.84,20);flash(11.84,.35);sfx(11.9,'alarm',.6);sfx(12.44,'whoosh',.6);sfx(12.7,'whoosh2',.6);sfx(12.95,'whoosh',.5);
},(t,s)=>{
  pop(s.cal,t,11.7,{from:2.5,blur:18,r:-10,rr:-3});if(t>12.0)T(s.cal,{x:Math.sin(t*50)*8,r:-3,o:1});
  pop(s.cl,t,12.3,{dx:-700,from:.9});clipU(s.cl,t,11.62,1.8);pop(s.t,t,12.44,{from:1.8,blur:14});
},{tr:'zoom',col:'#ff3b3b',ch:'02 · LES RETARDATAIRES'});

// 5. CETTE SEMAINE, PRENDS DE L'AVANCE
scene(13.36,14.94,(el,s)=>{
  s.t=N('div','c h',`CETTE SEMAINE…`,el,'top:520px;font-size:96px');
  s.av=N('div','c h',`PRENDS DE <span class="green">L'AVANCE</span> ✓`,el,'top:820px;font-size:96px');
  s.br=N('div','c card',`<div style="width:820px;padding:26px 34px;text-align:left"><div class="m" style="font-size:24px;color:#aaa">PRÉPARATION DE NOËL</div><div class="bar" style="height:30px;margin-top:16px;border-radius:15px"><i class="fill" style="width:0;background:linear-gradient(90deg,#2bd97c88,#2bd97c);border-radius:15px"></i></div></div>`,el,'top:1100px');
  sfx(13.36,'whoosh',.5);sfx(14.09,'pop',.8);sfx(14.3,'riser',.3);sfx(14.6,'success',.7);
},(t,s)=>{
  pop(s.t,t,13.4,{dy:-50,blur:12});pop(s.av,t,14.05,{from:1.8,blur:14});pop(s.br,t,14.1,{dy:80});s.br.querySelector('.fill').style.width=(100*oC(P(t,14.2,.6)))+'%';
},{tr:'left',col:'#2bd97c',ch:'03 · LE CADEAU'});

// 6. SI LA PERSONNE A UN iPHONE — UN CADEAU SIMPLE
scene(14.94,18.2,(el,s)=>{
  s.t=N('div','c h',`SI LA PERSONNE À QUI TU VEUX<br>FAIRE <span class="rose">PLAISIR</span> A UN…`,el,'top:430px;font-size:66px;line-height:1.08');
  s.ip=N('div','c',`<div style="display:flex;align-items:center;gap:26px">${ico('apple',120)}<div class="h" style="font-size:120px">iPHONE</div></div>`,el,'top:720px');
  s.g=N('div','c em',`🎁`,el,'top:1030px;font-size:230px');
  s.c=N('div','c h',`UN <span class="gold">CADEAU SIMPLE</span>`,el,'top:1270px;font-size:84px');
  sfx(14.94,'whoosh2',.5);sfx(16.34,'popup',.6);sfx(16.81,'impact',.8);shake(16.81,10);sfx(17.63,'pop',.9);sfx(17.93,'shine',.6);
},(t,s)=>{
  pop(s.t,t,15.0,{dy:-50,blur:12});pop(s.ip,t,16.75,{from:1.8,blur:14});pop(s.g,t,17.55,{from:0,r:-20});if(t>17.9)T(s.g,{s:1+.05*Math.sin(t*7),r:Math.sin(t*5)*6,o:1});pop(s.c,t,17.9,{dy:40});
},{tr:'up',col:'#ff5c8a',ch:'03 · LE CADEAU'});

// 7. LA CARTE APPLE — PLUSIEURS CHOIX
scene(18.2,22.0,(el,s)=>{s.bg=['s12',87];
  s.t=N('div','c h',`LA CARTE <span class="gold">APPLE</span>`,el,'top:400px;font-size:110px');
  s.rays=N('div','c',`<svg viewBox="-300 -300 600 600" width="950">${[...Array(16)].map((_,i)=>`<path d="M0 0 L${Math.cos(i*Math.PI/8-.08)*300} ${Math.sin(i*Math.PI/8-.08)*300} L${Math.cos(i*Math.PI/8+.08)*300} ${Math.sin(i*Math.PI/8+.08)*300}Z" fill="#fff" opacity=".12"/>`).join('')}</svg>`,el,'top:860px');
  s.card=N('div','c',appleCard(380),el,'top:860px');
  s.ch_=N('div','tag c',`PLUSIEURS CHOIX POSSIBLES`,el,'top:1270px;background:#f4c24d;color:#111');
  sfx(17.45,'riser',.8);sfx(18.5,'boom',1.1);sfx(18.54,'shine',.8);flash(18.5,.5);shake(18.5,16);sfx(20.53,'pop',.8);
},(t,s)=>{
  pop(s.t,t,18.34,{from:2,blur:16});T(s.rays,{r:t*25,s:t<18.5?0:oB(P(t,18.5,.4)),o:t>18.5?1:0});
  pop(s.card,t,18.35,{from:.2,r:-25,blur:16});if(t>18.75){T(s.card,{ry:Math.sin(t*1.8)*16,rx:6,o:1,s:1});s.card.firstChild.style.setProperty('--sh',(lerp(-120,140,P(t,18.7,.8)))+'%')}
  pop(s.ch_,t,20.5,{from:2});
},{tr:'zoom',col:'#f4c24d',ch:'04 · LA CARTE APPLE'});

// 8. ICLOUD, APPLE MUSIC, SNAPCHAT+, CAPCUT PRO, JEUX, APPLIS
scene(22.0,29.25,(el,s)=>{
  s.t=N('div','c h',`AVEC ELLE, ON PEUT…`,el,'top:380px;font-size:80px');
  const tileI=(inner,lbl,col)=>`<div style="width:220px;height:220px;border-radius:54px;overflow:hidden;box-shadow:0 26px 60px rgba(0,0,0,.6),0 0 0 3px rgba(255,255,255,.12);display:flex;align-items:center;justify-content:center;position:relative">${inner}</div><div class="h" style="font-size:32px;margin-top:16px;color:${col}">${lbl}</div>`;
  const img=f=>`<img src="a/${f}" style="width:100%;height:100%;object-fit:cover">`;
  const D=[[tileI(`<div style="position:absolute;inset:0;background:linear-gradient(180deg,#fff,#dfe8f5)"></div><div style="position:relative">${ico('icloud',150,'#3693f3')}</div>`,'iCLOUD','#9cc8ff'),22.84],[tileI(img('applemusic.png'),'APPLE MUSIC','#ff4e6b'),24.69],[tileI(img('snapplus.jpg'),'SNAPCHAT+','#fffc00'),25.84],[tileI(img('capcut.jpg'),'CAPCUT PRO','#fff'),26.42],[tileI(`<div style="position:absolute;inset:0;background:linear-gradient(135deg,#7b5cff,#3a1fa8)"></div><div style="position:relative;font-size:120px">🎮</div>`,'JEUX','#b9a8ff'),28.17],[tileI(`<div style="position:absolute;inset:0;background:linear-gradient(135deg,#1ec8ff,#0a6cff)"></div><div style="position:relative">${ico('apple',120)}</div>`,'APPLIS','#7fd4ff'),28.88]];
  s.D=D.map((d,i)=>{const e=N('div','c',d[0],el,`top:${700+Math.floor(i/3)*360}px;left:${215+(i%3)*325}px`);e._t=d[1];return e});
  sfx(22.0,'whoosh',.5);D.forEach(d=>{sfx(d[1],'popup',.9);sfx(d[1]+.03,'click',.5)});
},(t,s)=>{
  pop(s.t,t,22.05,{dy:-50,blur:12});s.D.forEach((e,i)=>{pop(e,t,e._t-.05,{from:0,dy:-120,r:(i%2?12:-12)});if(t>e._t+.4)T(e,{y:Math.sin(t*2.5+i*1.7)*9,o:1,r:Math.sin(t*1.5+i)*3})});
},{tr:'spin',col:'#a07cff',ch:'04 · LA CARTE APPLE'});

// 9. UN CADEAU UTILE, TOUS LES JOURS
scene(29.25,31.35,(el,s)=>{
  s.t=N('div','c h',`UN CADEAU <span class="green">UTILE</span>`,el,'top:520px;font-size:110px');
  const J=['L','M','M','J','V','S','D'];
  s.w=N('div','c',`<div style="display:flex;gap:14px">${J.map(j=>`<div class="dy" style="width:100px;height:130px;border-radius:20px;background:rgba(255,255,255,.08);border:2px solid rgba(255,255,255,.15);display:flex;flex-direction:column;align-items:center;justify-content:center"><div class="m" style="font-size:28px;color:#aaa">${j}</div><div class="ok" style="font-size:44px;color:#2bd97c;transform:scale(0)">✓</div></div>`).join('')}</div>`,el,'top:860px');
  s.d=N('div','c h',`UTILISÉ <span class="gold">TOUS LES JOURS</span>`,el,'top:1110px;font-size:70px');
  sfx(29.29,'impact',.7);for(let i=0;i<7;i++)sfx(30.15+i*.1,'popup',.4);sfx(30.96,'success',.6);
},(t,s)=>{
  pop(s.t,t,29.3,{from:1.8,blur:14});pop(s.w,t,29.9,{dy:60});[...s.w.querySelectorAll('.ok')].forEach((e,i)=>e.style.transform=`scale(${t<30.15+i*.1?0:oB(P(t,30.15+i*.1,.25))})`);pop(s.d,t,30.6,{dy:40,blur:10});
},{tr:'zoom',col:'#2bd97c',ch:'04 · LA CARTE APPLE'});
// 16. ARCHANGE THE STORE
scene(31.35,36.88,(el,s)=>{s.bg=['s17',193];
  s.map=N('div','c',gabonSVG(380,'#2bd97c'),el,'top:500px');
  s.t=N('div','c m',`POUR L'AVOIR AU GABON`,el,'top:250px;font-size:40px;color:#2bd97c');
  s.simp=N('div','tag c',`C'EST SIMPLE`,el,'top:745px;background:#2bd97c;color:#04150b');
  s.logo=N('div','c',LOGO(780),el,'top:1040px');
  s.ref=N('div','c m',`LE STORE EN LIGNE DE RÉFÉRENCE AU GABON`,el,'top:1290px;font-size:32px;color:#f4c24d');
  s.ln=N('div','c',`<div style="width:760px;height:3px;background:linear-gradient(90deg,transparent,#f4c24d,transparent)"></div>`,el,'top:1240px');
  sfx(31.38,'pop',.6);sfx(32.40,'pop',.6);sfx(33.46,'riser',.6);sfx(33.98,'boom',1);sfx(34.02,'shine',.8);flash(33.98,.45);shake(33.98,10);sfx(35.01,'whoosh2',.4);sfx(36.33,'click',.5);
},(t,s)=>{
  slide(s.t,t,31.39,{dy:-40});
  s.map.querySelector('.gline').style.strokeDashoffset=1000*(1-oC(P(t,31.39,1.0)));s.map.querySelector('.gfill').style.opacity=oC(P(t,31.77,.5));
  const pr=s.map.querySelector('.ring');const pk=(t*1.5)%1;pr.setAttribute('r',16+40*pk);pr.style.opacity=1-pk;T(s.map,{ry:Math.sin(t*1.3)*14,rx:10,s:1,o:1});
  pop(s.simp,t,32.40,{from:2});
  const lk=P(t,33.98,.5);T(s.logo,{s:t<33.98?0:lerp(1.6,1,oQ(lk)),o:clamp(lk*3),b:(1-oQ(lk))*24});
  s.ln.firstChild.style.width=760*oC(P(t,34.95,.5))+'px';T(s.ln,{o:1});slide(s.ref,t,35.01,{dy:30});
},{tr:'up',col:'#f4c24d',ch:'05 · ARCHANGE THE STORE'});
// 17. AIRTEL MONEY
scene(36.88,39.36,(el,s)=>{
  s.ph=N('div','c',phone(560,980,`<div style="position:absolute;inset:0;background:linear-gradient(180deg,#e40000,#8a0000)"></div>
   <div style="position:absolute;top:100px;left:0;right:0;text-align:center">${ico('airtel',120)}<div class="h" style="font-size:56px;margin-top:10px">AIRTEL MONEY</div></div>
   <div style="position:absolute;left:36px;right:36px;top:420px;background:rgba(0,0,0,.25);border-radius:26px;padding:26px;text-align:left"><div class="m" style="font-size:22px;opacity:.8;letter-spacing:.05em">BÉNÉFICIAIRE</div><div style="font-weight:800;font-size:38px">Archange The Store</div><div class="m" style="font-size:22px;opacity:.8;margin-top:14px;letter-spacing:.05em">PAIEMENT</div><div style="font-weight:800;font-size:38px">Carte Apple</div></div>
   <div class="st" style="position:absolute;left:36px;right:36px;bottom:90px;height:110px;border-radius:26px;background:#fff;color:#c00000;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:40px">PAYER</div>
   <div class="ok" style="position:absolute;inset:0;background:#0f9d58;display:flex;flex-direction:column;align-items:center;justify-content:center;opacity:0"><div style="width:200px;height:200px;border-radius:50%;background:#fff;color:#0f9d58;font-size:130px;font-weight:900;display:flex;align-items:center;justify-content:center">✓</div><div class="h" style="font-size:60px;margin-top:30px">PAIEMENT<br>RÉUSSI</div></div>`),el,'top:860px');
  s.tq=N('div','c h',`TRANQUILLEMENT`,el,'top:240px;font-size:80px');
  s.j=N('div','tag c',`ET LE TOUR EST JOUÉ ✨`,el,'top:1420px;background:#f4c24d;color:#111;font-size:40px');
  sfx(37.91,'pop',.8);sfx(38.38,'click',.8);sfx(38.47,'riser',.3);sfx(38.76,'success',1);sfx(38.80,'coin',.6);flash(38.76,.3);
},(t,s)=>{
  T(s.ph,{s:t<36.88?0:1,y:(1-oQ(P(t,36.88,.45)))*500,ry:Math.sin(t*1.5)*8,o:1});slide(s.tq,t,37.21,{dx:-300});
  const st=s.ph.querySelector('.st');st.style.transform=`scale(${t>38.38&&t<38.49?.93:1})`;st.textContent=t>38.49?'…':'PAYER';
  const ok=s.ph.querySelector('.ok');ok.style.opacity=clamp((t-38.76)/.15);ok.firstChild.style.transform=`scale(${t<38.76?0:oB(P(t,38.76,.35))})`;
  pop(s.j,t,38.85,{from:2});
},{tr:'left',col:'#e40000',ch:'05 · ARCHANGE THE STORE'});

// 12. CARTES PLAYSTATION, ROBLOX, XBOX
scene(39.36,45.66,(el,s)=>{
  s.t=N('div','c h',`ET AUSSI DES <span class="gold">CARTES</span>…`,el,'top:380px;font-size:84px');
  s.ps=N('div','c',`<img src="img/ps.jpg" style="width:420px;border-radius:22px;box-shadow:0 40px 90px rgba(0,0,0,.7)">`,el,'top:870px');
  s.pj=N('div','tag c',`🎮 POUR ACHETER DES JEUX`,el,'top:1240px;background:#0070d1;color:#fff');
  s.rb=N('div','c',`<div style="width:300px;height:420px;border-radius:22px;background:linear-gradient(160deg,#2b2b2b,#0c0c0c);box-shadow:0 40px 90px rgba(0,0,0,.7);display:flex;flex-direction:column;align-items:center;justify-content:center;border:3px solid #444"><div style="width:140px;height:140px;background:#fff;transform:rotate(15deg);display:flex;align-items:center;justify-content:center"><div style="width:44px;height:44px;background:#111"></div></div><div class="h" style="font-size:44px;margin-top:40px">ROBLOX</div><div class="m" style="font-size:20px;color:#aaa;margin-top:8px">CARTE CADEAU</div></div>`,el,'top:880px;left:290px');
  s.xb=N('div','c',`<img src="img/xbox.png" style="width:300px;border-radius:18px;box-shadow:0 40px 90px rgba(0,0,0,.7)">`,el,'top:880px;left:790px');
  s.mo=N('div','tag c',`+ BIEN D'AUTRES`,el,'top:1250px;background:#f4c24d;color:#111');
  sfx(39.36,'whoosh',.5);sfx(40.9,'riser',.5);sfx(41.34,'boom',1);flash(41.34,.35);shake(41.34,12);sfx(42.16,'popup',.7);sfx(43.47,'whoosh2',.5);sfx(44.53,'pop',.9);sfx(44.86,'pop',.9);sfx(45.08,'popup',.7);
},(t,s)=>{
  pop(s.t,t,39.4,{dy:-50,blur:12});
  const out=oC(P(t,43.9,.35));pop(s.ps,t,41.2,{from:.2,r:-20,blur:16});if(t>41.6)T(s.ps,{ry:Math.sin(t*1.8)*14,y:-out*40,s:1-out*.5,o:1-out,x:0});
  pop(s.pj,t,42.16,{from:2});if(t>43.9)s.pj.style.opacity=1-out;
  pop(s.rb,t,44.45,{from:0,dx:-300,r:-15});pop(s.xb,t,44.8,{from:0,dx:300,r:15});if(t>45.2){T(s.rb,{y:Math.sin(t*2.5)*10,r:-3,o:1});T(s.xb,{y:Math.cos(t*2.5)*10,r:3,o:1})}
  pop(s.mo,t,45.08,{from:2});
},{tr:'left',col:'#0070d1',ch:'06 · LES AUTRES CARTES'});
// 19. CONTACTS
scene(45.66,50.07,(el,s)=>{s.bg=['s19',141];
  s.e=N('div','c h',`ENVOIE-NOUS<br>UN <span class="green">MESSAGE</span>`,el,'top:360px;font-size:100px;line-height:1');
  s.wa=N('div','c card',`<div style="display:flex;align-items:center;gap:30px;padding:36px 46px;width:940px"><div style="width:150px;height:150px;border-radius:40px;background:#25D366;display:flex;align-items:center;justify-content:center">${ico('whatsapp',100)}</div><div style="text-align:left"><div class="m" style="font-size:28px;color:#25D366">WHATSAPP</div><div class="h num" style="font-size:72px;font-family:JB;letter-spacing:-.03em"></div></div></div>`,el,'top:760px');
  s.ig=N('div','c card',`<div style="display:flex;align-items:center;gap:30px;padding:36px 46px;width:940px"><div style="width:150px;height:150px;border-radius:40px;background:radial-gradient(circle at 30% 107%,#fdf497 0%,#fd5949 45%,#d6249f 60%,#285AEB 90%);display:flex;align-items:center;justify-content:center">${ico('instagram',96)}</div><div style="text-align:left"><div class="m" style="font-size:28px;color:#ff5c8a">INSTAGRAM</div><div class="h" style="font-size:60px;text-transform:none">@archangethestore_</div></div></div>`,el,'top:1060px');
  s.sc=N('div','tag c',`📲 LE NUMÉRO EST À L'ÉCRAN`,el,'top:1290px;background:rgba(37,211,102,.18);color:#7dffb0');
  sfx(47.17,'notif',.9);for(let i=0;i<14;i++)sfx(47.27+i*.06,'key',.3);sfx(47.77,'pop2',.5);sfx(49.39,'pop',.9);
},(t,s)=>{
  pop(s.e,t,45.69,{dy:-60,blur:12});pop(s.wa,t,46.96,{dx:-700,from:.9,blur:10});
  const num='+33 7 51 23 78 53';s.wa.querySelector('.num').textContent=num.slice(0,Math.floor(clamp((t-47.22)/.85)*num.length))||' ';
  pop(s.ig,t,49.31,{dx:700,from:.9,blur:10});pop(s.sc,t,47.77,{dy:30});
},{tr:'zoom',col:'#25D366',ch:'07 · CONTACT'});

// 14. ET TOI, QUE VAS-TU OFFRIR ? + FIN
scene(50.07,54.9,(el,s)=>{s.bg=['s1',127];
  s.F=snow(el,40);
  s.g=N('div','c em',`🎁`,el,'top:500px;font-size:220px');
  s.q=N('div','c h',`ET TOI, SAIS-TU DÉJÀ<br>CE QUE TU VAS <span class="rose">OFFRIR</span><br>À TES PROCHES ?`,el,'top:830px;font-size:78px;line-height:1.05');
  s.cm=N('div','c card',`<div style="display:flex;align-items:center;gap:22px;padding:26px 36px"><span class="em" style="font-size:72px">💬</span><div class="h" style="font-size:60px">DIS-LE EN <span class="gold">COMMENTAIRE</span></div></div>`,el,'top:1140px');
  s.end=N('div','c',`${LOGO(600)}<div class="m" style="font-size:30px;margin-top:30px;color:#25D366">WHATSAPP · +33 7 51 23 78 53</div><div class="m" style="font-size:30px;margin-top:10px;color:#ff5c8a;text-transform:none">IG · @archangethestore_</div><div class="h" style="font-size:54px;margin-top:40px;color:#ff3b3b">JOYEUX NOËL 🎄</div>`,el,'top:900px');
  sfx(50.07,'impact',.8);sfx(50.6,'pop',.7);sfx(51.54,'popup',.7);sfx(52.39,'notif',.9);sfx(53.6,'boom',.9);sfx(53.64,'shine',.6);flash(53.6,.4);
},(t,s)=>{
  snowU(s.F,t);const ph=t<53.55?0:1;[s.g,s.q,s.cm].forEach(e=>e.style.display=ph==0?'':'none');s.end.style.display=ph==1?'':'none';
  pop(s.g,t,50.1,{from:0,r:-20});if(t>50.5)T(s.g,{s:1+.05*Math.sin(t*6),r:Math.sin(t*4)*6,o:1});
  pop(s.q,t,50.2,{dy:60,blur:12});pop(s.cm,t,52.39,{dy:80});pop(s.end,t,53.6,{from:.5,blur:18});
},{tr:'zoom',col:'#ff3b3b',ch:'08 · À TOI'});
