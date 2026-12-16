const C1='01 · LA PHRASE INTERDITE',C2='02 · LE DÉFI',C3='03 · LE LENDEMAIN',C4='04 · LA CARTE APPLE',C5='05 · ARCHANGE THE STORE';
const GLASS=(w)=>`<svg viewBox="0 0 120 180" width="${w}"><path d="M20 10 H100 L90 165 Q60 175 30 165 Z" fill="rgba(255,255,255,.08)" stroke="#dfe7ee" stroke-width="5" stroke-linejoin="round"/><path d="M26 70 H94 L89 160 Q60 168 31 160 Z" fill="#f4b23a" opacity=".85"/><path d="M26 70 H94" stroke="#fff6dc" stroke-width="10" stroke-linecap="round"/></svg>`;
const PHREC=(w)=>`<div style="width:${w}px;height:${w*1.9}px;border-radius:${w*.14}px;background:#0d0d12;border:6px solid #2a2a33;position:relative;overflow:hidden;box-shadow:0 20px 50px rgba(0,0,0,.6)"><div style="position:absolute;inset:0;background:radial-gradient(circle at 50% 40%,#4a2f12,#0d0907 70%)"></div><div style="position:absolute;top:14px;left:12px;display:flex;align-items:center;gap:6px;font-family:JB;font-weight:700;font-size:${w*.1}px"><span class="rec" style="width:${w*.08}px;height:${w*.08}px;border-radius:50%;background:#ff3b30;display:inline-block"></span>REC</div><div class="em" style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);font-size:${w*.4}px">🎉</div></div>`;
const SCORE=(l,r)=>`<div class="card" style="display:flex;align-items:center;gap:40px;padding:30px 56px"><div style="text-align:center"><div class="m" style="font-size:28px;color:#5aa9ff">LUI</div><div class="h sl" style="font-family:JB;font-size:120px">${l}</div></div><div class="h" style="font-size:80px;color:#888">–</div><div style="text-align:center"><div class="m" style="font-size:28px;color:#ff5c8a">TOI</div><div class="h sr" style="font-family:JB;font-size:120px">${r}</div></div></div>`;

// 1. AU GABON, TU PEUX TOUT DIRE… SAUF UNE CHOSE
scene(0,5.4,(el,s)=>{s.bg=['s2',132];
  s.k=N('div','c m',`<span style="color:#2bd97c">●</span> AU GABON`,el,'top:380px;font-size:40px;color:#bbb');
  s.map=N('div','c',gabonSVG(260),el,'top:600px');
  s.t=N('div','c h',`TU PEUX <span class="green">TOUT</span> DIRE…`,el,'top:930px;font-size:96px');
  s.sf=N('div','c card',`<div style="display:flex;align-items:center;gap:22px;padding:22px 40px;border:3px solid #ff3b3b;border-radius:36px"><span class="em" style="font-size:80px">🚫</span><div class="h" style="font-size:62px">SAUF <span class="red">UNE SEULE</span> CHOSE</div></div>`,el,'top:1160px');
  sfx(.03,'boom',.9);sfx(.14,'pop',.6);sfx(1.14,'whoosh2',.5);sfx(1.4,'pop',.8);sfx(3.02,'impact',.9);shake(3.02,10);sfx(5.0,'error',.5);
},(t,s)=>{slide(s.k,t,0,{dy:-40});mapU(s.map,t,.05);pop(s.t,t,1.12,{from:2,blur:14});pop(s.sf,t,3.0,{from:1.8,blur:10});if(t>5.0)T(s.sf,{x:Math.sin(t*40)*(t<5.3?6:0),o:1,s:1})},{tr:'zoom',col:'#ff3b3b',ch:C1,wh:false});

// 2. MÊME MAL PARLER DE SA FAMILLE — IL VA PEUT-ÊTRE PAS SE FÂCHER
scene(5.4,8.7,(el,s)=>{
  s.t=N('div','c h',`MÊME <span class="gold">MAL PARLER</span><br>DE SA FAMILLE`,el,'top:500px;font-size:92px;line-height:1.02');
  s.m=N('div','c card',`<div style="width:820px;padding:30px 38px;text-align:left"><div style="display:flex;justify-content:space-between;align-items:baseline"><div class="m" style="font-size:28px;color:#bbb">NIVEAU DE COLÈRE</div><div class="h mv" style="font-size:70px;font-family:JB;color:#2bd97c">0 %</div></div><div class="bar" style="height:30px;margin-top:16px;border-radius:15px"><i class="fill" style="width:0;background:linear-gradient(90deg,#2bd97c,#f4c24d);border-radius:15px"></i></div></div>`,el,'top:880px');
  s.ok=N('div','c tag',`✓ IL VA PEUT-ÊTRE PAS SE FÂCHER`,el,'top:1080px;background:#2bd97c;color:#04150b;font-size:38px');
  sfx(5.45,'whoosh2',.5);sfx(6.14,'pop',.8);sfx(8.28,'success',.6);
},(t,s)=>{pop(s.t,t,5.5,{dy:-50,blur:12});pop(s.m,t,6.4,{dy:60});const k=.18*oC(P(t,6.6,.8))+.04*Math.sin(t*4)*(t>7.4?1:0);s.m.querySelector('.fill').style.width=(clamp(k)*100)+'%';s.m.querySelector('.mv').textContent=Math.round(clamp(k)*100)+' %';pop(s.ok,t,8.26,{dy:40})},{tr:'up',col:'#2bd97c',ch:C1});

// 3. UNE PHRASE QU'IL NE FAUT JAMAIS DIRE — PLUS MAL QU'UNE INSULTE
scene(8.7,14.55,(el,s)=>{
  s.w=N('div','c',`<svg viewBox="-60 -55 120 110" width="200"><path d="M0 -50 L55 45 L-55 45Z" fill="#f4c24d" stroke="#111" stroke-width="6" stroke-linejoin="round"/><text x="0" y="34" text-anchor="middle" font-size="64" font-weight="900" fill="#111" font-family="IT">!</text></svg>`,el,'top:420px');
  s.t=N('div','c h',`UNE PHRASE À <span class="red">NE JAMAIS</span><br>DIRE À UN GABONAIS`,el,'top:660px;font-size:80px;line-height:1.04');
  s.B=[['UNE INSULTE',40,'#f4c24d',13.64],['CETTE PHRASE',100,'#ff3b3b',14.14]].map((b,i)=>{const e=N('div','c card',`<div style="width:820px;padding:24px 36px;text-align:left"><div style="display:flex;justify-content:space-between;align-items:baseline"><div class="h" style="font-size:44px">${b[0]}</div><div class="h mv" style="font-size:54px;font-family:JB;color:${b[2]}">0 %</div></div><div class="m" style="font-size:22px;color:#999;margin-top:6px">NIVEAU DE DOULEUR</div><div class="bar" style="height:26px;margin-top:10px;border-radius:13px"><i class="fill" style="width:0;background:${b[2]};border-radius:13px"></i></div></div>`,el,`top:${990+i*220}px`);e._t=b[3];e._v=b[1];return e});
  sfx(8.8,'alarm',.5);sfx(9.68,'whoosh2',.5);sfx(10.92,'impact',.8);shake(10.92,8);sfx(13.64,'pop',.8);sfx(14.14,'boom',1);shake(14.14,14);flash(14.14,.3);
},(t,s)=>{pop(s.w,t,8.8,{from:0,r:-15});if(t>9.2)T(s.w,{r:Math.sin(t*6)*5,o:1,s:1});pop(s.t,t,9.66,{dy:40,blur:12});
  s.B.forEach(e=>{pop(e,t,e._t-.3,{dx:-300,from:.9});const k=oC(P(t,e._t,.45))*e._v/100;e.querySelector('.fill').style.width=(k*100)+'%';e.querySelector('.mv').textContent=Math.round(k*100)+' %'})},{tr:'zoom',col:'#f4c24d',ch:C1});

// 4. « MOI, JE BOIS PLUS QUE TOI. »
scene(14.55,16.75,(el,s)=>{s.bg=['s12',87];
  s.c=N('div','c m',`C'EST…`,el,'top:520px;font-size:50px;color:#aaa');
  s.W=['« MOI,','JE BOIS','PLUS QUE','TOI. »'].map((w,i)=>N('div','c h',w,el,`top:${720+i*170}px;font-size:${i==3?190:150}px;color:${i==3?'#ff3b3b':'#fff'}`));
  sfx(14.6,'riser',.6);sfx(15.36,'boom',1.1);shake(15.36,14);flash(15.36,.35);sfx(15.9,'impact',.7);sfx(16.08,'impact',.7);sfx(16.46,'boom',1.2);shake(16.46,20);flash(16.46,.45);sfx(16.5,'glitch',.7);
},(t,s)=>{pop(s.c,t,14.68,{dy:-30});s.W.forEach((e,i)=>{pop(e,t,[15.34,15.88,16.06,16.44][i],{from:2.4,blur:16});if(i==3&&t>16.5)T(e,{x:Math.sin(t*60)*5,o:1,s:1})})},{tr:'zoom',col:'#ff3b3b',ch:C1});

// 5. TOUT S'ARRÊTE — LA MUSIQUE CONTINUE MAIS LUI NE L'ENTEND PLUS
scene(16.75,21.3,(el,s)=>{
  s.pz=N('div','c',`<div style="width:220px;height:220px;border-radius:50%;border:8px solid #fff;display:flex;align-items:center;justify-content:center;gap:26px"><i style="display:block;width:30px;height:100px;background:#fff;border-radius:6px"></i><i style="display:block;width:30px;height:100px;background:#fff;border-radius:6px"></i></div>`,el,'top:560px');
  s.t=N('div','c h',`TOUT S'ARRÊTE.`,el,'top:820px;font-size:110px');
  s.eq=N('div','c',`<div style="display:flex;gap:14px;align-items:flex-end;height:160px">${[...Array(14)].map(()=>`<i class="eb" style="display:block;width:40px;border-radius:12px;background:linear-gradient(0deg,#a07cff,#ff5c8a);height:20px"></i>`).join('')}</div>`,el,'top:1080px');
  s.mc=N('div','c tag',`🎶 LA MUSIQUE CONTINUE…`,el,'top:1230px;background:#a07cff;color:#fff;font-size:40px');
  s.mt=N('div','c card',`<div style="display:flex;align-items:center;gap:22px;padding:22px 40px"><span class="em" style="font-size:76px">🔇</span><div class="h" style="font-size:56px">MAIS LUI <span class="red">N'ENTEND PLUS</span></div></div>`,el,'top:1380px');
  sfx(17.7,'down',.9);sfx(17.9,'impact',.9);flash(17.9,.2);sfx(18.8,'whs2',.6);sfx(20.64,'error',.7);
},(t,s)=>{pop(s.pz,t,17.68,{from:2});pop(s.t,t,17.88,{from:1.6,blur:12});T(s.eq,{o:t>18.6?(t>20.64?.3:1):0,s:1});s.eq.querySelectorAll('.eb').forEach((b,i)=>b.style.height=(t<18.7?20:30+Math.abs(Math.sin(t*(6+i*.6)+i*1.3))*120)+'px');
  pop(s.mc,t,18.78,{dy:40});pop(s.mt,t,20.6,{from:1.8,blur:10})},{tr:'down',col:'#a07cff',ch:C2});

// 6. IL POSE SON VERRE, TE REGARDE DANS LES YEUX — « RAMÈNE UN CASIER »
scene(21.3,26.45,(el,s)=>{
  s.gl=N('div','c',GLASS(170),el,'top:620px');
  s.tb=N('div','c',`<div style="width:700px;height:24px;border-radius:12px;background:linear-gradient(90deg,#3a2410,#6b4420,#3a2410)"></div>`,el,'top:730px');
  s.t=N('div','c h',`IL POSE SON <span class="gold">VERRE</span>`,el,'top:380px;font-size:90px');
  s.ey=N('div','c',`<div class="card" style="display:flex;align-items:center;gap:22px;padding:22px 40px"><span class="em" style="font-size:80px">👁️👁️</span><div class="h" style="font-size:52px">DROIT DANS LES YEUX</div></div>`,el,'top:930px');
  s.sv=N('div','c',bubble('Serveur ! Ramène un casier ! 📢','l','#d6243a'),el,'top:1120px');
  s.cr=N('div','c',CRATE(420),el,'top:1360px');
  sfx(21.38,'whoosh2',.5);sfx(22.08,'thud',1.1);shake(22.08,8);sfx(23.0,'whs3',.7);sfx(23.9,'impact',.8);sfx(24.54,'notif',.7);sfx(25.62,'pop',.8);sfx(25.86,'boom',1.1);shake(25.86,14);flash(25.86,.25);
},(t,s)=>{pop(s.t,t,21.4,{dy:-50,blur:12});T(s.gl,{y:lerp(-200,0,oQ(P(t,21.64,.44))),o:t>21.6?1:0,s:1});T(s.tb,{o:t>21.5?1:0});
  pop(s.ey,t,22.98,{from:1.6,blur:10});pop(s.sv,t,24.5,{from:0});pop(s.cr,t,25.84,{dy:-500,from:1})},{tr:'left',col:'#f4c24d',ch:C2});

// 7. CE N'EST PLUS UNE SOIRÉE — C'EST UN MATCH — UNE QUESTION D'HONNEUR
scene(26.45,29.65,(el,s)=>{s.bg=['s5',78];
  s.so=N('div','c h',`UNE SOIRÉE`,el,'top:420px;font-size:90px;color:#888');
  s.x=N('div','c',`<div style="width:620px;height:12px;border-radius:6px;background:#ff3b3b"></div>`,el,'top:420px');
  s.t=N('div','c h gold glow',`C'EST UN MATCH ⚔️`,el,'top:620px;font-size:110px');
  s.sc=N('div','c',SCORE(0,0),el,'top:930px');
  s.ho=N('div','c tag',`🏆 UNE QUESTION D'HONNEUR`,el,'top:1180px;background:#f4c24d;color:#111;font-size:46px');
  sfx(26.5,'whoosh',.5);sfx(27.15,'slash',.8);sfx(28.15,'boom',1);shake(28.15,12);flash(28.15,.3);sfx(28.4,'scan',.4);sfx(29.15,'stamp',1);shake(29.15,8);
},(t,s)=>{pop(s.so,t,26.55,{from:1.4});s.x.firstChild.style.width=620*oC(P(t,27.15,.25))+'px';T(s.x,{o:t>27.1?1:0,r:-4});pop(s.t,t,28.12,{from:2.4,blur:16});pop(s.sc,t,28.35,{dy:80});stampIn(s.ho,t,29.13,-4)},{tr:'zoom',col:'#f4c24d',ch:C2});

// 8. LES AMIS SORTENT DÉJÀ LEURS TÉLÉPHONES POUR FILMER
scene(29.65,32.45,(el,s)=>{
  s.t=N('div','c h',`LES AMIS SORTENT<br>LEURS <span class="blue">TÉLÉPHONES</span>`,el,'top:460px;font-size:90px;line-height:1.02');
  s.P=[0,1,2].map(i=>N('div','c',PHREC(220),el,`top:1000px;left:${240+i*300}px`));
  s.f=N('div','c tag',`📹 POUR FILMER`,el,'top:1330px;background:#5aa9ff;color:#06121f;font-size:46px');
  sfx(29.7,'whoosh2',.5);[30.71,31.13,31.51].forEach(x=>{sfx(x,'popup',.8);sfx(x+.15,'shutter',.5)});sfx(32.11,'pop',.8);
},(t,s)=>{pop(s.t,t,29.72,{dy:-50,blur:12});s.P.forEach((e,i)=>{const t0=[30.71,31.13,31.51][i];T(e,{y:lerp(800,0,oQ(P(t,t0,.4))),r:[-10,0,10][i],o:t>t0?1:0,s:1});e.querySelector('.rec').style.opacity=Math.floor(t*3)%2?1:.3});pop(s.f,t,32.08,{from:2})},{tr:'up',col:'#5aa9ff',ch:C2});

// 9. LE LENDEMAIN — PERSONNE NE SE SOUVIENT DE QUI A GAGNÉ
scene(32.45,36.3,(el,s)=>{
  s.r=N('div','c m',`RÉSULTAT :`,el,'top:380px;font-size:44px;color:#f4c24d');
  s.su=N('div','c em','☀️',el,'top:560px;font-size:180px');
  s.t=N('div','c h',`LE LENDEMAIN…`,el,'top:760px;font-size:100px');
  s.sc=N('div','c',SCORE('?','?'),el,'top:1030px');
  s.q=N('div','c h red',`QUI A GAGNÉ ❓`,el,'top:1290px;font-size:80px');
  sfx(32.57,'pop',.8);sfx(33.37,'whs3',.8);sfx(33.49,'shine',.7);sfx(34.41,'whoosh2',.5);sfx(35.99,'impact',.8);
},(t,s)=>{slide(s.r,t,32.55,{dy:-30});pop(s.su,t,33.35,{from:0,dy:120});if(t>33.8)T(s.su,{r:t*20,o:1,s:1});pop(s.t,t,33.47,{dy:40,blur:12});pop(s.sc,t,34.4,{from:.6});s.sc.querySelectorAll('.sl,.sr').forEach(e=>e.style.opacity=.4+.6*Math.abs(Math.sin(t*3)));pop(s.q,t,35.97,{from:2})},{tr:'zoom',col:'#f4c24d',ch:C3});

// 10. TOUT EST DANS LES TÉLÉPHONES — VIDÉOS, PHOTOS, STORIES — QUI NOUS VIDE LA MÉMOIRE
scene(36.3,42.4,(el,s)=>{
  s.t=N('div','c h',`MAIS TOUT EST DANS<br>LES <span class="blue">TÉLÉPHONES</span>`,el,'top:380px;font-size:82px;line-height:1.02');
  const G=[['🎬','VIDÉOS','#ff5c8a',38.59],['📸','PHOTOS','#f4c24d',39.35],['⭕','STORIES','#a07cff',40.07]];
  s.G=G.map((g,i)=>{const e=N('div','c card',`<div style="width:280px;height:250px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px"><span class="em" style="font-size:100px">${g[0]}</span><span class="h" style="font-size:44px;color:${g[2]}">${g[1]}</span><span class="m cnt" style="font-size:26px;color:#aaa">0</span></div>`,el,`top:760px;left:${230+i*310}px`);e._t=g[3];return e});
  s.m=N('div','c card',`<div style="width:880px;padding:28px 36px;text-align:left"><div style="display:flex;justify-content:space-between;align-items:baseline"><div class="m" style="font-size:28px;color:#bbb">MÉMOIRE iPHONE</div><div class="h mv" style="font-size:66px;font-family:JB;color:#ff3b3b">62 %</div></div><div class="bar" style="height:32px;margin-top:14px;border-radius:16px"><i class="fill" style="width:62%;background:linear-gradient(90deg,#f4c24d,#ff3b3b);border-radius:16px"></i></div></div>`,el,'top:1080px');
  s.w=N('div','c tag',`⚠️ STOCKAGE SATURÉ`,el,'top:1270px;background:#ff3b3b;color:#fff;font-size:46px');
  sfx(36.35,'whoosh2',.5);sfx(37.55,'impact',.7);G.forEach(g=>sfx(g[3],'popup',.9));sfx(41.0,'riser',.5);sfx(41.85,'error',1);sfx(41.85,'boom',.8);shake(41.85,12);
},(t,s)=>{pop(s.t,t,36.4,{dy:-50,blur:12});s.G.forEach((e,i)=>{pop(e,t,e._t-.05,{from:0,r:i%2?8:-8});e.querySelector('.cnt').textContent=t<e._t?'0':Math.round([248,1312,57][i]*oC(P(t,e._t,1.2)))+(i==2?' stories':i==1?' photos':' vidéos')});
  pop(s.m,t,40.5,{dy:60});const k=lerp(.62,1,oC(P(t,40.9,.95)));s.m.querySelector('.fill').style.width=(k*100)+'%';s.m.querySelector('.mv').textContent=Math.round(k*100)+' %';stampIn(s.w,t,41.83,-4)},{tr:'left',col:'#ff3b3b',ch:C3});

// 11. EN PARLANT DE STOCKAGE — CARTE APPLE — PLUS DE STOCKAGE iCLOUD
scene(42.4,47.8,(el,s)=>{s.bg=['s12',87];
  s.t=N('div','c h',`EN PARLANT DE <span class="blue">STOCKAGE</span>…`,el,'top:340px;font-size:72px');
  s.rays=N('div','c',RAYS,el,'top:700px');
  s.card=N('div','c',appleCard(300),el,'top:700px');
  s.lb=N('div','c h gold',`CARTE APPLE`,el,'top:960px;font-size:96px');
  s.st=N('div','c card',`<div style="width:860px;padding:28px 36px;text-align:left"><div style="display:flex;align-items:center;gap:18px">${ico('icloud',70,'#3693f3')}<div class="h" style="font-size:44px">STOCKAGE iCLOUD</div><div class="h sv" style="margin-left:auto;font-size:44px;font-family:JB;color:#ff3b3b">100 %</div></div><div class="bar" style="height:30px;margin-top:16px;border-radius:15px"><i class="fill" style="width:100%;background:#ff3b3b;border-radius:15px"></i></div></div>`,el,'top:1170px');
  s.ok=N('div','c tag',`+ DE STOCKAGE SUR TON iPHONE ✓`,el,'top:1360px;background:#2bd97c;color:#04150b;font-size:42px');
  sfx(42.45,'whoosh2',.5);sfx(43.4,'riser',.7);sfx(44.35,'boom',1.1);sfx(44.39,'shine',.8);flash(44.35,.45);shake(44.35,14);sfx(46.17,'click',.8);sfx(46.57,'success',.9);sfx(47.37,'pop',.8);
},(t,s)=>{pop(s.t,t,42.5,{dy:-50,blur:12});T(s.rays,{r:t*25,s:t<44.35?0:oB(P(t,44.35,.4)),o:t>44.35?1:0});pop(s.card,t,44.3,{from:.2,r:-25,blur:16});if(t>44.7){T(s.card,{ry:Math.sin(t*1.8)*16,rx:6,o:1,s:1});s.card.firstChild.style.setProperty('--sh',(lerp(-120,140,P(t,44.7,.8)))+'%')}
  pop(s.lb,t,44.7,{from:1.8,blur:10});pop(s.st,t,45.8,{dy:60});const k=oC(P(t,46.57,.6));s.st.querySelector('.fill').style.width=lerp(100,25,k)+'%';s.st.querySelector('.fill').style.background=t>46.57?'#2bd97c':'#ff3b3b';const sv=s.st.querySelector('.sv');sv.textContent=Math.round(lerp(100,25,k))+' %';sv.style.color=t>46.57?'#2bd97c':'#ff3b3b';
  pop(s.ok,t,47.35,{from:2})},{tr:'zoom',col:'#f4c24d',ch:C4});

// 12. CONSERVER TOUS TES SOUVENIRS TRANQUILLEMENT
scene(47.8,50.6,(el,s)=>{
  s.t=N('div','c h',`CONSERVE <span class="gold">TOUS</span><br>TES SOUVENIRS`,el,'top:480px;font-size:100px;line-height:1.0');
  s.al=N('div','c card',`<div style="padding:30px;display:grid;grid-template-columns:repeat(4,150px);gap:14px">${[...Array(8)].map((_,i)=>`<div class="ph2" style="height:150px;border-radius:18px;background:hsl(${20+i*35},55%,${30+i%3*8}%);display:flex;align-items:center;justify-content:center;font-size:60px" ><span class="em">${['🎉','🎶','🏆','📸','🎬','✨','🎂','🌙'][i]}</span></div>`).join('')}</div>`,el,'top:960px');
  s.ok=N('div','c tag',`☁️ SAUVEGARDÉ DANS iCLOUD ✓`,el,'top:1240px;background:#3693f3;color:#fff;font-size:42px');
  sfx(47.85,'whoosh',.5);for(let i=0;i<8;i++)sfx(48.8+i*.11,'pop',.4);sfx(50.11,'success',.8);
},(t,s)=>{pop(s.t,t,47.9,{dy:-40,blur:12});pop(s.al,t,48.6,{dy:80});s.al.querySelectorAll('.ph2').forEach((e,i)=>{const t0=48.8+i*.11;e.style.transform=`scale(${t<t0?0:oB(P(t,t0,.3))})`});pop(s.ok,t,50.08,{from:2})},{tr:'up',col:'#3693f3',ch:C4});

// 13. APPLE MUSIC, SNAPCHAT+, CAPCUT PRO, ET BIEN D'AUTRES
scene(50.6,55.6,(el,s)=>{
  s.t=N('div','c h',`TU PEUX AUSSI<br>T'ABONNER À…`,el,'top:380px;font-size:84px;line-height:1.02');
  const D=[[tileI(IMG('applemusic.png'),'APPLE MUSIC','#fa2d48'),51.96,240],[tileI(IMG('snapplus.jpg'),'SNAPCHAT+','#fffc00'),52.96,540],[tileI(IMG('capcut.jpg'),'CAPCUT PRO','#fff'),53.96,840]];
  s.D=D.map((d,i)=>{const e=N('div','c',d[0],el,`top:850px;left:${d[2]}px`);e._t=d[1];return e});
  s.more=N('div','tag c',`+ BIEN D'AUTRES`,el,'top:1180px;background:#f4c24d;color:#111;font-size:48px');
  sfx(50.65,'whoosh',.5);D.forEach(d=>{sfx(d[1],'popup',.9);sfx(d[1]+.03,'click',.5)});sfx(55.06,'pop',.9);
},(t,s)=>{pop(s.t,t,50.68,{dy:-50,blur:12});s.D.forEach((e,i)=>{pop(e,t,e._t-.05,{from:0,dy:-120,r:(i%2?12:-12)});if(t>e._t+.4)T(e,{y:Math.sin(t*2.5+i*1.7)*9,o:1,r:Math.sin(t*1.5+i)*3})});pop(s.more,t,55.04,{from:2})},{tr:'spin',col:'#a07cff',ch:C4});

// 14. DISPONIBLE CHEZ ARCHANGE THE STORE
scene(55.6,59.5,(el,s)=>{s.bg=['s17',193];
  s.t=N('div','c m',`DISPONIBLE CHEZ`,el,'top:330px;font-size:44px;color:#2bd97c');
  s.map=N('div','c',gabonSVG(300,'#2bd97c'),el,'top:600px');
  s.logo=N('div','c',LOGO(780),el,'top:1040px');
  s.ln=N('div','c',`<div style="width:760px;height:3px;background:linear-gradient(90deg,transparent,#f4c24d,transparent)"></div>`,el,'top:1240px');
  s.ref=N('div','c m',`LE STORE EN LIGNE DE RÉFÉRENCE AU GABON`,el,'top:1290px;font-size:32px;color:#f4c24d');
  sfx(55.88,'pop',.6);sfx(56.0,'riser',.4);sfx(56.7,'boom',1);sfx(56.76,'shine',.8);flash(56.7,.45);shake(56.7,10);sfx(57.96,'whoosh2',.4);sfx(59.14,'click',.5);
},(t,s)=>{slide(s.t,t,55.85,{dy:-40});mapU(s.map,t,55.8);const lk=P(t,56.7,.5);T(s.logo,{s:t<56.7?0:lerp(1.6,1,oQ(lk)),o:clamp(lk*3),b:(1-oQ(lk))*24});
  s.ln.firstChild.style.width=760*oC(P(t,57.8,.5))+'px';T(s.ln,{o:1});slide(s.ref,t,57.94,{dy:30})},{tr:'zoom',col:'#f4c24d',ch:C5});

// 15. TU PAYES PAR AIRTEL MONEY — LE TOUR EST JOUÉ
scene(59.5,62.3,(el,s)=>{
  s.ph=N('div','c',phone(560,980,`<div style="position:absolute;inset:0;background:linear-gradient(180deg,#e40000,#8a0000)"></div>
   <div style="position:absolute;top:100px;left:0;right:0;text-align:center">${ico('airtel',120)}<div class="h" style="font-size:56px;margin-top:10px">AIRTEL MONEY</div></div>
   <div style="position:absolute;left:36px;right:36px;top:420px;background:rgba(0,0,0,.25);border-radius:26px;padding:26px;text-align:left"><div class="m" style="font-size:22px;opacity:.8;letter-spacing:.05em">BÉNÉFICIAIRE</div><div style="font-weight:800;font-size:38px">Archange The Store</div><div class="m" style="font-size:22px;opacity:.8;margin-top:14px;letter-spacing:.05em">PAIEMENT</div><div style="font-weight:800;font-size:38px">Carte Apple</div></div>
   <div class="st" style="position:absolute;left:36px;right:36px;bottom:90px;height:110px;border-radius:26px;background:#fff;color:#c00000;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:40px">PAYER</div>
   <div class="ok" style="position:absolute;inset:0;background:#0f9d58;display:flex;flex-direction:column;align-items:center;justify-content:center;opacity:0"><div style="width:200px;height:200px;border-radius:50%;background:#fff;color:#0f9d58;font-size:130px;font-weight:900;display:flex;align-items:center;justify-content:center">✓</div><div class="h" style="font-size:60px;margin-top:30px">PAIEMENT<br>RÉUSSI</div></div>`),el,'top:860px');
  s.tq=N('div','c h',`TRANQUILLEMENT`,el,'top:240px;font-size:80px');
  s.j=N('div','tag c',`ET LE TOUR EST JOUÉ ✨`,el,'top:1420px;background:#f4c24d;color:#111;font-size:40px');
  sfx(60.68,'pop',.8);sfx(61.12,'click',.8);sfx(61.5,'success',1);sfx(61.52,'coin',.6);flash(61.5,.3);
},(t,s)=>{T(s.ph,{y:(1-oQ(P(t,59.5,.45)))*500,ry:Math.sin(t*1.5)*8,o:1,s:1});slide(s.tq,t,60.08,{dx:-300});
  const st=s.ph.querySelector('.st');st.style.transform=`scale(${t>61.12&&t<61.3?.93:1})`;st.textContent=t>61.3?'…':'PAYER';
  const ok=s.ph.querySelector('.ok');ok.style.opacity=clamp((t-61.5)/.15);ok.firstChild.style.transform=`scale(${t<61.5?0:oB(P(t,61.5,.35))})`;pop(s.j,t,62.0,{from:2})},{tr:'up',col:'#e40000',ch:C5});

// 16. AUSSI : CARTES PLAYSTATION, XBOX, ROBLOX…
scene(62.3,67.9,(el,s)=>{
  s.t=N('div','c h',`CHEZ ARCHANGE<br>THE STORE, <span class="gold">AUSSI…</span>`,el,'top:420px;font-size:84px;line-height:1.02');
  const C=[[PSC(250),65.2,270],[XBC(240),66.02,540],[RBC(240),66.52,810]];
  s.C=C.map((c,i)=>{const e=N('div','c',c[0],el,`top:930px;left:${c[2]}px`);e._t=c[1];return e});
  s.more=N('div','tag c',`+ BIEN D'AUTRES 🎮`,el,'top:1270px;background:#f4c24d;color:#111;font-size:46px');
  sfx(62.4,'whoosh2',.5);sfx(64.24,'whs2',.6);C.forEach(c=>{sfx(c[1],'popup',1);sfx(c[1]+.03,'shine',.4)});sfx(67.34,'pop',.9);
},(t,s)=>{pop(s.t,t,62.42,{dy:-50,blur:12});s.C.forEach((e,i)=>{pop(e,t,e._t-.05,{from:.2,dy:300,r:[-16,0,16][i]});if(t>e._t+.4)T(e,{r:[-8,0,8][i]+Math.sin(t*1.8+i)*3,y:Math.sin(t*2+i)*8,o:1,s:1})});pop(s.more,t,67.32,{from:2})},{tr:'left',col:'#0070d1',ch:C5});

// 17. CONTACTS
scene(67.9,73.35,(el,s)=>{s.bg=['s19',141];
  s.e=N('div','c h',`ENVOIE-NOUS<br>UN <span class="green">MESSAGE</span>`,el,'top:360px;font-size:100px;line-height:1');
  s.wa=N('div','c card',`<div style="display:flex;align-items:center;gap:30px;padding:36px 46px;width:940px"><div style="width:150px;height:150px;border-radius:40px;background:#25D366;display:flex;align-items:center;justify-content:center">${ico('whatsapp',100)}</div><div style="text-align:left"><div class="m" style="font-size:28px;color:#25D366">WHATSAPP</div><div class="h num" style="font-size:72px;font-family:JB;letter-spacing:-.03em"></div></div></div>`,el,'top:760px');
  s.ig=N('div','c card',`<div style="display:flex;align-items:center;gap:30px;padding:36px 46px;width:940px"><div style="width:150px;height:150px;border-radius:40px;background:radial-gradient(circle at 30% 107%,#fdf497 0%,#fd5949 45%,#d6249f 60%,#285AEB 90%);display:flex;align-items:center;justify-content:center">${ico('instagram',96)}</div><div style="text-align:left"><div class="m" style="font-size:28px;color:#ff5c8a">INSTAGRAM</div><div class="h" style="font-size:60px;text-transform:none">@archangethestore_</div></div></div>`,el,'top:1060px');
  s.sc=N('div','tag c',`📲 LE NUMÉRO EST À L'ÉCRAN`,el,'top:1290px;background:rgba(37,211,102,.18);color:#7dffb0');
  s.pc=N('div','tag c',`🎁 POUR TE PROCURER TA CARTE`,el,'top:1420px;background:#f4c24d;color:#111;font-size:38px');
  sfx(69.06,'notif',.9);for(let i=0;i<14;i++)sfx(69.16+i*.06,'key',.3);sfx(69.88,'pop2',.5);sfx(71.96,'pop',.9);sfx(72.5,'popup',.8);
},(t,s)=>{pop(s.e,t,67.95,{dy:-60,blur:12});pop(s.wa,t,68.98,{dx:-700,from:.9,blur:10});
  const num='+33 7 51 23 78 53';s.wa.querySelector('.num').textContent=num.slice(0,Math.floor(clamp((t-69.12)/.85)*num.length))||' ';
  pop(s.ig,t,71.9,{dx:700,from:.9,blur:10});pop(s.sc,t,69.88,{dy:30});pop(s.pc,t,72.48,{dy:30})},{tr:'zoom',col:'#25D366',ch:'06 · CONTACT'});

// 18. TAGUE CELUI QUI DIT QU'IL BOIT PLUS QUE TOUT LE MONDE — FIN
scene(73.35,79.3,(el,s)=>{
  s.t=N('div','c h',`ET MAINTENANT…`,el,'top:380px;font-size:76px;color:#ccc');
  s.q=N('div','c h',`TAGUE EN <span class="gold">COMMENTAIRE</span>`,el,'top:540px;font-size:84px');
  s.tr2=N('div','c card',`<div style="width:900px;padding:34px 40px;white-space:normal"><div class="em" style="font-size:110px">🏆</div><div class="h" style="font-size:58px;margin-top:10px;line-height:1.05">CELUI QUI DIT TOUJOURS QU'IL BOIT <span class="red">PLUS QUE TOUT LE MONDE</span></div></div>`,el,'top:880px');
  s.cm=N('div','c card',`<div style="width:900px;padding:24px 34px;text-align:left"><div style="display:flex;align-items:center;gap:20px"><div style="width:80px;height:80px;border-radius:50%;background:#2a2a33;display:flex;align-items:center;justify-content:center;font-size:44px">👤</div>
    <div style="flex:1;background:rgba(255,255,255,.08);border-radius:40px;padding:18px 28px;font-weight:800;font-size:42px"><span class="ty" style="color:#5aa9ff"></span><span class="cu" style="color:#5aa9ff">|</span></div></div></div>`,el,'top:1260px');
  s.end=N('div','c',`${LOGO(600)}<div class="m" style="font-size:30px;margin-top:30px;color:#25D366">WHATSAPP · +33 7 51 23 78 53</div><div class="m" style="font-size:30px;margin-top:10px;color:#ff5c8a;text-transform:none">IG · @archangethestore_</div>`,el,'top:860px');
  sfx(73.4,'impact',.7);sfx(74.16,'whoosh2',.6);sfx(75.06,'pop',.9);sfx(76.62,'stamp',.9);shake(76.62,8);for(let i=0;i<10;i++)sfx(76.0+i*.08,'key',.35);sfx(76.9,'notif',.8);sfx(77.85,'boom',.9);sfx(77.89,'shine',.6);flash(77.85,.4);
},(t,s)=>{
  const ph=t<77.8?0:1;[s.t,s.q,s.tr2,s.cm].forEach(e=>e.style.display=ph==0?'':'none');s.end.style.display=ph==1?'':'none';
  pop(s.t,t,73.42,{dy:-40,blur:12});pop(s.q,t,74.14,{dy:40,blur:12});pop(s.tr2,t,75.04,{from:.5,dy:80});if(t>76.62)T(s.tr2,{s:1+.03*Math.sin(P(t,76.62,.3)*Math.PI),o:1});
  pop(s.cm,t,75.9,{dy:100,from:.9});const tx='@le_champion_du_casier 😂';s.cm.querySelector('.ty').textContent=tx.slice(0,Math.floor(clamp((t-76.0)/.8)*tx.length));s.cm.querySelector('.cu').style.opacity=Math.floor(t*3)%2;
  pop(s.end,t,77.85,{from:.5,blur:18});
},{tr:'zoom',col:'#f4c24d',ch:'07 · À TOI'});
