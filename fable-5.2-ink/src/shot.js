const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const V='/home/user/fable-ink/vendor/package';
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist','--enable-unsafe-swiftshader']});
const W=+(process.env.W||1280),H=+(process.env.H||720);
const pg=await b.newPage({viewport:{width:W,height:H}});const errs=[];
pg.on('pageerror',e=>{errs.push('PAGEERR '+e.message+'\n'+(e.stack||'').split('\n').slice(0,4).join('\n'))});pg.on('console',m=>{if(m.type()==='error'||m.type()==='warning')errs.push(m.type()+': '+m.text())});
await pg.route('https://cdn.jsdelivr.net/npm/three@0.160.0/**',r=>{const u=new URL(r.request().url());const f=path.join(V,u.pathname.replace('/npm/three@0.160.0/',''));r.fulfill({body:fs.readFileSync(f),contentType:'application/javascript'})});
const t0=Date.now();await pg.goto('file:///home/user/fable-ink/index.html');
try{await pg.waitForFunction('window.XYJ',{timeout:180000})}catch(e){console.log('no XYJ');console.log(errs.join('\n'));await b.close();return}
console.log('loaded in',Date.now()-t0,'ms');
await pg.evaluate(()=>{window.__fold=()=>{const i=document.getElementById('intro');if(!i.classList.contains('closed'))i.querySelector('h2').click()}});
const shots=JSON.parse(fs.readFileSync(process.argv[2]||'/home/user/fable-ink/shots.json'));
for(const s of shots){try{await pg.evaluate(s=>{const X=window.XYJ;X.renderer.setAnimationLoop(null);X.pause(false);if(s.fold)window.__fold();
  if(s.place){const p=X.PLACES.find(q=>q.name===s.place);X.flyTo(p,true);if(s.seek!==undefined)X.seek(s.place,s.seek,s.fr??.6);if(s.view)X.view(s.place,...s.view);if(s.face)X.face(s.place,...s.face)}
  else if(s.cam){X.camera.position.set(...s.cam);X.controls.target.set(...s.tgt);}
  for(let i=0;i<(s.frames||3);i++)X.frame(.03);X.frame(0)},s);
 await pg.screenshot({path:'/home/user/fable-ink/shots/'+s.name+'.png'});console.log('shot',s.name)}catch(e){console.log('ERR',s.name,e.message.slice(0,300))}}
console.log(JSON.stringify(await pg.evaluate(()=>window.XYJ.stats())));
console.log(errs.length?errs.slice(0,15).join('\n'):'NO ERRORS');await b.close()})();
