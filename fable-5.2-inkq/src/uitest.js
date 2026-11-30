const {chromium}=require('/opt/node-tools/node_modules/playwright');
(async()=>{
 const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist']});
 const W=+(process.env.W||1280),H=+(process.env.H||720);
 const p=await b.newPage({viewport:{width:W,height:H},hasTouch:W<600,isMobile:W<600});
 const errs=[];p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});p.on('pageerror',e=>errs.push('PAGEERR '+e.message));
 await p.route('**/three.module.js',r=>r.fulfill({path:__dirname+'/vendor/package/build/three.module.js',contentType:'text/javascript'}));
 await p.goto('file://'+__dirname+'/index.html');
 await p.waitForFunction('window.__xyj&&window.__xyj.dbg.frames>2',{timeout:180000});
 await p.screenshot({path:__dirname+'/shots/ui0_'+W+'.jpg',type:'jpeg',quality:85});
 const info=await p.evaluate(()=>{const x=window.__xyj;return {places:x.PLACES.length,actors:x.PLACES.reduce((s,P)=>s+P.list.length,0),bar:[...document.querySelectorAll('#strip *')].map(e=>e.textContent).join('|').slice(0,80)}});
 console.log(JSON.stringify(info));
 if(W>=600){
  // click bar item 长安
  await p.evaluate(()=>{[...document.querySelectorAll('#strip *')].find(e=>e.textContent==='花果山').click()});
  await p.waitForTimeout(15000);
  let found=null;
  const pts=await p.evaluate(()=>{const x=window.__xyj;const P=x.PL.hgs;return P.list.filter(a=>a.root.visible).map(a=>{const v=a.root.getWorldPosition(a.root.position.clone());v.y+=1.1*a.root.scale.x;v.project(x.cam);return [(v.x+1)/2*innerWidth,(1-v.y)/2*innerHeight,a.sp.n]})});
  for(const q of pts){if(q[0]<60||q[0]>1200||q[1]<60||q[1]>640)continue;await p.mouse.move(q[0],q[1]);await p.waitForTimeout(1200);await p.mouse.move(q[0]+1,q[1]);await p.waitForTimeout(800);const t=await p.evaluate(()=>{const e=document.getElementById('tip');return e.className+':'+e.textContent});if(/show/.test(t)){found=[q[0],q[1],t,q[2]];break;}}
  console.log('hover',JSON.stringify(found));
  if(found){await p.mouse.click(found[0],found[1]);await p.waitForTimeout(1500);console.log('card',await p.evaluate(()=>document.getElementById('card').className+':'+document.getElementById('card').innerText.slice(0,80)));await p.screenshot({path:__dirname+'/shots/ui_card.jpg',type:'jpeg',quality:85});}
  await p.mouse.move(640,300);await p.mouse.wheel(0,3000);await p.waitForTimeout(3000);await p.mouse.wheel(0,30000);await p.waitForTimeout(4000);
  console.log('dist after wheel out',await p.evaluate(()=>window.__xyj.V.dist));
  await p.keyboard.press('ArrowLeft');await p.keyboard.press('ArrowUp');
  await p.mouse.move(640,300);await p.mouse.down();await p.mouse.move(700,340,{steps:4});await p.mouse.up();
  await p.mouse.down({button:'right'});await p.mouse.move(760,340,{steps:4});await p.mouse.up({button:'right'});
  await p.waitForTimeout(2000);
 } else {
  await p.evaluate(()=>{[...document.querySelectorAll('#strip *')].find(e=>e.textContent==='高老庄').click()});
  await p.waitForTimeout(30000);
  await p.screenshot({path:__dirname+'/shots/ui1_'+W+'.jpg',type:'jpeg',quality:85});
 }
 console.log(errs.join('\n')||'no errors');await b.close();
})();
