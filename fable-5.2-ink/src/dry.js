const {chromium}=require('playwright');const fs=require('fs'),path=require('path');const V='/home/user/fable-ink/vendor/package';
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist']});const pg=await b.newPage({viewport:{width:640,height:360}});const errs=[];
pg.on('pageerror',e=>errs.push('PAGEERR '+e.message+(e.stack||'').split('\n').slice(0,3).join(' | ')));pg.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await pg.route('https://cdn.jsdelivr.net/npm/three@0.160.0/**',r=>{const u=new URL(r.request().url());r.fulfill({body:fs.readFileSync(path.join(V,u.pathname.replace('/npm/three@0.160.0/',''))),contentType:'application/javascript'})});
await pg.goto('file:///home/user/fable-ink/index.html');await pg.waitForFunction('window.XYJ',{timeout:180000});
const res=await pg.evaluate(()=>{const X=window.XYJ;X.renderer.setAnimationLoop(null);const out=[];let T=1000;for(const p of X.PLACES){p.si=-1;let loops=0,steps=new Set();try{for(let i=0;i<6000;i++){const before=p.si;X.__run(p,T+=.05,.05);steps.add(p.si);if(before>0&&p.si===-1){loops++;if(loops>=2)break}}}catch(e){out.push(p.name+' step '+p.si+': '+e.message+' @ '+(e.stack||'').split('\n')[1])}
 let dur=p.story.reduce((s,q)=>s+q[0],0);out.push('ok '+p.name+' actors='+p.actors.length+' steps='+p.story.length+' dur='+dur.toFixed(0)+'s loops='+loops)}return out});
console.log(res.join('\n'));console.log(errs.join('\n')||'NO PAGE ERRORS');await b.close()})();
