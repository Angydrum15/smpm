const bubble=(txt,side,col)=>`<div style="max-width:780px;white-space:normal;text-align:left;background:${col};color:${side=='r'?'#fff':'#fff'};padding:24px 34px;border-radius:${side=='r'?'36px 36px 8px 36px':'36px 36px 36px 8px'};font-weight:800;font-size:52px;line-height:1.15;box-shadow:0 20px 50px rgba(0,0,0,.5)">${txt}</div>`;
const meter=(lbl,col)=>`<div class="card" style="width:820px;padding:30px 38px;text-align:left"><div style="display:flex;justify-content:space-between;align-items:baseline"><div class="m" style="font-size:28px;color:#bbb;letter-spacing:.08em">${lbl}</div><div class="h mv" style="font-size:70px;font-family:JB;color:${col}">0 %</div></div><div class="bar" style="height:30px;margin-top:16px;border-radius:15px"><i class="fill" style="width:0;background:linear-gradient(90deg,${col}88,${col});border-radius:15px"></i></div></div>`;
const xmark=(w)=>`<svg viewBox="-50 -50 100 100" width="${w}"><path class="x1" d="M-40 -40 L40 40" stroke="#ff3b3b" stroke-width="12" stroke-linecap="round" pathLength="100" stroke-dasharray="100"/><path class="x2" d="M40 -40 L-40 40" stroke="#ff3b3b" stroke-width="12" stroke-linecap="round" pathLength="100" stroke-dasharray="100"/></svg>`;
function drawX(e,t,t0){e.querySelector('.x1').style.strokeDashoffset=100*(1-P(t,t0,.16));e.querySelector('.x2').style.strokeDashoffset=100*(1-P(t,t0+.1,.16));e.style.opacity=t>t0?1:0}

const VF=(w,h)=>`<div style="position:relative;width:${w}px;height:${h}px"><div style="position:absolute;left:0;top:0;width:60px;height:60px;border-left:8px solid #fff;border-top:8px solid #fff"></div><div style="position:absolute;right:0;top:0;width:60px;height:60px;border-right:8px solid #fff;border-top:8px solid #fff"></div><div style="position:absolute;left:0;bottom:0;width:60px;height:60px;border-left:8px solid #fff;border-bottom:8px solid #fff"></div><div style="position:absolute;right:0;bottom:0;width:60px;height:60px;border-right:8px solid #fff;border-bottom:8px solid #fff"></div></div>`;
const REC=`<span class="m" style="font-size:30px;color:#ff3b3b"><span class="rd">●</span> REC</span>`;
const iph=(w)=>`<svg viewBox="0 0 200 400" width="${w}"><rect x="4" y="4" width="192" height="392" rx="38" fill="#1c1c1e" stroke="#9a9aa2" stroke-width="5"/><rect x="18" y="20" width="96" height="96" rx="26" fill="#2c2c30"/><circle cx="46" cy="48" r="17" fill="#0a0a0c" stroke="#555" stroke-width="4"/><circle cx="86" cy="48" r="17" fill="#0a0a0c" stroke="#555" stroke-width="4"/><circle cx="46" cy="88" r="17" fill="#0a0a0c" stroke="#555" stroke-width="4"/><circle cx="86" cy="88" r="6" fill="#f4e7b0"/><path d="M100 230 c-8 0 -16 -6 -22 -6 c-12 0 -22 10 -22 26 c0 22 14 44 24 44 c6 0 8 -4 18 -4 c10 0 12 4 18 4 c10 0 20 -18 24 -30 c-10 -4 -16 -14 -16 -24 c0 -10 6 -16 10 -20 c-6 -8 -14 -10 -20 -10 c-6 0 -10 4 -14 4z M108 214 c4 -6 6 -12 6 -18 c-6 0 -14 4 -18 10 c-4 4 -6 12 -6 16 c6 0 14 -4 18 -8z" fill="#9a9aa2"/></svg>`;

// 1. DANS CHAQUE FAMILLE GABONAISE — LE PHOTOGRAPHE OFFICIEL
scene(0,6.0,(el,s)=>{s.bg=['s2',132];
  s.k=N('div','c m',`<span style="color:#2bd97c">●</span> DANS CHAQUE FAMILLE GABONAISE`,el,'top:380px;font-size:36px;color:#bbb');
  s.map=N('div','c',gabonSVG(260),el,'top:560px');
  const C=['#5aa9ff','#ff5c8a','#2bd97c','#f4c24d','#5aa9ff','#ff5c8a','#2bd97c'];
  s.fam=C.map((c,i)=>N('div','c',`<div style="width:110px;height:110px;border-radius:50%;background:${c};opacity:.9;display:flex;align-items:center;justify-content:center;font-size:58px;font-weight:900;color:#0b0b0d">${i==3?'📸':''}</div><div style="width:150px;height:80px;border-radius:75px 75px 20px 20px;background:${c};opacity:.55;margin:10px auto 0"></div>`,el,`top:${880+(i%2)*20}px;left:${120+i*140}px`));
  s.ph=N('div','c h',`LE <span class="gold">PHOTOGRAPHE</span><br>OFFICIEL`,el,'top:1140px;font-size:96px;line-height:1');
  s.f=N('div','c m',`DES FÊTES ET CÉRÉMONIES`,el,'top:1290px;font-size:34px;color:#ddd');
  s.vf=N('div','c',VF(220,300),el,'top:900px;left:540px');
  sfx(0.01,'boom',1);sfx(.48,'pop',.5);for(let i=0;i<7;i++)sfx(1.44+i*.09,'pop2',.25);sfx(3.51,'riser',.5);sfx(4.27,'stamp',.9);sfx(4.3,'shine',.6);flash(4.27,.35);shake(4.27,12);sfx(5.17,'whoosh2',.4);
},(t,s)=>{
  slide(s.k,t,0,{dy:-40});
  s.map.querySelector('.gline').style.strokeDashoffset=1000*(1-oC(P(t,.05,1)));s.map.querySelector('.gfill').style.opacity=oC(P(t,.4,.5));
  const pr=s.map.querySelector('.ring');const pk=(t*1.5)%1;pr.setAttribute('r',16+40*pk);pr.style.opacity=1-pk;T(s.map,{ry:Math.sin(t*1.4)*14,rx:10,o:1,s:lerp(.7,1,oB(P(t,.05,.5)))});
  const sel=oC(P(t,3.6,.5));
  s.fam.forEach((f,i)=>{pop(f,t,1.44+i*.09,{from:0,dy:60});if(t>2.2)T(f,{y:Math.sin(t*3+i)*6,s:i==3?1+.25*sel:1-.1*sel,o:i==3?1:1-.55*sel})});
  T(s.vf,{x:lerp(-420,0,oC(P(t,2.6,1.0)))+Math.sin(t*2)*10*(1-sel),y:-20,s:1+.1*Math.sin(t*5)*(1-sel),o:t>2.6&&t<5.9?1:0});
  pop(s.ph,t,4.27,{from:2.2,blur:18});slide(s.f,t,5.04,{dy:30});
},{tr:'zoom',col:'#f4c24d',ch:'01 · LE PHOTOGRAPHE',wh:false});

// 2. C'EST LA PERSONNE QUI A UN iPHONE
scene(6.0,7.75,(el,s)=>{
  s.t=N('div','c h',`C'EST CELUI<br>QUI A UN…`,el,'top:430px;font-size:96px;line-height:1');
  s.rays=N('div','c',`<svg viewBox="-300 -300 600 600" width="1000">${[...Array(16)].map((_,i)=>`<path d="M0 0 L${Math.cos(i*Math.PI/8-.08)*300} ${Math.sin(i*Math.PI/8-.08)*300} L${Math.cos(i*Math.PI/8+.08)*300} ${Math.sin(i*Math.PI/8+.08)*300}Z" fill="#fff" opacity=".12"/>`).join('')}</svg>`,el,'top:900px');
  s.ip=N('div','c',iph(300),el,'top:900px');
  s.n=N('div','c h glow',`iPHONE`,el,'top:1270px;font-size:130px;color:#f4c24d');
  sfx(6.05,'whoosh',.5);sfx(6.9,'riser',.4);sfx(7.24,'boom',1);sfx(7.27,'shine',.7);flash(7.24,.45);shake(7.24,14);
},(t,s)=>{
  pop(s.t,t,6.1,{dy:-50,blur:12});pop(s.ip,t,7.05,{from:.2,r:-25,blur:16,dy:200});if(t>7.45)T(s.ip,{ry:Math.sin(t*2)*18,o:1});
  T(s.rays,{r:t*25,s:t<7.24?0:oB(P(t,7.24,.4)),o:t>7.24?1:0});pop(s.n,t,7.24,{from:2.2,blur:16});
},{tr:'zoom',col:'#f4c24d',ch:'01 · LE PHOTOGRAPHE'});

// 3. « TOI TU AS LE BON TÉLÉPHONE, C'EST TOI QUI FILMES »
scene(7.75,10.4,(el,s)=>{s.bg=['s1',127];
  s.lb=N('div','c m',`ON TE DIT :`,el,'top:400px;font-size:40px;color:#bbb');
  s.bu=N('div','c',bubble('<span class="tx"></span>','l','linear-gradient(135deg,#5aa9ff,#3a5bd9)'),el,'top:640px');s.tx=s.bu.querySelector('.tx');
  s.vf=N('div','c',VF(700,460),el,'top:1080px');
  s.rec=N('div','c',REC,el,'top:900px;left:280px');
  s.cam=N('div','c em',`🎥`,el,'top:1080px;font-size:170px');
  sfx(7.77,'pop',.6);sfx(8.3,'notif',.8);for(let i=0;i<10;i++)sfx(8.4+i*.15,'key',.25);sfx(10.0,'click',1);sfx(10.05,'impact',.5);
},(t,s)=>{
  slide(s.lb,t,7.8,{dy:-30});pop(s.bu,t,8.25,{dx:-300,from:.7,blur:10});typeText(s.tx,t,8.36,9.9,'« Toi, tu as le bon téléphone, c\'est toi qui filmes ! »');
  pop(s.vf,t,9.4,{from:1.4});pop(s.cam,t,9.5,{from:0,r:-15});s.rec.style.opacity=t>10.0?(Math.floor(t*3)%2?.3:1):0;T(s.rec,{o:+s.rec.style.opacity});
},{tr:'left',col:'#5aa9ff',ch:"02 · C'EST TOI"});

// 4. NOËL, PHOTO DE GROUPE, TES SŒURS — C'EST TOI
scene(10.4,16.35,(el,s)=>{
  const L=[['🎄','LE REPAS DE NOËL','#2bd97c',10.54,11.28,"C'EST TOI"],['👥','LA PHOTO DE GROUPE','#5aa9ff',11.83,12.66,"C'EST TOI"],['💅🏾','TES SŒURS · PHOTOS <span style="color:#4b93ff">FACEBOOK</span>','#ff5c8a',13.26,15.35,'ENCORE TOI']];
  s.L=L.map((v,i)=>N('div','c card',`<div style="display:flex;align-items:center;gap:24px;padding:26px 34px;width:900px"><div style="width:100px;height:100px;border-radius:26px;background:${v[2]}33;display:flex;align-items:center;justify-content:center;font-size:62px">${v[0]}</div><div class="h" style="flex:1;text-align:left;font-size:44px">${v[1]}</div><div class="st h" style="font-size:34px;color:#ff3b3b;border:5px solid #ff3b3b;padding:6px 14px;border-radius:12px;transform:rotate(-8deg) scale(0)">${v[5]}</div></div>`,el,`top:${470+i*210}px`));
  s.L.forEach((e,i)=>{e._a=L[i][3];e._b=L[i][4]});
  s.fb=N('div','c',`<div style="width:110px;height:110px;border-radius:30px;background:#1877F2;display:flex;align-items:center;justify-content:center">${ico('facebook',76)}</div>`,el,'top:1130px;left:880px');
  s.fl=N('div','c h',`📸 TOUJOURS <span class="red">TOI</span>.`,el,'top:1180px;font-size:92px');
  [10.54,11.83,13.26].forEach(x=>{sfx(x,'pop',.8);sfx(x+.1,'click',.6)});[11.28,12.66].forEach(x=>{sfx(x,'stamp',.8);shake(x,8)});sfx(14.87,'pop2',.7);sfx(15.35,'stamp',1);sfx(15.4,'boom',.6);shake(15.35,14);flash(15.35,.25);
},(t,s)=>{
  s.L.forEach((e,i)=>{pop(e,t,e._a,{dx:i%2?500:-500,from:.9,blur:10});e.querySelector('.st').style.transform=`rotate(-8deg) scale(${t<e._b?0:lerp(2.2,1,oB(P(t,e._b,.3)))})`;
    const fl=t>e._a+.1&&t<e._a+.22;e.style.boxShadow=fl?'0 0 0 2000px rgba(255,255,255,.25)':''});
  T(s.fb,{o:0});pop(s.fl,t,15.6,{dy:60,blur:10});
  let fa=0;[10.64,11.93,13.36].forEach(x=>{const d=t-x;if(d>=0&&d<.2)fa=Math.max(fa,1-d/.2)});s.el.style.background=fa?`rgba(255,255,255,${fa*.35})`:'';
},{tr:'up',col:'#ff5c8a',ch:"02 · C'EST TOI"});

// 5. « ENVOIE-MOI LES PHOTOS »
scene(16.35,18.75,(el,s)=>{
  s.t=N('div','c h',`ET APRÈS,<br>TOUT LE MONDE T'ÉCRIT…`,el,'top:410px;font-size:76px;line-height:1.05');
  const who=['Tantine','Grand frère','Ta sœur','Le cousin','Maman','Un voisin'];
  s.n=who.map((w,i)=>N('div','c',`<div style="display:flex;align-items:center;gap:16px;background:rgba(40,40,46,.94);border-radius:24px;padding:16px 24px;width:760px;text-align:left;box-shadow:0 14px 30px rgba(0,0,0,.5)"><div style="width:60px;height:60px;border-radius:14px;background:#25D366;display:flex;align-items:center;justify-content:center">${ico('whatsapp',40)}</div><div style="flex:1"><div style="font-weight:800;font-size:30px">${w}</div><div style="font-size:28px;color:#ddd">Envoie-moi les photos 🙏</div></div><div class="m" style="font-size:20px;color:#888">maintenant</div></div>`,el,`top:${700+i*105}px`));
  s.bd=N('div','c h',`99+`,el,'top:620px;left:900px;font-size:44px;background:#ff3b3b;width:120px;height:120px;border-radius:50%;line-height:120px');
  sfx(16.35,'whoosh',.5);who.forEach((_,i)=>sfx(17.7+i*.17,'notif',.55));sfx(18.6,'pop',.8);
},(t,s)=>{
  pop(s.t,t,16.4,{dy:-50,blur:12});s.n.forEach((e,i)=>pop(e,t,17.7+i*.17,{dx:i%2?600:-600,from:.9,blur:8}));pop(s.bd,t,18.6,{from:3,r:20});
},{tr:'zoom',col:'#25D366',ch:"02 · C'EST TOI"});

// 6. RÉSULTAT : TOUTE LA FAMILLE DANS TON TÉLÉPHONE
scene(18.75,24.5,(el,s)=>{
  s.t=N('div','c h',`RÉSULTAT :`,el,'top:380px;font-size:96px;color:#f4c24d');
  let g='';const cols=['#5aa9ff','#ff5c8a','#2bd97c','#f4c24d','#a07cff','#ff9a3c'];for(let i=0;i<40;i++)g+=`<div class="gi" style="width:108px;height:108px;border-radius:12px;background:linear-gradient(${(i*47)%360}deg,${cols[i%6]},${cols[(i+2)%6]}88);display:inline-flex;align-items:flex-end;justify-content:flex-end;margin:5px;font-size:22px;padding:6px;transform:scale(0)">${i%5==2?'▶':''}</div>`;
  s.ph=N('div','c',phone(680,900,`<div style="position:absolute;inset:0;background:#000"></div><div style="position:absolute;top:60px;left:30px;right:30px;display:flex;justify-content:space-between;align-items:baseline"><div class="h" style="font-size:44px">Photos</div><div class="m cnt" style="font-size:26px;color:#f4c24d">0 éléments</div></div><div style="position:absolute;top:130px;left:16px;right:16px;bottom:0;line-height:0;overflow:hidden;text-align:left;white-space:normal">${g}</div>`),el,'top:870px');
  s.ex=N('div','tag c',`+ MÊME DES GENS EXTÉRIEURS 🤷🏾`,el,'top:1360px;background:#ff5c8a;color:#fff;font-size:36px');
  sfx(18.75,'impact',.8);sfx(20.26,'whoosh',.5);for(let i=0;i<20;i++)sfx(20.65+i*.1,'tick',.22);sfx(22.41,'success',.5);sfx(23.67,'pop',.9);
},(t,s)=>{
  pop(s.t,t,18.78,{from:2,blur:16});pop(s.ph,t,19.6,{dy:700,from:.9});
  const gi=s.ph.querySelectorAll('.gi');gi.forEach((e,i)=>{const t0=20.65+i*.05;e.style.transform=`scale(${t<t0?0:oB(P(t,t0,.2))})`});
  s.ph.querySelector('.cnt').textContent=Math.round(clamp((t-20.65)/2.4)**1.5*14826).toLocaleString('fr-FR').replace(/ /g,' ')+' éléments';
  pop(s.ex,t,23.6,{from:2,r:-6});
},{tr:'left',col:'#f4c24d',ch:'03 · LE RÉSULTAT'});

// 7. STOCKAGE SATURÉ — MISE À JOUR IMPOSSIBLE
scene(24.5,30.7,(el,s)=>{
  s.st=N('div','c card',`<div style="width:880px;padding:34px 40px;text-align:left"><div style="display:flex;justify-content:space-between;align-items:baseline"><div class="m" style="font-size:26px;color:#bbb;letter-spacing:.06em">STOCKAGE iPHONE</div><div class="h gv" style="font-size:66px;font-family:JB">64 %</div></div><div class="bar" style="height:40px;margin-top:18px;border-radius:20px"><i class="fill" style="width:64%;border-radius:20px"></i></div></div>`,el,'top:470px');
  s.sat=N('div','c h glow',`SATURÉ`,el,'top:740px;font-size:150px;color:#ff3b3b');
  s.al=N('div','c',`<div style="width:640px;white-space:normal;background:rgba(242,242,247,.96);color:#111;border-radius:34px;overflow:hidden;box-shadow:0 30px 70px rgba(0,0,0,.6)"><div style="padding:30px 30px 22px"><div style="font-weight:800;font-size:36px">Stockage saturé</div><div style="font-size:28px;margin-top:10px;color:#333">Impossible de télécharger la mise à jour iOS. Libérez de l'espace.</div></div><div style="display:flex;border-top:1px solid #ccc"><div style="flex:1;padding:22px;font-size:32px;color:#0a84ff;border-right:1px solid #ccc">Réglages</div><div style="flex:1;padding:22px;font-size:32px;color:#0a84ff;font-weight:700">OK</div></div></div>`,el,'top:1040px');
  s.up=N('div','c',`<div style="display:flex;align-items:center;gap:20px"><div class="h" style="font-size:54px">MISE À JOUR</div><div style="width:84px;height:84px;border-radius:50%;background:#ff3b3b;font-weight:900;font-size:52px;display:flex;align-items:center;justify-content:center">✕</div></div>`,el,'top:1290px');
  sfx(24.54,'whoosh',.5);sfx(26.6,'riser',.6);sfx(27.06,'alarm',.6);sfx(27.1,'boom',.9);shake(27.06,16);flash(27.06,.3);sfx(27.8,'error',.6);sfx(28.98,'pop',.6);sfx(30.01,'slash',.8);sfx(30.05,'error',.5);shake(30.01,10);
},(t,s)=>{
  pop(s.st,t,24.6,{dy:-60});const k=oC(P(t,25.48,1.6));const v=lerp(64,100,k);s.st.querySelector('.gv').textContent=Math.round(v)+' %';
  const f=s.st.querySelector('.fill');f.style.width=v+'%';f.style.background=v>92?'#ff3b3b':v>80?'#ff9a3c':'#f4c24d';if(v>99)T(s.st,{x:Math.sin(t*60)*5,o:1});
  pop(s.sat,t,27.06,{from:2.6,blur:20,r:-6,rr:-2});pop(s.al,t,27.8,{from:.6});pop(s.up,t,29.0,{dy:40});
  const x=s.up.lastChild;x.style.transform=`scale(${t<30.01?0:oB(P(t,30.01,.3))})`;
},{tr:'zoom',col:'#ff3b3b',ch:'03 · LE RÉSULTAT'});

// 8. VOICI LA SOLUTION : iCLOUD+
scene(30.7,36.95,(el,s)=>{s.bg=['s5',78];
  s.t=N('div','c h',`VOICI LA <span class="green">SOLUTION</span>`,el,'top:400px;font-size:96px');
  s.ic=N('div','c',`<div style="width:300px;height:300px;border-radius:76px;background:linear-gradient(180deg,#fff,#dfe8f5);display:flex;align-items:center;justify-content:center;box-shadow:0 30px 90px rgba(54,147,243,.5)">${ico('icloud',210,'#3693f3')}</div>`,el,'top:740px');
  s.n=N('div','c h glow',`iCLOUD<span class="blue">+</span>`,el,'top:1000px;font-size:130px');
  s.st=N('div','c card',`<div style="width:860px;padding:30px 40px;text-align:left"><div style="display:flex;justify-content:space-between;align-items:baseline"><div class="m" style="font-size:26px;color:#bbb;letter-spacing:.06em">PLUS DE STOCKAGE</div><div class="h gv" style="font-size:66px;font-family:JB">5 Go</div></div><div class="bar" style="height:34px;margin-top:16px;border-radius:17px"><i class="fill" style="width:8%;background:linear-gradient(90deg,#3693f3,#2bd97c);border-radius:17px"></i></div></div>`,el,'top:1250px');
  sfx(30.74,'impact',.7);sfx(32.0,'riser',.6);sfx(32.63,'boom',1.1);sfx(32.66,'shine',.8);flash(32.63,.5);shake(32.63,16);sfx(33.69,'whoosh2',.4);[35.2,35.6,36.0,36.3].forEach(x=>sfx(x,'click',.6));sfx(36.48,'success',.7);
},(t,s)=>{
  pop(s.t,t,30.75,{from:1.8,blur:14});pop(s.ic,t,32.45,{from:0,r:-20,blur:12});if(t>32.9)T(s.ic,{y:Math.sin(t*2.5)*10,o:1});pop(s.n,t,32.63,{from:2,blur:16});
  pop(s.st,t,33.69,{dy:100});const st=[[35.2,8,'5 Go'],[35.6,30,'50 Go'],[36.0,62,'200 Go'],[36.3,100,'2 To']];let w=8,lab='5 Go';
  for(let i=0;i<st.length;i++){if(t>=st[i][0]){w=lerp(i?st[i-1][1]:8,st[i][1],oC(P(t,st[i][0],.25)));lab=st[i][2]}}
  s.st.querySelector('.fill').style.width=w+'%';s.st.querySelector('.gv').textContent=lab;
},{tr:'up',col:'#3693f3',ch:'04 · LA SOLUTION'});
// 11. LA CARTE APPLE
scene(36.95,39.42,(el,s)=>{s.bg=['s12',87];
  s.t=N('div','c h',`LA CARTE <span class="gold">APPLE</span>`,el,'top:420px;font-size:110px');
  s.rays=N('div','c',`<svg viewBox="-300 -300 600 600" width="1000">${[...Array(16)].map((_,i)=>`<path d="M0 0 L${Math.cos(i*Math.PI/8-.08)*300} ${Math.sin(i*Math.PI/8-.08)*300} L${Math.cos(i*Math.PI/8+.08)*300} ${Math.sin(i*Math.PI/8+.08)*300}Z" fill="#fff" opacity=".12"/>`).join('')}</svg>`,el,'top:900px');
  s.card=N('div','c',appleCard(420),el,'top:900px');
  sfx(37.72,'riser',.5);sfx(38.85,'boom',1.1);sfx(38.87,'shine',.8);flash(38.85,.5);shake(38.85,16);
},(t,s)=>{
  pop(s.t,t,38.61,{from:2,blur:16});T(s.rays,{r:t*25,s:t<38.85?0:oB(P(t,38.85,.4)),o:t>38.85?1:0});
  pop(s.card,t,38.61,{from:.2,r:-25,blur:16});if(t>39.00){T(s.card,{ry:Math.sin(t*1.8)*16,rx:6,o:1,s:1});s.card.firstChild.style.setProperty('--sh',(lerp(-120,140,P(t,38.94,.8)))+'%')}
},{tr:'zoom',col:'#f4c24d',ch:'05 · LA CARTE APPLE'});

// 15. TU L'AJOUTES À TON COMPTE — iCLOUD
scene(39.42,44.40,(el,s)=>{
  s.card=N('div','c',appleCard(200),el,'top:430px;left:300px');
  s.acc=N('div','c card',`<div style="padding:24px 30px;width:400px;text-align:left"><div style="display:flex;align-items:center;gap:14px">${ico('apple',50)}<div style="font-weight:800;font-size:34px">Compte Apple</div></div><div class="m" style="font-size:22px;color:#aaa;margin-top:10px;letter-spacing:.05em">SOLDE</div><div class="h sv" style="font-family:JB;font-size:58px;color:#2bd97c">…</div></div>`,el,'top:430px;left:760px');
  s.ic=N('div','c',`<div style="display:flex;align-items:center;gap:24px"><div style="width:140px;height:140px;border-radius:36px;background:linear-gradient(180deg,#fff,#dfe8f5);display:flex;align-items:center;justify-content:center">${ico('icloud',96,'#3693f3')}</div><div style="text-align:left"><div class="h" style="font-size:82px">iCLOUD<span class="blue">+</span></div><div class="m" style="font-size:28px;color:#9cc8ff">PLUS DE STOCKAGE</div></div></div>`,el,'top:780px');
  s.st=N('div','c card',`<div style="width:860px;padding:34px 40px;text-align:left"><div style="display:flex;justify-content:space-between;align-items:baseline"><div class="m" style="font-size:26px;color:#bbb;letter-spacing:.06em">STOCKAGE iCLOUD</div><div class="h gv" style="font-size:76px;font-family:JB">5 Go</div></div><div class="bar" style="height:34px;margin-top:18px;border-radius:17px"><i class="fill" style="width:8%;background:linear-gradient(90deg,#3693f3,#2bd97c);border-radius:17px"></i></div></div>`,el,'top:1060px');
  sfx(39.42,'whoosh',.6);sfx(39.56,'click',.8);sfx(40.10,'coin',.6);sfx(42.77,'riser',.5);[43.07,43.45,43.82,44.11].forEach(x=>sfx(x,'click',.5));sfx(44.20,'success',.7);
},(t,s)=>{
  pop(s.card,t,39.51,{dx:-200,from:.5,r:-10});pop(s.acc,t,39.87,{dx:200,from:.5});
  const fly=oC(P(t,39.87,.4));T(s.card,{x:fly*180,s:1-fly*.4,o:t>39.51?1-fly*.7:0});
  const k=oC(P(t,40.16,.5));s.acc.querySelector('.sv').textContent=k<1?'…':'CRÉDITÉ ✓';
  pop(s.ic,t,42.60,{dy:60,blur:10});pop(s.st,t,42.98,{dy:100});
  const st=[[43.07,8,'5 Go'],[43.45,30,'50 Go'],[43.82,62,'200 Go'],[44.11,100,'2 To']];let w=8,lab='5 Go';
  for(let i=0;i<st.length;i++){if(t>=st[i][0]){w=lerp(i?st[i-1][1]:8,st[i][1],oC(P(t,st[i][0],.3)));lab=st[i][2]}}
  s.st.querySelector('.fill').style.width=w+'%';s.st.querySelector('.gv').textContent=lab;
},{tr:'up',col:'#3693f3',ch:'05 · LA CARTE APPLE'});

// 14. APPLE MUSIC, SNAPCHAT+, CAPCUT PRO
scene(44.40,49.10,(el,s)=>{
  s.t=N('div','c h',`TU PEUX AUSSI T'<span class="gold">ABONNER</span> À…`,el,'top:400px;font-size:84px');
  const app=(img,name,col,badge)=>`<div style="width:270px;height:270px;border-radius:64px;overflow:hidden;box-shadow:0 30px 70px rgba(0,0,0,.6),0 0 0 3px rgba(255,255,255,.15);position:relative;background:#fff"><img src="a/${img}" style="width:100%;height:100%;object-fit:cover">${badge?`<div style="position:absolute;right:12px;top:12px;background:#f4c24d;color:#111;font-family:JB;font-weight:700;font-size:28px;padding:4px 12px;border-radius:10px">${badge}</div>`:''}</div><div class="h" style="font-size:40px;margin-top:20px;color:${col}">${name}</div>`;
  s.AP=[N('div','c',app('applemusic.png','APPLE MUSIC','#ff4e6b'),el,'top:760px;left:330px'),N('div','c',app('snapplus.jpg','SNAPCHAT+','#fffc00'),el,'top:760px;left:750px'),N('div','c',app('capcut.jpg','CAPCUT PRO','#fff','PRO'),el,'top:1150px;left:330px')];
  s.more=N('div','c',`<div style="width:270px;height:270px;border-radius:64px;border:4px dashed rgba(255,255,255,.35);display:flex;align-items:center;justify-content:center;font-size:120px;font-weight:900;color:#f4c24d">+</div><div class="h" style="font-size:40px;margin-top:20px">ET BIEN D'AUTRES</div>`,el,'top:1150px;left:750px');
  sfx(45.15,'impact',.5);sfx(46.36,'pop',.9);sfx(46.92,'pop2',.9);sfx(47.43,'stamp',.7);sfx(48.41,'pop',.7);
},(t,s)=>{
  pop(s.t,t,44.70,{dy:-50,blur:12});
  [46.36,46.92,47.43].forEach((x,i)=>{pop(s.AP[i],t,x,{from:0,dy:i==2?300:-100,r:i==1?12:-12});if(t>x+.4)T(s.AP[i],{y:Math.sin(t*2.5+i*2)*10,o:1,r:Math.sin(t*1.5+i)*3})});
  pop(s.more,t,48.38,{from:0,r:15});
},{tr:'spin',col:'#ff4e6b',ch:'05 · LA CARTE APPLE'});

// 16. ARCHANGE THE STORE
scene(49.10,54.68,(el,s)=>{s.bg=['s17',193];
  s.map=N('div','c',gabonSVG(380,'#2bd97c'),el,'top:500px');
  s.t=N('div','c m',`POUR L'AVOIR AU GABON`,el,'top:250px;font-size:40px;color:#2bd97c');
  s.simp=N('div','tag c',`C'EST SIMPLE`,el,'top:745px;background:#2bd97c;color:#04150b');
  s.logo=N('div','c',LOGO(780),el,'top:1040px');
  s.ref=N('div','c m',`LE STORE EN LIGNE DE RÉFÉRENCE AU GABON`,el,'top:1290px;font-size:32px;color:#f4c24d');
  s.ln=N('div','c',`<div style="width:760px;height:3px;background:linear-gradient(90deg,transparent,#f4c24d,transparent)"></div>`,el,'top:1240px');
  sfx(49.14,'pop',.6);sfx(50.23,'pop',.6);sfx(51.36,'riser',.6);sfx(51.91,'boom',1);sfx(51.95,'shine',.8);flash(51.91,.45);shake(51.91,10);sfx(52.93,'whoosh2',.4);sfx(54.17,'click',.5);
},(t,s)=>{
  slide(s.t,t,49.15,{dy:-40});
  s.map.querySelector('.gline').style.strokeDashoffset=1000*(1-oC(P(t,49.15,1.0)));s.map.querySelector('.gfill').style.opacity=oC(P(t,49.56,.5));
  const pr=s.map.querySelector('.ring');const pk=(t*1.5)%1;pr.setAttribute('r',16+40*pk);pr.style.opacity=1-pk;T(s.map,{ry:Math.sin(t*1.3)*14,rx:10,s:1,o:1});
  pop(s.simp,t,50.23,{from:2});
  const lk=P(t,51.91,.5);T(s.logo,{s:t<51.91?0:lerp(1.6,1,oQ(lk)),o:clamp(lk*3),b:(1-oQ(lk))*24});
  s.ln.firstChild.style.width=760*oC(P(t,52.87,.5))+'px';T(s.ln,{o:1});slide(s.ref,t,52.93,{dy:30});
},{tr:'up',col:'#f4c24d',ch:'06 · ARCHANGE THE STORE'});

// 17. AIRTEL MONEY
scene(54.68,57.15,(el,s)=>{
  s.ph=N('div','c',phone(560,980,`<div style="position:absolute;inset:0;background:linear-gradient(180deg,#e40000,#8a0000)"></div>
   <div style="position:absolute;top:100px;left:0;right:0;text-align:center">${ico('airtel',120)}<div class="h" style="font-size:56px;margin-top:10px">AIRTEL MONEY</div></div>
   <div style="position:absolute;left:36px;right:36px;top:420px;background:rgba(0,0,0,.25);border-radius:26px;padding:26px;text-align:left"><div class="m" style="font-size:22px;opacity:.8;letter-spacing:.05em">BÉNÉFICIAIRE</div><div style="font-weight:800;font-size:38px">Archange The Store</div><div class="m" style="font-size:22px;opacity:.8;margin-top:14px;letter-spacing:.05em">PAIEMENT</div><div style="font-weight:800;font-size:38px">Carte Apple</div></div>
   <div class="st" style="position:absolute;left:36px;right:36px;bottom:90px;height:110px;border-radius:26px;background:#fff;color:#c00000;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:40px">PAYER</div>
   <div class="ok" style="position:absolute;inset:0;background:#0f9d58;display:flex;flex-direction:column;align-items:center;justify-content:center;opacity:0"><div style="width:200px;height:200px;border-radius:50%;background:#fff;color:#0f9d58;font-size:130px;font-weight:900;display:flex;align-items:center;justify-content:center">✓</div><div class="h" style="font-size:60px;margin-top:30px">PAIEMENT<br>RÉUSSI</div></div>`),el,'top:860px');
  s.tq=N('div','c h',`TRANQUILLEMENT`,el,'top:240px;font-size:80px');
  s.j=N('div','tag c',`ET LE TOUR EST JOUÉ ✨`,el,'top:1420px;background:#f4c24d;color:#111;font-size:40px');
  sfx(55.69,'pop',.8);sfx(56.15,'click',.8);sfx(56.24,'riser',.3);sfx(56.53,'success',1);sfx(56.57,'coin',.6);flash(56.53,.3);
},(t,s)=>{
  T(s.ph,{s:t<54.68?0:1,y:(1-oQ(P(t,54.68,.45)))*500,ry:Math.sin(t*1.5)*8,o:1});slide(s.tq,t,55.00,{dx:-300});
  const st=s.ph.querySelector('.st');st.style.transform=`scale(${t>56.15&&t<56.26?.93:1})`;st.textContent=t>56.26?'…':'PAYER';
  const ok=s.ph.querySelector('.ok');ok.style.opacity=clamp((t-56.53)/.15);ok.firstChild.style.transform=`scale(${t<56.53?0:oB(P(t,56.53,.35))})`;
  pop(s.j,t,56.62,{from:2});
},{tr:'left',col:'#e40000',ch:'06 · ARCHANGE THE STORE'});

// 19. CONTACTS
scene(57.15,61.10,(el,s)=>{s.bg=['s19',141];
  s.e=N('div','c h',`ENVOIE-NOUS<br>UN <span class="green">MESSAGE</span>`,el,'top:360px;font-size:100px;line-height:1');
  s.wa=N('div','c card',`<div style="display:flex;align-items:center;gap:30px;padding:36px 46px;width:940px"><div style="width:150px;height:150px;border-radius:40px;background:#25D366;display:flex;align-items:center;justify-content:center">${ico('whatsapp',100)}</div><div style="text-align:left"><div class="m" style="font-size:28px;color:#25D366">WHATSAPP</div><div class="h num" style="font-size:72px;font-family:JB;letter-spacing:-.03em"></div></div></div>`,el,'top:760px');
  s.ig=N('div','c card',`<div style="display:flex;align-items:center;gap:30px;padding:36px 46px;width:940px"><div style="width:150px;height:150px;border-radius:40px;background:radial-gradient(circle at 30% 107%,#fdf497 0%,#fd5949 45%,#d6249f 60%,#285AEB 90%);display:flex;align-items:center;justify-content:center">${ico('instagram',96)}</div><div style="text-align:left"><div class="m" style="font-size:28px;color:#ff5c8a">INSTAGRAM</div><div class="h" style="font-size:60px;text-transform:none">@archangethestore_</div></div></div>`,el,'top:1060px');
  s.sc=N('div','tag c',`📲 LE NUMÉRO EST À L'ÉCRAN`,el,'top:1290px;background:rgba(37,211,102,.18);color:#7dffb0');
  sfx(58.22,'notif',.9);for(let i=0;i<14;i++)sfx(58.32+i*.06,'key',.3);sfx(58.83,'pop2',.5);sfx(60.47,'pop',.9);
},(t,s)=>{
  pop(s.e,t,57.17,{dy:-60,blur:12});pop(s.wa,t,58.07,{dx:-700,from:.9,blur:10});
  const num='+33 7 51 23 78 53';s.wa.querySelector('.num').textContent=num.slice(0,Math.floor(clamp((t-58.28)/.85)*num.length))||' ';
  pop(s.ig,t,60.39,{dx:700,from:.9,blur:10});pop(s.sc,t,58.83,{dy:30});
},{tr:'zoom',col:'#25D366',ch:'07 · CONTACT'});

// 15. TAGUE LE PHOTOGRAPHE OFFICIEL + FIN
scene(61.1,64.6,(el,s)=>{
  s.cam=N('div','c em',`📸`,el,'top:480px;font-size:220px');
  s.q=N('div','c h',`<span class="blue">TAGUE</span> LE PHOTOGRAPHE<br>OFFICIEL DE <span class="gold">TA FAMILLE</span>`,el,'top:780px;font-size:80px;line-height:1.05');
  s.cm=N('div','c card',`<div style="display:flex;align-items:center;gap:22px;padding:26px 36px;width:820px"><span class="em" style="font-size:64px">💬</span><div class="h tg" style="font-size:58px;text-align:left;color:#5aa9ff;text-transform:none"></div></div>`,el,'top:1060px');
  s.end=N('div','c',`${LOGO(600)}<div class="m" style="font-size:30px;margin-top:30px;color:#25D366">WHATSAPP · +33 7 51 23 78 53</div><div class="m" style="font-size:30px;margin-top:10px;color:#ff5c8a;text-transform:none">IG · @archangethestore_</div>`,el,'top:860px');
  sfx(61.15,'impact',.8);sfx(61.6,'click',.9);flash(61.6,.3);sfx(62.0,'notif',.7);for(let i=0;i<8;i++)sfx(62.1+i*.1,'key',.3);sfx(63.3,'boom',.8);sfx(63.34,'shine',.6);flash(63.3,.4);
},(t,s)=>{
  const ph=t<63.25?0:1;[s.cam,s.q,s.cm].forEach(e=>e.style.display=ph==0?'':'none');s.end.style.display=ph==1?'':'none';
  pop(s.cam,t,61.15,{from:0,r:-20});if(t>61.5)T(s.cam,{r:Math.sin(t*4)*6,s:1+(t>61.6&&t<61.75?.15:0),o:1});
  pop(s.q,t,61.2,{dy:60,blur:12});pop(s.cm,t,62.0,{dy:60});const tg='@le_photographe 📸';s.cm.querySelector('.tg').textContent=tg.slice(0,Math.floor(clamp((t-62.1)/.8)*tg.length))||' ';
  pop(s.end,t,63.3,{from:.5,blur:18});
},{tr:'zoom',col:'#5aa9ff',ch:'08 · TAGUE-LE'});
