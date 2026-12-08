// 19. ET TOI, À LA VEILLÉE, TU ES LEQUEL ? — FIN
scene(67.78,75.4,(el,s)=>{
  s.t=N('div','c h',`ET TOI, À LA <span class="gold">VEILLÉE</span>…`,el,'top:400px;font-size:84px');
  s.q=N('div','c h',`TU ES <span class="gold">LEQUEL</span> ?`,el,'top:540px;font-size:110px');
  const O=[['📢','CELUI QUI PRIE FORT','#ff3b3b',70.0],['💤','CELUI QUI DORT','#5aa9ff',71.16],['📱','CELUI QUI FILME','#f4c24d',72.06]];
  s.O=O.map((o,i)=>{const e=N('div','c card',`<div style="display:flex;align-items:center;gap:26px;padding:22px 40px;width:860px"><span class="em" style="font-size:84px">${o[0]}</span><span class="h" style="font-size:56px;color:${o[2]}">${o[1]}</span><span class="h" style="margin-left:auto;font-size:44px;color:#888">${'ABC'[i]}</span></div>`,el,`top:${780+i*190}px`);e._t=o[3];e._c=o[2];return e});
  s.cm=N('div','c card',`<div style="display:flex;align-items:center;gap:22px;padding:24px 38px"><span class="em" style="font-size:72px">💬</span><div class="h" style="font-size:56px">DIS-LE EN <span class="gold">COMMENTAIRE</span></div></div>`,el,'top:1390px');
  s.end=N('div','c',`${LOGO(600)}<div class="m" style="font-size:30px;margin-top:30px;color:#25D366">WHATSAPP · +33 7 51 23 78 53</div><div class="m" style="font-size:30px;margin-top:10px;color:#ff5c8a;text-transform:none">IG · @archangethestore_</div>`,el,'top:860px');
  sfx(67.83,'impact',.8);sfx(69.42,'pop',.9);O.forEach(o=>{sfx(o[3],'popup',.9)});sfx(73.02,'notif',.9);sfx(73.95,'boom',.9);sfx(73.99,'shine',.6);flash(73.95,.4);
},(t,s)=>{
  const ph=t<73.9?0:1;[s.t,s.q,...s.O,s.cm].forEach(e=>e.style.display=ph==0?'':'none');s.end.style.display=ph==1?'':'none';
  pop(s.t,t,67.83,{dy:-50,blur:12});pop(s.q,t,69.2,{from:2,blur:14});
  let cur=-1;s.O.forEach((e,i)=>{if(t>e._t)cur=i});
  s.O.forEach((e,i)=>{pop(e,t,e._t-.05,{dx:i%2?-400:400,blur:10});if(t>e._t+.4)T(e,{s:i==cur?1.05:.97,o:i==cur?1:.6});e.firstChild.style.boxShadow=i==cur?`0 0 0 4px ${e._c}`:'';e.firstChild.style.borderRadius='36px'});
  pop(s.cm,t,73.0,{from:2});pop(s.end,t,73.95,{from:.5,blur:18});
},{tr:'zoom',col:'#f4c24d',ch:'07 · À TOI'});
