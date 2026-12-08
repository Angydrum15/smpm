// 16. ARCHANGE THE STORE
scene(60.84,66.74,(el,s)=>{s.bg=['s17',193];
  s.map=N('div','c',gabonSVG(380,'#2bd97c'),el,'top:500px');
  s.t=N('div','c m',`POUR L'AVOIR AU GABON`,el,'top:250px;font-size:40px;color:#2bd97c');
  s.simp=N('div','tag c',`C'EST SIMPLE`,el,'top:745px;background:#2bd97c;color:#04150b');
  s.logo=N('div','c',LOGO(780),el,'top:1040px');
  s.ref=N('div','c m',`LE STORE EN LIGNE DE RÉFÉRENCE AU GABON`,el,'top:1290px;font-size:32px;color:#f4c24d');
  s.ln=N('div','c',`<div style="width:760px;height:3px;background:linear-gradient(90deg,transparent,#f4c24d,transparent)"></div>`,el,'top:1240px');
  sfx(60.88,'pop',.6);sfx(61.88,'pop',.6);sfx(63.17,'riser',.6);sfx(63.82,'boom',1);sfx(63.90,'shine',.8);flash(63.82,.45);shake(63.82,10);sfx(65.88,'whoosh2',.4);sfx(66.50,'click',.5);
},(t,s)=>{
  slide(s.t,t,60.89,{dy:-40});
  s.map.querySelector('.gline').style.strokeDashoffset=1000*(1-oC(P(t,60.89,1.0)));s.map.querySelector('.gfill').style.opacity=oC(P(t,61.32,.5));
  const pr=s.map.querySelector('.ring');const pk=(t*1.5)%1;pr.setAttribute('r',16+40*pk);pr.style.opacity=1-pk;T(s.map,{ry:Math.sin(t*1.3)*14,rx:10,s:1,o:1});
  pop(s.simp,t,61.88,{from:2});
  const lk=P(t,63.82,.5);T(s.logo,{s:t<63.82?0:lerp(1.6,1,oQ(lk)),o:clamp(lk*3),b:(1-oQ(lk))*24});
  s.ln.firstChild.style.width=760*oC(P(t,65.74,.5))+'px';T(s.ln,{o:1});slide(s.ref,t,65.88,{dy:30});
},{tr:'up',col:'#f4c24d',ch:'06 · ARCHANGE THE STORE'});

// 17. AIRTEL MONEY
scene(66.74,69.51,(el,s)=>{
  s.ph=N('div','c',phone(560,980,`<div style="position:absolute;inset:0;background:linear-gradient(180deg,#e40000,#8a0000)"></div>
   <div style="position:absolute;top:100px;left:0;right:0;text-align:center">${ico('airtel',120)}<div class="h" style="font-size:56px;margin-top:10px">AIRTEL MONEY</div></div>
   <div style="position:absolute;left:36px;right:36px;top:420px;background:rgba(0,0,0,.25);border-radius:26px;padding:26px;text-align:left"><div class="m" style="font-size:22px;opacity:.8;letter-spacing:.05em">BÉNÉFICIAIRE</div><div style="font-weight:800;font-size:38px">Archange The Store</div><div class="m" style="font-size:22px;opacity:.8;margin-top:14px;letter-spacing:.05em">PAIEMENT</div><div style="font-weight:800;font-size:38px">Carte PlayStation</div></div>
   <div class="st" style="position:absolute;left:36px;right:36px;bottom:90px;height:110px;border-radius:26px;background:#fff;color:#c00000;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:40px">PAYER</div>
   <div class="ok" style="position:absolute;inset:0;background:#0f9d58;display:flex;flex-direction:column;align-items:center;justify-content:center;opacity:0"><div style="width:200px;height:200px;border-radius:50%;background:#fff;color:#0f9d58;font-size:130px;font-weight:900;display:flex;align-items:center;justify-content:center">✓</div><div class="h" style="font-size:60px;margin-top:30px">PAIEMENT<br>RÉUSSI</div></div>`),el,'top:860px');
  s.tq=N('div','c h',`TRANQUILLEMENT`,el,'top:240px;font-size:80px');
  s.j=N('div','tag c',`ET LE TOUR EST JOUÉ ✨`,el,'top:1420px;background:#f4c24d;color:#111;font-size:40px');
  sfx(67.78,'pop',.8);sfx(68.56,'click',.8);sfx(68.75,'riser',.3);sfx(69.16,'success',1);sfx(69.18,'coin',.6);flash(69.16,.3);
},(t,s)=>{
  T(s.ph,{s:t<66.74?0:1,y:(1-oQ(P(t,66.74,.45)))*500,ry:Math.sin(t*1.5)*8,o:1});slide(s.tq,t,67.08,{dx:-300});
  const st=s.ph.querySelector('.st');st.style.transform=`scale(${t>68.56&&t<68.77?.93:1})`;st.textContent=t>68.77?'…':'PAYER';
  const ok=s.ph.querySelector('.ok');ok.style.opacity=clamp((t-69.16)/.15);ok.firstChild.style.transform=`scale(${t<69.16?0:oB(P(t,69.16,.35))})`;
  pop(s.j,t,69.21,{from:2});
},{tr:'left',col:'#e40000',ch:'06 · ARCHANGE THE STORE'});

// 19. CONTACTS
scene(69.51,73.62,(el,s)=>{s.bg=['s19',141];
  s.e=N('div','c h',`ENVOIE-NOUS<br>UN <span class="green">MESSAGE</span>`,el,'top:360px;font-size:100px;line-height:1');
  s.wa=N('div','c card',`<div style="display:flex;align-items:center;gap:30px;padding:36px 46px;width:940px"><div style="width:150px;height:150px;border-radius:40px;background:#25D366;display:flex;align-items:center;justify-content:center">${ico('whatsapp',100)}</div><div style="text-align:left"><div class="m" style="font-size:28px;color:#25D366">WHATSAPP</div><div class="h num" style="font-size:72px;font-family:JB;letter-spacing:-.03em"></div></div></div>`,el,'top:760px');
  s.ig=N('div','c card',`<div style="display:flex;align-items:center;gap:30px;padding:36px 46px;width:940px"><div style="width:150px;height:150px;border-radius:40px;background:radial-gradient(circle at 30% 107%,#fdf497 0%,#fd5949 45%,#d6249f 60%,#285AEB 90%);display:flex;align-items:center;justify-content:center">${ico('instagram',96)}</div><div style="text-align:left"><div class="m" style="font-size:28px;color:#ff5c8a">INSTAGRAM</div><div class="h" style="font-size:60px;text-transform:none">@archangethestore_</div></div></div>`,el,'top:1060px');
  s.sc=N('div','tag c',`📲 LE NUMÉRO EST À L'ÉCRAN`,el,'top:1290px;background:rgba(37,211,102,.18);color:#7dffb0');
  sfx(70.64,'notif',.9);for(let i=0;i<14;i++)sfx(70.74+i*.06,'key',.3);sfx(71.27,'pop2',.5);sfx(73.22,'pop',.9);
},(t,s)=>{
  pop(s.e,t,69.53,{dy:-60,blur:12});pop(s.wa,t,70.49,{dx:-700,from:.9,blur:10});
  const num='+33 7 51 23 78 53';s.wa.querySelector('.num').textContent=num.slice(0,Math.floor(clamp((t-70.69)/.85)*num.length))||' ';
  pop(s.ig,t,73.14,{dx:700,from:.9,blur:10});pop(s.sc,t,71.27,{dy:30});
},{tr:'zoom',col:'#25D366',ch:'07 · CONTACT'});
