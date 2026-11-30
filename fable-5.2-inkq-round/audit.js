const {chromium}=require('/opt/node-tools/node_modules/playwright');const fs=require('fs');
(async()=>{
 const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist']});
 const p=await b.newPage({viewport:{width:640,height:360}});
 const errs=[];p.on('console',m=>{if(/clearDecor/.test(m.text()))console.log(m.text())});p.on('pageerror',e=>errs.push('PAGEERR '+e.message+'\n'+e.stack));
 await p.route('**/three.module.js',r=>r.fulfill({path:__dirname+'/vendor/package/build/three.module.js',contentType:'text/javascript'}));
 await p.goto('file://'+__dirname+'/index.html?audit');
 await p.waitForFunction('window.__xyj&&window.__xyj.dbg.frames>2',{timeout:240000}).catch(e=>errs.push('TIMEOUT'));
 if(errs.length){console.log(errs.join('\n'));await b.close();return;}
 const ids=process.argv[2]?JSON.parse(process.argv[2]):null;
 const r=await p.evaluate(ids=>{window.__xyj.dbg.pause=true;return window.__xyj.audit(ids?{ids}:{})},ids);
 fs.writeFileSync(__dirname+'/audit-'+(process.argv[3]||'all')+'.json',JSON.stringify(r,null,1));
 for(const P of r){const it=P.items.filter(e=>e.frac>=.03);console.log(`== ${P.id} ${P.name} samples=${P.samples} issues=${it.length}`);for(const e of it.slice(0,14))console.log(`  ${e.type} ${e.actor}(${e.name}) frac=${e.frac} beats=${e.beats} ${e.piece?JSON.stringify(e.piece):''} ${JSON.stringify(e.ex)}`);}
 console.log(errs.join('\n'));await b.close();
})();
