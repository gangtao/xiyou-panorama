const {chromium}=require('/opt/node-tools/node_modules/playwright');const fs=require('fs');
(async()=>{
 const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist']});
 const W=+(process.env.W||1280),H=+(process.env.H||720);
 const p=await b.newPage({viewport:{width:W,height:H}});
 const errs=[];p.on('console',m=>{if(m.type()==='error'||(m.type()==='warning'&&!/GPU stall/.test(m.text())))errs.push(m.type()+': '+m.text())});p.on('pageerror',e=>errs.push('PAGEERR '+e.message+'\n'+(e.stack||'').split('\n').slice(0,4).join('\n')));
 await p.route('**/three.module.js',r=>r.fulfill({path:__dirname+'/vendor/package/build/three.module.js',contentType:'text/javascript'}));
 await p.goto('file://'+__dirname+'/index.html');
 await p.waitForFunction('window.__xyj&&window.__xyj.dbg.frames>2',{timeout:180000}).catch(e=>errs.push('TIMEOUT '+e.message));
 if(errs.length){console.log(errs.slice(0,12).join('\n'));await b.close();return;}
 await p.evaluate(()=>{document.getElementById('intro').classList.add('shut');if(!window.KEEPVIEW)document.getElementById('view').classList.add('shut')});
 const jobs=JSON.parse(process.argv[2]||'[]');fs.mkdirSync(__dirname+'/shots',{recursive:true});
 for(const j of jobs){
  await p.evaluate(j=>{const x=window.__xyj;x.dbg.pause=true;if(j.id){x.jump(j.id);if(j.bi!==undefined)x.seek(j.id,j.bi,j.u??.6);}else{x.goPlace(null);}if(j.v)Object.assign(x.V,j.v);if(j.dz)x.V.tz+=j.dz;if(j.dx)x.V.tx+=j.dx;x.dbg.frames=0;},j);
  if(!j.id)await p.waitForTimeout(100);
  await p.evaluate(j=>{const x=window.__xyj;if(!j.id&&!j.v){} if(j.v)Object.assign(x.V,j.v);},j);
  await p.waitForFunction('window.__xyj.dbg.frames>=3',{timeout:120000});
  await p.screenshot({path:__dirname+'/shots/'+j.out+'.jpg',type:'jpeg',quality:88,...(j.clip?{clip:j.clip}:{})});
 }
 console.log(errs.slice(0,12).join('\n')||'no errors');
 await b.close();
})();
