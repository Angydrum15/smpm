const {chromium}=require('playwright');
const [,,from,to,dir]=process.argv;
(async()=>{const b=await chromium.launch({args:['--allow-file-access-from-files']});const p=await b.newPage({viewport:{width:1080,height:1920}});
p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file://'+__dirname+'/index2.html');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(500);
for(let f=+from;f<+to;f++){await p.evaluate(async t=>{await render(t)},f/30);await p.screenshot({path:`${dir}/f${String(f).padStart(5,'0')}.jpg`,type:'jpeg',quality:93});}
await b.close();})();
