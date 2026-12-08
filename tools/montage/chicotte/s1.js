window.PEND=[];
function stampIn(e,t,t0,r=-8){T(e,{s:t<t0?0:lerp(2.4,1,oB(P(t,t0,.28))),r,o:t<t0?0:clamp(P(t,t0,.12)*3)})}
const CLOCK=(w,col='#f4c24d')=>`<svg viewBox="-110 -110 220 220" width="${w}"><circle r="100" fill="#121218" stroke="${col}" stroke-width="8"/>${[...Array(12)].map((_,i)=>`<line x1="0" y1="-86" x2="0" y2="${i%3?-78:-70}" stroke="#fff" stroke-width="${i%3?3:6}" transform="rotate(${i*30})"/>`).join('')}<line class="hh" x1="0" y1="10" x2="0" y2="-48" stroke="#fff" stroke-width="9" stroke-linecap="round"/><line class="mm" x1="0" y1="14" x2="0" y2="-74" stroke="${col}" stroke-width="5" stroke-linecap="round"/><circle r="8" fill="${col}"/></svg>`;
function setClock(e,h,m){e.querySelector('.hh').setAttribute('transform',`rotate(${(h%12)*30+m*.5})`);e.querySelector('.mm').setAttribute('transform',`rotate(${m*6})`)}
function clockTo(e,t,ta,tb,h0,m0,h1,m1){const k=ioC(P(t,ta,tb-ta));const tot=lerp(h0*60+m0,h1*60+m1,k);setClock(e,Math.floor(tot/60),tot%60);return tot}
const hhmm=tot=>`${String(Math.floor(tot/60)%24).padStart(2,'0')}:${String(Math.floor(tot%60)).padStart(2,'0')}`;
const SIGN=(n,col='#ff3b3b')=>`<div class="tag" style="background:${col};color:#fff;font-size:36px">⚠️ SIGNE N°${n}</div>`;
// belt svg: strap + buckle
const BELT=`<svg viewBox="0 0 900 140" width="900"><defs><linearGradient id="lb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6b3f1f"/><stop offset=".5" stop-color="#4a2a12"/><stop offset="1" stop-color="#2e190a"/></linearGradient></defs>
<g class="strap"><rect x="0" y="40" width="900" height="60" rx="10" fill="url(#lb)"/>${[...Array(5)].map((_,i)=>`<circle cx="${560+i*60}" cy="70" r="7" fill="#1a0e05"/>`).join('')}<line x1="0" y1="50" x2="900" y2="50" stroke="#8a5a32" stroke-width="2" stroke-dasharray="10 8"/><line x1="0" y1="90" x2="900" y2="90" stroke="#8a5a32" stroke-width="2" stroke-dasharray="10 8"/></g>
<rect x="-20" y="20" width="80" height="100" rx="14" fill="none" stroke="#e8c66a" stroke-width="14"/><line x1="20" y1="30" x2="20" y2="110" stroke="#e8c66a" stroke-width="10"/></svg>`;
// target svg
const TARGET=w=>`<svg viewBox="-100 -100 200 200" width="${w}">${[95,75,55,35,15].map((r,i)=>`<circle r="${r}" fill="${i%2?'#fff':'#ff3b3b'}"/>`).join('')}</svg>`;
// TV svg
const TV=(w,inner)=>`<div style="width:${w}px;height:${w*.62}px;border-radius:30px;background:#0b0b10;border:14px solid #22222b;box-shadow:0 30px 80px rgba(0,0,0,.6);position:relative;overflow:hidden">${inner}</div>`;

// 1. AU GABON, DES PARENTS QUI BASTONNAIENT… COMME DES ENNEMIS
scene(0,4.35,(el,s)=>{s.bg=['s2',132];
  s.k=N('div','c m',`<span style="color:#2bd97c">●</span> AU GABON · À L'ÉPOQUE`,el,'top:400px;font-size:38px;color:#bbb');
  s.map=N('div','c',gabonSVG(260),el,'top:620px');
  s.t=N('div','c h',`DES PARENTS QUI<br><span class="red">BASTONNAIENT</span>`,el,'top:930px;font-size:100px;line-height:1.0');
  s.en=N('div','c tag',`⚔️ COMME DES ENNEMIS`,el,'top:1160px;background:#ff3b3b;color:#fff;font-size:52px;border:4px solid #fff');
  sfx(.03,'boom',.9);sfx(.14,'pop',.7);sfx(1.94,'impact',1);shake(1.94,12);flash(1.94,.25);sfx(3.86,'stamp',1);shake(3.86,10);
},(t,s)=>{
  slide(s.k,t,0,{dy:-40});s.map.querySelector('.gline').style.strokeDashoffset=1000*(1-oC(P(t,.05,1)));s.map.querySelector('.gfill').style.opacity=oC(P(t,.4,.5));
  const pr=s.map.querySelector('.ring');const pk=(t*1.5)%1;pr.setAttribute('r',16+40*pk);pr.style.opacity=1-pk;T(s.map,{ry:Math.sin(t*1.4)*14,rx:10,o:1,s:lerp(.7,1,oB(P(t,.05,.5)))});
  pop(s.t,t,1.9,{from:2,blur:16});stampIn(s.en,t,3.84,-6);
},{tr:'zoom',col:'#ff3b3b',ch:"01 · L'ÉPOQUE",wh:false});

// 2. SI TU AS GRANDI ICI, TU CONNAIS LES SIGNES
scene(4.35,7.1,(el,s)=>{
  s.t=N('div','c h',`SI TU AS GRANDI <span class="green">ICI</span>…`,el,'top:480px;font-size:90px');
  s.S=[0,1,2].map(i=>N('div','c',`<svg viewBox="-60 -55 120 110" width="240"><path d="M0 -50 L55 45 L-55 45Z" fill="#f4c24d" stroke="#111" stroke-width="6" stroke-linejoin="round"/><text x="0" y="34" text-anchor="middle" font-size="64" font-weight="900" fill="#111" font-family="IT">!</text></svg>`,el,`top:880px;left:${240+i*300}px`));
  s.l=N('div','c h gold',`TU CONNAIS LES SIGNES`,el,'top:1140px;font-size:80px');
  sfx(4.4,'whoosh2',.5);[5.94,6.32,6.6].forEach(x=>sfx(x,'alarm',.35));sfx(6.74,'impact',.8);
},(t,s)=>{pop(s.t,t,4.4,{dy:-60,blur:12});s.S.forEach((e,i)=>{pop(e,t,[5.94,6.32,6.6][i],{from:0,dy:-80,r:i%2?10:-10});if(t>6.9)T(e,{r:Math.sin(t*6+i)*4,o:1,s:1})});pop(s.l,t,6.72,{dy:50,blur:10})},{tr:'up',col:'#f4c24d',ch:'02 · LES SIGNES'});

// 3. QUAND MAMAN T'APPELLE PAR TON NOM DE FAMILLE — C'EST FINI
scene(7.1,12.55,(el,s)=>{
  s.sg=N('div','c',SIGN(1),el,'top:360px');
  s.t=N('div','c h',`QUAND <span class="rose">MAMAN</span> T'APPELLE…`,el,'top:520px;font-size:84px');
  s.bu=N('div','c',`<div style="width:900px;display:flex;justify-content:center">${bubble('🗣️ PAR TON <b style="color:#ffd1d1">NOM DE FAMILLE</b> !!','l','#d6243a')}</div>`,el,'top:780px');
  s.pr=N('div','c card',`<div style="display:flex;align-items:center;gap:22px;padding:22px 40px"><div class="h" style="font-size:58px;color:#aaa">TON PRÉNOM</div></div>`,el,'top:1010px');
  s.x=N('div','c',xmark(140),el,'top:1010px;left:870px');
  s.fin=N('div','c h red glow',`C'EST FINI.`,el,'top:1200px;font-size:140px');
  sfx(7.15,'whoosh',.5);sfx(8.8,'impact',1);shake(8.8,14);flash(8.8,.2);sfx(10.42,'pop',.8);sfx(10.6,'error',.6);sfx(11.1,'riser',.5);sfx(12.26,'boom',1.1);shake(12.26,16);flash(12.26,.35);
},(t,s)=>{pop(s.sg,t,7.15,{from:0});pop(s.t,t,7.4,{dy:50,blur:12});pop(s.bu,t,8.78,{from:.3,r:-6});if(t>9.2)T(s.bu,{x:Math.sin(t*40)*3,o:1,s:1});
  pop(s.pr,t,10.38,{dy:60});drawX(s.x,t,10.6);pop(s.fin,t,12.22,{from:2.6,blur:18})},{tr:'zoom',col:'#ff3b3b',ch:'02 · LES SIGNES'});

// 4. LA CEINTURE DE PAPA QUI SORT… LENTEMENT… COMME UNE ÉPÉE
scene(12.55,16.5,(el,s)=>{s.bg=['s11',69];
  s.sg=N('div','c',SIGN(2),el,'top:360px');
  s.t=N('div','c h',`LA <span class="gold">CEINTURE</span> DE PAPA`,el,'top:520px;font-size:90px');
  s.be=N('div','c',`<div style="width:900px;overflow:hidden;padding:20px 0">${BELT}</div>`,el,'top:820px');
  s.sl=N('div','c h',`LENTEMENT…`,el,'top:1030px;font-size:80px;color:#ccc;letter-spacing:.2em');
  s.ep=N('div','c h gold glow',`COMME UNE ÉPÉE ⚔️`,el,'top:1200px;font-size:90px');
  sfx(12.6,'whoosh2',.5);sfx(13.82,'whs1',.7);sfx(15.0,'whs3',.6);sfx(16.08,'slash',1.1);sfx(16.1,'shine',.9);flash(16.08,.3);
},(t,s)=>{pop(s.sg,t,12.6,{from:0});pop(s.t,t,12.78,{dy:50,blur:12});
  const k=t<13.82?0:Math.min(1,P(t,13.82,2.2)*P(t,13.82,2.2)*.6+P(t,13.82,2.2)*.4);const st=s.be.querySelector('.strap');st.setAttribute('transform',`translate(${lerp(900,0,k)} 0)`);T(s.be,{o:t>13.6?1:0,s:1});
  pop(s.sl,t,14.98,{d:.8});pop(s.ep,t,16.06,{from:2,blur:14});if(t>16.08)T(s.be,{r:-8*oB(P(t,16.08,.3)),o:1,s:1})},{tr:'left',col:'#e8c66a',ch:'02 · LES SIGNES'});

// 5. LA SANDALE QUI TRAVERSE LE SALON — NE RATE JAMAIS SA CIBLE
scene(16.5,22.3,(el,s)=>{
  s.sg=N('div','c',SIGN(3),el,'top:360px');
  s.t=N('div','c h',`LA <span class="blue">SANDALE</span>`,el,'top:500px;font-size:100px');
  s.sd=N('div','c em','🩴',el,'top:780px;font-size:200px');
  s.ln=N('div','c',`${[...Array(6)].map((_,i)=>`<i style="position:absolute;left:${-420+i*12}px;top:${-60+i*24}px;width:${260-i*20}px;height:6px;border-radius:3px;background:#5aa9ff;opacity:.7;display:block"></i>`).join('')}`,el,'top:780px');
  s.sp=N('div','c card',`<div style="width:820px;padding:24px 36px;text-align:left"><div style="display:flex;justify-content:space-between;align-items:baseline"><div class="m" style="font-size:28px;color:#bbb">VITESSE</div><div class="h kv" style="font-size:76px;font-family:JB;color:#5aa9ff">0 km/h</div></div><div class="bar" style="height:30px;margin-top:14px;border-radius:15px"><i class="fill" style="width:0;background:linear-gradient(90deg,#5aa9ff,#ff3b3b);border-radius:15px"></i></div></div>`,el,'top:1020px');
  s.fb=N('div','c tag',`⚽ PLUS RAPIDE QU'UN FOOTBALLEUR`,el,'top:1180px;background:#fff;color:#111;font-size:38px');
  s.tg=N('div','c',TARGET(380),el,'top:900px');
  s.sd2=N('div','c em','🩴',el,'top:900px;font-size:150px');
  s.ci=N('div','c h red',`🎯 NE RATE JAMAIS`,el,'top:1200px;font-size:84px');
  sfx(16.55,'whoosh',.5);sfx(17.52,'swish',1.2);sfx(17.6,'whs2',.8);sfx(18.66,'riser',.4);sfx(19.54,'pop',.8);sfx(21.12,'whoosh2',.8);sfx(21.9,'thud',1.1);sfx(21.9,'impact',.9);shake(21.9,14);flash(21.9,.25);
},(t,s)=>{pop(s.sg,t,16.55,{from:0});pop(s.t,t,16.75,{dy:50,blur:12});
  const ph=t<20.74?0:1;[s.sd,s.ln,s.sp,s.fb].forEach(e=>e.style.display=ph?'none':'');[s.tg,s.sd2,s.ci].forEach(e=>e.style.display=ph?'':'none');
  const fk=P(t,17.52,.5);T(s.sd,{x:lerp(-700,0,oC(fk)),r:t<18.1?fk*720:Math.sin(t*20)*6,o:t>17.5?1:0,s:1});T(s.ln,{o:t>17.6&&t<18.4?1:0,x:lerp(-300,0,oC(fk))});
  pop(s.sp,t,18.6,{dy:60});const v=oC(P(t,18.66,.9));s.sp.querySelector('.fill').style.width=(v*100)+'%';s.sp.querySelector('.kv').textContent=Math.round(v*180)+' km/h';pop(s.fb,t,19.52,{dy:40});
  pop(s.tg,t,20.78,{from:.3});const hk=P(t,21.3,.6);T(s.sd2,{x:lerp(-700,0,oC(hk)),y:lerp(-400,0,oC(hk)),r:hk*900,o:t>21.3?1:0,s:t>21.9?1+.2*Math.sin(P(t,21.9,.3)*Math.PI):1});T(s.tg,{s:t>21.9?1+.06*Math.sin(P(t,21.9,.3)*Math.PI*3):1,o:t>20.78?1:0});
  pop(s.ci,t,21.88,{from:2})},{tr:'zoom',col:'#5aa9ff',ch:'02 · LES SIGNES'});

// 6. LA PHRASE LA PLUS TERRIFIANTE — « ATTENDS SEULEMENT QUE TON PÈRE RENTRE »
scene(22.3,26.95,(el,s)=>{
  s.t=N('div','c h',`LA PHRASE LA PLUS<br><span class="red">TERRIFIANTE</span> 😨`,el,'top:500px;font-size:92px;line-height:1.02');
  s.q=N('div','c card',`<div style="width:900px;padding:44px 50px;white-space:normal;text-align:left"><div class="h" style="font-size:120px;color:#ff3b3b;line-height:.6">“</div><div class="h qq" style="font-size:78px;line-height:1.08;text-transform:none"></div></div>`,el,'top:1000px');
  sfx(22.35,'whoosh',.5);sfx(24.22,'impact',.9);shake(24.22,8);for(let i=0;i<14;i++)sfx(25.18+i*.1,'key',.35);sfx(26.37,'boom',1.1);shake(26.37,16);flash(26.37,.3);sfx(26.4,'glitch',.6);
},(t,s)=>{pop(s.t,t,22.35,{dy:-50,blur:12});if(t>24.22)T(s.t,{x:Math.sin(t*50)*(t<24.6?6:0),o:1,s:1});pop(s.q,t,24.9,{dy:80});
  const full='Attends seulement que ton père rentre.';s.q.querySelector('.qq').textContent=full.slice(0,Math.floor(clamp((t-25.18)/1.5)*full.length));s.q.querySelector('.qq').style.color=t>26.37?'#ff3b3b':'#fff'},{tr:'down',col:'#ff3b3b',ch:'03 · LA PHRASE'});

// 7. TOUTE LA JOURNÉE TU ATTENDS — CHAQUE BRUIT DE VOITURE
scene(26.95,30.85,(el,s)=>{s.bg=['s9',196];
  s.t=N('div','c h',`TOUTE LA <span class="gold">JOURNÉE</span>…`,el,'top:420px;font-size:90px');
  s.ck=N('div','c',CLOCK(340),el,'top:740px');
  s.dg=N('div','c h',`<span class="dgt" style="font-family:JB;color:#f4c24d">09:00</span>`,el,'top:980px;font-size:90px');
  s.car=N('div','c em','🚗',el,'top:1170px;font-size:160px');
  s.fr=N('div','c tag',`🥶 FRISSONS`,el,'top:1340px;background:#5aa9ff;color:#06121f;font-size:50px');
  sfx(27.0,'whoosh2',.5);for(let i=0;i<10;i++)sfx(27.2+i*.13,'tick',.45);sfx(29.71,'whs1',.9);sfx(30.33,'impact',.9);shake(30.33,12);
},(t,s)=>{pop(s.t,t,27.05,{dy:-50,blur:12});pop(s.ck,t,27.1,{from:.5});const tot=clockTo(s.ck,t,27.2,29.0,9,0,18,30);s.dg.querySelector('.dgt').textContent=hhmm(tot);pop(s.dg,t,27.2,{from:.6});
  T(s.car,{x:lerp(700,-40,oC(P(t,29.3,.7))),o:t>29.3?1:0,s:1});pop(s.fr,t,30.3,{from:2});if(t>30.33)T(s.fr,{x:Math.sin(t*60)*5,o:1,s:1})},{tr:'left',col:'#f4c24d',ch:'03 · LA PHRASE'});

// 8. DES ONCLES SPÉCIALISÉS DANS LA BASTILLE
scene(30.85,34.2,(el,s)=>{
  s.t=N('div','c h',`IL Y AVAIT MÊME<br>DES <span class="gold">ONCLES</span>…`,el,'top:470px;font-size:90px;line-height:1.02');
  s.dp=N('div','c',`<div style="width:820px;background:#f4ecd8;color:#2a1c0a;border-radius:20px;padding:40px 46px;border:10px double #b08a3e;box-shadow:0 30px 80px rgba(0,0,0,.6);text-align:center;white-space:normal"><div class="m" style="font-size:26px;color:#8a6a2e">DIPLÔME OFFICIEUX</div><div class="h" style="font-size:66px;margin-top:14px">SPÉCIALISTE EN BASTONNADE</div><div style="font-size:30px;margin-top:14px;font-weight:600;color:#5a4420">décerné à : Tonton 🎖️</div></div>`,el,'top:960px');
  s.st=N('div','c tag',`CERTIFIÉ`,el,'top:1130px;left:780px;background:transparent;color:#d6243a;border:6px solid #d6243a;font-size:52px');
  sfx(30.9,'whoosh',.5);sfx(32.3,'paper',.9);sfx(33.61,'stamp',1.1);shake(33.61,10);
},(t,s)=>{pop(s.t,t,30.95,{dy:-50,blur:12});pop(s.dp,t,32.25,{from:.4,r:-8,dy:120});if(t>32.8)T(s.dp,{r:Math.sin(t*1.5)*2,o:1,s:1});stampIn(s.st,t,33.58,-14)},{tr:'up',col:'#e8c66a',ch:'03 · LA PHRASE'});

// 9. AUJOURD'HUI ON EN RIGOLE — MAIS À L'ÉPOQUE…
scene(34.2,39.2,(el,s)=>{
  s.t=N('div','c h',`AUJOURD'HUI…`,el,'top:460px;font-size:96px');
  s.lol=N('div','c em','😂',el,'top:720px;font-size:240px');
  s.rg=N('div','c h green',`ON EN RIGOLE`,el,'top:960px;font-size:96px');
  s.ep=N('div','c',`<div style="width:860px;padding:34px 40px;border-radius:24px;background:linear-gradient(160deg,#5a4630,#2a2016);border:2px solid #8a6a40;filter:sepia(.4);white-space:normal"><div class="m" style="font-size:28px;color:#d8c09a">MAIS À L'ÉPOQUE…</div><div class="h" style="font-size:62px;margin-top:12px;color:#f4e2c0">ON ÉTAIT LEURS <span style="color:#ff6b5a">ENNEMIS</span> ?</div><div class="em" style="font-size:90px;margin-top:10px">🤔</div></div>`,el,'top:1080px');
  sfx(34.25,'whoosh2',.5);sfx(35.15,'pop',.9);sfx(35.71,'whs3',.7);sfx(38.77,'impact',.8);
},(t,s)=>{pop(s.t,t,34.3,{dy:-50,blur:12});pop(s.lol,t,35.1,{from:0,r:-20});if(t>35.5)T(s.lol,{r:Math.sin(t*12)*8,y:Math.abs(Math.sin(t*8))*-20,o:1,s:1});pop(s.rg,t,35.13,{dy:40});
  const ph=t>35.8;if(ph){T(s.lol,{o:0});T(s.rg,{o:0})}T(s.t,{o:ph?0:t>34.3?1:0,s:1});pop(s.ep,t,35.82,{from:.5,blur:12});s.ep.style.top=ph?'860px':'1080px'},{tr:'zoom',col:'#2bd97c',ch:"04 · AUJOURD'HUI"});

// 10. LA GÉNÉRATION QUI A SURVÉCU À LA CHICOTTE
scene(39.2,46.35,(el,s)=>{
  s.t=N('div','c h',`LA GÉNÉRATION QUI A<br><span class="gold">SURVÉCU</span> À LA CHICOTTE`,el,'top:430px;font-size:76px;line-height:1.04');
  s.md=N('div','c',`<div style="display:flex;flex-direction:column;align-items:center"><div class="em" style="font-size:200px">🏅</div><div class="tag" style="background:#f4c24d;color:#111;font-size:40px;margin-top:6px">SURVIVANT CERTIFIÉ</div></div>`,el,'top:760px');
  const L=[['ON A GRANDI',43.35],['ON TRAVAILLE',44.07],['ON SE FAIT PLAISIR',45.95]];
  s.L=L.map((l,i)=>{const e=N('div','c card',`<div style="display:flex;align-items:center;gap:24px;padding:20px 36px;width:780px"><span class="h" style="font-size:56px;color:#2bd97c">✓</span><span class="h" style="font-size:54px">${l[0]}</span></div>`,el,`top:${1040+i*150}px`);e._t=l[1];return e});
  sfx(39.25,'whoosh',.5);sfx(41.79,'riser',.4);sfx(42.31,'success',.9);sfx(42.35,'shine',.8);L.forEach(l=>sfx(l[1],'pop',.9));
},(t,s)=>{pop(s.t,t,40.85,{dy:-50,blur:12});pop(s.md,t,42.3,{from:0,r:-20});if(t>42.8)T(s.md,{r:Math.sin(t*2)*5,o:1,s:1});s.L.forEach((e,i)=>pop(e,t,e._t-.05,{dx:i%2?-300:300,blur:10}))},{tr:'up',col:'#f4c24d',ch:"04 · AUJOURD'HUI"});

// 11. GTA 6 TOUTE LA NUIT — PERSONNE N'ÉTEINT LA TÉLÉ
scene(46.35,50.55,(el,s)=>{s.bg=['s5',78];
  s.t=N('div','c h',`JOUER À <span class="rose">GTA 6</span>`,el,'top:420px;font-size:104px');
  s.tv=N('div','c',TV(800,`<div style="position:absolute;inset:0;background:linear-gradient(160deg,#ff5c8a,#7a2cff 50%,#ffb347)"></div><div class="h" style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);font-size:150px;color:#fff;text-shadow:0 10px 40px rgba(0,0,0,.5)">GTA 6</div><div class="m" style="position:absolute;right:20px;top:16px;font-size:30px;color:#fff" class="nc">03:12</div><div class="off" style="position:absolute;inset:0;background:#000;opacity:0"></div>`),el,'top:800px');
  s.pad=N('div','c em','🎮',el,'top:1100px;font-size:140px');
  s.nt=N('div','c tag',`🌙 TOUTE LA NUIT`,el,'top:1250px;background:#7a2cff;color:#fff;font-size:44px');
  s.no=N('div','c card',`<div style="display:flex;align-items:center;gap:20px;padding:20px 34px"><span class="em" style="font-size:64px">📺</span><div class="h" style="font-size:46px">PERSONNE POUR <span class="red">ÉTEINDRE</span> LA TÉLÉ</div></div>`,el,'top:1250px');
  sfx(46.4,'whoosh',.5);sfx(47.25,'boom',.9);flash(47.25,.25);sfx(48.11,'pop',.8);sfx(49.77,'click',1);sfx(49.9,'error',.5);sfx(50.15,'success',.7);
},(t,s)=>{pop(s.t,t,46.45,{dy:-50,blur:12});pop(s.tv,t,47.2,{from:.5,blur:12});pop(s.pad,t,47.6,{from:0});if(t>48)T(s.pad,{r:Math.sin(t*10)*8,o:1,s:1});
  pop(s.nt,t,48.08,{dy:40});if(t>49.6)T(s.nt,{o:0});pop(s.no,t,49.7,{from:2});s.tv.querySelector('.off').style.opacity=t>49.77&&t<50.0?.85:0},{tr:'zoom',col:'#ff5c8a',ch:"04 · AUJOURD'HUI"});

// 12. SI TU NE LE SAIS PAS — LA CARTE PLAYSTATION
scene(50.55,53.85,(el,s)=>{s.bg=['s12',87];
  s.t=N('div','c h',`SI TU NE LE SAIS PAS…`,el,'top:380px;font-size:80px');
  s.rays=N('div','c',`<svg viewBox="-300 -300 600 600" width="950">${[...Array(16)].map((_,i)=>`<path d="M0 0 L${Math.cos(i*Math.PI/8-.08)*300} ${Math.sin(i*Math.PI/8-.08)*300} L${Math.cos(i*Math.PI/8+.08)*300} ${Math.sin(i*Math.PI/8+.08)*300}Z" fill="#fff" opacity=".12"/>`).join('')}</svg>`,el,'top:860px');
  s.card=N('div','c',`<div style="width:390px;height:545px;border-radius:26px;overflow:hidden;box-shadow:0 40px 100px rgba(0,0,0,.7),0 0 0 3px rgba(255,255,255,.15)"><img src="img/ps.jpg" style="width:100%;height:100%;object-fit:cover"></div>`,el,'top:860px');
  s.lb=N('div','c h blue',`CARTE PLAYSTATION`,el,'top:1240px;font-size:86px');
  sfx(51.39,'whoosh2',.6);sfx(51.6,'riser',.7);sfx(52.64,'boom',1.1);sfx(52.68,'shine',.8);flash(52.64,.45);shake(52.64,14);sfx(53.24,'pop',.8);
},(t,s)=>{pop(s.t,t,51.37,{dy:-50,blur:12});T(s.rays,{r:t*25,s:t<52.64?0:oB(P(t,52.64,.4)),o:t>52.64?1:0});
  pop(s.card,t,52.58,{from:.2,r:-25,blur:16});if(t>53.0)T(s.card,{ry:Math.sin(t*1.8)*16,rx:6,o:1,s:1});pop(s.lb,t,53.22,{from:1.8,blur:10})},{tr:'zoom',col:'#0070d1',ch:'05 · LA CARTE PLAYSTATION'});

// 13. GTA 6 + TOUS LES JEUX — PLAYSTATION PLUS EN LIGNE AVEC TES AMIS
scene(53.85,60.84,(el,s)=>{
  s.t=N('div','c h',`TU PEUX ACHETER…`,el,'top:340px;font-size:80px');
  s.g=N('div','c',`<div style="width:520px;height:300px;border-radius:30px;background:linear-gradient(160deg,#ff5c8a,#7a2cff 50%,#ffb347);display:flex;align-items:center;justify-content:center;box-shadow:0 30px 80px rgba(0,0,0,.6)"><div class="h" style="font-size:110px">GTA 6 ✓</div></div>`,el,'top:620px');
  const G=['🏎️','⚽','🧟','🥊','🏀','🐉'];
  s.G=G.map((g,i)=>N('div','c',`<div style="width:150px;height:150px;border-radius:30px;background:hsl(${i*60},55%,32%);display:flex;align-items:center;justify-content:center;font-size:84px;box-shadow:0 16px 40px rgba(0,0,0,.5)" class="em">${g}</div>`,el,`top:${900+Math.floor(i/3)*170}px;left:${370+(i%3)*170}px`));
  s.jx=N('div','c tag',`+ TOUS LES JEUX DE TON CHOIX`,el,'top:1270px;background:#fff;color:#111;font-size:40px');
  s.pp=N('div','c',`<div style="display:flex;flex-direction:column;align-items:center;gap:26px"><div class="card" style="padding:26px 46px;display:flex;align-items:center;gap:22px"><div style="width:90px;height:90px;border-radius:22px;background:#f4c24d;display:flex;align-items:center;justify-content:center;font-size:70px;font-weight:900;color:#111">+</div><div class="h" style="font-size:66px">PLAYSTATION PLUS</div></div>
    <div style="display:flex;gap:30px;align-items:center">${['🎮','🎮','🎮','🎮'].map((e,i)=>`<div class="pl" style="width:140px;height:140px;border-radius:50%;background:${['#0070d1','#2bd97c','#ff5c8a','#f4c24d'][i]};display:flex;align-items:center;justify-content:center;font-size:70px" ><span class="em">${e}</span></div>`).join('')}</div>
    <div class="tag" style="background:#0070d1;color:#fff;font-size:42px">🌐 EN LIGNE AVEC TES AMIS</div></div>`,el,'top:960px');
  sfx(53.9,'whoosh',.5);sfx(55.2,'popup',1);sfx(55.25,'success',.6);[56.06,56.2,56.34,56.46,56.6,56.82].forEach(x=>sfx(x,'click',.6));sfx(57.16,'whs2',.7);sfx(58.7,'boom',.8);flash(58.7,.25);sfx(59.66,'notif',.8);[59.8,59.92,60.14,60.3].forEach(x=>sfx(x,'pop',.6));
},(t,s)=>{
  const ph=t<57.4?0:1;[s.t,s.g,...s.G,s.jx].forEach(e=>e.style.display=ph?'none':'');s.pp.style.display=ph?'':'none';
  pop(s.t,t,54.7,{dy:-50,blur:12});pop(s.g,t,55.15,{from:.3,r:-10});s.G.forEach((e,i)=>{pop(e,t,56.0+i*.14,{from:0,dy:-60});if(t>56.9)T(e,{y:Math.sin(t*2.5+i)*6,o:1,s:1})});pop(s.jx,t,56.04,{dy:40});
  pop(s.pp,t,58.65,{from:.5,blur:14});s.pp.querySelectorAll('.pl').forEach((e,i)=>{const k=P(t,59.8+i*.12,.3);e.style.transform=`scale(${t<59.8+i*.12?0:oB(k)})`})},{tr:'spin',col:'#0070d1',ch:'05 · LA CARTE PLAYSTATION'});
