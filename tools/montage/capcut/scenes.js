const bubble=(txt,side,col)=>`<div style="max-width:780px;white-space:normal;text-align:left;background:${col};color:${side=='r'?'#fff':'#fff'};padding:24px 34px;border-radius:${side=='r'?'36px 36px 8px 36px':'36px 36px 36px 8px'};font-weight:800;font-size:52px;line-height:1.15;box-shadow:0 20px 50px rgba(0,0,0,.5)">${txt}</div>`;
const meter=(lbl,col)=>`<div class="card" style="width:820px;padding:30px 38px;text-align:left"><div style="display:flex;justify-content:space-between;align-items:baseline"><div class="m" style="font-size:28px;color:#bbb;letter-spacing:.08em">${lbl}</div><div class="h mv" style="font-size:70px;font-family:JB;color:${col}">0 %</div></div><div class="bar" style="height:30px;margin-top:16px;border-radius:15px"><i class="fill" style="width:0;background:linear-gradient(90deg,${col}88,${col});border-radius:15px"></i></div></div>`;
const xmark=(w)=>`<svg viewBox="-50 -50 100 100" width="${w}"><path class="x1" d="M-40 -40 L40 40" stroke="#ff3b3b" stroke-width="12" stroke-linecap="round" pathLength="100" stroke-dasharray="100"/><path class="x2" d="M40 -40 L-40 40" stroke="#ff3b3b" stroke-width="12" stroke-linecap="round" pathLength="100" stroke-dasharray="100"/></svg>`;
function drawX(e,t,t0){e.querySelector('.x1').style.strokeDashoffset=100*(1-P(t,t0,.16));e.querySelector('.x2').style.strokeDashoffset=100*(1-P(t,t0+.1,.16));e.style.opacity=t>t0?1:0}

const EV=(w,html,pad=34)=>`<div class="ev" style="width:${w}px;padding:${pad}px;text-align:left;white-space:normal"><div class="tp"></div>${html}</div>`;
const POL=(ic,lbl,bg)=>`<div class="ev" style="width:300px;padding:18px 18px 26px"><div class="tp"></div><div style="height:250px;background:${bg};display:flex;align-items:center;justify-content:center;font-size:130px">${ic}</div><div class="evt" style="font-size:19px;margin-top:16px;text-align:center;color:#222;white-space:nowrap">${lbl}</div></div>`;
const MAG=w=>`<svg viewBox="-60 -60 140 140" width="${w}"><circle r="44" fill="rgba(180,220,255,.12)" stroke="#e8e8ec" stroke-width="10"/><path d="M32 32 L72 72" stroke="#e8e8ec" stroke-width="16" stroke-linecap="round"/></svg>`;
const SIL=w=>`<svg viewBox="0 0 200 220" width="${w}"><rect width="200" height="220" rx="10" fill="#2a2a30"/><circle cx="100" cy="82" r="44" fill="#0e0e12"/><path d="M28 220 Q30 140 100 136 Q170 140 172 220Z" fill="#0e0e12"/><text x="100" y="98" text-anchor="middle" font-size="54" font-weight="900" fill="#ff3b3b" font-family="Inter Tight">?</text></svg>`;
function stampIn(e,t,t0,r=-8){T(e,{s:t<t0?0:lerp(2.4,1,oB(P(t,t0,.28))),r,o:t<t0?0:clamp(P(t,t0,.12)*3)})}

// 1. JE N'AI JAMAIS COMPRIS — AFFAIRE N°241
scene(0,2.0,(el,s)=>{s.bg=['s3',150];
  s.f=N('div','c',EV(780,`<div class="evt" style="font-size:26px;color:#666">DOSSIER · AFFAIRE N°241</div><div class="evt" style="font-size:44px;margin-top:14px;line-height:1.25;color:#111"><span class="tx"></span></div><div class="evt" style="font-size:22px;color:#888;margin-top:18px">LIEU : GABON</div>`),el,'top:640px');
  s.mg=N('div','c',MAG(260),el,'top:1000px');
  s.st=N('div','c stR',`NON RÉSOLUE`,el,'top:1180px;font-size:64px');
  sfx(.01,'boom',1);for(let i=0;i<14;i++)sfx(.1+i*.085,'key',.45);sfx(.95,'scan',.6);sfx(1.55,'stamp',1);shake(1.55,10);
},(t,s)=>{
  pop(s.f,t,0,{from:.9,r:-3,rr:-2,dy:80});typeText(s.f.querySelector('.tx'),t,.1,1.4,"Je n'ai jamais compris une chose…");
  T(s.mg,{x:Math.sin(t*2.5)*160,y:Math.cos(t*2)*60,r:Math.sin(t*2)*10,o:clamp((t-.6)*3),s:1});stampIn(s.st,t,1.55,-10);
},{tr:'zoom',col:'#ff3b3b',ch:'01 · LE MYSTÈRE',wh:false});

// 2. LA QUESTION — LES PLUS NULS EN MONTAGE
scene(2.0,6.09,(el,s)=>{
  s.q=N('div','c evt',`QUESTION N°1 :`,el,'top:390px;font-size:38px;color:#f4c24d');
  s.p=N('div','c h',`POURQUOI LES PLUS<br><span class="hl" style="position:relative;display:inline-block;padding:0 14px"><i style="position:absolute;left:0;top:12%;height:80%;width:0;background:#ff3b3b;z-index:-1;transform:skew(-6deg)"></i>NULS EN MONTAGE</span>`,el,'top:590px;font-size:92px;line-height:1.08');
  s.su=N('div','c',`<div style="display:flex;gap:30px;align-items:center">${SIL(220)}<div class="ev" style="padding:24px 30px;text-align:left;width:420px"><div class="tp"></div><div class="evt" style="font-size:22px;color:#777">PROFIL</div><div class="evt" style="font-size:34px;margin-top:8px">MONTAGE : <span style="color:#d22">0/10</span></div><div class="evt" style="font-size:34px;margin-top:6px">CONTENU : <span style="color:#1a8f4a">10/10</span></div></div></div>`,el,'top:960px');
  s.c=N('div','c h',`ADORENT CRÉER DU <span class="blue">CONTENU</span> ?`,el,'top:1250px;font-size:66px');
  sfx(2.0,'whoosh',.6);sfx(2.4,'typew',.6);sfx(3.3,'slash',.6);sfx(3.6,'stamp',.6);sfx(4.2,'shutter',.8);sfx(4.5,'popup',.6);sfx(4.8,'popup',.6);sfx(4.6,'riser',.5);sfx(5.62,'boom',.8);shake(5.62,10);
},(t,s)=>{
  slide(s.q,t,2.02,{dx:-250});pop(s.p,t,2.4,{dy:50,blur:12});s.p.querySelector('i').style.width=(100*oC(P(t,3.3,.35)))+'%';
  pop(s.su,t,4.2,{from:.8,dy:120});pop(s.c,t,5.3,{from:1.6,blur:14});
},{tr:'left',col:'#ff3b3b',ch:'01 · LE MYSTÈRE'});

// 3. PIÈCES À CONVICTION : VLOGS, GRWM, UNE JOURNÉE AVEC MOI
scene(6.09,10.49,(el,s)=>{
  s.h=N('div','c evt',`📌 PIÈCES À CONVICTION`,el,'top:380px;font-size:40px;color:#f4c24d');
  s.str=N('div','',`<svg viewBox="0 0 1080 1920" width="1080" height="1920"><path class="rs" d="M300 700 L780 760 L540 1180" fill="none" stroke="#d22" stroke-width="5" pathLength="100" stroke-dasharray="100" stroke-dashoffset="100"/></svg>`,el,'position:absolute;left:0;top:0');
  s.P=[N('div','c',POL('🎥','VLOGS','#2c4a6b'),el,'top:700px;left:300px'),N('div','c',POL('💄','GET READY WITH ME','#6b2c4a'),el,'top:760px;left:780px'),N('div','c',POL('☀️','UNE JOURNÉE AVEC MOI','#6b5a2c'),el,'top:1180px;left:540px')];
  s.pins=[[300,560],[780,620],[540,1040]].map(p=>N('div','',`<div style="width:30px;height:30px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#ff7a7a,#a00);box-shadow:0 4px 8px rgba(0,0,0,.6)"></div>`,el,`position:absolute;left:${p[0]-15}px;top:${p[1]-15}px`));
  sfx(6.09,'whoosh2',.5);[6.93,7.5,9.0].forEach((x,i)=>{sfx(x,'shutter',.9);sfx(x+.05,'popup',.6);flash(x,.2)});sfx(9.5,'whoosh',.4);
},(t,s)=>{
  slide(s.h,t,6.1,{dy:-30});
  [6.93,7.5,9.0].forEach((x,i)=>{pop(s.P[i],t,x,{from:1.5,r:[-8,6,-3][i]*3,rr:[-6,5,-2][i]});s.pins[i].style.opacity=t>x+.15?1:0});
  s.str.querySelector('.rs').style.strokeDashoffset=100-100*clamp((t-7.6)/1.6);
},{tr:'up',col:'#f4c24d',ch:'02 · LES SUSPECTS'});

// 4. ILS FILMENT TOUT — RAPPORT DE SURVEILLANCE
scene(10.49,15.8,(el,s)=>{
  s.h=N('div','c h',`ILS <span class="rose">FILMENT</span> TOUT`,el,'top:390px;font-size:100px');
  const L=[['07:42','🍳','LE PETIT-DÉJEUNER',11.77],['08:15','💄','LE MAQUILLAGE',12.9],['09:03','🚕','LE TAXI',13.95],['18:30','🛍️','LA SORTIE AVEC LES COPINES',14.37]];
  s.log=N('div','c',EV(880,`<div class="evt" style="font-size:24px;color:#777;display:flex;justify-content:space-between"><span>RAPPORT DE SURVEILLANCE</span><span style="color:#d22">● REC</span></div>`+L.map((v,i)=>`<div class="ln" style="display:flex;align-items:center;gap:20px;margin-top:18px;border-top:2px dashed #bbb;padding-top:16px"><span class="evt" style="font-size:30px;color:#d22">${v[0]}</span><span style="font-size:52px">${v[1]}</span><span class="evt" style="font-size:32px;color:#111">${v[2]}</span></div>`).join('')),el,'top:900px');
  s.L=L;
  sfx(10.5,'whoosh',.5);sfx(11.21,'stamp',.6);L.forEach(v=>{for(let k=0;k<5;k++)sfx(v[3]+k*.06,'key',.4);sfx(v[3],'popup',.5)});
},(t,s)=>{
  pop(s.h,t,10.55,{dy:-50,blur:12});pop(s.log,t,11.21,{dy:300,from:.9,r:2,rr:-1.5});
  [...s.log.querySelectorAll('.ln')].forEach((e,i)=>{const k=P(t,s.L[i][3],.25);e.style.opacity=t<s.L[i][3]?0:clamp(k*2);e.style.transform=`translateX(${(1-oC(k))*-40}px)`});
},{tr:'zoom',col:'#ff5c8a',ch:'02 · LES SUSPECTS'});

// 5. ET APRÈS… ILS VIENNENT TE FATIGUER
scene(15.8,18.67,(el,s)=>{
  s.aa=N('div','c h',`ET APRÈS…`,el,'top:420px;font-size:90px;color:#aaa');
  s.ph=N('div','c',phone(440,760,`<div style="position:absolute;inset:0;background:linear-gradient(180deg,#1c1c22,#0a0a0d)"></div><div style="position:absolute;top:140px;left:0;right:0;text-align:center"><div class="m" style="font-size:24px;color:#aaa">APPEL ENTRANT…</div><div style="width:150px;height:150px;border-radius:50%;background:#444;margin:30px auto 0;display:flex;align-items:center;justify-content:center;font-size:80px">📹</div><div class="h" style="font-size:42px;margin-top:24px">La vlogueuse</div></div><div style="position:absolute;bottom:80px;left:60px;width:110px;height:110px;border-radius:50%;background:#ff3b3b"></div><div style="position:absolute;bottom:80px;right:60px;width:110px;height:110px;border-radius:50%;background:#2bd97c"></div>`),el,'top:870px');
  s.t=N('div','c h',`ILS VIENNENT TE <span class="red">FATIGUER</span>`,el,'top:1290px;font-size:72px');
  sfx(15.8,'whoosh2',.5);[16.5,16.9,17.3,17.7,18.1].forEach(x=>sfx(x,'notif',.45));sfx(17.88,'impact',.8);shake(17.88,10);
},(t,s)=>{
  pop(s.aa,t,15.85,{from:1.4,blur:10});pop(s.ph,t,16.4,{dy:500,from:.9});if(t>16.8)T(s.ph,{x:Math.sin(t*60)*(Math.floor(t*2.5)%2?6:0),o:1,r:Math.sin(t*50)*1.2*(Math.floor(t*2.5)%2)});
  pop(s.t,t,17.8,{from:1.8,blur:14});
},{tr:'up',col:'#ff3b3b',ch:'03 · LE HARCÈLEMENT'});

// 6. LES MESSAGES
scene(18.67,23.76,(el,s)=>{
  s.ph=N('div','c',phone(660,1040,`<div style="position:absolute;inset:0;background:#0b141a"></div><div style="position:absolute;left:0;right:0;top:0;height:150px;background:#1f2c34;display:flex;align-items:flex-end;padding:0 30px 22px;gap:18px"><div style="width:64px;height:64px;border-radius:50%;background:#ff5c8a;display:flex;align-items:center;justify-content:center;font-size:34px">📹</div><div style="text-align:left"><div style="font-weight:800;font-size:34px">La vlogueuse</div><div style="font-size:22px;color:#8fa">en train d'écrire…</div></div></div>
   <div class="b1" style="position:absolute;left:24px;top:200px;max-width:520px;background:#1f2c34;padding:18px 24px;border-radius:24px 24px 24px 6px;font-size:38px;font-weight:600;text-align:left;white-space:normal">Stp, tu peux me faire mon montage ? 🥺</div>
   <div class="b2" style="position:absolute;left:24px;top:370px;max-width:520px;background:#1f2c34;padding:18px 24px;border-radius:24px 24px 24px 6px;font-size:38px;font-weight:600;text-align:left;white-space:normal">C'est juste une petite vidéo 🤏🏾</div>
   <div class="b3" style="position:absolute;left:24px;top:520px;max-width:540px;background:#1f2c34;padding:18px 24px;border-radius:24px 24px 24px 6px;font-size:38px;font-weight:600;text-align:left;white-space:normal">Mets juste une musique et quelques effets 🙏🏾</div>
   <div class="vd" style="position:absolute;left:24px;top:720px;width:300px;height:180px;border-radius:20px;background:linear-gradient(135deg,#3a3a44,#1d1d22);display:flex;align-items:center;justify-content:center;font-size:30px;font-weight:800">▶ 47 fichiers</div>`),el,'top:880px');
  sfx(18.67,'notif',.9);sfx(20.63,'notif',.9);sfx(22.01,'notif',.9);sfx(23.0,'popup',.7);
},(t,s)=>{
  pop(s.ph,t,18.67,{dy:700,from:.9});if(t>19.1)T(s.ph,{ry:Math.sin(t*1.3)*6,o:1});
  const b=(c,t0)=>{const e=s.ph.querySelector(c);e.style.transform=`scale(${t<t0?0:oB(P(t,t0,.3))})`;e.style.transformOrigin='0 100%'};b('.b1',18.7);b('.b2',20.63);b('.b3',22.01);b('.vd',23.0);
},{tr:'left',col:'#25D366',ch:'03 · LE HARCÈLEMENT'});

// 7. LE PIRE : VITE — EUX : PAS MÊME EN 2 HEURES
scene(23.76,29.45,(el,s)=>{
  s.h=N('div','c h',`ET LE <span class="red">PIRE</span> :`,el,'top:400px;font-size:100px');
  s.sw=N('div','c',`<svg viewBox="-80 -90 160 170" width="250"><rect x="-14" y="-90" width="28" height="18" rx="4" fill="#ddd"/><circle r="70" fill="#15151a" stroke="#ddd" stroke-width="9"/><path class="hd" d="M0 0 L0 -54" stroke="#ff3b3b" stroke-width="8" stroke-linecap="round"/><circle r="7" fill="#ff3b3b"/></svg>`,el,'top:690px;left:300px');
  s.v=N('div','c',EV(400,`<div class="evt" style="font-size:24px;color:#777">EXIGENCE</div><div class="evt" style="font-size:44px;color:#d22;margin-top:8px">« FAIS VITE »</div>`,26),el,'top:690px;left:720px');
  s.e=N('div','c',EV(860,`<div style="display:flex;align-items:center;gap:26px"><div style="font-family:JB;font-weight:700;font-size:80px;color:#111" class="clk">0:00:00</div><div class="evt" style="font-size:30px;color:#333;line-height:1.3">EUX-MÊMES :<br>PAS FAIT EN 2 HEURES</div></div>`,28),el,'top:1010px');
  s.x=N('div','c stR',`DOUBLE STANDARD`,el,'top:1240px;font-size:56px');
  sfx(23.76,'impact',.7);for(let i=0;i<9;i++)sfx(25.0+i*.15,'tick',.5);sfx(26.33,'popup',.7);sfx(26.71,'whoosh2',.5);sfx(27.6,'riser',.6);sfx(28.64,'stamp',1);sfx(28.66,'boom',.7);shake(28.64,14);
},(t,s)=>{
  pop(s.h,t,23.8,{from:1.8,blur:14});pop(s.sw,t,25.0,{from:0,r:-20});s.sw.querySelector('.hd').setAttribute('transform',`rotate(${t>25?(t-25)*720:0})`);pop(s.v,t,25.9,{dx:300,from:.8,r:6,rr:3});
  pop(s.e,t,26.75,{dy:200,from:.9,r:-2,rr:-1});const k=clamp((t-26.9)/1.6);const sec=Math.floor(k*7200);s.e.querySelector('.clk').textContent=`${Math.floor(sec/3600)}:${String(Math.floor(sec/60)%60).padStart(2,'0')}:${String(sec%60).padStart(2,'0')}`;
  stampIn(s.x,t,28.64,-6);
},{tr:'zoom',col:'#ff3b3b',ch:'03 · LE HARCÈLEMENT'});

// 8. À TOUS CEUX QUI… ARRÊTEZ DE FATIGUER VOS AMIS — LA SOLUTION
scene(29.45,35.26,(el,s)=>{s.bg=['s1',127];
  s.A1=N('div','c h',`À TOUS CEUX QUI ADORENT<br>FAIRE DU <span class="blue">CONTENU</span>…`,el,'top:420px;font-size:70px;line-height:1.05');
  s.B1=N('div','c h',`MAIS NE SAVENT <span class="red">PAS MONTER</span>`,el,'top:620px;font-size:70px');
  s.hd=N('div','c',`<div style="display:flex;align-items:center;gap:24px"><span class="em" style="font-size:130px">✋🏾</span><div class="h" style="font-size:64px;text-align:left">ARRÊTEZ DE<br>FATIGUER VOS AMIS</div></div>`,el,'top:870px');
  s.so=N('div','c h glow',`VOICI LA SOLUTION…`,el,'top:1150px;font-size:84px;color:#f4c24d');
  s.st=N('div','c stR',`PISTE TROUVÉE`,el,'top:1290px;font-size:48px;color:#2bd97c;border-color:#2bd97c');
  sfx(29.45,'whoosh',.5);sfx(31.2,'popup',.7);sfx(32.7,'impact',.8);shake(32.7,10);sfx(33.65,'riser',.7);sfx(34.66,'boom',1);sfx(34.7,'stamp',.6);flash(34.66,.35);
},(t,s)=>{
  pop(s.A1,t,29.5,{dy:-50,blur:12});pop(s.B1,t,31.2,{dx:-400,from:.9,blur:10});pop(s.hd,t,32.65,{from:1.8,blur:14});pop(s.so,t,34.2,{dy:50,blur:12});stampIn(s.st,t,34.66,-5);
},{tr:'up',col:'#f4c24d',ch:'04 · LA SOLUTION'});

// 9. CAPCUT PRO — MONTAGE AUTOMATIQUE
scene(35.26,40.5,(el,s)=>{
  s.rays=N('div','c',`<svg viewBox="-300 -300 600 600" width="900">${[...Array(16)].map((_,i)=>`<path d="M0 0 L${Math.cos(i*Math.PI/8-.08)*300} ${Math.sin(i*Math.PI/8-.08)*300} L${Math.cos(i*Math.PI/8+.08)*300} ${Math.sin(i*Math.PI/8+.08)*300}Z" fill="#fff" opacity=".1"/>`).join('')}</svg>`,el,'top:560px');
  s.ic=N('div','c',`<div style="width:260px;height:260px;border-radius:62px;overflow:hidden;box-shadow:0 30px 90px rgba(255,255,255,.2);position:relative"><img src="a/capcut.jpg" style="width:100%;height:100%;object-fit:cover"><div style="position:absolute;right:12px;top:12px;background:#f4c24d;color:#111;font-family:JB;font-weight:700;font-size:30px;padding:4px 12px;border-radius:10px">PRO</div></div>`,el,'top:560px');
  s.n=N('div','c h',`CAPCUT <span class="gold">PRO</span>`,el,'top:800px;font-size:110px');
  const tr=[['VIDÉO','#5aa9ff'],['MUSIQUE','#2bd97c'],['EFFETS','#ff5c8a'],['TEXTE','#f4c24d']];
  s.tl=N('div','c card',`<div style="width:880px;padding:26px 30px;text-align:left"><div class="m" style="font-size:22px;color:#aaa;display:flex;justify-content:space-between"><span>MONTAGE AUTO</span><span class="pc" style="color:#f4c24d">0 %</span></div>`+tr.map(v=>`<div style="display:flex;align-items:center;gap:16px;margin-top:14px"><div class="m" style="width:150px;font-size:20px;color:${v[1]}">${v[0]}</div><div style="flex:1;height:40px;background:rgba(255,255,255,.06);border-radius:8px;overflow:hidden"><i class="tk" style="display:block;height:100%;width:0;background:repeating-linear-gradient(90deg,${v[1]} 0 70px,${v[1]}aa 70px 74px)"></i></div></div>`).join('')+`</div>`,el,'top:1120px');
  sfx(35.2,'riser',.6);sfx(35.62,'boom',1.1);sfx(35.66,'shine',.7);flash(35.62,.45);shake(35.62,14);sfx(37.02,'scan',.6);[37.4,38.0,38.6,39.2].forEach(x=>sfx(x,'popup',.5));sfx(39.9,'success',.6);
},(t,s)=>{
  T(s.rays,{r:t*25,s:t<35.62?0:oB(P(t,35.62,.4)),o:t>35.62?1:0});pop(s.ic,t,35.45,{from:0,r:-25,blur:14});if(t>35.9)T(s.ic,{y:Math.sin(t*2.5)*10,o:1});pop(s.n,t,35.62,{from:2,blur:16});
  pop(s.tl,t,36.9,{dy:120});const k=clamp((t-37.3)/2.6);[...s.tl.querySelectorAll('.tk')].forEach((e,i)=>e.style.width=(100*clamp(k*1.4-i*.12))+'%');s.tl.querySelector('.pc').textContent=Math.round(Math.min(1,k*1.08)*100)+' %';
},{tr:'zoom',col:'#ffffff',ch:'05 · CAPCUT PRO'});

// 10. PRO, GAIN DE TEMPS, MODÈLES PRÊTS
scene(40.5,44.8,(el,s)=>{
  s.p=N('div','c',`<div style="display:flex;align-items:center;gap:24px"><span class="em" style="font-size:96px">🎬</span><div class="h" style="font-size:66px;text-align:left">RENDU<br><span class="gold">PROFESSIONNEL</span></div></div>`,el,'top:440px');
  s.g=N('div','c card',`<div style="padding:26px 40px;display:flex;align-items:center;gap:30px"><div style="font-family:JB;font-weight:700;font-size:64px;color:#ff3b3b;text-decoration:line-through">2 H</div><div style="font-size:60px">→</div><div style="font-family:JB;font-weight:700;font-size:64px;color:#2bd97c">2 MIN</div><div class="m" style="font-size:24px;color:#aaa">GAIN DE<br>TEMPS</div></div>`,el,'top:700px');
  let g='';for(let i=0;i<6;i++)g+=`<div class="tm" style="display:inline-block;width:170px;height:220px;margin:10px;border-radius:22px;background:linear-gradient(${i*60}deg,${['#5aa9ff','#ff5c8a','#2bd97c','#f4c24d','#a07cff','#ff9a3c'][i]},#111);position:relative;transform:scale(0)"><div class="m" style="position:absolute;bottom:14px;left:0;right:0;font-size:18px">MODÈLE ${i+1}</div><div style="position:absolute;top:70px;left:0;right:0;font-size:60px">▶</div></div>`;
  s.m=N('div','c',`<div style="width:600px;white-space:normal;line-height:0">${g}</div>`,el,'top:1200px');
  s.t=N('div','tag c',`MODÈLES DÉJÀ PRÊTS`,el,'top:880px;background:#f4c24d;color:#111');
  sfx(40.53,'whoosh',.5);sfx(41.09,'popup',.7);sfx(42.04,'whoosh2',.5);sfx(42.48,'slash',.5);for(let i=0;i<6;i++)sfx(43.84+i*.07,'popup',.35);sfx(43.84,'stamp',.6);
},(t,s)=>{
  pop(s.p,t,40.9,{dx:-400,from:.9,blur:10});pop(s.g,t,42.0,{dx:400,from:.9,blur:10});pop(s.t,t,43.84,{from:2});
  pop(s.m,t,43.6,{o:1,from:1});[...s.m.querySelectorAll('.tm')].forEach((e,i)=>e.style.transform=`scale(${t<43.9+i*.07?0:oB(P(t,43.9+i*.07,.3))})`);
},{tr:'left',col:'#f4c24d',ch:'05 · CAPCUT PRO'});

// 11. TU CHOISIS, TU METS TES VIDÉOS, TOUT SE PLACE TOUT SEUL
scene(44.8,49.84,(el,s)=>{
  s.st=[['1','TU CHOISIS UN MODÈLE','👆🏾',45.19],['2','TU METS TES VIDÉOS','🎞️',46.17]].map((v,i)=>N('div','c card',`<div style="display:flex;align-items:center;gap:22px;padding:22px 32px;width:860px"><div style="width:70px;height:70px;border-radius:50%;background:#f4c24d;color:#111;font-family:JB;font-weight:700;font-size:40px;display:flex;align-items:center;justify-content:center">${v[0]}</div><div class="h" style="flex:1;text-align:left;font-size:46px">${v[1]}</div><span class="em" style="font-size:60px">${v[2]}</span></div>`,el,`top:${420+i*150}px`));
  const A=[['🎵','MUSIQUE','#2bd97c',47.44],['✨','TRANSITIONS','#5aa9ff',47.93],['💥','EFFETS','#ff5c8a',48.63]];
  s.A=A.map((v,i)=>N('div','c',`<div style="width:250px;height:250px;border-radius:40px;background:${v[2]}22;border:3px solid ${v[2]};display:flex;flex-direction:column;align-items:center;justify-content:center"><div style="font-size:100px">${v[0]}</div><div class="h" style="font-size:34px;color:${v[2]};margin-top:8px">${v[1]}</div></div>`,el,`top:900px;left:${230+i*310}px`));s.AT=A.map(v=>v[3]);
  s.ok=N('div','c h',`SE PLACENT <span class="green">TOUT SEULS</span> ✓`,el,'top:1190px;font-size:76px');
  sfx(44.81,'whoosh2',.5);sfx(45.19,'click',1);sfx(45.25,'popup',.6);sfx(46.17,'click',1);sfx(46.48,'whoosh',.4);[47.44,47.93,48.63].forEach(x=>{sfx(x,'popup',.8);sfx(x+.02,'click',.5)});sfx(49.27,'success',.8);
},(t,s)=>{
  s.st.forEach((e,i)=>pop(e,t,[45.0,46.05][i],{dx:-500,from:.9,blur:10}));
  s.A.forEach((e,i)=>{const x=s.AT[i];T(e,{y:t<x?-600:lerp(-600,0,oB(P(t,x,.35))),r:t<x?0:(1-oC(P(t,x,.4)))*20*(i-1),o:t<x?0:1,s:1})});
  pop(s.ok,t,49.2,{from:1.8,blur:14});
},{tr:'up',col:'#2bd97c',ch:'05 · CAPCUT PRO'});

// 12. SOUS-TITRES AUTOMATIQUES — TU N'AS BESOIN DE PERSONNE
scene(49.84,53.18,(el,s)=>{
  s.ph=N('div','c',phone(480,840,`<div style="position:absolute;inset:0;background:linear-gradient(180deg,#26324a,#141821)"></div><div class="m" style="position:absolute;top:70px;left:0;right:0;font-size:22px;color:#9cc8ff">✦ SOUS-TITRES AUTO</div><div style="position:absolute;top:230px;left:40px;right:40px;height:300px;border-radius:24px;background:rgba(255,255,255,.06);display:flex;align-items:center;justify-content:center;font-size:90px">🎬</div><div class="h sb" style="position:absolute;left:30px;right:30px;bottom:150px;font-size:40px;line-height:1.2;white-space:normal;text-shadow:0 4px 12px #000"></div>`),el,'top:760px');
  s.t=N('div','c h',`SOUS-TITRES <span class="blue">AUTOMATIQUES</span>`,el,'top:330px;font-size:70px');
  s.p=N('div','c stR',`TU N'AS BESOIN DE PERSONNE`,el,'top:1250px;font-size:46px;color:#2bd97c;border-color:#2bd97c;background:rgba(0,0,0,.6)');
  sfx(49.84,'whoosh',.5);for(let i=0;i<10;i++)sfx(50.5+i*.12,'typew',.4);sfx(52.76,'stamp',1);sfx(52.78,'boom',.7);shake(52.76,12);
},(t,s)=>{
  pop(s.t,t,49.9,{dy:-40,blur:10});T(s.ph,{s:1,y:(1-oQ(P(t,49.84,.4)))*600,ry:Math.sin(t*1.5)*8,o:t>49.84?1:0});
  typeText(s.ph.querySelector('.sb'),t,50.45,51.8,'Regardez ma journée de ouf ! ✨');stampIn(s.p,t,52.76,-4);
},{tr:'zoom',col:'#5aa9ff',ch:'05 · CAPCUT PRO'});

// 13. COMMENT L'AVOIR AU GABON ? — LA CARTE APPLE
scene(53.18,58.96,(el,s)=>{s.bg=['s12',87];
  s.q=N('div','c',EV(800,`<div class="evt" style="font-size:24px;color:#777">QUESTION N°2 :</div><div class="evt" style="font-size:44px;margin-top:10px;line-height:1.25">COMMENT AVOIR CAPCUT PRO AU GABON ?</div>`),el,'top:520px');
  s.rays=N('div','c',`<svg viewBox="-300 -300 600 600" width="900">${[...Array(16)].map((_,i)=>`<path d="M0 0 L${Math.cos(i*Math.PI/8-.08)*300} ${Math.sin(i*Math.PI/8-.08)*300} L${Math.cos(i*Math.PI/8+.08)*300} ${Math.sin(i*Math.PI/8+.08)*300}Z" fill="#fff" opacity=".1"/>`).join('')}</svg>`,el,'top:1000px');
  s.card=N('div','c',appleCard(330),el,'top:1000px');
  s.ip=N('div','tag c',` AVEC UN iPHONE`,el,'top:1290px;background:#fff;color:#111');
  sfx(53.18,'whoosh2',.5);sfx(53.6,'typew',.6);sfx(54.45,'popup',.7);sfx(56.13,'riser',.7);sfx(57.18,'boom',1.1);sfx(57.22,'shine',.8);flash(57.18,.45);shake(57.18,14);sfx(58.47,'popup',.7);
},(t,s)=>{
  pop(s.q,t,53.25,{from:.9,r:-3,rr:-1.5,dy:80});const up=oC(P(t,56.9,.35));T(s.q,{y:-up*80,s:1-up*.15,r:-1.5,o:t>53.25?1:0});
  T(s.rays,{r:t*25,s:t<57.18?0:oB(P(t,57.18,.4)),o:t>57.18?1:0});pop(s.card,t,57.0,{from:.2,r:-25,blur:16});if(t>57.5){T(s.card,{ry:Math.sin(t*1.8)*16,rx:6,o:1,s:1});s.card.firstChild.style.setProperty('--sh',(lerp(-120,140,P(t,57.4,.8)))+'%')}
  pop(s.ip,t,58.4,{from:2});
},{tr:'up',col:'#f4c24d',ch:'06 · LA CARTE APPLE'});

// 14. COMPTE APPLE → CAPCUT PRO DÉBLOQUÉ
scene(58.96,63.38,(el,s)=>{
  s.card=N('div','c',appleCard(200),el,'top:470px;left:300px');
  s.acc=N('div','c card',`<div style="padding:24px 30px;width:420px;text-align:left"><div style="display:flex;align-items:center;gap:14px">${ico('apple',50)}<div style="font-weight:800;font-size:34px">Compte Apple</div></div><div class="m" style="font-size:22px;color:#aaa;margin-top:10px;letter-spacing:.05em">SOLDE</div><div class="h sv" style="font-family:JB;font-size:52px;color:#2bd97c">…</div></div>`,el,'top:470px;left:760px');
  s.cc=N('div','c card',`<div style="display:flex;align-items:center;gap:30px;padding:30px 40px;width:880px"><div style="width:170px;height:170px;border-radius:42px;overflow:hidden"><img src="a/capcut.jpg" style="width:100%;height:100%;object-fit:cover"></div><div style="text-align:left;flex:1"><div class="h" style="font-size:62px">CAPCUT PRO</div><div class="m lk" style="font-size:30px;color:#aaa;margin-top:8px">🔒 VERROUILLÉ</div></div></div>`,el,'top:960px');
  sfx(58.96,'whoosh',.5);sfx(59.65,'click',.9);sfx(59.9,'popup',.6);sfx(61.9,'riser',.6);sfx(62.78,'success',1);sfx(62.8,'boom',.6);flash(62.78,.3);
},(t,s)=>{
  pop(s.card,t,59.0,{dx:-200,from:.5,r:-10});pop(s.acc,t,59.6,{dx:200,from:.5});const fly=oC(P(t,59.7,.4));T(s.card,{x:fly*180,s:1-fly*.4,o:t>59.0?1-fly*.7:0});
  s.acc.querySelector('.sv').textContent=t<60.2?'…':'CRÉDITÉ ✓';pop(s.cc,t,61.6,{dy:200,from:.9});
  const u=t>62.78;const lk=s.cc.querySelector('.lk');lk.textContent=u?'🔓 ABONNEMENT ACTIF ✓':'🔒 VERROUILLÉ';lk.style.color=u?'#2bd97c':'#aaa';if(u)T(s.cc,{s:1+.05*Math.exp(-(t-62.78)*6),o:1});
},{tr:'left',col:'#2bd97c',ch:'06 · LA CARTE APPLE'});

// 15. iCLOUD + SNAPCHAT+
scene(63.38,66.96,(el,s)=>{
  s.t=N('div','c h',`ET AUSSI…`,el,'top:420px;font-size:96px');
  s.ic=N('div','c',`<div style="width:270px;height:270px;border-radius:64px;background:linear-gradient(180deg,#fff,#dfe8f5);display:flex;align-items:center;justify-content:center;box-shadow:0 30px 70px rgba(0,0,0,.6)">${ico('icloud',190,'#3693f3')}</div><div class="h" style="font-size:40px;margin-top:20px;color:#9cc8ff">STOCKAGE iCLOUD</div>`,el,'top:860px;left:320px');
  s.sn=N('div','c',`<div style="width:270px;height:270px;border-radius:64px;overflow:hidden;box-shadow:0 30px 70px rgba(0,0,0,.6)"><img src="a/snapplus.jpg" style="width:100%;height:100%;object-fit:cover"></div><div class="h" style="font-size:40px;margin-top:20px;color:#fffc00">SNAPCHAT+</div>`,el,'top:860px;left:760px');
  sfx(63.4,'whoosh2',.5);sfx(65.18,'popup',.9);sfx(65.5,'click',.6);sfx(66.39,'popup',.9);sfx(66.42,'click',.6);
},(t,s)=>{
  pop(s.t,t,63.45,{from:1.6,blur:12});pop(s.ic,t,65.1,{from:0,dy:-120,r:-12});pop(s.sn,t,66.3,{from:0,dy:-120,r:12});
  if(t>65.5)T(s.ic,{y:Math.sin(t*2.5)*10,o:1});
},{tr:'spin',col:'#3693f3',ch:'06 · LA CARTE APPLE'});
// 16. ARCHANGE THE STORE
scene(66.96,73.15,(el,s)=>{s.bg=['s17',193];
  s.map=N('div','c',gabonSVG(380,'#2bd97c'),el,'top:500px');
  s.t=N('div','c m',`POUR L'AVOIR AU GABON`,el,'top:250px;font-size:40px;color:#2bd97c');
  s.simp=N('div','tag c',`C'EST SIMPLE`,el,'top:745px;background:#2bd97c;color:#04150b');
  s.logo=N('div','c',LOGO(780),el,'top:1040px');
  s.ref=N('div','c m',`LE STORE EN LIGNE DE RÉFÉRENCE AU GABON`,el,'top:1290px;font-size:32px;color:#f4c24d');
  s.ln=N('div','c',`<div style="width:760px;height:3px;background:linear-gradient(90deg,transparent,#f4c24d,transparent)"></div>`,el,'top:1240px');
  sfx(67.01,'pop',.6);sfx(68.64,'pop',.6);sfx(69.74,'riser',.6);sfx(70.28,'boom',1);sfx(70.32,'shine',.8);flash(70.28,.45);shake(70.28,10);sfx(71.35,'whoosh2',.4);sfx(72.62,'click',.5);
},(t,s)=>{
  slide(s.t,t,67.03,{dy:-40});
  s.map.querySelector('.gline').style.strokeDashoffset=1000*(1-oC(P(t,67.03,1.0)));s.map.querySelector('.gfill').style.opacity=oC(P(t,67.64,.5));
  const pr=s.map.querySelector('.ring');const pk=(t*1.5)%1;pr.setAttribute('r',16+40*pk);pr.style.opacity=1-pk;T(s.map,{ry:Math.sin(t*1.3)*14,rx:10,s:1,o:1});
  pop(s.simp,t,68.64,{from:2});
  const lk=P(t,70.28,.5);T(s.logo,{s:t<70.28?0:lerp(1.6,1,oQ(lk)),o:clamp(lk*3),b:(1-oQ(lk))*24});
  s.ln.firstChild.style.width=760*oC(P(t,71.29,.5))+'px';T(s.ln,{o:1});slide(s.ref,t,71.35,{dy:30});
},{tr:'up',col:'#f4c24d',ch:'08 · ARCHANGE THE STORE'});

// 17. AIRTEL MONEY
scene(73.15,75.62,(el,s)=>{
  s.ph=N('div','c',phone(560,980,`<div style="position:absolute;inset:0;background:linear-gradient(180deg,#e40000,#8a0000)"></div>
   <div style="position:absolute;top:100px;left:0;right:0;text-align:center">${ico('airtel',120)}<div class="h" style="font-size:56px;margin-top:10px">AIRTEL MONEY</div></div>
   <div style="position:absolute;left:36px;right:36px;top:420px;background:rgba(0,0,0,.25);border-radius:26px;padding:26px;text-align:left"><div class="m" style="font-size:22px;opacity:.8;letter-spacing:.05em">BÉNÉFICIAIRE</div><div style="font-weight:800;font-size:38px">Archange The Store</div><div class="m" style="font-size:22px;opacity:.8;margin-top:14px;letter-spacing:.05em">PAIEMENT</div><div style="font-weight:800;font-size:38px">Carte Apple</div></div>
   <div class="st" style="position:absolute;left:36px;right:36px;bottom:90px;height:110px;border-radius:26px;background:#fff;color:#c00000;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:40px">PAYER</div>
   <div class="ok" style="position:absolute;inset:0;background:#0f9d58;display:flex;flex-direction:column;align-items:center;justify-content:center;opacity:0"><div style="width:200px;height:200px;border-radius:50%;background:#fff;color:#0f9d58;font-size:130px;font-weight:900;display:flex;align-items:center;justify-content:center">✓</div><div class="h" style="font-size:60px;margin-top:30px">PAIEMENT<br>RÉUSSI</div></div>`),el,'top:860px');
  s.tq=N('div','c h',`TRANQUILLEMENT`,el,'top:240px;font-size:80px');
  s.j=N('div','tag c',`ET LE TOUR EST JOUÉ ✨`,el,'top:1420px;background:#f4c24d;color:#111;font-size:40px');
  sfx(74.15,'pop',.8);sfx(74.62,'click',.8);sfx(74.71,'riser',.3);sfx(75.00,'success',1);sfx(75.04,'coin',.6);flash(75.00,.3);
},(t,s)=>{
  T(s.ph,{s:t<73.15?0:1,y:(1-oQ(P(t,73.15,.45)))*500,ry:Math.sin(t*1.5)*8,o:1});slide(s.tq,t,73.47,{dx:-300});
  const st=s.ph.querySelector('.st');st.style.transform=`scale(${t>74.62&&t<74.73?.93:1})`;st.textContent=t>74.73?'…':'PAYER';
  const ok=s.ph.querySelector('.ok');ok.style.opacity=clamp((t-75.00)/.15);ok.firstChild.style.transform=`scale(${t<75.00?0:oB(P(t,75.00,.35))})`;
  pop(s.j,t,75.09,{from:2});
},{tr:'left',col:'#e40000',ch:'08 · ARCHANGE THE STORE'});

// 19. CONTACTS
scene(75.62,79.59,(el,s)=>{s.bg=['s19',141];
  s.e=N('div','c h',`ENVOIE-NOUS<br>UN <span class="green">MESSAGE</span>`,el,'top:360px;font-size:100px;line-height:1');
  s.wa=N('div','c card',`<div style="display:flex;align-items:center;gap:30px;padding:36px 46px;width:940px"><div style="width:150px;height:150px;border-radius:40px;background:#25D366;display:flex;align-items:center;justify-content:center">${ico('whatsapp',100)}</div><div style="text-align:left"><div class="m" style="font-size:28px;color:#25D366">WHATSAPP</div><div class="h num" style="font-size:72px;font-family:JB;letter-spacing:-.03em"></div></div></div>`,el,'top:760px');
  s.ig=N('div','c card',`<div style="display:flex;align-items:center;gap:30px;padding:36px 46px;width:940px"><div style="width:150px;height:150px;border-radius:40px;background:radial-gradient(circle at 30% 107%,#fdf497 0%,#fd5949 45%,#d6249f 60%,#285AEB 90%);display:flex;align-items:center;justify-content:center">${ico('instagram',96)}</div><div style="text-align:left"><div class="m" style="font-size:28px;color:#ff5c8a">INSTAGRAM</div><div class="h" style="font-size:60px;text-transform:none">@archangethestore_</div></div></div>`,el,'top:1060px');
  s.sc=N('div','tag c',`📲 LE NUMÉRO EST À L'ÉCRAN`,el,'top:1290px;background:rgba(37,211,102,.18);color:#7dffb0');
  sfx(76.66,'notif',.9);for(let i=0;i<14;i++)sfx(76.76+i*.06,'key',.3);sfx(77.27,'pop2',.5);sfx(78.92,'pop',.9);
},(t,s)=>{
  pop(s.e,t,75.64,{dy:-60,blur:12});pop(s.wa,t,76.51,{dx:-700,from:.9,blur:10});
  const num='+33 7 51 23 78 53';s.wa.querySelector('.num').textContent=num.slice(0,Math.floor(clamp((t-76.72)/.85)*num.length))||' ';
  pop(s.ig,t,78.84,{dx:700,from:.9,blur:10});pop(s.sc,t,77.27,{dy:30});
},{tr:'zoom',col:'#25D366',ch:'09 · CONTACT'});

// 19. TAG UN AMI — PROFIL + FIN
scene(79.59,85.4,(el,s)=>{
  s.h=N('div','c h',`<span class="blue">TAG</span> UN DE TES AMIS 🏷️`,el,'top:410px;font-size:84px');
  s.f=N('div','c',EV(860,`<div style="display:flex;gap:30px;align-items:center">${SIL(190)}<div style="flex:1"><div class="evt" style="font-size:24px;color:#777">FICHE SUSPECT</div><div class="evt c1" style="font-size:36px;margin-top:14px">NUL EN MONTAGE <span class="k" style="color:#d22">☐</span></div><div class="evt c2" style="font-size:36px;margin-top:10px">ADORE CRÉER DU CONTENU <span class="k" style="color:#1a8f4a">☐</span></div></div></div>`),el,'top:820px');
  s.tg=N('div','c card',`<div style="display:flex;align-items:center;gap:22px;padding:24px 36px;width:820px"><span class="em" style="font-size:60px">💬</span><div class="h tgt" style="font-size:56px;text-align:left;color:#5aa9ff;text-transform:none"></div></div>`,el,'top:1180px');
  s.end=N('div','c',`${LOGO(600)}<div class="m" style="font-size:30px;margin-top:30px;color:#25D366">WHATSAPP · +33 7 51 23 78 53</div><div class="m" style="font-size:30px;margin-top:10px;color:#ff5c8a;text-transform:none">IG · @archangethestore_</div>`,el,'top:860px');
  sfx(79.6,'impact',.8);sfx(80.3,'shutter',.8);sfx(81.12,'stamp',.8);sfx(82.53,'stamp',.8);for(let i=0;i<8;i++)sfx(82.9+i*.09,'typew',.4);sfx(83.9,'boom',.9);sfx(83.94,'shine',.6);flash(83.9,.4);
},(t,s)=>{
  const ph=t<83.85?0:1;[s.h,s.f,s.tg].forEach(e=>e.style.display=ph==0?'':'none');s.end.style.display=ph==1?'':'none';
  pop(s.h,t,79.62,{from:1.8,blur:14});pop(s.f,t,80.25,{from:.9,r:-3,rr:-1.5,dy:150});
  s.f.querySelector('.c1 .k').textContent=t>81.12?'☑':'☐';s.f.querySelector('.c2 .k').textContent=t>82.53?'☑':'☐';
  pop(s.tg,t,82.8,{dy:60});const tg='@ton_ami_vlogueur 🎥';s.tg.querySelector('.tgt').textContent=tg.slice(0,Math.floor(clamp((t-82.9)/.8)*tg.length))||' ';
  pop(s.end,t,83.9,{from:.5,blur:18});
},{tr:'zoom',col:'#5aa9ff',ch:'10 · TAGUE-LE'});
