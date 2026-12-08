
// 25. ET TOI, TON PIRE RETARD ? — TAGUE — FIN
scene(76.7,84.0,(el,s)=>{
  s.t=N('div','c h',`ET TOI ? TON PIRE<br><span class="red">RETARD</span> <span class="em">⏱</span>`,el,'top:430px;font-size:88px;line-height:1.02');
  s.n=N('div','c h',`<span class="nv" style="font-family:JB;color:#ff3b3b">?H??</span>`,el,'top:740px;font-size:170px');
  s.cm=N('div','c card',`<div style="width:900px;padding:30px 36px;text-align:left;white-space:normal"><div class="m" style="font-size:24px;color:#888">COMMENTAIRES</div>
    <div style="display:flex;align-items:center;gap:20px;margin-top:22px"><div style="width:90px;height:90px;border-radius:50%;background:#2a2a33;display:flex;align-items:center;justify-content:center;font-size:50px">🕐</div>
    <div style="flex:1;background:rgba(255,255,255,.08);border-radius:40px;padding:20px 28px;font-weight:800;font-size:44px"><span class="ty" style="color:#5aa9ff"></span><span class="cu" style="color:#5aa9ff">|</span></div></div></div>`,el,'top:1040px');
  s.tag=N('div','c card',`<div style="display:flex;align-items:center;gap:22px;padding:26px 38px"><span class="em" style="font-size:72px">💬</span><div class="h" style="font-size:52px">TAGUE CELUI QUI EST <span class="red">TOUJOURS EN RETARD</span></div></div>`,el,'top:1290px');
  s.end=N('div','c',`${LOGO(600)}<div class="m" style="font-size:30px;margin-top:30px;color:#25D366">WHATSAPP · +33 7 51 23 78 53</div><div class="m" style="font-size:30px;margin-top:10px;color:#ff5c8a;text-transform:none">IG · @archangethestore_</div>`,el,'top:860px');
  sfx(76.77,'impact',.8);for(let i=0;i<10;i++)sfx(77.7+i*.11,'tick',.45);sfx(78.81,'pop',.9);sfx(79.93,'popup',.9);for(let i=0;i<8;i++)sfx(80.0+i*.07,'key',.35);sfx(80.6,'notif',.9);sfx(82.45,'boom',.9);sfx(82.49,'shine',.6);flash(82.45,.4);
},(t,s)=>{
  const ph=t<82.4?0:1;[s.t,s.n,s.cm,s.tag].forEach(e=>e.style.display=ph==0?'':'none');s.end.style.display=ph==1?'':'none';
  pop(s.t,t,76.75,{dy:-50,blur:12});pop(s.n,t,77.6,{from:.4});const nv=s.n.querySelector('.nv');nv.textContent=t>77.7&&t<78.8?`${1+Math.floor((t*13)%9)}H${String(Math.floor((t*170)%60)).padStart(2,'0')}`:'?H??';
  pop(s.cm,t,79.9,{dy:120,from:.9});const tx='@toujours_en_retard 😤';s.cm.querySelector('.ty').textContent=tx.slice(0,Math.floor(clamp((t-80.0)/.6)*tx.length));s.cm.querySelector('.cu').style.opacity=Math.floor(t*3)%2;
  pop(s.tag,t,80.4,{from:2});pop(s.end,t,82.45,{from:.5,blur:18});
},{tr:'zoom',col:'#ff3b3b',ch:'09 · À TOI'});
