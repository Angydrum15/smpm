const C1='01 · LES VACANCES',C2="02 · TOUTE L'ANNÉE",C3="03 · ON S'ENVOLE",C4='04 · LES SOUVENIRS',C5='05 · iCLOUD+',C6='06 · ARCHANGE THE STORE',C7='07 · CONTACT',C8='08 · À TOI';
const PLANE=w=>`<svg viewBox="-60 -60 120 120" width="${w}"><path d="M-50 4 L-8 2 L10 -40 L20 -40 L12 2 L40 2 Q54 2 54 8 Q54 14 40 14 L12 14 L20 52 L10 52 L-8 14 L-50 12 L-56 24 L-62 24 L-58 8 L-62 -8 L-56 -8Z" fill="#fff" transform="rotate(-20) translate(0,-8)"/></svg>`;
let GID=0;const GLOBE=w=>{const id='gc'+(GID++);return `<svg viewBox="-110 -110 220 220" width="${w}"><defs><clipPath id="${id}"><circle r="100"/></clipPath></defs><circle r="100" fill="#1d5fa8"/><g clip-path="url(#${id})" class="gl">${[0,1,2].map(k=>`<g transform="translate(${k*200-200},0)"><path d="M-70 -60 Q-40 -80 -20 -50 Q-30 -20 -60 -10 Q-80 -30 -70 -60Z M-10 -20 Q20 -40 40 -10 Q50 30 20 70 Q0 40 -5 10Z M50 -70 Q80 -60 90 -30 Q70 -20 55 -40Z" fill="#2bd97c"/></g>`).join('')}</g><circle r="100" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="4"/><ellipse rx="100" ry="34" fill="none" stroke="rgba(255,255,255,.2)" stroke-width="2"/><line x1="-100" y1="0" x2="100" y2="0" stroke="rgba(255,255,255,.2)" stroke-width="2"/></svg>`};
const POL=(src,cap,w=300)=>`<div style="width:${w+24}px;padding:12px 12px 56px;background:#f4f1ea;border-radius:6px;box-shadow:0 30px 70px rgba(0,0,0,.6);position:relative"><div style="width:${w}px;height:${w*1.1}px;overflow:hidden"><img src="${src}" style="width:100%;height:100%;object-fit:cover"></div><div class="m" style="position:absolute;left:0;right:0;bottom:14px;text-align:center;font-size:24px;color:#222">${cap}</div></div>`;
const RECO=`<div style="position:absolute;inset:40px 30px 30px;border:3px solid rgba(255,255,255,.7);border-radius:30px"></div><div class="m" style="position:absolute;left:70px;top:300px;font-size:34px;display:flex;align-items:center;gap:14px"><span class="rd" style="width:24px;height:24px;border-radius:50%;background:#ff3b30;display:inline-block"></span>REC</div>`;
const STOR=(lbl,col)=>`<div style="width:860px;padding:28px 36px;text-align:left"><div style="display:flex;align-items:center;gap:18px">${ico('icloud',70,'#3693f3')}<div class="h" style="font-size:44px">${lbl}</div><div class="h sv" style="margin-left:auto;font-size:44px;font-family:JB;color:${col}">0 %</div></div><div class="bar" style="height:30px;margin-top:16px;border-radius:15px"><i class="fill" style="width:0;background:${col};border-radius:15px"></i></div></div>`;
function bar(s,pct,col){const f=s.querySelector('.fill'),v=s.querySelector('.sv');f.style.width=pct+'%';f.style.background=col;v.textContent=Math.round(pct)+' %';v.style.color=col}

// 1. AU GABON, LES VACANCES — DÉCOUVRIR D'AUTRES PAYS
scene(0,4.16,(el,s)=>{s.ft=['s6',153];
  s.k=N('div','c m',`<span style="color:#2bd97c">●</span> AU GABON`,el,'top:380px;font-size:44px;color:#ddd');
  s.t=N('div','c h',`LES <span class="gold">VACANCES</span>`,el,'top:560px;font-size:130px');
  s.pl=N('div','c',PLANE(170),el,'top:740px');
  s.d=N('div','c tag',`🌍 DÉCOUVRIR D'AUTRES PAYS`,el,'top:1080px;background:#5aa9ff;color:#04101f;font-size:46px');
  sfx(.03,'boom',.9);sfx(.88,'pop',.8);sfx(1.2,'whoosh2',.6);sfx(3.04,'pop2',.9);
},(t,s)=>{slide(s.k,t,.05,{dy:-40});pop(s.t,t,.85,{from:1.8,blur:14});const k=P(t,1.1,2.4);T(s.pl,{x:lerp(-700,700,ioC(k)),y:lerp(120,-120,k),o:t>1.1&&t<3.5?1:0});pop(s.d,t,3.0,{dy:40})},{tr:'zoom',col:'#5aa9ff',ch:C1,wh:false});

// 2. PAS SEULEMENT POUR LE PLAISIR — SE RESSOURCER
scene(4.16,7.54,(el,s)=>{s.bg=['s11',69];
  s.t=N('div','c h',`PAS SEULEMENT<br>POUR LE <span class="gold">PLAISIR</span>`,el,'top:470px;font-size:96px;line-height:1');
  s.bt=N('div','c',`<div style="display:flex;align-items:center;gap:8px"><div style="width:420px;height:180px;border:10px solid #fff;border-radius:30px;padding:12px"><div class="bf" style="height:100%;width:10%;background:#ff3b3b;border-radius:14px"></div></div><div style="width:24px;height:70px;background:#fff;border-radius:0 10px 10px 0"></div></div>`,el,'top:830px');
  s.r=N('div','c h green glow',`SE RESSOURCER`,el,'top:1070px;font-size:104px');
  sfx(4.72,'pop',.7);sfx(6.2,'riser',.5);sfx(6.84,'success',.9);
},(t,s)=>{pop(s.t,t,4.25,{dy:-50,blur:12});pop(s.bt,t,5.6,{from:.5});const k=oC(P(t,6.0,1.2));const bf=s.bt.querySelector('.bf');bf.style.width=lerp(10,100,k)+'%';bf.style.background=k>.6?'#2bd97c':k>.3?'#f4c24d':'#ff3b3b';pop(s.r,t,6.8,{from:1.8,blur:10})},{tr:'up',col:'#2bd97c',ch:C1});

// 3. TOUTE L'ANNÉE, AU RYTHME DU PAYS
scene(7.54,10.06,(el,s)=>{s.ft=['s16',139];
  s.t=N('div','c h',`PENDANT TOUTE<br><span class="gold">L'ANNÉE</span>…`,el,'top:470px;font-size:100px;line-height:1');
  s.r=N('div','c tag',`🇬🇦 ON VIT AU RYTHME DU PAYS`,el,'top:1080px;background:#fff;color:#111;font-size:44px');
  sfx(7.84,'pop',.7);sfx(9.12,'pop2',.8);
},(t,s)=>{pop(s.t,t,7.6,{dy:-50,blur:12});pop(s.r,t,9.08,{dy:40})},{tr:'zoom',col:'#f4c24d',ch:C2});

// 4. LES COUPURES DE COURANT AU MILIEU DE LA NUIT
scene(10.06,11.88,(el,s)=>{s.ft=['s1',127];s.frz=10.7;
  s.bo=N('div','',``,el,'position:absolute;left:-200px;top:-200px;width:1480px;height:2320px;background:#000;opacity:0');
  s.t=N('div','c h',`⚡ COUPURES<br>DE COURANT`,el,'top:520px;font-size:110px;line-height:1');
  s.cl=N('div','c tag',`🌙 02:47 · AU MILIEU DE LA NUIT`,el,'top:1080px;background:#1b2a4a;color:#cfe0ff;font-size:44px');
  sfx(10.64,'thud',1.2);sfx(10.66,'glitch',.6);shake(10.64,8);sfx(11.38,'pop',.7);
},(t,s)=>{pop(s.t,t,10.1,{from:1.6,blur:12});const bl=t>10.64&&t<10.95?.92:(t>=10.95&&t<11.05?.3:(t>=11.05?.55:0));s.bo.style.opacity=bl;if(t>10.64&&t<10.95)T(s.t,{o:.25,s:1});pop(s.cl,t,11.3,{dy:40})},{tr:'zoom',col:'#5aa9ff',ch:C2});

// 5. LES EMBOUTEILLAGES DE SEPT HEURES DU MATIN
scene(11.88,13.74,(el,s)=>{s.ft=['s7',48,.8];
  s.t=N('div','c h',`🚗 LES<br><span class="red">EMBOUTEILLAGES</span>`,el,'top:500px;font-size:100px;line-height:1');
  s.cl=N('div','c',`<div style="background:#0b0b0e;border-radius:20px;padding:10px 30px;font-family:JB;font-weight:700;font-size:90px;color:#ff3b3b;box-shadow:0 0 40px rgba(255,59,59,.4)">07:00</div>`,el,'top:1050px');
  sfx(12.08,'pop',.8);sfx(12.8,'alarm',.5);
},(t,s)=>{pop(s.t,t,11.95,{dy:-50,blur:12});pop(s.cl,t,12.75,{from:1.8});if(t>13)s.cl.style.opacity=Math.floor(t*4)%2?.4:1},{tr:'left',col:'#ff3b3b',ch:C2});

// 6. LE TRAVAIL, LES RESPONSABILITÉS, LA FAMILLE, LES FACTURES
scene(13.74,17.76,(el,s)=>{s.bg=['s9',196];
  const L=[['💼','LE TRAVAIL',14.14],['📋','LES RESPONSABILITÉS',14.86],['🏠','LA FAMILLE',16.26],['🧾','LES FACTURES',17.08]];
  s.L=L.map((r,i)=>{const e=N('div','c card',`<div style="display:flex;align-items:center;gap:24px;padding:20px 40px;width:760px"><span class="em" style="font-size:76px">${r[0]}</span><div class="h" style="font-size:54px">${r[1]}</div></div>`,el,`top:${420+i*170}px`);e._t=r[2];return e});
  s.m=N('div','c card',`<div style="width:760px;padding:24px 36px;text-align:left"><div style="display:flex;justify-content:space-between"><div class="m" style="font-size:26px;color:#bbb">CHARGE MENTALE</div><div class="h mv" style="font-family:JB;font-size:40px;color:#ff3b3b">0 %</div></div><div class="bar" style="height:26px;margin-top:12px"><i class="fill" style="width:0;background:linear-gradient(90deg,#f4c24d,#ff3b3b)"></i></div></div>`,el,'top:1140px');
  L.forEach(r=>{sfx(r[2],'thud',.9);sfx(r[2]+.02,'pop2',.5)});
},(t,s)=>{s.L.forEach((e,i)=>pop(e,t,e._t-.05,{dy:-300,from:.9,r:i%2?4:-4,blur:8}));pop(s.m,t,14.1,{dy:60});const k=[14.14,14.86,16.26,17.08].filter(x=>t>x).length;const v=lerp(0,100,clamp((k*25-(k?25*(1-oC(P(t,[14.14,14.86,16.26,17.08][k-1],.3))):0))/100));s.m.querySelector('.fill').style.width=v+'%';s.m.querySelector('.mv').textContent=Math.round(v)+' %'},{tr:'up',col:'#ff3b3b',ch:C2});

// 7. À LA FIN DE L'ANNÉE, ON A BESOIN DE RESPIRER
scene(17.76,20.26,(el,s)=>{s.ft=['s10',81,.7];
  s.t=N('div','c h',`À LA FIN<br>DE L'ANNÉE…`,el,'top:470px;font-size:96px;line-height:1');
  s.c=N('div','c',`<div style="width:320px;height:320px;border-radius:50%;border:6px solid rgba(255,255,255,.85);background:rgba(43,217,124,.25)"></div>`,el,'top:860px');
  s.r=N('div','c h green glow',`RESPIRER`,el,'top:860px;font-size:90px');
  sfx(18.0,'pop',.6);sfx(19.0,'riser',.5);sfx(19.56,'shine',.9);
},(t,s)=>{pop(s.t,t,17.8,{dy:-50,blur:12});T(s.c,{s:t<18.6?0:.6+.5*Math.sin((t-18.6)*2.2)**2,o:t>18.6?1:0});pop(s.r,t,19.5,{from:1.8,blur:10})},{tr:'zoom',col:'#2bd97c',ch:C2});

// 8. ALORS ON S'ENVOLE — SE CHANGER LES IDÉES
scene(20.26,22.34,(el,s)=>{s.ft=['s6',153,1,60];
  s.t=N('div','c h',`ALORS ON<br><span class="gold">S'ENVOLE</span> ✈️`,el,'top:480px;font-size:120px;line-height:1');
  s.ar=N('div','c',`<svg viewBox="0 0 800 300" width="800"><path class="rt" d="M40 260 Q400 -60 760 220" fill="none" stroke="#fff" stroke-width="6" stroke-dasharray="18 14" stroke-dashoffset="0" opacity=".9"/><circle cx="40" cy="260" r="14" fill="#2bd97c"/><circle cx="760" cy="220" r="14" fill="#f4c24d"/></svg>`,el,'top:900px');
  s.pl=N('div','c',PLANE(120),el,'top:900px');
  s.c=N('div','c tag',`🧠 SE CHANGER LES IDÉES`,el,'top:1110px;background:#f4c24d;color:#111;font-size:46px');
  sfx(20.54,'whoosh',1);sfx(20.6,'boom',.8);flash(20.54,.3);sfx(21.52,'pop',.8);
},(t,s)=>{pop(s.t,t,20.4,{from:1.8,blur:14});T(s.ar,{o:t>20.6?1:0});const k=ioC(P(t,20.6,1.6));const x=lerp(40,760,k),y=(1-k)*(1-k)*260+2*(1-k)*k*(-60)+k*k*220;T(s.pl,{x:(x-400),y:(y-150)*1,r:lerp(-30,30,k),o:t>20.6?1:0});s.ar.querySelector('.rt').style.strokeDashoffset=-t*60;pop(s.c,t,21.48,{dy:40})},{tr:'zoom',col:'#f4c24d',ch:C3});

// 9. SORTIR DU QUOTIDIEN — QUELQUES JOURS (carte d'embarquement)
scene(22.34,24.83,(el,s)=>{s.bg=['s12',87];
  s.t=N('div','c h',`SORTIR DU <span class="gold">QUOTIDIEN</span>`,el,'top:430px;font-size:86px');
  s.bp=N('div','c',`<div style="width:860px;border-radius:30px;overflow:hidden;box-shadow:0 40px 100px rgba(0,0,0,.6);background:#f7f5ef;color:#111;text-align:left">
    <div style="background:#1b5fd1;color:#fff;padding:20px 36px;display:flex;justify-content:space-between;align-items:center"><div class="m" style="font-size:28px">CARTE D'EMBARQUEMENT</div><div style="font-size:40px">✈️</div></div>
    <div style="display:flex;align-items:center;justify-content:space-between;padding:30px 40px"><div><div class="m" style="font-size:22px;color:#777">DÉPART</div><div class="h" style="font-size:96px;font-family:JB">LBV</div><div class="m" style="font-size:20px;color:#777">LIBREVILLE</div></div><div style="font-size:60px">→</div><div style="text-align:right"><div class="m" style="font-size:22px;color:#777">ARRIVÉE</div><div class="h ds" style="font-size:96px;font-family:JB;color:#1b5fd1">???</div><div class="m" style="font-size:20px;color:#777">TA DESTINATION</div></div></div>
    <div style="border-top:3px dashed #ccc;padding:20px 40px;display:flex;justify-content:space-between"><div class="m" style="font-size:24px">DURÉE</div><div class="h" style="font-size:34px;color:#1b5fd1">QUELQUES JOURS</div></div></div>`,el,'top:880px');
  sfx(22.66,'pop',.7);sfx(23.2,'swish',.6);sfx(24.32,'stamp',.9);
},(t,s)=>{pop(s.t,t,22.4,{dy:-50,blur:12});pop(s.bp,t,23.1,{dy:300,from:.9,r:-6});if(t>23.5)T(s.bp,{r:-2+Math.sin(t)*1,o:1,s:1});const ds=s.bp.querySelector('.ds');ds.textContent=t>23.3&&t<24.3?['DXB','CDG','CMN','IST','JFK','ABJ'][Math.floor(t*12)%6]:'???'},{tr:'left',col:'#1b5fd1',ch:C3});

// 10. UNE FOIS LÀ-BAS — D'AUTRES FAÇONS DE VIVRE, CULTURES, MANIÈRES DE PENSER
scene(24.83,31.07,(el,s)=>{
  s.t=N('div','c h',`UNE FOIS <span class="blue">LÀ-BAS</span>…`,el,'top:360px;font-size:90px');
  s.g=N('div','c',GLOBE(360),el,'top:640px');
  s.dc=N('div','c m',`ON DÉCOUVRE AUTRE CHOSE`,el,'top:870px;font-size:36px;color:#5aa9ff');
  const L=[["D'AUTRES FAÇONS DE VIVRE",27.43,'#f4c24d'],["D'AUTRES CULTURES",28.73,'#ff5c8a'],["D'AUTRES MANIÈRES DE PENSER",29.77,'#2bd97c']];
  s.L=L.map((r,i)=>{const e=N('div','c card',`<div style="padding:20px 40px;width:820px;border-left:10px solid ${r[2]};border-radius:20px"><div class="h" style="font-size:50px">${r[0]}</div></div>`,el,`top:${1000+i*130}px`);e._t=r[1];return e});
  sfx(25.37,'pop',.7);sfx(26.13,'shine',.6);L.forEach(r=>sfx(r[1],'pop2',.9));
},(t,s)=>{pop(s.t,t,24.9,{dy:-50,blur:12});pop(s.g,t,25.3,{from:.3});s.g.querySelector('.gl').setAttribute('transform',`translate(${(-t*60)%200},0)`);slide(s.dc,t,26.1,{dy:30});s.L.forEach((e,i)=>pop(e,t,e._t-.05,{dx:i%2?700:-700,from:.9,blur:10}))},{tr:'zoom',col:'#5aa9ff',ch:C3});

// 11. DES IDÉES PLEIN LA TÊTE — L'ESPRIT PLUS OUVERT — FAIRE BOUGER LES CHOSES CHEZ SOI
scene(31.07,36.99,(el,s)=>{s.bg=['s5',78];
  s.t=N('div','c h',`ON REVIENT AVEC DES<br><span class="gold">IDÉES</span> PLEIN LA TÊTE`,el,'top:380px;font-size:78px;line-height:1.02');
  s.B=[0,1,2,3,4].map(i=>N('div','c em','💡',el,`top:${620+Math.sin(i*1.3)*60}px;left:${260+i*140}px;font-size:90px`));
  s.o=N('div','c tag',`🔓 L'ESPRIT PLUS OUVERT`,el,'top:800px;background:#5aa9ff;color:#04101f;font-size:46px');
  s.m=N('div','c',gabonSVG(220,'#2bd97c'),el,'top:1010px');
  s.f=N('div','c h',`L'ENVIE DE FAIRE BOUGER<br>LES CHOSES <span class="green">CHEZ SOI</span>`,el,'top:1220px;font-size:60px;line-height:1.05');
  sfx(31.87,'pop',.6);[32.0,32.12,32.24,32.36,32.48].forEach(x=>sfx(x,'blip',.5));sfx(33.21,'pop2',.9);sfx(35.15,'shine',.7);
},(t,s)=>{pop(s.t,t,31.1,{dy:-50,blur:12});s.B.forEach((e,i)=>{pop(e,t,32.0+i*.12,{from:0,dy:60});if(t>32.6)T(e,{y:Math.sin(t*3+i)*10,o:1,s:1})});pop(s.o,t,33.15,{from:1.8});mapU(s.m,t,34.6);pop(s.f,t,35.1,{dy:50,blur:10})},{tr:'up',col:'#f4c24d',ch:C3});

// 12. UN VOYAGE, C'EST AUSSI UNE FAÇON DE GRANDIR
scene(36.99,39.43,(el,s)=>{s.bg=['s10',81];
  s.t=N('div','c h',`UN VOYAGE, C'EST AUSSI<br>UNE FAÇON DE`,el,'top:470px;font-size:76px;line-height:1.05');
  s.ar=N('div','c',`<svg viewBox="0 0 400 260" width="520"><path class="ln" d="M20 240 L120 170 L190 200 L300 80 L380 20" fill="none" stroke="#2bd97c" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="600" stroke-dashoffset="600"/><path d="M340 20 L385 15 L380 60" fill="none" stroke="#2bd97c" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" class="hd" opacity="0"/></svg>`,el,'top:800px');
  s.g=N('div','c h green glow',`GRANDIR`,el,'top:1080px;font-size:150px');
  sfx(37.37,'pop',.6);sfx(38.0,'riser',.5);sfx(38.83,'boom',1);flash(38.83,.3);shake(38.83,10);
},(t,s)=>{pop(s.t,t,37.05,{dy:-50,blur:12});T(s.ar,{o:1});s.ar.querySelector('.ln').style.strokeDashoffset=600*(1-oC(P(t,37.9,.9)));s.ar.querySelector('.hd').setAttribute('opacity',t>38.75?1:0);stampIn(s.g,t,38.8,-4)},{tr:'zoom',col:'#2bd97c',ch:C3});

// 13. CE QU'ON VIT LÀ-BAS, ON VEUT LE GARDER — RUES, PAYSAGES, FAMILLE, DÉCOUVERTES
scene(39.43,44.9,(el,s)=>{
  s.t=N('div','c h',`ON VEUT LE <span class="gold">GARDER</span>`,el,'top:360px;font-size:96px');
  const P0=[['img/r1.jpg','LES RUES',41.61,-260,640,-8],['img/r3.jpg','LES PAYSAGES',42.37,260,640,7],['img/r4.jpg','EN FAMILLE',43.75,-260,1080,5],['img/r2.jpg','LES DÉCOUVERTES',44.41,260,1080,-6]];
  s.P=P0.map(p=>{const e=N('div','c',POL(p[0],p[1],320),el,`top:${p[4]}px;left:${540+p[3]}px`);e._p=p;return e});
  sfx(40.43,'pop',.7);sfx(40.97,'success',.6);P0.forEach(p=>{sfx(p[2],'click',1);sfx(p[2]+.02,'pop2',.5);flash(p[2],.12)});
},(t,s)=>{pop(s.t,t,40.4,{from:1.6,blur:12});s.P.forEach(e=>{const p=e._p;pop(e,t,p[2]-.05,{from:1.6,r:p[5]*3,blur:10,rr:p[5]})})},{tr:'zoom',col:'#f4c24d',ch:C4});

// 14. ON FILME, ON PHOTOGRAPHIE, ON ENREGISTRE TOUT
scene(44.9,48.23,(el,s)=>{s.ft=['s19',141];
  s.rec=N('div','',RECO,el,'position:absolute;inset:0');
  s.L=[['🎥 ON FILME',45.53,'#ff3b3b'],['📸 ON PHOTOGRAPHIE',46.27,'#f4c24d'],['💾 ON ENREGISTRE TOUT',47.01,'#5aa9ff']].map((r,i)=>{const e=N('div','c tag',r[0],el,`top:${560+i*170}px;background:${r[2]};color:#111;font-size:54px;padding:18px 36px`);e._t=r[1];return e});
  s.cnt=N('div','c m',`📁 0 FICHIERS`,el,'top:1130px;font-size:40px;color:#fff');
  [45.53,46.27,47.01].forEach(x=>{sfx(x,'click',1);flash(x,.2)});sfx(47.3,'pop',.6);
},(t,s)=>{s.rec.querySelector('.rd').style.opacity=Math.floor(t*2)%2?.2:1;s.L.forEach((e,i)=>stampIn(e,t,e._t-.03,i%2?3:-3));s.cnt.textContent='📁 '+Math.round(2847*oC(P(t,45.6,2.4))).toLocaleString('fr-FR').replace(/\u202f/g,' ')+' FICHIERS';T(s.cnt,{o:t>45.6?1:0})},{tr:'zoom',col:'#ff3b3b',ch:C4});

// 15. LE TÉLÉPHONE A DES LIMITES — AU MILIEU DU SÉJOUR — STOCKAGE SATURÉ
scene(48.23,55.32,(el,s)=>{
  s.t=N('div','c h',`LE SEUL <span class="red">PROBLÈME</span>…`,el,'top:300px;font-size:84px');
  s.ph=N('div','c',phone(500,900,`<img src="img/r3.jpg" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover"><div class="m" style="position:absolute;left:24px;top:40px;font-size:28px;display:flex;align-items:center;gap:10px"><span class="rd" style="width:20px;height:20px;border-radius:50%;background:#ff3b30;display:inline-block"></span>REC 00:47</div>
    <div style="position:absolute;left:24px;right:24px;bottom:40px;background:rgba(0,0,0,.65);border-radius:20px;padding:16px 20px"><div style="display:flex;justify-content:space-between;font-weight:800;font-size:26px"><span>Stockage iPhone</span><span class="sv">0 %</span></div><div style="height:16px;border-radius:8px;background:rgba(255,255,255,.2);margin-top:10px;overflow:hidden"><i class="fill" style="display:block;height:100%;width:0"></i></div></div>
    <div class="al" style="position:absolute;left:30px;right:30px;top:300px;background:rgba(245,245,247,.97);color:#111;border-radius:30px;padding:30px;text-align:center;opacity:0"><div style="font-size:70px">⚠️</div><div style="font-weight:900;font-size:40px;margin-top:8px">Stockage saturé</div><div style="font-weight:600;font-size:26px;color:#555;margin-top:10px">Impossible de prendre la photo.</div></div>`),el,'top:950px');
  s.li=N('div','c tag',`📱 LE TÉLÉPHONE A DES LIMITES`,el,'top:1460px;background:#fff;color:#111;font-size:40px');
  s.ms=N('div','c tag',`✈️ AU MILIEU DU SÉJOUR…`,el,'top:1460px;background:#f4c24d;color:#111;font-size:40px');
  sfx(48.3,'whoosh',.5);sfx(49.85,'pop',.6);sfx(50.89,'pop2',.8);sfx(52.06,'pop',.7);sfx(52.96,'riser',.5);sfx(53.86,'error',1.1);sfx(53.9,'glitch',.6);shake(53.86,16);flash(53.86,.25);sfx(54.74,'impact',.9);
},(t,s)=>{pop(s.t,t,48.3,{dy:-50,blur:12});T(s.ph,{y:(1-oQ(P(t,48.5,.5)))*700,ry:Math.sin(t*1.5)*6,o:1,s:1});
  s.ph.querySelector('.rd').style.opacity=Math.floor(t*2)%2?.2:1;const v=lerp(60,100,oC(P(t,49.6,4.2)));const col=v>95?'#ff3b3b':v>85?'#f4c24d':'#2bd97c';const f=s.ph.querySelector('.fill');f.style.width=v+'%';f.style.background=col;s.ph.querySelector('.sv').textContent=Math.round(v)+' %';
  const al=s.ph.querySelector('.al');al.style.opacity=t>53.86?1:0;al.style.transform=`scale(${t<53.86?.6:oB(P(t,53.86,.3))})`;if(t>53.86&&t<54.2)T(s.ph,{x:Math.sin(t*90)*14,o:1,s:1});
  pop(s.li,t,50.85,{dy:30});if(t>52)s.li.style.opacity=0;pop(s.ms,t,52.0,{dy:30});if(t>53.8)s.ms.style.opacity=0},{tr:'up',col:'#ff3b3b',ch:C4});

// 16. AVEC iCLOUD+ — RÉGLER DÉFINITIVEMENT CE PROBLÈME — PLUS DE STOCKAGE
scene(55.32,60.54,(el,s)=>{s.bg=['s12',87];
  s.i=N('div','c',`<div style="display:flex;align-items:center;gap:24px">${ico('icloud',150,'#3693f3')}<div class="h" style="font-size:130px">iCLOUD<span class="blue">+</span></div></div>`,el,'top:520px');
  s.r=N('div','c h',`RÈGLE <span class="green">DÉFINITIVEMENT</span><br>CE PROBLÈME`,el,'top:760px;font-size:70px;line-height:1.05');
  s.st=N('div','c card',STOR('STOCKAGE iPHONE','#ff3b3b'),el,'top:1060px');
  sfx(55.5,'boom',1);sfx(55.55,'shine',.8);flash(55.5,.35);sfx(57.22,'pop',.8);sfx(58.68,'click',.8);sfx(59.3,'success',1);
},(t,s)=>{pop(s.i,t,55.45,{from:.3,blur:14});pop(s.r,t,56.9,{dy:50,blur:10});pop(s.st,t,58.2,{dy:60});const k=oC(P(t,59.3,.6));bar(s.st,lerp(100,25,k),t>59.3?'#2bd97c':'#ff3b3b')},{tr:'zoom',col:'#3693f3',ch:C5});

// 17. AVEC UNE CARTE APPLE QUE TU RECHARGES SUR TON APPLE STORE
scene(60.54,63.8,(el,s)=>{s.bg=['s12',87];
  s.t=N('div','c h',`AVEC UNE`,el,'top:340px;font-size:80px');
  s.rays=N('div','c',RAYS,el,'top:720px');
  s.card=N('div','c',appleCard(300),el,'top:720px');
  s.lb=N('div','c h gold glow',`CARTE APPLE`,el,'top:1010px;font-size:100px');
  s.rc=N('div','c tag',`🔄 À RECHARGER SUR TON APPLE STORE`,el,'top:1160px;background:#0a84ff;color:#fff;font-size:38px');
  sfx(60.6,'whoosh',.5);sfx(61.0,'riser',.5);sfx(61.36,'boom',1.1);sfx(61.4,'shine',.8);flash(61.36,.45);shake(61.36,14);sfx(62.42,'pop',.8);
},(t,s)=>{pop(s.t,t,60.6,{dy:-50,blur:12});T(s.rays,{r:t*25,s:t<61.36?0:oB(P(t,61.36,.4)),o:t>61.36?1:0});pop(s.card,t,61.3,{from:.2,r:-25,blur:16});if(t>61.7)T(s.card,{ry:Math.sin(t*1.8)*16,rx:6,o:1,s:1});pop(s.lb,t,61.6,{from:1.8,blur:10});pop(s.rc,t,62.38,{dy:40})},{tr:'zoom',col:'#f4c24d',ch:C5});

// 18. PLUS DE STOCKAGE iCLOUD SUR TON IPHONE (forfaits)
scene(63.8,68.0,(el,s)=>{
  s.t=N('div','c h',`PLUS DE STOCKAGE<br><span class="blue">iCLOUD</span> SUR TON iPHONE`,el,'top:380px;font-size:78px;line-height:1.02');
  s.p=N('div','c',`<div style="display:flex;flex-direction:column;gap:20px">${[['50 Go','#2a2a33'],['200 Go','#0a84ff'],['2 To','#2a2a33']].map((p,i)=>`<div class="pl" style="width:760px;padding:26px 36px;border-radius:26px;background:${p[1]};display:flex;align-items:center;justify-content:space-between;box-shadow:0 20px 50px rgba(0,0,0,.4)"><div style="display:flex;align-items:center;gap:20px">${ico('icloud',60,'#fff')}<div class="h" style="font-size:56px">${p[0]}</div></div><div class="h" style="font-size:50px">${i==1?'✓':''}</div></div>`).join('')}</div>`,el,'top:900px');
  sfx(63.98,'pop',.6);[65.0,65.15,65.3].forEach(x=>sfx(x,'pop2',.6));sfx(66.34,'click',1);sfx(66.4,'success',.8);
},(t,s)=>{pop(s.t,t,63.85,{dy:-50,blur:12});T(s.p,{o:1});s.p.querySelectorAll('.pl').forEach((e,i)=>{const x=65+i*.15;e.style.transform=`scale(${t<x?0:oB(P(t,x,.35))*(i==1&&t>66.34?1+.05*Math.exp(-(t-66.34)*5):1)})`;e.style.opacity=i==1||t<66.34?1:.45})},{tr:'up',col:'#0a84ff',ch:C5});

// 19. APPLE MUSIC, SNAPCHAT+, CAPCUT PRO ET BIEN D'AUTRES
scene(68.0,73.34,(el,s)=>{
  s.t=N('div','c h',`ET AUSSI T'ABONNER À…`,el,'top:380px;font-size:78px');
  const D=[[tileI(IMG('applemusic.png'),'APPLE MUSIC','#fa2d48'),69.58,330,760],[tileI(IMG('snapplus.jpg'),'SNAPCHAT+','#fffc00'),70.62,750,760],[tileI(IMG('capcut.jpg'),'CAPCUT PRO','#fff'),71.54,540,1080]];
  s.D=D.map((d,i)=>{const e=N('div','c',d[0],el,`top:${d[3]}px;left:${d[2]}px`);e._t=d[1];return e});
  s.more=N('div','tag c',`+ BIEN D'AUTRES`,el,'top:1390px;background:#f4c24d;color:#111;font-size:48px');
  sfx(68.05,'whoosh',.5);D.forEach(d=>{sfx(d[1],'popup',.9);sfx(d[1]+.03,'click',.5)});sfx(72.64,'pop',.9);
},(t,s)=>{pop(s.t,t,68.1,{dy:-50,blur:12});s.D.forEach((e,i)=>{pop(e,t,e._t-.05,{from:0,dy:-120,r:(i%2?12:-12)});if(t>e._t+.4)T(e,{y:Math.sin(t*2.5+i*1.7)*9,o:1,r:Math.sin(t*1.5+i)*3})});pop(s.more,t,72.6,{from:2})},{tr:'spin',col:'#a07cff',ch:C5});

// 20. POUR L'AVOIR AU GABON, C'EST SIMPLE
scene(73.34,75.06,(el,s)=>{s.bg=['s17',193];
  s.t=N('div','c h',`POUR L'AVOIR<br>AU <span class="green">GABON</span>`,el,'top:520px;font-size:100px;line-height:1');
  s.m=N('div','c',gabonSVG(260,'#2bd97c'),el,'top:850px');
  s.s=N('div','c tag',`C'EST SIMPLE ✓`,el,'top:1100px;background:#2bd97c;color:#04150b;font-size:52px');
  sfx(73.82,'pop',.8);sfx(74.7,'success',.8);
},(t,s)=>{pop(s.t,t,73.38,{dy:-50,blur:12});mapU(s.m,t,73.6);pop(s.s,t,74.65,{from:1.8})},{tr:'zoom',col:'#2bd97c',ch:C6});

// 21. CONTACTE ARCHANGE THE STORE
scene(75.06,79.07,(el,s)=>{s.bg=['s17',193];
  s.t=N('div','c m',`IL TE SUFFIT DE CONTACTER`,el,'top:380px;font-size:40px;color:#2bd97c');
  s.logo=N('div','c',LOGO(780),el,'top:860px');
  s.ln=N('div','c',`<div style="width:760px;height:3px;background:linear-gradient(90deg,transparent,#f4c24d,transparent)"></div>`,el,'top:1080px');
  s.ref=N('div','c m',`LE STORE EN LIGNE DE RÉFÉRENCE AU GABON`,el,'top:1130px;font-size:32px;color:#f4c24d');
  sfx(75.7,'pop',.6);sfx(75.7,'riser',.5);sfx(76.2,'boom',1);sfx(76.24,'shine',.8);flash(76.2,.45);shake(76.2,10);sfx(77.26,'whoosh2',.4);sfx(78.65,'click',.5);
},(t,s)=>{slide(s.t,t,75.1,{dy:-40});const lk=P(t,76.17,.5);T(s.logo,{s:t<76.17?0:lerp(1.6,1,oQ(lk)),o:clamp(lk*3),b:(1-oQ(lk))*24});
  s.ln.firstChild.style.width=760*oC(P(t,77.2,.5))+'px';T(s.ln,{o:1});slide(s.ref,t,77.3,{dy:30})},{tr:'zoom',col:'#f4c24d',ch:C6});

// 22. AIRTEL MONEY — LE TOUR EST JOUÉ
scene(79.07,81.71,(el,s)=>{
  s.ph=N('div','c',phone(560,980,`<div style="position:absolute;inset:0;background:linear-gradient(180deg,#e40000,#8a0000)"></div>
   <div style="position:absolute;top:100px;left:0;right:0;text-align:center">${ico('airtel',120)}<div class="h" style="font-size:56px;margin-top:10px">AIRTEL MONEY</div></div>
   <div style="position:absolute;left:36px;right:36px;top:420px;background:rgba(0,0,0,.25);border-radius:26px;padding:26px;text-align:left"><div class="m" style="font-size:22px;opacity:.8;letter-spacing:.05em">BÉNÉFICIAIRE</div><div style="font-weight:800;font-size:38px">Archange The Store</div><div class="m" style="font-size:22px;opacity:.8;margin-top:14px;letter-spacing:.05em">PAIEMENT</div><div style="font-weight:800;font-size:38px">Carte Apple</div></div>
   <div class="st" style="position:absolute;left:36px;right:36px;bottom:90px;height:110px;border-radius:26px;background:#fff;color:#c00000;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:40px">PAYER</div>
   <div class="ok" style="position:absolute;inset:0;background:#0f9d58;display:flex;flex-direction:column;align-items:center;justify-content:center;opacity:0"><div style="width:200px;height:200px;border-radius:50%;background:#fff;color:#0f9d58;font-size:130px;font-weight:900;display:flex;align-items:center;justify-content:center">✓</div><div class="h" style="font-size:60px;margin-top:30px">PAIEMENT<br>RÉUSSI</div></div>`),el,'top:860px');
  s.tq=N('div','c h',`TRANQUILLEMENT`,el,'top:240px;font-size:80px');
  s.j=N('div','tag c',`ET LE TOUR EST JOUÉ ✨`,el,'top:1420px;background:#f4c24d;color:#111;font-size:40px');
  sfx(79.97,'pop',.8);sfx(80.4,'click',.8);sfx(80.7,'success',1);sfx(80.72,'coin',.6);flash(80.7,.3);
},(t,s)=>{T(s.ph,{y:(1-oQ(P(t,79.07,.45)))*500,ry:Math.sin(t*1.5)*8,o:1,s:1});slide(s.tq,t,79.4,{dx:-300});
  const st=s.ph.querySelector('.st');st.style.transform=`scale(${t>80.4&&t<80.55?.93:1})`;st.textContent=t>80.55?'…':'PAYER';
  const ok=s.ph.querySelector('.ok');ok.style.opacity=clamp((t-80.7)/.15);ok.firstChild.style.transform=`scale(${t<80.7?0:oB(P(t,80.7,.35))})`;pop(s.j,t,81.25,{from:2})},{tr:'up',col:'#e40000',ch:C6});

// 23. CONTACTS
scene(81.71,85.93,(el,s)=>{s.bg=['s19',141];
  s.e=N('div','c h',`ENVOIE-NOUS<br>UN <span class="green">MESSAGE</span>`,el,'top:360px;font-size:100px;line-height:1');
  s.wa=N('div','c card',`<div style="display:flex;align-items:center;gap:30px;padding:36px 46px;width:940px"><div style="width:150px;height:150px;border-radius:40px;background:#25D366;display:flex;align-items:center;justify-content:center">${ico('whatsapp',100)}</div><div style="text-align:left"><div class="m" style="font-size:28px;color:#25D366">WHATSAPP</div><div class="h num" style="font-size:72px;font-family:JB;letter-spacing:-.03em"></div></div></div>`,el,'top:760px');
  s.ig=N('div','c card',`<div style="display:flex;align-items:center;gap:30px;padding:36px 46px;width:940px"><div style="width:150px;height:150px;border-radius:40px;background:radial-gradient(circle at 30% 107%,#fdf497 0%,#fd5949 45%,#d6249f 60%,#285AEB 90%);display:flex;align-items:center;justify-content:center">${ico('instagram',96)}</div><div style="text-align:left"><div class="m" style="font-size:28px;color:#ff5c8a">INSTAGRAM</div><div class="h" style="font-size:60px;text-transform:none">@archangethestore_</div></div></div>`,el,'top:1060px');
  s.sc=N('div','tag c',`📲 LE NUMÉRO EST À L'ÉCRAN`,el,'top:1290px;background:rgba(37,211,102,.18);color:#7dffb0');
  sfx(82.79,'notif',.9);for(let i=0;i<14;i++)sfx(82.87+i*.06,'key',.3);sfx(83.55,'pop2',.5);sfx(85.49,'pop',.9);
},(t,s)=>{pop(s.e,t,81.76,{dy:-60,blur:12});pop(s.wa,t,82.72,{dx:-700,from:.9,blur:10});
  const num='+33 7 51 23 78 53';s.wa.querySelector('.num').textContent=num.slice(0,Math.floor(clamp((t-82.87)/.85)*num.length))||' ';
  pop(s.ig,t,85.0,{dx:700,from:.9,blur:10});pop(s.sc,t,83.5,{dy:30})},{tr:'zoom',col:'#25D366',ch:C7});

// 24. ET TOI, VERS QUELLE DESTINATION T'ENVOLERAIS-TU ? — FIN
scene(85.93,93.9,(el,s)=>{s.ft=['s6',153,.8,30];
  s.t=N('div','c h',`ET TOI ?`,el,'top:400px;font-size:120px');
  s.g=N('div','c',GLOBE(300),el,'top:680px');
  s.pl=N('div','c',PLANE(110),el,'top:680px');
  s.q=N('div','c h',`VERS QUELLE <span class="gold">DESTINATION</span><br>T'ENVOLERAIS-TU ?`,el,'top:920px;font-size:66px;line-height:1.05');
  s.cm=N('div','c card',`<div style="width:900px;padding:30px 36px;text-align:left;white-space:normal;background:rgba(10,10,14,.75);border-radius:36px"><div class="m" style="font-size:24px;color:#888">COMMENTAIRES</div>
    <div style="display:flex;align-items:center;gap:20px;margin-top:22px"><div style="width:90px;height:90px;border-radius:50%;background:#2a2a33;display:flex;align-items:center;justify-content:center;font-size:50px">👤</div>
    <div style="flex:1;background:rgba(255,255,255,.08);border-radius:40px;padding:20px 28px;font-weight:800;font-size:40px"><span class="ty" style="color:#5aa9ff"></span><span class="cu" style="color:#5aa9ff">|</span></div></div></div>`,el,'top:1170px');
  s.end=N('div','c',`<div style="background:rgba(5,5,6,.82);padding:60px 70px;border-radius:40px">${LOGO(600)}<div class="m" style="font-size:30px;margin-top:30px;color:#25D366">WHATSAPP · +33 7 51 23 78 53</div><div class="m" style="font-size:30px;margin-top:10px;color:#ff5c8a;text-transform:none">IG · @archangethestore_</div></div>`,el,'top:860px');
  sfx(86.15,'impact',.8);sfx(87.5,'whoosh',.6);sfx(89.51,'pop',.8);for(let i=0;i<10;i++)sfx(90.8+i*.07,'key',.35);sfx(91.11,'notif',.9);sfx(91.95,'boom',.9);sfx(91.99,'shine',.6);flash(91.95,.4);
},(t,s)=>{
  const ph=t<91.9?0:1;[s.t,s.g,s.pl,s.q,s.cm].forEach(e=>e.style.display=ph==0?'':'none');s.end.style.display=ph==1?'':'none';
  stampIn(s.t,t,86.13,-4);pop(s.g,t,86.6,{from:.3});s.g.querySelector('.gl').setAttribute('transform',`translate(${(-t*60)%200},0)`);const a=(t-87.4)*2.2;T(s.pl,{x:Math.cos(a)*200,y:Math.sin(a)*90,r:a*57.3+90,o:t>87.4?1:0});
  pop(s.q,t,89.1,{dy:50,blur:12});pop(s.cm,t,90.6,{dy:120,from:.9});const tx='Zanzibar 🏝️ sans hésiter';s.cm.querySelector('.ty').textContent=tx.slice(0,Math.floor(clamp((t-90.8)/.9)*tx.length));s.cm.querySelector('.cu').style.opacity=Math.floor(t*3)%2;
  pop(s.end,t,91.95,{from:.5,blur:18});
},{tr:'zoom',col:'#f4c24d',ch:C8});
