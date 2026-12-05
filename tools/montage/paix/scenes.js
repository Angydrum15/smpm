const bubble=(txt,side,col)=>`<div style="max-width:780px;white-space:normal;text-align:left;background:${col};color:${side=='r'?'#fff':'#fff'};padding:24px 34px;border-radius:${side=='r'?'36px 36px 8px 36px':'36px 36px 36px 8px'};font-weight:800;font-size:52px;line-height:1.15;box-shadow:0 20px 50px rgba(0,0,0,.5)">${txt}</div>`;
const meter=(lbl,col)=>`<div class="card" style="width:820px;padding:30px 38px;text-align:left"><div style="display:flex;justify-content:space-between;align-items:baseline"><div class="m" style="font-size:28px;color:#bbb;letter-spacing:.08em">${lbl}</div><div class="h mv" style="font-size:70px;font-family:JB;color:${col}">0 %</div></div><div class="bar" style="height:30px;margin-top:16px;border-radius:15px"><i class="fill" style="width:0;background:linear-gradient(90deg,${col}88,${col});border-radius:15px"></i></div></div>`;
const xmark=(w)=>`<svg viewBox="-50 -50 100 100" width="${w}"><path class="x1" d="M-40 -40 L40 40" stroke="#ff3b3b" stroke-width="12" stroke-linecap="round" pathLength="100" stroke-dasharray="100"/><path class="x2" d="M40 -40 L-40 40" stroke="#ff3b3b" stroke-width="12" stroke-linecap="round" pathLength="100" stroke-dasharray="100"/></svg>`;
function drawX(e,t,t0){e.querySelector('.x1').style.strokeDashoffset=100*(1-P(t,t0,.16));e.querySelector('.x2').style.strokeDashoffset=100*(1-P(t,t0+.1,.16));e.style.opacity=t>t0?1:0}

const tile=(bg,html,lbl,col)=>`<div style="width:250px;height:250px;border-radius:60px;background:${bg};display:flex;align-items:center;justify-content:center;box-shadow:0 30px 70px rgba(0,0,0,.6),0 0 0 3px rgba(255,255,255,.15)">${html}</div><div class="h" style="font-size:38px;margin-top:18px;color:${col||'#fff'}">${lbl}</div>`;
const person=(e,n,c)=>`<div class="card" style="display:flex;align-items:center;gap:20px;padding:20px 30px;width:400px"><div style="width:84px;height:84px;border-radius:50%;background:${c};display:flex;align-items:center;justify-content:center;font-size:46px">${e}</div><div class="h" style="font-size:40px;text-align:left;flex:1">${n}</div><div class="bk" style="font-size:46px;transform:scale(0)">💔</div></div>`;

// 1. AU GABON, UNE TRADITION
scene(0,2.95,(el,s)=>{s.bg=['s2',132];
  s.k=N('div','c m',`<span style="color:#f4c24d">●</span> AU GABON`,el,'top:420px;font-size:40px;color:#bbb');
  s.map=N('div','c',gabonSVG(360),el,'top:700px');
  s.t=N('div','c h',`UNE <span class="gold">TRADITION</span>`,el,'top:1010px;font-size:110px');
  s.u=N('div','c m',`QUE TOUT LE MONDE CONNAISSAIT`,el,'top:1140px;font-size:38px;color:#ddd');
  sfx(0.02,'boom',1);sfx(.24,'pop',.6);sfx(1.29,'stamp',.9);shake(1.29,12);sfx(2.2,'whoosh2',.4);
},(t,s)=>{
  slide(s.k,t,0,{dy:-40});
  s.map.querySelector('.gline').style.strokeDashoffset=1000*(1-oC(P(t,.05,1)));s.map.querySelector('.gfill').style.opacity=oC(P(t,.4,.5));
  const pr=s.map.querySelector('.ring');const pk=(t*1.5)%1;pr.setAttribute('r',16+40*pk);pr.style.opacity=1-pk;T(s.map,{ry:Math.sin(t*1.4)*14,rx:10,o:1,s:lerp(.7,1,oB(P(t,.05,.5)))});
  pop(s.t,t,1.29,{from:2.2,blur:18});slide(s.u,t,2.0,{dy:30});
},{tr:'zoom',col:'#f4c24d',ch:'01 · LA TRADITION',wh:false});

// 2. TOUTE L'ANNÉE, FÂCHÉ AVEC QUELQU'UN
scene(2.95,8.2,(el,s)=>{
  s.cal=N('div','c',`<div style="width:240px;border-radius:26px;overflow:hidden;background:#fff;color:#111;box-shadow:0 30px 70px rgba(0,0,0,.6)"><div class="mo" style="background:#ff3b3b;color:#fff;font-family:JB;font-weight:700;font-size:30px;padding:10px">JANVIER</div><div class="h" style="font-size:110px;padding:6px 0 14px;font-family:JB">😤</div></div>`,el,'top:430px');
  s.t=N('div','c h',`TOUTE L'ANNÉE, <span class="red">FÂCHÉ</span>`,el,'top:660px;font-size:80px');
  const P_=[['🧑🏾','UN AMI','#5aa9ff'],['👦🏾','UN COUSIN','#2bd97c'],['👩🏾','UNE TANTINE','#ff5c8a'],['💼','UN ANCIEN COLLÈGUE','#f4c24d']];
  s.pp=P_.map((v,i)=>N('div','c',person(v[0],v[1],v[2]),el,`top:${880+Math.floor(i/2)*170}px;left:${i%2?770:310}px`));
  s.pp[3].firstChild.style.width='440px';
  sfx(3.0,'whoosh',.5);for(let i=0;i<11;i++)sfx(3.28+i*.08,'flip',.25);sfx(4.13,'impact',.7);shake(4.13,10);[5.26,5.71,6.43,7.09].forEach(x=>{sfx(x,'pop',.7);sfx(x+.25,'slash',.35)});
},(t,s)=>{
  pop(s.cal,t,3.0,{from:0,dy:-80});const mi=Math.min(11,Math.floor(clamp((t-3.28)/.9)*11));s.cal.querySelector('.mo').textContent=['JANVIER','FÉVRIER','MARS','AVRIL','MAI','JUIN','JUILLET','AOÛT','SEPTEMBRE','OCTOBRE','NOVEMBRE','DÉCEMBRE'][mi];
  pop(s.t,t,4.0,{from:1.8,blur:14});
  [5.26,5.71,6.43,7.09].forEach((x,i)=>{pop(s.pp[i],t,x,{dx:i%2?400:-400,from:.8,blur:10});s.pp[i].querySelector('.bk').style.transform=`scale(${t<x+.25?0:oB(P(t,x+.25,.3))})`});
},{tr:'left',col:'#ff3b3b',ch:'01 · LA TRADITION'});

// 3. VOUS NE VOUS PARLIEZ PLUS / TROTTOIR
scene(8.2,11.5,(el,s)=>{s.bg=['s20',70];
  s.t=N('div','c h',`VOUS NE VOUS<br><span class="red">PARLIEZ PLUS</span>`,el,'top:430px;font-size:96px;line-height:1');
  s.ch_=N('div','c card',`<div style="padding:24px 34px;width:700px;text-align:left"><div style="display:flex;align-items:center;gap:14px"><div style="width:56px;height:56px;border-radius:50%;background:#555"></div><div style="font-weight:800;font-size:32px">Contact</div><div class="m" style="margin-left:auto;font-size:22px;color:#ff3b3b">BLOQUÉ 🚫</div></div><div class="m" style="font-size:24px;color:#888;margin-top:14px;text-transform:none">Dernier message : il y a 11 mois</div></div>`,el,'top:700px');
  s.tr_=N('div','c h',`VOUS CHANGIEZ<br>DE <span class="gold">TROTTOIR</span>`,el,'top:930px;font-size:84px;line-height:1');
  s.road=N('div','c',`<svg viewBox="-300 -110 600 220" width="760"><rect x="-300" y="-30" width="600" height="60" fill="#222"/><path d="M-300 0 H300" stroke="#f4c24d" stroke-width="5" stroke-dasharray="26 22"/><rect x="-300" y="-110" width="600" height="80" fill="#3a3a40"/><rect x="-300" y="30" width="600" height="80" fill="#3a3a40"/><g class="p1"><circle r="22" fill="#5aa9ff"/></g><g class="p2"><circle r="22" fill="#ff5c8a"/></g></svg>`,el,'top:1180px');
  sfx(8.2,'whoosh',.5);sfx(8.76,'error',.5);sfx(9.37,'whoosh2',.5);sfx(10.13,'swish',.6);sfx(10.6,'swish',.6);
},(t,s)=>{
  pop(s.t,t,8.25,{dy:-50,blur:12});pop(s.ch_,t,8.76,{dy:60});pop(s.tr_,t,9.4,{dy:60,blur:10});pop(s.road,t,9.6,{dy:80});
  const k=clamp((t-9.9)/1.4);const p1=s.road.querySelector('.p1'),p2=s.road.querySelector('.p2');
  const y1=lerp(0,-70,oC(clamp((k-.25)*3))),y2=lerp(0,70,oC(clamp((k-.25)*3)));
  p1.setAttribute('transform',`translate(${lerp(-260,240,k)} ${y1})`);p2.setAttribute('transform',`translate(${lerp(260,-240,k)} ${y2})`);
},{tr:'up',col:'#ff3b3b',ch:'01 · LA TRADITION'});

// 4. LA FIN D'ANNÉE ARRIVE, COMME PAR MAGIE
scene(11.5,15.55,(el,s)=>{s.bg=['s1',127];
  s.t=N('div','c h',`ET PUIS… LA <span class="gold">FIN D'ANNÉE</span><br>ARRIVE`,el,'top:420px;font-size:80px;line-height:1.05');
  s.cal=N('div','c',`<div style="width:280px;border-radius:30px;overflow:hidden;background:#fff;color:#111;box-shadow:0 30px 70px rgba(0,0,0,.6)"><div style="background:#ff3b3b;color:#fff;font-family:JB;font-weight:700;font-size:32px;padding:12px">DÉCEMBRE</div><div class="h" style="font-size:150px;padding:6px 0 16px;font-family:JB">31</div></div>`,el,'top:740px');
  s.mg=N('div','c h',`COMME PAR <span class="rose glow">MAGIE</span> ✨`,el,'top:1010px;font-size:84px');
  s.st=[...Array(4)].map((_,i)=>N('div','c',`<div style="display:flex;align-items:center;gap:16px;background:rgba(40,40,46,.92);border-radius:24px;padding:16px 24px;width:700px;text-align:left;box-shadow:0 14px 30px rgba(0,0,0,.5)"><div style="width:56px;height:56px;border-radius:14px;background:#25D366;display:flex;align-items:center;justify-content:center">${ico('whatsapp',36)}</div><div><div style="font-weight:800;font-size:28px">${['Le cousin','La tantine','Ton ex-ami','Un ancien collègue'][i]}</div><div style="font-size:24px;color:#bbb">Bonne fin d'année 🎉</div></div></div>`,el,`top:${1160+i*30}px`));
  sfx(11.53,'impact',.6);sfx(12.85,'pop',.7);sfx(13.74,'shine',.7);sfx(14.17,'whoosh2',.4);[14.66,14.85,15.04,15.2].forEach(x=>sfx(x,'notif',.6));
},(t,s)=>{
  pop(s.t,t,11.55,{dy:-50,blur:12});pop(s.cal,t,12.8,{from:0,r:-15});if(t>13.3)T(s.cal,{y:Math.sin(t*3)*6,o:1});
  pop(s.mg,t,13.74,{from:1.8,blur:14});
  [14.66,14.85,15.04,15.2].forEach((x,i)=>{pop(s.st[i],t,x,{dy:-200,from:.9});if(t>x)T(s.st[i],{y:(i-3)*-26*oC(P(t,x,.3)),s:1-(3-i)*.04*(t>15.2?1:0),o:1})});
},{tr:'zoom',col:'#ff5c8a',ch:'02 · LA TRÊVE'});

// 5. LES MESSAGES
scene(15.55,20.35,(el,s)=>{
  s.ph=N('div','c',phone(640,1020,`<div style="position:absolute;inset:0;background:#0b141a"></div><div style="position:absolute;left:0;right:0;top:0;height:150px;background:#1f2c34;display:flex;align-items:flex-end;padding:0 30px 22px;gap:18px"><div style="width:64px;height:64px;border-radius:50%;background:#f4c24d;display:flex;align-items:center;justify-content:center;font-size:36px">😅</div><div style="text-align:left"><div style="font-weight:800;font-size:34px">Ex-ami</div><div style="font-size:22px;color:#8fa">en ligne</div></div></div>
   <div class="b1" style="position:absolute;left:24px;top:200px;max-width:500px;background:#1f2c34;padding:18px 24px;border-radius:24px 24px 24px 6px;font-size:36px;font-weight:600;text-align:left;white-space:normal">Bonne fin d'année à toi 🎉</div>
   <div class="b2" style="position:absolute;left:24px;top:330px;max-width:520px;background:#1f2c34;padding:18px 24px;border-radius:24px 24px 24px 6px;font-size:36px;font-weight:600;text-align:left;white-space:normal">On oublie tout ce qui s'est passé 🙏</div>
   <div class="b3" style="position:absolute;left:24px;top:510px;max-width:540px;background:#1f2c34;padding:18px 24px;border-radius:24px 24px 24px 6px;font-size:36px;font-weight:600;text-align:left;white-space:normal">Il ne faut pas entrer dans la nouvelle année avec de la rancune 🕊️</div>`),el,'top:860px');
  sfx(15.55,'swish',.5);sfx(15.61,'notif',.9);sfx(16.67,'notif',.9);sfx(18.03,'notif',.9);sfx(19.88,'impact',.5);
},(t,s)=>{
  pop(s.ph,t,15.55,{dy:700,from:.9});if(t>16)T(s.ph,{ry:Math.sin(t*1.3)*6,o:1});
  const b=(c,t0)=>{const e=s.ph.querySelector(c);e.style.transform=`scale(${t<t0?0:oB(P(t,t0,.3))})`;e.style.transformOrigin='0 100%'};b('.b1',15.61);b('.b2',16.67);b('.b3',18.03);
},{tr:'up',col:'#25D366',ch:'02 · LA TRÊVE'});

// 6. LE 31 DÉCEMBRE, TOUT LE MONDE DANS LES BRAS
scene(20.35,25.0,(el,s)=>{s.bg=['s3',150];
  s.cd=N('div','c h',`23:59:57`,el,'top:470px;font-size:130px;font-family:JB;color:#f4c24d');
  s.d=N('div','c m',`31 DÉCEMBRE`,el,'top:360px;font-size:40px;color:#ddd');
  s.hug=N('div','c em',`🤗`,el,'top:800px;font-size:260px');
  s.t=N('div','c h',`TOUT LE MONDE SE SERRE<br>DANS LES <span class="rose">BRAS</span>`,el,'top:1050px;font-size:72px;line-height:1.05');
  s.r=N('div','c h',`COMME SI RIEN NE S'ÉTAIT<br>JAMAIS PASSÉ…`,el,'top:1240px;font-size:60px;line-height:1.05;color:#aaa');
  s.cf=[...Array(30)].map((_,i)=>N('div','',``,el,`left:${(i*37)%1080}px;top:300px;width:16px;height:26px;border-radius:3px;background:${['#f4c24d','#ff5c8a','#5aa9ff','#2bd97c'][i%4]}`));
  sfx(20.4,'whoosh',.5);[20.63,21.0,21.4].forEach(x=>sfx(x,'tick',.6));sfx(21.69,'boom',1);sfx(21.72,'confetti',.8);flash(21.69,.4);shake(21.69,14);sfx(22.3,'pop',.7);sfx(23.19,'swish',.5);sfx(24.58,'paper',.5);
},(t,s)=>{
  slide(s.d,t,20.4,{dy:-30});pop(s.cd,t,20.5,{from:.6});s.cd.textContent=t<21.69?'23:59:5'+Math.min(9,7+Math.floor((t-20.63)/.36)).toString().replace('NaN','7'):'00:00:00';if(t>21.69)T(s.cd,{s:1+.1*Math.exp(-(t-21.69)*6),o:1});
  pop(s.hug,t,22.2,{from:0,r:-20});if(t>22.6)T(s.hug,{s:1+.06*Math.sin(t*6),o:1});pop(s.t,t,22.3,{dy:50,blur:10});pop(s.r,t,23.2,{dy:40});
  s.cf.forEach((c,i)=>{const d=t-21.69;if(d<0){c.style.opacity=0;return}c.style.opacity=clamp(2.5-d);c.style.transform=`translate(${Math.sin(i*7+d*3)*60}px,${d*(500+(i%5)*120)-100}px) rotate(${d*(200+i*20)}deg)`});
},{tr:'zoom',col:'#f4c24d',ch:'02 · LA TRÊVE'});

// 7. MAIS AUJOURD'HUI… HYPOCRISIE
scene(25.0,29.1,(el,s)=>{
  s.t=N('div','c h',`MAIS AUJOURD'HUI…`,el,'top:430px;font-size:84px');
  s.n=N('div','c',`<div style="display:flex;align-items:center;gap:24px"><span class="em" style="font-size:110px">✋</span><div class="h" style="font-size:62px;text-align:left">BEAUCOUP NE SONT<br>PLUS <span class="red">D'ACCORD</span></div></div>`,el,'top:660px');
  s.m=N('div','c em',`🎭`,el,'top:950px;font-size:220px');
  s.h=N('div','c h glow',`HYPOCRISIE`,el,'top:1190px;font-size:130px;color:#ff3b3b');
  sfx(25.04,'impact',.7);sfx(26.34,'stamp',.7);sfx(27.56,'whoosh2',.5);sfx(28.42,'boom',1);sfx(28.45,'glitch',.6);flash(28.42,.35);shake(28.42,18);
},(t,s)=>{
  pop(s.t,t,25.05,{from:1.6,blur:14});pop(s.n,t,26.3,{dx:-400,from:.9,blur:10});pop(s.m,t,27.7,{from:0,r:20});pop(s.h,t,28.42,{from:2.6,blur:22,r:-6,rr:-2});
  if(t>28.42&&t<28.9)T(s.h,{x:Math.sin(t*90)*10,r:-2,o:1});
},{tr:'spin',col:'#ff3b3b',ch:"03 · L'HYPOCRISIE"});

// 8. LES GRIEFS — TOUT EFFACER ?
scene(29.1,37.5,(el,s)=>{
  s.hd=N('div','c m',`📁 CE QU'ILS REPROCHENT`,el,'top:380px;font-size:40px;color:#ff3b3b');
  const L=[['🙈','M\'IGNORER PENDANT <span class="cnt">0</span> MOIS'],['🗣️','PARLER DERRIÈRE MON DOS'],['🤷🏾','NE PAS ME SOUTENIR']];
  s.L=L.map((v,i)=>N('div','c card',`<div style="display:flex;align-items:center;gap:24px;padding:24px 34px;width:880px"><span class="em" style="font-size:66px">${v[0]}</span><div class="h" style="flex:1;text-align:left;font-size:46px">${v[1]}</div><div style="width:64px;height:64px;border-radius:50%;background:#ff3b3b;font-weight:900;font-size:40px;display:flex;align-items:center;justify-content:center" class="xx">✕</div></div>`,el,`top:${560+i*180}px`));
  s.er=N('div','c',`<div style="width:900px;height:560px;background:linear-gradient(90deg,#0b0b0d,#0b0b0d 92%,transparent);"></div>`,el,'top:740px');
  s.q=N('div','c h',`PARCE QUE C'EST <span class="gold">DÉCEMBRE</span>…`,el,'top:1100px;font-size:70px');
  s.e=N('div','c h',`IL FAUDRAIT TOUT <span class="red">EFFACER</span> ?`,el,'top:1240px;font-size:70px');
  s.gm=N('div','c em',`🧽`,el,'top:740px;font-size:160px');
  sfx(29.1,'whoosh',.5);sfx(29.54,'pop',.7);for(let i=0;i<11;i++)sfx(29.9+i*.07,'tick',.3);sfx(30.7,'stamp',.6);sfx(31.53,'pop',.7);sfx(32.2,'stamp',.6);sfx(33.53,'pop',.7);sfx(34.3,'stamp',.6);sfx(35.86,'whoosh2',.5);sfx(36.6,'paper',.7);sfx(36.92,'swish',.8);sfx(37.09,'impact',.6);
},(t,s)=>{
  slide(s.hd,t,29.15,{dx:-300});
  [29.54,31.53,33.53].forEach((x,i)=>{pop(s.L[i],t,x,{dx:i%2?500:-500,from:.9,blur:10});s.L[i].querySelector('.xx').style.transform=`scale(${t<x+.9?0:oB(P(t,x+.9,.3))})`});
  s.L[0].querySelector('.cnt').textContent=Math.round(clamp((t-29.9)/.8)*11);
  const ek=clamp((t-36.6)/.5);s.er.style.display='none';
  if(t>36.6)s.L.forEach((c,i)=>{const fk=clamp((ek-.15-i*.1)*3);T(c,{o:1-fk,b:fk*14,s:1-fk*.15,x:fk*120})});
  T(s.gm,{x:lerp(-480,480,ek),y:Math.sin(ek*20)*60,o:t>36.55&&t<37.2?1:0,r:Math.sin(ek*20)*15});
  pop(s.q,t,35.86,{dy:50,blur:10});pop(s.e,t,36.5,{from:1.6,blur:12});
},{tr:'left',col:'#ff3b3b',ch:"03 · L'HYPOCRISIE"});

// 9. ILS NE RÉPONDENT PLUS / D'AUTRES PARDONNENT — CHACUN SON CAMP
scene(37.5,44.0,(el,s)=>{
  s.l=N('div','c card',`<div style="padding:30px;width:430px"><div class="em" style="font-size:100px">🚫</div><div class="h" style="font-size:44px;margin-top:10px">NE PLUS<br><span class="red">RÉPONDRE</span></div><div style="margin-top:20px;background:#1f2c34;border-radius:20px;padding:14px 18px;font-size:26px;text-align:left">Bonne fin d'année 🎉<div class="m" style="font-size:18px;color:#53bdeb;text-align:right;margin-top:6px">VU ✓✓</div></div></div>`,el,'top:820px;left:300px');
  s.r=N('div','c card',`<div style="padding:30px;width:430px"><div class="em" style="font-size:100px">🕊️</div><div class="h" style="font-size:44px;margin-top:10px">MIEUX VAUT<br><span class="gold">PARDONNER</span></div><div class="tag" style="margin-top:22px;background:#f4c24d;color:#111;font-size:28px;display:inline-block">MÊME 1 FOIS PAR AN</div></div>`,el,'top:820px;left:780px');
  s.hd=N('div','c h',`CETTE ANNÉE…`,el,'top:420px;font-size:84px');
  s.vs=N('div','c h',`VS`,el,'top:820px;font-size:90px;color:#fff;background:#ff3b3b;width:150px;height:150px;border-radius:50%;line-height:150px');
  s.c=N('div','c h',`CHACUN SON <span class="red">CAMP</span>`,el,'top:1250px;font-size:96px');
  sfx(37.57,'impact',.6);sfx(38.73,'pop',.8);sfx(39.4,'error',.5);sfx(39.84,'pop',.8);sfx(41.61,'shine',.6);sfx(42.84,'stamp',.6);sfx(43.42,'boom',1);flash(43.42,.35);shake(43.42,16);
},(t,s)=>{
  pop(s.hd,t,37.6,{dy:-40,blur:10});pop(s.l,t,38.6,{dx:-500,from:.9,blur:10});pop(s.r,t,39.8,{dx:500,from:.9,blur:10});
  pop(s.vs,t,43.3,{from:3,r:-30});pop(s.c,t,43.42,{from:2,blur:16});
  if(t>43.42){const k=oC(P(t,43.42,.3));T(s.l,{x:-k*30,r:-k*4,o:1});T(s.r,{x:k*30,r:k*4,o:1})}
},{tr:'zoom',col:'#5aa9ff',ch:'04 · CHACUN SON CAMP'});

// 10. FAIRE LA PAIX / FAIRE PLAISIR
scene(44.0,52.35,(el,s)=>{s.bg=['s6',153];
  s.t=N('div','c h',`MAIS SI TOI AUSSI,<br>CETTE ANNÉE…`,el,'top:400px;font-size:76px;line-height:1.05');
  s.dv=N('div','c em',`🕊️`,el,'top:690px;left:380px;font-size:200px');
  s.hs=N('div','c em',`🤝🏾`,el,'top:690px;left:700px;font-size:200px');
  s.p=N('div','c h',`TU VEUX FAIRE <span class="gold glow">LA PAIX</span>`,el,'top:930px;font-size:80px');
  s.pl=N('div','c h',`OU FAIRE <span class="rose">PLAISIR</span> ❤️`,el,'top:1080px;font-size:80px');
  s.v=N('div','c m',`À CEUX QUI ONT VRAIMENT ÉTÉ LÀ POUR TOI`,el,'top:1210px;font-size:36px;color:#ff9db8');
  s.g=N('div','c h',`IL EXISTE UN <span class="gold">GESTE SIMPLE</span>`,el,'top:1330px;font-size:66px');
  sfx(44.04,'whoosh',.5);sfx(46.6,'riser',.4);sfx(46.93,'boom',.8);sfx(46.96,'shine',.7);flash(46.93,.3);sfx(48.93,'pop',.8);sfx(50.22,'whoosh2',.4);sfx(52.49,'impact',.7);
},(t,s)=>{
  pop(s.t,t,44.05,{dy:-50,blur:12});pop(s.dv,t,46.7,{from:0,dx:-300,r:-20});pop(s.hs,t,46.93,{from:0,dx:300,r:20});
  if(t>47.3){T(s.dv,{y:Math.sin(t*3)*14,o:1});T(s.hs,{y:Math.cos(t*3)*10,o:1})}
  pop(s.p,t,46.93,{from:1.8,blur:14});pop(s.pl,t,48.9,{dy:50,blur:10});slide(s.v,t,50.2,{dy:30});
  const up=oC(P(t,51.7,.4));[s.t,s.dv,s.hs].forEach(e=>e.style.opacity=(+e.style.opacity||0)*(1-up*.7));pop(s.g,t,51.85,{from:1.8,blur:12});
},{tr:'up',col:'#f4c24d',ch:'05 · LA PAIX'});

// 11. LA CARTE APPLE
scene(52.35,54.45,(el,s)=>{s.bg=['s12',87];
  s.t=N('div','c h',`LA CARTE <span class="gold">APPLE</span>`,el,'top:420px;font-size:110px');
  s.rays=N('div','c',`<svg viewBox="-300 -300 600 600" width="1000">${[...Array(16)].map((_,i)=>`<path d="M0 0 L${Math.cos(i*Math.PI/8-.08)*300} ${Math.sin(i*Math.PI/8-.08)*300} L${Math.cos(i*Math.PI/8+.08)*300} ${Math.sin(i*Math.PI/8+.08)*300}Z" fill="#fff" opacity=".12"/>`).join('')}</svg>`,el,'top:900px');
  s.card=N('div','c',appleCard(420),el,'top:900px');
  sfx(52.79,'riser',.5);sfx(53.44,'boom',1.1);sfx(53.48,'shine',.8);flash(53.44,.5);shake(53.44,16);
},(t,s)=>{
  pop(s.t,t,53.3,{from:2,blur:16});T(s.rays,{r:t*25,s:t<53.44?0:oB(P(t,53.44,.4)),o:t>53.44?1:0});
  pop(s.card,t,53.3,{from:.2,r:-25,blur:16});if(t>53.7){T(s.card,{ry:Math.sin(t*1.8)*16,rx:6,o:1,s:1});s.card.firstChild.style.setProperty('--sh',(lerp(-120,140,P(t,53.6,.8)))+'%')}
},{tr:'zoom',col:'#f4c24d',ch:'06 · LA CARTE APPLE'});

// 12. À OFFRIR OU POUR TOI-MÊME
scene(54.45,58.25,(el,s)=>{
  s.card=N('div','c',appleCard(250),el,'top:500px');
  s.o=N('div','c card',`<div style="padding:30px;width:420px"><div class="em" style="font-size:110px">🎁</div><div class="h" style="font-size:52px;margin-top:10px">À <span class="rose">OFFRIR</span></div></div>`,el,'top:900px;left:310px');
  s.m=N('div','c card',`<div style="padding:30px;width:420px"><div class="em" style="font-size:110px">🙋🏾</div><div class="h" style="font-size:52px;margin-top:10px">POUR <span class="blue">TOI</span></div></div>`,el,'top:900px;left:770px');
  s.p=N('div','c h',`LA PERSONNE POURRA <span class="green">ACHETER</span>…`,el,'top:1200px;font-size:62px');
  sfx(54.45,'whoosh',.5);sfx(54.63,'pop',.8);sfx(55.17,'pop2',.8);sfx(56.86,'whoosh2',.4);sfx(57.78,'coin',.6);
},(t,s)=>{
  pop(s.card,t,54.5,{from:.4,r:-10});if(t>54.9)T(s.card,{ry:Math.sin(t*2)*14,y:Math.sin(t*3)*8,o:1});
  pop(s.o,t,54.63,{dx:-400,from:.9,blur:10});pop(s.m,t,55.17,{dx:400,from:.9,blur:10});pop(s.p,t,56.8,{dy:50,blur:10});
},{tr:'left',col:'#ff5c8a',ch:'06 · LA CARTE APPLE'});

// 13. iCLOUD SUR SON iPHONE
scene(58.25,60.7,(el,s)=>{
  s.ph=N('div','c',phone(420,820,`<div style="position:absolute;inset:0;background:linear-gradient(180deg,#f2f5fa,#dde6f2)"></div><div style="position:absolute;top:150px;left:0;right:0;text-align:center">${ico('icloud',150,'#3693f3')}<div class="h" style="color:#111;font-size:50px">iCloud+</div></div><div style="position:absolute;left:30px;right:30px;top:470px;text-align:left;color:#111"><div class="m" style="font-size:20px;color:#555">STOCKAGE</div><div class="h gv" style="font-family:JB;font-size:56px">5 Go</div><div style="height:26px;border-radius:13px;background:#cfd8e3;margin-top:10px;overflow:hidden"><i class="fill" style="display:block;height:100%;width:8%;background:linear-gradient(90deg,#3693f3,#2bd97c)"></i></div></div>`),el,'top:820px');
  s.t=N('div','c h',`PLUS DE <span class="blue">STOCKAGE</span>`,el,'top:330px;font-size:84px');
  sfx(58.25,'swish',.5);sfx(58.37,'pop',.7);[58.9,59.3,59.7,60.0].forEach(x=>sfx(x,'click',.6));sfx(60.1,'success',.6);
},(t,s)=>{
  pop(s.t,t,58.3,{dy:-40,blur:10});T(s.ph,{s:t<58.25?0:1,y:(1-oQ(P(t,58.25,.4)))*600,ry:Math.sin(t*1.5)*8,o:1});
  const st=[[58.9,8,'5 Go'],[59.3,30,'50 Go'],[59.7,62,'200 Go'],[60.0,100,'2 To']];let w=8,lab='5 Go';
  for(let i=0;i<st.length;i++){if(t>=st[i][0]){w=lerp(i?st[i-1][1]:8,st[i][1],oC(P(t,st[i][0],.25)));lab=st[i][2]}}
  s.ph.querySelector('.fill').style.width=w+'%';s.ph.querySelector('.gv').textContent=lab;
},{tr:'up',col:'#3693f3',ch:'06 · LA CARTE APPLE'});

// 14. APPLE MUSIC, SNAPCHAT+, CAPCUT PRO
scene(60.7,63.75,(el,s)=>{
  s.t=N('div','c h',`ET MÊME <span class="gold">SOUSCRIRE</span> À…`,el,'top:400px;font-size:84px');
  const app=(img,name,col,badge)=>`<div style="width:270px;height:270px;border-radius:64px;overflow:hidden;box-shadow:0 30px 70px rgba(0,0,0,.6),0 0 0 3px rgba(255,255,255,.15);position:relative;background:#fff"><img src="a/${img}" style="width:100%;height:100%;object-fit:cover">${badge?`<div style="position:absolute;right:12px;top:12px;background:#f4c24d;color:#111;font-family:JB;font-weight:700;font-size:28px;padding:4px 12px;border-radius:10px">${badge}</div>`:''}</div><div class="h" style="font-size:40px;margin-top:20px;color:${col}">${name}</div>`;
  s.AP=[N('div','c',app('applemusic.png','APPLE MUSIC','#ff4e6b'),el,'top:760px;left:330px'),N('div','c',app('snapplus.jpg','SNAPCHAT+','#fffc00'),el,'top:760px;left:750px'),N('div','c',app('capcut.jpg','CAPCUT PRO','#fff','PRO'),el,'top:1150px;left:330px')];
  s.more=N('div','c',`<div style="width:270px;height:270px;border-radius:64px;border:4px dashed rgba(255,255,255,.35);display:flex;align-items:center;justify-content:center;font-size:120px;font-weight:900;color:#f4c24d">+</div><div class="h" style="font-size:40px;margin-top:20px">ET BIEN D'AUTRES</div>`,el,'top:1150px;left:750px');
  sfx(60.75,'impact',.5);sfx(60.83,'pop',.9);sfx(61.74,'pop2',.9);sfx(62.32,'stamp',.7);sfx(62.97,'pop',.7);
},(t,s)=>{
  pop(s.t,t,60.72,{dy:-50,blur:12});
  [60.83,61.74,62.32].forEach((x,i)=>{pop(s.AP[i],t,x,{from:0,dy:i==2?300:-100,r:i==1?12:-12});if(t>x+.4)T(s.AP[i],{y:Math.sin(t*2.5+i*2)*10,o:1,r:Math.sin(t*1.5+i)*3})});
  pop(s.more,t,62.95,{from:0,r:15});
},{tr:'spin',col:'#ff4e6b',ch:'06 · LA CARTE APPLE'});

// 15. UN CADEAU > UN MESSAGE COPIÉ-COLLÉ
scene(63.75,67.1,(el,s)=>{
  s.g=N('div','c em',`🎁`,el,'top:500px;font-size:220px');
  s.t=N('div','c h',`UN <span class="gold">CADEAU</span> QUI DIT PLUS…`,el,'top:740px;font-size:76px');
  s.m=N('div','c',`<div style="background:#1f2c34;border-radius:24px 24px 24px 6px;padding:20px 28px;font-size:36px;font-weight:600;text-align:left;width:640px;color:#ccc">Bonne fin d'année à tous 🎉🎉<div class="m" style="font-size:20px;color:#888;margin-top:8px;text-transform:none">↪ Transféré plusieurs fois</div></div>`,el,'top:960px');
  s.k=N('div','c m',`CTRL+C · CTRL+V`,el,'top:1110px;font-size:34px;color:#888');
  s.x=N('div','c',xmark(300),el,'top:1000px');
  s.cp=N('div','c h',`QU'UN SIMPLE MESSAGE <span class="red">COPIÉ-COLLÉ</span>`,el,'top:1260px;font-size:56px');
  sfx(63.77,'whoosh',.5);sfx(63.94,'pop',.9);sfx(65.01,'whoosh2',.4);sfx(65.96,'notif',.6);sfx(66.37,'slash',.9);sfx(66.42,'error',.5);shake(66.37,12);
},(t,s)=>{
  pop(s.g,t,63.85,{from:0,r:-20});if(t>64.3)T(s.g,{s:1+.05*Math.sin(t*6),r:Math.sin(t*4)*5,o:1});
  pop(s.t,t,64.5,{dy:40,blur:10});pop(s.m,t,65.6,{dx:-400,from:.9});slide(s.k,t,65.9,{dy:20});drawX(s.x,t,66.37);pop(s.cp,t,65.9,{dy:40});
  if(t>66.37){const k=oC(P(t,66.37,.4));s.m.style.filter=`grayscale(1) blur(${k*3}px)`;s.m.style.opacity=1-k*.5}
},{tr:'zoom',col:'#f4c24d',ch:'06 · LA CARTE APPLE'});

// 16. ARCHANGE THE STORE
scene(67.1,72.9,(el,s)=>{s.bg=['s17',193];
  s.map=N('div','c',gabonSVG(380,'#2bd97c'),el,'top:500px');
  s.t=N('div','c m',`POUR L'AVOIR AU GABON`,el,'top:250px;font-size:40px;color:#2bd97c');
  s.simp=N('div','tag c',`C'EST SIMPLE`,el,'top:745px;background:#2bd97c;color:#04150b');
  s.logo=N('div','c',LOGO(780),el,'top:1040px');
  s.ref=N('div','c m',`LE STORE EN LIGNE DE RÉFÉRENCE AU GABON`,el,'top:1290px;font-size:32px;color:#f4c24d');
  s.ln=N('div','c',`<div style="width:760px;height:3px;background:linear-gradient(90deg,transparent,#f4c24d,transparent)"></div>`,el,'top:1240px');
  sfx(67.14,'pop',.6);sfx(68.34,'pop',.6);sfx(69.44,'riser',.6);sfx(69.98,'boom',1);sfx(70.02,'shine',.8);flash(69.98,.45);shake(69.98,10);sfx(71.06,'whoosh2',.4);sfx(72.36,'click',.5);
},(t,s)=>{
  slide(s.t,t,67.15,{dy:-40});
  s.map.querySelector('.gline').style.strokeDashoffset=1000*(1-oC(P(t,67.15,1.0)));s.map.querySelector('.gfill').style.opacity=oC(P(t,67.6,.5));
  const pr=s.map.querySelector('.ring');const pk=(t*1.5)%1;pr.setAttribute('r',16+40*pk);pr.style.opacity=1-pk;T(s.map,{ry:Math.sin(t*1.3)*14,rx:10,s:1,o:1});
  pop(s.simp,t,68.34,{from:2});
  const lk=P(t,69.98,.5);T(s.logo,{s:t<69.98?0:lerp(1.6,1,oQ(lk)),o:clamp(lk*3),b:(1-oQ(lk))*24});
  s.ln.firstChild.style.width=760*oC(P(t,71.0,.5))+'px';T(s.ln,{o:1});slide(s.ref,t,71.06,{dy:30});
},{tr:'up',col:'#f4c24d',ch:'07 · ARCHANGE THE STORE'});

// 17. AIRTEL MONEY
scene(72.9,75.5,(el,s)=>{
  s.ph=N('div','c',phone(560,980,`<div style="position:absolute;inset:0;background:linear-gradient(180deg,#e40000,#8a0000)"></div>
   <div style="position:absolute;top:100px;left:0;right:0;text-align:center">${ico('airtel',120)}<div class="h" style="font-size:56px;margin-top:10px">AIRTEL MONEY</div></div>
   <div style="position:absolute;left:36px;right:36px;top:420px;background:rgba(0,0,0,.25);border-radius:26px;padding:26px;text-align:left"><div class="m" style="font-size:22px;opacity:.8;letter-spacing:.05em">BÉNÉFICIAIRE</div><div style="font-weight:800;font-size:38px">Archange The Store</div><div class="m" style="font-size:22px;opacity:.8;margin-top:14px;letter-spacing:.05em">PAIEMENT</div><div style="font-weight:800;font-size:38px">Carte Apple</div></div>
   <div class="st" style="position:absolute;left:36px;right:36px;bottom:90px;height:110px;border-radius:26px;background:#fff;color:#c00000;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:40px">PAYER</div>
   <div class="ok" style="position:absolute;inset:0;background:#0f9d58;display:flex;flex-direction:column;align-items:center;justify-content:center;opacity:0"><div style="width:200px;height:200px;border-radius:50%;background:#fff;color:#0f9d58;font-size:130px;font-weight:900;display:flex;align-items:center;justify-content:center">✓</div><div class="h" style="font-size:60px;margin-top:30px">PAIEMENT<br>RÉUSSI</div></div>`),el,'top:860px');
  s.tq=N('div','c h',`TRANQUILLEMENT`,el,'top:240px;font-size:80px');
  s.j=N('div','tag c',`ET LE TOUR EST JOUÉ ✨`,el,'top:1420px;background:#f4c24d;color:#111;font-size:40px');
  sfx(74.0,'pop',.8);sfx(74.5,'click',.8);sfx(74.6,'riser',.3);sfx(74.91,'success',1);sfx(74.95,'coin',.6);flash(74.91,.3);
},(t,s)=>{
  T(s.ph,{s:t<72.9?0:1,y:(1-oQ(P(t,72.9,.45)))*500,ry:Math.sin(t*1.5)*8,o:1});slide(s.tq,t,73.25,{dx:-300});
  const st=s.ph.querySelector('.st');st.style.transform=`scale(${t>74.5&&t<74.62?.93:1})`;st.textContent=t>74.62?'…':'PAYER';
  const ok=s.ph.querySelector('.ok');ok.style.opacity=clamp((t-74.91)/.15);ok.firstChild.style.transform=`scale(${t<74.91?0:oB(P(t,74.91,.35))})`;
  pop(s.j,t,75.0,{from:2});
},{tr:'left',col:'#e40000',ch:'07 · ARCHANGE THE STORE'});

// 18. AUTRES CARTES : PLAYSTATION, ROBLOX, XBOX
scene(75.5,80.2,(el,s)=>{
  s.t=N('div','c h',`ET AUSSI DES <span class="gold">CARTES</span>…`,el,'top:400px;font-size:84px');
  const pad=`<svg viewBox="-60 -40 120 80" width="150"><path d="M-40 -25 H40 Q58 -25 58 0 L54 22 Q50 36 38 30 L22 14 H-22 L-38 30 Q-50 36 -54 22 L-58 0 Q-58 -25 -40 -25Z" fill="#fff"/><circle cx="28" cy="-6" r="6" fill="#003791"/><circle cx="40" cy="4" r="6" fill="#003791"/><rect x="-38" y="-8" width="24" height="7" rx="2" fill="#003791"/><rect x="-29.5" y="-16" width="7" height="24" rx="2" fill="#003791"/></svg>`;
  s.C=[N('div','c',tile('linear-gradient(135deg,#0070d1,#003791)',pad,'PLAYSTATION','#5aa9ff'),el,'top:760px;left:330px'),
       N('div','c',tile('#111',`<div style="width:140px;height:140px;background:#fff;transform:rotate(15deg);display:flex;align-items:center;justify-content:center"><div style="width:44px;height:44px;background:#111"></div></div>`,'ROBLOX','#fff'),el,'top:760px;left:750px'),
       N('div','c',tile('#107C10',`<svg viewBox="-50 -50 100 100" width="150"><circle r="44" fill="none" stroke="#fff" stroke-width="8"/><path d="M-28 -30 Q0 -10 28 30 M28 -30 Q0 -10 -28 30" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round"/></svg>`,'XBOX','#7ee07e'),el,'top:1150px;left:330px')];
  s.more=N('div','c',`<div style="width:250px;height:250px;border-radius:60px;border:4px dashed rgba(255,255,255,.35);display:flex;align-items:center;justify-content:center;font-size:120px;font-weight:900;color:#f4c24d">+</div><div class="h" style="font-size:38px;margin-top:18px">ET BIEN D'AUTRES</div>`,el,'top:1150px;left:750px');
  sfx(75.54,'whoosh',.5);sfx(77.5,'whoosh2',.4);sfx(77.85,'pop',.9);sfx(78.68,'pop2',.9);sfx(79.42,'stamp',.7);sfx(79.7,'pop',.7);
},(t,s)=>{
  pop(s.t,t,75.6,{dy:-50,blur:12});
  [77.85,78.68,79.42].forEach((x,i)=>{pop(s.C[i],t,x,{from:0,dy:i==2?300:-100,r:i==1?12:-12});if(t>x+.4)T(s.C[i],{y:Math.sin(t*2.5+i*2)*10,o:1,r:Math.sin(t*1.5+i)*3})});
  pop(s.more,t,79.64,{from:0,r:15});
},{tr:'spin',col:'#5aa9ff',ch:'07 · ARCHANGE THE STORE'});

// 19. CONTACTS
scene(80.2,84.3,(el,s)=>{s.bg=['s19',141];
  s.e=N('div','c h',`ENVOIE-NOUS<br>UN <span class="green">MESSAGE</span>`,el,'top:360px;font-size:100px;line-height:1');
  s.wa=N('div','c card',`<div style="display:flex;align-items:center;gap:30px;padding:36px 46px;width:940px"><div style="width:150px;height:150px;border-radius:40px;background:#25D366;display:flex;align-items:center;justify-content:center">${ico('whatsapp',100)}</div><div style="text-align:left"><div class="m" style="font-size:28px;color:#25D366">WHATSAPP</div><div class="h num" style="font-size:72px;font-family:JB;letter-spacing:-.03em"></div></div></div>`,el,'top:760px');
  s.ig=N('div','c card',`<div style="display:flex;align-items:center;gap:30px;padding:36px 46px;width:940px"><div style="width:150px;height:150px;border-radius:40px;background:radial-gradient(circle at 30% 107%,#fdf497 0%,#fd5949 45%,#d6249f 60%,#285AEB 90%);display:flex;align-items:center;justify-content:center">${ico('instagram',96)}</div><div style="text-align:left"><div class="m" style="font-size:28px;color:#ff5c8a">INSTAGRAM</div><div class="h" style="font-size:60px;text-transform:none">@archangethestore_</div></div></div>`,el,'top:1060px');
  s.sc=N('div','tag c',`📲 LE NUMÉRO EST À L'ÉCRAN`,el,'top:1290px;background:rgba(37,211,102,.18);color:#7dffb0');
  sfx(81.19,'notif',.9);for(let i=0;i<14;i++)sfx(81.3+i*.06,'key',.3);sfx(81.85,'pop2',.5);sfx(83.64,'pop',.9);
},(t,s)=>{
  pop(s.e,t,80.22,{dy:-60,blur:12});pop(s.wa,t,81.05,{dx:-700,from:.9,blur:10});
  const num='+33 7 51 23 78 53';s.wa.querySelector('.num').textContent=num.slice(0,Math.floor(clamp((t-81.25)/.85)*num.length))||' ';
  pop(s.ig,t,83.55,{dx:700,from:.9,blur:10});pop(s.sc,t,81.85,{dy:30});
},{tr:'zoom',col:'#25D366',ch:'08 · CONTACT'});

// 20. POUR OU CONTRE ? + FIN
scene(84.3,89.6,(el,s)=>{
  s.q=N('div','c h',`ET TOI, LA <span class="gold">PAIX</span><br>DE FIN D'ANNÉE…`,el,'top:430px;font-size:88px;line-height:1.05');
  s.po=N('div','c card',`<div style="padding:30px;width:400px;border:4px solid #2bd97c;border-radius:30px"><div class="em" style="font-size:120px">👍</div><div class="h" style="font-size:66px;color:#2bd97c">POUR</div></div>`,el,'top:830px;left:310px');
  s.co=N('div','c card',`<div style="padding:30px;width:400px;border:4px solid #ff3b3b;border-radius:30px"><div class="em" style="font-size:120px">👎</div><div class="h" style="font-size:66px;color:#ff3b3b">CONTRE</div></div>`,el,'top:830px;left:770px');
  s.vs=N('div','c h',`?`,el,'top:830px;font-size:80px;background:#fff;color:#111;width:120px;height:120px;border-radius:50%;line-height:120px');
  s.cm=N('div','c card',`<div style="display:flex;align-items:center;gap:22px;padding:26px 36px"><span class="em" style="font-size:72px">💬</span><div class="h" style="font-size:62px">DIS-LE EN <span class="gold">COMMENTAIRE</span></div></div>`,el,'top:1180px');
  s.end=N('div','c',`${LOGO(600)}<div class="m" style="font-size:30px;margin-top:30px;color:#25D366">WHATSAPP · +33 7 51 23 78 53</div><div class="m" style="font-size:30px;margin-top:10px;color:#ff5c8a;text-transform:none">IG · @archangethestore_</div>`,el,'top:860px');
  sfx(84.32,'impact',.8);sfx(86.34,'pop',.9);sfx(86.73,'pop2',.9);sfx(86.9,'stamp',.6);sfx(87.16,'notif',.9);sfx(88.3,'boom',.8);sfx(88.34,'shine',.6);flash(88.3,.4);
},(t,s)=>{
  const ph=t<88.25?0:1;[s.q,s.po,s.co,s.vs,s.cm].forEach(e=>e.style.display=ph==0?'':'none');s.end.style.display=ph==1?'':'none';
  pop(s.q,t,84.35,{dy:60,blur:12});pop(s.po,t,86.3,{dx:-400,from:.9,blur:10});pop(s.co,t,86.7,{dx:400,from:.9,blur:10});pop(s.vs,t,86.9,{from:3,r:-30});
  if(t>87.1){T(s.po,{s:1+.04*Math.sin(t*8),o:1});T(s.co,{s:1+.04*Math.sin(t*8+Math.PI),o:1})}
  pop(s.cm,t,87.16,{dy:80});pop(s.end,t,88.3,{from:.5,blur:18});
},{tr:'zoom',col:'#f4c24d',ch:'09 · À TOI'});
