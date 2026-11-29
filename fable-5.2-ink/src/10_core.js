import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

// ============ 基础工具 ============
let _s=20261129;
const rnd=()=>{_s|=0;_s=_s+0x6D2B79F5|0;let t=Math.imul(_s^_s>>>15,1|_s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const R=(a=1,b)=>b===undefined?rnd()*a:a+rnd()*(b-a);
const lerp=(a,b,t)=>a+(b-a)*t, clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const ez=u=>{u=clamp(u);return u*u*(3-2*u)};
const seg=(u,a,b)=>clamp((u-a)/(b-a));
const PI=Math.PI;
const h2=(x,y)=>{const n=Math.sin(x*127.1+y*311.7)*43758.5453;return n-Math.floor(n)};
function vn(x,y){const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi,u=xf*xf*(3-2*xf),v=yf*yf*(3-2*yf);return lerp(lerp(h2(xi,yi),h2(xi+1,yi),u),lerp(h2(xi,yi+1),h2(xi+1,yi+1),u),v)}
const fbm=(x,y)=>vn(x,y)*.5+vn(x*2.1+7,y*2.1)*.25+vn(x*4.3,y*4.3+3)*.125+vn(x*8.7,y*8.7)*.0625;

// ============ 渲染器 ============
const canvas=document.getElementById('c');
const renderer=new THREE.WebGLRenderer({canvas,antialias:false,powerPreference:'high-performance'});
const DPR=Math.min(window.devicePixelRatio||1,2);
renderer.setPixelRatio(1);
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
const PAPER=new THREE.Color(0xefe6d2);
const scene=new THREE.Scene();
const camera=new THREE.PerspectiveCamera(42,1,1,5200);
const hemi=new THREE.HemisphereLight(0xfffaf0,0x8a8f96,1.55);scene.add(hemi);
const sun=new THREE.DirectionalLight(0xfff3dd,2.6);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0006;sun.shadow.normalBias=.06;sun.shadow.radius=4;
scene.add(sun,sun.target);
const SUNDIR=new THREE.Vector3(.55,1,.6).normalize();

// ============ 贴图 ============
const TX={};
const fillc=(g,s,c)=>{g.fillStyle=c;g.fillRect(0,0,s,s)};
const TD={
 cloth(g,s){fillc(g,s,'#fbfbfb');for(let y=0;y<s;y+=3){g.fillStyle='rgba(0,0,0,.05)';g.fillRect(0,y,s,1)}for(let x=0;x<s;x+=3){g.fillStyle='rgba(0,0,0,.035)';g.fillRect(x,0,1,s)}
  for(let i=0;i<26;i++){const x=R(s),w=R(2,9);const gr=g.createLinearGradient(x,0,x+w,0);gr.addColorStop(0,'rgba(30,20,20,0)');gr.addColorStop(.5,`rgba(30,20,20,${R(.08,.22)})`);gr.addColorStop(1,'rgba(30,20,20,0)');g.fillStyle=gr;g.fillRect(x,0,w,s)}},
 fur(g,s){fillc(g,s,'#f1f1f1');for(let i=0;i<1500;i++){const x=R(s),y=R(s);g.strokeStyle=`rgba(${R()<.2?'255,255,255':'35,22,10'},${R(.12,.45)})`;g.lineWidth=R(.6,1.6);g.beginPath();g.moveTo(x,y);g.lineTo(x+R(-4,4),y+R(6,15));g.stroke()}},
 kasaya(g,s){fillc(g,s,'#b4231c');for(let i=0;i<300;i++){g.fillStyle=`rgba(${R()<.5?'120,10,10':'225,70,50'},.18)`;g.beginPath();g.arc(R(s),R(s),R(2,7),0,7);g.fill()}
  const n=4,c=s/n;g.strokeStyle='#e9bf45';for(let i=0;i<=n;i++){for(const d of[-3,3]){g.lineWidth=2.2;g.beginPath();g.moveTo(i*c+d,0);g.lineTo(i*c+d,s);g.stroke();g.beginPath();g.moveTo(0,i*c+d);g.lineTo(s,i*c+d);g.stroke()}}
  for(let i=0;i<n;i++)for(let j=0;j<n;j++){const x=i*c+c/2,y=j*c+c/2;g.strokeStyle='#f3d46a';g.lineWidth=1.6;g.beginPath();g.arc(x,y,c*.2,0,7);g.stroke();g.beginPath();for(let k=0;k<4;k++){const a=k*PI/2;g.moveTo(x,y);g.quadraticCurveTo(x+Math.cos(a+.6)*c*.2,y+Math.sin(a+.6)*c*.2,x+Math.cos(a)*c*.3,y+Math.sin(a)*c*.3)}g.stroke();g.fillStyle='#f3d46a';g.fillRect(i*c-4,j*c-4,8,8)}},
 tiger(g,s){fillc(g,s,'#e6a033');const gr=g.createLinearGradient(0,0,s,0);gr.addColorStop(0,'rgba(255,240,200,.5)');gr.addColorStop(.3,'rgba(255,240,200,0)');gr.addColorStop(.7,'rgba(160,70,0,.25)');gr.addColorStop(1,'rgba(255,240,200,.5)');g.fillStyle=gr;g.fillRect(0,0,s,s);
  g.fillStyle='#17110c';for(let i=0;i<34;i++){const y=R(s),x=R(s),l=R(30,80),w=R(4,10);g.beginPath();g.moveTo(x,y);g.bezierCurveTo(x+l*.3,y-w*2,x+l*.6,y+w*2,x+l,y+R(-8,8));g.bezierCurveTo(x+l*.6,y+w*3,x+l*.3,y-w,x,y);g.fill()}},
 leopard(g,s){fillc(g,s,'#d9b56a');for(let i=0;i<120;i++){g.strokeStyle='#2a1c10';g.lineWidth=3;g.beginPath();g.arc(R(s),R(s),R(4,8),R(6),R(6)+4);g.stroke()}},
 tile(g,s){fillc(g,s,'#f2f2f2');const n=8,c=s/n;for(let j=0;j<n;j++){const gr=g.createLinearGradient(0,j*c,0,j*c+c);gr.addColorStop(0,'rgba(0,0,0,.28)');gr.addColorStop(.35,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,0,0,.12)');g.fillStyle=gr;g.fillRect(0,j*c,s,c);
  for(let i=0;i<n;i++){g.strokeStyle='rgba(20,18,16,.75)';g.lineWidth=2;g.beginPath();g.arc(i*c+c/2,j*c,c*.48,0,PI);g.stroke();g.strokeStyle='rgba(20,18,16,.3)';g.beginPath();g.moveTo(i*c,j*c);g.lineTo(i*c,j*c+c);g.stroke()}}},
 stone(g,s){fillc(g,s,'#f0efec');const n=4,c=s/n;for(let j=0;j<n*2;j++)for(let i=-1;i<n;i++){const x=i*c+(j%2)*c/2,y=j*c/2;g.fillStyle=`rgba(60,60,60,${R(0,.16)})`;g.fillRect(x,y,c,c/2);g.strokeStyle='rgba(30,28,26,.6)';g.lineWidth=1.6;g.strokeRect(x+R(-1,1),y,c,c/2)}
  for(let i=0;i<200;i++){g.fillStyle='rgba(40,40,40,.12)';g.fillRect(R(s),R(s),R(1,4),R(1,3))}},
 steps(g,s){fillc(g,s,'#f1f0ec');for(let j=0;j<8;j++){const y=j*s/8;g.fillStyle='rgba(0,0,0,.3)';g.fillRect(0,y,s,3);g.fillStyle='rgba(0,0,0,.08)';g.fillRect(0,y+3,s,8);for(let i=0;i<6;i++){g.fillStyle='rgba(0,0,0,.2)';g.fillRect(R(s),y,1.5,s/8)}}},
 bark(g,s){fillc(g,s,'#ededed');for(let i=0;i<260;i++){const x=R(s),y=R(s);g.strokeStyle=`rgba(20,14,10,${R(.2,.7)})`;g.lineWidth=R(1,3.5);g.beginPath();g.moveTo(x,y);g.bezierCurveTo(x+R(-6,6),y+R(10,20),x+R(-6,6),y+R(20,35),x+R(-4,4),y+R(35,60));g.stroke()}
  for(let i=0;i<30;i++){g.strokeStyle='rgba(20,14,10,.6)';g.lineWidth=2;g.beginPath();g.ellipse(R(s),R(s),R(4,8),R(7,12),0,0,7);g.stroke()}},
 rock(g,s){const gr=g.createLinearGradient(0,0,0,s);gr.addColorStop(0,'#6c9186');gr.addColorStop(.3,'#a4bcae');gr.addColorStop(.65,'#e2e7da');gr.addColorStop(1,'#ffffff');g.fillStyle=gr;g.fillRect(0,0,s,s);
  for(let i=0;i<820;i++){const x=R(s),y=Math.pow(R(),1.5)*s,l=R(14,60)*(1.2-y/s);g.strokeStyle=`rgba(18,20,20,${R(.15,.8)*(1.1-y/s)})`;g.lineWidth=R(.6,3.4);g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+R(-8,8),y+l*.5,x+R(-14,14),y+l);g.stroke();
   if(R()<.3){g.setLineDash([R(2,6),R(2,5)]);g.beginPath();g.moveTo(x+4,y);g.lineTo(x+R(-6,10),y+l*.8);g.stroke();g.setLineDash([])}}
  for(let i=0;i<340;i++){const y=Math.pow(R(),2.4)*s*.6;g.fillStyle=`rgba(${R()<.5?'24,40,30':'40,70,50'},${R(.45,.9)})`;g.beginPath();g.ellipse(R(s),y,R(1.5,4.5),R(1,3),R(3),0,7);g.fill()}},
 redrock(g,s){const gr=g.createLinearGradient(0,0,0,s);gr.addColorStop(0,'#b5442a');gr.addColorStop(.5,'#d98a55');gr.addColorStop(1,'#f3dcc0');g.fillStyle=gr;g.fillRect(0,0,s,s);for(let i=0;i<400;i++){const x=R(s),y=R(s),l=R(14,50);g.strokeStyle=`rgba(60,14,8,${R(.1,.5)})`;g.lineWidth=R(.6,3);g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+R(-8,8),y+l*.5,x+R(-14,14),y+l);g.stroke()}},
 ground(g,s){fillc(g,s,'#f4f1e4');for(let i=0;i<900;i++){g.fillStyle=`rgba(${R()<.5?'96,118,84':'150,140,110'},${R(.03,.12)})`;g.beginPath();g.ellipse(R(s),R(s),R(3,22),R(2,9),R(3),0,7);g.fill()}
  for(let i=0;i<500;i++){const x=R(s),y=R(s);g.strokeStyle=`rgba(40,60,40,${R(.15,.4)})`;g.lineWidth=1;g.beginPath();g.moveTo(x,y);g.lineTo(x+R(-2,2),y-R(2,6));g.stroke()}},
 water(g,s){fillc(g,s,'#f7fbfb');for(let i=0;i<70;i++){const x=R(s),y=R(s),l=R(20,70);g.strokeStyle=`rgba(40,70,90,${R(.15,.5)})`;g.lineWidth=R(.8,2);g.beginPath();g.moveTo(x,y);g.bezierCurveTo(x+l*.25,y-5,x+l*.5,y+5,x+l,y);g.stroke();g.beginPath();g.moveTo(x-s,y);g.bezierCurveTo(x-s+l*.25,y-5,x-s+l*.5,y+5,x-s+l,y);g.stroke()}},
 fall(g,s){fillc(g,s,'#ffffff');for(let i=0;i<110;i++){const x=R(s);g.strokeStyle=`rgba(50,80,100,${R(.1,.45)})`;g.lineWidth=R(.8,2.5);g.beginPath();g.moveTo(x,0);g.lineTo(x+R(-3,3),s);g.stroke()}},
 wood(g,s){fillc(g,s,'#f0f0f0');for(let i=0;i<90;i++){const y=R(s);g.strokeStyle=`rgba(40,20,5,${R(.1,.4)})`;g.lineWidth=R(.6,2);g.beginPath();g.moveTo(0,y);g.bezierCurveTo(s*.3,y+R(-5,5),s*.6,y+R(-5,5),s,y);g.stroke()}},
 scale(g,s){fillc(g,s,'#f3f3f3');const n=8,c=s/n;for(let j=0;j<n*2+1;j++)for(let i=-1;i<n+1;i++){const x=i*c+(j%2)*c/2,y=j*c/2;g.strokeStyle='rgba(15,12,10,.75)';g.lineWidth=2;g.beginPath();g.arc(x+c/2,y-c*.1,c*.5,.15,PI-.15);g.stroke();g.fillStyle='rgba(255,255,255,.5)';g.beginPath();g.arc(x+c/2,y+c*.1,c*.1,0,7);g.fill()}},
 brocade(g,s){fillc(g,s,'#f5f5f5');const n=4,c=s/n;for(let i=0;i<n;i++)for(let j=0;j<n;j++){const x=i*c+c/2+(j%2)*c/2,y=j*c+c/2;g.strokeStyle='rgba(120,70,0,.7)';g.lineWidth=2.5;g.beginPath();g.arc(x,y,c*.3,0,7);g.stroke();g.beginPath();g.arc(x,y,c*.15,0,7);g.stroke();for(let k=0;k<8;k++){const a=k*PI/4;g.beginPath();g.moveTo(x+Math.cos(a)*c*.15,y+Math.sin(a)*c*.15);g.lineTo(x+Math.cos(a)*c*.3,y+Math.sin(a)*c*.3);g.stroke()}}
  for(let i=0;i<16;i++){const x=R(s),w=R(2,8);g.fillStyle='rgba(30,20,20,.1)';g.fillRect(x,0,w,s)}},
 leaf(g,s){fillc(g,s,'#f4f4f4');for(let i=0;i<700;i++){g.fillStyle=`rgba(10,25,15,${R(.1,.55)})`;g.beginPath();g.ellipse(R(s),R(s),R(2,7),R(1,3),R(3),0,7);g.fill()}},
 needle(g,s){fillc(g,s,'#e6e6e6');for(let i=0;i<900;i++){const x=R(s),y=R(s),a=R(7),l=R(5,14);g.strokeStyle=`rgba(8,20,14,${R(.3,.9)})`;g.lineWidth=1.2;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l);g.stroke()}},
 wall(g,s){fillc(g,s,'#fbfaf6');for(let i=0;i<40;i++){g.fillStyle=`rgba(90,80,60,${R(.03,.1)})`;g.fillRect(R(s),R(s),R(4,30),R(20,90))}},
 thatch(g,s){fillc(g,s,'#f1ecd8');for(let i=0;i<900;i++){const x=R(s),y=R(s);g.strokeStyle=`rgba(70,50,15,${R(.2,.6)})`;g.lineWidth=1.3;g.beginPath();g.moveTo(x,y);g.lineTo(x+R(-3,3),y+R(10,26));g.stroke()}},
 lava(g,s){fillc(g,s,'#ffe9a0');for(let i=0;i<200;i++){g.strokeStyle=`rgba(200,40,10,${R(.3,.8)})`;g.lineWidth=R(1,4);const x=R(s),y=R(s);g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+R(-10,10),y-20,x+R(-6,6),y-R(30,60));g.stroke()}},
 web(g,s){g.clearRect(0,0,s,s);g.strokeStyle='rgba(250,250,250,.95)';g.lineWidth=2;const c=s/2;for(let k=0;k<12;k++){const a=k*PI/6;g.beginPath();g.moveTo(c,c);g.lineTo(c+Math.cos(a)*c,c+Math.sin(a)*c);g.stroke()}for(let r=14;r<c;r+=14){g.beginPath();for(let k=0;k<=12;k++){const a=k*PI/6,rr=r*(k%2?.93:1);g[k?'lineTo':'moveTo'](c+Math.cos(a)*rr,c+Math.sin(a)*rr)}g.stroke()}},
 bone(g,s){fillc(g,s,'#f6f2e6');for(let i=0;i<60;i++){g.strokeStyle='rgba(60,50,30,.3)';g.beginPath();const x=R(s),y=R(s);g.moveTo(x,y);g.lineTo(x+R(-9,9),y+R(-9,9));g.stroke()}},
 bagua(g,s){fillc(g,s,'#f3f3f3');g.fillStyle='#1b1714';for(let k=0;k<8;k++){const x=k*s/8+6;for(let r=0;r<3;r++){const y=s*.35+r*14;if((k>>r)&1)g.fillRect(x,y,s/8-12,7);else{g.fillRect(x,y,(s/8-12)*.4,7);g.fillRect(x+(s/8-12)*.6,y,(s/8-12)*.4,7)}}}},
 cloud(g,s){fillc(g,s,'#ffffff');for(let i=0;i<40;i++){const x=R(s),y=R(s),r=R(8,22);g.strokeStyle=`rgba(70,80,100,${R(.12,.35)})`;g.lineWidth=1.6;g.beginPath();g.arc(x,y,r,PI,PI*1.9);g.stroke();g.beginPath();g.arc(x+r*.7,y+3,r*.5,PI*1.1,PI*2);g.stroke()}},
 brick(g,s){fillc(g,s,'#eeeeee');const n=8,c=s/n;for(let j=0;j<n*2;j++)for(let i=-1;i<n;i++){const x=i*c+(j%2)*c/2,y=j*c/2;g.fillStyle=`rgba(50,50,60,${R(0,.2)})`;g.fillRect(x,y,c,c/2);g.strokeStyle='rgba(25,25,28,.6)';g.lineWidth=1.3;g.strokeRect(x,y,c,c/2)}},
 road(g,s){fillc(g,s,'#f6efdc');for(let i=0;i<260;i++){g.fillStyle=`rgba(110,90,60,${R(.08,.3)})`;g.beginPath();g.ellipse(R(s),R(s),R(2,9),R(1,4),0,0,7);g.fill()}for(const x of[6,s-8]){g.fillStyle='rgba(50,40,30,.5)';for(let y=0;y<s;y+=R(6,18))g.fillRect(x+R(-2,2),y,3,R(3,10))}},
};
function tex(spec){ if(TX[spec])return TX[spec]; const [k,rep]=spec.split('@'); let base=TX[k];
 if(!base){const s=256,c=document.createElement('canvas');c.width=c.height=s;const g=c.getContext('2d');TD[k](g,s);base=new THREE.CanvasTexture(c);base.wrapS=base.wrapT=THREE.RepeatWrapping;base.colorSpace=THREE.SRGBColorSpace;base.anisotropy=4;TX[k]=base}
 if(!rep)return base; const t=base.clone();const [a,b]=rep.split('x').map(Number);t.repeat.set(a,b??a);t.needsUpdate=true;return TX[spec]=t}
function textTex(str,fg='#e8c15a',bg='#2a2320',vert=false){const k='T'+str+fg+bg+vert;if(TX[k])return TX[k];const n=[...str].length,c=document.createElement('canvas');c.width=vert?80:80*n;c.height=vert?80*n:80;const g=c.getContext('2d');
 if(bg){g.fillStyle=bg;g.fillRect(0,0,c.width,c.height);g.strokeStyle=fg;g.lineWidth=4;g.strokeRect(4,4,c.width-8,c.height-8)}
 g.fillStyle=fg;g.font='bold 58px "Kaiti SC","STKaiti","KaiTi","楷体","AR PL UKai CN",serif';g.textAlign='center';g.textBaseline='middle';[...str].forEach((ch,i)=>g.fillText(ch,vert?40:40+80*i,vert?42+80*i:42));
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return TX[k]=t}

// ============ 材质 ============
const GRAD=(()=>{const d=new Uint8Array([98,98,98,255,168,168,168,255,224,224,224,255,255,255,255,255]);const t=new THREE.DataTexture(d,4,1,THREE.RGBAFormat);t.minFilter=t.magFilter=THREE.NearestFilter;t.needsUpdate=true;return t})();
const MC={};
function M(color,tx,o){const k=color+'|'+(tx||'')+'|'+(o?JSON.stringify(o):'');if(MC[k])return MC[k];
 const m=new THREE.MeshToonMaterial({color,gradientMap:GRAD,map:tx?(typeof tx==='string'?tex(tx):tx):null,...(o||{})});return MC[k]=m}
const M2=(c,tx,o)=>M(c,tx,{side:THREE.DoubleSide,...(o||{})});
function MB(color,o){const k='B'+color+(o?JSON.stringify(o):'');return MC[k]||(MC[k]=new THREE.MeshBasicMaterial({color,...(o||{})}))}
const INK=0x1b1714,GOLD=0xe2b23c,WHITE=0xfbf8ee,RED=0xb8281f;

// ============ 几何快捷 ============
const GEO={};const geo=(k,f)=>GEO[k]||(GEO[k]=f());
const sphG=new THREE.SphereGeometry(1,18,12),boxG=new THREE.BoxGeometry(1,1,1);
const sh=o=>{o.castShadow=o.receiveShadow=true;return o};
function S(m,r,x=0,y=0,z=0,sx=1,sy=1,sz=1){const o=new THREE.Mesh(sphG,m);o.position.set(x,y,z);o.scale.set(r*sx,r*sy,r*sz);return sh(o)}
function B(m,w,h,d,x=0,y=0,z=0,rx=0,ry=0,rz=0){const o=new THREE.Mesh(boxG,m);o.position.set(x,y,z);o.scale.set(w,h,d);o.rotation.set(rx,ry,rz);return sh(o)}
function C(m,rt,rb,h,x=0,y=0,z=0,rx=0,ry=0,rz=0,n=10,open=false){const g=geo(`c${rt}|${rb}|${h}|${n}|${open}`,()=>new THREE.CylinderGeometry(rt,rb,h,n,1,open));const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.rotation.set(rx,ry,rz);return sh(o)}
function TB(m,pts,r,n=12,rs=6,taper=0){const curve=new THREE.CatmullRomCurve3(pts.map(p=>new THREE.Vector3(...p)));const g=new THREE.TubeGeometry(curve,n,r,rs,false);
 if(taper){const p=g.attributes.position,c=new THREE.Vector3();for(let i=0;i<=n;i++){curve.getPointAt(i/n,c);const k=1-taper*i/n;for(let j=0;j<=rs;j++){const id=i*(rs+1)+j;p.setXYZ(id,c.x+(p.getX(id)-c.x)*k,c.y+(p.getY(id)-c.y)*k,c.z+(p.getZ(id)-c.z)*k)}}}
 return sh(new THREE.Mesh(g,m))}
function LA(m,prof,n=14,x=0,y=0,z=0){const g=new THREE.LatheGeometry(prof.map(p=>new THREE.Vector2(p[0],p[1])),n);const o=new THREE.Mesh(g,m);o.position.set(x,y,z);return sh(o)}
function TR(m,r,t,x=0,y=0,z=0,rx=0,ry=0,rz=0,arc=PI*2){const g=geo(`t${r}|${t}|${arc}`,()=>new THREE.TorusGeometry(r,t,6,18,arc));const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.rotation.set(rx,ry,rz);return sh(o)}
function G(name,x=0,y=0,z=0,...ch){const g=new THREE.Group();g.name=name||'';g.position.set(x,y,z);ch.forEach(c=>c&&g.add(c));return g}
const sc=(o,x,y,z)=>{o.scale.multiply(new THREE.Vector3(x,y??x,z??x));return o};
const rot=(o,x,y,z)=>{o.rotation.set(x,y,z);return o};
const at=(o,x,y,z)=>{o.position.set(x,y,z);return o};
function PL(m,w,h,x=0,y=0,z=0,rx=0,ry=0,rz=0){const o=new THREE.Mesh(geo('pl',()=>new THREE.PlaneGeometry(1,1)),m);o.scale.set(w,h,1);o.position.set(x,y,z);o.rotation.set(rx,ry,rz);return sh(o)}

// 合并：把无名子节点里的网格按材质合并，保留有名字的关节
function bake(g){ g.updateMatrixWorld(true);const inv=new THREE.Matrix4().copy(g.matrixWorld).invert(),by=new Map(),rm=[],named=[];
 (function walk(o){for(const c of o.children){ if(c.name||c.userData.keep){named.push(c);continue}
   if(c.isMesh&&c.geometry&&!c.isInstancedMesh){let ge=c.geometry.index?c.geometry.toNonIndexed():c.geometry.clone();for(const k of Object.keys(ge.attributes))if(k!=='position'&&k!=='normal'&&k!=='uv')ge.deleteAttribute(k);
     if(!ge.attributes.uv)ge.setAttribute('uv',new THREE.BufferAttribute(new Float32Array(ge.attributes.position.count*2),2));
     const mm=new THREE.Matrix4().multiplyMatrices(inv,c.matrixWorld);ge.applyMatrix4(mm);if(mm.determinant()<0){const p=ge.attributes.position,nrm=ge.attributes.normal,uv=ge.attributes.uv;for(let i=0;i<p.count;i+=3){for(const a of[p,nrm,uv]){const s=a.itemSize;for(let k=0;k<s;k++){const t=a.array[(i+1)*s+k];a.array[(i+1)*s+k]=a.array[(i+2)*s+k];a.array[(i+2)*s+k]=t}}}}
     if(!by.has(c.material))by.set(c.material,[]);by.get(c.material).push(ge);if(c.parent===g)rm.push(c)}
   if(!c.isMesh||c.children.length){walk(c);if(c.parent===g&&!c.isMesh)rm.push(c)} }})(g);
 // 有名字的节点若不在g直接下面，需保持原层级——只允许无名组内不含有名节点
 named.forEach(c=>{if(c.parent!==g)g.attach(c)});
 rm.forEach(c=>g.remove(c));
 for(const [m,list] of by){const ge=list.length>1?mergeGeometries(list,false):list[0];const o=new THREE.Mesh(ge,m);o.castShadow=o.receiveShadow=true;if(m.userData.noShadow)o.castShadow=false;g.add(o)}
 named.forEach(c=>{if(!c.userData.keep)bake(c)});return g}
