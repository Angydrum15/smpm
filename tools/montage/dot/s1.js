const C1='01 · LA LISTE',C2='02 · LA LOI',C3='03 · LE DÉBAT',C4='04 · LE JOUR J',C5='05 · LA CARTE APPLE',C6='06 · ARCHANGE THE STORE',C7='07 · CONTACT',C8='08 · À TOI';
const PAPER=(w,inner)=>`<div style="width:${w}px;background:#f3ecdc;border-radius:10px;box-shadow:0 40px 100px rgba(0,0,0,.7);color:#2a2016;padding:40px 48px;text-align:left;white-space:normal;background-image:repeating-linear-gradient(180deg,transparent 0 63px,rgba(90,70,40,.12) 63px 65px)">${inner}</div>`;
const REC=`<div style="position:absolute;inset:40px 30px 30px;border:3px solid rgba(255,255,255,.7);border-radius:30px"></div><div class="m" style="position:absolute;left:70px;top:300px;font-size:34px;display:flex;align-items:center;gap:14px"><span class="rd" style="width:24px;height:24px;border-radius:50%;background:#ff3b30;display:inline-block"></span>REC</div>`;

// 1. AU GABON, UNE LISTE QUI FAIT PLUS PEUR QU'UNE CONVOCATION AU TRIBUNAL
scene(0,4.16,(el,s)=>{s.ft=['gifts',155,.9];
  s.k=N('div','c m',`<span style="color:#2bd97c">●</span> AU GABON`,el,'top:380px;font-size:44px;color:#ddd');
  s.t=N('div','c h',`UNE <span class="rose">LISTE</span><br>QUI FAIT PLUS <span class="red">PEUR</span>`,el,'top:580px;font-size:104px;line-height:1');
  s.tb=N('div','c card',`<div style="display:flex;align-items:center;gap:22px;padding:22px 40px;background:rgba(5,5,6,.6);border-radius:36px"><span class="em" style="font-size:80px">⚖️</span><div style="text-align:left"><div class="m" style="font-size:26px;color:#aaa">QU'UNE</div><div class="h" style="font-size:54px">CONVOCATION AU <span class="red">TRIBUNAL</span></div></div></div>`,el,'top:1060px');
  sfx(.03,'boom',.9);sfx(1.24,'pop',.8);sfx(2.32,'impact',.8);shake(2.32,8);sfx(2.78,'whoosh2',.5);sfx(3.4,'stamp',1);
},(t,s)=>{slide(s.k,t,.05,{dy:-40});pop(s.t,t,1.2,{from:1.8,blur:14});pop(s.tb,t,2.75,{dy:80,blur:10})},{tr:'zoom',col:'#ff5c8a',ch:C1,wh:false});

// 2. LA LISTE DE LA DOT
scene(4.16,5.7,(el,s)=>{s.bg=['s2',132];
  s.rays=N('div','c',RAYS,el,'top:800px');
  s.t=N('div','c m',`LA LISTE DE`,el,'top:620px;font-size:50px;color:#ddd');
  s.d=N('div','c h gold glow',`LA DOT`,el,'top:800px;font-size:220px');
  sfx(5.02,'boom',1.1);flash(5.02,.4);shake(5.02,14);
},(t,s)=>{T(s.rays,{r:t*30,s:t<5.02?0:oB(P(t,5.02,.4)),o:1});pop(s.t,t,4.3,{dy:-40});stampIn(s.d,t,5.0,-4)},{tr:'zoom',col:'#f4c24d',ch:C1});

// 3. LA LISTE : COSTUME, PAGNES, CONGÉLATEUR, GROUPE ÉLECTROGÈNE, FORAGE
scene(5.7,12.9,(el,s)=>{s.bg=['s9',196];
  const L=[['👔','UN COSTUME','pour le papa',6.06],['🧵','DES PAGNES','pour la maman',7.68],['🧊','UN CONGÉLATEUR',"pour l'oncle du village",9.0],['⚡','UN GROUPE ÉLECTROGÈNE','',11.1],['💧','UN FORAGE','',12.44]];
  s.L=L;
  s.p=N('div','c',PAPER(860,`<div class="h" style="font-size:52px;color:#7a1f1f;text-align:center;margin-bottom:18px">LISTE DE LA DOT</div>`+L.map((r,i)=>`<div class="li" style="display:flex;align-items:center;gap:20px;height:120px;opacity:0"><span class="em" style="font-size:64px">${r[0]}</span><div><div style="font-weight:900;font-size:46px">${r[1]}</div><div style="font-weight:600;font-size:30px;color:#6b5a44">${r[2]}</div></div><div class="ck" style="margin-left:auto;width:64px;height:64px;border-radius:12px;border:4px solid #2a2016;display:flex;align-items:center;justify-content:center;font-size:48px;font-weight:900;color:#0f9d58"></div></div>`).join('')),el,'top:800px');
  L.forEach(r=>{sfx(r[3],'pop2',.8);sfx(r[3]+.3,'tick',.6)});sfx(5.75,'swish',.6);
},(t,s)=>{pop(s.p,t,5.72,{dy:300,from:.9,r:-4,blur:10});if(t>6.1)T(s.p,{r:-1.5,y:-Math.max(0,t-10)*40,o:1});
  const li=s.p.querySelectorAll('.li');s.L.forEach((r,i)=>{const k=P(t,r[3]-.05,.3);li[i].style.opacity=clamp(k*2);li[i].style.transform=`translateX(${(1-oC(k))*-120}px)`;li[i].querySelector('.ck').textContent=t>r[3]+.3?'✓':''})},{tr:'up',col:'#f4c24d',ch:C1});

// 4. ET UNE ENVELOPPE QUI FAIT TRANSPIRER MÊME LE PLUS COURAGEUX DES PRÉTENDANTS
scene(12.9,17.2,(el,s)=>{s.ft=['money',107];
  s.e=N('div','c',`<div style="display:flex;align-items:center;gap:24px"><span class="em" style="font-size:110px">✉️</span><div class="h" style="font-size:90px">ET UNE <span class="gold">ENVELOPPE</span>…</div></div>`,el,'top:420px');
  s.tr0=N('div','c h',`QUI FAIT <span class="red">TRANSPIRER</span>`,el,'top:1020px;font-size:80px');
  s.dr=N('div','c em',`💧`,el,'top:880px;left:860px;font-size:90px');
  s.pr=N('div','c tag',`MÊME LE PLUS COURAGEUX DES PRÉTENDANTS`,el,'top:1150px;background:#fff;color:#111;font-size:34px');
  sfx(13.88,'pop',.9);sfx(14.8,'impact',.8);sfx(15.1,'blip',.6);sfx(16.16,'pop2',.8);
},(t,s)=>{pop(s.e,t,13.8,{from:1.6,blur:12});pop(s.tr0,t,14.75,{dy:50,blur:10});T(s.dr,{y:t<15?0:((t-15)*160)%220,o:t<15?0:1-((t-15)*160%220)/220});pop(s.pr,t,16.1,{dy:30})},{tr:'zoom',col:'#ff3b3b',ch:C1});

// 5. ET POURTANT… LA DOT A ÉTÉ INTERDITE AU GABON DEPUIS 1963
scene(17.2,23.48,(el,s)=>{s.bg=['s16',139];
  s.t=N('div','c h',`ET POURTANT…`,el,'top:380px;font-size:96px');
  s.ig=N('div','c m',`CE QUE BEAUCOUP IGNORENT`,el,'top:500px;font-size:38px;color:#f4c24d');
  s.doc=N('div','c',`<div style="position:relative">${PAPER(760,`<div class="m" style="font-size:24px;color:#6b5a44">RÉPUBLIQUE GABONAISE</div><div class="h" style="font-size:56px;margin-top:14px">LA DOT</div><div style="height:14px;background:rgba(42,32,22,.18);border-radius:7px;margin-top:22px;width:90%"></div><div style="height:14px;background:rgba(42,32,22,.18);border-radius:7px;margin-top:16px;width:70%"></div><div style="height:14px;background:rgba(42,32,22,.18);border-radius:7px;margin-top:16px;width:80%"></div>`)}<div class="stp" style="position:absolute;left:50%;top:58%;transform:translate(-50%,-50%) rotate(-12deg);border:8px solid #d42020;color:#d42020;border-radius:14px;padding:6px 30px;font-weight:900;font-size:84px;font-family:IT;opacity:0">INTERDITE</div></div>`,el,'top:830px');
  s.y=N('div','c',`<div style="text-align:center"><div class="m" style="font-size:34px;color:#aaa">DEPUIS</div><div class="h" style="font-family:JB;font-size:160px;color:#f4c24d">1963</div></div>`,el,'top:1180px');
  sfx(17.54,'whoosh2',.5);sfx(18.72,'pop',.7);sfx(19.6,'swish',.5);sfx(20.76,'stamp',1.2);shake(20.76,14);sfx(22.74,'boom',.9);flash(22.74,.3);
},(t,s)=>{pop(s.t,t,17.45,{dy:-50,blur:12});slide(s.ig,t,18.7,{dy:30});pop(s.doc,t,19.55,{dy:200,from:.9});
  const st=s.doc.querySelector('.stp');const k=P(t,20.74,.25);st.style.opacity=t<20.74?0:1;st.style.transform=`translate(-50%,-50%) rotate(-12deg) scale(${t<20.74?2:lerp(2.4,1,oB(k))})`;
  pop(s.y,t,22.7,{from:1.8,blur:10})},{tr:'spin',col:'#ff3b3b',ch:C2});

// 6. PUIS EN 2020, LES DÉPUTÉS ONT VOTÉ — MARIAGE COUTUMIER — AVEC UNE LIMITE
scene(23.48,29.11,(el,s)=>{s.bg=['s6',153];
  s.y=N('div','c h',`2020`,el,'top:430px;font-family:JB;font-size:180px;color:#f4c24d');
  s.as=N('div','c card',`<div style="width:860px;padding:30px 40px;text-align:left"><div style="display:flex;align-items:center;gap:20px"><span class="em" style="font-size:80px">🏛️</span><div><div class="m" style="font-size:26px;color:#aaa">ASSEMBLÉE NATIONALE</div><div class="h" style="font-size:52px">LES DÉPUTÉS VOTENT</div></div></div><div class="bar" style="height:30px;margin-top:22px;border-radius:15px"><i class="fill" style="width:0;background:#2bd97c;border-radius:15px"></i></div></div>`,el,'top:760px');
  s.mc=N('div','c tag',`✓ MARIAGE COUTUMIER RECONNU`,el,'top:980px;background:#2bd97c;color:#04150b;font-size:46px');
  s.li=N('div','c tag',`⚠️ AVEC UNE LIMITE`,el,'top:1110px;background:#f4c24d;color:#111;font-size:46px');
  sfx(23.5,'whoosh',.5);for(let i=0;i<6;i++)sfx(23.5+i*.08,'tick',.5);sfx(24.0,'impact',.9);sfx(24.82,'pop',.8);sfx(25.4,'riser',.4);sfx(26.95,'success',.8);sfx(28.25,'alarm',.4);
},(t,s)=>{const k=oC(P(t,23.5,.5));s.y.textContent=String(Math.round(lerp(1963,2020,k)));pop(s.y,t,23.5,{from:1.4});
  pop(s.as,t,24.75,{dy:80});s.as.querySelector('.fill').style.width=(oC(P(t,25.36,1.2))*100)+'%';pop(s.mc,t,26.9,{from:1.8});pop(s.li,t,28.2,{dy:40})},{tr:'zoom',col:'#2bd97c',ch:C2});

// 7. LA DOT NE DEVAIT PAS DÉPASSER 1 500 000 FRANCS CFA
scene(29.11,34.09,(el,s)=>{s.ft=['money',107,.7,20];
  s.t=N('div','c h',`LA DOT NE DEVAIT PAS<br><span class="red">DÉPASSER</span>`,el,'top:440px;font-size:80px;line-height:1.02');
  s.n=N('div','c',`<div style="background:rgba(5,5,6,.75);border:4px solid #f4c24d;border-radius:30px;padding:24px 44px;text-align:center"><div class="h nv" style="font-family:JB;font-size:112px;color:#f4c24d">0</div><div class="h" style="font-size:52px">FRANCS CFA</div></div>`,el,'top:900px');
  s.mx=N('div','c tag',`📏 PLAFOND FIXÉ PAR LA LOI`,el,'top:1130px;background:#fff;color:#111;font-size:38px');
  sfx(30.21,'pop',.8);for(let i=0;i<10;i++)sfx(30.9+i*.1,'coin',.35);sfx(32.43,'boom',1);flash(32.43,.3);shake(32.43,10);sfx(33.0,'pop2',.7);
},(t,s)=>{pop(s.t,t,29.15,{dy:-50,blur:12});pop(s.n,t,30.8,{from:.5,blur:10});const v=Math.round(1500000*oC(P(t,30.95,1.45))/1000)*1000;s.n.querySelector('.nv').textContent=v.toLocaleString('fr-FR').replace(/\u202f|\u00a0|,/g,' ');
  pop(s.mx,t,32.95,{dy:40})},{tr:'left',col:'#f4c24d',ch:C2});

// 8. AUJOURD'HUI, CERTAINES LISTES DÉPASSENT LARGEMENT CE MONTANT
scene(34.09,37.33,(el,s)=>{s.bg=['s12',87];
  s.t=N('div','c h',`AUJOURD'HUI…`,el,'top:380px;font-size:96px');
  s.ch0=N('div','c',`<div style="position:relative;width:820px;height:620px">
    <div style="position:absolute;left:0;right:0;top:330px;border-top:6px dashed #f4c24d"></div><div class="m" style="position:absolute;right:0;top:282px;font-size:26px;color:#f4c24d">LIMITE · 1 500 000 FCFA</div>
    <div class="b1" style="position:absolute;left:120px;bottom:0;width:200px;height:0;background:#2bd97c;border-radius:16px 16px 0 0"></div><div class="m" style="position:absolute;left:120px;width:200px;bottom:-50px;text-align:center;font-size:26px">LA LOI</div>
    <div class="b2" style="position:absolute;left:500px;bottom:0;width:200px;height:0;background:#ff3b3b;border-radius:16px 16px 0 0"></div><div class="m" style="position:absolute;left:500px;width:200px;bottom:-50px;text-align:center;font-size:26px">LES LISTES</div></div>`,el,'top:870px');
  s.lg=N('div','c tag',`🚨 LARGEMENT DÉPASSÉ`,el,'top:1260px;background:#ff3b3b;color:#fff;font-size:46px');
  sfx(34.1,'whoosh2',.5);sfx(35.11,'pop',.7);sfx(35.6,'riser',.6);sfx(36.27,'alarm',.6);sfx(36.3,'impact',.9);shake(36.3,12);
},(t,s)=>{pop(s.t,t,34.15,{dy:-50,blur:12});T(s.ch0,{o:t>35?1:0});s.ch0.querySelector('.b1').style.height=290*oC(P(t,35.1,.5))+'px';s.ch0.querySelector('.b2').style.height=lerp(0,600,oB(P(t,35.6,.7)))+'px';pop(s.lg,t,36.25,{from:1.8})},{tr:'up',col:'#ff3b3b',ch:C2});

// 9. LE DÉBAT EST LANCÉ — POUR CERTAINS… ON L'ACHÈTE
scene(37.33,43.11,(el,s)=>{s.bg=['s1',127];
  s.t=N('div','c h',`LE <span class="rose">DÉBAT</span> EST LANCÉ`,el,'top:380px;font-size:90px');
  s.c=N('div','c card',`<div style="width:880px;padding:34px 44px;border:4px solid #ff3b3b;border-radius:36px;text-align:left;white-space:normal"><div class="m" style="font-size:30px;color:#ff3b3b">POUR CERTAINS</div><div class="h l1" style="font-size:52px;margin-top:16px">AU-DELÀ D'UNE CERTAINE SOMME…</div><div class="h l2" style="font-size:52px;margin-top:16px">ON NE DOTE PLUS UNE FEMME</div></div>`,el,'top:760px');
  s.ax=N('div','c',`<div style="display:flex;align-items:center;gap:20px"><span class="em" style="font-size:90px">🏷️</span><div class="h red" style="font-size:110px">ON L'ACHÈTE.</div></div>`,el,'top:1110px');
  sfx(37.67,'impact',.8);sfx(38.6,'whoosh2',.5);sfx(39.47,'pop',.7);sfx(41.11,'pop',.7);sfx(42.37,'stamp',1.1);shake(42.37,12);
},(t,s)=>{pop(s.t,t,37.5,{from:1.6,blur:12});pop(s.c,t,38.55,{dx:-700,from:.9,blur:10});const l1=s.c.querySelector('.l1'),l2=s.c.querySelector('.l2');l1.style.opacity=t>39.45?1:0;l2.style.opacity=t>41.05?1:0;stampIn(s.ax,t,42.35,-4)},{tr:'left',col:'#ff3b3b',ch:C3});

// 10. POUR D'AUTRES, LA DOT EST SACRÉE — LA VALEUR DE SA FILLE — CHACUN SON CAMP
scene(43.11,48.71,(el,s)=>{s.bg=['s17',193];
  s.c=N('div','c card',`<div style="width:880px;padding:34px 44px;border:4px solid #2bd97c;border-radius:36px;text-align:left;white-space:normal"><div class="m" style="font-size:30px;color:#2bd97c">POUR D'AUTRES</div><div class="h l1" style="font-size:60px;margin-top:16px">LA DOT EST <span class="green">SACRÉE</span> ✨</div><div class="h l2" style="font-size:46px;margin-top:16px">UNE FAMILLE A LE DROIT DE MONTRER LA <span class="gold">VALEUR</span> DE SA FILLE</div></div>`,el,'top:640px');
  s.vs=N('div','c',`<div style="display:flex;align-items:center;gap:26px"><div class="tag" style="background:#ff3b3b;color:#fff;font-size:44px">ACHAT</div><div class="h" style="font-size:70px">VS</div><div class="tag" style="background:#2bd97c;color:#04150b;font-size:44px">TRADITION</div></div>`,el,'top:1050px');
  s.cc=N('div','c m',`CHACUN SON CAMP`,el,'top:1170px;font-size:36px;color:#ff5c8a');
  sfx(43.2,'whoosh',.5);sfx(44.57,'shine',.8);sfx(46.43,'pop',.7);sfx(47.87,'impact',.9);shake(47.87,10);
},(t,s)=>{pop(s.c,t,43.15,{dx:700,from:.9,blur:10});const l1=s.c.querySelector('.l1'),l2=s.c.querySelector('.l2');l1.style.opacity=t>44.0?1:0;l2.style.opacity=t>45.3?1:0;
  pop(s.vs,t,47.85,{from:1.8,blur:10});slide(s.cc,t,48.15,{dy:30})},{tr:'left',col:'#2bd97c',ch:C3});

// 11. MAIS PEU IMPORTE TON AVIS — TOUT LE MONDE EST D'ACCORD
scene(48.71,53.13,(el,s)=>{s.bg=['s19',141];
  s.t=N('div','c h',`MAIS PEU IMPORTE<br>TON AVIS…`,el,'top:480px;font-size:90px;line-height:1.02');
  s.hs=N('div','c em',`🤝`,el,'top:800px;font-size:200px');
  s.ax=N('div','c h',`TOUT LE MONDE EST<br><span class="green">D'ACCORD</span> SUR UNE CHOSE`,el,'top:1090px;font-size:70px;line-height:1.05');
  sfx(48.75,'whoosh2',.5);sfx(51.17,'pop',.8);sfx(52.47,'success',.8);
},(t,s)=>{pop(s.t,t,48.8,{dy:-50,blur:12});pop(s.hs,t,51.1,{from:0,r:-20});if(t>51.5)T(s.hs,{r:Math.sin(t*6)*5,o:1,s:1});pop(s.ax,t,52.0,{dy:50,blur:10})},{tr:'zoom',col:'#2bd97c',ch:C4});

// 12. LE JOUR DE LA DOT, TOUT LE MONDE FILME
scene(53.13,55.32,(el,s)=>{s.ft=['crowdw',179];
  s.rec=N('div','',REC,el,'position:absolute;inset:0');
  s.t=N('div','c h',`LE JOUR DE LA <span class="gold">DOT</span>`,el,'top:440px;font-size:96px');
  s.f=N('div','c tag',`📱 TOUT LE MONDE FILME`,el,'top:1100px;background:#5aa9ff;color:#04101f;font-size:52px');
  sfx(53.2,'click',.9);sfx(54.9,'pop',.9);
},(t,s)=>{pop(s.t,t,53.2,{from:1.6,blur:12});pop(s.f,t,54.85,{from:1.8});s.rec.querySelector('.rd').style.opacity=Math.floor(t*2)%2?.2:1},{tr:'zoom',col:'#5aa9ff',ch:C4});

// 13. LES NÉGOCIATIONS / LES YOUYOUS / LES DANSES
[[55.32,56.56,'gifts2',119,'🤝 LES NÉGOCIATIONS','#f4c24d'],[56.56,57.56,'back',119,'🎉 LES YOUYOUS','#ff5c8a'],[57.56,58.52,'crowdw',179,'💃 LES DANSES','#2bd97c']].forEach((d,i)=>{
  scene(d[0],d[1],(el,s)=>{s.ft=[d[2],d[3],1,i==2?60:0];s.rec=N('div','',REC,el,'position:absolute;inset:0');
    s.l=N('div','c tag',d[4],el,`top:820px;background:${d[5]};color:#111;font-size:64px;padding:20px 40px`);sfx(d[0]+.05,'pop2',.9);
  },(t,s)=>{stampIn(s.l,t,d[0]+.02,i%2?4:-4);s.rec.querySelector('.rd').style.opacity=Math.floor(t*2)%2?.2:1},{tr:'left',col:d[5],ch:C4,wh:'swish'});
});

// 14. LE MOMENT OÙ LA FAMILLE DIT ENFIN OUI
scene(58.52,60.74,(el,s)=>{s.ft=['backb',104];
  s.t=N('div','c h',`LA FAMILLE DIT<br>ENFIN…`,el,'top:460px;font-size:90px;line-height:1.02');
  s.o=N('div','c h green glow',`OUI ✓`,el,'top:900px;font-size:200px');
  sfx(58.6,'whoosh2',.4);sfx(60.42,'boom',1);sfx(60.45,'success',.8);flash(60.42,.35);shake(60.42,10);
},(t,s)=>{pop(s.t,t,58.6,{dy:-50,blur:12});stampIn(s.o,t,60.4,-4)},{tr:'zoom',col:'#2bd97c',ch:C4});

// 15. ET SOUVENT, AU PLUS BEAU MOMENT… STOCKAGE SATURÉ
scene(60.74,64.04,(el,s)=>{
  s.t=N('div','c h',`AU PLUS BEAU MOMENT…`,el,'top:300px;font-size:78px');
  s.ph=N('div','c',phone(520,920,`<img src="img/t3.jpg" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover">${`<div class="m" style="position:absolute;left:24px;top:40px;font-size:28px;display:flex;align-items:center;gap:10px"><span class="rd" style="width:20px;height:20px;border-radius:50%;background:#ff3b30;display:inline-block"></span>REC 00:12</div>`}
    <div class="al" style="position:absolute;left:30px;right:30px;top:300px;background:rgba(245,245,247,.97);color:#111;border-radius:30px;padding:30px;text-align:center;opacity:0"><div style="font-size:70px">⚠️</div><div style="font-weight:900;font-size:40px;margin-top:8px">Stockage saturé</div><div style="font-weight:600;font-size:26px;color:#555;margin-top:10px">Impossible d'enregistrer la vidéo.</div></div>`),el,'top:960px');
  sfx(61.6,'pop',.6);sfx(62.86,'error',1);sfx(62.9,'glitch',.6);shake(62.86,16);flash(62.86,.25);sfx(63.52,'impact',.9);
},(t,s)=>{pop(s.t,t,61.5,{dy:-50,blur:12});T(s.ph,{y:(1-oQ(P(t,60.75,.45)))*600,ry:Math.sin(t*1.5)*6,o:1,s:1});
  s.ph.querySelector('.rd').style.opacity=Math.floor(t*2)%2?.2:1;const al=s.ph.querySelector('.al');al.style.opacity=t>62.86?1:0;al.style.transform=`scale(${t<62.86?.6:oB(P(t,62.86,.3))})`;
  if(t>62.86&&t<63.2)T(s.ph,{x:Math.sin(t*90)*14,o:1,s:1})},{tr:'up',col:'#ff3b3b',ch:C4});

// 16. C'EST LÀ QU'INTERVIENT LA CARTE APPLE
scene(64.04,67.06,(el,s)=>{s.bg=['s12',87];
  s.t=N('div','c h',`POUR T'AIDER…`,el,'top:380px;font-size:84px');
  s.rays=N('div','c',RAYS,el,'top:820px');
  s.card=N('div','c',appleCard(340),el,'top:820px');
  s.lb=N('div','c h gold glow',`LA CARTE APPLE`,el,'top:1160px;font-size:96px');
  sfx(64.1,'whoosh',.5);sfx(65.7,'riser',.6);sfx(66.34,'boom',1.1);sfx(66.38,'shine',.8);flash(66.34,.45);shake(66.34,14);sfx(66.62,'pop',.8);
},(t,s)=>{pop(s.t,t,64.1,{dy:-50,blur:12});T(s.rays,{r:t*25,s:t<66.34?0:oB(P(t,66.34,.4)),o:t>66.34?1:0});pop(s.card,t,66.28,{from:.2,r:-25,blur:16});if(t>66.7)T(s.card,{ry:Math.sin(t*1.8)*16,rx:6,o:1,s:1});pop(s.lb,t,66.6,{from:1.8,blur:10})},{tr:'zoom',col:'#f4c24d',ch:C5});

// 17. TU L'AJOUTES À TON APPLE STORE
scene(67.06,69.5,(el,s)=>{
  s.t=N('div','c h',`TU L'AJOUTES À TON<br><span class="gold">APPLE STORE</span>`,el,'top:340px;font-size:80px;line-height:1.02');
  s.ph=N('div','c',phone(500,880,`<div style="position:absolute;inset:0;background:linear-gradient(180deg,#1c1c22,#0d0d12)"></div><div style="position:absolute;top:110px;left:0;right:0;text-align:center">${ico('apple',100)}<div class="h" style="font-size:40px;margin-top:16px">CARTE CADEAU</div></div>
    <div style="position:absolute;left:30px;right:30px;top:400px;background:rgba(255,255,255,.08);border-radius:24px;padding:26px;text-align:center"><div class="m" style="font-size:22px;color:#aaa">SOLDE</div><div class="h bl" style="font-family:JB;font-size:80px;color:#2bd97c">0 €</div></div>
    <div class="ok" style="position:absolute;left:30px;right:30px;bottom:80px;height:100px;border-radius:24px;background:#0a84ff;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:38px">✓ AJOUTÉE</div>`),el,'top:1000px');
  s.cd=N('div','c',appleCard(200),el,'top:1000px');
  sfx(67.1,'whoosh2',.5);sfx(68.1,'click',.9);sfx(68.2,'success',.9);for(let i=0;i<5;i++)sfx(68.25+i*.07,'coin',.3);
},(t,s)=>{pop(s.t,t,67.1,{dy:-50,blur:12});T(s.ph,{y:(1-oQ(P(t,67.06,.4)))*500,o:1,s:1});const k=ioC(P(t,67.4,.7));T(s.cd,{x:lerp(-600,0,k),y:lerp(-100,0,k),r:lerp(-30,0,k),s:lerp(1,.3,P(t,67.9,.2)),o:t<68.1?1:0});
  s.ph.querySelector('.bl').textContent=Math.round(25*oC(P(t,68.2,.5)))+' €';s.ph.querySelector('.ok').style.opacity=t>68.1?1:0},{tr:'up',col:'#0a84ff',ch:C5});

// 18. PLUS DE STOCKAGE iCLOUD SUR TON IPHONE — PHOTOS ET VIDÉOS DE LA DOT
scene(69.5,75.28,(el,s)=>{
  s.st=N('div','c card',`<div style="width:860px;padding:28px 36px;text-align:left"><div style="display:flex;align-items:center;gap:18px">${ico('icloud',70,'#3693f3')}<div class="h" style="font-size:44px">STOCKAGE iCLOUD</div><div class="h sv" style="margin-left:auto;font-size:44px;font-family:JB;color:#ff3b3b">100 %</div></div><div class="bar" style="height:30px;margin-top:16px;border-radius:15px"><i class="fill" style="width:100%;background:#ff3b3b;border-radius:15px"></i></div></div>`,el,'top:420px');
  s.ip=N('div','c m',`SUR TON iPHONE`,el,'top:580px;font-size:36px;color:#5aa9ff');
  s.g=N('div','c',`<div style="display:grid;grid-template-columns:repeat(3,260px);gap:12px">${[1,2,3,4,5,6].map(i=>`<div class="gi" style="width:260px;height:340px;border-radius:18px;overflow:hidden;position:relative;box-shadow:0 14px 40px rgba(0,0,0,.5)"><img src="img/t${i}.jpg" style="width:100%;height:100%;object-fit:cover">${i%2?'<div class="m" style="position:absolute;right:10px;bottom:10px;font-size:20px;background:rgba(0,0,0,.6);padding:4px 10px;border-radius:8px">▶ 0:4'+i+'</div>':''}</div>`).join('')}</div>`,el,'top:1020px');
  s.lb=N('div','c tag',`📸 TOUTES LES PHOTOS & VIDÉOS DE LA DOT`,el,'top:1440px;background:#f4c24d;color:#111;font-size:36px');
  sfx(70.1,'pop',.7);sfx(71.18,'click',.8);sfx(71.5,'success',.9);sfx(72.3,'pop2',.6);[72.9,73.0,73.1,73.2,73.3,73.4].forEach(x=>sfx(x,'pop',.5));sfx(74.6,'pop',.8);
},(t,s)=>{pop(s.st,t,69.55,{dy:-60});const k=oC(P(t,71.5,.6));const f=s.st.querySelector('.fill'),sv=s.st.querySelector('.sv');f.style.width=lerp(100,25,k)+'%';const g=t>71.5;f.style.background=g?'#2bd97c':'#ff3b3b';sv.textContent=Math.round(lerp(100,25,k))+' %';sv.style.color=g?'#2bd97c':'#ff3b3b';
  slide(s.ip,t,72.25,{dy:20});T(s.g,{o:t>72.8?1:0});s.g.querySelectorAll('.gi').forEach((e,i)=>{const x=72.9+i*.1;e.style.transform=`scale(${t<x?0:oB(P(t,x,.35))})`});pop(s.lb,t,73.7,{dy:40})},{tr:'zoom',col:'#5aa9ff',ch:C5});

// 19. APPLE MUSIC, SNAPCHAT+, CAPCUT PRO ET BIEN D'AUTRES
scene(75.28,80.64,(el,s)=>{
  s.t=N('div','c h',`TU POURRAS AUSSI<br>T'ABONNER À…`,el,'top:360px;font-size:80px;line-height:1.02');
  const D=[[tileI(IMG('applemusic.png'),'APPLE MUSIC','#fa2d48'),76.8,330,760],[tileI(IMG('snapplus.jpg'),'SNAPCHAT+','#fffc00'),78.06,750,760],[tileI(IMG('capcut.jpg'),'CAPCUT PRO','#fff'),78.9,540,1080]];
  s.D=D.map((d,i)=>{const e=N('div','c',d[0],el,`top:${d[3]}px;left:${d[2]}px`);e._t=d[1];return e});
  s.more=N('div','tag c',`+ BIEN D'AUTRES`,el,'top:1390px;background:#f4c24d;color:#111;font-size:48px');
  sfx(75.3,'whoosh',.5);D.forEach(d=>{sfx(d[1],'popup',.9);sfx(d[1]+.03,'click',.5)});sfx(79.96,'pop',.9);
},(t,s)=>{pop(s.t,t,75.35,{dy:-50,blur:12});s.D.forEach((e,i)=>{pop(e,t,e._t-.05,{from:0,dy:-120,r:(i%2?12:-12)});if(t>e._t+.4)T(e,{y:Math.sin(t*2.5+i*1.7)*9,o:1,r:Math.sin(t*1.5+i)*3})});pop(s.more,t,79.94,{from:2})},{tr:'spin',col:'#a07cff',ch:C5});

// 20. POUR L'AVOIR AU GABON, C'EST SIMPLE
scene(80.64,82.41,(el,s)=>{s.bg=['s17',193];
  s.t=N('div','c h',`POUR L'AVOIR<br>AU <span class="green">GABON</span>`,el,'top:520px;font-size:100px;line-height:1');
  s.m=N('div','c',gabonSVG(260,'#2bd97c'),el,'top:850px');
  s.s=N('div','c tag',`C'EST SIMPLE ✓`,el,'top:1100px;background:#2bd97c;color:#04150b;font-size:52px');
  sfx(81.17,'pop',.8);sfx(82.07,'success',.8);
},(t,s)=>{pop(s.t,t,80.68,{dy:-50,blur:12});mapU(s.m,t,80.9);pop(s.s,t,82.0,{from:1.8})},{tr:'zoom',col:'#2bd97c',ch:C6});

// 21. CONTACTE ARCHANGE THE STORE — LE STORE DE RÉFÉRENCE
scene(82.41,86.83,(el,s)=>{s.bg=['s17',193];
  s.t=N('div','c m',`IL TE SUFFIT DE CONTACTER`,el,'top:380px;font-size:40px;color:#2bd97c');
  s.logo=N('div','c',LOGO(780),el,'top:860px');
  s.ln=N('div','c',`<div style="width:760px;height:3px;background:linear-gradient(90deg,transparent,#f4c24d,transparent)"></div>`,el,'top:1080px');
  s.ref=N('div','c m',`LE STORE EN LIGNE DE RÉFÉRENCE AU GABON`,el,'top:1130px;font-size:32px;color:#f4c24d');
  sfx(83.09,'pop',.6);sfx(83.2,'riser',.5);sfx(83.73,'boom',1);sfx(83.76,'shine',.8);flash(83.73,.45);shake(83.73,10);sfx(84.89,'whoosh2',.4);sfx(86.41,'click',.5);
},(t,s)=>{slide(s.t,t,82.5,{dy:-40});const lk=P(t,83.7,.5);T(s.logo,{s:t<83.7?0:lerp(1.6,1,oQ(lk)),o:clamp(lk*3),b:(1-oQ(lk))*24});
  s.ln.firstChild.style.width=760*oC(P(t,84.8,.5))+'px';T(s.ln,{o:1});slide(s.ref,t,84.9,{dy:30})},{tr:'zoom',col:'#f4c24d',ch:C6});

// 22. TU PAIES PAR AIRTEL MONEY — LE TOUR EST JOUÉ
scene(86.83,89.57,(el,s)=>{
  s.ph=N('div','c',phone(560,980,`<div style="position:absolute;inset:0;background:linear-gradient(180deg,#e40000,#8a0000)"></div>
   <div style="position:absolute;top:100px;left:0;right:0;text-align:center">${ico('airtel',120)}<div class="h" style="font-size:56px;margin-top:10px">AIRTEL MONEY</div></div>
   <div style="position:absolute;left:36px;right:36px;top:420px;background:rgba(0,0,0,.25);border-radius:26px;padding:26px;text-align:left"><div class="m" style="font-size:22px;opacity:.8;letter-spacing:.05em">BÉNÉFICIAIRE</div><div style="font-weight:800;font-size:38px">Archange The Store</div><div class="m" style="font-size:22px;opacity:.8;margin-top:14px;letter-spacing:.05em">PAIEMENT</div><div style="font-weight:800;font-size:38px">Carte Apple</div></div>
   <div class="st" style="position:absolute;left:36px;right:36px;bottom:90px;height:110px;border-radius:26px;background:#fff;color:#c00000;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:40px">PAYER</div>
   <div class="ok" style="position:absolute;inset:0;background:#0f9d58;display:flex;flex-direction:column;align-items:center;justify-content:center;opacity:0"><div style="width:200px;height:200px;border-radius:50%;background:#fff;color:#0f9d58;font-size:130px;font-weight:900;display:flex;align-items:center;justify-content:center">✓</div><div class="h" style="font-size:60px;margin-top:30px">PAIEMENT<br>RÉUSSI</div></div>`),el,'top:860px');
  s.tq=N('div','c h',`TRANQUILLEMENT`,el,'top:240px;font-size:80px');
  s.j=N('div','tag c',`ET LE TOUR EST JOUÉ ✨`,el,'top:1420px;background:#f4c24d;color:#111;font-size:40px');
  sfx(87.81,'pop',.8);sfx(88.3,'click',.8);sfx(88.6,'success',1);sfx(88.62,'coin',.6);flash(88.6,.3);
},(t,s)=>{T(s.ph,{y:(1-oQ(P(t,86.83,.45)))*500,ry:Math.sin(t*1.5)*8,o:1,s:1});slide(s.tq,t,87.2,{dx:-300});
  const st=s.ph.querySelector('.st');st.style.transform=`scale(${t>88.3&&t<88.45?.93:1})`;st.textContent=t>88.45?'…':'PAYER';
  const ok=s.ph.querySelector('.ok');ok.style.opacity=clamp((t-88.6)/.15);ok.firstChild.style.transform=`scale(${t<88.6?0:oB(P(t,88.6,.35))})`;pop(s.j,t,89.1,{from:2})},{tr:'up',col:'#e40000',ch:C6});

// 23. CONTACTS
scene(89.57,93.95,(el,s)=>{s.bg=['s19',141];
  s.e=N('div','c h',`ENVOIE-NOUS<br>UN <span class="green">MESSAGE</span>`,el,'top:360px;font-size:100px;line-height:1');
  s.wa=N('div','c card',`<div style="display:flex;align-items:center;gap:30px;padding:36px 46px;width:940px"><div style="width:150px;height:150px;border-radius:40px;background:#25D366;display:flex;align-items:center;justify-content:center">${ico('whatsapp',100)}</div><div style="text-align:left"><div class="m" style="font-size:28px;color:#25D366">WHATSAPP</div><div class="h num" style="font-size:72px;font-family:JB;letter-spacing:-.03em"></div></div></div>`,el,'top:760px');
  s.ig=N('div','c card',`<div style="display:flex;align-items:center;gap:30px;padding:36px 46px;width:940px"><div style="width:150px;height:150px;border-radius:40px;background:radial-gradient(circle at 30% 107%,#fdf497 0%,#fd5949 45%,#d6249f 60%,#285AEB 90%);display:flex;align-items:center;justify-content:center">${ico('instagram',96)}</div><div style="text-align:left"><div class="m" style="font-size:28px;color:#ff5c8a">INSTAGRAM</div><div class="h" style="font-size:60px;text-transform:none">@archangethestore_</div></div></div>`,el,'top:1060px');
  s.sc=N('div','tag c',`📲 LE NUMÉRO EST À L'ÉCRAN`,el,'top:1290px;background:rgba(37,211,102,.18);color:#7dffb0');
  sfx(90.67,'notif',.9);for(let i=0;i<14;i++)sfx(90.75+i*.06,'key',.3);sfx(91.39,'pop2',.5);sfx(93.51,'pop',.9);
},(t,s)=>{pop(s.e,t,89.62,{dy:-60,blur:12});pop(s.wa,t,90.6,{dx:-700,from:.9,blur:10});
  const num='+33 7 51 23 78 53';s.wa.querySelector('.num').textContent=num.slice(0,Math.floor(clamp((t-90.75)/.85)*num.length))||' ';
  pop(s.ig,t,93.0,{dx:700,from:.9,blur:10});pop(s.sc,t,91.35,{dy:30})},{tr:'zoom',col:'#25D366',ch:C7});

// 24. ET TOI ? LA DOT : TRADITION SACRÉE OU ACHAT DÉGUISÉ ? — FIN
scene(93.95,100.5,(el,s)=>{s.ft=['backb',104,.8];
  s.t=N('div','c h',`ET TOI ?`,el,'top:400px;font-size:120px');
  s.o1=N('div','c',`<div class="card" style="width:820px;padding:26px 40px;display:flex;align-items:center;gap:20px;background:rgba(10,10,14,.75)"><div style="width:70px;height:70px;border-radius:50%;background:#2bd97c;color:#04150b;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:40px">A</div><div class="h" style="font-size:56px">TRADITION <span class="green">SACRÉE</span></div></div>`,el,'top:640px');
  s.o2=N('div','c',`<div class="card" style="width:820px;padding:26px 40px;display:flex;align-items:center;gap:20px;background:rgba(10,10,14,.75)"><div style="width:70px;height:70px;border-radius:50%;background:#ff3b3b;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:40px">B</div><div class="h" style="font-size:56px">ACHAT <span class="red">DÉGUISÉ</span> ?</div></div>`,el,'top:800px');
  s.cm=N('div','c card',`<div style="width:900px;padding:30px 36px;text-align:left;white-space:normal;background:rgba(10,10,14,.75);border-radius:36px"><div class="m" style="font-size:24px;color:#888">COMMENTAIRES</div>
    <div style="display:flex;align-items:center;gap:20px;margin-top:22px"><div style="width:90px;height:90px;border-radius:50%;background:#2a2a33;display:flex;align-items:center;justify-content:center;font-size:50px">👤</div>
    <div style="flex:1;background:rgba(255,255,255,.08);border-radius:40px;padding:20px 28px;font-weight:800;font-size:40px"><span class="ty" style="color:#5aa9ff"></span><span class="cu" style="color:#5aa9ff">|</span></div></div></div>`,el,'top:1060px');
  s.end=N('div','c',`<div style="background:rgba(5,5,6,.82);padding:60px 70px;border-radius:40px">${LOGO(600)}<div class="m" style="font-size:30px;margin-top:30px;color:#25D366">WHATSAPP · +33 7 51 23 78 53</div><div class="m" style="font-size:30px;margin-top:10px;color:#ff5c8a;text-transform:none">IG · @archangethestore_</div></div>`,el,'top:860px');
  sfx(94.17,'impact',.8);sfx(95.49,'pop',.8);sfx(96.51,'pop',.8);for(let i=0;i<10;i++)sfx(97.45+i*.07,'key',.35);sfx(97.77,'notif',.9);sfx(98.45,'boom',.9);sfx(98.49,'shine',.6);flash(98.45,.4);
},(t,s)=>{
  const ph=t<98.4?0:1;[s.t,s.o1,s.o2,s.cm].forEach(e=>e.style.display=ph==0?'':'none');s.end.style.display=ph==1?'':'none';
  stampIn(s.t,t,94.15,-4);pop(s.o1,t,95.45,{dx:-700,from:.9,blur:10});pop(s.o2,t,96.45,{dx:700,from:.9,blur:10});
  pop(s.cm,t,97.3,{dy:120,from:.9});const tx='Tradition sacrée 🙏🏾 mais avec limite';s.cm.querySelector('.ty').textContent=tx.slice(0,Math.floor(clamp((t-97.45)/.9)*tx.length));s.cm.querySelector('.cu').style.opacity=Math.floor(t*3)%2;
  pop(s.end,t,98.45,{from:.5,blur:18});
},{tr:'zoom',col:'#f4c24d',ch:C8});
