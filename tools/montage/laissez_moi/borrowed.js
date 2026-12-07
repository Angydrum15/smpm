// 17. AIRTEL MONEY
scene(32.80,35.30,(el,s)=>{
  s.ph=N('div','c',phone(560,980,`<div style="position:absolute;inset:0;background:linear-gradient(180deg,#e40000,#8a0000)"></div>
   <div style="position:absolute;top:100px;left:0;right:0;text-align:center">${ico('airtel',120)}<div class="h" style="font-size:56px;margin-top:10px">AIRTEL MONEY</div></div>
   <div style="position:absolute;left:36px;right:36px;top:420px;background:rgba(0,0,0,.25);border-radius:26px;padding:26px;text-align:left"><div class="m" style="font-size:22px;opacity:.8;letter-spacing:.05em">BÉNÉFICIAIRE</div><div style="font-weight:800;font-size:38px">Archange The Store</div><div class="m" style="font-size:22px;opacity:.8;margin-top:14px;letter-spacing:.05em">PAIEMENT</div><div style="font-weight:800;font-size:38px">Carte Apple</div></div>
   <div class="st" style="position:absolute;left:36px;right:36px;bottom:90px;height:110px;border-radius:26px;background:#fff;color:#c00000;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:40px">PAYER</div>
   <div class="ok" style="position:absolute;inset:0;background:#0f9d58;display:flex;flex-direction:column;align-items:center;justify-content:center;opacity:0"><div style="width:200px;height:200px;border-radius:50%;background:#fff;color:#0f9d58;font-size:130px;font-weight:900;display:flex;align-items:center;justify-content:center">✓</div><div class="h" style="font-size:60px;margin-top:30px">PAIEMENT<br>RÉUSSI</div></div>`),el,'top:860px');
  s.tq=N('div','c h',`TRANQUILLEMENT`,el,'top:240px;font-size:80px');
  s.j=N('div','tag c',`ET LE TOUR EST JOUÉ ✨`,el,'top:1420px;background:#f4c24d;color:#111;font-size:40px');
  sfx(33.82,'pop',.8);sfx(34.25,'click',.8);sfx(34.34,'riser',.3);sfx(34.60,'success',1);sfx(34.65,'coin',.6);flash(34.60,.3);
},(t,s)=>{
  T(s.ph,{s:t<32.80?0:1,y:(1-oQ(P(t,32.80,.45)))*500,ry:Math.sin(t*1.5)*8,o:1});slide(s.tq,t,33.12,{dx:-300});
  const st=s.ph.querySelector('.st');st.style.transform=`scale(${t>34.25&&t<34.35?.93:1})`;st.textContent=t>34.35?'…':'PAYER';
  const ok=s.ph.querySelector('.ok');ok.style.opacity=clamp((t-34.60)/.15);ok.firstChild.style.transform=`scale(${t<34.60?0:oB(P(t,34.60,.35))})`;
  pop(s.j,t,34.70,{from:2});
},{tr:'left',col:'#e40000',ch:'04 · ARCHANGE THE STORE'});

// 19. CONTACTS
scene(35.30,39.30,(el,s)=>{s.bg=['s19',141];
  s.e=N('div','c h',`ENVOIE-NOUS<br>UN <span class="green">MESSAGE</span>`,el,'top:360px;font-size:100px;line-height:1');
  s.wa=N('div','c card',`<div style="display:flex;align-items:center;gap:30px;padding:36px 46px;width:940px"><div style="width:150px;height:150px;border-radius:40px;background:#25D366;display:flex;align-items:center;justify-content:center">${ico('whatsapp',100)}</div><div style="text-align:left"><div class="m" style="font-size:28px;color:#25D366">WHATSAPP</div><div class="h num" style="font-size:72px;font-family:JB;letter-spacing:-.03em"></div></div></div>`,el,'top:760px');
  s.ig=N('div','c card',`<div style="display:flex;align-items:center;gap:30px;padding:36px 46px;width:940px"><div style="width:150px;height:150px;border-radius:40px;background:radial-gradient(circle at 30% 107%,#fdf497 0%,#fd5949 45%,#d6249f 60%,#285AEB 90%);display:flex;align-items:center;justify-content:center">${ico('instagram',96)}</div><div style="text-align:left"><div class="m" style="font-size:28px;color:#ff5c8a">INSTAGRAM</div><div class="h" style="font-size:60px;text-transform:none">@archangethestore_</div></div></div>`,el,'top:1060px');
  s.sc=N('div','tag c',`📲 LE NUMÉRO EST À L'ÉCRAN`,el,'top:1290px;background:rgba(37,211,102,.18);color:#7dffb0');
  sfx(36.97,'notif',.9);for(let i=0;i<14;i++)sfx(37.03+i*.06,'key',.3);sfx(37.36,'pop2',.5);sfx(38.40,'pop',.9);
},(t,s)=>{
  pop(s.e,t,35.33,{dy:-60,blur:12});pop(s.wa,t,36.74,{dx:-700,from:.9,blur:10});
  const num='+33 7 51 23 78 53';s.wa.querySelector('.num').textContent=num.slice(0,Math.floor(clamp((t-37.00)/.85)*num.length))||' ';
  pop(s.ig,t,38.35,{dx:700,from:.9,blur:10});pop(s.sc,t,37.36,{dy:30});
},{tr:'zoom',col:'#25D366',ch:'05 · CONTACT'});
