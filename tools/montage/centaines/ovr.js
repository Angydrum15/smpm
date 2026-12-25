const {chromium}=require('playwright');
let [,,mode,a,b,dir,dsf]=process.argv;if(mode==='list'){dsf=dir;dir=b}
(async()=>{const br=await chromium.launch({args:['--allow-file-access-from-files']});
const p=await br.newPage({viewport:{width:1080,height:1920},deviceScaleFactor:+(dsf||1)});
p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>{if(m.type()==='error')console.log('CERR',m.text())});
await p.goto('file://'+__dirname+'/ov.html');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(400);
if(mode==='sfx'){require('fs').writeFileSync('sfx.json',JSON.stringify(await p.evaluate(()=>SFXL)));await br.close();return}
const ts=mode==='list'?a.split(',').map(Number):null;
const list=ts||Array.from({length:+b-+a},(_,i)=>(+a+i)/30);
for(let i=0;i<list.length;i++){const t=list[i];await p.evaluate(t=>render(t),t);
 const name=ts?`s_${t.toFixed(2)}.png`:`o${String(+a+i).padStart(5,'0')}.png`;
 await p.screenshot({path:`${dir}/${name}`,omitBackground:true});}
await br.close();})();
