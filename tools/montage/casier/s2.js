
// 19. COMBIEN DE CASIERS ? + FIN
scene(64.98,70.4,(el,s)=>{
  s.t=N('div','c h',`ET TOI, POUR TON DERNIER<br><span class="gold">ANNIVERSAIRE</span> 🎂`,el,'top:430px;font-size:72px;line-height:1.05');
  s.cr=N('div','c',CRATE(300),el,'top:780px;left:390px');
  s.n=N('div','c h',`× <span class="nv" style="font-family:JB;color:#f4c24d">?</span>`,el,'top:780px;left:720px;font-size:150px');
  s.q=N('div','c h',`TU AS REÇU COMBIEN DE <span class="gold">CASIERS</span> ?`,el,'top:1020px;font-size:56px');
  s.cm=N('div','c card',`<div style="display:flex;align-items:center;gap:22px;padding:26px 36px"><span class="em" style="font-size:72px">💬</span><div class="h" style="font-size:60px">DIS-LE EN <span class="gold">COMMENTAIRE</span></div></div>`,el,'top:1220px');
  s.end=N('div','c',`${LOGO(600)}<div class="m" style="font-size:30px;margin-top:30px;color:#25D366">WHATSAPP · +33 7 51 23 78 53</div><div class="m" style="font-size:30px;margin-top:10px;color:#ff5c8a;text-transform:none">IG · @archangethestore_</div>`,el,'top:860px');
  sfx(64.98,'impact',.8);sfx(66.06,'popup',.6);for(let i=0;i<10;i++)sfx(66.9+i*.08,'tick',.4);sfx(67.49,'pop',.8);sfx(67.96,'notif',.9);sfx(69.1,'boom',.9);sfx(69.14,'shine',.6);flash(69.1,.4);
},(t,s)=>{
  const ph=t<69.05?0:1;[s.t,s.cr,s.n,s.q,s.cm].forEach(e=>e.style.display=ph==0?'':'none');s.end.style.display=ph==1?'':'none';
  pop(s.t,t,65.0,{dy:-50,blur:12});pop(s.cr,t,65.9,{from:0,dy:-300,r:-12});pop(s.n,t,66.7,{from:.4});
  s.n.querySelector('.nv').textContent=t>66.9&&t<67.7?String(1+Math.floor((t*20)%9)):'?';
  pop(s.q,t,67.0,{dy:40,blur:10});pop(s.cm,t,67.96,{dy:80});pop(s.end,t,69.1,{from:.5,blur:18});
},{tr:'zoom',col:'#f4c24d',ch:'08 · À TOI'});
