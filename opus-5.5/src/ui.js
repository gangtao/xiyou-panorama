/* ---------- 合并静态零件 ---------- */
actors.forEach(function(a){a.g.userData.dyn=true;});dragons.forEach(function(d){d.g.userData.dyn=true;});birds.forEach(function(b){b.g.userData.dyn=true;});swimmers.forEach(function(s){s.g.userData.dyn=true;});tornados.forEach(function(t){t.g.userData.dyn=true;});wobble.forEach(function(w){w.g.userData.dyn=true;});
PLACES.forEach(function(p){bake(p.zone);});bake(bridgeG);bake(SKY);
/* ---------- 镜头 ---------- */
var W=1,H_=1,tx=-10,ty=8,tz=-20,yaw=0,el=.56,dist=560,gx=tx,gy=ty,gz=tz,gyaw=yaw,gel=el,gdist=dist,DMIN=8,DMAX=1600,follow=null,tour=false,tourI=0,tourT=0,showNames=true;
var OVER={x:-10,y:8,z:-30,dist:600,el:.58,yaw:0};
function flyTo(P){activeP=P.zone?P:null;if(P.story)P.story.off=P.story.T-time%P.story.T;follow=null;gx=P.x;gy=P.ty;gz=P.z;gdist=P.story?P.dist*.86:P.dist;gel=P.el;gyaw=P.yaw;}
function overview(){flyTo({x:OVER.x,ty:OVER.y,z:OVER.z,dist:OVER.dist*Math.max(1,1.25/max(.5,cam.aspect)),el:OVER.el,yaw:OVER.yaw});}
var capT=document.getElementById('capT'),capD=document.getElementById('capD'),capE=document.getElementById('cap'),navE=document.getElementById('nav'),infoE=document.getElementById('info'),infoT=document.getElementById('infoT'),infoP=document.getElementById('infoP'),infoD=document.getElementById('infoD');
function setCap(t,d){capT.textContent=t;capD.textContent=d;}
var NAVB=[];
function addNav(label,fn,cls){var b=document.createElement('button');b.type='button';b.textContent=label;if(cls)b.className=cls;b.onclick=function(){stopTour();fn();NAVB.forEach(function(x){x.setAttribute('aria-pressed',x===b);});};navE.appendChild(b);NAVB.push(b);return b;}
var NAMED={};actors.forEach(function(a){if(a.name)NAMED[a.name.replace(/（.*）/,'')]=1;});dragons.forEach(function(d){NAMED[d.name]=1;});
var NCOUNT=Object.keys(NAMED).length,FCOUNT=actors.length+dragons.length;
var OVD='一卷山河装下整部西游：东海花果山、天上凌霄殿，大唐长安往西，五行山、高老庄、流沙河、五庄观、火焰山、女儿国……直到灵山雷音寺。共有 '+FCOUNT+' 个会动的人物神兽，'+NCOUNT+' 位有名有姓。点地名飞过去，点人物看他的故事。';
var bAll=addNav('全景',function(){overview();setCap('西游记全景',OVD);});
var ORDER=['huaguoshan','longgong','difu','tiangong','lingxiao','pantaoyuan','nantianmen','doushuaigong','putuoshan','changan','wuxingshan','yingchoujian','heifengshan','guanghangong','gaolaozhuang','huangfengling','liushahe','wuzhuangguan','baihuling','pingdingshan','huoyundong','chechiguo','tongtianhe','jindoushan','nvguo','huoyanshan','xiaoleiyin','pansidong','shituoling','biqiuguo','wudidong','lingshan'];
var BYID={};PLACES.forEach(function(p){BYID[p.id]=p;});
ORDER.forEach(function(id){var P=BYID[id];addNav(P.name,function(){flyTo(P);setCap(P.name,P.desc);});});
var bFol=addNav('跟随师徒',function(){follow=PILG[1];gdist=34;gel=.42;var P=BYID.qujing;setCap('取经路上',P.desc);},'hi');
var tourB=document.getElementById('tourB');
function stopTour(){tour=false;tourB.setAttribute('aria-pressed','false');tourB.textContent='巡游';}
tourB.onclick=function(){if(tour){stopTour();return;}tour=true;tourT=0;tourI=0;tourB.setAttribute('aria-pressed','true');tourB.textContent='停止巡游';goTour();};
function goTour(){var P=BYID[ORDER[tourI%ORDER.length]];flyTo(P);setCap(P.name,P.desc);NAVB.forEach(function(x){x.setAttribute('aria-pressed',x.textContent===P.name);});var nb=NAVB.filter(function(x){return x.textContent===P.name;})[0];if(nb&&nb.scrollIntoView)nb.scrollIntoView({block:'nearest',inline:'center',behavior:'smooth'});}
var capB=document.getElementById('capB');function capMin(on){capE.classList.toggle('min',on);capB.textContent=on?'展开':'收起';capB.setAttribute('aria-expanded',!on);try{localStorage.setItem('xyjCapMin',on?'1':'0');}catch(e){}}
capB.onclick=function(){capMin(!capE.classList.contains('min'));};try{if(localStorage.getItem('xyjCapMin')==='1')capMin(true);}catch(e){}
var subE=document.getElementById('sub'),subT=document.getElementById('subT'),subN=document.getElementById('subN'),subS=null,subB=-1;
document.getElementById('infoX').onclick=function(){infoE.hidden=true;};
/* 拖动、旋转、缩放 */
var canvas=renderer.domElement,ptrs={},pinch=0,pang=0,rot=false,downX=0,downY=0,moved=0;
canvas.addEventListener('contextmenu',function(e){e.preventDefault();});
canvas.addEventListener('pointerdown',function(e){ptrs[e.pointerId]={x:e.clientX,y:e.clientY};canvas.setPointerCapture(e.pointerId);canvas.classList.add('drag');rot=e.button===2||e.button===1||e.shiftKey||e.ctrlKey||e.altKey;downX=e.clientX;downY=e.clientY;moved=0;pinch=0;stopTour();});
canvas.addEventListener('pointermove',function(e){var p=ptrs[e.pointerId];if(!p)return;var ids=Object.keys(ptrs),dx=e.clientX-p.x,dy=e.clientY-p.y;moved+=abs(dx)+abs(dy);
 if(ids.length===1){if(rot){gyaw-=dx*.006;gel=clamp(gel+dy*.004,.08,1.45);}else{follow=null;var k=2*dist*Math.tan(cam.fov*PI/360)/H_,kz=k/max(.3,sin(el));var mx=-dx*k*cos(yaw)-dy*kz*sin(yaw),mz=dx*k*sin(yaw)-dy*kz*cos(yaw);gx+=mx;gz+=mz;tx+=mx;tz+=mz;}}
 p.x=e.clientX;p.y=e.clientY;
 if(ids.length===2){var a=ptrs[ids[0]],b=ptrs[ids[1]],d=Math.hypot(a.x-b.x,a.y-b.y),ang=atan2(b.y-a.y,b.x-a.x);if(pinch){gdist=clamp(gdist*pinch/d,DMIN,DMAX);var da=ang-pang;if(da>PI)da-=2*PI;if(da<-PI)da+=2*PI;gyaw+=da;}pinch=d;pang=ang;}});
function up(e){delete ptrs[e.pointerId];pinch=0;if(!Object.keys(ptrs).length)canvas.classList.remove('drag');if(moved<6&&e.type==='pointerup')pickAt(e.clientX,e.clientY);}
canvas.addEventListener('pointerup',up);canvas.addEventListener('pointercancel',up);
canvas.addEventListener('wheel',function(e){e.preventDefault();stopTour();gdist=clamp(gdist*(1+e.deltaY*.0012),DMIN,DMAX);},{passive:false});
canvas.addEventListener('dblclick',function(e){var hit=groundAt(e.clientX,e.clientY);if(hit){follow=null;gx=hit.x;gz=hit.z;gy=hit.y+1;gdist=max(DMIN,gdist*.5);}});
window.addEventListener('keydown',function(e){var s=dist*.08;if(e.key==='ArrowLeft'){gx-=s*cos(yaw);gz+=s*sin(yaw);}else if(e.key==='ArrowRight'){gx+=s*cos(yaw);gz-=s*sin(yaw);}else if(e.key==='ArrowUp'){gx-=s*sin(yaw);gz-=s*cos(yaw);}else if(e.key==='ArrowDown'){gx+=s*sin(yaw);gz+=s*cos(yaw);}else if(e.key==='+'||e.key==='='){gdist=clamp(gdist*.85,DMIN,DMAX);}else if(e.key==='-'){gdist=clamp(gdist/.85,DMIN,DMAX);}else if(e.key==='Escape')infoE.hidden=true;});
var ray=new T.Raycaster(),ndc=new T.Vector2(),TERRM=scene.children.filter(function(o){return o.isMesh&&o.geometry.parameters&&o.geometry.parameters.widthSegments===GN;})[0];
function groundAt(cx,cy){var r=canvas.getBoundingClientRect();ndc.set((cx-r.left)/r.width*2-1,-(cy-r.top)/r.height*2+1);ray.setFromCamera(ndc,cam);var h=ray.intersectObject(TERRM);return h.length?h[0].point:null;}
var v3=new T.Vector3();
function headPos(a,out){a.g.updateMatrixWorld();out.set(0,(a.ht||2.4)/a.s*.75,0);a.g.localToWorld(out);return out;}
function pickAt(cx,cy){var r=canvas.getBoundingClientRect(),X=cx-r.left,Y=cy-r.top,best=null,bd=1e9;
 actors.forEach(function(a){if(!a.g.visible||!a.name||!a.onScreen)return;var ax=a.sx,ay=a.sy,d=Math.hypot(ax-X,ay-Y),rad=max(16,a.sr*.45);if(d<rad&&a.dz<bd+30){if(d+a.dz*.02<bd){bd=d+a.dz*.02;best=a;}}});
 dragons.forEach(function(dg){var s=dg.segs[2];s.getWorldPosition(v3);v3.project(cam);if(v3.z>1)return;var ax=(v3.x*.5+.5)*W,ay=(-v3.y*.5+.5)*H_,d=Math.hypot(ax-X,ay-Y);if(d<40&&d<bd){bd=d;best={name:dg.name,desc:dg.desc,place:dg.place};}});
if(!best){var tb=null,td=1e9;tags.forEach(function(g){if(!g.vis0||!g.place)return;var d=min(Math.hypot(X-g.GX,Y-g.GY),abs(X-g.X)<30&&Y<g.GY+20&&Y>g.GY-160?abs(X-g.X):1e9);if(d<54&&d<td){td=d;tb=g;}});if(tb){if(tb===tapTag&&time<tapUntil||tb===hoverTag){stopTour();flyTo(tb.place);setCap(tb.place.name,tb.place.desc);NAVB.forEach(function(x){x.setAttribute('aria-pressed',x.textContent===tb.place.name);});}else{tapTag=tb;tapUntil=time+4;}return;}}
 pickedA=best&&best.g?best:null;
 if(best){infoT.textContent=best.name;infoP.textContent=best.place&&best.place!=='取经路'?'在'+best.place:'取经路上';infoD.textContent=best.desc||'';infoE.hidden=false;}}
/* 人名题签：近看时给画面中央附近的人物挂名字 */
var GEN={'小猴':1,'小妖':1,'天兵':1,'僧人':1,'推车和尚':1,'长安百姓':1,'货郎':1,'书生':1,'妇人':1,'女兵':1,'女儿国百姓':1,'小鬼':1,'蜘蛛精':1,'虾兵':1,'唐军':1,'庄客':1};var NP=[];for(var ni=0;ni<36;ni++){var e=document.createElement('div');e.className='tag name';tagsEl.appendChild(e);e.style.opacity=0;NP.push(e);}
function resize(){W=window.innerWidth;H_=window.innerHeight;renderer.setSize(W,H_,false);cam.aspect=W/H_;cam.updateProjectionMatrix();}
window.addEventListener('resize',resize);resize();
var pickedA=null,mouseX=-9,mouseY=-9,hoverTag=null,activeP=null,tapTag=null,tapUntil=0;
window.addEventListener('pointermove',function(e){if(e.pointerType==='mouse'){var r=canvas.getBoundingClientRect();mouseX=e.clientX-r.left;mouseY=e.clientY-r.top;}});canvas.addEventListener('pointerleave',function(){mouseX=mouseY=-9;});
var last=performance.now(),time=0,ro={x:0,z:0,dx:0,dz:1};
function update(dt){time+=dt;
 if(tour){tourT+=dt;if(tourT>14){tourT=0;tourI++;goTour();}}
 if(follow){follow.g.getWorldPosition(v3);gx=v3.x;gz=v3.z;gy=v3.y+1.5;}
 var k=Math.min(1,dt*(follow?3:2.6));tx+=(gx-tx)*k;ty+=(gy-ty)*k;tz+=(gz-tz)*k;dist+=(gdist-dist)*Math.min(1,dt*2.4);var dy=gyaw-yaw;yaw+=dy*Math.min(1,dt*3);el+=(gel-el)*Math.min(1,dt*3);
 cam.position.set(tx+sin(yaw)*cos(el)*dist,ty+sin(el)*dist,tz+cos(yaw)*cos(el)*dist);var gh=H(cam.position.x,cam.position.z)+2;if(cam.position.y<gh)cam.position.y=gh;cam.lookAt(tx,ty,tz);
 cam.near=max(.3,dist*.02);cam.far=dist*3+2600;cam.updateProjectionMatrix();scene.fog.near=dist*1.05+80;scene.fog.far=dist*2.6+700;__sky.position.copy(cam.position);
 for(var i=0;i<flows.length;i++){var f=flows[i];if(f.y)f.t.offset.y+=f.v*dt;else f.t.offset.y-=f.v*dt*.08;}
 TX.water.offset.x+=dt*.004;TX.water.offset.y+=dt*.003;
 for(i=0;i<flames.length;i++){var fl=flames[i],q=.85+.2*sin(time*9*fl.k+fl.ph)+.1*sin(time*23+fl.ph*3);var fm=fl.m==null?1:fl.m;fl.s.visible=fm>.02;fl.s.scale.set(fl.b*fm*.7*(1.1-q*.2),fl.b*fm*q,1);fl.s.position.y=fl.y+(q*fm-1)*fl.b*.4;}
 tornados.forEach(function(t){t.g.rotation.y+=dt*3;if(t.ctl)return;t.g.position.x=t.cx+sin(time*.4)*3;t.g.position.z=t.cz+cos(time*.3)*2;t.g.children.forEach(function(c,j){c.position.x=sin(time*2+j*.6)*.3*j*.2;});});
 wobble.forEach(function(w){w.g.rotation.z=sin(time*1.2+w.ph)*.18;w.g.rotation.x=cos(time*.9+w.ph)*.12;});
 swimmers.forEach(function(s){var a=time*s.w+s.ph;s.g.position.set(s.cx+cos(a)*s.r,s.cy+sin(a*2)*.6,s.cz+sin(a)*s.r);s.g.rotation.y=-a+(s.w>0?0:PI);});
 birds.forEach(function(b){var a=time*b.w+b.ph;b.g.position.set(b.cx+cos(a)*b.r,b.cy+sin(a*1.7)*2,b.cz+sin(a)*b.r*.6);b.g.rotation.y=atan2(-sin(a)*b.w,cos(a)*b.w*.6)+PI/2*0;var dxx=-sin(a)*b.r*b.w,dzz=cos(a)*b.r*.6*b.w;b.g.rotation.y=atan2(dxx,dzz);var fl=sin(time*7+b.ph)*.6;b.wl.rotation.z=fl;b.wr.rotation.z=-fl;});
 var R=max(160,dist*1.9);
 ENV.dark=1;ENV.flash=0;
 var cs=null;if(activeP&&activeP.story&&dist<300)cs=activeP.story;else if(dist<170){var bd2=60*60;for(i=0;i<STORIES.length;i++){var S2=STORIES[i],d2=(S2.P.x-tx)*(S2.P.x-tx)+(S2.P.z-tz)*(S2.P.z-tz);if(d2<bd2){bd2=d2;cs=S2;}}}
 for(i=0;i<STORIES.length;i++){var S=STORIES[i],sdx=S.P.x-tx,sdz=S.P.z-tz;S.focus=S===cs;S.near=sdx*sdx+sdz*sdz<R*R*.36&&dist<520;S.g.visible=S.near;S.u=(time+S.off)%S.T;S.fn(S.u,dt,S);}
 var dk=ENV.dark+ENV.flash;hemi.intensity=.78*dk;sun.intensity=SUNI*dk;
 for(i=0;i<dragons.length;i++)if(dragons[i].g.visible)poseD(dragons[i],time);
 for(i=0;i<actors.length;i++){var a=actors[i];
  if(!a.ridden){
   if(a.scripted){a.g.rotation.y=a.ry;}
   else if(a.walker){a.road+=dt*2.6;if(a.road>RLEN+8)a.road=0;var d=a.road;if(d<0){roadAt(0,ro);}else roadAt(d,ro);a.x=ro.x;a.z=ro.z;a.y0=roadY(ro.x,ro.z);if(ro.dx||ro.dz)a.g.rotation.y=atan2(ro.dx,ro.dz);var still=d<0||d>RLEN;a.act=still?'idle':'walk';if(a.quad)a.act=still?'idle':'walk';}
   else if(a.circle){var c=a.circle,an=time*c.w+(c.ph||0);a.x=c.x+cos(an)*c.r;a.z=c.z+sin(an)*c.r;a.y0=c.y!=null?c.y:H(a.x,a.z);a.g.rotation.y=atan2(-sin(an)*c.w,cos(an)*c.w);}
   else if(a.path){var pth=a.path,n=pth.length;a.u=(a.u+dt*a.v/8)%n;var i0=Math.floor(a.u),i1=(i0+1)%n,tt=a.u-i0;a.x=lerp(pth[i0][0],pth[i1][0],tt);a.z=lerp(pth[i0][1],pth[i1][1],tt);a.g.rotation.y=atan2(pth[i1][0]-pth[i0][0],pth[i1][1]-pth[i0][1]);}
   else if(a.sky){a.sky(time,a);a.x=a.g.position.x;a.z=a.g.position.z;a.y0=a.g.position.y;}
   var ddx=a.x-tx,ddz=a.z-tz,vis=ddx*ddx+ddz*ddz<R*R||a.sky;if(vis&&dist>220&&!a.sky){var cx_=a.x-cam.position.x,cy_=a.y0-cam.position.y,cz_=a.z-cam.position.z;if(a.ht*H_/(2*sqrt(cx_*cx_+cy_*cy_+cz_*cz_)*.325)<3.6)vis=false;}if(a.hide)vis=false;a.g.visible=vis;if(!vis)continue;}
  else if(!a.g.parent.parent.visible)continue;
  if(!a.freeze){if(a.quad)poseQ(a,time);else pose(a,time);}
  if(a.scripted){a.g.rotation.x=-(a.lie||0)*PI/2;a.g.rotation.z=a.spin||0;a.g.scale.setScalar(a.s*(a.sc==null?1:a.sc));}
  if(!a.ridden&&!a.sky)a.g.position.set(a.x,a.y0+(a.jy||0)*a.s,a.z);}
 cam.updateMatrixWorld();
 /* 题签：平时隐藏，鼠标移到地标上（或点中、或正在看的地方）才显示 */
 var bestT=null,bestD=1e9;
 for(i=0;i<tags.length;i++){var g=tags[i];v3.copy(g.p).project(cam);var X=(v3.x*.5+.5)*W,Y=(-v3.y*.5+.5)*H_,vis0=v3.z<1&&X>-40&&X<W+40&&Y>-20&&Y<H_&&dist<g.far&&(g.near?dist<g.near:true);
  v3.copy(g.gp).project(cam);var GX=(v3.x*.5+.5)*W,GY=(-v3.y*.5+.5)*H_;g.X=X;g.GX=GX;g.GY=GY;
  if(vis0&&mouseX>-1){var dx2=abs(mouseX-X),dg=Math.hypot(mouseX-GX,mouseY-GY),inCol=dx2<30&&mouseY>Y-(g.e.offsetHeight||60)-6&&mouseY<GY+20,dd=inCol?min(dx2,dg):dg;if((inCol||dg<46)&&dd<bestD){bestD=dd;bestT=g;}}
  g.vis0=vis0;}
 hoverTag=bestT;
 for(i=0;i<tags.length;i++){var g=tags[i],X=g.X;v3.copy(g.p).project(cam);var Y=(-v3.y*.5+.5)*H_,on=g.vis0&&(g===hoverTag||(g.place&&g.place===activeP&&dist<400)||(g===tapTag&&time<tapUntil));
  if(on)g.e.style.transform='translate('+X.toFixed(1)+'px,'+Y.toFixed(1)+'px) translate(-50%,-100%)';if(on!==g.on){g.e.style.opacity=on?1:0;g.on=on;}}
 var cand=[];
 for(i=0;i<actors.length;i++){var b=actors[i];b.onScreen=false;if(!b.g.visible||(b.ridden&&!b.g.parent.parent.parent.visible))continue;headPos(b,v3);var wx=v3.x,wy=v3.y,wz=v3.z;v3.project(cam);if(v3.z>1||v3.x<-1.05||v3.x>1.05||v3.y<-1.05||v3.y>1.05)continue;b.sx=(v3.x*.5+.5)*W;b.sy=(-v3.y*.5+.5)*H_;var cd=cam.position.distanceTo(new T.Vector3(wx,wy,wz));b.dz=cd;b.sr=b.ht/(2*cd*Math.tan(cam.fov*PI/360))*H_;b.onScreen=true;if(showNames&&b.name&&b.sr>6&&mouseX>-1&&abs(mouseX-b.sx)<max(12,b.sr*.32)&&mouseY>b.sy-b.sr*.45&&mouseY<b.sy+b.sr*.8)cand.push(b);if(b===pickedA&&infoE.hidden===false)cand.push(b);}
 cand.sort(function(p,q){return (q===pickedA?1e6:0)-(p===pickedA?1e6:0)+abs(p.sx-mouseX)-abs(q.sx-mouseX);});
 canvas.style.cursor=(cand.length||hoverTag&&hoverTag.place)&&!canvas.classList.contains('drag')?'pointer':'';
 var placed=[],sel=[];for(i=0;i<cand.length&&sel.length<2;i++){var cc=cand[i],wd=cc.name.length*13+16,yy=cc.sy-cc.sr*.62,ok=true;for(var j=0;j<placed.length;j++){var pp=placed[j];if(abs(pp[0]-cc.sx)<(pp[2]+wd)/2&&abs(pp[1]-yy)<21){ok=false;break;}}if(ok){placed.push([cc.sx,yy,wd]);sel.push(cc);}}
 for(i=0;i<NP.length;i++){var e=NP[i],c2=sel[i];if(c2){e.textContent=c2.name;e.style.transform='translate('+c2.sx.toFixed(1)+'px,'+(c2.sy-c2.sr*.62).toFixed(1)+'px) translate(-50%,-100%)';if(e._on!==1){e.style.opacity=1;e._on=1;}}else if(e._on!==0){e.style.opacity=0;e._on=0;}}
 /* 字幕：正在看的地方在演哪一段 */
 if(!infoE.hidden)cs=null;
 var bi=-1;if(cs){for(i=0;i<cs.beats.length;i++)if(cs.u>=cs.beats[i][0])bi=i;}
 if(cs!==subS||bi!==subB){subS=cs;subB=bi;if(cs&&bi>=0){subN.textContent=cs.P.name+' · '+(bi+1)+'/'+cs.beats.length;subT.textContent=cs.beats[bi][1];subE.classList.add('on');}else subE.classList.remove('on');}
}
function frame(now){var dt=Math.max(0,Math.min(.05,(now-last)/1000));last=now;update(dt);renderer.render(scene,cam);requestAnimationFrame(frame);}
document.fonts&&document.fonts.load('50px "LXGW WenKai"','西').then(function(){signs.forEach(function(d){d();});});
setCap('西游记全景',OVD);bAll.setAttribute('aria-pressed','true');overview();tx=gx;ty=gy;tz=gz;dist=gdist;el=gel;yaw=gyaw;
document.getElementById('cnt').textContent=FCOUNT+' 个人物 · '+(PLACES.length-1)+' 处地方';
window.__x={go:function(id){var P=id==='all'?null:BYID[id];if(P){flyTo(P);setCap(P.name,P.desc);}else overview();tx=gx;ty=gy;tz=gz;dist=gdist;el=gel;yaw=gyaw;},set:function(o){for(var k in o){if(k==='x')tx=gx=o.x;if(k==='y')ty=gy=o.y;if(k==='z')tz=gz=o.z;if(k==='dist')dist=gdist=o.dist;if(k==='el')el=gel=o.el;if(k==='yaw')yaw=gyaw=o.yaw;}},step:function(n,d){for(var i=0;i<n;i++)update(d||.05);renderer.render(scene,cam);},calls:function(){return renderer.info.render.calls;},h:function(x,z){return H(x,z);},beats:function(id){return BYID[id].story?BYID[id].story.beats:[];},A:function(){return actors.map(function(a){return [a.place,a.name,+a.x.toFixed(1),+a.z.toFixed(1),+a.y0.toFixed(1),a.act,a.quad?1:0];});},P:function(){return PLACES.map(function(p){return [p.id,p.name,p.x,p.z,+p.y.toFixed(1),p.yaw];});},n:function(){return {fig:FCOUNT,named:NCOUNT,places:PLACES.length};},follow:function(){bFol.onclick();},dbg:function(re){var r=new RegExp(re);return actors.filter(function(a){return r.test(a.name);}).map(function(a){var v=new T.Vector3();a.g.getWorldPosition(v);return [a.name,a.hide,a.g.visible,a.sc,+v.x.toFixed(1),+v.y.toFixed(1),+v.z.toFixed(1),+a.g.scale.x.toFixed(2)];});}};
requestAnimationFrame(frame);
})();
