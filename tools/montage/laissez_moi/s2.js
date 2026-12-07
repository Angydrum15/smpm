
// 16. ON VOUS PROPOSE AUSSI : PLAYSTATION, ROBLOX, XBOX
scene(39.3,45.15,(el,s)=>{s.bg=['s16',139];
  s.t=N('div','c h',`ON VOUS PROPOSE<br><span class="gold">ÉGALEMENT</span>`,el,'top:380px;font-size:96px;line-height:1');
  s.pad=N('div','c em','🎮',el,'top:640px;font-size:150px');
  const back=`<div class="bk" style="position:absolute;inset:0;border-radius:26px;background:linear-gradient(135deg,#2a2a36,#121218);border:3px solid rgba(255,255,255,.18);display:flex;align-items:center;justify-content:center;backface-visibility:hidden"><div class="h" style="font-size:120px;color:#f4c24d">?</div></div>`;
  const rbx=`<div style="width:100%;height:100%;border-radius:26px;background:linear-gradient(160deg,#2a2f3a,#0d0f14);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:24px;border:3px solid rgba(255,255,255,.22)">${RBX(130)}<div class="h" style="font-size:52px">ROBLOX</div><div class="m" style="font-size:22px;color:#c9a7ff">carte cadeau</div></div>`;
  const F=[[`<img src="img/ps.jpg" style="width:100%;height:100%;object-fit:cover;border-radius:26px">`,42.18,'PLAYSTATION','#5aa9ff'],[rbx,43.15,'ROBLOX','#f4c24d'],[`<div style="width:100%;height:100%;border-radius:26px;background:#107c10;display:flex;align-items:center;justify-content:center"><img src="img/xbox.png" style="width:86%;border-radius:12px"></div>`,43.80,'XBOX','#2bd97c']];
  s.C=F.map((f,i)=>{const e=N('div','c',`<div class="fl" style="position:relative;width:290px;height:420px;transform-style:preserve-3d"><div class="fr" style="position:absolute;inset:0;transform:rotateY(180deg);backface-visibility:hidden;box-shadow:0 30px 70px rgba(0,0,0,.6);border-radius:26px">${f[0]}</div>${back}</div><div class="h lb" style="font-size:40px;margin-top:22px;color:${f[3]};opacity:0">${f[2]}</div>`,el,`top:1080px;left:${200+i*340}px`);e._t=f[1];return e});
  s.more=N('div','tag c',`+ BIEN D'AUTRES`,el,'top:1480px;background:#f4c24d;color:#111');
  sfx(39.36,'whoosh',.6);[39.7,39.85,40.0].forEach(x=>sfx(x,'flip',.6));F.forEach(f=>{sfx(f[1]-.04,'flip',.9);sfx(f[1],'pop2',.9)});sfx(41.4,'riser',.5);sfx(42.18,'boom',.8);flash(42.18,.25);sfx(44.26,'pop',.9);
},(t,s)=>{
  pop(s.t,t,39.38,{dy:-60,blur:12});pop(s.pad,t,39.5,{from:0,r:-30});if(t>39.9)T(s.pad,{y:Math.sin(t*5)*12,r:Math.sin(t*3)*8,o:1});
  s.C.forEach((e,i)=>{pop(e,t,39.7+i*.15,{from:.3,dy:300,r:(i-1)*-10});if(t>40.3)T(e,{r:(i-1)*6,y:Math.sin(t*2+i)*8,o:1,s:t>e._t?1.04:1});
    const k=oC(P(t,e._t-.05,.35));e.querySelector('.fl').style.transform=`rotateY(${k*180}deg)`;e.querySelector('.lb').style.opacity=k});
  pop(s.more,t,44.24,{from:2});
},{tr:'up',col:'#5aa9ff',ch:'06 · LE CATALOGUE'});

// 17. PARLEZ À VOTRE SŒUR — TAGUEZ-LA — FIN
scene(45.15,48.6,(el,s)=>{
  s.t=N('div','c h',`LES GABONAIS,<br>PARLEZ À VOTRE <span class="rose">SŒUR</span> <span class="em">👀</span>`,el,'top:430px;font-size:76px;line-height:1.05');
  s.cm=N('div','c card',`<div style="width:900px;padding:30px 36px;text-align:left;white-space:normal"><div class="m" style="font-size:24px;color:#888">COMMENTAIRES</div>
    <div style="display:flex;align-items:center;gap:20px;margin-top:22px"><div style="width:90px;height:90px;border-radius:50%;background:#2a2a33;display:flex;align-items:flex-end;justify-content:center;overflow:hidden">${SIL(76,'#4a4a56','#4a4a56')}</div>
    <div style="flex:1;background:rgba(255,255,255,.08);border-radius:40px;padding:20px 28px;font-weight:800;font-size:46px"><span class="ty" style="color:#5aa9ff"></span><span class="cu" style="color:#5aa9ff">|</span></div></div></div>`,el,'top:880px');
  s.tag=N('div','c card',`<div style="display:flex;align-items:center;gap:22px;padding:26px 38px"><span class="em" style="font-size:72px">💬</span><div class="h" style="font-size:58px">TAGUE-LA EN <span class="blue">COMMENTAIRE</span></div></div>`,el,'top:1140px');
  s.end=N('div','c',`${LOGO(600)}<div class="m" style="font-size:30px;margin-top:30px;color:#25D366">WHATSAPP · +33 7 51 23 78 53</div><div class="m" style="font-size:30px;margin-top:10px;color:#ff5c8a;text-transform:none">IG · @archangethestore_</div>`,el,'top:860px');
  sfx(45.18,'impact',.7);sfx(46.05,'popup',.8);for(let i=0;i<6;i++)sfx(46.15+i*.07,'key',.4);sfx(46.4,'notif',.9);sfx(47.25,'boom',.9);sfx(47.29,'shine',.6);flash(47.25,.4);
},(t,s)=>{
  const ph=t<47.2?0:1;[s.t,s.cm,s.tag].forEach(e=>e.style.display=ph==0?'':'none');s.end.style.display=ph==1?'':'none';
  pop(s.t,t,45.2,{dy:-50,blur:12});pop(s.cm,t,45.9,{dy:120,from:.9});const tx='@ta_sœur 👀';s.cm.querySelector('.ty').textContent=tx.slice(0,Math.floor(clamp((t-46.13)/.45)*tx.length));
  s.cm.querySelector('.cu').style.opacity=Math.floor(t*3)%2;pop(s.tag,t,46.38,{from:2});pop(s.end,t,47.25,{from:.5,blur:18});
},{tr:'zoom',col:'#ff5c8a',ch:'07 · À VOUS'});
