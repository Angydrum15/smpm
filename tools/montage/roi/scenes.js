// ============ MONTAGE « ROI » — scènes (attention : ne pas utiliser s.a s.b s.ch s.bg s.el s.col comme éléments) ============
const CROWN=(w,c='#f4c24d')=>`<svg viewBox="-60 -50 120 90" width="${w}"><path d="M-50 30 L-55 -25 L-25 0 L0 -40 L25 0 L55 -25 L50 30 Z" fill="${c}" stroke="#fff3c4" stroke-width="3" stroke-linejoin="round"/><rect x="-50" y="28" width="100" height="14" rx="4" fill="${c}" stroke="#fff3c4" stroke-width="3"/><circle cx="0" cy="-40" r="6" fill="#ff5c8a"/><circle cx="-55" cy="-25" r="5" fill="#5aa9ff"/><circle cx="55" cy="-25" r="5" fill="#5aa9ff"/><circle cx="0" cy="12" r="7" fill="#ff5c8a"/></svg>`;
const bubble=(txt,side,col)=>`<div style="max-width:780px;white-space:normal;text-align:left;background:${col};color:${side=='r'?'#fff':'#fff'};padding:24px 34px;border-radius:${side=='r'?'36px 36px 8px 36px':'36px 36px 36px 8px'};font-weight:800;font-size:52px;line-height:1.15;box-shadow:0 20px 50px rgba(0,0,0,.5)">${txt}</div>`;
const meter=(lbl,col)=>`<div class="card" style="width:820px;padding:30px 38px;text-align:left"><div style="display:flex;justify-content:space-between;align-items:baseline"><div class="m" style="font-size:28px;color:#bbb;letter-spacing:.08em">${lbl}</div><div class="h mv" style="font-size:70px;font-family:JB;color:${col}">0 %</div></div><div class="bar" style="height:30px;margin-top:16px;border-radius:15px"><i class="fill" style="width:0;background:linear-gradient(90deg,${col}88,${col});border-radius:15px"></i></div></div>`;
const xmark=(w)=>`<svg viewBox="-50 -50 100 100" width="${w}"><path class="x1" d="M-40 -40 L40 40" stroke="#ff3b3b" stroke-width="12" stroke-linecap="round" pathLength="100" stroke-dasharray="100"/><path class="x2" d="M40 -40 L-40 40" stroke="#ff3b3b" stroke-width="12" stroke-linecap="round" pathLength="100" stroke-dasharray="100"/></svg>`;
function drawX(e,t,t0){e.querySelector('.x1').style.strokeDashoffset=100*(1-P(t,t0,.16));e.querySelector('.x2').style.strokeDashoffset=100*(1-P(t,t0+.1,.16));e.style.opacity=t>t0?1:0}

// 1. AU GABON, TOUS LES HOMMES D'ACCORD
scene(0,3.66,(el,s)=>{s.bg=['s2',132];
  s.k=N('div','c m',`<span style="color:#ff3b3b">●</span> ACTUELLEMENT AU GABON`,el,'top:430px;font-size:36px;color:#aaa');
  s.map=N('div','c',gabonSVG(330),el,'top:650px');
  let g='';for(let i=0;i<10;i++)g+=`<div class="mm" style="width:84px;height:84px;margin:8px;border-radius:50%;background:#5aa9ff;display:inline-flex;align-items:center;justify-content:center;font-size:52px;font-weight:900;color:#fff;position:relative">♂<span class="ck" style="position:absolute;right:-6px;bottom:-6px;width:36px;height:36px;border-radius:50%;background:#2bd97c;font-size:24px;line-height:36px;color:#04150b;transform:scale(0)">✓</span></div>`;
  s.grid=N('div','c',g,el,'top:1000px;width:560px;white-space:normal;line-height:0');s.dots=[...s.grid.children];
  s.t=N('div','c h',`TOUS <span class="gold">D'ACCORD</span><br>SUR UNE CHOSE`,el,'top:1250px;font-size:96px;line-height:1');
  sfx(0.03,'boom',1);sfx(0.77,'pop',.6);for(let i=0;i<10;i++)sfx(1.49+i*.05,'tick',.25);sfx(2.51,'success',.6);sfx(3.2,'impact',.7);shake(3.2,10);
},(t,s)=>{
  slide(s.k,t,0,{dy:-40});
  const k1=P(t,.05,1);s.map.querySelector('.gline').style.strokeDashoffset=1000*(1-oC(k1));s.map.querySelector('.gfill').style.opacity=oC(P(t,.4,.5));
  const pr=s.map.querySelector('.ring');const pk=(t*1.5)%1;pr.setAttribute('r',16+40*pk);pr.style.opacity=1-pk;T(s.map,{ry:Math.sin(t*1.4)*14,rx:10,o:1,s:lerp(.7,1,oB(P(t,.05,.5)))});
  s.dots.forEach((d,i)=>{const td=1.49+i*.05;d.style.transform=`scale(${t<td?0:oB(P(t,td,.25))})`;d.querySelector('.ck').style.transform=`scale(${t<2.51+i*.04?0:oB(P(t,2.51+i*.04,.25))})`});
  pop(s.t,t,2.9,{from:1.8,blur:16});
},{tr:'zoom',col:'#5aa9ff',ch:'01 · LE CONSTAT',wh:false});

// 2. « TOI, TU ES UN VRAI HOMME »
scene(3.66,8.83,(el,s)=>{s.bg=['s1',127];
  s.lb=N('div','c m',`UNE FILLE DE LA <span class="rose">NOUVELLE GÉNÉRATION</span>`,el,'top:380px;font-size:34px;color:#bbb');
  s.bu=N('div','c',bubble('<span class="tx"></span>','l','linear-gradient(135deg,#ff5c8a,#c13584)'),el,'top:640px');s.tx=s.bu.querySelector('.tx');
  s.q=N('div','c h',`CE N'EST PAS<br>TOUJOURS UN`,el,'top:960px;font-size:92px;line-height:1');
  s.cp=N('div','c h',`COMPLIMENT`,el,'top:1170px;font-size:120px;color:#5aa9ff');
  s.x=N('div','c',xmark(620),el,'top:1170px');
  sfx(3.66,'swish',.6);sfx(4.03,'pop2',.5);sfx(5.6,'notif',.8);for(let i=0;i<9;i++)sfx(5.7+i*.13,'key',.25);sfx(7.19,'whoosh',.5);sfx(8.31,'slash',.9);sfx(8.38,'error',.5);shake(8.31,14);
},(t,s)=>{
  slide(s.lb,t,3.9,{dy:-40});pop(s.bu,t,5.55,{dx:-300,from:.7,blur:10});typeText(s.tx,t,5.62,6.9,'« Toi, tu es un vrai homme » 💯');
  if(t>6.7)T(s.bu,{s:1+.03*Math.sin(t*8),o:1});
  pop(s.q,t,7.19,{dy:60,blur:12});pop(s.cp,t,7.86,{from:.3});drawX(s.x,t,8.31);T(s.x,{o:t>8.31?1:0});
},{tr:'left',col:'#ff5c8a',ch:'01 · LE CONSTAT'});

// 3. L'IDIOT QUI PAYE TOUT SANS RÉFLÉCHIR
scene(8.83,12.22,(el,s)=>{
  s.tr_=N('div','c m',`TRADUCTION :`,el,'top:380px;font-size:44px;color:#f4c24d');
  s.id=N('div','c h',`L'<span class="red">IDIOT</span> QUI<br>PAYE TOUT`,el,'top:600px;font-size:130px;line-height:.98');
  s.wal=N('div','c',`<svg viewBox="-110 -70 220 140" width="300"><rect x="-100" y="-60" width="200" height="120" rx="18" fill="#3a2a1a" stroke="#c89b5b" stroke-width="6"/><rect x="40" y="-22" width="70" height="44" rx="10" fill="#4a3522" stroke="#c89b5b" stroke-width="5"/><circle cx="62" cy="0" r="7" fill="#f4c24d"/></svg>`,el,'top:960px');
  s.bills=[...Array(7)].map((_,i)=>N('div','c',bill(170),el,'top:930px'));
  s.br=N('div','c',`<div style="display:flex;align-items:center;gap:22px"><span class="em" style="font-size:90px">🧠</span><div style="width:150px;height:76px;border-radius:38px;background:#333;position:relative"><div class="kn" style="position:absolute;top:8px;left:8px;width:60px;height:60px;border-radius:50%;background:#2bd97c"></div></div><div class="m sw" style="font-size:44px;color:#2bd97c">ON</div></div>`,el,'top:1250px');
  sfx(8.83,'impact',.7);sfx(9.84,'whoosh2',.5);sfx(10.25,'stamp',.8);shake(10.25,10);for(let i=0;i<7;i++)sfx(10.72+i*.09,'coin',.3);sfx(11.57,'click',1);sfx(11.62,'down',.6);
},(t,s)=>{
  slide(s.tr_,t,8.85,{dx:-260});pop(s.id,t,10.2,{from:2.4,blur:20,r:-5,rr:-2});
  pop(s.wal,t,10.5,{from:0,dy:100});
  s.bills.forEach((b,i)=>{const t0=10.72+i*.09,d=t-t0;if(d<0){b.style.opacity=0;return}const a=-Math.PI/2+(i-3)*.32;T(b,{x:Math.cos(a)*d*700,y:Math.sin(a)*d*900+900*d*d,r:d*300*(i%2?1:-1),o:clamp(1.4-d),s:.9})});
  pop(s.br,t,11.2,{dy:60});const off=t>11.57;s.br.querySelector('.kn').style.left=(off?82:8)+'px';s.br.querySelector('.kn').style.background=off?'#ff3b3b':'#2bd97c';const sw=s.br.querySelector('.sw');sw.textContent=off?'OFF':'ON';sw.style.color=off?'#ff3b3b':'#2bd97c';
},{tr:'zoom',col:'#ff3b3b',ch:'02 · LE PIÈGE'});

// 4. AU DÉBUT, DOUCEMENT — conversation
scene(12.22,18.85,(el,s)=>{
  s.t=N('div','c h',`AU DÉBUT,<br><span class="rose">ÇA COMMENCE DOUCEMENT</span>`,el,'top:390px;font-size:76px;line-height:1.05');
  s.ph=N('div','c',phone(620,980,`<div style="position:absolute;inset:0;background:#0b141a"></div><div style="position:absolute;left:0;right:0;top:0;height:150px;background:#1f2c34;display:flex;align-items:flex-end;padding:0 30px 22px;gap:18px"><div style="width:64px;height:64px;border-radius:50%;background:#ff5c8a;display:flex;align-items:center;justify-content:center;font-size:36px">♀</div><div style="text-align:left"><div style="font-weight:800;font-size:34px">Elle 💕</div><div style="font-size:22px;color:#8fa">en ligne</div></div></div>
   <div class="b1" style="position:absolute;left:24px;top:200px;max-width:470px;background:#1f2c34;padding:18px 24px;border-radius:24px 24px 24px 6px;font-size:36px;font-weight:600;text-align:left;white-space:normal">T'es pas comme les autres ✨</div>
   <div class="b2" style="position:absolute;left:24px;top:330px;max-width:500px;background:#1f2c34;padding:18px 24px;border-radius:24px 24px 24px 6px;font-size:36px;font-weight:600;text-align:left;white-space:normal">Toi au moins, t'es un vrai homme 💯</div>
   <div class="b3" style="position:absolute;right:24px;top:500px;max-width:420px;background:#005c4b;padding:18px 24px;border-radius:24px 24px 6px 24px;font-size:36px;font-weight:600;text-align:left;white-space:normal">Ah bon ? 😎</div>
   <div class="ty m" style="position:absolute;left:30px;bottom:40px;font-size:24px;color:#8a9;letter-spacing:.04em;text-transform:none">Elle écrit…</div>`),el,'top:1000px');
  sfx(12.22,'whoosh',.55);sfx(13.94,'notif',.9);sfx(16.44,'notif',.9);sfx(17.9,'pop',.6);sfx(18.36,'click',.6);
},(t,s)=>{
  pop(s.t,t,12.3,{dy:-60,blur:12});const up=oC(P(t,13.6,.4));T(s.t,{y:-up*60,s:1-up*.2,o:1});
  pop(s.ph,t,13.0,{dy:700,from:.9});
  const b=(c,t0)=>{const e=s.ph.querySelector(c);e.style.transform=`scale(${t<t0?0:oB(P(t,t0,.3))})`;e.style.transformOrigin=c=='.b3'?'100% 100%':'0 100%'};b('.b1',13.94);b('.b2',16.44);b('.b3',18.0);
  s.ph.querySelector('.ty').style.opacity=(t>13.2&&t<13.94)||(t>15.6&&t<16.44)?.4+.6*Math.abs(Math.sin(t*6)):0;
},{tr:'up',col:'#ff5c8a',ch:'02 · LE PIÈGE'});

// 5. TU BOMBES LE TORSE / TU TE SENS IMPORTANT
scene(18.85,21.57,(el,s)=>{
  s.mu=N('div','c em',`💪`,el,'top:560px;font-size:300px');
  s.t=N('div','c h',`TU BOMBES<br><span class="gold">LE TORSE</span>`,el,'top:870px;font-size:120px;line-height:.98');
  s.me=N('div','c',meter('IMPORTANCE','#f4c24d'),el,'top:1170px');
  sfx(19.6,'boom',.9);shake(19.6,16);flash(19.6,.3);sfx(20.6,'riser',.5);sfx(20.99,'success',.6);
},(t,s)=>{
  pop(s.mu,t,19.44,{from:0,r:-20});if(t>19.8)T(s.mu,{s:1+.08*Math.abs(Math.sin(t*5)),o:1,r:Math.sin(t*5)*4});
  pop(s.t,t,19.6,{from:2,blur:16});pop(s.me,t,20.4,{dy:80});
  const k=oC(P(t,20.6,.6));s.me.querySelector('.fill').style.width=(k*100)+'%';s.me.querySelector('.mv').textContent=Math.round(k*100)+' %';
},{tr:'spin',col:'#f4c24d',ch:'02 · LE PIÈGE'});

// 6. TU ENVOIES DES SOUS : coiffure, connexion, chaussures
scene(21.57,25.81,(el,s)=>{s.bg=['s16',139];
  s.t=N('div','c h',`ALORS TU <span class="green">ENVOIES</span>…`,el,'top:380px;font-size:96px');
  const it=[['💇🏾‍♀️'.replace('💇🏾‍♀️','✂️'),'Coiffure','20 000 F'],['📶','Connexion','5 000 F'],['👠','Chaussures de la fête','35 000 F']];
  s.rc=it.map((v,i)=>N('div','c card',`<div style="display:flex;align-items:center;gap:24px;padding:24px 34px;width:860px"><span class="em" style="font-size:64px">${v[0]}</span><div style="flex:1;text-align:left"><div style="font-weight:800;font-size:44px">${v[1]}</div><div class="m" style="font-size:22px;color:#8fd;letter-spacing:.06em">TRANSFERT ENVOYÉ ✓</div></div><div class="h" style="font-family:JB;font-size:52px;color:#ff5c8a">−${v[2]}</div></div>`,el,`top:${620+i*190}px`));
  s.tot=N('div','c m',`TOTAL : <span class="tv">0</span> F`,el,'top:1240px;font-size:52px;color:#ff3b3b');
  sfx(21.57,'whoosh',.6);[22.87,23.73,24.69].forEach((x,i)=>{sfx(x,'coin',.6);sfx(x+.04,'whoosh2',.4)});
},(t,s)=>{
  pop(s.t,t,21.6,{dy:-60,blur:12});
  [22.87,23.73,24.69].forEach((x,i)=>pop(s.rc[i],t,x,{dx:i%2?600:-600,from:.9,blur:10}));
  const v=t<22.87?0:t<23.73?20000:t<24.69?25000:60000;const prev=t<23.73?0:t<24.69?20000:25000;const lt=t<22.87?0:t<23.73?22.87:t<24.69?23.73:24.69;
  const cur=Math.round(lerp(prev,v,oC(P(t,lt,.4)))/100)*100;s.tot.querySelector('.tv').textContent=cur.toLocaleString('fr-FR').replace(/ /g,' ');
  pop(s.tot,t,22.9,{dy:30});
},{tr:'left',col:'#2bd97c',ch:'02 · LE PIÈGE'});

// 7. TANT QU'ELLE T'APPELLE « VRAI HOMME »
scene(25.81,28.54,(el,s)=>{
  s.t=N('div','c h',`TANT QU'ELLE T'APPELLE`,el,'top:470px;font-size:76px');
  s.v=N('div','c h glow',`« VRAI HOMME »`,el,'top:660px;font-size:120px;color:#ff5c8a');
  s.me=N('div','c',meter('EGO','#ff5c8a'),el,'top:960px');
  s.vip=N('div','tag c',`★ VIP ★`,el,'top:1190px;background:#f4c24d;color:#111;font-size:46px');
  sfx(25.81,'swish',.6);sfx(27.02,'impact',.7);sfx(27.6,'riser',.4);sfx(27.96,'stamp',.7);shake(27.96,10);
},(t,s)=>{
  slide(s.t,t,25.85,{dx:-300});pop(s.v,t,26.9,{from:2,blur:16});pop(s.me,t,27.2,{dy:60});
  const k=oC(P(t,27.3,.7));const val=k*140;s.me.querySelector('.fill').style.width=Math.min(100,val)+'%';s.me.querySelector('.mv').textContent=Math.round(val)+' %';if(val>100)T(s.me,{x:Math.sin(t*70)*5,o:1});
  pop(s.vip,t,27.96,{from:2.5,r:-10});
},{tr:'zoom',col:'#ff5c8a',ch:'02 · LE PIÈGE'});

// 8. LE VRAI DANGER — LA PHRASE ULTIME
scene(28.54,33.52,(el,s)=>{
  s.al=N('div','c',`<svg viewBox="-60 -56 120 108" width="190"><path d="M0 -50 L56 46 H-56 Z" fill="#ff3b3b" stroke="#ff3b3b" stroke-width="10" stroke-linejoin="round"/><rect x="-6" y="-20" width="12" height="40" rx="5" fill="#fff"/><circle cy="33" r="7" fill="#fff"/></svg>`,el,'top:430px');
  s.t=N('div','c h',`LE <span class="red">VRAI DANGER</span>`,el,'top:650px;font-size:120px');
  s.sm=N('div','c',`<svg viewBox="-120 -40 240 90" width="420"><path class="sp" d="M-100 -10 Q0 80 100 -10" fill="none" stroke="#f4c24d" stroke-width="16" stroke-linecap="round" pathLength="100" stroke-dasharray="100"/></svg><div class="m" style="font-size:30px;color:#f4c24d;margin-top:6px">UN GRAND SOURIRE…</div>`,el,'top:900px');
  s.boss=N('div','c card',`<div style="width:820px;padding:28px 36px;text-align:left"><div style="display:flex;justify-content:space-between"><div class="m" style="font-size:28px;color:#ff3b3b">⚠ LA PHRASE ULTIME</div><div class="m pct" style="font-size:28px;color:#ff3b3b">0 %</div></div><div class="bar" style="height:26px;margin-top:16px"><i class="fill" style="width:0;background:linear-gradient(90deg,#ff5c8a,#ff3b3b)"></i></div><div class="m" style="font-size:22px;color:#888;margin-top:12px;letter-spacing:.06em">CHARGEMENT DU NIVEAU BOSS…</div></div>`,el,'top:1180px');
  sfx(28.54,'impact',.8);sfx(28.69,'alarm',.5);shake(28.95,10);sfx(31.08,'whoosh2',.5);sfx(31.3,'pop',.5);sfx(32.4,'riser',.7);sfx(32.98,'glitch',.6);
},(t,s)=>{
  pop(s.al,t,28.55,{from:0});if(t>28.9)T(s.al,{s:1+.08*Math.sin(t*14),o:1});
  pop(s.t,t,28.69,{from:2,blur:18});
  pop(s.sm,t,30.9,{dy:40});s.sm.querySelector('.sp').style.strokeDashoffset=100*(1-oC(P(t,31.08,.5)));
  pop(s.boss,t,32.3,{dy:80});const k=P(t,32.5,1.0);s.boss.querySelector('.fill').style.width=(k*100)+'%';s.boss.querySelector('.pct').textContent=Math.round(k*100)+' %';
},{tr:'up',col:'#ff3b3b',ch:'03 · LA PHRASE ULTIME'});

// 9. « EEEH… C'EST PAS ROI QUI EST LÀ-LÀ ? »
scene(33.52,35.46,(el,s)=>{s.bg=['s4',87];
  s.e=N('div','c h',`« EEEEEH…`,el,'top:460px;font-size:140px;color:#ff5c8a');
  s.q=N('div','c h',`C'EST PAS <span class="gold glow">ROI</span><br>QUI EST LÀ-LÀ ? »`,el,'top:1180px;font-size:92px;line-height:1.05');
  s.rays=N('div','c',`<svg viewBox="-300 -300 600 600" width="900">${[...Array(16)].map((_,i)=>`<path d="M0 0 L${Math.cos(i*Math.PI/8-.08)*300} ${Math.sin(i*Math.PI/8-.08)*300} L${Math.cos(i*Math.PI/8+.08)*300} ${Math.sin(i*Math.PI/8+.08)*300}Z" fill="#f4c24d" opacity=".18"/>`).join('')}</svg>`,el,'top:800px');
  s.cr=N('div','c',CROWN(460),el,'top:800px');
  sfx(33.52,'swish',.6);sfx(34.3,'whoosh',.6);sfx(34.51,'boom',1.1);sfx(34.55,'shine',.8);flash(34.51,.6);shake(34.51,26);
},(t,s)=>{
  const ek=P(t,33.52,.6);T(s.e,{s:lerp(.6,1,oB(ek)),x:Math.sin(t*40)*6*(t<34.2?1:0),o:t>33.52?1-oC(P(t,34.3,.3))*.6:0});s.e.style.letterSpacing=lerp(-.02,.12,oC(ek))+'em';
  const ck=P(t,34.4,.35);T(s.cr,{y:lerp(-900,0,oB(ck)),r:(1-oC(ck))*-25,s:1+.04*Math.sin(t*6),o:t>34.4?1:0});
  T(s.rays,{r:t*30,s:t<34.51?0:oB(P(t,34.51,.4)),o:t>34.51?1:0});
  pop(s.q,t,34.2,{dy:80,blur:12});
},{tr:'zoom',col:'#f4c24d',ch:'03 · LA PHRASE ULTIME'});

// 10. C'EST FINI — NIVEAU MAX D'IMBÉCILLITÉ
scene(35.46,39.66,(el,s)=>{
  s.f=N('div','c h',`LÀ, MON FRÈRE…<br><span class="red">C'EST FINI.</span>`,el,'top:470px;font-size:104px;line-height:1.02');
  s.lv=N('div','c card',`<div style="width:860px;padding:30px 40px;text-align:left"><div style="display:flex;justify-content:space-between;align-items:baseline"><div class="m" style="font-size:26px;color:#bbb;letter-spacing:.06em">NIVEAU D'IMBÉCILLITÉ</div><div class="h lvv" style="font-family:JB;font-size:80px;color:#ff3b3b">LV 1</div></div><div style="display:flex;gap:8px;margin-top:16px">${[...Array(10)].map(()=>`<div class="sg" style="flex:1;height:38px;border-radius:8px;background:rgba(255,255,255,.1)"></div>`).join('')}</div></div>`,el,'top:900px');
  s.mx=N('div','c h',`NIVEAU MAX`,el,'top:1180px;font-size:110px;color:#ff3b3b;border:8px solid #ff3b3b;padding:14px 40px;border-radius:24px');
  sfx(35.46,'impact',.8);sfx(36.75,'down',.7);sfx(37.4,'riser',.6);for(let i=0;i<10;i++)sfx(37.6+i*.13,'blip',.3);sfx(38.97,'stamp',1);sfx(39.0,'boom',.7);shake(38.97,18);flash(38.97,.35);
},(t,s)=>{
  pop(s.f,t,35.5,{dy:-50,blur:12});pop(s.lv,t,37.28,{dy:80});
  const n=Math.floor(clamp((t-37.6)/1.3)*10);[...s.lv.querySelectorAll('.sg')].forEach((g,i)=>{g.style.background=i<n?`hsl(${120-i*13},80%,50%)`:'rgba(255,255,255,.1)'});
  s.lv.querySelector('.lvv').textContent=t>38.97?'LV 99':'LV '+Math.max(1,Math.round(clamp((t-37.6)/1.3)*98));
  pop(s.mx,t,38.97,{from:2.6,blur:20,r:-8,rr:-4});
},{tr:'left',col:'#ff3b3b',ch:'03 · LA PHRASE ULTIME'});

// 11. TU NE RÉFLÉCHIS PLUS / NE CALCULES PLUS / LE ROI PAIE
scene(39.66,44.38,(el,s)=>{
  s.i1=N('div','c',`<div style="display:flex;align-items:center;gap:26px"><span class="em" style="font-size:110px">🧠</span><div class="h" style="font-size:66px;text-align:left">TU NE RÉFLÉCHIS<br>PLUS</div></div>`,el,'top:430px');
  s.x1=N('div','c',xmark(150),el,'top:430px;left:300px');
  s.i2=N('div','c',`<div style="display:flex;align-items:center;gap:26px"><span class="em" style="font-size:110px">🧮</span><div class="h" style="font-size:66px;text-align:left">TU NE CALCULES<br>PLUS</div></div>`,el,'top:650px');
  s.x2=N('div','c',xmark(150),el,'top:650px;left:300px');
  s.cr=N('div','c',CROWN(220),el,'top:900px');
  s.p=N('div','c h',`LE ROI <span class="gold">PAIE</span>…`,el,'top:1080px;font-size:100px');
  s.nq=N('div','c',`<div style="display:flex;align-items:center;gap:20px"><div class="h" style="font-size:60px">ET NE POSE PAS DE</div><div style="position:relative;width:110px;height:110px;border-radius:50%;background:#ff3b3b;font-size:80px;font-weight:900;display:flex;align-items:center;justify-content:center">?<div style="position:absolute;width:130px;height:12px;background:#fff;transform:rotate(-45deg);border-radius:6px"></div></div></div>`,el,'top:1240px');
  sfx(39.66,'whoosh',.5);sfx(40.31,'slash',.7);sfx(40.65,'whoosh2',.4);sfx(41.27,'slash',.7);sfx(41.82,'impact',.8);sfx(42.23,'coin',.7);sfx(43.82,'error',.5);shake(41.82,10);
},(t,s)=>{
  pop(s.i1,t,39.66,{dx:-400,from:.9,blur:10});drawX(s.x1,t,40.31);pop(s.i2,t,40.65,{dx:400,from:.9,blur:10});drawX(s.x2,t,41.27);
  pop(s.cr,t,41.75,{from:0,dy:-200,r:-20});if(t>42.1)T(s.cr,{y:Math.sin(t*4)*8,o:1});
  pop(s.p,t,41.82,{from:1.8,blur:14});pop(s.nq,t,43.1,{dy:50});
},{tr:'zoom',col:'#f4c24d',ch:'03 · LA PHRASE ULTIME'});

// 12. DES SEMAINES PLUS TARD — PLUSIEURS ROIS
scene(44.38,48.85,(el,s)=>{s.bg=['s4',87];
  s.cal=N('div','c',`<div style="width:300px;border-radius:30px;overflow:hidden;background:#fff;color:#111;box-shadow:0 30px 70px rgba(0,0,0,.6)"><div style="background:#ff3b3b;color:#fff;font-family:JB;font-weight:700;font-size:34px;padding:12px">SEMAINE</div><div class="h wk" style="font-size:160px;padding:10px 0 20px;font-family:JB">1</div></div>`,el,'top:560px');
  s.t=N('div','c h',`DANS CE <span class="gold">ROYAUME</span>…`,el,'top:870px;font-size:96px');
  s.cs=[...Array(12)].map((_,i)=>N('div','c',CROWN(150),el,`top:${1020+Math.floor(i/4)*150}px;left:${210+(i%4)*220}px`));
  s.pl=N('div','c h',`PLUSIEURS <span class="gold">ROIS</span>`,el,'top:1230px;font-size:120px;text-shadow:0 10px 40px #000');
  for(let i=0;i<6;i++)sfx(45.17+i*.15,'flip',.4);sfx(46.95,'whoosh2',.5);for(let i=0;i<12;i++)sfx(47.6+i*.06,'pop2',.25);sfx(48.43,'boom',.9);shake(48.43,14);
},(t,s)=>{
  pop(s.cal,t,44.6,{from:0,dy:-100});s.cal.querySelector('.wk').textContent=1+Math.floor(clamp((t-45.17)/.9)*5);
  const out=oC(P(t,46.8,.3));T(s.cal,{s:1-out*.4,y:-out*80,o:t>44.6?1-out*.6:0});
  pop(s.t,t,46.95,{dy:50,blur:10});
  s.cs.forEach((c,i)=>{pop(c,t,47.6+i*.06,{from:0,r:(i%2?20:-20)});if(t>48.2)T(c,{y:Math.sin(t*5+i)*8,o:.85,s:1})});
  pop(s.pl,t,48.43,{from:2.2,blur:18});
},{tr:'up',col:'#f4c24d',ch:'04 · LE ROYAUME'});

// 13. BON, ON RIGOLE — PAS TOUTES / PAS TOUS — DÉBAT
scene(48.85,54.25,(el,s)=>{
  s.h=N('div','c h',`BON, ON <span class="gold">RIGOLE</span>`,el,'top:430px;font-size:110px');
  s.ha=[...Array(6)].map((_,i)=>N('div','c h',`HA`,el,`top:${300+((i*97)%260)}px;left:${140+i*160}px;font-size:${50+(i%3)*14}px;color:rgba(244,194,77,.5)`));
  s.f=N('div','c card',`<div style="padding:28px 40px;width:430px"><div style="font-size:90px;color:#ff5c8a;font-weight:900">♀</div><div class="h" style="font-size:44px">PAS TOUTES</div><div class="m" style="font-size:22px;color:#aaa;letter-spacing:.05em;margin-top:6px">COMME ÇA</div></div>`,el,'top:820px;left:300px');
  s.m_=N('div','c card',`<div style="padding:28px 40px;width:430px"><div style="font-size:90px;color:#5aa9ff;font-weight:900">♂</div><div class="h" style="font-size:44px">PAS TOUS</div><div class="m" style="font-size:22px;color:#aaa;letter-spacing:.05em;margin-top:6px">DES VICTIMES</div></div>`,el,'top:820px;left:780px');
  s.d=N('div','c h',`LE <span class="blue">DÉBAT</span> EST LANCÉ <span class="em">💬</span>`,el,'top:1180px;font-size:84px');
  sfx(48.85,'whoosh',.6);for(let i=0;i<6;i++)sfx(49.0+i*.08,'pop2',.3);sfx(50.0,'pop',.7);sfx(51.35,'pop',.7);sfx(53.4,'impact',.7);sfx(53.5,'notif',.6);
},(t,s)=>{
  pop(s.h,t,48.9,{from:1.8,blur:14});s.ha.forEach((e,i)=>{pop(e,t,49.0+i*.08,{from:0,r:(i%2?15:-15)});if(t>49.5)T(e,{y:Math.sin(t*8+i)*10,o:1-oC(P(t,49.9,.3)),r:Math.sin(t*6+i)*8})});
  pop(s.f,t,50.0,{dx:-400,from:.9,blur:10});pop(s.m_,t,51.35,{dx:400,from:.9,blur:10});
  pop(s.d,t,53.3,{dy:60,blur:12});
},{tr:'spin',col:'#5aa9ff',ch:'05 · LE DÉBAT'});

// 14. ROI OU PAS ROI — LA CARTE APPLE
scene(54.25,59.23,(el,s)=>{s.bg=['s12',87];
  s.c1=N('div','c',CROWN(200),el,'top:470px;left:330px');
  s.c2=N('div','c',CROWN(200,'#666'),el,'top:470px;left:750px');s.x=N('div','c',xmark(200),el,'top:470px;left:750px');
  s.t=N('div','c h',`ROI OU PAS ROI…`,el,'top:690px;font-size:84px');
  s.ac=N('div','c h',`UNE CHOSE MET TOUT<br>LE MONDE <span class="green">D'ACCORD</span>`,el,'top:690px;font-size:72px;line-height:1.05');
  s.card=N('div','c',appleCard(300),el,'top:1060px');
  sfx(54.25,'swish',.6);sfx(55.02,'pop',.7);sfx(55.63,'slash',.6);sfx(56.66,'whoosh2',.5);sfx(58.4,'riser',.4);sfx(58.78,'boom',.9);sfx(58.82,'shine',.7);flash(58.78,.4);shake(58.78,10);
},(t,s)=>{
  pop(s.c1,t,55.0,{from:0,r:-15});pop(s.c2,t,55.45,{from:0,r:15});drawX(s.x,t,55.63);
  const sw=oC(P(t,56.5,.3));pop(s.t,t,54.3,{dy:40});s.t.style.opacity=(t>54.3?1:0)*(1-sw);pop(s.ac,t,56.66,{dy:50,blur:10});
  pop(s.card,t,58.6,{from:.2,r:-20,blur:16});if(t>58.95){T(s.card,{ry:Math.sin(t*1.8)*16,rx:6,o:1,s:1});s.card.firstChild.style.setProperty('--sh',(lerp(-120,140,P(t,58.9,.8)))+'%')}
},{tr:'zoom',col:'#2bd97c',ch:'06 · LA CARTE APPLE'});

// 15. TU L'AJOUTES À TON COMPTE — iCLOUD
scene(59.23,64.09,(el,s)=>{
  s.card=N('div','c',appleCard(200),el,'top:430px;left:300px');
  s.acc=N('div','c card',`<div style="padding:24px 30px;width:400px;text-align:left"><div style="display:flex;align-items:center;gap:14px">${ico('apple',50)}<div style="font-weight:800;font-size:34px">Compte Apple</div></div><div class="m" style="font-size:22px;color:#aaa;margin-top:10px;letter-spacing:.05em">SOLDE</div><div class="h sv" style="font-family:JB;font-size:58px;color:#2bd97c">…</div></div>`,el,'top:430px;left:760px');
  s.ic=N('div','c',`<div style="display:flex;align-items:center;gap:24px"><div style="width:140px;height:140px;border-radius:36px;background:linear-gradient(180deg,#fff,#dfe8f5);display:flex;align-items:center;justify-content:center">${ico('icloud',96,'#3693f3')}</div><div style="text-align:left"><div class="h" style="font-size:82px">iCLOUD<span class="blue">+</span></div><div class="m" style="font-size:28px;color:#9cc8ff">PLUS DE STOCKAGE</div></div></div>`,el,'top:780px');
  s.st=N('div','c card',`<div style="width:860px;padding:34px 40px;text-align:left"><div style="display:flex;justify-content:space-between;align-items:baseline"><div class="m" style="font-size:26px;color:#bbb;letter-spacing:.06em">STOCKAGE iCLOUD</div><div class="h gv" style="font-size:76px;font-family:JB">5 Go</div></div><div class="bar" style="height:34px;margin-top:18px;border-radius:17px"><i class="fill" style="width:8%;background:linear-gradient(90deg,#3693f3,#2bd97c);border-radius:17px"></i></div></div>`,el,'top:1060px');
  sfx(59.23,'whoosh',.6);sfx(59.34,'click',.8);sfx(59.8,'coin',.6);sfx(62.18,'riser',.5);[62.5,62.9,63.3,63.6].forEach(x=>sfx(x,'click',.5));sfx(63.7,'success',.7);
},(t,s)=>{
  pop(s.card,t,59.3,{dx:-200,from:.5,r:-10});pop(s.acc,t,59.6,{dx:200,from:.5});
  const fly=oC(P(t,59.6,.4));T(s.card,{x:fly*180,s:1-fly*.4,o:t>59.3?1-fly*.7:0});
  const k=oC(P(t,59.85,.5));s.acc.querySelector('.sv').textContent=k<1?'…':'CRÉDITÉ ✓';
  pop(s.ic,t,62.0,{dy:60,blur:10});pop(s.st,t,62.4,{dy:100});
  const st=[[62.5,8,'5 Go'],[62.9,30,'50 Go'],[63.3,62,'200 Go'],[63.6,100,'2 To']];let w=8,lab='5 Go';
  for(let i=0;i<st.length;i++){if(t>=st[i][0]){w=lerp(i?st[i-1][1]:8,st[i][1],oC(P(t,st[i][0],.3)));lab=st[i][2]}}
  s.st.querySelector('.fill').style.width=w+'%';s.st.querySelector('.gv').textContent=lab;
},{tr:'up',col:'#3693f3',ch:'06 · LA CARTE APPLE'});

// 16. APPLE MUSIC, SNAPCHAT+, CAPCUT PRO, ET BIEN D'AUTRES
scene(64.09,68.65,(el,s)=>{
  s.t=N('div','c h',`TU PEUX AUSSI<br>T'<span class="gold">ABONNER</span> À…`,el,'top:390px;font-size:92px;line-height:1');
  const app=(img,name,col,badge)=>`<div style="width:270px;height:270px;border-radius:64px;overflow:hidden;box-shadow:0 30px 70px rgba(0,0,0,.6),0 0 0 3px rgba(255,255,255,.15);position:relative;background:#fff"><img src="a/${img}" style="width:100%;height:100%;object-fit:cover">${badge?`<div style="position:absolute;right:12px;top:12px;background:#f4c24d;color:#111;font-family:JB;font-weight:700;font-size:28px;padding:4px 12px;border-radius:10px">${badge}</div>`:''}</div><div class="h" style="font-size:40px;margin-top:20px;color:${col}">${name}</div>`;
  s.AP=[N('div','c',app('applemusic.png','APPLE MUSIC','#ff4e6b'),el,'top:790px;left:330px'),N('div','c',app('snapplus.jpg','SNAPCHAT+','#fffc00'),el,'top:790px;left:750px'),N('div','c',app('capcut.jpg','CAPCUT PRO','#fff','PRO'),el,'top:1180px;left:330px')];
  s.more=N('div','c',`<div style="width:270px;height:270px;border-radius:64px;border:4px dashed rgba(255,255,255,.35);display:flex;align-items:center;justify-content:center;font-size:120px;font-weight:900;color:#f4c24d">+</div><div class="h" style="font-size:40px;margin-top:20px">ET BIEN D'AUTRES</div>`,el,'top:1180px;left:750px');
  sfx(64.09,'impact',.6);sfx(65.85,'pop',.9);sfx(66.41,'pop2',.9);sfx(66.93,'stamp',.7);sfx(67.88,'pop',.7);sfx(68.1,'shine',.4);
},(t,s)=>{
  pop(s.t,t,64.15,{dy:-60,blur:12});
  [65.75,66.35,66.9].forEach((x,i)=>{pop(s.AP[i],t,x,{from:0,dy:i==2?300:-100,r:i==1?12:-12});if(t>x+.4)T(s.AP[i],{y:Math.sin(t*2.5+i*2)*10,o:1,r:Math.sin(t*1.5+i)*3})});
  pop(s.more,t,67.85,{from:0,r:15});
},{tr:'spin',col:'#ff4e6b',ch:'06 · LA CARTE APPLE'});

// 17. POUR TOI… OU POUR OFFRIR, SI TU TIENS À RESTER ROI
scene(68.65,71.28,(el,s)=>{
  s.p1=N('div','c h',`POUR <span class="blue">TOI</span>…`,el,'top:460px;font-size:110px');
  s.g=N('div','c em',`🎁`,el,'top:740px;left:380px;font-size:200px');
  s.cr=N('div','c',CROWN(240),el,'top:740px;left:700px');
  s.p2=N('div','c h',`OU POUR <span class="rose">OFFRIR</span>`,el,'top:980px;font-size:96px');
  s.p3=N('div','c h',`SI TU TIENS À<br>RESTER <span class="gold glow">ROI</span>`,el,'top:1200px;font-size:88px;line-height:1.02');
  sfx(68.65,'whoosh',.6);sfx(68.9,'pop',.6);sfx(69.66,'pop2',.8);sfx(70.63,'riser',.3);sfx(70.89,'boom',.8);sfx(70.92,'shine',.6);shake(70.89,10);
},(t,s)=>{
  pop(s.p1,t,68.7,{dy:-50,blur:10});pop(s.g,t,69.5,{from:0,r:-20});pop(s.p2,t,69.5,{dy:50});
  pop(s.cr,t,70.8,{from:0,dy:-300,r:20});pop(s.p3,t,70.6,{from:1.8,blur:14});
},{tr:'zoom',col:'#ff5c8a',ch:'06 · LA CARTE APPLE'});

// 18. ARCHANGE THE STORE
scene(71.28,76.99,(el,s)=>{s.bg=['s17',193];
  s.map=N('div','c',gabonSVG(380,'#2bd97c'),el,'top:500px');
  s.t=N('div','c m',`POUR L'AVOIR AU GABON`,el,'top:250px;font-size:40px;color:#2bd97c');
  s.simp=N('div','tag c',`C'EST SIMPLE`,el,'top:745px;background:#2bd97c;color:#04150b');
  s.logo=N('div','c',LOGO(780),el,'top:1040px');
  s.ref=N('div','c m',`LE STORE EN LIGNE DE RÉFÉRENCE AU GABON`,el,'top:1290px;font-size:32px;color:#f4c24d');
  s.ln=N('div','c',`<div style="width:760px;height:3px;background:linear-gradient(90deg,transparent,#f4c24d,transparent)"></div>`,el,'top:1240px');
  sfx(71.28,'swish',.6);sfx(71.86,'pop',.6);sfx(72.44,'pop',.6);sfx(73.58,'riser',.6);sfx(74.12,'boom',1);sfx(74.16,'shine',.8);flash(74.12,.45);shake(74.12,10);sfx(75.17,'whoosh2',.4);sfx(76.39,'click',.5);
},(t,s)=>{
  slide(s.t,t,71.3,{dy:-40});
  const k1=P(t,71.3,1.0);s.map.querySelector('.gline').style.strokeDashoffset=1000*(1-oC(k1));s.map.querySelector('.gfill').style.opacity=oC(P(t,71.8,.5));
  const pr=s.map.querySelector('.ring');const pk=(t*1.5)%1;pr.setAttribute('r',16+40*pk);pr.style.opacity=1-pk;T(s.map,{ry:Math.sin(t*1.3)*14,rx:10,s:1,o:1});
  pop(s.simp,t,72.44,{from:2});
  const lk=P(t,74.12,.5);T(s.logo,{s:t<74.12?0:lerp(1.6,1,oQ(lk)),o:clamp(lk*3),b:(1-oQ(lk))*24});
  s.ln.firstChild.style.width=760*oC(P(t,75.1,.5))+'px';T(s.ln,{o:1});slide(s.ref,t,75.17,{dy:30});
},{tr:'up',col:'#f4c24d',ch:'07 · ARCHANGE THE STORE'});

// 19. AIRTEL MONEY
scene(76.99,79.65,(el,s)=>{
  s.ph=N('div','c',phone(560,980,`<div style="position:absolute;inset:0;background:linear-gradient(180deg,#e40000,#8a0000)"></div>
   <div style="position:absolute;top:100px;left:0;right:0;text-align:center">${ico('airtel',120)}<div class="h" style="font-size:56px;margin-top:10px">AIRTEL MONEY</div></div>
   <div style="position:absolute;left:36px;right:36px;top:420px;background:rgba(0,0,0,.25);border-radius:26px;padding:26px;text-align:left"><div class="m" style="font-size:22px;opacity:.8;letter-spacing:.05em">BÉNÉFICIAIRE</div><div style="font-weight:800;font-size:38px">Archange The Store</div><div class="m" style="font-size:22px;opacity:.8;margin-top:14px;letter-spacing:.05em">PAIEMENT</div><div style="font-weight:800;font-size:38px">Carte Apple</div></div>
   <div class="st" style="position:absolute;left:36px;right:36px;bottom:90px;height:110px;border-radius:26px;background:#fff;color:#c00000;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:40px">PAYER</div>
   <div class="ok" style="position:absolute;inset:0;background:#0f9d58;display:flex;flex-direction:column;align-items:center;justify-content:center;opacity:0"><div style="width:200px;height:200px;border-radius:50%;background:#fff;color:#0f9d58;font-size:130px;font-weight:900;display:flex;align-items:center;justify-content:center">✓</div><div class="h" style="font-size:60px;margin-top:30px">PAIEMENT<br>RÉUSSI</div></div>`),el,'top:860px');
  s.tq=N('div','c h',`TRANQUILLEMENT`,el,'top:240px;font-size:80px');
  s.j=N('div','tag c',`ET LE TOUR EST JOUÉ ✨`,el,'top:1420px;background:#f4c24d;color:#111;font-size:40px');
  sfx(76.99,'whoosh',.6);sfx(78.08,'pop',.8);sfx(78.5,'click',.8);sfx(78.6,'riser',.3);sfx(78.99,'success',1);sfx(79.03,'coin',.6);flash(78.99,.3);
},(t,s)=>{
  T(s.ph,{s:t<76.99?0:1,y:(1-oQ(P(t,76.99,.45)))*500,ry:Math.sin(t*1.5)*8,o:1});slide(s.tq,t,77.1,{dx:-300});
  const st=s.ph.querySelector('.st');st.style.transform=`scale(${t>78.5&&t<78.62?.93:1})`;st.textContent=t>78.62?'…':'PAYER';
  const ok=s.ph.querySelector('.ok');ok.style.opacity=clamp((t-78.99)/.15);ok.firstChild.style.transform=`scale(${t<78.99?0:oB(P(t,78.99,.35))})`;
  pop(s.j,t,79.14,{from:2});
},{tr:'left',col:'#e40000',ch:'07 · ARCHANGE THE STORE'});

// 20. CONTACTS
scene(79.65,83.69,(el,s)=>{s.bg=['s19',141];
  s.e=N('div','c h',`ENVOIE-NOUS<br>UN <span class="green">MESSAGE</span>`,el,'top:360px;font-size:100px;line-height:1');
  s.wa=N('div','c card',`<div style="display:flex;align-items:center;gap:30px;padding:36px 46px;width:940px"><div style="width:150px;height:150px;border-radius:40px;background:#25D366;display:flex;align-items:center;justify-content:center">${ico('whatsapp',100)}</div><div style="text-align:left"><div class="m" style="font-size:28px;color:#25D366">WHATSAPP</div><div class="h num" style="font-size:72px;font-family:JB;letter-spacing:-.03em"></div></div></div>`,el,'top:760px');
  s.ig=N('div','c card',`<div style="display:flex;align-items:center;gap:30px;padding:36px 46px;width:940px"><div style="width:150px;height:150px;border-radius:40px;background:radial-gradient(circle at 30% 107%,#fdf497 0%,#fd5949 45%,#d6249f 60%,#285AEB 90%);display:flex;align-items:center;justify-content:center">${ico('instagram',96)}</div><div style="text-align:left"><div class="m" style="font-size:28px;color:#ff5c8a">INSTAGRAM</div><div class="h" style="font-size:60px;text-transform:none">@archangethestore_</div></div></div>`,el,'top:1060px');
  s.sc=N('div','tag c',`📲 LE NUMÉRO EST À L'ÉCRAN`,el,'top:1290px;background:rgba(37,211,102,.18);color:#7dffb0');
  sfx(79.65,'whoosh',.6);sfx(80.68,'notif',.9);for(let i=0;i<14;i++)sfx(80.8+i*.06,'key',.3);sfx(81.26,'pop2',.5);sfx(82.96,'pop',.9);
},(t,s)=>{
  pop(s.e,t,79.65,{dy:-60,blur:12});pop(s.wa,t,80.55,{dx:-700,from:.9,blur:10});
  const num='+33 7 51 23 78 53';s.wa.querySelector('.num').textContent=num.slice(0,Math.floor(clamp((t-80.75)/.85)*num.length))||' ';
  pop(s.ig,t,82.9,{dx:700,from:.9,blur:10});pop(s.sc,t,81.26,{dy:30});
},{tr:'zoom',col:'#25D366',ch:'08 · CONTACT'});

// 21. ET TOI, ON T'A DÉJÀ APPELÉ ROI ? + FIN
scene(83.69,87.6,(el,s)=>{
  s.cr=N('div','c',CROWN(320),el,'top:480px');
  s.q=N('div','c h',`ET TOI, ON T'A DÉJÀ<br>APPELÉ <span class="gold glow">ROI</span> ?`,el,'top:780px;font-size:92px;line-height:1.05');
  s.cm=N('div','c card',`<div style="display:flex;align-items:center;gap:22px;padding:26px 36px"><span class="em" style="font-size:72px">💬</span><div class="h" style="font-size:62px">DIS-LE EN <span class="gold">COMMENTAIRE</span></div></div>`,el,'top:1080px');
  s.end=N('div','c',`${LOGO(600)}<div class="m" style="font-size:30px;margin-top:30px;color:#25D366">WHATSAPP · +33 7 51 23 78 53</div><div class="m" style="font-size:30px;margin-top:10px;color:#ff5c8a;text-transform:none">IG · @archangethestore_</div>`,el,'top:860px');
  sfx(83.69,'impact',.8);sfx(84.91,'boom',.8);shake(84.91,12);sfx(85.26,'notif',.9);sfx(86.3,'boom',.8);sfx(86.34,'shine',.6);flash(86.3,.4);
},(t,s)=>{
  const ph=t<86.25?0:1;[s.cr,s.q,s.cm].forEach(e=>e.style.display=ph==0?'':'none');s.end.style.display=ph==1?'':'none';
  pop(s.cr,t,83.7,{from:0,dy:-300,r:-20});if(t>84.1)T(s.cr,{y:Math.sin(t*4)*10,r:Math.sin(t*3)*5,o:1});
  pop(s.q,t,83.8,{dy:60,blur:12});pop(s.cm,t,85.26,{dy:80});pop(s.end,t,86.3,{from:.5,blur:18});
},{tr:'zoom',col:'#f4c24d',ch:'09 · À TOI'});
