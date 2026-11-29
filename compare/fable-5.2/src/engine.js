/* ---------- places table (story order) ---------- */
const PL=[['花果山',440,70,4,30,0x5aa04a],['东海龙宫',440,-110,-30,32,0x3a8a8a],['地府',262,152,-14,28,0x3a2a30],['天宫',255,-185,112,30],['凌霄宝殿',150,-240,128,30],['蟠桃园',45,-205,118,28],['大闹天宫',165,-135,100,30],['兜率宫',-60,-240,130,26],['普陀山',60,305,4,26,0x5aa860],
 ['长安',230,-60,5,30,0xa8a078],['五行山',194,20,5,26,0x7a9a58],['鹰愁涧',158,100,5,24,0x6a8a5a],['黑风山',122,20,6,26,0x4a6a40],['广寒宫',-170,-200,122,26],['高老庄',86,-60,5,26,0x9aaa50],['黄风岭',50,20,7,25,0xb8a060],['流沙河',14,100,3,26,0xc8b070],['五庄观',-22,20,6,26,0x6aa050],
 ['白虎岭',-58,-60,8,25,0x9a9480],['平顶山',-94,20,7,26,0x7a9060],['火云洞',-130,100,7,25,0x8a7050],['车迟国',-166,20,5,28,0xa8a070],['通天河',-202,-60,3,27,0x8ab0a0],['金兜山',-238,20,8,25,0x808a80],['女儿国',-274,100,5,28,0x80b860],['火焰山',-310,20,6,30,0xa03a1a],
 ['小雷音寺',-346,-60,7,25,0x90a060],['盘丝洞',-382,20,6,26,0x607050],['狮驼岭',-418,100,8,28,0x6a6260],['比丘国',-454,20,5,27,0xa0a078],['无底洞',-490,-60,7,25,0x5a6a4a],['灵山',-535,25,14,34,0xb8c070]];
const sky=y=>y>60;
function noise(x,z){return sin(x*.021+1.3)*cos(z*.027+.7)*.5+sin(x*.047+z*.033)*.3+sin(x*.11-z*.09+2)*.2;}
function TH(x,z){const d=Math.max(abs(x+150)-455,abs(z+25)-240)+noise(x*1.7,z*1.7)*22;const m=sst(14,-14,d);
 let dm=1e9;for(const p of PL){if(sky(p[3]))continue;const q=Math.hypot(x-p[1],z-p[2])-p[4];if(q<dm)dm=q;}
 const ridge=1-abs(noise(x*1.9+40,z*1.9-70));let h=5+(noise(x,z)*.5+.5)*7+sst(22,120,dm)*(14+ridge*ridge*44)*m;
 h=lerp(-33+noise(x*3,z*3)*1.5,h,m);
 for(const p of PL){if(sky(p[3]))continue;const q=Math.hypot(x-p[1],z-p[2]);h=lerp(h,p[3],1-sst(p[4],p[4]+24,q));}
 if(abs(x-440)<9&&z>-82&&z<32)h=Math.min(h,lerp(-30,-6,sst(-20,32,z)));
 return h;}
/* ---------- renderer / scene ---------- */
const renderer=new T3.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio||1,2));document.body.appendChild(renderer.domElement);
const scene=new T3.Scene();scene.background=new T3.Color(0xa9d3ee);scene.fog=new T3.Fog(0xbfe0f2,520,1900);
const camera=new T3.PerspectiveCamera(45,1,1,4000);
scene.add(new T3.HemisphereLight(0xdcefff,0x6a6a50,.78));const sun=new T3.DirectionalLight(0xfff4dc,.85);sun.position.set(300,500,400);scene.add(sun);
/* terrain */
(function(){const W=1500,D=900,sx=300,sz=180,g=new T3.PlaneGeometry(W,D,sx,sz).rotateX(-PI/2).translate(-70,0,20);const p=g.attributes.position,col=[],c=new T3.Color(),c2=new T3.Color();
 for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),h=TH(x,z);p.setY(i,h);
  if(h<-.5)c.setHex(0x2a6f7a).lerp(c2.setHex(0xc8b888),sst(-12,-.5,h));else if(h<2)c.setHex(0xd8c890);else if(h<32)c.setHex(0x6fa052).lerp(c2.setHex(0x52803e),noise(x*4,z*4)*.5+.5).lerp(c2.setHex(0x8a8468),sst(16,32,h));else c.setHex(0x8a8468).lerp(c2.setHex(0xf4f6fa),sst(50,64,h));
  for(const q of PL){if(sky(q[3])||!q[5])continue;const d=Math.hypot(x-q[1],z-q[2]);const w=1-sst(q[4]*.8,q[4]+18,d);if(w>0)c.lerp(c2.setHex(q[5]),w*.85);}
  const n=.94+noise(x*9,z*9)*.06;col.push(c.r*n,c.g*n,c.b*n);}
 g.setAttribute('color',new T3.Float32BufferAttribute(col,3));g.computeVertexNormals();scene.add(new T3.Mesh(g,new T3.MeshLambertMaterial({vertexColors:true})));})();
const FLAMES=[],FOAM=[],RAINS=[],SWIRLS=[],TICK=[];
/* water textures */
function streakTex(a,b){const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');g.fillStyle=a;g.fillRect(0,0,128,128);for(let i=0;i<70;i++){g.fillStyle=b;g.globalAlpha=R(.15,.7);g.fillRect(R(128),R(128),R(1,4),R(10,50));}const t=new T3.CanvasTexture(c);t.wrapS=t.wrapT=T3.RepeatWrapping;return t;}
const TEXFALL=streakTex('#8fd0f0','#ffffff'),TEXWALL=streakTex('#2a8ac0','#bff0ff');
const TEXCAU=(function(){const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');g.fillStyle='#000';g.fillRect(0,0,256,256);g.strokeStyle='#bff';g.lineWidth=2.5;for(let i=0;i<60;i++){g.globalAlpha=R(.2,.8);g.beginPath();const x=R(256),y=R(256);g.moveTo(x,y);g.bezierCurveTo(x+R(-40,40),y+R(-40,40),x+R(-50,50),y+R(-50,50),x+R(-60,60),y+R(-60,60));g.stroke();}const t=new T3.CanvasTexture(c);t.wrapS=t.wrapT=T3.RepeatWrapping;return t;})();
/* sea with parted water-way to the dragon palace */
const SEAHOLE={x:440,z:-110,r:35,hw:8,z2:26};
(function(){const H=SEAHOLE,sh=new T3.Shape();sh.moveTo(-1100,-900);sh.lineTo(1100,-900);sh.lineTo(1100,900);sh.lineTo(-1100,900);sh.closePath();
 const pts=[],dl=Math.asin(H.hw/H.r);for(let i=0;i<=48;i++){const a=PI/2+dl+(2*PI-2*dl)*i/48;pts.push(new T3.Vector2(H.x+cos(a)*H.r,H.z+sin(a)*H.r));}
 pts.push(new T3.Vector2(H.x+H.hw,H.z2),new T3.Vector2(H.x-H.hw,H.z2));
 const hole=new T3.Path();hole.moveTo(pts[0].x,-pts[0].y);for(let i=1;i<pts.length;i++)hole.lineTo(pts[i].x,-pts[i].y);hole.closePath();sh.holes.push(hole);
 const sg=new T3.ShapeGeometry(sh).rotateX(-PI/2);const sea=new T3.Mesh(sg,new T3.MeshPhongMaterial({color:0x2f86b8,transparent:true,opacity:.8,shininess:90,specular:0x99ccdd}));scene.add(sea);
 const P=[],U=[],I=[];let u=0;const n=pts.length;for(let i=0;i<=n;i++){const a=pts[i%n];if(i)u+=a.distanceTo(pts[(i-1)%n]);P.push(a.x,0,a.y,a.x,-35,a.y);U.push(u/22,1,u/22,0);if(i<n){const k=i*2;I.push(k,k+1,k+2,k+1,k+3,k+2);}}
 const wg=new T3.BufferGeometry();wg.setAttribute('position',new T3.Float32BufferAttribute(P,3));wg.setAttribute('uv',new T3.Float32BufferAttribute(U,2));wg.setIndex(I);
 scene.add(new T3.Mesh(wg,new T3.MeshBasicMaterial({map:TEXWALL,transparent:true,opacity:.5,side:T3.DoubleSide,depthWrite:false})));
 const fp=[];for(let i=0;i<=n;i++){const a=pts[i%n];fp.push(new T3.Vector3(a.x,.2,a.y));}
 for(let i=0;i<n;i+=1){const a=pts[i];const m=sph(scene,GL(0xffffff),R(.8,1.5),a.x+R(-.5,.5),.1,a.y+R(-.5,.5),.4);m.userData.foam=R(6);FOAM.push(m);}
})();
/* sky dome clouds + far decor */
function cloud(p,x,y,z,s,c){const g=grp(p,x,y,z);for(let i=0;i<6;i++)sph(g,c||0xffffff,s*R(.5,1),R(-s,s)*1.3,R(-s,s)*.2,R(-s,s)*.7,.55);return g;}
(function(){const g=grp(scene);for(let i=0;i<46;i++)cloud(g,R(-800,650),R(150,260),R(-520,420),R(10,26));bake(g);})();
/* ---------- fx ---------- */
const PUFFS=[];for(let i=0;i<70;i++){const m=new T3.Mesh(GEO.sph,new T3.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));m.visible=false;scene.add(m);PUFFS.push({m,t:9,l:1});}
let _pi=0;function puff(x,y,z,c,s,n){for(let i=0;i<(n||8);i++){const p=PUFFS[_pi=(_pi+1)%70];p.m.material.color.setHex(c);p.m.position.set(x+R(-s,s)*.5,y+R(-s,s)*.5,z+R(-s,s)*.5);p.v=[R(-1,1)*s,R(.2,1.4)*s,R(-1,1)*s];p.s=s*R(.3,.6);p.t=0;p.l=R(.7,1.3);p.m.visible=true;}}
function flashAt(x,y,z,c,s){const p=PUFFS[_pi=(_pi+1)%70];p.m.material.color.setHex(c);p.m.position.set(x,y,z);p.v=[0,0,0];p.s=s;p.t=0;p.l=.45;p.m.visible=true;}
const FM1=new T3.MeshBasicMaterial({color:0xff5a10,transparent:true,opacity:.85,depthWrite:false}),FM2=new T3.MeshBasicMaterial({color:0xffd040,transparent:true,opacity:.9,depthWrite:false});
function flame(p,x,y,z,s,m1,m2){const g=grp(p,x,y,z);g.userData.nb=1;const a=new T3.Mesh(GEO.cone,m1||FM1);a.scale.set(.5,1.6,.5);a.position.y=.8;const b=new T3.Mesh(GEO.cone,m2||FM2);b.scale.set(.28,1,.28);b.position.y=.5;g.add(a,b);g.scale.setScalar(s);g.userData.s=s;g.userData.ph=R(9);FLAMES.push(g);return g;}
function mkRain(P,r,h){const v=[];for(let i=0;i<360;i++){const x=R(-r,r),z=R(-r,r),y=R(0,h);v.push(x,y,z,x+.15,y-1.4,z);}const g=new T3.BufferGeometry();g.setAttribute('position',new T3.Float32BufferAttribute(v,3));const l=new T3.LineSegments(g,new T3.LineBasicMaterial({color:0xcfe8ff,transparent:true,opacity:.7}));l.userData.h=h;l.visible=false;RAINS.push(l);return P.prop(l);}
function mkSwirl(P,c,r,h,n,sz){const v=[];for(let i=0;i<(n||260);i++){const a=R(6.28),q=R(.2,1)*r;v.push(cos(a)*q,R(0,h),sin(a)*q);}const g=new T3.BufferGeometry();g.setAttribute('position',new T3.Float32BufferAttribute(v,3));const l=new T3.Points(g,new T3.PointsMaterial({color:c,size:sz||.5,transparent:true,opacity:.8}));l.visible=false;SWIRLS.push(l);return P.prop(l);}
function beam(P,c,r,h,x,y,z,op){const m=new T3.Mesh(cylGeo(1),new T3.MeshBasicMaterial({color:c,transparent:true,opacity:op||.45,depthWrite:false}));m.scale.set(r,h,r);m.position.set(x,y+h/2,z);return P.prop(m);}
/* ---------- actors ---------- */
const CS=1.6,ACTORS=[],SHM=new T3.MeshBasicMaterial({color:0,transparent:true,opacity:.22,depthWrite:false});
class Actor{
 constructor(P,name,forms,x,z,o){o=o||{};this.P=P;this.name=name;this.forms=Array.isArray(forms)?forms:[forms];this.g=new T3.Group();P.act.add(this.g);
  this.forms.forEach(f=>this.g.add(f.g));this.ph=R(6.28);this.sh=new T3.Mesh(GEO.disc,SHM);this.sh.position.y=.06;this.g.add(this.sh);
  this.home={x,z,y:o.y||0,r:o.r||0,act:o.act||'idle',vis:o.vis!==false,wp:o.wp!==false,fl:!!o.fl,sc:o.sc||1,lk:o.lk||null};this.desc=o.d;this.reset();ACTORS.push(this);P.actors.push(this);}
 get f(){return this.forms[this.fi];}
 reset(){const h=this.home;this.x=h.x;this.z=h.z;this.y=h.y;this.r=h.r;this.tr=null;this.act=h.act;this.fl=h.fl;this.tx=null;this.ty=null;this.lk=h.lk;this.fi=0;this.mt=-1;this.sc=this.tsc=h.sc;this.g.visible=h.vis;this.forms.forEach((f,i)=>f.g.visible=i==0);this.arm(h.wp);this.mact=null;this.mv=false;return this;}
 to(x,z,spd,y){this.tx=x;this.tz=z;this.spd=spd||5;if(y!==undefined){this.ty=y;this.yspd=abs(y-this.y)/(Math.hypot(x-this.x,z-this.z)/this.spd+.01);}return this;}
 at(x,z,y,r){this.x=x;this.z=z;if(y!==undefined)this.y=y;if(r!==undefined){this.r=r;this.tr=null;}this.tx=null;this.ty=null;return this;}
 up(y,spd){this.ty=y;this.yspd=spd||6;return this;}
 set(a){this.act=a;return this;}look(t){this.lk=t;return this;}fly(v){this.fl=v!==false;return this;}
 show(){this.g.visible=true;return this;}hide(){this.g.visible=false;return this;}
 arm(v){for(const f of this.forms)if(f.J.wp)f.J.wp.visible=v!==false;return this;}
 size(s,now){this.tsc=s;if(now)this.sc=s;return this;}
 wpos(v){return v.set(this.P.x+this.x,this.P.y+this.y,this.P.z+this.z);}
 puff(c,s){const f=this.f;puff(this.P.x+this.x,this.P.y+this.y+f.h*this.sc*.8,this.P.z+this.z,c||0x444444,s||Math.min(3.2,f.h*this.sc*.8),7);return this;}
 morph(i,c){if(i==this.fi&&this.mt<0)return this;this.mTo=i;this.mt=0;this.mc=c||0x3a3a40;this.puff(this.mc);return this;}
 update(dt,t){
  if(this.tx!==null){const dx=this.tx-this.x,dz=this.tz-this.z,d=Math.hypot(dx,dz),st=this.spd*dt;if(d<=st){this.x=this.tx;this.z=this.tz;this.tx=null;this.mv=false;}else{this.x+=dx/d*st;this.z+=dz/d*st;this.mv=true;this.tr=Math.atan2(dx,dz);}}else this.mv=false;
  if(this.ty!==null){const dy=this.ty-this.y,st=this.yspd*dt;if(abs(dy)<=st){this.y=this.ty;this.ty=null;}else this.y+=Math.sign(dy)*st;}
  if(!this.mv&&this.lk)this.tr=Math.atan2(this.lk.x-this.x,this.lk.z-this.z);
  if(this.tr!==null){let d=this.tr-this.r;while(d>PI)d-=2*PI;while(d<-PI)d+=2*PI;this.r+=d*Math.min(1,dt*9);}
  this.sc+=(this.tsc-this.sc)*Math.min(1,dt*3);let ms=1,spin=0;
  if(this.mt>=0){this.mt+=dt/1.0;if(this.mt>=.5&&this.fi!=this.mTo){this.f.g.visible=false;this.fi=this.mTo;this.f.g.visible=true;const f=this.f;flashAt(this.P.x+this.x,this.P.y+this.y+f.h*this.sc*.5,this.P.z+this.z,0xfff0b0,f.h*this.sc*.8);this.puff(this.mc);}
   if(this.mt>=1)this.mt=-1;else{ms=.12+.88*abs(1-2*this.mt);spin=this.mt*14;}}
  const f=this.f;this.g.position.set(this.x,this.y,this.z);this.g.rotation.y=this.r+spin;this.g.scale.setScalar(this.sc*ms*CS);
  this.sh.visible=!this.fl&&f.k!='x';this.sh.scale.setScalar(f.h*.26);this.sh.position.y=.06/CS;
  if(f.k=='x'){f.anim(t,this);if(this.act=='dead'){f.g.rotation.z=1.5;f.g.position.y=.4*f.s;}else{f.g.rotation.z=0;f.g.position.y=0;}return;}
  neutral(f);const act=this.mv?(this.mact||(f.k=='q'?'walk':this.fl?'fly':'walk')):this.act;
  (f.k=='h'?(POSE[act]||POSE.idle):(QPOSE[act]||QPOSE.idle))(f.J,t,this,f.g);f.g.position.y*=f.s;
 }
}
/* ---------- places ---------- */
const PLACES=[];
function mkPlace(i){const d=PL[i],P={i,name:d[0],x:d[1],z:d[2],y:d[3],R:d[4],c:{},fl:{},actors:[],props:[],story:[],si:-1,st:0,cam:{d:42,p:1.14,a:0,y:4}};
 P.root=grp(scene,P.x,P.y,P.z);P.s=grp(P.root);P.dyn=grp(P.root);P.act=grp(P.root);
 P.prop=function(o,bk){if(!o.parent)P.dyn.add(o);if(bk)bake(o);o.userData.h={p:o.position.clone(),r:o.rotation.clone(),s:o.scale.clone(),v:o.visible};P.props.push(o);return o;};
 P.G=function(x,y,z){return grp(null,x,y,z);};
 P.A=function(k,name,form,x,z,o){const a=new Actor(P,name,form,x,z,o);if(k)P.c[k]=a;return a;};
 P.reset=function(){for(const a of P.actors)a.reset();for(const o of P.props){const h=o.userData.h;o.position.copy(h.p);o.rotation.copy(h.r);o.scale.copy(h.s);o.visible=h.v;}P.onreset&&P.onreset();};
 P.restart=function(){P.si=-1;P.st=0;};
 PLACES.push(P);return P;}
function runStory(P,dt){if(!P.story.length)return;P.st+=dt;if(P.si<0||P.st>=P.story[P.si][0]){P.si++;P.st=0;P.fl={};if(P.si>=P.story.length)P.si=0;if(P.si==0)P.reset();const s=P.story[P.si];if(s[2])s[2](P.c,P);}
 const s=P.story[P.si];if(s[3])s[3](P.c,Math.min(1,P.st/s[0]),P,dt);}
/* cloud pad for heavenly places */
function cloudPad(P,r){const g=P.s;M(g,GEO.oct,0xf6f8ff,r,1.2,r,0,-.62,0);for(let i=0;i<26;i++){const a=i/26*PI*2,q=r*R(.9,1.08);sph(g,i%3?0xffffff:0xe8eefa,R(3,6.5),cos(a)*q,-2+R(-1,.6),sin(a)*q,.6);}for(let i=0;i<12;i++)sph(g,0xe4ecf8,R(5,9),R(-r,r)*.7,-5+R(-1,1),R(-r,r)*.7,.5);}
