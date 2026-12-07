window.PEND=[];
function stampIn(e,t,t0,r=-8){T(e,{s:t<t0?0:lerp(2.4,1,oB(P(t,t0,.28))),r,o:t<t0?0:clamp(P(t,t0,.12)*3)})}
const RBX=(w,c='#f4c24d')=>`<svg viewBox="-50 -50 100 100" width="${w}"><polygon points="${[0,1,2,3,4,5].map(i=>{const a=Math.PI/3*i+Math.PI/6;return (44*Math.cos(a)).toFixed(1)+','+(44*Math.sin(a)).toFixed(1)}).join(' ')}" fill="none" stroke="${c}" stroke-width="13" stroke-linejoin="round"/><rect x="-13" y="-13" width="26" height="26" rx="3" fill="${c}"/></svg>`;
const SIL=(w,col='#1b1b22',st='#3a3a46')=>`<svg viewBox="0 0 100 160" width="${w}"><circle cx="50" cy="34" r="24" fill="${col}" stroke="${st}" stroke-width="3"/><path d="M8 160 C8 100 22 70 50 70 C78 70 92 100 92 160 Z" fill="${col}" stroke="${st}" stroke-width="3"/></svg>`;

// 1. S'IL VOUS PLAÎT LES GABONAIS
scene(0,1.4,(el,s)=>{s.bg=['s2',132];
  s.t=N('div','c h',`S'IL VOUS PLAÎT <span class="em">🙏</span>`,el,'top:470px;font-size:96px');
  s.map=N('div','c',gabonSVG(420,'#2bd97c'),el,'top:900px');
  s.g=N('div','c h green',`LES GABONAIS`,el,'top:1250px;font-size:110px');
  s.mg=N('div','c em','📢',el,'top:700px;left:200px;font-size:150px');
  sfx(.05,'pop',.8);sfx(.62,'boom',.9);flash(.62,.3);
},(t,s)=>{
  pop(s.t,t,.02,{from:2,blur:14});pop(s.mg,t,.2,{r:-30});
  s.map.querySelector('.gline').style.strokeDashoffset=1000*(1-oC(P(t,.1,.7)));s.map.querySelector('.gfill').style.opacity=oC(P(t,.6,.4));
  const pr=s.map.querySelector('.ring');const pk=(t*1.5)%1;pr.setAttribute('r',16+40*pk);pr.style.opacity=1-pk;T(s.map,{ry:Math.sin(t*1.3)*14,s:1,o:1});
  pop(s.g,t,.62,{from:2.2,blur:16});
},{tr:'zoom',col:'#2bd97c',ch:'01 · L\'APPEL',wh:false});

// 2. MESSAGE À FAIRE PASSER : À DANIELLA, DRAGUAGE
scene(1.4,5.4,(el,s)=>{
  s.t=N('div','c h',`DITES-LUI…`,el,'top:380px;font-size:100px');
  s.cd=N('div','c card',`<div style="width:860px;padding:44px 50px;text-align:left;white-space:normal">
    <div class="m" style="font-size:28px;color:#ff5c8a">📢 message à faire passer</div>
    <div style="height:2px;background:rgba(255,255,255,.12);margin:26px 0"></div>
    <div class="r1" style="display:flex;align-items:center;gap:26px"><div style="width:130px;height:130px;border-radius:50%;background:#22222b;border:3px solid #3a3a46;overflow:hidden;display:flex;align-items:flex-end;justify-content:center">${SIL(110)}</div>
      <div><div class="m" style="font-size:26px;color:#888">À</div><div class="h nm" style="font-size:84px;text-transform:none"></div></div></div>
    <div class="r2" style="display:flex;align-items:center;gap:20px;margin-top:34px;font-weight:800;font-size:54px"><span class="em">📍</span><span class="m" style="font-size:26px;color:#888">quartier</span><span class="pl">Draguage</span></div>
  </div>`,el,'top:900px');
  s.pin=N('div','c em','📍',el,'top:1380px;left:540px;font-size:130px');
  sfx(1.42,'whoosh',.6);for(let i=0;i<8;i++)sfx(3.41+i*.06,'key',.35);sfx(4.93,'popup',.9);sfx(5.0,'notif',.5);
},(t,s)=>{
  pop(s.t,t,1.45,{dy:-60,blur:12});pop(s.cd,t,1.5,{from:.85,dy:200,blur:12});
  const nm='Daniella';s.cd.querySelector('.nm').textContent=nm.slice(0,Math.floor(clamp((t-3.41)/.45)*nm.length))||' ';
  s.cd.querySelector('.r1').style.opacity=t>3.3?1:.25;const r2=s.cd.querySelector('.r2');r2.style.opacity=t<4.93?0:1;r2.style.transform=`translateX(${(1-oQ(P(t,4.93,.35)))*-120}px)`;
  pop(s.pin,t,4.93,{from:0,dy:-200});if(t>5.2)T(s.pin,{y:Math.abs(Math.sin(t*6))*-20,o:1});
},{tr:'up',col:'#ff5c8a',ch:'01 · L\'APPEL'});

// 3. DE ME LAISSER TRANQUILLE
scene(5.4,7.1,(el,s)=>{s.bg=['s5',78];
  s.t=N('div','c h',`DE ME LAISSER`,el,'top:620px;font-size:110px');
  s.t2=N('div','c h green glow',`TRANQUILLE`,el,'top:780px;font-size:150px');
  s.em=N('div','c em','🙏🏾',el,'top:1080px;font-size:200px');
  s.st=N('div','tag c',`S'IL VOUS PLAÎT`,el,'top:1320px;background:#2bd97c;color:#04150b;font-size:40px');
  sfx(5.55,'whoosh2',.6);sfx(6.44,'boom',1);shake(6.44,12);flash(6.44,.35);sfx(6.6,'pop',.8);
},(t,s)=>{
  pop(s.t,t,5.5,{dy:60,blur:12});pop(s.t2,t,6.4,{from:2.4,blur:20});pop(s.em,t,6.5,{from:0});pop(s.st,t,6.65,{from:2});
},{tr:'zoom',col:'#2bd97c',ch:'01 · L\'APPEL'});

// 4. RENTRÉ DE FRANCE
scene(7.1,8.85,(el,s)=>{
  s.t=N('div','c h',`DEPUIS QUE JE SUIS<br><span class="rose">RENTRÉ DE FRANCE</span>`,el,'top:430px;font-size:84px;line-height:1.05');
  s.svg=N('div','c',`<svg viewBox="0 0 800 600" width="900"><path class="rt" d="M120 160 Q420 -40 680 470" fill="none" stroke="#ff5c8a" stroke-width="7" stroke-dasharray="18 16" pathLength="1000"/></svg>`,el,'top:960px');
  s.fr=N('div','c',`<div class="em" style="font-size:110px">🇫🇷</div><div class="m" style="font-size:30px;margin-top:10px">FRANCE</div>`,el,'top:720px;left:160px');
  s.ga=N('div','c',`<div class="em" style="font-size:110px">🇬🇦</div><div class="m" style="font-size:30px;margin-top:10px">GABON</div>`,el,'top:1260px;left:900px');
  s.pl=N('div','c em','✈️',el,'font-size:120px');
  s.tg=N('div','tag c',`RETOUR AU PAYS`,el,'top:1480px;background:rgba(255,92,138,.18);color:#ff9cb8');
  sfx(7.3,'pop',.7);sfx(7.6,'whoosh',.9);sfx(8.45,'popup',.9);
},(t,s)=>{
  pop(s.t,t,7.15,{dy:-60,blur:12});pop(s.fr,t,7.3,{from:0});pop(s.ga,t,8.45,{from:0});pop(s.tg,t,8.5,{dy:40});
  const k=ioC(P(t,7.55,1.0));const path=s.svg.querySelector('.rt');path.style.strokeDashoffset=1000*(1-k);
  const L=path.getTotalLength(),pt=path.getPointAtLength(L*k),pt2=path.getPointAtLength(Math.min(L,L*k+4));const sc=900/800;
  const ang=Math.atan2(pt2.y-pt.y,pt2.x-pt.x)*180/Math.PI;
  s.pl.style.left=(540-450+pt.x*sc)+'px';s.pl.style.top=(960-337+pt.y*sc)+'px';T(s.pl,{r:ang+45,o:t>7.55&&t<8.75?1:0,s:1});
},{tr:'left',col:'#ff5c8a',ch:'02 · LES FAITS'});

// 5. BOUFFER MON ARGENT
scene(8.85,10.3,(el,s)=>{s.bg=['s7',48];
  s.t=N('div','c h',`ELLE A <span class="red">BOUFFÉ</span><br>MON ARGENT`,el,'top:420px;font-size:100px;line-height:1');
  s.w=N('div','c em','👛',el,'top:1000px;font-size:260px');
  s.B=[...Array(7)].map((_,i)=>N('div','c',bill(230),el,'top:1000px'));
  s.sd=N('div','c card',`<div style="padding:26px 44px;display:flex;gap:26px;align-items:baseline"><div class="m" style="font-size:28px;color:#999">SOLDE</div><div class="h v" style="font-family:JB;font-size:80px;color:#ff3b3b">0 FCFA</div></div>`,el,'top:1420px');
  sfx(9.0,'whoosh2',.7);for(let i=0;i<7;i++)sfx(9.3+i*.1,'coin',.45);sfx(10.07,'error',.8);shake(10.07,10);
},(t,s)=>{
  pop(s.t,t,8.9,{dy:-60,blur:12});pop(s.w,t,8.95,{from:.3});if(t>9.3)T(s.w,{r:Math.sin(t*30)*6*(t<10.1?1:0),o:1,s:1});
  s.B.forEach((b,i)=>{const d=t-(9.3+i*.1);if(d<0){b.style.opacity=0;return}T(b,{x:Math.sin(i*2.3)*380*oC(clamp(d/.6)),y:-d*700+d*d*300,r:d*(i%2?260:-260),o:clamp(1.2-d),s:.8})});
  pop(s.sd,t,9.2,{dy:80});const v=Math.max(0,1-P(t,9.3,.77));s.sd.querySelector('.v').textContent=(Math.round(v*850)*1000).toLocaleString('fr-FR').replace(/ | /g,' ')+' FCFA';
},{tr:'zoom',col:'#ff3b3b',ch:'02 · LES FAITS'});

// 6. ME TROMPER TOUS LES JOURS
scene(10.3,11.35,(el,s)=>{
  s.t=N('div','c h',`ME TROMPER`,el,'top:420px;font-size:120px');
  let g='';for(let i=0;i<14;i++)g+=`<div style="width:120px;height:120px;border-radius:20px;background:rgba(255,255,255,.07);border:2px solid rgba(255,255,255,.12);position:relative;display:flex;align-items:flex-start;padding:10px 14px;font-family:JB;font-weight:700;font-size:28px;color:#888">${i+1}<span class="xx em" style="position:absolute;left:50%;top:55%;transform:translate(-50%,-50%) scale(0);font-size:70px">💔</span></div>`;
  s.cal=N('div','c',`<div style="display:grid;grid-template-columns:repeat(7,120px);gap:14px">${g}</div>`,el,'top:860px');
  s.tg=N('div','c h red',`TOUS LES JOURS`,el,'top:1180px;font-size:96px');
  for(let i=0;i<14;i+=2)sfx(10.45+i*.03,'tick',.6);sfx(10.9,'impact',.8);
},(t,s)=>{
  pop(s.t,t,10.32,{from:2,blur:14});pop(s.cal,t,10.35,{from:.8});
  s.cal.querySelectorAll('.xx').forEach((x,i)=>{x.style.transform=`translate(-50%,-50%) scale(${t<10.45+i*.03?0:oB(P(t,10.45+i*.03,.2))})`});
  pop(s.tg,t,10.9,{from:2.2});
},{tr:'up',col:'#ff3b3b',ch:'02 · LES FAITS'});

// 7. UN ENFANT QUI N'EST PAS DE MOI — ELLE EN A DÉJÀ CINQ
scene(11.35,14.8,(el,s)=>{
  s.t=N('div','c h',`ELLE A FAILLI M'ATTRIBUER`,el,'top:340px;font-size:66px');
  s.bb=N('div','c em','👶🏾',el,'top:720px;font-size:300px');
  s.x=N('div','c',xmark(340),el,'top:720px');
  s.st=N('div','tag c',`PAS DE MOI ✗`,el,'top:960px;background:#ff3b3b;color:#fff;font-size:56px;padding:18px 36px');
  s.five=N('div','c',`<div class="em" style="font-size:120px;display:flex;gap:16px">${'<span class="bi" style="display:inline-block;transform:scale(0)">👶🏾</span>'.repeat(5)}</div>`,el,'top:1250px');
  s.n5=N('div','c h gold',`DÉJÀ <span style="font-family:JB">5</span>`,el,'top:1480px;font-size:120px');
  sfx(11.4,'whoosh',.6);sfx(12.32,'pop',.9);sfx(12.9,'stamp',1);shake(12.9,12);[13.6,13.85,14.1,14.3,14.5].forEach(x=>sfx(x,'popup',.8));sfx(14.59,'boom',.9);flash(14.59,.3);
},(t,s)=>{
  pop(s.t,t,11.4,{dy:-50,blur:12});pop(s.bb,t,12.3,{from:0});drawX(s.x,t,12.88);T(s.x,{o:t>12.88?1:0,s:1});stampIn(s.st,t,12.9,-6);
  const tt=[13.6,13.85,14.1,14.3,14.5];s.five.querySelectorAll('.bi').forEach((e,i)=>e.style.transform=`scale(${t<tt[i]?0:oB(P(t,tt[i],.25))})`);T(s.five,{o:t>13.5?1:0});
  pop(s.n5,t,14.59,{from:2.4,blur:14});
},{tr:'zoom',col:'#ff3b3b',ch:'02 · LES FAITS'});

// 8. MA MÈRE L'A TROUVÉE AVEC UN AUTRE GARS DANS MA CHAMBRE
scene(14.8,20.05,(el,s)=>{s.bg=['s9',196];
  s.t=N('div','c h',`UN JOUR…`,el,'top:330px;font-size:100px');
  s.room=N('div','c',`<div style="position:relative;width:560px;height:860px;border-radius:14px 14px 0 0;background:radial-gradient(ellipse at 50% 60%,#fff2c2,#e3a43a 70%,#7a4a10);overflow:hidden;box-shadow:0 0 120px rgba(255,190,80,.45)">
     <div class="s1" style="position:absolute;left:70px;bottom:0">${SIL(200,'#111','#111')}</div>
     <div class="s2" style="position:absolute;right:70px;bottom:0">${SIL(220,'#111','#111')}</div>
     <div class="q h" style="position:absolute;right:130px;top:150px;font-size:150px;color:#111">?</div>
     <div class="door" style="position:absolute;inset:0;background:linear-gradient(90deg,#5a3517,#3f240f);transform-origin:0 50%;border-right:6px solid #2a1709">
       <div style="position:absolute;left:40px;right:40px;top:40px;height:330px;border:6px solid #2a1709;border-radius:10px"></div>
       <div style="position:absolute;left:40px;right:40px;top:420px;height:390px;border:6px solid #2a1709;border-radius:10px"></div>
       <div style="position:absolute;right:40px;top:400px;width:44px;height:44px;border-radius:50%;background:#f4c24d"></div>
       <div class="m" style="position:absolute;left:50%;top:200px;transform:translateX(-50%);background:#f4f1ea;color:#222;padding:12px 22px;border-radius:8px;font-size:30px;white-space:nowrap">MA CHAMBRE</div></div></div>`,el,'top:980px');
  s.mum=N('div','c',bubble('<span class="em">😱</span> MAMAN DÉBARQUE','l','#ff5c8a'),el,'top:520px;left:380px');
  s.gt=N('div','tag c',`UN AUTRE GARS ?!`,el,'top:620px;left:720px;background:#ff3b3b;color:#fff;font-size:44px');
  s.dep=N('div','tag c',`✈️ ET MOI ? EN DÉPLACEMENT`,el,'top:1500px;background:rgba(90,169,255,.2);color:#9cc8ff;font-size:40px');
  sfx(14.85,'whoosh2',.6);sfx(15.93,'pop',.9);sfx(16.3,'riser',.5);sfx(16.41,'impact',1.1);shake(16.41,14);flash(16.41,.35);sfx(17.48,'alarm',.5);sfx(18.26,'whoosh',.4);sfx(19.4,'popup',.9);
},(t,s)=>{
  pop(s.t,t,14.85,{dy:-50,blur:12});pop(s.room,t,15.0,{from:.8,dy:200});
  const d=s.room.querySelector('.door');const k=oC(P(t,16.41,.45));d.style.transform=`perspective(1600px) rotateY(${-100*k}deg)`;
  s.room.querySelector('.q').style.opacity=t>17.48?.9:0;s.room.querySelector('.q').style.transform=`scale(${t<17.48?0:oB(P(t,17.48,.3))})`;
  pop(s.mum,t,15.93,{from:.4,dy:30});pop(s.gt,t,17.48,{from:2,r:8});pop(s.dep,t,19.38,{dy:40});
},{tr:'up',col:'#f4c24d',ch:'02 · LES FAITS'});

// 9. DITES-LUI DE ME LAISSER TRANQUILLE — JE NE VEUX PLUS
scene(20.05,22.8,(el,s)=>{
  s.t=N('div','c h',`DONC DITES-LUI…`,el,'top:420px;font-size:90px');
  s.t2=N('div','c h green',`LAISSEZ-MOI TRANQUILLE`,el,'top:580px;font-size:80px');
  s.stop=N('div','c',`<div style="width:420px;height:420px;background:#d71920;clip-path:polygon(30% 0,70% 0,100% 30%,100% 70%,70% 100%,30% 100%,0 70%,0 30%);display:flex;align-items:center;justify-content:center;flex-direction:column"><span class="em" style="font-size:150px">✋🏾</span></div>`,el,'top:960px');
  s.np=N('div','c h glow',`JE NE VEUX <span class="red">PLUS</span>`,el,'top:1290px;font-size:120px');
  s.cl=N('div','c m',`DOSSIER CLASSÉ`,el,'top:960px;font-size:64px;color:#ff3b3b;border:7px solid #ff3b3b;padding:14px 34px;border-radius:14px;background:rgba(0,0,0,.4)');
  sfx(20.1,'whoosh',.6);sfx(21.5,'pop',.8);sfx(21.31,'riser',.6);sfx(22.36,'boom',1.15);shake(22.36,16);flash(22.36,.4);sfx(22.61,'stamp',1);
},(t,s)=>{
  pop(s.t,t,20.12,{dy:-50,blur:12});pop(s.t2,t,21.4,{dy:40,blur:10});pop(s.stop,t,22.1,{from:0,r:-40});pop(s.np,t,22.36,{from:2.4,blur:18});stampIn(s.cl,t,22.6,-12);
},{tr:'zoom',col:'#ff3b3b',ch:'03 · LA DÉCISION'});

// 10. MOI, JE SUIS CONCENTRÉ
scene(22.8,24.45,(el,s)=>{s.bg=['s12',87];
  s.t=N('div','c h',`MOI, JE SUIS <span class="gold">CONCENTRÉ</span>`,el,'top:430px;font-size:84px');
  s.tg=N('div','c',`<svg viewBox="-200 -200 400 400" width="620">${[170,120,70].map((r,i)=>`<circle class="rg" r="${r}" fill="none" stroke="${i==2?'#f4c24d':'#fff'}" stroke-width="6" opacity="${i==2?1:.35}"/>`).join('')}<circle r="18" fill="#f4c24d"/><path d="M-200 0 H-120 M120 0 H200 M0 -200 V-120 M0 120 V200" stroke="#f4c24d" stroke-width="6"/></svg>`,el,'top:930px');
  s.mt=N('div','c',meter('CONCENTRATION','#f4c24d'),el,'top:1380px');
  sfx(22.85,'whoosh2',.6);sfx(23.43,'scan',.8);sfx(24.03,'success',.7);
},(t,s)=>{
  pop(s.t,t,22.85,{dy:-50,blur:12});const k=oC(P(t,22.9,.9));T(s.tg,{s:lerp(1.8,1,k),r:(1-k)*90,o:clamp(k*3)});
  pop(s.mt,t,23.2,{dy:80});const v=oC(P(t,23.4,.65));s.mt.querySelector('.fill').style.width=v*100+'%';s.mt.querySelector('.mv').textContent=Math.round(v*100)+' %';
},{tr:'spin',col:'#f4c24d',ch:'03 · LA DÉCISION'});

// 11. ARCHANGE THE STORE — ON VEND DES CARTES APPLE
scene(24.45,25.75,(el,s)=>{
  s.logo=N('div','c',LOGO(700),el,'top:560px');
  s.card=N('div','c',appleCard(330),el,'top:1110px');
  s.tg=N('div','tag c',`ON VEND DES CARTES APPLE`,el,'top:1460px;background:#f4c24d;color:#111;font-size:40px');
  sfx(24.5,'boom',1.1);flash(24.5,.45);shake(24.5,12);sfx(25.3,'pop',.9);sfx(25.35,'shine',.8);
},(t,s)=>{
  const lk=P(t,24.48,.45);T(s.logo,{s:t<24.48?0:lerp(1.6,1,oQ(lk)),o:clamp(lk*3),b:(1-oQ(lk))*24});
  pop(s.card,t,25.28,{from:.2,r:-20,blur:12});if(t>25.5){T(s.card,{ry:Math.sin(t*2)*14,o:1,s:1});s.card.firstChild.style.setProperty('--sh',(lerp(-120,140,P(t,25.4,.5)))+'%')}
  pop(s.tg,t,25.45,{from:2});
},{tr:'zoom',col:'#f4c24d',ch:'04 · ARCHANGE THE STORE'});

// 12. STOCKAGE iCLOUD SUR TON iPHONE
scene(25.75,29.4,(el,s)=>{
  s.t=N('div','c h',`AVEC TA CARTE <span class="gold">APPLE</span>…`,el,'top:300px;font-size:76px');
  s.ph=N('div','c',phone(520,900,`<div style="position:absolute;inset:0;background:#f2f2f7"></div>
    <div style="position:absolute;top:90px;left:40px;right:40px;color:#111;text-align:left;white-space:normal">
      <div style="font-weight:800;font-size:46px">Stockage iPhone</div>
      <div style="margin-top:30px;background:#fff;border-radius:22px;padding:26px">
        <div style="display:flex;justify-content:space-between;font-weight:700;font-size:30px"><span>iCloud</span><span class="gb">4,9 Go / 5 Go</span></div>
        <div style="height:26px;border-radius:13px;background:#e5e5ea;margin-top:16px;overflow:hidden"><div class="sb" style="height:100%;width:98%;background:#ff3b30;border-radius:13px"></div></div>
        <div class="al" style="margin-top:18px;font-weight:700;font-size:28px;color:#ff3b30">⚠️ Stockage saturé</div></div>
      <div class="up" style="margin-top:30px;background:#fff;border-radius:22px;padding:26px;display:flex;align-items:center;gap:22px">${ico('icloud',90,'#3693f3')}<div><div style="font-weight:800;font-size:36px">iCloud+</div><div style="font-size:28px;color:#666">200 Go</div></div><div class="ok" style="margin-left:auto;width:70px;height:70px;border-radius:50%;background:#34c759;color:#fff;font-size:44px;font-weight:900;display:flex;align-items:center;justify-content:center">✓</div></div>
    </div>`),el,'top:940px');
  s.tg=N('div','tag c',`PLUS DE STOCKAGE iCLOUD`,el,'top:1490px;background:#3693f3;color:#fff;font-size:40px');
  sfx(25.8,'whoosh',.6);sfx(26.9,'error',.6);sfx(27.8,'click',.8);sfx(28.21,'success',.9);sfx(28.25,'shine',.6);
},(t,s)=>{
  pop(s.t,t,25.8,{dy:-50,blur:12});T(s.ph,{y:(1-oQ(P(t,25.8,.45)))*700,ry:Math.sin(t*1.4)*7,o:1,s:1});
  const k=oC(P(t,28.21,.5));const sb=s.ph.querySelector('.sb');sb.style.width=lerp(98,24,k)+'%';sb.style.background=t>28.21?'#34c759':'#ff3b30';
  s.ph.querySelector('.gb').textContent=t>28.21?'48 Go / 200 Go':'4,9 Go / 5 Go';const al=s.ph.querySelector('.al');al.textContent=t>28.21?'✓ Espace libéré':'⚠️ Stockage saturé';al.style.color=t>28.21?'#34c759':'#ff3b30';
  const up=s.ph.querySelector('.up');up.style.opacity=t>27.8?1:0;up.style.transform=`scale(${t<27.8?.6:oB(P(t,27.8,.3))})`;s.ph.querySelector('.ok').style.transform=`scale(${t<28.21?0:oB(P(t,28.21,.3))})`;
  pop(s.tg,t,28.25,{dy:40});
},{tr:'up',col:'#3693f3',ch:'04 · ARCHANGE THE STORE'});

// 13. SNAPCHAT+, APPLE MUSIC, CAPCUT PRO
scene(29.4,32.8,(el,s)=>{
  s.t=N('div','c h',`TU PEUX MÊME<br>T'ABONNER À…`,el,'top:380px;font-size:84px;line-height:1.02');
  const tileI=(inner,lbl,col)=>`<div style="width:240px;height:240px;border-radius:58px;overflow:hidden;box-shadow:0 26px 60px rgba(0,0,0,.6),0 0 0 3px rgba(255,255,255,.12);display:flex;align-items:center;justify-content:center;position:relative">${inner}</div><div class="h" style="font-size:34px;margin-top:16px;color:${col}">${lbl}</div>`;
  const img=f=>`<img src="a/${f}" style="width:100%;height:100%;object-fit:cover">`;
  const D=[[tileI(img('snapplus.jpg'),'SNAPCHAT+','#fffc00'),30.56,330,780],[tileI(img('applemusic.png'),'APPLE MUSIC','#ff4e6b'),31.08,750,780],[tileI(img('capcut.jpg'),'CAPCUT PRO','#fff'),31.52,540,1150]];
  s.D=D.map((d,i)=>{const e=N('div','c',d[0],el,`top:${d[3]}px;left:${d[2]}px`);e._t=d[1];return e});
  s.more=N('div','tag c',`+ BIEN D'AUTRES`,el,'top:1480px;background:#f4c24d;color:#111');
  sfx(29.45,'whoosh',.5);D.forEach(d=>{sfx(d[1],'popup',.9);sfx(d[1]+.03,'click',.5)});sfx(32.0,'pop',.8);
},(t,s)=>{
  pop(s.t,t,29.45,{dy:-50,blur:12});s.D.forEach((e,i)=>{pop(e,t,e._t-.05,{from:0,dy:-120,r:(i%2?12:-12)});if(t>e._t+.4)T(e,{y:Math.sin(t*2.5+i*1.7)*9,o:1,r:Math.sin(t*1.5+i)*3})});pop(s.more,t,31.98,{from:2});
},{tr:'spin',col:'#a07cff',ch:'04 · ARCHANGE THE STORE'});
