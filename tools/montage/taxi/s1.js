window.PEND=[];
function stampIn(e,t,t0,r=-8){T(e,{s:t<t0?0:lerp(2.4,1,oB(P(t,t0,.28))),r,o:t<t0?0:clamp(P(t,t0,.12)*3)})}
const RBX=0;
// analog clock
const CLOCK=(w,col='#f4c24d')=>`<svg viewBox="-110 -110 220 220" width="${w}"><circle r="100" fill="#121218" stroke="${col}" stroke-width="8"/>${[...Array(12)].map((_,i)=>`<line x1="0" y1="-86" x2="0" y2="${i%3?-78:-70}" stroke="#fff" stroke-width="${i%3?3:6}" transform="rotate(${i*30})"/>`).join('')}<line class="hh" x1="0" y1="10" x2="0" y2="-48" stroke="#fff" stroke-width="9" stroke-linecap="round"/><line class="mm" x1="0" y1="14" x2="0" y2="-74" stroke="${col}" stroke-width="5" stroke-linecap="round"/><circle r="8" fill="${col}"/></svg>`;
function setClock(e,h,m){e.querySelector('.hh').setAttribute('transform',`rotate(${(h%12)*30+m*.5})`);e.querySelector('.mm').setAttribute('transform',`rotate(${m*6})`)}
const DIG=(txt,col='#f4c24d')=>`<div class="h dg" style="font-family:JB;font-size:150px;color:${col};text-shadow:0 0 40px ${col}88;letter-spacing:-.02em">${txt}</div>`;
const LATE=(txt)=>`<div class="tag" style="background:#ff3b3b;color:#fff;font-size:38px">⏱ RETARD ${txt}</div>`;
// clock scene helper: tween from (h0,m0) to (h1,m1) during [ta,tb]
function clockTo(e,t,ta,tb,h0,m0,h1,m1){const k=ioC(P(t,ta,tb-ta));const tot=lerp(h0*60+m0,h1*60+m1,k);setClock(e,Math.floor(tot/60),tot%60);return tot}
const hhmm=tot=>`${String(Math.floor(tot/60)).padStart(2,'0')}:${String(Math.floor(tot%60)).padStart(2,'0')}`;

// 1. LES GABONAISES, VOUS ME DÉPASSEZ
scene(0,2.0,(el,s)=>{s.bg=['s2',132];
  s.t=N('div','c h',`LES <span class="rose">GABONAISES</span>…`,el,'top:620px;font-size:110px');
  s.t2=N('div','c h',`VOUS ME DÉPASSEZ`,el,'top:800px;font-size:96px');
  s.em=N('div','c em','🤦🏾‍♂️',el,'top:1120px;font-size:240px');
  sfx(.05,'pop',.8);sfx(1.25,'boom',.9);shake(1.25,10);flash(1.25,.3);
},(t,s)=>{pop(s.t,t,.05,{from:2,blur:14});pop(s.t2,t,1.2,{dy:60,blur:12});pop(s.em,t,1.3,{from:0,r:-20})},{tr:'zoom',col:'#ff5c8a',ch:'01 · LE RENDEZ-VOUS',wh:false});

// 2. LA SEMAINE DERNIÈRE, RENDEZ-VOUS AVEC UNE AMIE
scene(2.0,4.4,(el,s)=>{
  s.t=N('div','c h',`LA SEMAINE DERNIÈRE`,el,'top:420px;font-size:86px');
  s.cal=N('div','c',`<div style="width:460px;border-radius:34px;overflow:hidden;box-shadow:0 30px 80px rgba(0,0,0,.6);background:#f4f1ea;color:#111;text-align:center"><div style="background:#ff3b3b;color:#fff;padding:18px;font-weight:900;font-size:50px">DÉCEMBRE</div><div class="h" style="font-size:200px;line-height:1.1">01</div><div class="m" style="font-size:30px;padding-bottom:26px;color:#666">RENDEZ-VOUS</div></div>`,el,'top:930px');
  s.tg=N('div','tag c',`📍 AVEC UNE AMIE`,el,'top:1400px;background:#ff5c8a;color:#fff;font-size:42px');
  sfx(2.05,'whoosh',.6);sfx(2.25,'flip',.8);sfx(3.41,'pop',.8);sfx(4.01,'popup',.9);
},(t,s)=>{pop(s.t,t,2.05,{dy:-60,blur:12});pop(s.cal,t,2.2,{from:.4,r:-14});if(t>2.6)T(s.cal,{r:Math.sin(t*2)*3,o:1,s:1});pop(s.tg,t,4.0,{dy:40})},{tr:'up',col:'#ff5c8a',ch:'01 · LE RENDEZ-VOUS'});

// 3. 13 H PILE
scene(4.4,6.6,(el,s)=>{s.bg=['s5',78];
  s.t=N('div','c h',`RENDEZ-VOUS À`,el,'top:470px;font-size:90px');
  s.ck=N('div','c',CLOCK(420),el,'top:860px');
  s.dg=N('div','c',DIG('13:00'),el,'top:1230px');
  s.pl=N('div','tag c',`PILE ✓`,el,'top:1400px;background:#2bd97c;color:#04150b;font-size:52px');
  sfx(4.45,'whoosh2',.6);sfx(5.65,'impact',.9);for(let i=0;i<6;i++)sfx(4.8+i*.14,'tick',.6);sfx(6.21,'stamp',1);shake(6.21,8);
},(t,s)=>{pop(s.t,t,4.45,{dy:-60,blur:12});pop(s.ck,t,4.5,{from:.5});clockTo(s.ck,t,4.6,5.65,9,20,13,0);pop(s.dg,t,5.62,{from:2.2,blur:14});stampIn(s.pl,t,6.2,-6)},{tr:'zoom',col:'#f4c24d',ch:'01 · LE RENDEZ-VOUS'});

// 4. « NE SOIS PAS EN RETARD, HEIN »
scene(6.6,8.9,(el,s)=>{
  s.t=N('div','c h',`ELLE M'AVAIT MÊME DIT…`,el,'top:430px;font-size:74px');
  s.ph=N('div','c',phone(560,900,`<div style="position:absolute;inset:0;background:#0b141a"></div><div style="position:absolute;top:70px;left:0;right:0;padding:20px 30px;background:#1f2c34;display:flex;align-items:center;gap:20px"><div style="width:70px;height:70px;border-radius:50%;background:#ff5c8a;display:flex;align-items:center;justify-content:center;font-size:40px">👩🏾</div><div style="text-align:left"><div style="font-weight:800;font-size:34px">Mon amie</div><div class="ty m" style="font-size:20px;color:#25D366;letter-spacing:.04em">en train d'écrire…</div></div></div>
    <div class="bb" style="position:absolute;left:30px;top:300px;max-width:440px;white-space:normal;text-align:left;background:#1f2c34;padding:24px 28px;border-radius:8px 30px 30px 30px;font-weight:700;font-size:40px;line-height:1.2">Ne sois pas en retard, hein 😤<div class="m" style="font-size:18px;color:#8aa;text-align:right;margin-top:8px">12:02</div></div>`),el,'top:1000px');
  sfx(6.65,'whoosh',.6);for(let i=0;i<5;i++)sfx(7.0+i*.1,'key',.3);sfx(7.63,'notif',.9);
},(t,s)=>{pop(s.t,t,6.65,{dy:-50,blur:12});T(s.ph,{y:(1-oQ(P(t,6.65,.45)))*700,o:1,s:1,ry:Math.sin(t*1.5)*6});
  s.ph.querySelector('.ty').style.opacity=t<7.63?1:0;const bb=s.ph.querySelector('.bb');bb.style.opacity=t<7.63?0:1;bb.style.transform=`scale(${t<7.63?.5:oB(P(t,7.63,.3))})`;bb.style.transformOrigin='0 0'},{tr:'up',col:'#25D366',ch:'01 · LE RENDEZ-VOUS'});

// 5. MOI : EN AVANCE — 12:50
scene(8.9,11.6,(el,s)=>{
  s.t=N('div','c h',`MOI ? <span class="green">EN AVANCE</span> 😎`,el,'top:450px;font-size:92px');
  s.ck=N('div','c',CLOCK(420,'#2bd97c'),el,'top:860px');
  s.dg=N('div','c',DIG('12:50','#2bd97c'),el,'top:1230px');
  s.ok=N('div','tag c',`MIDI CINQUANTE ✓`,el,'top:1400px;background:#2bd97c;color:#04150b;font-size:44px');
  sfx(8.95,'whoosh2',.6);sfx(9.99,'success',.8);sfx(10.69,'pop',.9);
},(t,s)=>{pop(s.t,t,8.95,{dy:-60,blur:12});pop(s.ck,t,9.1,{from:.5});clockTo(s.ck,t,9.3,10.69,12,0,12,50);pop(s.dg,t,10.66,{from:2,blur:12});pop(s.ok,t,10.97,{dy:40})},{tr:'left',col:'#2bd97c',ch:'01 · LE RENDEZ-VOUS'});

// 6. 13 H — PERSONNE
scene(11.6,13.2,(el,s)=>{s.bg=['s9',196];
  s.dg=N('div','c',DIG('13:00'),el,'top:520px');
  s.p=N('div','c h red glow',`PERSONNE.`,el,'top:860px;font-size:150px');
  s.em=N('div','c em','👀',el,'top:1150px;font-size:200px');
  sfx(11.69,'impact',.8);sfx(12.63,'boom',.9);shake(12.63,10);
},(t,s)=>{pop(s.dg,t,11.66,{from:2,blur:12});pop(s.p,t,12.6,{from:2.4,blur:18});pop(s.em,t,12.7,{from:0});if(t>12.9)T(s.em,{x:Math.sin(t*8)*60,o:1,s:1})},{tr:'zoom',col:'#ff3b3b',ch:'02 · L\'ATTENTE'});

// call UI helper
const CALL=(name)=>phone(560,900,`<div style="position:absolute;inset:0;background:linear-gradient(180deg,#2a2a36,#0d0d12)"></div>
  <div style="position:absolute;top:120px;left:0;right:0;text-align:center"><div class="rg" style="width:190px;height:190px;margin:0 auto;border-radius:50%;background:#ff5c8a;display:flex;align-items:center;justify-content:center;font-size:110px">👩🏾</div><div style="font-weight:800;font-size:52px;margin-top:26px">${name}</div><div class="st m" style="font-size:24px;color:#aaa;margin-top:10px">appel…</div></div>
  <div style="position:absolute;bottom:70px;left:0;right:0;display:flex;justify-content:center;gap:120px"><div style="width:120px;height:120px;border-radius:50%;background:#ff3b30;display:flex;align-items:center;justify-content:center;font-size:60px">📵</div><div style="width:120px;height:120px;border-radius:50%;background:#34c759;display:flex;align-items:center;justify-content:center;font-size:60px">📞</div></div>`);
// 7. JE L'APPELLE — ALLÔ ? — JE SUIS DANS LE TAXI, J'ARRIVE
scene(13.2,16.5,(el,s)=>{
  s.ph=N('div','c',CALL('Mon amie'),el,'top:760px');
  s.b1=N('div','c',bubble('Allô, tu es où ? 🤨','r','#2f6fdb'),el,'top:1240px;left:600px;width:820px;display:flex;justify-content:center');
  s.b2=N('div','c',bubble('Je suis dans le taxi, j\'arrive 🚕','l','#ff5c8a'),el,'top:1420px;left:470px;width:820px;display:flex;justify-content:center');
  sfx(13.25,'whoosh',.6);[13.4,13.75].forEach(x=>sfx(x,'notif',.5));sfx(14.05,'pop',.9);sfx(15.09,'popup',.9);
},(t,s)=>{T(s.ph,{y:(1-oQ(P(t,13.25,.45)))*700,o:1,s:.9,r:t>13.35&&t<14.0?Math.sin(t*60)*2:0});
  const rg=s.ph.querySelector('.rg');rg.style.boxShadow=`0 0 0 ${((t*2)%1)*50}px rgba(255,92,138,${.5*(1-(t*2)%1)})`;s.ph.querySelector('.st').textContent=t<14.05?'appel…':'00:0'+Math.min(9,Math.floor((t-14.05)*2));
  pop(s.b1,t,14.03,{from:.4,dy:40});pop(s.b2,t,15.07,{from:.4,dy:40})},{tr:'up',col:'#ff5c8a',ch:'02 · L\'ATTENTE'});

// 8. 14 H — TOUJOURS PERSONNE — EMBOUTEILLAGES
scene(16.5,21.4,(el,s)=>{s.bg=['s3',150];
  s.ck=N('div','c',CLOCK(300),el,'top:470px;left:320px');
  s.dg=N('div','c',DIG('14:00'),el,'top:470px;left:740px');
  s.lt=N('div','c',LATE('+1H'),el,'top:700px');
  s.tp=N('div','c h',`TOUJOURS <span class="red">PERSONNE</span>`,el,'top:860px;font-size:84px');
  s.rp=N('div','tag c',`📞 JE RAPPELLE…`,el,'top:1010px;background:rgba(255,255,255,.1);color:#fff;font-size:40px');
  s.bu=N('div','c',bubble('Je suis dans le taxi, il y a un peu d\'embouteillages 🚗🚗','l','#ff5c8a'),el,'top:1200px;width:820px;display:flex;justify-content:center');
  s.road=N('div','c',`<div style="width:1000px;height:150px;position:relative;overflow:hidden;border-radius:20px;background:#22222a"><div class="ln" style="position:absolute;left:0;right:0;top:72px;height:6px;background:repeating-linear-gradient(90deg,#f4c24d 0 50px,transparent 50px 100px)"></div>${[...Array(7)].map((_,i)=>`<span class="em cr" style="position:absolute;top:20px;left:${i*140}px;font-size:100px;transform:scaleX(-1)">${['🚗','🚕','🚙','🚌','🚗','🚕','🚙'][i]}</span>`).join('')}</div>`,el,'top:1440px');
  sfx(16.57,'impact',.8);sfx(17.11,'tick',.8);sfx(17.45,'error',.6);sfx(18.49,'notif',.6);sfx(19.23,'popup',.9);sfx(20.41,'alarm',.4);
},(t,s)=>{pop(s.ck,t,16.55,{from:.5});clockTo(s.ck,t,16.4,16.57,13,0,14,0);pop(s.dg,t,16.55,{from:2,blur:12});pop(s.lt,t,17.11,{from:2});
  pop(s.tp,t,17.45,{dy:40,blur:10});pop(s.rp,t,18.49,{dy:30});pop(s.bu,t,19.2,{from:.4,dy:40});pop(s.road,t,20.35,{dy:120});
  s.road.querySelectorAll('.cr').forEach((c,i)=>c.style.transform=`scaleX(-1) translateX(${-Math.sin(t*3+i)*6}px)`)},{tr:'zoom',col:'#ff3b3b',ch:'02 · L\'ATTENTE'});

// 9. 16 H — JE SUIS DÉJÀ À CÔTÉ OH
scene(21.4,23.45,(el,s)=>{
  s.dg=N('div','c',DIG('16:00','#ff8a3b'),el,'top:500px');
  s.lt=N('div','c',LATE('+3H'),el,'top:680px');
  s.bu=N('div','c',bubble('Je suis déjà à côté oh 📍','l','#ff5c8a'),el,'top:960px;width:820px;display:flex;justify-content:center');
  s.pin=N('div','c em','📍',el,'top:1250px;font-size:170px');
  s.q=N('div','c h',`À CÔTÉ… <span class="red">DE QUOI ?</span>`,el,'top:1450px;font-size:70px');
  sfx(21.45,'impact',.8);sfx(21.85,'tick',.8);sfx(22.13,'popup',.9);sfx(22.75,'pop',.8);
},(t,s)=>{pop(s.dg,t,21.42,{from:2,blur:12});pop(s.lt,t,21.85,{from:2});pop(s.bu,t,22.1,{from:.4,dy:40});pop(s.pin,t,22.7,{from:0,dy:-200});if(t>23)T(s.pin,{y:-Math.abs(Math.sin(t*6))*20,o:1});pop(s.q,t,22.95,{dy:40})},{tr:'left',col:'#ff8a3b',ch:'02 · L\'ATTENTE'});

// 10. 18 H — TOUJOURS RIEN
scene(23.45,25.4,(el,s)=>{s.bg=['s11',69];
  s.ck=N('div','c',CLOCK(380,'#a07cff'),el,'top:620px');
  s.dg=N('div','c',DIG('18:00','#a07cff'),el,'top:960px');
  s.lt=N('div','c',LATE('+5H'),el,'top:1130px');
  s.r=N('div','c h',`TOUJOURS <span class="red">RIEN…</span>`,el,'top:1320px;font-size:96px');
  sfx(23.51,'impact',.8);sfx(24.11,'tick',.8);sfx(24.53,'down',.7);
},(t,s)=>{pop(s.ck,t,23.5,{from:.5});clockTo(s.ck,t,23.5,24.0,16,0,18,0);pop(s.dg,t,23.5,{from:2,blur:12});pop(s.lt,t,24.1,{from:2});pop(s.r,t,24.5,{dy:50,blur:12})},{tr:'zoom',col:'#a07cff',ch:'02 · L\'ATTENTE'});

// 11. ET FINALEMENT… 21H30
scene(25.4,28.3,(el,s)=>{
  s.t=N('div','c h',`ET FINALEMENT…`,el,'top:440px;font-size:96px');
  s.ck=N('div','c',CLOCK(420,'#5aa9ff'),el,'top:830px');
  s.dg=N('div','c',DIG('21:30','#5aa9ff'),el,'top:1190px');
  s.moon=N('div','c em','🌙',el,'top:640px;left:860px;font-size:140px');
  s.ar=N('div','tag c',`ELLE EST ARRIVÉE`,el,'top:1380px;background:#5aa9ff;color:#06121f;font-size:44px');
  sfx(25.45,'whoosh2',.6);sfx(26.6,'riser',.6);for(let i=0;i<8;i++)sfx(26.4+i*.15,'tick',.5);sfx(27.7,'boom',1.1);flash(27.7,.4);shake(27.7,14);
},(t,s)=>{pop(s.t,t,25.45,{dy:-60,blur:12});pop(s.ck,t,25.6,{from:.5});const tot=clockTo(s.ck,t,25.9,27.7,18,0,21,30);s.dg.querySelector('.dg').textContent=hhmm(tot);T(s.dg,{o:t>25.9?1:0,s:t>=27.7?1+.15*Math.exp(-(t-27.7)*6):1});
  pop(s.moon,t,26.3,{from:0,r:-30});pop(s.ar,t,26.65,{dy:40})},{tr:'up',col:'#5aa9ff',ch:'03 · L\'ARRIVÉE'});

// 12. TRANQUILLE, LE SOURIRE AUX LÈVRES — « PARDON, UN PEU DE BOUCHONS »
scene(28.3,31.9,(el,s)=>{s.bg=['s6',153];
  s.t=N('div','c h green',`TRANQUILLE <span class="em">😌</span>`,el,'top:480px;font-size:110px');
  s.sm=N('div','c h',`LE SOURIRE AUX LÈVRES <span class="em">😁</span>`,el,'top:680px;font-size:68px');
  s.bu=N('div','c',bubble('Pardon, il y avait un peu de bouchons 🙏🏾','l','#ff5c8a'),el,'top:1000px;width:820px;display:flex;justify-content:center');
  s.ey=N('div','c em','😐',el,'top:1320px;font-size:210px');
  sfx(28.34,'whoosh2',.6);sfx(29.02,'pop',.8);sfx(30.36,'popup',.9);sfx(31.3,'thud',.8);
},(t,s)=>{pop(s.t,t,28.32,{from:2,blur:14});pop(s.sm,t,29.0,{dy:40,blur:10});pop(s.bu,t,30.33,{from:.4,dy:40});pop(s.ey,t,31.26,{from:0})},{tr:'zoom',col:'#2bd97c',ch:'03 · L\'ARRIVÉE'});

// 13. 8H30 DE RETARD — DANS LE TAXI DEPUIS 13H
scene(31.9,35.85,(el,s)=>{
  s.n=N('div','c h red glow',`<span class="v" style="font-family:JB">0H00</span>`,el,'top:520px;font-size:200px');
  s.l=N('div','c h',`DE RETARD`,el,'top:700px;font-size:100px');
  s.tx=N('div','c',`<div style="width:900px;padding:34px 40px" class="card"><div style="display:flex;justify-content:space-between;align-items:center"><div class="m" style="font-size:28px;color:#f4c24d">🚕 dans le taxi depuis</div><div class="h" style="font-family:JB;font-size:56px;color:#f4c24d">13:00</div></div><div class="bar" style="height:34px;margin-top:22px;border-radius:17px"><i class="fill" style="width:0;background:linear-gradient(90deg,#f4c24d88,#f4c24d);border-radius:17px"></i></div><div class="m pr" style="font-size:24px;color:#aaa;margin-top:14px;text-align:right">trajet : 2 %</div></div>`,el,'top:1080px');
  s.car=N('div','c em','🚕',el,'top:1330px;font-size:150px');
  for(let i=0;i<10;i++)sfx(31.95+i*.12,'tick',.5);sfx(33.16,'boom',1.1);shake(33.16,14);flash(33.16,.4);sfx(33.62,'whoosh',.5);sfx(35.02,'error',.6);
},(t,s)=>{pop(s.n,t,31.92,{from:1.6,blur:12});const k=oC(P(t,31.95,1.2));const mn=Math.round(k*510);s.n.querySelector('.v').textContent=`${Math.floor(mn/60)}H${String(mn%60).padStart(2,'0')}`;
  pop(s.l,t,33.1,{from:2.2,blur:16});pop(s.tx,t,33.62,{dy:120,from:.9});s.tx.querySelector('.fill').style.width=(2*oC(P(t,34.0,1)))+'%';
  pop(s.car,t,34.36,{from:0,dx:-300});if(t>34.7)T(s.car,{x:Math.sin(t*20)*3,o:1,s:1})},{tr:'zoom',col:'#ff3b3b',ch:'03 · L\'ARRIVÉE'});

// 14. DICTIONNAIRE GABONAIS
scene(35.85,41.9,(el,s)=>{
  s.t=N('div','c h',`J'AI COMPRIS QU'AU <span class="green">GABON</span>…`,el,'top:380px;font-size:72px');
  s.d=N('div','c',`<div style="width:920px;background:#f4f1ea;color:#1a1a1a;border-radius:20px;padding:40px 46px;text-align:left;white-space:normal;box-shadow:0 30px 80px rgba(0,0,0,.6)">
    <div class="m" style="font-size:24px;color:#8a6d3b">📖 dictionnaire gabonais</div>
    <div style="font-weight:900;font-size:62px;margin-top:16px">« Je suis dans le taxi »</div>
    <div class="nt" style="margin-top:26px;font-weight:700;font-size:44px;color:#888;position:relative;display:inline-block">≠ je suis dans le taxi<div class="sk" style="position:absolute;left:0;top:52%;height:7px;width:0;background:#ff3b3b;border-radius:4px"></div></div>
    <div class="re" style="margin-top:26px;font-weight:900;font-size:56px;color:#c4142b">= je viens de me réveiller 😴</div></div>`,el,'top:930px');
  s.bed=N('div','c em','🛏️',el,'top:1430px;font-size:170px');
  sfx(35.9,'whoosh',.6);sfx(37.08,'paper',.9);sfx(39.72,'slash',.9);sfx(40.14,'riser',.4);sfx(41.22,'boom',1);shake(41.22,12);flash(41.22,.35);
},(t,s)=>{pop(s.t,t,35.9,{dy:-50,blur:12});pop(s.d,t,36.9,{from:.6,r:-6});if(t>37.4)T(s.d,{r:-1.5,o:1,s:1});
  const nt=s.d.querySelector('.nt');nt.style.opacity=t>38.2?1:0;s.d.querySelector('.sk').style.width=(oC(P(t,39.7,.25))*100)+'%';
  const re=s.d.querySelector('.re');re.style.opacity=t>41.1?1:0;re.style.transform=`scale(${t<41.1?.6:oB(P(t,41.1,.3))})`;re.style.transformOrigin='0 50%';
  pop(s.bed,t,41.25,{from:0,dy:100})},{tr:'up',col:'#c4142b',ch:'04 · LA LEÇON'});

// 15. HEUREUSEMENT, MON iPHONE 17 PRO MAX PAYÉ EN UNE FOIS
scene(41.9,45.7,(el,s)=>{s.bg=['s12',87];
  s.t=N('div','c h',`HEUREUSEMENT…`,el,'top:380px;font-size:96px');
  s.ip=N('div','c',`<img src="img/iphone.png" style="width:560px;display:block;filter:drop-shadow(0 40px 60px rgba(0,0,0,.6))">`,el,'top:900px');
  s.lb=N('div','c h',`iPHONE <span style="color:#ff8a3b">17 PRO MAX</span>`,el,'top:1290px;font-size:86px;text-transform:none');
  s.pf=N('div','c m',`PAYÉ EN UNE FOIS ✓`,el,'top:1440px;font-size:54px;color:#2bd97c;border:6px solid #2bd97c;padding:12px 30px;border-radius:14px');
  sfx(41.95,'whoosh2',.6);sfx(43.6,'riser',.5);sfx(43.66,'boom',1);flash(43.66,.35);sfx(44.02,'shine',.8);sfx(44.82,'stamp',1);sfx(44.86,'coin',.6);
},(t,s)=>{pop(s.t,t,41.95,{dy:-60,blur:12});pop(s.ip,t,43.6,{from:.3,r:-20,blur:16});if(t>44)T(s.ip,{y:Math.sin(t*1.8)*12,r:Math.sin(t*1.2)*3,o:1,s:1});pop(s.lb,t,44.0,{dy:50});stampIn(s.pf,t,44.8,-6)},{tr:'zoom',col:'#ff8a3b',ch:'05 · MON iPHONE'});

// 16. APPLE MUSIC EN HAUTE QUALITÉ
scene(45.7,48.1,(el,s)=>{
  s.t=N('div','c h',`MA MUSIQUE SUR`,el,'top:400px;font-size:80px');
  s.am=N('div','c',`<div style="width:300px;height:300px;border-radius:70px;overflow:hidden;box-shadow:0 30px 80px rgba(0,0,0,.6)"><img src="a/applemusic.png" style="width:100%;height:100%;object-fit:cover"></div>`,el,'top:760px');
  s.eq=N('div','c',`<div style="display:flex;gap:16px;align-items:flex-end;height:200px">${[...Array(12)].map(()=>`<i class="eb" style="display:block;width:44px;border-radius:12px;background:linear-gradient(0deg,#fa2d48,#ff8aa0);height:20px"></i>`).join('')}</div>`,el,'top:1130px');
  s.hq=N('div','tag c',`🎧 HAUTE QUALITÉ · LOSSLESS`,el,'top:1360px;background:#fa2d48;color:#fff;font-size:40px');
  sfx(45.75,'whoosh',.6);sfx(46.52,'pop',.9);sfx(47.3,'shine',.8);
},(t,s)=>{pop(s.t,t,45.75,{dy:-50,blur:12});pop(s.am,t,46.5,{from:0,r:-15});s.eq.querySelectorAll('.eb').forEach((b,i)=>b.style.height=(t<46.7?20:30+Math.abs(Math.sin(t*(5+i*.7)+i*1.3))*170)+'px');T(s.eq,{o:t>46.6?1:0});pop(s.hq,t,47.28,{from:2})},{tr:'left',col:'#fa2d48',ch:'05 · MON iPHONE'});

// 17. ASSEZ DE PLACE POUR FILMER TOUT MON PARAÎTRE
scene(48.1,51.8,(el,s)=>{
  s.t=N('div','c h',`ASSEZ DE <span class="blue">PLACE</span>`,el,'top:380px;font-size:96px');
  s.ph=N('div','c',phone(540,900,`<div style="position:absolute;inset:0;background:radial-gradient(circle at 50% 40%,#3a3a50,#0d0d12)"></div><div class="em" style="position:absolute;left:50%;top:44%;transform:translate(-50%,-50%);font-size:230px">🕴🏾</div>
    <div style="position:absolute;top:80px;left:30px;display:flex;align-items:center;gap:12px;font-family:JB;font-weight:700;font-size:30px"><span class="rec" style="width:24px;height:24px;border-radius:50%;background:#ff3b30;display:inline-block"></span><span class="tc">00:00</span></div>
    <div style="position:absolute;top:80px;right:30px;font-family:JB;font-weight:700;font-size:24px;color:#34c759">4K · 60</div>
    <div style="position:absolute;bottom:60px;left:50%;transform:translateX(-50%);width:120px;height:120px;border-radius:50%;border:8px solid #fff;display:flex;align-items:center;justify-content:center"><div style="width:76px;height:76px;border-radius:16px;background:#ff3b30"></div></div>`),el,'top:960px');
  s.pa=N('div','tag c',`📸 MON PARAÎTRE PENDANT L'ATTENTE`,el,'top:1470px;background:#5aa9ff;color:#06121f;font-size:38px');
  sfx(48.15,'whoosh',.6);sfx(49.74,'shutter',.9);sfx(50.5,'pop',.8);
},(t,s)=>{pop(s.t,t,48.15,{dy:-50,blur:12});T(s.ph,{y:(1-oQ(P(t,48.5,.45)))*700,o:1,s:1,r:Math.sin(t*1.3)*2});
  const rc=t>49.74;s.ph.querySelector('.rec').style.opacity=rc?(Math.floor(t*3)%2?1:.3):.3;const sec=rc?Math.floor((t-49.74)*60):0;s.ph.querySelector('.tc').textContent=`${String(Math.floor(sec/60)).padStart(2,'0')}:${String(sec%60).padStart(2,'0')}`;
  pop(s.pa,t,50.48,{dy:40})},{tr:'up',col:'#5aa9ff',ch:'05 · MON iPHONE'});

// 18. OUI OUI — SI TU NE LE SAIS PAS
scene(51.8,53.5,(el,s)=>{
  s.t=N('div','c h',`OUI OUI <span class="em">😏</span>`,el,'top:700px;font-size:140px');
  s.s=N('div','c h gold',`SI TU NE LE SAIS PAS…`,el,'top:930px;font-size:80px');
  sfx(51.84,'pop',.9);sfx(52.36,'whoosh2',.6);
},(t,s)=>{pop(s.t,t,51.82,{from:2,blur:14});pop(s.s,t,52.36,{dy:50,blur:10})},{tr:'zoom',col:'#f4c24d',ch:'06 · LA CARTE APPLE'});

// 19. AVEC UNE CARTE APPLE — APPLE MUSIC
scene(53.5,56.6,(el,s)=>{s.bg=['s12',87];
  s.t=N('div','c h',`AVEC UNE CARTE <span class="gold">APPLE</span>`,el,'top:380px;font-size:84px');
  s.rays=N('div','c',`<svg viewBox="-300 -300 600 600" width="950">${[...Array(16)].map((_,i)=>`<path d="M0 0 L${Math.cos(i*Math.PI/8-.08)*300} ${Math.sin(i*Math.PI/8-.08)*300} L${Math.cos(i*Math.PI/8+.08)*300} ${Math.sin(i*Math.PI/8+.08)*300}Z" fill="#fff" opacity=".12"/>`).join('')}</svg>`,el,'top:860px');
  s.card=N('div','c',appleCard(360),el,'top:860px');
  s.am=N('div','c',`<div style="display:flex;align-items:center;gap:20px" class="card"><div style="padding:18px 30px;display:flex;align-items:center;gap:20px"><img src="a/applemusic.png" style="width:90px;height:90px;border-radius:22px"><div class="h" style="font-size:52px">APPLE MUSIC ✓</div></div></div>`,el,'top:1300px');
  sfx(52.8,'riser',.7);sfx(53.83,'boom',1.1);sfx(53.87,'shine',.8);flash(53.83,.45);shake(53.83,14);sfx(55.89,'popup',.9);
},(t,s)=>{pop(s.t,t,53.55,{dy:-50,blur:12});T(s.rays,{r:t*25,s:t<53.83?0:oB(P(t,53.83,.4)),o:t>53.83?1:0});
  pop(s.card,t,53.75,{from:.2,r:-25,blur:16});if(t>54.2){T(s.card,{ry:Math.sin(t*1.8)*16,rx:6,o:1,s:1});s.card.firstChild.style.setProperty('--sh',(lerp(-120,140,P(t,54.1,.8)))+'%')}
  pop(s.am,t,55.86,{dy:80})},{tr:'zoom',col:'#f4c24d',ch:'06 · LA CARTE APPLE'});

// 20. PLUS DE STOCKAGE iCLOUD
scene(56.6,59.4,(el,s)=>{
  s.t=N('div','c h',`MAIS AUSSI…`,el,'top:300px;font-size:84px');
  s.ph=N('div','c',phone(520,900,`<div style="position:absolute;inset:0;background:#f2f2f7"></div>
    <div style="position:absolute;top:90px;left:36px;right:36px;color:#111;text-align:left;white-space:normal">
      <div style="font-weight:800;font-size:44px">Stockage iPhone</div>
      <div style="margin-top:28px;background:#fff;border-radius:22px;padding:24px">
        <div style="display:flex;justify-content:space-between;font-weight:700;font-size:28px"><span>iCloud</span><span class="gb">4,9 Go / 5 Go</span></div>
        <div style="height:24px;border-radius:12px;background:#e5e5ea;margin-top:14px;overflow:hidden"><div class="sb" style="height:100%;width:98%;background:#ff3b30;border-radius:12px"></div></div>
        <div class="al" style="margin-top:16px;font-weight:700;font-size:26px;color:#ff3b30">⚠️ Stockage saturé</div></div>
      <div class="up" style="margin-top:28px;background:#fff;border-radius:22px;padding:24px;display:flex;align-items:center;gap:20px">${ico('icloud',84,'#3693f3')}<div><div style="font-weight:800;font-size:34px">iCloud+</div><div style="font-size:26px;color:#666">200 Go</div></div><div class="ok" style="margin-left:auto;width:64px;height:64px;border-radius:50%;background:#34c759;color:#fff;font-size:40px;font-weight:900;display:flex;align-items:center;justify-content:center">✓</div></div>
    </div>`),el,'top:940px');
  s.tg=N('div','tag c',`PLUS DE STOCKAGE iCLOUD`,el,'top:1490px;background:#3693f3;color:#fff;font-size:40px');
  sfx(56.65,'whoosh',.6);sfx(57.49,'click',.8);sfx(58.17,'success',.9);sfx(58.2,'shine',.6);
},(t,s)=>{pop(s.t,t,56.65,{dy:-50,blur:12});T(s.ph,{y:(1-oQ(P(t,56.7,.45)))*700,ry:Math.sin(t*1.4)*7,o:1,s:1});
  const k=oC(P(t,58.17,.5));const sb=s.ph.querySelector('.sb');sb.style.width=lerp(98,24,k)+'%';sb.style.background=t>58.17?'#34c759':'#ff3b30';
  s.ph.querySelector('.gb').textContent=t>58.17?'48 Go / 200 Go':'4,9 Go / 5 Go';const al=s.ph.querySelector('.al');al.textContent=t>58.17?'✓ Espace libéré':'⚠️ Stockage saturé';al.style.color=t>58.17?'#34c759':'#ff3b30';
  const up=s.ph.querySelector('.up');up.style.opacity=t>57.49?1:0;up.style.transform=`scale(${t<57.49?.6:oB(P(t,57.49,.3))})`;s.ph.querySelector('.ok').style.transform=`scale(${t<58.17?0:oB(P(t,58.17,.3))})`;
  pop(s.tg,t,58.2,{dy:40})},{tr:'up',col:'#3693f3',ch:'06 · LA CARTE APPLE'});

// 21. SNAPCHAT+, CAPCUT PRO, ET BIEN D'AUTRES
scene(59.4,63.55,(el,s)=>{
  s.t=N('div','c h',`TU POURRAS AUSSI<br>T'ABONNER À…`,el,'top:380px;font-size:80px;line-height:1.02');
  const tileI=(inner,lbl,col)=>`<div style="width:260px;height:260px;border-radius:62px;overflow:hidden;box-shadow:0 26px 60px rgba(0,0,0,.6),0 0 0 3px rgba(255,255,255,.12);display:flex;align-items:center;justify-content:center;position:relative">${inner}</div><div class="h" style="font-size:36px;margin-top:16px;color:${col}">${lbl}</div>`;
  const img=f=>`<img src="a/${f}" style="width:100%;height:100%;object-fit:cover">`;
  const D=[[tileI(img('snapplus.jpg'),'SNAPCHAT+','#fffc00'),60.77,330,860],[tileI(img('capcut.jpg'),'CAPCUT PRO','#fff'),61.75,750,860]];
  s.D=D.map((d,i)=>{const e=N('div','c',d[0],el,`top:${d[3]}px;left:${d[2]}px`);e._t=d[1];return e});
  s.more=N('div','tag c',`+ BIEN D'AUTRES`,el,'top:1290px;background:#f4c24d;color:#111;font-size:48px');
  sfx(59.45,'whoosh',.5);D.forEach(d=>{sfx(d[1],'popup',.9);sfx(d[1]+.03,'click',.5)});sfx(62.89,'pop',.9);
},(t,s)=>{pop(s.t,t,59.45,{dy:-50,blur:12});s.D.forEach((e,i)=>{pop(e,t,e._t-.05,{from:0,dy:-120,r:(i%2?12:-12)});if(t>e._t+.4)T(e,{y:Math.sin(t*2.5+i*1.7)*9,o:1,r:Math.sin(t*1.5+i)*3})});pop(s.more,t,62.87,{from:2})},{tr:'spin',col:'#a07cff',ch:'06 · LA CARTE APPLE'});
