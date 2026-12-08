// 17. ET TOI ? DONNE-NOUS TON EXPÉRIENCE — FIN
scene(73.62,80.0,(el,s)=>{
  s.t=N('div','c h',`ET TOI ? <span class="em">🩴</span>`,el,'top:420px;font-size:130px');
  s.q=N('div','c h',`DONNE-NOUS TON<br><span class="gold">EXPÉRIENCE</span>`,el,'top:640px;font-size:92px;line-height:1.02');
  s.cm=N('div','c card',`<div style="width:900px;padding:30px 36px;text-align:left;white-space:normal"><div class="m" style="font-size:24px;color:#888">COMMENTAIRES</div>
    <div style="display:flex;align-items:center;gap:20px;margin-top:22px"><div style="width:90px;height:90px;border-radius:50%;background:#2a2a33;display:flex;align-items:center;justify-content:center;font-size:50px">👤</div>
    <div style="flex:1;background:rgba(255,255,255,.08);border-radius:40px;padding:20px 28px;font-weight:800;font-size:42px"><span class="ty" style="color:#5aa9ff"></span><span class="cu" style="color:#5aa9ff">|</span></div></div></div>`,el,'top:960px');
  s.tag=N('div','c card',`<div style="display:flex;align-items:center;gap:22px;padding:26px 38px"><span class="em" style="font-size:72px">💬</span><div class="h" style="font-size:52px">RACONTE-NOUS EN <span class="gold">COMMENTAIRE</span></div></div>`,el,'top:1220px');
  s.end=N('div','c',`${LOGO(600)}<div class="m" style="font-size:30px;margin-top:30px;color:#25D366">WHATSAPP · +33 7 51 23 78 53</div><div class="m" style="font-size:30px;margin-top:10px;color:#ff5c8a;text-transform:none">IG · @archangethestore_</div>`,el,'top:860px');
  sfx(73.68,'impact',.8);sfx(75.04,'pop',.9);sfx(75.6,'popup',.9);for(let i=0;i<10;i++)sfx(75.7+i*.08,'key',.35);sfx(76.12,'notif',.9);sfx(78.5,'boom',.9);sfx(78.54,'shine',.6);flash(78.5,.4);
},(t,s)=>{
  const ph=t<78.45?0:1;[s.t,s.q,s.cm,s.tag].forEach(e=>e.style.display=ph==0?'':'none');s.end.style.display=ph==1?'':'none';
  pop(s.t,t,73.7,{from:2,blur:14});pop(s.q,t,75.0,{dy:50,blur:12});pop(s.cm,t,75.55,{dy:120,from:.9});const tx='La sandale de maman 🩴😭';s.cm.querySelector('.ty').textContent=tx.slice(0,Math.floor(clamp((t-75.7)/.8)*tx.length));s.cm.querySelector('.cu').style.opacity=Math.floor(t*3)%2;
  pop(s.tag,t,76.1,{from:2});pop(s.end,t,78.5,{from:.5,blur:18});
},{tr:'zoom',col:'#f4c24d',ch:'08 · À TOI'});
