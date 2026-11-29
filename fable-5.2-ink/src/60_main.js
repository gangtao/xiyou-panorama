// ============ 取经路 ============
const ROAD=['长安','五行山','鹰愁涧','黑风山','高老庄','黄风岭','流沙河','五庄观','白虎岭','平顶山','火云洞','车迟国','通天河','金兜山','女儿国','火焰山','小雷音寺','盘丝洞','狮驼岭','比丘国','无底洞','灵山'];
const roadCurve=new THREE.CatmullRomCurve3(ROAD.map((n,i)=>new THREE.Vector3(SP[n].x+(i&&i<ROAD.length-1?0:0),0,SP[n].z+7)),false,'catmullrom',.5);
const roadPts=roadCurve.getSpacedPoints(700);
{const pos=[],uv=[],idx=[];roadPts.forEach((q,i)=>{const n=roadPts[Math.min(i+1,roadPts.length-1)],pv=roadPts[Math.max(i-1,0)],dx=n.x-pv.x,dz=n.z-pv.z,l=Math.hypot(dx,dz)||1,nx=-dz/l*1.7,nz=dx/l*1.7;
  for(const s of[-1,1]){const x=q.x+nx*s,z=q.z+nz*s;pos.push(x,HT(x,z)+.12,z);uv.push(s>0?1:0,i*.6)}if(i<roadPts.length-1)idx.push(i*2,i*2+2,i*2+1,i*2+1,i*2+2,i*2+3)});
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();
 const m=new THREE.Mesh(g,M2(0xf0e4c4,'road'));m.receiveShadow=true;scene.add(m)}
const roadDist=(x,z)=>{let d=1e9;for(let i=0;i<roadPts.length;i+=4){const q=roadPts[i];d=Math.min(d,Math.hypot(x-q.x,z-q.z))}return d};
// ============ 群山、松林、云雾 ============
{const geos=[],trees=G('trees');let n=0;
 for(let k=0;k<2600&&n<230;k++){const x=R(-1120,500),zz=R(),z=(R()<.5?-1:1)*(30+Math.pow(zz,.8)*330);if(landMask(x,z)<.97)continue;const far=Math.abs(z)>150,r=far?R(14,26):R(7,13),h=r*R(2.6,4.2)*(far?1.2:1);
  let ok=roadDist(x,z)>r+9;for(const s of GROUND)if(Math.hypot(x-s[1],z-s[3])<r+38)ok=false;if(!ok)continue;n++;const y=HT(x,z)-.5;
  const g=peakGeo(r,h,k*1.37);g.translate(x,y,z);geos.push(g);const m=R()<.7?2:1;for(let j=0;j<m;j++){const a=R(7),rr=r*R(.7,1.1),r2=r*R(.35,.6),g2=peakGeo(r2,h*R(.4,.75),k*2.1+j);g2.translate(x+Math.cos(a)*rr,y,z+Math.sin(a)*rr);geos.push(g2)}
  mist(x+R(-r,r)*.5,y+h*R(.14,.3),z+r*.7,r*R(1.6,2.6),h*R(.1,.18),R(.6,.95));if(R()<.5)mist(x+R(-r,r),y+h*R(.4,.55),z+r*.4,r*R(1,1.6),h*.08,R(.4,.7));
  for(let j=0;j<2;j++){const a=R(7),t=R(.3,.7),rr=peakR(a,t,k*1.37)*r*.9;const ps=pineS(R(2.5,4.5));ps.position.set(x+Math.cos(a)*rr,y+t*h,z+Math.sin(a)*rr);trees.add(ps)}}
 const mm=new THREE.Mesh(mergeGeometries(geos,false),rockM);mm.castShadow=mm.receiveShadow=true;scene.add(mm);
 for(let k=0;k<420;k++){const x=R(-1080,500),z=R(-150,150);if(landMask(x,z)<.97||roadDist(x,z)<5)continue;let ok=true;for(const s of GROUND)if(Math.hypot(x-s[1],z-s[3])<32)ok=false;if(!ok)continue;const t=R()<.45?pineS(R(3,5.5)):tree(R(3,5),[0x8fae7a,0xa8b878,0x7a9a6a,0xc8b070][k%4],{n:4});t.position.set(x,HT(x,z),z);trees.add(t)}
 bake(trees);scene.add(trees);
 // 天上流云、海上雾
 for(const s of SITE)if(s[2]>20){for(let i=0;i<7;i++){const a=i/7*PI*2;mist(s[1]+Math.cos(a)*44,s[2]-5+R(-3,2),s[3]+Math.sin(a)*40,R(18,30),R(5,8),R(.7,.95))}mist(s[1],s[2]-16,s[3],46,10,.9)}
 for(let i=0;i<46;i++)mist(R(-1050,560),R(92,130),R(-320,280),R(40,90),R(8,16),R(.35,.7));
 for(let i=0;i<22;i++)mist(R(540,900),R(1,6),R(-330,330),R(30,70),R(4,8),R(.4,.8));
 for(let i=0;i<30;i++)mist(R(-1100,480),R(4,12),(R()<.5?-1:1)*R(300,420),R(50,110),R(10,20),.9);
 buildMist()}
// 火焰山、地府上空的气氛
// ============ 相机与控制 ============
const controls=new OrbitControls(camera,canvas);controls.enableDamping=true;controls.dampingFactor=.09;controls.screenSpacePanning=false;controls.minDistance=5;controls.maxDistance=1900;controls.maxPolarAngle=1.52;controls.zoomSpeed=2.2;
controls.mouseButtons={LEFT:THREE.MOUSE.PAN,MIDDLE:THREE.MOUSE.DOLLY,RIGHT:THREE.MOUSE.ROTATE};controls.touches={ONE:THREE.TOUCH.PAN,TWO:THREE.TOUCH.DOLLY_ROTATE};
camera.position.set(-40,430,760);controls.target.set(-170,0,-10);
let tween=null,active=null;
function flyTo(p,instant){const k=innerWidth<innerHeight?1.5:1,to=new THREE.Vector3(p.x+p.look[0],p.y+p.look[1],p.z+p.look[2]),cp=new THREE.Vector3(p.x+p.cam[0]*k,p.y+p.cam[1]*k,p.z+p.cam[2]*k);active=p;p.si=-1;
 document.querySelectorAll('#bar button').forEach((b,i)=>b.classList.toggle('on',i>0&&PLACES[i-1]===p));const btn=document.querySelectorAll('#bar button')[PLACES.indexOf(p)+1];if(btn&&btn.scrollIntoView)btn.scrollIntoView({behavior:'smooth',inline:'center',block:'nearest'});
 if(instant){camera.position.copy(cp);controls.target.copy(to);tween=null;return}
 tween={t:0,p0:camera.position.clone(),t0:controls.target.clone(),p1:cp,t1:to,h:Math.min(140,camera.position.distanceTo(cp)*.25)}}
// ============ 水墨后期 ============
let rt=null;const post=new THREE.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:{tC:{value:null},tD:{value:null},res:{value:new THREE.Vector2()},near:{value:1},far:{value:5200},fA:{value:300},fB:{value:1500},time:{value:0},paper:{value:new THREE.Vector3(.945,.905,.815)},invP:{value:new THREE.Matrix4()},camW:{value:new THREE.Matrix4()},camD:{value:100}},
 vertexShader:`varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`,
 fragmentShader:`precision highp float;uniform sampler2D tC;uniform sampler2D tD;uniform vec2 res;uniform float near,far,fA,fB,time;uniform vec3 paper;uniform mat4 invP,camW;uniform float camD;varying vec2 vUv;
 vec3 wpos(vec2 uv,float d){vec4 v=invP*vec4(uv*2.-1.,d*2.-1.,1.);v/=v.w;return (camW*v).xyz;}
 float hh(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
 float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}
 float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.03+7.1;a*=.5;}return s;}
 float isF(float a){return step(.7,a)*step(a,.9);}
 float A1(float a){return isF(a)>.5?1.:a;}
 float lin(float d){return near*far/(far-d*(far-near));}
 vec3 dsp(vec3 c){return pow(clamp(c,0.,1.),vec3(1./2.2));}
 void main(){vec2 px=1./res;float asp=res.x/res.y;vec2 sp=vUv*vec2(asp,1.);
  float d0=texture2D(tD,vUv).x,z=lin(d0);vec4 c4=texture2D(tC,vUv);vec3 c=dsp(c4.rgb);float sky=step(.99999,d0);
  vec3 wp=wpos(vUv,d0);vec3 nn=normalize(cross(dFdx(wp),dFdy(wp)));vec3 an=abs(nn);vec2 wq=an.y>max(an.x,an.z)?wp.xz:(an.x>an.z?wp.zy:wp.xy);vec2 tsp=sky>.5?sp:wq*(1.25/camD);
  float fade=smoothstep(fA,fB,z);
  float pr=fbm(tsp*4.5+3.);float fg=isF(c4.a);for(int i=0;i<4;i++){float a=float(i)*1.5708+.4;fg=max(fg,isF(texture2D(tC,vUv+vec2(cos(a),sin(a))*px*3.*(res.y/800.)).a));}
  float w=(res.y/800.)*mix(mix(.9,3.1,smoothstep(.3,.68,pr)),mix(.55,.95,smoothstep(.3,.68,pr)),fg)*mix(1.,.6,fade);
  float lap=0.,gs=0.,cd=0.,l0=dot(c,vec3(.3,.59,.11)),amin=A1(c4.a),lmin=l0;
  for(int i=0;i<8;i++){float a=float(i)*.7854+.3;vec2 o=vec2(cos(a),sin(a))*px*w*(mod(float(i),2.)<.5?1.:1.7);
   float di=texture2D(tD,vUv+o).x;lap+=di-d0;gs+=abs(di-d0);vec4 ci=texture2D(tC,vUv+o);float li=dot(dsp(ci.rgb),vec3(.3,.59,.11));cd+=abs(li-l0);amin=min(amin,A1(ci.a));lmin=min(lmin,li);}
  float rel=abs(lap)*z/near;
  float ratio=abs(lap)/(gs+1e-9);float e=max(smoothstep(.003,.009,rel)*smoothstep(.3,.62,ratio),.6*smoothstep(.6,1.6,cd));
  // 外圈淡墨晕染（湿笔）
  float lap2=0.;for(int i=0;i<4;i++){float a=float(i)*1.5708+.9;lap2+=texture2D(tD,vUv+vec2(cos(a),sin(a))*px*w*3.2).x-d0;}
  float wet=smoothstep(.004,.03,abs(lap2)*z/near)*.22*smoothstep(.45,.7,pr)*(1.-fg);
  // 飞白（干笔）
  float dry=fbm(tsp*vec2(150.,70.)+pr*9.);e*=mix(mix(.3,1.,smoothstep(.22,.5,dry+(pr-.45)*.9)),.9,fg);
  e=max(e,wet);e*=amin*(1.-fade*.8)*(1.-sky);
  // 淡彩
  float L=l0;vec3 wash=mix(vec3(L),c,.86);wash=wash*.9+.1;float mott=fbm(tsp*22.+c.rg*4.);wash*=.92+.16*mott;
  wash*=1.-.1*smoothstep(.0,.004,rel)*(1.-fade);
  vec3 ink=vec3(.105,.095,.09);wash=mix(wash,ink+wash*.22,smoothstep(.3,.04,L)*.8);
  float fib=fbm(tsp*vec2(320.,80.))*.6+fbm(tsp*vec2(50.,260.)+9.)*.4;vec3 pap=paper*(1.-.085*fib)*(1.+.03*vn(tsp*900.));pap*=1.-.16*smoothstep(.45,1.05,length((vUv-.5)*vec2(1.1,1.25)));
  vec3 col=wash*pap*1.07;col=mix(col,pap,max(fade*.94,sky));
  col*=mix(1.,.965+.05*fbm(sp*2.2+time*.004),sky);
  col=mix(col,ink*(.7+.5*pr),clamp(e*1.15,0.,1.)*.95);
  gl_FragColor=vec4(col,1.);}`});
const quadScene=new THREE.Scene(),quadCam=new THREE.OrthographicCamera(-1,1,1,-1,0,1);{const m=new THREE.Mesh(new THREE.PlaneGeometry(2,2),post);m.frustumCulled=false;quadScene.add(m)}
function resize(){const w=innerWidth,h=innerHeight,pw=Math.round(w*DPR),ph=Math.round(h*DPR);renderer.setSize(pw,ph,false);canvas.style.width=w+'px';canvas.style.height=h+'px';camera.aspect=w/h;camera.updateProjectionMatrix();
 if(rt)rt.dispose();rt=new THREE.WebGLRenderTarget(pw,ph,{type:THREE.HalfFloatType,depthTexture:new THREE.DepthTexture(pw,ph)});rt.texture.minFilter=rt.texture.magFilter=THREE.LinearFilter;post.uniforms.tC.value=rt.texture;post.uniforms.tD.value=rt.depthTexture;post.uniforms.res.value.set(pw,ph)}
addEventListener('resize',resize);resize();
// ============ 界面 ============
const $=id=>document.getElementById(id),bar=$('bar'),tip=$('tip'),sub=$('sub'),card=$('card');
{const b0=document.createElement('button');b0.innerHTML='<i>卷</i>全景';b0.onclick=()=>flyHome();bar.appendChild(b0);}
function flyHome(){active=null;tween={t:0,p0:camera.position.clone(),t0:controls.target.clone(),p1:new THREE.Vector3(-40,430,760),t1:new THREE.Vector3(-170,0,-10),h:0};}
function zoomBy(k){const off=camera.position.clone().sub(controls.target);const d=clamp(off.length()*k,controls.minDistance,controls.maxDistance);tween={t:0,p0:camera.position.clone(),t0:controls.target.clone(),p1:controls.target.clone().add(off.setLength(d)),t1:controls.target.clone(),h:0};}
{const z=document.createElement('div');z.id='zoomer';z.innerHTML='<button id="vT" type="button" aria-expanded="true">视角</button><div id="vB"><label>缩放<input id="zR" type="range" min="0" max="100"></label><label>俯仰<input id="pR" type="range" min="0" max="100"></label><label>旋转<input id="yR" type="range" min="0" max="100"></label></div>';document.body.appendChild(z);
 const $$=id=>document.getElementById(id),sph=new THREE.Spherical(),lnD=Math.log(controls.minDistance),lnX=Math.log(controls.maxDistance);let dragging=false;
 function getS(){sph.setFromVector3(camera.position.clone().sub(controls.target));return sph;}
 function setS(fn){tween=null;getS();fn(sph);sph.phi=clamp(sph.phi,.08,controls.maxPolarAngle);sph.radius=clamp(sph.radius,controls.minDistance,controls.maxDistance);sph.makeSafe();camera.position.copy(controls.target).add(new THREE.Vector3().setFromSpherical(sph));controls.update();}
 window.__syncView=()=>{if(dragging)return;getS();$$('zR').value=100*(Math.log(sph.radius)-lnD)/(lnX-lnD);$$('pR').value=100*(1-sph.phi/controls.maxPolarAngle);$$('yR').value=100*(((sph.theta/(2*PI))%1+1)%1);};
 [['zR',(s,v)=>s.radius=Math.exp(lnD+(lnX-lnD)*v/100)],['pR',(s,v)=>s.phi=controls.maxPolarAngle*(1-v/100)],['yR',(s,v)=>s.theta=v/100*2*PI]].forEach(([id,f])=>{const el=$$(id);el.addEventListener('pointerdown',()=>dragging=true);el.addEventListener('pointerup',()=>dragging=false);el.addEventListener('change',()=>dragging=false);el.addEventListener('input',()=>{dragging=true;setS(s=>f(s,+el.value));});});
 const rot=d=>setS(s=>s.theta+=d),tilt=d=>setS(s=>s.phi+=d);
 
 $$('vT').onclick=()=>{const c=z.classList.toggle('closed');$$('vT').setAttribute('aria-expanded',!c);try{localStorage.setItem('xyjView',c?'0':'1')}catch(e){}};try{if(localStorage.getItem('xyjView')==='0')z.classList.add('closed')}catch(e){}
 addEventListener('keydown',e=>{if(e.target.tagName==='INPUT')return;const k=e.key;if(k==='+'||k==='=')zoomBy(.6);else if(k==='-'||k==='_')zoomBy(1.7);else if(k==='0'||k==='Home')flyHome();else if(k==='ArrowLeft')rot(.15);else if(k==='ArrowRight')rot(-.15);else if(k==='ArrowUp')tilt(-.08);else if(k==='ArrowDown')tilt(.08);else return;e.preventDefault();});
 const st=document.createElement('style');st.textContent='#zoomer{position:fixed;right:16px;bottom:96px;width:208px;z-index:6;background:rgba(246,239,222,.35);border:1px solid rgba(29,26,23,.25);font-size:15px;text-shadow:0 0 4px #efe6d2,0 0 8px #efe6d2;transition:background .3s,border-color .3s}#zoomer:hover{background:rgba(246,239,222,.8);border-color:rgba(29,26,23,.5)}#zoomer.closed{width:auto}#zoomer.closed #vB{display:none}#vT{width:100%;font:inherit;font-size:16px;background:none;border:0;border-bottom:1px solid rgba(29,26,23,.15);text-shadow:inherit;padding:5px 10px;text-align:left;cursor:pointer;color:var(--ink)}#zoomer.closed #vT{border:0}#vT:after{content:"收起";float:right;margin-left:10px;color:#a8322a;font-size:13px}#zoomer.closed #vT:after{content:"展开"}#vB{padding:8px 10px}#vB label{display:flex;align-items:center;gap:8px;margin:3px 0}#vB input{flex:1;accent-color:#a8322a}#vB .row{display:flex;gap:6px;margin-top:6px}#vB .row button{flex:1;font:inherit;font-size:15px;color:var(--ink);background:#efe6d2;border:1px solid rgba(29,26,23,.5);border-radius:2px;padding:3px 0;cursor:pointer}#vB .row button:hover{background:#e3d6b8}#vB p{margin:8px 0 0;font-size:12.5px;line-height:1.5;color:#5e5247}@media (max-width:600px){#zoomer{width:170px;bottom:88px;right:8px}#vB p{display:none}}';document.head.appendChild(st);}
PLACES.forEach((p,i)=>{const b=document.createElement('button');b.innerHTML=`<i>${['一','二','三','四','五','六','七','八','九','十','十一','十二','十三','十四','十五','十六','十七','十八','十九','二十','廿一','廿二','廿三','廿四','廿五','廿六','廿七','廿八','廿九','三十','卅一','卅二'][i]}</i>${p.name}`;b.onclick=()=>flyTo(p);bar.appendChild(b)});
bar.addEventListener('wheel',e=>{bar.scrollLeft+=e.deltaX+e.deltaY;e.preventDefault()},{passive:false});
{let dx=null,sl=0,moved=false;bar.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')return;dx=e.clientX;sl=bar.scrollLeft;moved=false;});
 addEventListener('pointermove',e=>{if(dx===null)return;const d=e.clientX-dx;if(Math.abs(d)>5)moved=true;if(moved){bar.scrollLeft=sl-d;bar.classList.add('drag');}});
 addEventListener('pointerup',()=>{dx=null;setTimeout(()=>bar.classList.remove('drag'),0);});
 bar.addEventListener('click',e=>{if(moved){e.stopPropagation();e.preventDefault();moved=false;}},true);
 const mk=(t,dir)=>{const b=document.createElement('button');b.className='barArrow';b.textContent=t;b.title=dir<0?'往前':'往后';b.onclick=()=>bar.scrollBy({left:dir*bar.clientWidth*.7,behavior:'smooth'});document.body.appendChild(b);return b;};
 const L=mk('‹',-1),R=mk('›',1);L.id='barL';R.id='barR';const upd=()=>{L.style.visibility=bar.scrollLeft>4?'visible':'hidden';R.style.visibility=bar.scrollLeft+bar.clientWidth<bar.scrollWidth-4?'visible':'hidden';};bar.addEventListener('scroll',upd);addEventListener('resize',upd);setTimeout(upd,300);
 const st=document.createElement('style');st.textContent='#bar{padding-left:44px!important;padding-right:44px!important;cursor:grab;scroll-behavior:auto}#bar.drag{cursor:grabbing}#bar.drag button{pointer-events:none}.barArrow{position:fixed;bottom:9px;z-index:7;width:34px;height:34px;font:inherit;font-size:24px;line-height:1;color:#f7ead2;background:rgba(29,26,23,.78);border:0;border-radius:50%;cursor:pointer}.barArrow:hover{background:#b3261e}#barL{left:6px}#barR{right:6px}';document.head.appendChild(st);}
$('intro').querySelector('h2').onclick=()=>{const c=$('intro').classList.toggle('closed');$('foldbtn').textContent=c?'展开':'收起'};if(innerWidth<640){$('intro').classList.add('closed');$('foldbtn').textContent='展开'}
$('cardx').onclick=()=>card.style.display='none';
const ray=new THREE.Raycaster(),mouse=new THREE.Vector2();
function pick(ev){const r=canvas.getBoundingClientRect();mouse.set((ev.clientX-r.left)/r.width*2-1,-((ev.clientY-r.top)/r.height)*2+1);ray.setFromCamera(mouse,camera);
 const hs=[];for(const p of PLACES)if(p.ag.visible)for(const a of p.actors)if(a.g.visible&&a.g.scale.x>.3)hs.push(a.hit);let h=ray.intersectObjects(hs,false)[0];if(h)return{actor:h.object.userData.actor};
 h=ray.intersectObjects(PLACES.map(p=>p.hit),false)[0];return h?{place:h.object.userData.place}:null}
let lastPick=0,downAt=null;
canvas.addEventListener('pointermove',ev=>{if(ev.pointerType==='touch')return;const now=performance.now();if(now-lastPick<50)return;lastPick=now;const h=pick(ev);
 if(h){tip.style.display='block';tip.innerHTML=h.actor?`${h.actor.name}<small>${h.actor.place.name}</small>`:`${h.place.name}<small>地名</small>`;tip.style.left=Math.min(innerWidth-180,ev.clientX+16)+'px';tip.style.top=(ev.clientY+14)+'px';canvas.style.cursor=h.actor?'pointer':'grab'}else{tip.style.display='none';canvas.style.cursor='grab'}});
canvas.addEventListener('pointerleave',()=>tip.style.display='none');
canvas.addEventListener('pointerdown',ev=>{downAt=[ev.clientX,ev.clientY,performance.now()]});
canvas.addEventListener('pointerup',ev=>{if(!downAt||Math.hypot(ev.clientX-downAt[0],ev.clientY-downAt[1])>6||performance.now()-downAt[2]>500)return;const h=pick(ev);if(!h){card.style.display='none';return}
 if(h.actor){const nm=h.actor.name.replace(/（.*）/,'');$('cardn').innerHTML=`${h.actor.name}<em>${h.actor.place.name}</em>`;$('cardt').textContent=bioOf(nm)}else{$('cardn').innerHTML=`${h.place.name}<em>地名</em>`;$('cardt').textContent=h.place.desc}card.style.display='block';
 if(ev.pointerType==='touch'){tip.style.display='none'}});
canvas.addEventListener('contextmenu',e=>e.preventDefault());
// ============ 主循环 ============
const clock=new THREE.Clock();let T=0,paused=false,lastSub='';const v3=new THREE.Vector3();
function frame(dtIn){const dt=paused?0:Math.min(.05,dtIn);T+=dt;
 if(tween){tween.t=Math.min(1,tween.t+dtIn/1.9);const e=ez(tween.t);camera.position.lerpVectors(tween.p0,tween.p1,e);camera.position.y+=Math.sin(PI*e)*tween.h;controls.target.lerpVectors(tween.t0,tween.t1,e);if(tween.t>=1)tween=null}
 controls.update();if(window.__syncView)__syncView();
 const dist=camera.position.distanceTo(controls.target);
 let near=null,nd=70;for(const p of PLACES){const d=v3.set(p.x,p.y,p.z).distanceTo(camera.position),vis2=d<210;p.ag.visible=vis2;if(vis2&&dt>0)runPlace(p,T,dt);const dtg=v3.set(p.x,p.y,p.z).distanceTo(controls.target);if(dtg<nd){nd=dtg;near=p}}
 const cur=(active&&v3.set(active.x,active.y,active.z).distanceTo(controls.target)<70)?active:near;
 const txt=cur&&cur.si>=0&&dist<160?`<b>${cur.name}</b>${cur.story[cur.si][1]}<span class="prog">${cur.si+1}/${cur.story.length}</span>`:'';if(txt!==lastSub){lastSub=txt;sub.innerHTML=txt;sub.style.opacity=txt?1:0}
 {const hl=tween?active:cur;if(hl!==window.__hl){window.__hl=hl;document.querySelectorAll('#bar button').forEach((b,i)=>b.classList.toggle('on',hl?(i>0&&PLACES[i-1]===hl):i===0))}}
 seaMat.map.offset.x=T*.004;seaMat.map.offset.y=T*.002;TX.wallT.offset.y=-T*.25;if(mistMesh)mistMesh.material.uniforms.time.value=T;
 const hs=clamp(dist*.9,34,420);sun.target.position.copy(controls.target);sun.position.copy(controls.target).addScaledVector(SUNDIR,hs*2.2+60);const sc2=sun.shadow.camera;sc2.left=-hs;sc2.right=hs;sc2.top=hs;sc2.bottom=-hs;sc2.near=1;sc2.far=hs*5+200;sc2.updateProjectionMatrix();
 const u=post.uniforms;u.invP.value.copy(camera.projectionMatrixInverse);u.camW.value.copy(camera.matrixWorld);u.camD.value=Math.max(5,dist);u.fA.value=dist*1.0+60;u.fB.value=dist*2.5+420;u.time.value=T;
 renderer.setRenderTarget(rt);renderer.setClearColor(0xffffff,1);renderer.clear();renderer.render(scene,camera);renderer.setRenderTarget(null);renderer.render(quadScene,quadCam)}
{const FM=new Map();const mk=m=>{if(FM.has(m))return FM.get(m);if(!m||!m.isMaterial||m.transparent||m.isShaderMaterial){FM.set(m,m);return m;}const n=m.clone();const ob=m.onBeforeCompile;n.onBeforeCompile=(sh,r)=>{if(ob)ob.call(n,sh,r);sh.fragmentShader=sh.fragmentShader.replace('#include <opaque_fragment>','#include <opaque_fragment>\ngl_FragColor.a=0.8;');};n.customProgramCacheKey=()=>'fig|'+(m.customProgramCacheKey?m.customProgramCacheKey():'');FM.set(m,n);return n;};
 PLACES.forEach(p=>p.ag&&p.ag.traverse(o=>{if(o.isMesh||o.isSkinnedMesh){o.material=Array.isArray(o.material)?o.material.map(mk):mk(o.material);}}));}
renderer.setAnimationLoop(()=>frame(clock.getDelta()));
$('load').style.opacity=0;setTimeout(()=>$('load').remove(),900);
window.XYJ={__run:runPlace,PLACES,camera,controls,flyTo,frame,scene,renderer,pause:v=>paused=v,
 seek(name,si,fr=.6){const p=PLACES.find(q=>q.name===name);p.si=-1;let g=0;p.ag.visible=true;while(g++<4000){runPlace(p,T+=.05,.05);if(p.si===si&&p.tt>=p.story[si][0]*fr)break}return p},
 view(name,cx,cy,cz,lx=0,ly=2.4,lz=0){const p=PLACES.find(q=>q.name===name);tween=null;active=p;camera.position.set(p.x+cx,p.y+cy,p.z+cz);controls.target.set(p.x+lx,p.y+ly,p.z+lz);controls.update()},
 face(name,an,d=5,h=2.4,side=0){const a=this.actor(name,an),P=new THREE.Vector3();a.g.getWorldPosition(P);const ry=a.g.rotation.y+side;tween=null;camera.position.set(P.x+Math.sin(ry)*d,P.y+h+.4,P.z+Math.cos(ry)*d);controls.target.set(P.x,P.y+h,P.z);controls.update()},
 actor(name,an){return PLACES.find(q=>q.name===name).actors.find(a=>a.name===an)},
 stats(){return{places:PLACES.length,actors:PLACES.reduce((s,p)=>s+p.actors.length,0),kinds:Object.keys(PROTO).length,calls:renderer.info.render.calls,tris:renderer.info.render.triangles}}};
