/* ---------- path of the pilgrimage ---------- */
(function(){const pts=[];for(let i=9;i<PL.length;i++){if(sky(PL[i][3]))continue;pts.push(new T3.Vector3(PL[i][1],0,PL[i][2]));}
 const cv=new T3.CatmullRomCurve3(pts,false,'catmullrom',.5),n=900,P=[],I=[],C=[];
 for(let i=0;i<=n;i++){const p=cv.getPoint(i/n),t=cv.getTangent(i/n),nx=-t.z,nz=t.x,l=Math.hypot(nx,nz)||1;for(const s of[-1,1]){const x=p.x+nx/l*s*1.6,z=p.z+nz/l*s*1.6;P.push(x,TH(x,z)+.25,z);const k=.9+R(.1);C.push(.82*k,.72*k,.5*k);}if(i<n){const k=i*2;I.push(k,k+2,k+1,k+1,k+2,k+3);}}
 const g=new T3.BufferGeometry();g.setAttribute('position',new T3.Float32BufferAttribute(P,3));g.setAttribute('color',new T3.Float32BufferAttribute(C,3));g.setIndex(I);g.computeVertexNormals();
 scene.add(new T3.Mesh(g,new T3.MeshLambertMaterial({vertexColors:true,side:T3.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2})));
 /* scattered world trees */
 const tg=grp(scene);let n2=0;for(let i=0;i<2600&&n2<420;i++){const x=R(-640,320),z=R(-250,220),h=TH(x,z);if(h<3||h>30)continue;let ok=1;for(const p of PL)if(!sky(p[3])&&Math.hypot(x-p[1],z-p[2])<p[4]+6)ok=0;if(!ok)continue;tree(tg,x,z,R(1.6,3),['pine','round','pine','red'][i%4],h);n2++;}bake(tg);
 /* rainbow-ish cloud bridges between heavens */
 const hg=grp(scene),H=PL.filter(p=>sky(p[3])).sort((a,b)=>b[1]-a[1]);for(let i=0;i<H.length-1;i++){const a=H[i],b=H[i+1];for(let k=1;k<9;k++){const u=k/9;cloud(hg,lerp(a[1],b[1],u),lerp(a[3],b[3],u)-3+sin(u*PI)*4,lerp(a[2],b[2],u),5);}}
 for(const p of H)for(let k=0;k<5;k++)cloud(hg,p[1]+R(-40,40),p[3]-12-R(14),p[2]+R(-40,40),R(8,14));bake(hg);
})();
/* ---------- camera controls ---------- */
const C={tx:-60,ty:10,tz:10,d:980,p:.92,a:0},OV={tx:-60,ty:10,tz:10,d:980,p:.92,a:0};let TW=null;
function camApply(){C.p=clamp(C.p,.08,1.52);C.d=clamp(C.d,6,1800);const sp=sin(C.p);camera.position.set(C.tx+C.d*sp*sin(C.a),C.ty+C.d*cos(C.p),C.tz+C.d*sp*cos(C.a));camera.lookAt(C.tx,C.ty,C.tz);}
function flyTo(to,dur){TW={f:Object.assign({},C),t:to,u:0,dur:dur||1.8};let da=to.a-C.a;while(da>PI)da-=2*PI;while(da<-PI)da+=2*PI;TW.t=Object.assign({},to,{a:C.a+da});}
let CUR=null;
function goPlace(P,fast){CUR=P;const c=P.cam;flyTo({tx:P.x+(c.x||0),ty:P.y+c.y,tz:P.z+(c.z||0),d:c.d,p:c.p,a:c.a},fast?.01:1.8);P.restart();for(const b of document.querySelectorAll('#bar button'))b.classList.toggle('on',b.dataset.i==P.i);const b=document.querySelector('#bar button[data-i="'+P.i+'"]');if(b&&b.scrollIntoView)b.scrollIntoView({inline:'center',block:'nearest',behavior:'smooth'});}
function goOverview(){CUR=null;flyTo(OV);for(const b of document.querySelectorAll('#bar button'))b.classList.toggle('on',b.dataset.i=='-1');}
const cv=renderer.domElement,PT=new Map();let drag=0,lastPinch=0,lastMid=null,downAt=null;
function pan(dx,dy){const k=C.d*.0016,ca=cos(C.a),sa=sin(C.a);C.tx-=(dx*ca+dy*sa*cos(C.p))*k;C.tz-=(-dx*sa+dy*ca*cos(C.p))*k;C.ty+=dy*k*sin(C.p)*.6;C.ty=clamp(C.ty,-34,220);}
cv.addEventListener('contextmenu',e=>e.preventDefault());
cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);PT.set(e.pointerId,{x:e.clientX,y:e.clientY,b:e.button,sh:e.shiftKey});drag=0;downAt={x:e.clientX,y:e.clientY};lastPinch=0;lastMid=null;});
cv.addEventListener('pointermove',e=>{const p=PT.get(e.pointerId);if(!p){hover(e.clientX,e.clientY);return;}const dx=e.clientX-p.x,dy=e.clientY-p.y;p.x=e.clientX;p.y=e.clientY;drag+=abs(dx)+abs(dy);if(drag>4)TW=null;
 if(PT.size==1){if(p.b==2||p.sh)pan(dx,dy);else{C.a-=dx*.006;C.p-=dy*.005;}}
 else if(PT.size==2){const a=[...PT.values()],d=Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y),mx=(a[0].x+a[1].x)/2,my=(a[0].y+a[1].y)/2;if(lastPinch){C.d*=lastPinch/d;pan(mx-lastMid.x,my-lastMid.y);}lastPinch=d;lastMid={x:mx,y:my};}
 if(drag>4)hideTip();});
function pup(e){const p=PT.get(e.pointerId);PT.delete(e.pointerId);lastPinch=0;if(p&&drag<6&&e.type=='pointerup')click(e.clientX,e.clientY,e.pointerType);}
cv.addEventListener('pointerup',pup);cv.addEventListener('pointercancel',pup);
cv.addEventListener('wheel',e=>{e.preventDefault();TW=null;C.d*=Math.exp(e.deltaY*.0011);},{passive:false});
/* ---------- picking / tooltips ---------- */
const tip=document.getElementById('tip'),card=document.getElementById('card'),capEl=document.getElementById('cap');const _v=new T3.Vector3();
function pick(mx,my){let best=null,bd=1e9;const W=innerWidth,Hh=innerHeight;
 for(const P of PLACES){if(!P.act.visible)continue;for(const a of P.actors){if(!a.g.visible)continue;const f=a.f,h=f.h*a.sc*CS;_v.set(P.x+a.x,P.y+a.y+h*.55+(f.k=='h'?f.g.position.y:0),P.z+a.z);const dist=_v.distanceTo(camera.position);_v.project(camera);if(_v.z>1)continue;
   const sx=(_v.x+1)/2*W,sy=(1-_v.y)/2*Hh,rad=Math.max(9,h*.55/dist*Hh/(2*Math.tan(camera.fov*PI/360)));const d=Math.hypot(sx-mx,sy-my);if(d<rad&&d/rad+dist*.002<bd){bd=d/rad+dist*.002;best={a,sx,sy:sy-rad};}}}
 if(best)return best;
 for(const P of PLACES){_v.set(P.x,P.y+6,P.z);const dist=_v.distanceTo(camera.position);_v.project(camera);if(_v.z>1)continue;const sx=(_v.x+1)/2*W,sy=(1-_v.y)/2*Hh,rad=Math.max(16,P.R*.8/dist*Hh/(2*Math.tan(camera.fov*PI/360)));const d=Math.hypot(sx-mx,sy-my);if(d<rad&&d<bd){bd=d;best={P,sx,sy};}}
 return best;}
function showTip(t,x,y,cls){tip.textContent=t;tip.className=cls||'';tip.style.display='block';tip.style.left=clamp(x,50,innerWidth-50)+'px';tip.style.top=Math.max(34,y-10)+'px';}
function hideTip(){tip.style.display='none';}
function hover(x,y){const h=pick(x,y);if(!h){hideTip();cv.style.cursor='grab';return;}cv.style.cursor='pointer';if(h.a)showTip(h.a.name,x,y-14);else showTip(h.P.name,x,y-14,'pl');}
function descOf(a){return a.desc||DESC[a.name]||DESC[a.name.replace(/[·（(].*$/,'')]||('《西游记》“'+a.P.name+'”一节中登场的'+a.name+'。');}
function click(x,y,type){const h=pick(x,y);if(!h){card.style.display='none';hideTip();return;}
 if(h.a){card.querySelector('h3').textContent=h.a.name;card.querySelector('p').textContent=descOf(h.a);card.querySelector('small').textContent='出场：'+h.a.P.name;card.style.display='block';showTip(h.a.name,x,y-14);}
 else if(type=='mouse'||tip.textContent==h.P.name&&tip.style.display=='block'){goPlace(h.P);hideTip();}else showTip(h.P.name,x,y-14,'pl');}
card.querySelector('button').onclick=()=>card.style.display='none';
/* ---------- bottom bar / intro ---------- */
(function(){const bar=document.getElementById('bar');const mk=(t,i,fn)=>{const b=document.createElement('button');b.textContent=t;b.dataset.i=i;b.onclick=fn;bar.appendChild(b);return b;};
 mk('全景',-1,goOverview).classList.add('on');PLACES.forEach((P,k)=>mk((k+1)+' '+P.name,P.i,()=>goPlace(P)));
 bar.addEventListener('wheel',e=>{bar.scrollLeft+=e.deltaY+e.deltaX;e.preventDefault();},{passive:false});
 const intro=document.getElementById('intro'),tg=document.getElementById('itog');let col=false;try{col=localStorage.getItem('xyj_intro')=='1';}catch(e){}
 const ap=()=>{intro.classList.toggle('col',col);tg.textContent=col?'展开':'收起';};ap();tg.onclick=()=>{col=!col;try{localStorage.setItem('xyj_intro',col?'1':'0');}catch(e){}ap();};
 document.getElementById('cnt').textContent='全图共 '+PLACES.length+' 处地方、'+ACTORS.length+' 个会动的人物与神兽。';})();
/* ---------- main loop ---------- */
function resize(){renderer.setSize(innerWidth,innerHeight);camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();}addEventListener('resize',resize);resize();camApply();
let T=0,last=performance.now(),capT='';
function frame(now){let dt=Math.min(.05,(now-last)/1000);last=now;if(window.__dt)dt=window.__dt;T+=dt;
 if(TW){TW.u+=dt/TW.dur;const u=TW.u>=1?1:TW.u,e=u*u*(3-2*u);for(const k in TW.t)C[k]=lerp(TW.f[k],TW.t[k],e);if(k_arc(TW))C.ty+=0;if(u>=1)TW=null;}
 camApply();
 for(const P of PLACES){const d=Math.hypot(camera.position.x-P.x,camera.position.y-P.y,camera.position.z-P.z);const vis=d<330;P.act.visible=vis;if(!vis)continue;runStory(P,dt);for(const a of P.actors)if(a.g.visible)a.update(dt,T);P.tick&&P.tick(T,dt);}
 for(const p of PUFFS){if(!p.m.visible)continue;p.t+=dt/p.l;if(p.t>=1){p.m.visible=false;continue;}const s=p.s*(1+p.t*2.2);p.m.scale.setScalar(s);p.m.material.opacity=.75*(1-p.t);p.m.position.x+=p.v[0]*dt;p.m.position.y+=p.v[1]*dt;p.m.position.z+=p.v[2]*dt;}
 for(const f of FLAMES){const s=f.userData.s,k=T*9+f.userData.ph;f.scale.set(s*(1+sin(k*1.3)*.12),s*(1+sin(k)*.25),s*(1+cos(k*1.1)*.12));f.rotation.y=k*.3;}
 for(const m of FOAM){const k=1+sin(T*3+m.userData.foam)*.35;m.scale.x=m.scale.z=k*1.1;}
 for(const r of RAINS)if(r.visible){r.position.y-=dt*45;if(r.position.y<-r.userData.h*.5)r.position.y+=r.userData.h*.5;}
 for(const s of SWIRLS)if(s.visible)s.rotation.y-=dt*4;
 TEXFALL.offset.y=T*.9;TEXWALL.offset.y=T*.35;TEXCAU.offset.set(T*.03,sin(T*.4)*.05);
 let cp='';if(CUR&&(TW||Math.hypot(C.tx-CUR.x,C.tz-CUR.z)<CUR.R*2.2)&&CUR.si>=0){cp='【'+CUR.name+'】'+CUR.story[CUR.si][1];}
 else{let b=null,bd=70;for(const P of PLACES){const d=Math.hypot(C.tx-P.x,C.ty-P.y,C.tz-P.z);if(d<bd&&C.d<200){bd=d;b=P;}}if(b&&b.si>=0)cp='【'+b.name+'】'+b.story[b.si][1];}
 if(cp!=capT){capT=cp;capEl.textContent=cp;capEl.style.display=cp?'block':'none';}
 renderer.render(scene,camera);requestAnimationFrame(frame);}
function k_arc(){return false;}
window.XYJ={PLACES,ACTORS,C,goPlace,goOverview,seek(i,s,t){const P=PLACES[i];goPlace(P,1);let n=0;while(n++<30000){runStory(P,.04);for(const a of P.actors)a.update(.04,T+=.04);P.tick&&P.tick(T,.04);if(P.si==s&&P.st>=(t||0))break;}return P.story[P.si][1];},info(){return renderer.info.render;}};
requestAnimationFrame(frame);
