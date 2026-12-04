// ---------- shared drawings ----------
const ico=(n,s,c='#fff')=>`<svg viewBox="0 0 24 24" width="${s}" height="${s}"><path d="${IC[n]}" fill="${c}"/></svg>`;
const GAB=[[9.6,1.0],[11.33,1.0],[11.33,2.17],[12.3,2.3],[13.29,2.16],[13.2,1.4],[14.0,1.4],[14.48,0.9],[13.9,0.1],[14.3,-0.5],[14.5,-1.4],[14.2,-2.0],[13.6,-2.4],[13.0,-2.2],[12.5,-2.4],[12.0,-2.1],[11.7,-2.9],[11.6,-3.3],[11.1,-3.98],[10.0,-3.0],[9.3,-2.2],[8.8,-1.1],[8.7,-0.65],[9.3,0.0],[9.45,0.4],[9.6,1.0]];
const gabD=GAB.map((p,i)=>(i?'L':'M')+((p[0]-8.5)*100).toFixed(1)+' '+((2.5-p[1])*100).toFixed(1)).join(' ')+'Z';
const LBV=[(9.45-8.5)*100,(2.5-0.39)*100];
function gabonSVG(w,stroke='#f4c24d'){return `<svg viewBox="150 0 650 680" width="${w}" style="margin-left:-${w*.0}px"><defs><linearGradient id="gf" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2bd97c" stop-opacity=".35"/><stop offset=".5" stop-color="#f4c24d" stop-opacity=".3"/><stop offset="1" stop-color="#3a7bff" stop-opacity=".35"/></linearGradient></defs>
<path class="gfill" d="${gabD}" fill="url(#gf)"/><path class="gline" d="${gabD}" fill="none" stroke="${stroke}" stroke-width="7" stroke-linejoin="round" pathLength="1000" stroke-dasharray="1000" style="filter:drop-shadow(0 0 14px ${stroke})"/>
<g class="pin" transform="translate(${LBV[0]},${LBV[1]})"><circle r="16" fill="#ff5c8a"/><circle class="ring" r="16" fill="none" stroke="#ff5c8a" stroke-width="4"/></g></svg>`}
function LOGO(w){return `<img src="a/logo.png" style="width:${w}px;display:block">`}
function envSVG(w,col='#f4c24d'){return `<svg viewBox="-160 -110 320 220" width="${w}"><rect class="ebody" x="-150" y="-100" width="300" height="200" rx="18" fill="#1c1a14" stroke="${col}" stroke-width="7"/>
<path d="M-150 100 L0 -5 L150 100" fill="none" stroke="${col}" stroke-width="6" opacity=".6"/>
<g class="flap"><path d="M-150 -100 L0 20 L150 -100 Z" fill="#2a2618" stroke="${col}" stroke-width="7" stroke-linejoin="round"/></g>
<circle cx="0" cy="12" r="20" fill="${col}"/><text x="0" y="22" text-anchor="middle" font-family="IT" font-weight="900" font-size="28" fill="#1c1a14">F</text></svg>`}
function bill(w,col='#2bd97c'){return `<div style="width:${w}px;height:${w*.5}px;border-radius:14px;background:linear-gradient(135deg,${col},#0f6b3c);border:3px solid rgba(255,255,255,.5);display:flex;align-items:center;justify-content:center;font-family:JB;font-weight:700;font-size:${w*.17}px;color:#eafff2;box-shadow:0 10px 30px rgba(0,0,0,.5)">10 000 F</div>`}
function appleCard(w){return `<div style="width:${w}px;height:${w*1.483}px;position:relative;border-radius:${w*.03}px;overflow:hidden;box-shadow:0 30px 90px rgba(0,0,0,.65)"><img src="a/applecard.png" style="width:100%;display:block"><div style="position:absolute;inset:0;background:linear-gradient(115deg,transparent 30%,rgba(255,255,255,.55) 45%,transparent 60%);transform:translateX(var(--sh,-120%))"></div></div>`}
function phone(w,h,inner){return `<div style="width:${w}px;height:${h}px;border-radius:${w*.13}px;background:#0d0d12;border:10px solid #2a2a33;box-shadow:0 40px 100px rgba(0,0,0,.7),0 0 0 2px #444 inset;position:relative;overflow:hidden">
<div style="position:absolute;left:50%;top:18px;width:${w*.3}px;height:34px;border-radius:20px;background:#000;transform:translateX(-50%);z-index:5"></div>${inner}</div>`}
const lbl=(txt,cls='',fs=90)=>`<div class="h ${cls}" style="font-size:${fs}px">${txt}</div>`;
function typeText(e,t,t0,t1,full){const n=Math.floor(clamp((t-t0)/(t1-t0))*full.length);e.textContent=full.slice(0,n);}

