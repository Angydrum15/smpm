const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--allow-file-access-from-files']});const p=await b.newPage({viewport:{width:1080,height:1920}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()=='error')errs.push(m.text())});
await p.goto('file://'+__dirname+'/index2.html');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(300);
const ts=process.argv.slice(2).map(Number);
for(const t of ts){await p.evaluate(t=>render(t),t);await p.screenshot({path:`snap/s_${t.toFixed(2)}.jpg`,type:'jpeg',quality:80});}
console.log(errs.join('\n'));await b.close();})();
