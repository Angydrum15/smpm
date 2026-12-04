// ---------- shared drawings ----------
const ico=(n,s,c='#fff')=>`<svg viewBox="0 0 24 24" width="${s}" height="${s}"><path d="${IC[n]}" fill="${c}"/></svg>`;
const GAB=[[9.6,1.0],[11.33,1.0],[11.33,2.17],[12.3,2.3],[13.29,2.16],[13.2,1.4],[14.0,1.4],[14.48,0.9],[13.9,0.1],[14.3,-0.5],[14.5,-1.4],[14.2,-2.0],[13.6,-2.4],[13.0,-2.2],[12.5,-2.4],[12.0,-2.1],[11.7,-2.9],[11.6,-3.3],[11.1,-3.98],[10.0,-3.0],[9.3,-2.2],[8.8,-1.1],[8.7,-0.65],[9.3,0.0],[9.45,0.4],[9.6,1.0]];
const gabD=GAB.map((p,i)=>(i?'L':'M')+((p[0]-8.5)*100).toFixed(1)+' '+((2.5-p[1])*100).toFixed(1)).join(' ')+'Z';
const LBV=[(9.45-8.5)*100,(2.5-0.39)*100];
function gabonSVG(w,stroke='#f4c24d'){return `<svg viewBox="150 0 650 680" width="${w}" style="margin-left:-${w*.0}px"><defs><linearGradient id="gf" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2bd97c" stop-opacity=".35"/><stop offset=".5" stop-color="#f4c24d" stop-opacity=".3"/><stop offset="1" stop-color="#3a7bff" stop-opacity=".35"/></linearGradient></defs>
<path class="gfill" d="${gabD}" fill="url(#gf)"/><path class="gline" d="${gabD}" fill="none" stroke="${stroke}" stroke-width="7" stroke-linejoin="round" pathLength="1000" stroke-dasharray="1000" style="filter:drop-shadow(0 0 14px ${stroke})"/>
<g class="pin" transform="translate(${LBV[0]},${LBV[1]})"><circle r="16" fill="#ff5c8a"/><circle class="ring" r="16" fill="none" stroke="#ff5c8a" stroke-width="4"/></g></svg>`}
function LOGO(w){return `<img src="a/logo.png" style="width:${w}px;display:block">`}
function envSVG(w,col='#f4c24d'){return `<svg viewBox="-160 -110 320 220" width="${w}"><rect class="ebody" x="-150" y="-100" width="300" height="200" rx="18" fill="#1c1a14" stroke="${col}" stroke-width="7"/>
<path d="M-150 100 L0 -5 L150 100" fill="none" stroke="${col}" stroke-width="6" opacity=".6"/>
<g class="flap"><path d="M-150 -100 L0 20 L150 -100 Z" fill="#2a2618" stroke="${col}" stroke-width="7" stroke-linejoin="round"/></g>
<circle cx="0" cy="12" r="20" fill="${col}"/><text x="0" y="22" text-anchor="middle" font-family="IT" font-weight="900" font-size="28" fill="#1c1a14">F</text></svg>`}
function bill(w,col='#2bd97c'){return `<div style="width:${w}px;height:${w*.5}px;border-radius:14px;background:linear-gradient(135deg,${col},#0f6b3c);border:3px solid rgba(255,255,255,.5);display:flex;align-items:center;justify-content:center;font-family:JB;font-weight:700;font-size:${w*.17}px;color:#eafff2;box-shadow:0 10px 30px rgba(0,0,0,.5)">10 000 F</div>`}
function appleCard(w){return `<div style="width:${w}px;height:${w*1.483}px;position:relative;border-radius:${w*.03}px;overflow:hidden;box-shadow:0 30px 90px rgba(0,0,0,.65)"><img src="a/applecard.png" style="width:100%;display:block"><div style="position:absolute;inset:0;background:linear-gradient(115deg,transparent 30%,rgba(255,255,255,.55) 45%,transparent 60%);transform:translateX(var(--sh,-120%))"></div></div>`}
function phone(w,h,inner){return `<div style="width:${w}px;height:${h}px;border-radius:${w*.13}px;background:#0d0d12;border:10px solid #2a2a33;box-shadow:0 40px 100px rgba(0,0,0,.7),0 0 0 2px #444 inset;position:relative;overflow:hidden">
<div style="position:absolute;left:50%;top:18px;width:${w*.3}px;height:34px;border-radius:20px;background:#000;transform:translateX(-50%);z-index:5"></div>${inner}</div>`}
const lbl=(txt,cls='',fs=90)=>`<div class="h ${cls}" style="font-size:${fs}px">${txt}</div>`;
function typeText(e,t,t0,t1,full){const n=Math.floor(clamp((t-t0)/(t1-t0))*full.length);e.textContent=full.slice(0,n);}

// ================= SCENES =================
// 1. MESDAMES / MAUVAISE NOUVELLE
scene(0,4.07,(el,s)=>{s.bg=['s1',127];
  s.k=N('div','c m',`<span style="color:#ff3b3b">●</span> ALERTE · FÊTES 2026`,el,'top:470px;font-size:36px;color:#aaa');
  s.A=N('div','c h',`MESDAMES`,el,'top:690px;font-size:162px');
  s.y=N('div','c m',`CETTE ANNÉE`,el,'top:850px;font-size:52px;color:#f4c24d');
  s.tri=N('div','c',`<svg viewBox="-60 -56 120 108" width="210"><path d="M0 -50 L56 46 H-56 Z" fill="#ff3b3b" stroke="#ff3b3b" stroke-width="10" stroke-linejoin="round"/><rect x="-6" y="-20" width="12" height="40" rx="5" fill="#fff"/><circle cy="33" r="7" fill="#fff"/></svg>`,el,'top:1040px');
  s.B=N('div','c h',`<span style="background:#ff3b3b;padding:6px 26px;border-radius:14px">MAUVAISE</span><br><span style="font-size:.84em">NOUVELLE</span>`,el,'top:1250px;font-size:140px;line-height:1.05');
  s.d=N('div','c m',`pour certaines d'entre vous`,el,'top:1420px;font-size:36px;color:#ccc;letter-spacing:.05em;text-transform:none');
  sfx(0.03,'boom',1);sfx(1.08,'pop',.7);sfx(1.92,'alarm',.35);sfx(2.08,'stamp',1);sfx(3.36,'tick',.6);flash(2.08,.4);shake(2.08,18);
},(t,s)=>{
  pop(s.k,t,0.0,{dy:-40});
  const k=P(t,0.03,.5);T(s.A,{s:lerp(2.4,1,oQ(k)),o:clamp(k*3),b:(1-oQ(k))*30,y:-40*(t>1.9?oC(P(t,1.9,.4)):0)});
  slide(s.y,t,1.08,{dx:-300});
  const kt=pop(s.tri,t,1.92,{from:0});if(t>2.3)T(s.tri,{s:1+.06*Math.sin(t*12),o:1});
  pop(s.B,t,2.08,{from:2.2,blur:20,r:-6,rr:-3});pop(s.d,t,3.3,{dy:30});
},{tr:'zoom',col:'#ff3b3b',ch:'01 · LA NOUVELLE',wh:false});

// 2. AU GABON / FILLES / ARGENT DES FÊTES
scene(4.07,8.35,(el,s)=>{s.bg=['s2',132];
  s.map=N('div','c',gabonSVG(560),el,'top:620px');
  s.lab=N('div','c h',`AU <span class="gold">GABON</span>`,el,'top:300px;font-size:110px');
  let g='';for(let i=0;i<40;i++)g+=`<div class="dot" style="width:46px;height:46px;margin:8px;border-radius:50%;background:#ff5c8a;display:inline-block;font-size:30px;line-height:46px;color:#fff;font-weight:900">♀</div>`;
  s.grid=N('div','c',g,el,'top:1080px;width:620px;white-space:normal;line-height:0');s.dots=[...s.grid.children];
  s.bf=N('div','c m',`BEAUCOUP DE FILLES…`,el,'top:1290px;font-size:46px;color:#ff5c8a');
  s.env=N('div','c',`<div style="display:flex;align-items:center;gap:30px">${envSVG(220)}<div class="h" style="font-size:96px;text-align:left">ARGENT<br><span class="gold">DES FÊTES</span></div></div>`,el,'top:880px');
  s.x=N('div','c',`<svg viewBox="-50 -50 100 100" width="380"><path class="x1" d="M-40 -40 L40 40" stroke="#ff3b3b" stroke-width="12" stroke-linecap="round" pathLength="100" stroke-dasharray="100"/><path class="x2" d="M40 -40 L-40 40" stroke="#ff3b3b" stroke-width="12" stroke-linecap="round" pathLength="100" stroke-dasharray="100"/></svg>`,el,'top:880px');
  s.nr=N('div','tag c',`PAS REÇU ✕`,el,'top:1190px;background:#ff3b3b;color:#fff');
  sfx(4.1,'riser',.4);sfx(4.29,'ding',.7);sfx(4.81,'blip',.5);for(let i=0;i<8;i++)sfx(4.85+i*.08,'tick',.25);sfx(5.67,'down',.7);
  sfx(7.48,'impact',.9);sfx(7.94,'slash',.8);sfx(8.05,'error',.6);shake(7.94,14);
},(t,s)=>{
  const k1=P(t,4.07,1.1);s.map.querySelector('.gline').style.strokeDashoffset=1000*(1-oC(k1));s.map.querySelector('.gfill').style.opacity=oC(P(t,4.6,.6));
  const pr=s.map.querySelector('.ring');const pk=(t*1.5)%1;pr.setAttribute('r',16+40*pk);pr.style.opacity=1-pk;
  const out=oC(P(t,7.35,.35));
  T(s.map,{s:lerp(.9,1,oC(k1))*(1-out*.3),y:-out*200,o:1-out,ry:-14+Math.sin(t*1.2)*10, rx:12});
  slide(s.lab,t,4.07,{dy:-80});s.lab.style.opacity=1-out;
  s.dots.forEach((d,i)=>{const td=4.81+i*.018;const k=P(t,td,.25);d.style.transform=`scale(${t<td?0:oB(k)})`;const gk=P(t,5.67+((i*7)%40)*.012,.2);
    if(i%3!=0){d.style.background=gk>0?`rgb(${lerp(255,70,gk)},${lerp(92,70,gk)},${lerp(138,80,gk)})`:'#ff5c8a'}});
  T(s.grid,{o:(t>4.8?1:0)*(1-out),y:out*120});pop(s.bf,t,4.95,{dy:30});s.bf.style.opacity=(t>4.95?1:0)*(1-out);
  pop(s.env,t,7.48,{from:.4,blur:16});
  const xk=P(t,7.94,.18),xk2=P(t,8.04,.18);s.x.querySelector('.x1').style.strokeDashoffset=100*(1-xk);s.x.querySelector('.x2').style.strokeDashoffset=100*(1-xk2);T(s.x,{o:t>7.94?1:0});
  pop(s.nr,t,8.06,{from:2});
},{tr:'up',col:'#ff5c8a',ch:'01 · LA NOUVELLE'});

// 3. ENVELOPPE : coiffure, tenue du 24, chaussures du 31
scene(8.35,13.32,(el,s)=>{s.bg=['s3',150];
  s.ts=N('div','c m',`TU SAIS, CETTE ENVELOPPE…`,el,'top:330px;font-size:44px;color:#f4c24d');
  s.env=N('div','c',envSVG(520),el,'top:680px');
  const it=[['✂️','LA COIFFURE','','#ff5c8a'],['👗','LA TENUE','24','#5aa9ff'],['👠','LES CHAUSSURES','31','#f4c24d']];
  s.items=it.map((v,i)=>N('div','c card',`<div style="display:flex;align-items:center;gap:26px;padding:26px 40px"><span class="em" style="font-size:96px">${v[0]}</span><div style="text-align:left"><div class="h" style="font-size:58px">${v[1]}</div>${v[2]?`<div class="m" style="font-size:30px;color:${v[3]}">DU ${v[2]} DÉCEMBRE</div>`:`<div class="m" style="font-size:30px;color:${v[3]}">SALON · TRESSES</div>`}</div>${v[2]?`<div style="margin-left:18px;width:120px;border-radius:18px;overflow:hidden;background:#fff;color:#111;text-align:center"><div style="background:${v[3]};color:#fff;font-family:JB;font-weight:700;font-size:22px;padding:6px">DÉC</div><div class="h" style="font-size:70px;padding:6px 0 10px">${v[2]}</div></div>`:''}</div>`,el,`top:${1000+i*190}px`));
  sfx(8.4,'paper',.8);sfx(8.96,'flip',.8);[9.51,10.11,11.65].forEach((x,i)=>{sfx(x,['pop','pop2','pop'][i],.9);sfx(x+.05,'whoosh2',.35)});sfx(10.65,'click',.6);sfx(12.42,'click',.6);sfx(12.5,'shine',.5);
},(t,s)=>{
  slide(s.ts,t,8.35,{dx:200});
  const fk=oC(P(t,8.96,.5));s.env.querySelector('.flap').style.transform=`scaleY(${1-2*fk})`;s.env.querySelector('.flap').style.transformOrigin='0 -100px';
  T(s.env,{s:1-.35*oC(P(t,9.4,.6)),y:-60*oC(P(t,9.4,.6)),r:Math.sin(t*2)*2});
  [9.51,10.11,11.65].forEach((x,i)=>{pop(s.items[i],t,x,{dy:-300,from:.2,r:i%2?6:-6})});
},{tr:'zoom',col:'#f4c24d',ch:'02 · LA TRADITION'});

// 4. PENDANT DES ANNÉES / TRADITION
scene(13.32,16.10,(el,s)=>{s.bg=['s4',87];
  s.t=N('div','c m',`PENDANT DES ANNÉES`,el,'top:520px;font-size:48px;color:#bbb');
  s.y=N('div','c h',`2018`,el,'top:780px;font-size:300px;font-family:JB;letter-spacing:-.04em');
  s.cal=N('div','c',`<div style="display:flex;gap:14px">${[2019,2020,2021,2022,2023,2024,2025].map(y=>`<div class="m yy" style="font-size:28px;padding:10px 14px;border-radius:10px;background:rgba(255,255,255,.08)">${y}</div>`).join('')}</div>`,el,'top:1000px');
  s.tr=N('div','c h gold glow',`TRADITION`,el,'top:1230px;font-size:150px;border:8px solid #f4c24d;padding:20px 40px;border-radius:26px');
  for(let i=0;i<7;i++)sfx(13.6+i*.2,'tick',.5);sfx(15.38,'stamp',1);flash(15.38,.3);shake(15.38,12);
},(t,s)=>{
  slide(s.t,t,13.32,{dy:-50});
  const yi=Math.floor(clamp((t-13.6)/.2,0,7));s.y.textContent=2018+yi;T(s.y,{s:1+.04*Math.sin((t-13.6)*31.4)*(yi<7?1:0),o:1});
  [...s.cal.querySelectorAll('.yy')].forEach((e,i)=>{const on=t>13.6+(i+1)*.2;e.style.background=on?'#f4c24d':'rgba(255,255,255,.08)';e.style.color=on?'#111':'#fff'});
  pop(s.cal,t,13.5,{dy:40});
  pop(s.tr,t,15.38,{from:2.6,blur:20,r:-8,rr:-4});
},{tr:'left',col:'#f4c24d',ch:'02 · LA TRADITION'});

// 5. MAIS EN 2026
scene(16.10,18.62,(el,s)=>{s.bg=['s5',78];
  s.m=N('div','c m',`MAIS EN…`,el,'top:520px;font-size:56px;color:#bbb');
  s.n=[0,1,2].map(i=>N('div','c h',`2026`,el,`top:820px;font-size:330px;font-family:JB;letter-spacing:-.05em;color:${['#ff3b3b','#5aa9ff','#fff'][i]};mix-blend-mode:${i<2?'screen':'normal'}`));
  s.q=N('div','c h',`QUELQUE CHOSE<br><span class="rose">A CHANGÉ</span>`,el,'top:1180px;font-size:110px;line-height:1.02');
  sfx(16.44,'boom',1);sfx(16.5,'glitch',.6);flash(16.44,.5);shake(16.44,22);sfx(17.4,'glitch',.5);sfx(18.07,'impact',.6);
},(t,s)=>{
  slide(s.m,t,16.1,{dy:-40});
  s.n.forEach((e,i)=>{const k=P(t,16.44,.3);const gl=(t>16.44&&t<16.7)||(t>17.4&&t<17.55)?1:0;const j=Math.sin(t*90+i*2)*24*gl;
    T(e,{s:t<16.44?0:lerp(2,1,oQ(k)),x:(i==0?-1:i==1?1:0)*(6+j),o:t<16.44?0:1})});
  const k=pop(s.q,t,17.4,{dy:60,blur:12});
},{tr:'zoom',col:'#ff5c8a',ch:'03 · 2026'});

// 6. RÉSEAUX : TikTok, Facebook, WhatsApp, un seul mot
scene(18.62,23.65,(el,s)=>{s.bg=['s6',153];
  const ap=[['tiktok','#000','TikTok',18.81],['facebook','#1877F2','Facebook',19.35],['whatsapp','#25D366','Groupes WhatsApp',20.72]];
  s.ap=ap.map((a,i)=>N('div','c',`<div style="width:230px;height:230px;border-radius:56px;background:${a[1]};display:flex;align-items:center;justify-content:center;box-shadow:0 20px 60px rgba(0,0,0,.6),0 0 0 3px rgba(255,255,255,.15) inset">${ico(a[0],130)}</div><div class="m" style="font-size:28px;margin-top:22px;color:#ddd">${a[2]}</div>`,el,`top:640px;left:${220+i*320}px`));
  s.ap[0].firstChild.style.boxShadow+=',6px 0 0 #fe2c55 inset,-6px 0 0 #25f4ee inset';
  s.bub=[...Array(9)].map((_,i)=>N('div','c',`<div style="background:${['#25D366','#1877F2','#fff'][i%3]};color:${i%3==2?'#111':'#fff'};padding:14px 24px;border-radius:26px 26px 26px 6px;font-weight:800;font-size:34px">réciprocité${i%2?' 🤔':''}</div>`,el,'top:1010px'));
  s.h=N('div','c h',`LES HOMMES N'ONT<br>QU'<span class="gold">UN SEUL MOT</span>`,el,'top:1010px;font-size:96px;line-height:1.02;text-shadow:0 8px 30px #000');
  sfx(18.81,'pop',.9);sfx(19.35,'pop2',.9);sfx(20.72,'notif',.9);sfx(21.29,'whoosh',.5);for(let i=0;i<9;i++)sfx(22.6+i*.1,'blip',.35);sfx(22.58,'impact',.6);
},(t,s)=>{
  s.ap.forEach((e,i)=>{const t0=[18.81,19.35,20.72][i];const k=pop(e,t,t0,{dy:200,from:0,r:i==1?0:(i?10:-10)});const up=oC(P(t,21.29,.4));
    if(t>t0+.4)T(e,{y:Math.sin(t*3+i)*12-up*120,s:1-up*.15,o:1})});
  pop(s.h,t,21.29,{dy:80,blur:14});
  s.bub.forEach((b,i)=>{const t0=22.6+i*.1;const k=P(t,t0,.5);const ang=i/9*Math.PI*2+.4,rad=lerp(60,1,oC(k));T(b,{x:Math.cos(ang)*lerp(80,390,oC(k)),y:Math.sin(ang)*lerp(60,330,oC(k))+(Math.sin(ang)>0?40:-20),s:t<t0?0:oB(P(t,t0,.3))*.95,o:t<t0?0:1,r:Math.sin(i)*8})});
},{tr:'down',col:'#5aa9ff',ch:'03 · 2026'});

// 7. RÉCIPROCITÉ
scene(23.65,25.10,(el,s)=>{s.bg=['s7',48];
  s.ar=N('div','c',`<svg viewBox="-110 -110 220 220" width="640"><g fill="none" stroke="#f4c24d" stroke-width="10" stroke-linecap="round"><path d="M-80 -20 A85 85 0 0 1 70 -45"/><path d="M80 20 A85 85 0 0 1 -70 45"/></g><path d="M70 -45 l-28 -6 l20 26z" fill="#f4c24d" stroke="#f4c24d" stroke-width="8" stroke-linejoin="round"/><path d="M-70 45 l28 6 l-20 -26z" fill="#f4c24d" stroke="#f4c24d" stroke-width="8" stroke-linejoin="round"/></svg>`,el,'top:840px');
  s.w=N('div','c h glow',`RÉCIPROCITÉ`,el,'top:840px;font-size:150px;color:#fff');
  s.s=N('div','c m',`donnant · donnant`,el,'top:1180px;font-size:44px;color:#f4c24d;text-transform:none');
  sfx(23.65,'boom',1);sfx(23.87,'stamp',.8);flash(23.87,.5);shake(23.87,24);sfx(24.3,'shine',.5);
},(t,s)=>{
  T(s.ar,{r:(t-23.6)*140,s:pop.k||oB(P(t,23.65,.4)),o:.9});
  const k=P(t,23.87,.3);T(s.w,{s:t<23.87?0:lerp(3,1,oQ(k))*(1+.015*Math.sin(t*20)),o:clamp(k*3),b:(1-oQ(k))*25});
  pop(s.s,t,24.25,{dy:30});
},{tr:'spin',col:'#f4c24d',ch:'03 · 2026'});

// 8. CITATIONS (posts illustratifs)
scene(25.10,30.90,(el,s)=>{
  const post=(txt,ago,col)=>`<div class="card" style="width:900px;padding:36px 40px;text-align:left;white-space:normal"><div style="display:flex;align-items:center;gap:18px;margin-bottom:20px"><div style="width:74px;height:74px;border-radius:50%;background:${col};display:flex;align-items:center;justify-content:center">${'<svg viewBox="0 0 24 24" width="40"><circle cx="12" cy="8" r="4.5" fill="#fff"/><path d="M3 22c1-5 5-7 9-7s8 2 9 7z" fill="#fff"/></svg>'}</div><div><div style="font-weight:800;font-size:34px">Utilisateur anonyme</div><div class="m" style="font-size:22px;color:#999;letter-spacing:.05em">${ago} · publication</div></div></div><div class="tx" style="font-weight:700;font-size:50px;line-height:1.2;min-height:120px"></div><div class="m" style="font-size:24px;color:#888;margin-top:18px;letter-spacing:.06em">♡ 2,4 k   💬 836   ↗ 120</div></div>`;
  s.p1=N('div','c',post('','il y a 2 h','#5aa9ff'),el,'top:620px');
  s.p2=N('div','c',post('','il y a 5 h','#a06bff'),el,'top:1100px');
  s.p1t=s.p1.querySelector('.tx');s.p2t=s.p2.querySelector('.tx');
  s.msg=N('div','c',`<div style="background:#25D366;color:#fff;padding:18px 30px;border-radius:30px 30px 6px 30px;font-weight:800;font-size:40px">Joyeux anniv 🎉 <span style="font-size:24px;opacity:.8">✓✓</span></div>`,el,'top:1330px;left:700px');
  s.cake=N('div','c em',`🎂`,el,'top:1080px;left:930px;font-size:110px');
  sfx(25.1,'notif',.8);for(let i=0;i<14;i++)sfx(25.2+i*.18,'key',.25);sfx(28.13,'notif',.8);for(let i=0;i<10;i++)sfx(28.2+i*.19,'key',.25);sfx(29.84,'pop',.7);sfx(30.2,'down',.5);
},(t,s)=>{
  pop(s.p1,t,25.1,{dx:-500,from:.8,blur:10});typeText(s.p1t,t,25.12,27.9,"« Moi j'envoie pour la coiffure, mais elle, elle m'offre quoi ? » 🤔");
  const up=oC(P(t,28.0,.4));T(s.p1,{y:-up*140,s:1-up*.08,o:1-up*.4});
  pop(s.p2,t,28.13,{dx:500,from:.8,blur:10});typeText(s.p2t,t,28.15,30.3,"« À mon anniversaire, j'ai reçu un simple message. » 😒");
  pop(s.msg,t,29.84,{from:0,dy:40});pop(s.cake,t,28.43,{from:0,r:20});
},{tr:'left',col:'#a06bff',ch:'04 · LES GARS'});

// 9. RÉSULTAT : hésitent, calculent, douiller
scene(30.90,37.26,(el,s)=>{s.bg=['s9',196];
  s.r=N('div','c h',`RÉSULTAT<span class="gold">.</span>`,el,'top:330px;font-size:120px');
  s.btn=N('div','c',`<div style="background:#25D366;border-radius:30px;padding:34px 80px;font-weight:900;font-size:64px;box-shadow:0 20px 60px rgba(37,211,102,.35)">ENVOYER 10 000 F</div>`,el,'top:650px');
  s.cur=N('div','c',`<svg viewBox="0 0 24 24" width="110"><path d="M5 2 L19 14 L12 14.5 L15.5 21.5 L13 22.5 L9.5 15.5 L5 19.5 Z" fill="#fff" stroke="#000" stroke-width="1.2"/></svg>`,el,'top:740px');
  s.hes=N('div','c m',`HÉSITATION…`,el,'top:820px;font-size:40px;color:#ff5c8a');
  s.calc=N('div','c card',`<div style="padding:30px 46px;font-family:JB;font-weight:700;text-align:right;width:760px"><div style="font-size:34px;color:#aaa;line-height:1.5">coiffure + tenue + chaussures</div><div class="cv" style="font-size:96px;color:#f4c24d">= ?</div></div>`,el,'top:1000px');
  s.cal=N('div','c h',`ILS CALCULENT`,el,'top:1190px;font-size:80px');
  s.g=N('div','c',`<svg viewBox="-120 -120 240 140" width="420"><path d="M-100 0 A100 100 0 0 1 100 0" fill="none" stroke="rgba(255,255,255,.12)" stroke-width="26"/><path class="ga" d="M-100 0 A100 100 0 0 1 100 0" fill="none" stroke="url(#gg)" stroke-width="26" pathLength="100" stroke-dasharray="100"/><defs><linearGradient id="gg"><stop offset="0" stop-color="#2bd97c"/><stop offset=".5" stop-color="#f4c24d"/><stop offset="1" stop-color="#ff3b3b"/></linearGradient></defs><g class="nd"><path d="M0 0 L-6 -4 L-86 0 L-6 4Z" fill="#fff"/></g><circle r="12" fill="#fff"/></svg>`,el,'top:900px');
  s.dl=N('div','c h',`PEUR DE SE FAIRE<br><span class="red">DOUILLER</span>`,el,'top:1180px;font-size:100px;line-height:1');
  sfx(30.9,'impact',.9);sfx(33.42,'tick',.5);sfx(33.8,'tick',.5);sfx(34.1,'error',.35);sfx(34.87,'coin',.6);for(let i=0;i<8;i++)sfx(34.9+i*.08,'key',.3);sfx(35.57,'whoosh',.5);sfx(36.04,'riser',.5);sfx(36.63,'alarm',.5);shake(36.63,14);flash(36.63,.3);
},(t,s)=>{
  pop(s.r,t,30.9,{from:2,blur:18});
  const seg1=t<35.5;s.btn.style.display=s.cur.style.display=s.hes.style.display=s.calc.style.display=s.cal.style.display=seg1?'':'none';s.g.style.display=s.dl.style.display=seg1?'none':'';
  pop(s.btn,t,31.69,{dy:60});
  const hk=t-32.4;const cx=hk<0?300:120+Math.sin(hk*4)*90*Math.max(0,1-hk/2.5)+ (hk>1.6?oC(clamp((hk-1.6)/.4))*220:0);T(s.cur,{x:cx+80,y:lerp(260,60,oC(P(t,32.2,.5))),o:t>32.2?1:0});
  pop(s.hes,t,33.42,{dy:20});
  pop(s.calc,t,34.69,{dy:80});const cv=s.calc.querySelector('.cv');if(t>34.9&&t<35.6)cv.textContent='= '+((Math.floor(t*37)%9)+1)*7+' 500 F';else if(t<=34.9)cv.textContent='= ?';
  pop(s.cal,t,34.87,{dy:30});
  pop(s.g,t,35.55,{dy:40});const gk=oC(P(t,36.04,.6));s.g.querySelector('.ga').style.strokeDashoffset=100*(1-gk);s.g.querySelector('.nd').style.transform=`rotate(${gk*180+(t>36.6?Math.sin(t*40)*3:0)}deg)`;
  pop(s.dl,t,36.04,{from:1.8,blur:16});
},{tr:'up',col:'#2bd97c',ch:'04 · LES GARS'});

// 10. STRATÉGIE
scene(37.26,39.88,(el,s)=>{s.bg=['s10',81];
  s.m=N('div','c m',`ALORS, MESDAMES…`,el,'top:450px;font-size:50px;color:#ff5c8a');
  s.bulb=N('div','c',`<svg viewBox="-60 -80 120 160" width="300"><circle class="hal" r="70" cy="-15" fill="#f4c24d" opacity=".25"/><path d="M-40 -20 a40 40 0 1 1 80 0 c0 18 -14 26 -18 44 h-44 c-4 -18 -18 -26 -18 -44z" fill="#f4c24d"/><rect x="-22" y="30" width="44" height="12" rx="5" fill="#ddd"/><rect x="-18" y="46" width="36" height="10" rx="5" fill="#bbb"/></svg>`,el,'top:780px');
  s.t=N('div','c h',`PETITE<br><span class="gold">STRATÉGIE</span>`,el,'top:1150px;font-size:140px;line-height:.95');
  s.n=N('div','c m',`01 · 02`,el,'top:1360px;font-size:44px;color:#999');
  sfx(37.26,'swish',.6);sfx(38.24,'shine',.8);sfx(39.11,'stamp',.8);flash(38.24,.25);
},(t,s)=>{
  slide(s.m,t,37.26,{dx:-260});pop(s.bulb,t,38.1,{from:0,dy:-80});s.bulb.querySelector('.hal').setAttribute('r',70+10*Math.sin(t*8));
  pop(s.t,t,38.6,{from:.3,blur:14});pop(s.n,t,39.11,{dy:30});
},{tr:'zoom',col:'#f4c24d',ch:'05 · LA STRATÉGIE'});

// 11. 01 OFFREZ
scene(39.88,45.52,(el,s)=>{s.bg=['s11',69];
  s.num=N('div','c h',`01`,el,'top:430px;font-size:260px;font-family:JB;color:transparent;-webkit-text-stroke:5px #f4c24d');
  s.t=N('div','c h',`OFFREZ<br><span class="gold">QUELQUE CHOSE</span>`,el,'top:690px;font-size:110px;line-height:1');
  s.gift=N('div','c',`<svg viewBox="-80 -90 160 170" width="300"><g class="lid"><rect x="-70" y="-40" width="140" height="34" rx="6" fill="#ff5c8a"/><rect x="-10" y="-40" width="20" height="34" fill="#f4c24d"/><path d="M0 -40 C-30 -80 -60 -50 -10 -42 M0 -40 C30 -80 60 -50 10 -42" fill="none" stroke="#f4c24d" stroke-width="8"/></g><rect x="-60" y="-6" width="120" height="80" rx="6" fill="#e2416f"/><rect x="-10" y="-6" width="20" height="80" fill="#f4c24d"/></svg>`,el,'top:1010px');
  s.ins=N('div','tag c',`MÊME SI ÇA A L'AIR INSIGNIFIANT`,el,'top:1200px;background:rgba(255,255,255,.1);color:#ddd');
  s.ge=N('div','c h',`C'EST LE <span class="rose">GESTE</span><br>QUI COMPTE <span class="em">❤️</span>`,el,'top:1000px;font-size:100px;line-height:1.02');
  sfx(39.88,'impact',.8);sfx(40.7,'pop',.8);sfx(41.41,'pop2',.7);sfx(42.0,'shine',.5);sfx(43.27,'click',.5);sfx(44.07,'whoosh',.5);sfx(44.41,'success',.7);sfx(44.91,'ding',.4);
},(t,s)=>{
  pop(s.num,t,39.88,{from:2.2,blur:20});
  const gOut=oC(P(t,43.95,.3));
  pop(s.t,t,40.7,{dy:60});if(t>40.7){s.t.style.opacity=1-gOut;s.num.style.opacity=1-gOut}
  pop(s.gift,t,41.2,{from:0,r:-12});if(t>41.6)T(s.gift,{s:(1+.04*Math.sin(t*6))*(1-gOut),r:Math.sin(t*3)*4,o:1-gOut});
  s.gift.querySelector('.lid').style.transform=`translateY(${-30*oC(P(t,42.0,.3))}px) rotate(${-10*oC(P(t,42.0,.3))}deg)`;
  pop(s.ins,t,42.6,{dy:30});s.ins.style.opacity=(t>42.6?1:0)*(1-gOut);
  const k=pop(s.ge,t,44.07,{from:.4,blur:14});if(t>44.5)T(s.ge,{s:1+.03*Math.sin(t*9),o:1});
},{tr:'left',col:'#ff5c8a',ch:'05 · LA STRATÉGIE'});

// 12. 02 PLUS SIMPLE
scene(45.52,54.96,(el,s)=>{s.bg=['s12',87];
  s.num=N('div','c h',`02`,el,'top:400px;font-size:260px;font-family:JB;color:transparent;-webkit-text-stroke:5px #5aa9ff');
  s.big=N('div','c',envSVG(560,'#bbb'),el,'top:800px');
  s.x=N('div','c h red',`✕`,el,'top:800px;font-size:420px;line-height:1');
  s.gl=N('div','tag c',`GROSSE ENVELOPPE`,el,'top:1080px;background:#ff3b3b;color:#fff');
  s.sim=N('div','c h',`QUELQUE CHOSE<br>DE <span class="blue">PLUS SIMPLE</span>`,el,'top:620px;font-size:104px;line-height:1');
  s.sc=N('div','c',`<svg viewBox="-150 -110 300 200" width="560"><rect x="-6" y="-60" width="12" height="140" fill="#888"/><rect x="-60" y="76" width="120" height="14" rx="6" fill="#888"/><g class="beam"><rect x="-130" y="-66" width="260" height="10" rx="5" fill="#ccc"/><g class="pl"><path d="M-120 -60 L-140 0 M-120 -60 L-100 0" stroke="#999" stroke-width="3"/><path d="M-150 0 h60 a30 14 0 0 1 -60 0z" fill="#5aa9ff"/><text x="-120" y="-10" font-size="30" text-anchor="middle">🎁</text></g><g class="pr"><path d="M120 -60 L100 0 M120 -60 L140 0" stroke="#999" stroke-width="3"/><path d="M90 0 h60 a30 14 0 0 1 -60 0z" fill="#f4c24d"/><text x="120" y="-10" font-size="30" text-anchor="middle">💳</text></g></g></svg>`,el,'top:960px');
  s.av=N('div','c m',`SANS SE SENTIR ARNAQUÉ ✓`,el,'top:1180px;font-size:36px;color:#2bd97c');
  s.days=N('div','c',`<div style="display:flex;gap:16px">${'LMMJVSD'.split('').map(d=>`<div class="dd h" style="width:104px;height:104px;border-radius:24px;background:rgba(255,255,255,.08);display:flex;align-items:center;justify-content:center;font-size:52px">${d}</div>`).join('')}</div>`,el,'top:1000px');
  s.tj=N('div','c h',`UTILE <span class="green">TOUS LES JOURS</span>`,el,'top:780px;font-size:88px');
  sfx(45.52,'impact',.8);sfx(46.96,'whoosh2',.5);sfx(47.97,'slash',.8);sfx(48.05,'error',.5);shake(47.97,12);sfx(48.26,'whoosh',.5);sfx(48.6,'pop',.7);sfx(50.0,'swish',.5);sfx(50.6,'thud',.5);sfx(51.4,'thud',.4);sfx(52.3,'success',.6);sfx(52.77,'whoosh2',.5);for(let i=0;i<7;i++)sfx(53.6+i*.12,'blip',.4);sfx(54.46,'shine',.5);
},(t,s)=>{
  const ph=t<48.15?0:t<52.7?1:2;
  pop(s.num,t,45.52,{from:2.2,blur:20});const nk=oC(P(t,46.6,.4));T(s.num,{y:-nk*120,s:1-nk*.4,o:t>45.52?1:0});
  [s.big,s.x,s.gl].forEach(e=>e.style.display=ph==0?'':'none');[s.sim,s.sc,s.av].forEach(e=>e.style.display=ph==1?'':'none');[s.days,s.tj].forEach(e=>e.style.display=ph==2?'':'none');
  pop(s.big,t,46.96,{from:.3,dy:200});pop(s.gl,t,47.34,{dy:30});pop(s.x,t,47.97,{from:3,blur:10});
  pop(s.sim,t,48.26,{dy:50,blur:10});pop(s.sc,t,48.9,{dy:80});
  const tilt=t<50?0:(t<51.2?Math.sin((t-50)*6)*12*(1-(t-50)/1.2):0);s.sc.querySelector('.beam').style.transform=`rotate(${tilt}deg)`;
  ['.pl','.pr'].forEach(c=>s.sc.querySelector(c).style.transform=`translateY(0)`);
  pop(s.av,t,51.4,{dy:30});
  pop(s.tj,t,52.77,{dy:50,blur:10});pop(s.days,t,53.1,{dy:60});
  [...s.days.querySelectorAll('.dd')].forEach((d,i)=>{const on=t>53.6+i*.12;d.style.background=on?'#2bd97c':'rgba(255,255,255,.08)';d.style.transform=`scale(${on?1+.15*Math.exp(-(t-53.6-i*.12)*8):1})`;d.style.color=on?'#04150b':'#fff'});
},{tr:'zoom',col:'#5aa9ff',ch:'05 · LA STRATÉGIE'});

// 13. CARTE APPLE / STOCKAGE SATURÉ
scene(54.96,59.34,(el,s)=>{
  s.pe=N('div','c m',`PAR EXEMPLE`,el,'top:240px;font-size:44px;color:#aaa');
  s.card=N('div','c',appleCard(290),el,'top:540px');
  s.ph=N('div','c',phone(480,740,`<div style="position:absolute;inset:0;background:linear-gradient(180deg,#1b2340,#0b0d16)"></div>
   <div style="position:absolute;top:110px;left:0;right:0;text-align:center;font-weight:600;font-size:110px;color:#fff">23:58</div>
   <div class="al" style="position:absolute;left:24px;right:24px;top:300px;background:rgba(40,40,48,.92);border-radius:30px;padding:24px;text-align:left"><div style="display:flex;gap:16px;align-items:center"><div style="width:56px;height:56px;border-radius:14px;background:#8e8e93;display:flex;align-items:center;justify-content:center">⚙️</div><div><div style="font-weight:800;font-size:30px">Stockage saturé</div><div style="font-size:24px;color:#bbb">Impossible de prendre des photos.</div></div></div></div>
   <div style="position:absolute;left:40px;right:40px;bottom:120px"><div class="m" style="font-size:22px;color:#bbb;text-align:left;margin-bottom:12px;letter-spacing:.05em">iPhone · <span class="pct">0</span> % utilisé</div><div class="bar" style="height:28px"><i class="fill" style="width:0;background:linear-gradient(90deg,#f4c24d,#ff3b3b)"></i></div></div>`),el,'top:1070px');
  sfx(54.96,'swish',.6);sfx(55.95,'shine',.9);sfx(56.95,'whoosh',.5);sfx(58.33,'alarm',.6);sfx(58.4,'error',.8);shake(58.4,16);flash(58.4,.25);
},(t,s)=>{
  slide(s.pe,t,54.96,{dy:-40});
  pop(s.card,t,55.74,{from:.2,r:-20,blur:14});if(t>56.1)T(s.card,{ry:Math.sin(t*1.8)*16,rx:6,s:1-.25*oC(P(t,56.95,.4)),y:-40*oC(P(t,56.95,.4)),o:1});s.card.firstChild.style.setProperty('--sh',(lerp(-120,140,P(t,56.0,.8)))+'%');
  pop(s.ph,t,56.95,{dy:600,from:.9});
  const fk=oC(P(t,57.4,1.0));s.ph.querySelector('.fill').style.width=(fk*99)+'%';s.ph.querySelector('.pct').textContent=Math.round(fk*99);
  const a=s.ph.querySelector('.al');const ak=P(t,58.33,.3);a.style.transform=`translateY(${(1-oB(ak))*-200}px)`;a.style.opacity=t>58.33?1:0;
  if(t>58.4&&t<58.8)T(s.ph,{x:Math.sin(t*120)*10,o:1});
},{tr:'zoom',col:'#ff3b3b',ch:'06 · LA CARTE APPLE'});

// 14. iCLOUD : barre qui augmente + photos
scene(59.34,66.37,(el,s)=>{
  s.card=N('div','c',appleCard(230),el,'top:430px');
  s.ic=N('div','c',`<div style="display:flex;align-items:center;gap:24px"><div style="width:140px;height:140px;border-radius:36px;background:linear-gradient(180deg,#fff,#dfe8f5);display:flex;align-items:center;justify-content:center">${ico('icloud',96,'#3693f3')}</div><div style="text-align:left"><div class="h" style="font-size:82px">iCLOUD<span class="blue">+</span></div><div class="m" style="font-size:28px;color:#9cc8ff">PLUS DE STOCKAGE</div></div></div>`,el,'top:690px');
  s.st=N('div','c card',`<div style="width:860px;padding:34px 40px;text-align:left"><div style="display:flex;justify-content:space-between;align-items:baseline"><div class="m" style="font-size:26px;color:#bbb;letter-spacing:.06em">STOCKAGE iCLOUD</div><div class="h gv" style="font-size:76px;font-family:JB">5 Go</div></div><div class="bar" style="height:34px;margin-top:18px;border-radius:17px"><i class="fill" style="width:8%;background:linear-gradient(90deg,#3693f3,#2bd97c);border-radius:17px"></i></div><div style="display:flex;justify-content:space-between;margin-top:14px" class="m"><span style="font-size:22px;color:#888">5 Go</span><span style="font-size:22px;color:#888">50 Go</span><span style="font-size:22px;color:#888">200 Go</span><span style="font-size:22px;color:#888">2 To</span></div></div>`,el,'top:930px');
  const tiles=['🎄','🎉','🎁','✨','🥂'.replace('🥂','🎆'),'💃'.replace('💃','👗'),'🎶','❤️','🌴','📸','🎇','💐'];
  s.ph=N('div','c',`<div style="display:grid;grid-template-columns:repeat(6,130px);gap:12px">${tiles.map((e,i)=>`<div class="tl" style="width:130px;height:130px;border-radius:20px;background:linear-gradient(${i*40}deg,hsl(${(i*47)%360},65%,35%),hsl(${(i*47+60)%360},70%,22%));display:flex;align-items:center;justify-content:center;font-family:'Noto Color Emoji';font-size:64px">${e}</div>`).join('')}</div>`,el,'top:1240px');
  s.cp=N('div','tag c',`🎞️ PHOTOS & VIDÉOS DES FÊTES`,el,'top:1410px;background:rgba(90,169,255,.18);color:#9cc8ff');
  sfx(59.34,'swish',.6);sfx(59.93,'pop',.7);sfx(60.99,'click',.5);sfx(61.63,'riser',.5);[61.8,62.5,63.2,63.9].forEach((x,i)=>sfx(x,'blip',.5+i*.1));sfx(63.95,'success',.8);
  for(let i=0;i<12;i++)sfx(63.3+i*.09,'pop2',.25);sfx(65.6,'ding',.5);
},(t,s)=>{
  pop(s.card,t,59.6,{from:.3,r:15});if(t>60)T(s.card,{ry:Math.sin(t*2)*18,o:1,s:1});s.card.firstChild.style.setProperty('--sh',(lerp(-120,140,P(t,60.2,.8)))+'%');
  pop(s.ic,t,61.4,{dy:60,blur:10});pop(s.st,t,61.0,{dy:120});
  const st=[[61.8,8,'5 Go'],[62.5,30,'50 Go'],[63.2,62,'200 Go'],[63.9,100,'2 To']];let w=8,lab='5 Go';
  for(let i=0;i<st.length;i++){if(t>=st[i][0]){const pk=oC(P(t,st[i][0],.45));w=lerp(i?st[i-1][1]:8,st[i][1],pk);lab=st[i][2]}}
  s.st.querySelector('.fill').style.width=w+'%';s.st.querySelector('.gv').textContent=lab;
  [...s.ph.querySelectorAll('.tl')].forEach((e,i)=>{const t0=63.3+i*.09;e.style.transform=`scale(${t<t0?0:oB(P(t,t0,.3))})`;if(i==7)e.style.boxShadow=t>65.4?`0 0 ${30+20*Math.sin(t*10)}px #ff5c8a`:'none'});
  pop(s.cp,t,63.4,{dy:30});
},{tr:'up',col:'#3693f3',ch:'06 · LA CARTE APPLE'});

// 15. APPS : Apple Music, Snapchat+, CapCut Pro
scene(66.37,72.19,(el,s)=>{
  s.t=N('div','c h',`AVEC ELLE,<br>TU PEUX <span class="gold">MÊME</span>…`,el,'top:390px;font-size:96px;line-height:1');
  const app=(img,name,col,badge)=>`<div style="width:300px;height:300px;border-radius:70px;overflow:hidden;box-shadow:0 30px 70px rgba(0,0,0,.6),0 0 0 3px rgba(255,255,255,.15);position:relative;background:#fff"><img src="a/${img}" style="width:100%;height:100%;object-fit:cover">${badge?`<div style="position:absolute;right:14px;top:14px;background:#f4c24d;color:#111;font-family:JB;font-weight:700;font-size:30px;padding:4px 14px;border-radius:10px">${badge}</div>`:''}</div><div class="h" style="font-size:44px;margin-top:22px;color:${col}">${name}</div>`;
  s.AP=[N('div','c',app('applemusic.png','APPLE MUSIC','#ff4e6b'),el,'top:800px;left:330px'),N('div','c',app('snapplus.jpg','SNAPCHAT+','#fffc00'),el,'top:800px;left:750px'),N('div','c',app('capcut.jpg','CAPCUT PRO','#fff','PRO'),el,'top:1230px;left:540px')];
  sfx(66.37,'impact',.6);sfx(68.19,'pop',.9);sfx(68.94,'pop2',.9);sfx(69.6,'whoosh2',.4);sfx(71.19,'stamp',.8);sfx(71.4,'shine',.6);shake(71.19,10);
},(t,s)=>{
  pop(s.t,t,66.4,{dy:-60,blur:12});
  [68.08,68.94,71.08].forEach((x,i)=>{const k=pop(s.AP[i],t,x,{from:0,dy:i==2?300:-100,r:i==1?12:-12});if(t>x+.4)T(s.AP[i],{y:Math.sin(t*2.5+i*2)*12,o:1,r:Math.sin(t*1.5+i)*3})});
},{tr:'spin',col:'#ff4e6b',ch:'06 · LA CARTE APPLE'});

// 16. POUR LUI / POUR TOI / TOUT LE MONDE Y GAGNE
scene(72.19,78.65,(el,s)=>{s.bg=['s16',139];
  s.l=N('div','c card',`<div style="width:900px;padding:36px 44px;text-align:left"><div class="m" style="font-size:30px;color:#5aa9ff">POUR LUI</div><div class="h" style="font-size:76px;margin:8px 0 22px">UN CADEAU <span class="blue">SIMPLE</span></div><div style="display:flex;gap:14px;align-items:center"><div class="m" style="font-size:24px;color:#aaa;letter-spacing:.05em">MONTANT</div>${['petit','moyen','grand'].map(v=>`<div class="ch m" style="font-size:28px;padding:12px 22px;border-radius:14px;background:rgba(255,255,255,.08)">${v}</div>`).join('')}<div class="m" style="font-size:24px;color:#5aa9ff;letter-spacing:.05em">IL CHOISIT ✓</div></div></div>`,el,'top:560px');
  s.r=N('div','c card',`<div style="width:900px;padding:36px 44px;text-align:left;display:flex;align-items:center;justify-content:space-between"><div><div class="m" style="font-size:30px;color:#ff5c8a">POUR TOI</div><div class="h" style="font-size:76px;margin-top:8px">UN CADEAU <span class="rose">UTILE</span></div></div><div class="ck" style="width:120px;height:120px;border-radius:50%;background:#2bd97c;display:flex;align-items:center;justify-content:center;font-size:76px;font-weight:900;color:#04150b">✓</div></div>`,el,'top:930px');
  s.w=N('div','c h',`TOUT LE MONDE<br><span class="green">Y GAGNE</span> <span class="em">🤝</span>`,el,'top:1250px;font-size:104px;line-height:1');
  s.cf=[...Array(40)].map((_,i)=>N('div','c',`<div style="width:${14+i%3*6}px;height:${24+i%4*6}px;background:${['#f4c24d','#ff5c8a','#2bd97c','#5aa9ff'][i%4]};border-radius:3px"></div>`,el,'top:1200px'));
  sfx(72.19,'whoosh',.6);sfx(72.44,'pop',.6);[74.48,74.78,75.0].forEach(x=>sfx(x,'click',.6));sfx(75.58,'whoosh2',.6);sfx(76.46,'success',.8);sfx(77.58,'boom',.7);sfx(77.65,'confetti',.9);flash(77.58,.25);
},(t,s)=>{
  pop(s.l,t,72.19,{dx:-600,from:.9,blur:10});
  [...s.l.querySelectorAll('.ch')].forEach((c,i)=>{const on=t>74.48&&Math.floor((t-74.48)/.27)%3==i&&t<75.4||(t>=75.4&&i==1);c.style.background=on?'#5aa9ff':'rgba(255,255,255,.08)';c.style.color=on?'#08131f':'#fff'});
  pop(s.r,t,75.58,{dx:600,from:.9,blur:10});const ck=s.r.querySelector('.ck');ck.style.transform=`scale(${t<76.46?0:oB(P(t,76.46,.35))})`;
  pop(s.w,t,77.58,{from:.3,blur:14});
  s.cf.forEach((c,i)=>{const tt=t-77.62;if(tt<0){c.style.opacity=0;return}const a=(i/40)*Math.PI*2+i;const v=600+((i*137)%400);T(c,{x:Math.cos(a)*v*tt,y:Math.sin(a)*v*tt*.7-200+900*tt*tt,r:tt*720*(i%2?1:-1),o:clamp(1.3-tt)})});
},{tr:'zoom',col:'#2bd97c',ch:'07 · TOUT LE MONDE Y GAGNE'});

// 17. ARCHANGE THE STORE
scene(78.65,84.99,(el,s)=>{s.bg=['s17',193];
  s.map=N('div','c',gabonSVG(380,'#2bd97c'),el,'top:500px');
  s.t=N('div','c m',`POUR L'AVOIR AU GABON`,el,'top:250px;font-size:40px;color:#2bd97c');
  s.simp=N('div','tag c',`C'EST SIMPLE`,el,'top:745px;background:#2bd97c;color:#04150b');
  s.logo=N('div','c',LOGO(780),el,'top:1040px');
  s.ref=N('div','c m',`LE STORE EN LIGNE DE RÉFÉRENCE AU GABON`,el,'top:1290px;font-size:32px;color:#f4c24d');
  s.ln=N('div','c',`<div style="width:760px;height:3px;background:linear-gradient(90deg,transparent,#f4c24d,transparent)"></div>`,el,'top:1240px');
  sfx(78.65,'swish',.6);sfx(79.27,'ding',.6);sfx(79.92,'pop',.6);sfx(81.21,'riser',.6);sfx(81.8,'boom',1);sfx(81.85,'shine',.8);flash(81.8,.45);shake(81.8,10);sfx(82.93,'whoosh2',.4);sfx(84.26,'ding',.5);
},(t,s)=>{
  slide(s.t,t,78.65,{dy:-40});
  const k1=P(t,78.7,1.0);s.map.querySelector('.gline').style.strokeDashoffset=1000*(1-oC(k1));s.map.querySelector('.gfill').style.opacity=oC(P(t,79.2,.5));
  const pr=s.map.querySelector('.ring');const pk=(t*1.5)%1;pr.setAttribute('r',16+40*pk);pr.style.opacity=1-pk;
  T(s.map,{ry:Math.sin(t*1.3)*14,rx:10,s:1,o:1});
  pop(s.simp,t,79.92,{from:2});
  const lk=P(t,81.8,.5);T(s.logo,{s:t<81.8?0:lerp(1.6,1,oQ(lk)),o:clamp(lk*3),b:(1-oQ(lk))*24});
  const ln=oC(P(t,82.8,.5));s.ln.firstChild.style.width=760*ln+'px';T(s.ln,{o:1});
  slide(s.ref,t,82.93,{dy:30});
},{tr:'up',col:'#f4c24d',ch:'08 · ARCHANGE THE STORE'});

// 18. AIRTEL MONEY
scene(84.99,87.93,(el,s)=>{
  s.ph=N('div','c',phone(560,980,`<div style="position:absolute;inset:0;background:linear-gradient(180deg,#e40000,#8a0000)"></div>
   <div style="position:absolute;top:100px;left:0;right:0;text-align:center">${ico('airtel',120)}<div class="h" style="font-size:56px;margin-top:10px">AIRTEL MONEY</div></div>
   <div style="position:absolute;left:36px;right:36px;top:420px;background:rgba(0,0,0,.25);border-radius:26px;padding:26px;text-align:left"><div class="m" style="font-size:22px;opacity:.8;letter-spacing:.05em">BÉNÉFICIAIRE</div><div style="font-weight:800;font-size:38px">Archange The Store</div><div class="m" style="font-size:22px;opacity:.8;margin-top:14px;letter-spacing:.05em">PAIEMENT</div><div style="font-weight:800;font-size:38px">Carte Apple</div></div>
   <div class="st" style="position:absolute;left:36px;right:36px;bottom:90px;height:110px;border-radius:26px;background:#fff;color:#c00000;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:40px">PAYER</div>
   <div class="ok" style="position:absolute;inset:0;background:#0f9d58;display:flex;flex-direction:column;align-items:center;justify-content:center;opacity:0"><div style="width:200px;height:200px;border-radius:50%;background:#fff;color:#0f9d58;font-size:130px;font-weight:900;display:flex;align-items:center;justify-content:center">✓</div><div class="h" style="font-size:60px;margin-top:30px">PAIEMENT<br>RÉUSSI</div></div>`),el,'top:860px');
  s.tq=N('div','c h',`TRANQUILLEMENT`,el,'top:240px;font-size:80px');
  s.j=N('div','tag c',`ET LE TOUR EST JOUÉ ✨`,el,'top:1420px;background:#f4c24d;color:#111;font-size:40px');
  sfx(84.99,'whoosh',.6);sfx(86.15,'pop',.8);sfx(86.6,'click',.8);sfx(86.75,'riser',.3);sfx(87.16,'success',1);sfx(87.2,'coin',.7);flash(87.16,.3);
},(t,s)=>{
  pop(s.ph,t,84.99,{dy:500,from:.9,ry:0});T(s.ph,{s:t<84.99?0:1,y:(1-oQ(P(t,84.99,.45)))*500,ry:Math.sin(t*1.5)*8,o:1});
  slide(s.tq,t,85.3,{dx:-300});
  const st=s.ph.querySelector('.st');st.style.transform=`scale(${t>86.6&&t<86.75?.93:1})`;if(t>86.75)st.textContent='…';
  const ok=s.ph.querySelector('.ok');ok.style.opacity=clamp((t-87.16)/.15);ok.firstChild.style.transform=`scale(${t<87.16?0:oB(P(t,87.16,.35))})`;
  pop(s.j,t,87.33,{from:2});
},{tr:'left',col:'#e40000',ch:'08 · ARCHANGE THE STORE'});

// 19. CONTACTS
scene(87.93,92.49,(el,s)=>{s.bg=['s19',141];
  s.e=N('div','c h',`ENVOIE-NOUS<br>UN <span class="green">MESSAGE</span>`,el,'top:360px;font-size:100px;line-height:1');
  s.wa=N('div','c card',`<div style="display:flex;align-items:center;gap:30px;padding:36px 46px;width:940px"><div style="width:150px;height:150px;border-radius:40px;background:#25D366;display:flex;align-items:center;justify-content:center">${ico('whatsapp',100)}</div><div style="text-align:left"><div class="m" style="font-size:28px;color:#25D366">WHATSAPP</div><div class="h num" style="font-size:72px;font-family:JB;letter-spacing:-.03em"></div></div></div>`,el,'top:760px');
  s.ig=N('div','c card',`<div style="display:flex;align-items:center;gap:30px;padding:36px 46px;width:940px"><div style="width:150px;height:150px;border-radius:40px;background:radial-gradient(circle at 30% 107%,#fdf497 0%,#fd5949 45%,#d6249f 60%,#285AEB 90%);display:flex;align-items:center;justify-content:center">${ico('instagram',96)}</div><div style="text-align:left"><div class="m" style="font-size:28px;color:#ff5c8a">INSTAGRAM</div><div class="h" style="font-size:60px;text-transform:none">@archangethestore_</div></div></div>`,el,'top:1060px');
  s.sc=N('div','tag c',`📲 LE NUMÉRO EST À L'ÉCRAN`,el,'top:1290px;background:rgba(37,211,102,.18);color:#7dffb0');
  sfx(87.93,'whoosh',.6);sfx(88.88,'notif',.9);for(let i=0;i<14;i++)sfx(89.0+i*.06,'key',.3);sfx(89.8,'ding',.5);sfx(91.64,'pop',.9);sfx(91.8,'shine',.5);
},(t,s)=>{
  pop(s.e,t,87.93,{dy:-60,blur:12});pop(s.wa,t,88.76,{dx:-700,from:.9,blur:10});
  const num='+33 7 51 23 78 53';s.wa.querySelector('.num').textContent=num.slice(0,Math.floor(clamp((t-88.95)/.85)*num.length))||' ';
  pop(s.ig,t,91.5,{dx:700,from:.9,blur:10});pop(s.sc,t,89.9,{dy:30});
},{tr:'zoom',col:'#25D366',ch:'09 · CONTACT'});

// 20. ET TOI ? / COMMENTAIRE / TAGUE LE GARS + END
scene(92.49,100.6,(el,s)=>{s.bg=['s20',70];
  s.et=N('div','c h',`ET TOI <span class="gold">?</span>`,el,'top:400px;font-size:170px');
  s.q=N('div','c h',`TU VAS RECEVOIR<br>TON <span class="gold">ARGENT DES FÊTES</span> ?`,el,'top:700px;font-size:80px;line-height:1.05');
  s.env=N('div','c',envSVG(300),el,'top:1020px');
  s.qm=N('div','c h gold',`?`,el,'top:960px;left:720px;font-size:180px');
  s.cm=N('div','c card',`<div style="display:flex;align-items:center;gap:22px;padding:26px 36px"><span class="em" style="font-size:72px">💬</span><div class="h" style="font-size:62px">DIS-LE EN <span class="gold">COMMENTAIRE</span></div></div>`,el,'top:620px');
  s.tg=N('div','c h',`TAGUE LE GARS<br>QUI PARLE DE<br><span class="gold">RÉCIPROCITÉ</span> <span class="em">👇</span>`,el,'top:1010px;font-size:96px;line-height:1.03');
  s.at=N('div','c h',`@`,el,'top:1000px;font-size:900px;color:rgba(244,194,77,.1)');
  s.end=N('div','c',`${LOGO(600)}<div class="m" style="font-size:30px;margin-top:30px;color:#25D366">WHATSAPP · +33 7 51 23 78 53</div><div class="m" style="font-size:30px;margin-top:10px;color:#ff5c8a;text-transform:none">IG · @archangethestore_</div>`,el,'top:860px');
  sfx(92.49,'impact',.8);sfx(93.77,'whoosh2',.5);sfx(94.6,'pop',.7);sfx(94.87,'ding',.6);sfx(95.32,'notif',.9);sfx(96.52,'whoosh',.6);sfx(96.81,'stamp',.9);shake(96.81,12);sfx(98.6,'boom',.8);sfx(98.65,'shine',.7);flash(98.6,.4);
},(t,s)=>{
  const ph=t<95.25?0:t<98.55?1:2;
  [s.et,s.q,s.env,s.qm].forEach(e=>e.style.display=ph==0?'':'none');[s.cm,s.tg,s.at].forEach(e=>e.style.display=ph==1?'':'none');s.end.style.display=ph==2?'':'none';
  pop(s.et,t,92.49,{from:2,blur:16});const ek=oC(P(t,93.6,.4));T(s.et,{y:-ek*80,s:1-ek*.3,o:1});
  pop(s.q,t,93.77,{dy:60,blur:10});pop(s.env,t,94.3,{from:0,r:-15});if(t>94.7)T(s.env,{r:Math.sin(t*5)*6,o:1,s:1});pop(s.qm,t,94.87,{from:0,r:30});
  pop(s.cm,t,95.32,{dy:-80});pop(s.tg,t,96.81,{from:2,blur:16});T(s.at,{s:1+.05*Math.sin(t*2),r:(t-96)*8,o:t>96.6?1:0});
  pop(s.end,t,98.6,{from:.5,blur:18});
},{tr:'zoom',col:'#f4c24d',ch:'10 · À TOI'});
