const C1='01 · UNE RELIGION',C2='02 · LES LÉGENDES',C3='03 · ON A CRU',C4='04 · TOUJOURS DERRIÈRE',C5='05 · LA CARTE PLAYSTATION',C6='06 · ARCHANGE THE STORE',C7='07 · CONTACT',C8='08 · À TOI';
const GV='#009e60',GJ='#fcd116',GB='#3a75c4';
const FLAG=(w,h)=>`<div style="width:${w}px;height:${h}px;display:flex;flex-direction:column;border-radius:10px;overflow:hidden;box-shadow:0 10px 30px rgba(0,0,0,.5)"><div class="f0" style="flex:1;background:${GV}"></div><div class="f1" style="flex:1;background:${GJ}"></div><div class="f2" style="flex:1;background:${GB}"></div></div>`;
// player « fiche » : photo + tape + index
const FICHE=(src,w,h,n,pos='50% 30%')=>`<div style="position:relative;width:${w+36}px;padding:18px 18px 70px;background:#f2efe6;border-radius:8px;box-shadow:0 40px 100px rgba(0,0,0,.7)"><div style="width:${w}px;height:${h}px;overflow:hidden;background:#222"><img src="${src}" style="width:100%;height:100%;object-fit:cover;object-position:${pos};filter:contrast(1.05) saturate(1.05)"></div><div class="m" style="position:absolute;left:24px;bottom:22px;font-size:24px;color:#333">LÉGENDE ${n}/05</div><div class="m" style="position:absolute;right:24px;bottom:22px;font-size:24px;color:${GV}">● GABON</div><div style="position:absolute;left:50%;top:-22px;width:180px;height:46px;transform:translateX(-50%) rotate(-3deg);background:rgba(252,209,22,.75)"></div></div>`;
const NAME=(nm,col=GJ)=>`<div style="background:#0b0b0e;border-left:10px solid ${col};padding:16px 30px 14px;box-shadow:0 20px 50px rgba(0,0,0,.6)"><div class="h" style="font-size:72px">${nm}</div></div>`;
const BALL=w=>`<svg viewBox="-50 -50 100 100" width="${w}"><circle r="46" fill="#fff" stroke="#111" stroke-width="4"/><path d="M0 -16 L15 -5 L9 13 L-9 13 L-15 -5Z" fill="#111"/><path d="M0 -16 V-44 M15 -5 L42 -14 M9 13 L26 37 M-9 13 L-26 37 M-15 -5 L-42 -14" stroke="#111" stroke-width="4"/></svg>`;
const TROPHY=w=>`<svg viewBox="0 0 120 160" width="${w}"><path d="M30 10 H90 V50 Q90 90 60 96 Q30 90 30 50Z" fill="#f4c24d" stroke="#a8781a" stroke-width="4"/><path d="M30 22 H12 Q10 56 34 62 M90 22 H108 Q110 56 86 62" fill="none" stroke="#f4c24d" stroke-width="8"/><rect x="52" y="96" width="16" height="28" fill="#d9a72c"/><rect x="32" y="124" width="56" height="26" rx="5" fill="#7a5512"/><path d="M44 24 Q46 60 60 72" stroke="#fff6cf" stroke-width="6" fill="none" opacity=".7" stroke-linecap="round"/></svg>`;
const PAD=w=>`<svg viewBox="0 0 220 140" width="${w}"><path d="M40 20 H180 Q215 20 215 80 Q215 135 185 135 Q165 135 150 105 H70 Q55 135 35 135 Q5 135 5 80 Q5 20 40 20Z" fill="#e9ebf0" stroke="#9aa0ab" stroke-width="4"/><path d="M45 55 V85 M30 70 H60" stroke="#333" stroke-width="9" stroke-linecap="round"/><circle cx="165" cy="55" r="9" fill="#5aa9ff"/><circle cx="185" cy="72" r="9" fill="#ff5c8a"/><circle cx="145" cy="72" r="9" fill="#f4c24d"/><circle cx="165" cy="89" r="9" fill="#2bd97c"/><circle cx="85" cy="95" r="14" fill="#333"/><circle cx="135" cy="95" r="14" fill="#333"/></svg>`;

// 1. AU GABON, LE FOOTBALL CE N'EST PAS UN SPORT
scene(0,2.84,(el,s)=>{s.ft=['warm',104,.85];
  s.k=N('div','c m',`<span style="color:#2bd97c">●</span> AU GABON`,el,'top:380px;font-size:44px;color:#ddd');
  s.t=N('div','c h',`LE <span class="green">FOOTBALL</span>`,el,'top:560px;font-size:130px');
  s.n=N('div','c h',`<span style="position:relative">UN SPORT<i class="st" style="position:absolute;left:-10px;top:50%;height:12px;background:#ff3b3b;width:0;border-radius:6px"></i></span>`,el,'top:740px;font-size:100px;color:#ddd');
  sfx(.03,'boom',.9);sfx(.75,'pop',.7);sfx(2.14,'whoosh2',.4);sfx(2.5,'slash',.8);
},(t,s)=>{slide(s.k,t,.05,{dy:-40});pop(s.t,t,.72,{from:2,blur:14});pop(s.n,t,1.6,{dy:50,blur:10});s.n.querySelector('.st').style.width=(oC(P(t,2.46,.25))*104)+'%'},{tr:'zoom',col:GV,ch:C1,wh:false});

// 2. C'EST UNE RELIGION
scene(2.84,3.84,(el,s)=>{
  s.rays=N('div','c',RAYS,el,'top:760px');
  s.t=N('div','c h',`C'EST UNE`,el,'top:600px;font-size:90px;color:#ccc');
  s.r=N('div','c h rose glow',`RELIGION.`,el,'top:780px;font-size:170px');
  sfx(3.46,'boom',1.1);flash(3.46,.4);shake(3.46,14);
},(t,s)=>{T(s.rays,{r:t*30,s:t<3.46?0:oB(P(t,3.46,.4)),o:1});pop(s.t,t,2.86,{dy:-40,blur:10});stampIn(s.r,t,3.44,-4)},{tr:'zoom',col:'#ff5c8a',ch:C1});

// 3. QUAND LES PANTHÈRES JOUENT, TOUT S'ARRÊTE (freeze)
scene(3.84,5.8,(el,s)=>{s.ft=['walk',119];s.frz=5.08;
  s.t=N('div','c h',`QUAND LES<br><span class="green">PANTHÈRES</span> JOUENT`,el,'top:430px;font-size:100px;line-height:1');
  s.st=N('div','c',`<div class="tag" style="background:#ff3b3b;color:#fff;font-size:64px;padding:18px 36px">⏸ TOUT S'ARRÊTE</div>`,el,'top:1080px');
  sfx(4.1,'pop',.7);sfx(5.08,'impact',1);sfx(5.1,'glitch',.4);shake(5.08,10);
},(t,s)=>{pop(s.t,t,4.0,{dy:-50,blur:12});stampIn(s.st,t,5.06,-5)},{tr:'left',col:GV,ch:C1});

// 4. BARS PLEINS, TAXIS RALENTISSENT, LE QUARTIER RETIENT SON SOUFFLE
scene(5.8,10.4,(el,s)=>{s.bg=['s9',196];
  const R=[['📺','LES BARS','SONT PLEINS',5.94,'#f4c24d'],['🚕','LES TAXIS','RALENTISSENT',7.08,'#f4c24d'],['🏘️','LE QUARTIER','RETIENT SON SOUFFLE',8.66,'#ff3b3b']];
  s.R=R.map((r,i)=>{const e=N('div','c card',`<div style="display:flex;align-items:center;gap:28px;padding:26px 40px;width:880px"><span class="em" style="font-size:96px">${r[0]}</span><div style="text-align:left"><div class="m" style="font-size:30px;color:#aaa">${r[1]}</div><div class="h" style="font-size:58px;color:${r[4]}">${r[2]}</div></div></div>`,el,`top:${470+i*240}px`);e._t=r[3];return e});
  s.ecg=N('div','c',`<svg viewBox="0 0 800 120" width="800"><path class="ln" d="M0 60 H260 L290 20 L320 100 L350 60 H800" fill="none" stroke="#ff3b3b" stroke-width="6" stroke-dasharray="1000" stroke-dashoffset="1000"/></svg>`,el,'top:1170px');
  R.forEach(r=>{sfx(r[3],'pop2',.8)});sfx(9.1,'whoosh2',.3);sfx(9.6,'tick',.8);sfx(10.04,'tick',.8);
},(t,s)=>{s.R.forEach((e,i)=>pop(e,t,e._t-.05,{dx:i%2?600:-600,from:.9,blur:12}));T(s.ecg,{o:t>9.0?1:0});const k=P(t,9.0,1.1);s.ecg.querySelector('.ln').style.strokeDashoffset=1000*(1-k);
  if(t>9.6)s.R[2].style.transform+=` scale(${1+.03*Math.sin(t*20)})`},{tr:'up',col:'#f4c24d',ch:C1});

// 5. UN BUT ! ET TOUT LE PAYS EXPLOSE DE JOIE
scene(10.4,13.12,(el,s)=>{s.ft=['dance',269,1,40];
  s.g=N('div','c h rose glow',`BUUUT !`,el,'top:520px;font-size:200px');
  s.sc=N('div','c card',`<div style="display:flex;align-items:center;gap:30px;padding:20px 44px"><div class="h" style="font-size:54px;color:${GJ}">GABON</div><div class="h" style="font-family:JB;font-size:80px">1 – 0</div></div>`,el,'top:800px');
  s.j=N('div','c h',`TOUT LE PAYS<br><span class="green">EXPLOSE</span> DE JOIE`,el,'top:1050px;font-size:86px;line-height:1');
  sfx(10.56,'boom',1.2);flash(10.56,.6);shake(10.56,18);sfx(10.6,'success',.6);sfx(12.34,'impact',.8);shake(12.34,8);
},(t,s)=>{stampIn(s.g,t,10.54,-6);if(t>10.9)T(s.g,{s:1+.04*Math.sin(t*14),r:-6,o:1});pop(s.sc,t,11.0,{dy:40});pop(s.j,t,11.7,{from:1.6,blur:10})},{tr:'zoom',col:'#2bd97c',ch:C1});

// 6. UN BUT ENCAISSÉ… MAL AU CŒUR… DOLIPRANE
scene(13.12,17.74,(el,s)=>{
  s.sc=N('div','c card',`<div style="display:flex;align-items:center;gap:30px;padding:20px 44px;border:3px solid #ff3b3b;border-radius:36px"><div class="h" style="font-size:54px;color:${GJ}">GABON</div><div class="h sv" style="font-family:JB;font-size:80px">1 – 0</div></div>`,el,'top:420px');
  s.e=N('div','c h red',`BUT ENCAISSÉ`,el,'top:600px;font-size:110px');
  s.h=N('div','c em',`💔`,el,'top:880px;font-size:220px');
  s.m=N('div','c h',`TOUT LE PAYS A <span class="red">MAL AU CŒUR</span>`,el,'top:1120px;font-size:66px');
  s.d=N('div','c',`<div style="width:520px;height:250px;border-radius:18px;background:linear-gradient(180deg,#fff,#e9edf3);box-shadow:0 30px 80px rgba(0,0,0,.6);position:relative;overflow:hidden"><div style="position:absolute;left:0;right:0;top:0;height:70px;background:#f6c600"></div><div class="h" style="position:absolute;left:0;right:0;top:96px;text-align:center;font-size:64px;color:#1a3d8f">DOLIPRANE</div><div class="m" style="position:absolute;left:0;right:0;bottom:30px;text-align:center;font-size:24px;color:#555">PARACÉTAMOL</div></div>`,el,'top:870px');
  s.dt=N('div','c tag',`💊 CERTAINS PRENNENT MÊME…`,el,'top:620px;background:#fff;color:#111;font-size:40px');
  sfx(13.22,'error',.8);sfx(13.48,'impact',1);shake(13.48,14);sfx(15.6,'thud',1);sfx(16.2,'whoosh2',.4);sfx(17.1,'pop',.9);
},(t,s)=>{const ph=t<15.98?0:1;[s.sc,s.e,s.h,s.m].forEach(e=>e.style.display=ph?'none':'');[s.d,s.dt].forEach(e=>e.style.display=ph?'':'none');
  pop(s.sc,t,13.15,{dy:-40});s.sc.querySelector('.sv').textContent=t>13.3?'1 – 1':'1 – 0';if(t>13.3&&t<13.6)T(s.sc,{x:Math.sin(t*80)*10,o:1});
  stampIn(s.e,t,13.46,4);pop(s.h,t,15.55,{from:2});if(t>15.9)T(s.h,{s:1+.06*Math.abs(Math.sin(t*6)),o:1});pop(s.m,t,14.3,{dy:50,blur:10});
  pop(s.dt,t,16.05,{dy:-40});pop(s.d,t,17.05,{from:.3,r:-20,blur:12});if(t>17.4)T(s.d,{r:Math.sin(t*2)*3,o:1,s:1})},{tr:'down',col:'#ff3b3b',ch:C1});

// 7. ON NE REGARDE PAS UN MATCH, ON LE VIT
scene(17.74,21.08,(el,s)=>{s.ft=['crowd',83,.8];
  s.t=N('div','c h',`AVEC LES <span class="green">PANTHÈRES</span>`,el,'top:420px;font-size:84px');
  s.n=N('div','c h',`<span style="position:relative">ON REGARDE UN MATCH<i class="st" style="position:absolute;left:-10px;top:50%;height:10px;background:#ff3b3b;width:0;border-radius:5px"></i></span>`,el,'top:600px;font-size:64px;color:#ddd');
  s.v=N('div','c h green glow',`ON LE VIT.`,el,'top:1060px;font-size:150px');
  sfx(18.22,'pop',.7);sfx(19.16,'pop2',.6);sfx(19.9,'slash',.8);sfx(20.52,'boom',1);flash(20.52,.35);shake(20.52,12);
},(t,s)=>{pop(s.t,t,18.15,{dy:-50,blur:12});pop(s.n,t,19.1,{dy:40,blur:10});s.n.querySelector('.st').style.width=(oC(P(t,19.9,.25))*104)+'%';stampIn(s.v,t,20.5,-4)},{tr:'zoom',col:GV,ch:C1});

// 8. LES PLUS ANCIENS S'EN SOUVIENNENT — ANNÉES 90
scene(21.08,23.72,(el,s)=>{s.bg=['s16',139];
  s.t=N('div','c h',`LES PLUS <span class="gold">ANCIENS</span><br>S'EN SOUVIENNENT`,el,'top:560px;font-size:90px;line-height:1');
  s.v=N('div','c',`<div style="width:760px;height:300px;border:4px solid #fff;border-radius:18px;background:rgba(0,0,0,.5);position:relative"><div class="m" style="position:absolute;left:30px;top:24px;font-size:34px">◀◀ REW</div><div class="m" style="position:absolute;right:30px;top:24px;font-size:34px;color:#ff3b3b">● VHS</div><div class="h yr" style="position:absolute;left:0;right:0;top:100px;text-align:center;font-family:JB;font-size:130px;color:${GJ}">2025</div></div>`,el,'top:1000px');
  sfx(21.1,'whoosh',.4);sfx(22.4,'riser',.5);for(let i=0;i<8;i++)sfx(22.44+i*.08,'tick',.4);sfx(23.1,'impact',.9);
},(t,s)=>{pop(s.t,t,21.12,{dy:-50,blur:12});pop(s.v,t,22.3,{dy:60});const k=oC(P(t,22.5,.6));s.v.querySelector('.yr').textContent=t<23.1?String(Math.round(lerp(2025,1990,k))):'ANNÉES 90';
  if(t>22.4&&t<23.1)T(s.v,{x:Math.sin(t*60)*4,o:1})},{tr:'spin',col:GJ,ch:C2});

// 9-13. LES 5 LÉGENDES — fiches photo (ordre donné)
function LEG(a0,b0,src,w,h,pos,n,nm,tn,extra,upx,col){
  scene(a0,b0,(el,s)=>{s.bg=['s1',127];
    s.f=N('div','c',FICHE(src,w,h,n,pos),el,`top:${740}px`);
    s.nm=N('div','c',NAME(nm,col||GJ),el,'top:1180px');
    sfx(tn,'stamp',1);shake(tn,8);sfx(a0+.02,'swish',.5);
    if(extra)extra(el,s);
  },(t,s)=>{pop(s.f,t,a0+.02,{from:.6,r:-14,dy:120,blur:10});if(t>a0+.4)T(s.f,{r:-3+Math.sin(t*1.2)*1.5,o:1,s:1+.02*(t-a0)});slide(s.nm,t,tn-.05,{dx:-700,blur:16});if(upx)upx(t,s)},{tr:'left',col:col||GJ,ch:C2});
}
// 9. GUY-ROGER NZAMBA — L'ATTAQUANT QUI FAISAIT LEVER TOUT LE STADE
LEG(23.72,27.33,'img/nz.jpg',440,560,'50% 25%','01','GUY-ROGER NZAMBA',24.14,(el,s)=>{
  s.r=N('div','c tag',`⚽ L'ATTAQUANT`,el,'top:1320px;background:${GV};color:#fff;font-size:40px'.replace('${GV}',GV));
  s.u=N('div','c m',`↑ TOUT LE STADE DEBOUT ↑`,el,'top:1420px;font-size:34px;color:${GJ}'.replace('${GJ}',GJ));
  sfx(25.26,'pop',.8);sfx(26.3,'success',.5);
},(t,s)=>{pop(s.r,t,25.24,{dy:30});pop(s.u,t,26.2,{dy:40});if(t>26.5)T(s.u,{y:-Math.abs(Math.sin(t*6))*12,o:1})});
// 10. FRANÇOIS AMÉGASSE — LE CAPITAINE
LEG(27.33,29.25,'img/p1.jpg',420,600,'50% 30%','02','FRANÇOIS AMÉGASSE',27.4,(el,s)=>{
  s.r=N('div','c',`<div style="display:flex;align-items:center;gap:18px"><div style="width:80px;height:80px;border-radius:50%;background:${GJ};color:#111;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:52px">C</div><div class="h" style="font-size:56px">LE CAPITAINE</div></div>`,el,'top:1330px');
  sfx(28.59,'pop',.9);
},(t,s)=>{pop(s.r,t,28.56,{from:1.8,blur:8})});
// 11. PIERRE AUBAMEYANG, LE PÈRE — VERT, JAUNE, BLEU
LEG(29.25,33.89,'img/p2.jpg',420,600,'50% 25%','03','PIERRE AUBAMEYANG',29.3,(el,s)=>{
  s.p=N('div','c tag',`LE PÈRE`,el,'top:1320px;background:#fff;color:#111;font-size:40px');
  s.fl=N('div','c',`<div style="display:flex;gap:16px">${[['VERT',GV],['JAUNE',GJ],['BLEU',GB]].map(c=>`<div class="fc" style="width:250px;height:90px;border-radius:14px;background:${c[1]};display:flex;align-items:center;justify-content:center;font-weight:900;font-size:40px;color:${c[0]=='JAUNE'?'#111':'#fff'}">${c[0]}</div>`).join('')}</div>`,el,'top:1440px');
  sfx(30.63,'pop',.8);[32.35,32.91,33.47].forEach(x=>sfx(x,'pop2',.9));
},(t,s)=>{pop(s.p,t,30.2,{dy:30});const fc=s.fl.querySelectorAll('.fc');T(s.fl,{o:t>31.9?1:0});[32.3,32.86,33.42].forEach((x,i)=>{fc[i].style.transform=`scale(${t<x?0:oB(P(t,x,.3))})`})});
// 12. PUIS DANIEL COUSIN
LEG(33.89,35.27,'img/p3.jpg',520,560,'50% 20%','04','DANIEL COUSIN',34.59,(el,s)=>{
  s.p=N('div','c m',`PUIS IL Y A EU…`,el,'top:340px;font-size:40px;color:#bbb');
},(t,s)=>{slide(s.p,t,33.92,{dy:-30})});
// 13. PIERRE-EMERICK AUBAMEYANG — BALLON D'OR AFRICAIN
LEG(35.27,40.91,'img/p5.jpg',600,470,'50% 70%','05','PIERRE-EMERICK AUBAMEYANG',36.11,(el,s)=>{
  s.rays=N('div','c',RAYS,el,'top:740px');el.insertBefore(s.rays,el.firstChild);
  s.bo=N('div','c',`<div style="display:flex;align-items:center;gap:22px;padding:18px 36px;border-radius:60px;background:linear-gradient(90deg,#f4c24d,#ffe28a);color:#111;box-shadow:0 0 60px rgba(244,194,77,.6)">${BALL(70)}<div class="h" style="font-size:56px">BALLON D'OR AFRICAIN</div></div>`,el,'top:1320px');
  s.bu=N('div','c',`<div class="card" style="padding:22px 36px;width:900px;white-space:normal"><div class="m" style="font-size:26px;color:#aaa">L'UN DES PLUS GRANDS</div><div class="h" style="font-size:50px">BUTEURS DE <span class="gold">L'HISTOIRE</span> DU CONTINENT</div></div>`,el,'top:1460px');
  sfx(37.47,'boom',1.1);sfx(37.5,'shine',.8);flash(37.47,.4);sfx(38.57,'whoosh2',.4);sfx(39.83,'success',.6);
},(t,s)=>{T(s.rays,{r:t*20,s:t<37.47?0:oB(P(t,37.47,.5)),o:t>37.47?.9:0});pop(s.bo,t,37.45,{from:2,blur:10});pop(s.bu,t,38.55,{dy:60});
  if(t>38.4){const k=oC(P(t,38.4,.3));T(s.f,{y:-180*k,s:1-.15*k,r:-3,o:1});T(s.nm,{y:-210*k,o:1});T(s.bo,{y:-210*k,o:1})}},GJ);

// 14. AVEC EUX, ON A CRU
scene(40.91,42.23,(el,s)=>{s.ft=['train',179];
  s.t=N('div','c h',`AVEC EUX…`,el,'top:460px;font-size:90px;color:#ddd');
  s.c=N('div','c h gold glow',`ON A CRU.`,el,'top:640px;font-size:150px');
  sfx(41.87,'impact',.9);shake(41.87,8);
},(t,s)=>{pop(s.t,t,40.95,{dy:-40,blur:10});stampIn(s.c,t,41.85,-4)},{tr:'zoom',col:GJ,ch:C3});

// 15. À CHAQUE CAN, À CHAQUE ÉLIMINATOIRE — CETTE FOIS C'EST LA BONNE
scene(42.23,46.73,(el,s)=>{s.ft=['dress',119];
  s.a1=N('div','c tag',`À CHAQUE CAN`,el,'top:420px;background:${GJ};color:#111;font-size:54px'.replace('${GJ}',GJ));
  s.a2=N('div','c tag',`À CHAQUE ÉLIMINATOIRE`,el,'top:540px;background:#fff;color:#111;font-size:54px');
  s.q=N('div','c',`<div style="text-align:center;background:rgba(5,5,6,.72);padding:30px 50px 40px;border-radius:36px"><div class="h" style="font-size:150px;color:${GJ};line-height:.6">“</div><div class="h" style="font-size:84px;line-height:1">CETTE FOIS,<br><span class="green">C'EST LA BONNE</span></div></div>`,el,'top:1020px');
  sfx(42.81,'pop',.9);sfx(43.63,'pop',.9);sfx(44.89,'whoosh2',.5);sfx(46.27,'success',.7);
},(t,s)=>{pop(s.a1,t,42.78,{dx:-600,from:1});pop(s.a2,t,43.6,{dx:600,from:1});pop(s.q,t,45.35,{from:1.6,blur:12})},{tr:'left',col:GJ,ch:C3});

// 16. 2012 — LA CAN À LA MAISON — TIRS AU BUT
scene(46.73,53.69,(el,s)=>{s.bg=['s6',153];
  s.y=N('div','c h glow',`2012`,el,'top:470px;font-family:JB;font-size:220px;color:${GJ}'.replace('${GJ}',GJ));
  s.m=N('div','c',gabonSVG(220,GV),el,'top:780px');
  s.h=N('div','c tag',`🏠 LA CAN À LA MAISON`,el,'top:960px;background:${GV};color:#fff;font-size:50px'.replace('${GV}',GV));
  s.p=N('div','c h',`TOUT LE PAYS DERRIÈRE<br>LES <span class="green">PANTHÈRES</span>…`,el,'top:1130px;font-size:66px;line-height:1.05');
  s.tb=N('div','c card',`<div style="padding:30px 44px;width:880px"><div class="m" style="font-size:30px;color:#aaa">SÉANCE DE TIRS AU BUT</div><div style="display:flex;justify-content:center;gap:24px;margin-top:24px">${[1,1,1,1,0].map(x=>`<div class="pd" style="width:110px;height:110px;border-radius:50%;background:${x?'#2bd97c':'#ff3b3b'};display:flex;align-items:center;justify-content:center;font-size:66px;font-weight:900;color:#fff">${x?'✓':'✗'}</div>`).join('')}</div></div>`,el,'top:800px');
  s.z=N('div','c tag',`🔇 ON PRÉFÈRE NE PAS EN PARLER`,el,'top:1080px;background:#ff3b3b;color:#fff;font-size:44px');
  sfx(47.35,'boom',1.1);flash(47.35,.35);shake(47.35,12);sfx(48.05,'pop',.8);sfx(48.85,'whoosh2',.4);sfx(50.53,'whoosh',.6);[51.2,51.45,51.7,51.95].forEach(x=>sfx(x,'tick',.8));sfx(52.2,'error',.9);shake(52.2,10);sfx(53.07,'pop',.8);
},(t,s)=>{const ph=t<50.5?0:1;[s.y,s.m,s.h,s.p].forEach(e=>e.style.display=ph?'none':'');[s.tb,s.z].forEach(e=>e.style.display=ph?'':'none');
  stampIn(s.y,t,47.32,-3);mapU(s.m,t,47.9);pop(s.h,t,48.02,{dy:40});pop(s.p,t,48.82,{dy:50,blur:10});
  pop(s.tb,t,50.55,{from:.6,blur:12});s.tb.querySelectorAll('.pd').forEach((e,i)=>{const x=51.2+i*.25+(i==4?.25:0);e.style.transform=`scale(${t<x?0:oB(P(t,x,.3))})`;e.style.opacity=t<x?0:1});
  if(t>52.2&&t<52.5)T(s.tb,{x:Math.sin(t*90)*12,o:1,s:1});pop(s.z,t,52.55,{from:1.8})},{tr:'zoom',col:GJ,ch:C3});

// 17. L'ANNÉE DERNIÈRE — 8 VICTOIRES — QUADRUPLÉ VS GAMBIE
scene(53.69,58.86,(el,s)=>{s.ft=['match2',89,.8];
  s.t=N('div','c tag',`L'ANNÉE DERNIÈRE`,el,'top:380px;background:#fff;color:#111;font-size:48px');
  s.v=N('div','c',`<div style="text-align:center"><div class="h nv" style="font-family:JB;font-size:200px;color:${GJ};line-height:1">0</div><div class="h" style="font-size:56px">VICTOIRES EN ÉLIMINATOIRES</div></div>`,el,'top:620px');
  s.q=N('div','c card',`<div style="padding:26px 40px;width:900px;white-space:normal"><div class="m" style="font-size:28px;color:#ff5c8a">QUADRUPLÉ D'AUBAMEYANG</div><div style="display:flex;justify-content:center;gap:20px;margin:18px 0">${[0,1,2,3].map(()=>`<div class="bl">${BALL(110)}</div>`).join('')}</div><div class="h" style="font-size:50px">CONTRE LA GAMBIE</div></div>`,el,'top:1040px');
  sfx(54.12,'pop',.8);for(let i=0;i<8;i++)sfx(55.0+i*.09,'tick',.6);sfx(55.75,'success',.8);sfx(56.94,'whoosh2',.5);[57.1,57.3,57.5,57.7].forEach(x=>sfx(x,'pop2',.9));sfx(58.38,'impact',.8);
},(t,s)=>{pop(s.t,t,53.95,{dy:-40});pop(s.v,t,54.95,{from:.5,blur:10});s.v.querySelector('.nv').textContent=String(Math.round(8*oC(P(t,55.0,.75))));
  pop(s.q,t,56.85,{dy:80});s.q.querySelectorAll('.bl').forEach((e,i)=>{const x=57.1+i*.2;e.style.transform=`scale(${t<x?0:oB(P(t,x,.3))}) rotate(${(t-x)*200}deg)`})},{tr:'up',col:'#ff5c8a',ch:C3});

// 18. LEMINA À LA 89E VS NIGERIA — PROLONGATION QU'ON AIMERAIT OUBLIER
scene(58.86,64.58,(el,s)=>{s.ft=['match',164];
  s.n=N('div','c',NAME('MARIO LEMINA'),el,'top:420px');
  s.c=N('div','c card',`<div style="display:flex;align-items:center;gap:24px;padding:22px 40px"><span style="width:22px;height:22px;border-radius:50%;background:#ff3b3b;display:inline-block"></span><div class="h mn" style="font-family:JB;font-size:110px">85:00</div></div>`,el,'top:640px');
  s.ng=N('div','c tag',`⚽ CONTRE LE NIGERIA`,el,'top:820px;background:${GV};color:#fff;font-size:46px'.replace('${GV}',GV));
  s.p=N('div','c',`<div class="h" style="font-size:100px;color:#ff3b3b;position:relative">PROLONGATION<i class="st" style="position:absolute;left:-10px;top:50%;height:14px;background:#fff;width:0;border-radius:7px"></i></div><div class="tag del" style="display:inline-block;margin-top:24px;background:#2a2a33;color:#fff;font-size:38px">🗑️ À OUBLIER</div>`,el,'top:1060px');
  sfx(59.54,'swish',.6);for(let i=0;i<6;i++)sfx(60.1+i*.1,'tick',.5);sfx(60.68,'boom',1.1);flash(60.68,.45);shake(60.68,14);sfx(61.9,'pop',.8);sfx(62.98,'alarm',.5);sfx(63.6,'slash',.8);sfx(63.94,'pop2',.8);
},(t,s)=>{slide(s.n,t,59.5,{dx:-700,blur:16});pop(s.c,t,60.0,{dy:40});const mm=Math.min(89,Math.floor(lerp(85,89.4,P(t,60.05,.65))));s.c.querySelector('.mn').textContent=`${mm}:00`;
  if(t>60.68)T(s.c,{s:1+.05*Math.exp(-(t-60.68)*5),o:1});pop(s.ng,t,61.85,{dy:30});pop(s.p,t,62.95,{from:1.8,blur:12});s.p.querySelector('.st').style.width=(oC(P(t,63.6,.25))*104)+'%';
  s.p.querySelector('.del').style.opacity=t>63.9?1:0},{tr:'zoom',col:'#ff3b3b',ch:C3});

// 19. MAIS LE LENDEMAIN, ON PORTAIT ENCORE LE MAILLOT
scene(64.58,67.74,(el,s)=>{s.ft=['jersey',179];
  s.t=N('div','c h',`MAIS LE <span class="gold">LENDEMAIN</span>…`,el,'top:420px;font-size:90px');
  s.m=N('div','c',`<div class="tag" style="background:${GV};color:#fff;font-size:52px">👕 ON PORTAIT ENCORE LE MAILLOT</div>`,el,'top:1100px');
  sfx(64.78,'whoosh2',.5);sfx(66.52,'pop',.9);
},(t,s)=>{pop(s.t,t,64.75,{dy:-50,blur:12});pop(s.m,t,66.48,{from:1.8})},{tr:'left',col:GV,ch:C4});

// 20. QUOI QU'IL ARRIVE, ON RESTE DERRIÈRE LES PANTHÈRES
scene(67.74,70.08,(el,s)=>{s.bg=['s17',193];
  s.q=N('div','c h',`QUOI QU'IL ARRIVE`,el,'top:380px;font-size:84px');
  s.f=N('div','c',`<div style="width:900px;height:506px;border-radius:24px;overflow:hidden;box-shadow:0 40px 100px rgba(0,0,0,.7),0 0 0 4px ${GJ}"><img src="img/p7.jpg" style="width:100%;height:100%;object-fit:cover"></div>`,el,'top:760px');
  s.fl=N('div','c',FLAG(900,30),el,'top:1040px');
  s.r=N('div','c h',`ON RESTE DERRIÈRE<br>LES <span class="green">PANTHÈRES</span>`,el,'top:1200px;font-size:78px;line-height:1.02');
  sfx(67.8,'pop',.6);sfx(68.0,'swish',.5);sfx(69.52,'boom',1);flash(69.52,.3);shake(69.52,10);
},(t,s)=>{pop(s.q,t,67.75,{dy:-40,blur:10});pop(s.f,t,67.95,{from:.6,r:6,blur:12});if(t>68.4)T(s.f,{s:1+.03*(t-68.4),r:Math.sin(t)*1,o:1});
  T(s.fl,{o:t>68.5?1:0,s:1});s.fl.firstChild.style.width=900*oC(P(t,68.5,.6))+'px';pop(s.r,t,69.2,{dy:50,blur:10})},{tr:'zoom',col:GV,ch:C4});

// 21. EN ATTENDANT LA COUPE DU MONDE
scene(70.08,72.88,(el,s)=>{s.ft=['bus',104,.7];
  s.t=N('div','c h',`EN ATTENDANT LE JOUR<br>OÙ ELLES IRONT <span class="gold">ENFIN</span>…`,el,'top:430px;font-size:70px;line-height:1.05');
  s.tr0=N('div','c',TROPHY(240),el,'top:860px');
  s.cm=N('div','c h gold glow',`EN COUPE DU MONDE`,el,'top:1100px;font-size:84px');
  sfx(70.2,'whoosh',.4);sfx(71.82,'riser',.5);sfx(72.3,'shine',.9);sfx(72.48,'impact',.7);
},(t,s)=>{pop(s.t,t,70.3,{dy:-50,blur:12});pop(s.tr0,t,72.0,{from:0,dy:120});if(t>72.4)T(s.tr0,{y:Math.sin(t*3)*8,r:Math.sin(t*2)*3,o:1,s:1});pop(s.cm,t,72.05,{from:1.6,blur:10})},{tr:'zoom',col:GJ,ch:C4});

// 22. UN ENDROIT OÙ TU PEUX LEUR OFFRIR TOUTES LES VICTOIRES
scene(72.88,76.04,(el,s)=>{s.bg=['s12',87];
  s.t=N('div','c h',`IL Y A UN <span class="blue">ENDROIT</span>…`,el,'top:380px;font-size:84px');
  s.f=N('div','c',`<div style="width:900px;height:640px;border-radius:24px;overflow:hidden;box-shadow:0 40px 100px rgba(0,0,0,.7),0 0 0 4px rgba(255,255,255,.2)"><img src="img/p6.jpg" style="width:100%;height:100%;object-fit:cover;object-position:50% 40%"></div>`,el,'top:800px');
  s.v=N('div','c tag',`🏆 TOUTES LES VICTOIRES QU'ELLES MÉRITENT`,el,'top:1180px;background:${GJ};color:#111;font-size:40px'.replace('${GJ}',GJ));
  sfx(73.34,'pop',.7);sfx(73.9,'swish',.5);sfx(74.94,'success',.9);
},(t,s)=>{pop(s.t,t,73.3,{dy:-50,blur:12});pop(s.f,t,73.85,{from:.6,r:-5,blur:12});if(t>74.3)T(s.f,{s:1+.03*(t-74.3),o:1});pop(s.v,t,74.9,{from:1.8})},{tr:'up',col:'#0070d1',ch:C4});

// 23. SUR LA PLAYSTATION — LA CARTE PLAYSTATION
scene(76.04,79.04,(el,s)=>{s.bg=['s12',87];
  s.pd=N('div','c',PAD(560),el,'top:700px');
  s.t=N('div','c h',`SUR LA <span class="blue">PLAYSTATION</span>`,el,'top:420px;font-size:90px');
  s.rays=N('div','c',RAYS,el,'top:860px');
  s.card=N('div','c',PSC(390),el,'top:860px');
  s.lb=N('div','c h blue glow',`CARTE PLAYSTATION`,el,'top:1240px;font-size:86px');
  sfx(76.46,'pop',.9);sfx(77.4,'riser',.6);sfx(78.08,'boom',1.1);sfx(78.12,'shine',.8);flash(78.08,.45);shake(78.08,14);sfx(78.5,'pop',.8);
},(t,s)=>{const ph=t<77.9?0:1;s.pd.style.display=ph?'none':'';[s.rays,s.card,s.lb].forEach(e=>e.style.display=ph?'':'none');
  pop(s.t,t,76.4,{from:1.6,blur:12});pop(s.pd,t,76.45,{from:.3,r:-12});if(t>76.9)T(s.pd,{r:Math.sin(t*10)*4,o:1,s:1});
  T(s.rays,{r:t*25,s:t<78.08?0:oB(P(t,78.08,.4)),o:t>78.08?1:0});pop(s.card,t,78.02,{from:.2,r:-25,blur:16});if(t>78.45)T(s.card,{ry:Math.sin(t*1.8)*16,rx:6,o:1,s:1});pop(s.lb,t,78.46,{from:1.8,blur:10})},{tr:'zoom',col:'#0070d1',ch:C5});

// 24. TU LA RECHARGES SUR TON COMPTE — FIFA — LES PANTHÈRES AU SOMMET
scene(79.04,84.55,(el,s)=>{
  s.ac=N('div','c card',`<div style="width:860px;padding:30px 40px;text-align:left"><div style="display:flex;align-items:center;gap:18px"><div style="width:80px;height:80px;border-radius:50%;background:#0070d1;display:flex;align-items:center;justify-content:center;font-size:44px">🎮</div><div><div class="m" style="font-size:24px;color:#aaa">TON COMPTE PLAYSTATION</div><div class="h" style="font-size:44px">PORTE-MONNAIE</div></div></div><div class="h bal" style="font-family:JB;font-size:110px;margin-top:20px;color:#2bd97c">0 €</div></div>`,el,'top:620px');
  s.rc=N('div','c tag',`✓ RECHARGÉ`,el,'top:880px;background:#2bd97c;color:#04150b;font-size:44px');
  s.fi=N('div','c',`<div style="width:560px;height:300px;border-radius:30px;background:linear-gradient(160deg,#0b3d2e,#14805a 55%,#0b3d2e);display:flex;align-items:center;justify-content:center;gap:26px;box-shadow:0 30px 80px rgba(0,0,0,.6)">${BALL(120)}<div class="h" style="font-size:120px">FIFA</div></div>`,el,'top:560px');
  s.pod=N('div','c',`<div style="display:flex;align-items:flex-end;gap:14px">${[[2,'#9aa0ab',200],[1,GJ,300],[3,'#c47a3a',150]].map(p=>`<div class="pdm" style="width:220px;height:${p[2]}px;background:${p[1]};border-radius:14px 14px 0 0;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;padding-top:14px;color:#111;font-weight:900;font-size:60px">${p[0]==1?`<div style="font-size:30px">GABON</div>`:''}${p[0]}</div>`).join('')}</div>`,el,'top:1080px');
  s.so=N('div','c h',`LES <span class="green">PANTHÈRES</span> AU <span class="rose">SOMMET</span>`,el,'top:1330px;font-size:60px');
  sfx(79.3,'pop',.8);for(let i=0;i<6;i++)sfx(79.7+i*.06,'coin',.35);sfx(80.16,'success',.8);sfx(81.4,'whoosh',.5);sfx(82.71,'popup',1);sfx(82.75,'success',.6);sfx(83.3,'whoosh2',.5);sfx(84.15,'boom',.9);flash(84.15,.25);
},(t,s)=>{const ph=t<81.3?0:1;[s.ac,s.rc].forEach(e=>e.style.display=ph?'none':'');[s.fi,s.pod,s.so].forEach(e=>e.style.display=ph?'':'none');
  pop(s.ac,t,79.1,{dy:80});s.ac.querySelector('.bal').textContent=Math.round(50*oC(P(t,79.7,.5)))+' €';pop(s.rc,t,80.14,{from:2});
  pop(s.fi,t,82.65,{from:.3,r:-10,blur:10});if(t>83.1)T(s.fi,{ry:Math.sin(t*1.8)*10,o:1,s:1});T(s.pod,{o:t>83.2?1:0});s.pod.querySelectorAll('.pdm').forEach((e,i)=>{const k=oB(P(t,83.25+[1,0,2][i]*.15,.4));e.style.transform=`scaleY(${t<83.25?0:k})`;e.style.transformOrigin='50% 100%'});
  pop(s.so,t,84.1,{from:1.8,blur:10})},{tr:'up',col:'#0070d1',ch:C5});

// 25. GTA 6 + TOUS LES JEUX — PLAYSTATION PLUS EN LIGNE — ET BIEN PLUS ENCORE
scene(84.55,91.49,(el,s)=>{
  s.t=N('div','c h',`MAIS AUSSI…`,el,'top:340px;font-size:80px');
  s.g=N('div','c',`<div style="width:520px;height:300px;border-radius:30px;background:linear-gradient(160deg,#ff5c8a,#7a2cff 50%,#ffb347);display:flex;align-items:center;justify-content:center;box-shadow:0 30px 80px rgba(0,0,0,.6)"><div class="h" style="font-size:110px">GTA 6 ✓</div></div>`,el,'top:620px');
  const G=['🏎️','⚽','🧟','🥊','🏀','🐉'];
  s.G=G.map((g,i)=>N('div','c',`<div style="width:150px;height:150px;border-radius:30px;background:hsl(${i*60},55%,32%);display:flex;align-items:center;justify-content:center;font-size:84px;box-shadow:0 16px 40px rgba(0,0,0,.5)" class="em">${g}</div>`,el,`top:${900+Math.floor(i/3)*170}px;left:${370+(i%3)*170}px`));
  s.jx=N('div','c tag',`+ TOUS LES JEUX DE TON CHOIX`,el,'top:1270px;background:#fff;color:#111;font-size:40px');
  s.pp=N('div','c',`<div style="display:flex;flex-direction:column;align-items:center;gap:26px"><div class="card" style="padding:26px 46px;display:flex;align-items:center;gap:22px"><div style="width:90px;height:90px;border-radius:22px;background:#f4c24d;display:flex;align-items:center;justify-content:center;font-size:70px;font-weight:900;color:#111">+</div><div class="h" style="font-size:66px">PLAYSTATION PLUS</div></div>
    <div style="display:flex;gap:30px;align-items:center">${['#0070d1','#2bd97c','#ff5c8a','#f4c24d'].map(c=>`<div class="pl" style="width:140px;height:140px;border-radius:50%;background:${c};display:flex;align-items:center;justify-content:center;font-size:70px"><span class="em">🎮</span></div>`).join('')}</div>
    <div class="tag" style="background:#0070d1;color:#fff;font-size:42px">🌐 JOUER EN LIGNE</div><div class="tag more" style="background:#f4c24d;color:#111;font-size:42px">+ BIEN PLUS ENCORE</div></div>`,el,'top:960px');
  sfx(84.6,'whoosh',.5);sfx(85.99,'popup',1);sfx(86.03,'success',.6);[87.05,87.2,87.33,87.45,87.6,87.8].forEach(x=>sfx(x,'click',.6));sfx(88.0,'whs2',.7);sfx(88.77,'boom',.8);flash(88.77,.25);sfx(89.57,'notif',.8);[89.7,89.82,89.94,90.06].forEach(x=>sfx(x,'pop',.6));sfx(90.55,'pop2',.9);
},(t,s)=>{const ph=t<88.1?0:1;[s.t,s.g,...s.G,s.jx].forEach(e=>e.style.display=ph?'none':'');s.pp.style.display=ph?'':'none';
  pop(s.t,t,84.6,{dy:-50,blur:12});pop(s.g,t,85.95,{from:.3,r:-10});s.G.forEach((e,i)=>{pop(e,t,87.0+i*.14,{from:0,dy:-60});if(t>87.9)T(e,{y:Math.sin(t*2.5+i)*6,o:1,s:1})});pop(s.jx,t,87.0,{dy:40});
  pop(s.pp,t,88.72,{from:.5,blur:14});s.pp.querySelectorAll('.pl').forEach((e,i)=>{const k=P(t,89.7+i*.12,.3);e.style.transform=`scale(${t<89.7+i*.12?0:oB(k)})`});const mo=s.pp.querySelector('.more');mo.style.transform=`scale(${t<90.5?0:oB(P(t,90.5,.35))})`},{tr:'spin',col:'#0070d1',ch:C5});

// 26. POUR L'AVOIR AU GABON, C'EST SIMPLE
scene(91.49,93.19,(el,s)=>{s.bg=['s17',193];
  s.t=N('div','c h',`POUR L'AVOIR<br>AU <span class="green">GABON</span>`,el,'top:520px;font-size:100px;line-height:1');
  s.m=N('div','c',gabonSVG(260,'#2bd97c'),el,'top:850px');
  s.s=N('div','c tag',`C'EST SIMPLE ✓`,el,'top:1100px;background:#2bd97c;color:#04150b;font-size:52px');
  sfx(92.01,'pop',.8);sfx(92.85,'success',.8);
},(t,s)=>{pop(s.t,t,91.52,{dy:-50,blur:12});mapU(s.m,t,91.7);pop(s.s,t,92.8,{from:1.8})},{tr:'zoom',col:GV,ch:C6});

// 27. CONTACTE ARCHANGE THE STORE — LE STORE DE RÉFÉRENCE AU GABON
scene(93.19,97.43,(el,s)=>{s.bg=['s17',193];
  s.t=N('div','c m',`IL TE SUFFIT DE CONTACTER`,el,'top:380px;font-size:40px;color:#2bd97c');
  s.logo=N('div','c',LOGO(780),el,'top:860px');
  s.ln=N('div','c',`<div style="width:760px;height:3px;background:linear-gradient(90deg,transparent,#f4c24d,transparent)"></div>`,el,'top:1080px');
  s.ref=N('div','c m',`LE STORE EN LIGNE DE RÉFÉRENCE AU GABON`,el,'top:1130px;font-size:32px;color:#f4c24d');
  sfx(93.89,'pop',.6);sfx(93.9,'riser',.5);sfx(94.47,'boom',1);sfx(94.5,'shine',.8);flash(94.47,.45);shake(94.47,10);sfx(95.53,'whoosh2',.4);sfx(97.01,'click',.5);
},(t,s)=>{slide(s.t,t,93.5,{dy:-40});const lk=P(t,94.45,.5);T(s.logo,{s:t<94.45?0:lerp(1.6,1,oQ(lk)),o:clamp(lk*3),b:(1-oQ(lk))*24});
  s.ln.firstChild.style.width=760*oC(P(t,95.4,.5))+'px';T(s.ln,{o:1});slide(s.ref,t,95.5,{dy:30})},{tr:'zoom',col:'#f4c24d',ch:C6});

// 28. TU PAIES PAR AIRTEL MONEY — LE TOUR EST JOUÉ
scene(97.43,99.97,(el,s)=>{
  s.ph=N('div','c',phone(560,980,`<div style="position:absolute;inset:0;background:linear-gradient(180deg,#e40000,#8a0000)"></div>
   <div style="position:absolute;top:100px;left:0;right:0;text-align:center">${ico('airtel',120)}<div class="h" style="font-size:56px;margin-top:10px">AIRTEL MONEY</div></div>
   <div style="position:absolute;left:36px;right:36px;top:420px;background:rgba(0,0,0,.25);border-radius:26px;padding:26px;text-align:left"><div class="m" style="font-size:22px;opacity:.8;letter-spacing:.05em">BÉNÉFICIAIRE</div><div style="font-weight:800;font-size:38px">Archange The Store</div><div class="m" style="font-size:22px;opacity:.8;margin-top:14px;letter-spacing:.05em">PAIEMENT</div><div style="font-weight:800;font-size:38px">Carte PlayStation</div></div>
   <div class="st" style="position:absolute;left:36px;right:36px;bottom:90px;height:110px;border-radius:26px;background:#fff;color:#c00000;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:40px">PAYER</div>
   <div class="ok" style="position:absolute;inset:0;background:#0f9d58;display:flex;flex-direction:column;align-items:center;justify-content:center;opacity:0"><div style="width:200px;height:200px;border-radius:50%;background:#fff;color:#0f9d58;font-size:130px;font-weight:900;display:flex;align-items:center;justify-content:center">✓</div><div class="h" style="font-size:60px;margin-top:30px">PAIEMENT<br>RÉUSSI</div></div>`),el,'top:860px');
  s.tq=N('div','c h',`TRANQUILLEMENT`,el,'top:240px;font-size:80px');
  s.j=N('div','tag c',`ET LE TOUR EST JOUÉ ✨`,el,'top:1420px;background:#f4c24d;color:#111;font-size:40px');
  sfx(98.33,'pop',.8);sfx(98.9,'click',.8);sfx(99.2,'success',1);sfx(99.22,'coin',.6);flash(99.2,.3);
},(t,s)=>{T(s.ph,{y:(1-oQ(P(t,97.43,.45)))*500,ry:Math.sin(t*1.5)*8,o:1,s:1});slide(s.tq,t,97.75,{dx:-300});
  const st=s.ph.querySelector('.st');st.style.transform=`scale(${t>98.9&&t<99.05?.93:1})`;st.textContent=t>99.05?'…':'PAYER';
  const ok=s.ph.querySelector('.ok');ok.style.opacity=clamp((t-99.2)/.15);ok.firstChild.style.transform=`scale(${t<99.2?0:oB(P(t,99.2,.35))})`;pop(s.j,t,99.4,{from:2})},{tr:'up',col:'#e40000',ch:C6});

// 29. CARTES APPLE — PLUS DE STOCKAGE SUR TON IPHONE
scene(99.97,104.05,(el,s)=>{s.bg=['s12',87];
  s.t=N('div','c h',`ÉGALEMENT…`,el,'top:340px;font-size:76px');
  s.rays=N('div','c',RAYS,el,'top:700px');
  s.card=N('div','c',appleCard(300),el,'top:700px');
  s.lb=N('div','c h gold',`CARTES APPLE`,el,'top:960px;font-size:96px');
  s.st=N('div','c card',`<div style="width:860px;padding:28px 36px;text-align:left"><div style="display:flex;align-items:center;gap:18px">${ico('icloud',70,'#3693f3')}<div class="h" style="font-size:44px">STOCKAGE iPHONE</div><div class="h sv" style="margin-left:auto;font-size:44px;font-family:JB;color:#ff3b3b">100 %</div></div><div class="bar" style="height:30px;margin-top:16px;border-radius:15px"><i class="fill" style="width:100%;background:#ff3b3b;border-radius:15px"></i></div></div>`,el,'top:1170px');
  sfx(100.0,'whoosh',.4);sfx(101.0,'riser',.5);sfx(101.39,'boom',1);sfx(101.42,'shine',.8);flash(101.39,.4);shake(101.39,12);sfx(102.6,'click',.8);sfx(102.91,'success',.9);
},(t,s)=>{pop(s.t,t,100.1,{dy:-50,blur:12});T(s.rays,{r:t*25,s:t<101.39?0:oB(P(t,101.39,.4)),o:t>101.39?1:0});pop(s.card,t,101.33,{from:.2,r:-25,blur:16});if(t>101.8)T(s.card,{ry:Math.sin(t*1.8)*16,rx:6,o:1,s:1});
  pop(s.lb,t,101.6,{from:1.8,blur:10});pop(s.st,t,102.2,{dy:60});const k=oC(P(t,102.91,.6));const f=s.st.querySelector('.fill'),sv=s.st.querySelector('.sv');f.style.width=lerp(100,25,k)+'%';const g=t>102.91;f.style.background=g?'#2bd97c':'#ff3b3b';sv.textContent=Math.round(lerp(100,25,k))+' %';sv.style.color=g?'#2bd97c':'#ff3b3b'},{tr:'zoom',col:'#f4c24d',ch:C6});

// 30. CONTACTS
scene(104.05,109.36,(el,s)=>{s.bg=['s19',141];
  s.e=N('div','c h',`ENVOIE-NOUS<br>UN <span class="green">MESSAGE</span>`,el,'top:360px;font-size:100px;line-height:1');
  s.wa=N('div','c card',`<div style="display:flex;align-items:center;gap:30px;padding:36px 46px;width:940px"><div style="width:150px;height:150px;border-radius:40px;background:#25D366;display:flex;align-items:center;justify-content:center">${ico('whatsapp',100)}</div><div style="text-align:left"><div class="m" style="font-size:28px;color:#25D366">WHATSAPP</div><div class="h num" style="font-size:72px;font-family:JB;letter-spacing:-.03em"></div></div></div>`,el,'top:760px');
  s.ig=N('div','c card',`<div style="display:flex;align-items:center;gap:30px;padding:36px 46px;width:940px"><div style="width:150px;height:150px;border-radius:40px;background:radial-gradient(circle at 30% 107%,#fdf497 0%,#fd5949 45%,#d6249f 60%,#285AEB 90%);display:flex;align-items:center;justify-content:center">${ico('instagram',96)}</div><div style="text-align:left"><div class="m" style="font-size:28px;color:#ff5c8a">INSTAGRAM</div><div class="h" style="font-size:60px;text-transform:none">@archangethestore_</div></div></div>`,el,'top:1060px');
  s.sc=N('div','tag c',`📲 LE NUMÉRO EST À L'ÉCRAN`,el,'top:1290px;background:rgba(37,211,102,.18);color:#7dffb0');
  s.pc=N('div','tag c',`🎁 POUR TE PROCURER TA CARTE`,el,'top:1420px;background:#f4c24d;color:#111;font-size:38px');
  sfx(105.21,'notif',.9);for(let i=0;i<14;i++)sfx(105.3+i*.06,'key',.3);sfx(105.91,'pop2',.5);sfx(107.9,'pop',.9);sfx(108.44,'popup',.8);
},(t,s)=>{pop(s.e,t,104.1,{dy:-60,blur:12});pop(s.wa,t,105.12,{dx:-700,from:.9,blur:10});
  const num='+33 7 51 23 78 53';s.wa.querySelector('.num').textContent=num.slice(0,Math.floor(clamp((t-105.3)/.85)*num.length))||' ';
  pop(s.ig,t,107.85,{dx:700,from:.9,blur:10});pop(s.sc,t,105.9,{dy:30});pop(s.pc,t,108.4,{dy:30})},{tr:'zoom',col:'#25D366',ch:C7});

// 31. ET TOI, QUEL MATCH DES PANTHÈRES T'A LE PLUS MARQUÉ ? — FIN
scene(109.36,115.0,(el,s)=>{s.ft=['dance',269,.9,120];
  s.t=N('div','c h',`ET TOI ?`,el,'top:400px;font-size:110px');
  s.q=N('div','c h',`QUEL MATCH DES <span class="green">PANTHÈRES</span><br>T'A LE PLUS <span class="rose">MARQUÉ</span> ?`,el,'top:620px;font-size:70px;line-height:1.05');
  s.cm=N('div','c card',`<div style="width:900px;padding:30px 36px;text-align:left;white-space:normal;background:rgba(10,10,14,.75);border-radius:36px"><div class="m" style="font-size:24px;color:#888">COMMENTAIRES</div>
    <div style="display:flex;align-items:center;gap:20px;margin-top:22px"><div style="width:90px;height:90px;border-radius:50%;background:#2a2a33;display:flex;align-items:center;justify-content:center;font-size:50px">👤</div>
    <div style="flex:1;background:rgba(255,255,255,.08);border-radius:40px;padding:20px 28px;font-weight:800;font-size:40px"><span class="ty" style="color:#5aa9ff"></span><span class="cu" style="color:#5aa9ff">|</span></div></div></div>`,el,'top:1020px');
  s.end=N('div','c',`<div style="background:rgba(5,5,6,.82);padding:60px 70px;border-radius:40px">${LOGO(600)}<div class="m" style="font-size:30px;margin-top:30px;color:#25D366">WHATSAPP · +33 7 51 23 78 53</div><div class="m" style="font-size:30px;margin-top:10px;color:#ff5c8a;text-transform:none">IG · @archangethestore_</div></div>`,el,'top:860px');
  sfx(109.5,'impact',.7);sfx(110.1,'whoosh2',.6);sfx(111.56,'pop',.8);for(let i=0;i<12;i++)sfx(112.2+i*.07,'key',.35);sfx(112.52,'notif',.9);sfx(113.25,'boom',.9);sfx(113.29,'shine',.6);flash(113.25,.4);
},(t,s)=>{
  const ph=t<113.2?0:1;[s.t,s.q,s.cm].forEach(e=>e.style.display=ph==0?'':'none');s.end.style.display=ph==1?'':'none';
  stampIn(s.t,t,109.45,-4);pop(s.q,t,110.1,{dy:50,blur:12});
  pop(s.cm,t,112.1,{dy:120,from:.9});const tx='Le quadruplé contre la Gambie ⚽';s.cm.querySelector('.ty').textContent=tx.slice(0,Math.floor(clamp((t-112.25)/.85)*tx.length));s.cm.querySelector('.cu').style.opacity=Math.floor(t*3)%2;
  pop(s.end,t,113.25,{from:.5,blur:18});
},{tr:'zoom',col:GV,ch:C8});
