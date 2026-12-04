const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--allow-file-access-from-files']});const p=await b.newPage();
await p.goto('file://'+__dirname+'/index2.html');require('fs').writeFileSync('sfx.json',JSON.stringify(await p.evaluate(()=>SFXL.map(x=>[+O2N(x[0]).toFixed(3),x[1],x[2]]))));await b.close();})();
