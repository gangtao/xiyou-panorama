(function(){
'use strict';
var T=THREE,PI=Math.PI,sin=Math.sin,cos=Math.cos,abs=Math.abs,sqrt=Math.sqrt,min=Math.min,max=Math.max,atan2=Math.atan2,exp=Math.exp;
var seed=20261129;function rnd(){seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;}
function rr(a,b){return a+(b-a)*rnd();}
function pick(a){return a[Math.floor(rnd()*a.length)];}
function clamp(v,a,b){return v<a?a:v>b?b:v;}
function sstep(a,b,v){var t=clamp((v-a)/(b-a),0,1);return t*t*(3-2*t);}
function lerp(a,b,t){return a+(b-a)*t;}
var canvas=document.getElementById('c');
var renderer=new T.WebGLRenderer({canvas:canvas,antialias:true,powerPreference:'high-performance'});
renderer.setPixelRatio(min(window.devicePixelRatio||1,2));
var HORIZON=0xe9e2cf;
var scene=new T.Scene();scene.background=new T.Color(HORIZON);scene.fog=new T.Fog(HORIZON,400,1100);
var cam=new T.PerspectiveCamera(36,1,1,3000);
var hemi=new T.HemisphereLight(0xfff7e6,0x7d8a62,0.78);scene.add(hemi);
var sun=new T.DirectionalLight(0xfff0d0,0.62);sun.position.set(120,220,160);scene.add(sun);
var fill=new T.DirectionalLight(0xcfe0ff,0.18);fill.position.set(-150,80,-120);scene.add(fill);
/* 天穹：上青下暖的渐变球 */
(function(){var g=new T.SphereGeometry(2200,32,16),c=[],p=g.attributes.position,top=new T.Color(0x7fb3dc),mid=new T.Color(0xcfe0e6),bot=new T.Color(HORIZON),t=new T.Color();
 for(var i=0;i<p.count;i++){var y=p.getY(i)/2200;if(y>0.12)t.copy(mid).lerp(top,sstep(.12,.7,y));else t.copy(bot).lerp(mid,sstep(-.05,.12,y));c.push(t.r,t.g,t.b);}
 g.setAttribute('color',new T.Float32BufferAttribute(c,3));var m=new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,side:T.BackSide,fog:false,depthWrite:false}));m.renderOrder=-10;scene.add(m);window.__sky=m;})();

/* ---------- 材质与零件 ---------- */
var mats={};function M(c,o){var k=c+(o?JSON.stringify(o):'');if(!mats[k]){var p={color:c};if(o)for(var i in o)p[i]=o[i];mats[k]=new T.MeshLambertMaterial(p);}return mats[k];}
function MB(c,o){var k='b'+c+(o?JSON.stringify(o):'');if(!mats[k]){var p={color:c};if(o)for(var i in o)p[i]=o[i];mats[k]=new T.MeshBasicMaterial(p);}return mats[k];}
var GB=new T.BoxGeometry(1,1,1),GC=new T.CylinderGeometry(1,1,1,12),GC6=new T.CylinderGeometry(1,1,1,6),GS=new T.SphereGeometry(1,12,9),GSl=new T.SphereGeometry(1,7,5),GK=new T.ConeGeometry(1,1,12),GK4=new T.ConeGeometry(1,1,4),GK8=new T.ConeGeometry(1,1,8),GTor=new T.TorusGeometry(1,.12,6,20),GIco=new T.IcosahedronGeometry(1,0),GDod=new T.DodecahedronGeometry(1,0);
GK4.rotateY(PI/4);
var GFr={};function GF(t,b,seg){var k=t+'_'+b+'_'+(seg||12);if(!GFr[k])GFr[k]=new T.CylinderGeometry(t,b,1,seg||12);return GFr[k];}
function mk(geo,c,p,sx,sy,sz,x,y,z){var m=new T.Mesh(geo,typeof c==='number'?M(c):c);m.scale.set(sx,sy,sz);m.position.set(x||0,y||0,z||0);if(p)p.add(m);return m;}
function box(p,c,sx,sy,sz,x,y,z){return mk(GB,c,p,sx,sy,sz,x,y,z);}
function cyl(p,c,r,h,x,y,z,seg){return mk(seg===6?GC6:GC,c,p,r,h,r,x,y,z);}
function fru(p,c,rt,rb,h,x,y,z,seg){return mk(GF(rt,rb,seg),c,p,1,h,1,x,y,z);}
function sph(p,c,sx,sy,sz,x,y,z){return mk(GS,c,p,sx,sy,sz,x,y,z);}
function cone(p,c,r,h,x,y,z){return mk(GK,c,p,r,h,r,x,y,z);}
function tor(p,c,r,x,y,z){return mk(GTor,c,p,r,r,r,x,y,z);}
function grp(p,x,y,z,ry){var g=new T.Group();g.position.set(x||0,y||0,z||0);if(ry)g.rotation.y=ry;if(p)p.add(g);return g;}
function dyn(g){g.userData.dyn=true;return g;}
function dark(c,k){return new T.Color(c).multiplyScalar(k).getHex();}
/* 一根两点之间的棍子 */
function stick(p,c,r,a,b){var dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2],L=sqrt(dx*dx+dy*dy+dz*dz),m=mk(GC,c,p,r,L,r,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),new T.Vector3(dx/L,dy/L,dz/L));return m;}

/* ---------- 程序贴图 ---------- */
function texOf(sz,draw,rx,ry,h){var cv=document.createElement('canvas');cv.width=sz;cv.height=h||sz;var c=cv.getContext('2d');c.fillStyle='#fff';c.fillRect(0,0,sz,h||sz);draw(c,sz,h||sz);var t=new T.CanvasTexture(cv);t.wrapS=t.wrapT=T.RepeatWrapping;if(rx)t.repeat.set(rx,ry);return t;}
var TX={
 tiger:texOf(64,function(c,s){c.fillStyle='#ffffff';c.fillRect(0,0,s,s);c.fillStyle='#1d140c';for(var i=0;i<7;i++){var x=i*9.5+rr(-1,1);c.beginPath();c.moveTo(x,0);c.quadraticCurveTo(x+rr(3,6),s*.5,x+rr(-2,2),s);c.lineTo(x+3,s);c.quadraticCurveTo(x+rr(5,8),s*.5,x+3,0);c.fill();}},3,1),
 kasaya:texOf(64,function(c,s){c.fillStyle='#ffffff';c.fillRect(0,0,s,s);c.strokeStyle='#f3cf55';c.lineWidth=3;for(var i=0;i<=s;i+=16){c.beginPath();c.moveTo(i,0);c.lineTo(i,s);c.stroke();c.beginPath();c.moveTo(0,i);c.lineTo(s,i);c.stroke();}c.fillStyle='#f3cf55';for(i=0;i<=s;i+=16)for(var j=0;j<=s;j+=16){c.beginPath();c.arc(i,j,3,0,7);c.fill();}},2,2),
 lattice:texOf(64,function(c,s){c.fillStyle='#f2dfb0';c.fillRect(0,0,s,s);c.strokeStyle='#7a2a1a';c.lineWidth=3;for(var i=0;i<=s;i+=10){c.beginPath();c.moveTo(i,0);c.lineTo(i,s);c.stroke();c.beginPath();c.moveTo(0,i);c.lineTo(s,i);c.stroke();}c.lineWidth=5;c.strokeRect(2,2,s-4,s-4);},3,1),
 brick:texOf(64,function(c,s){c.fillStyle='#e8e2d6';c.fillRect(0,0,s,s);c.strokeStyle='rgba(60,50,40,.45)';c.lineWidth=1.5;for(var y=0;y<s;y+=8){c.beginPath();c.moveTo(0,y);c.lineTo(s,y);c.stroke();for(var x=(y/8%2)*8;x<s;x+=16){c.beginPath();c.moveTo(x,y);c.lineTo(x,y+8);c.stroke();}}},4,2),
 web:texOf(256,function(c,s){c.clearRect(0,0,s,s);c.strokeStyle='rgba(255,255,255,.95)';c.lineWidth=2;var cx=s/2,cy=s/2,i,k;for(i=0;i<16;i++){var a=i/16*PI*2;c.beginPath();c.moveTo(cx,cy);c.lineTo(cx+cos(a)*s*.5,cy+sin(a)*s*.5);c.stroke();}for(k=1;k<9;k++){c.beginPath();for(i=0;i<=16;i++){var a2=i/16*PI*2,r=k*s*.055;c.lineTo(cx+cos(a2)*r,cy+sin(a2)*r);}c.stroke();}}),
 water:texOf(128,function(c,s){c.fillStyle='#ffffff';c.fillRect(0,0,s,s);c.strokeStyle='rgba(30,70,110,.18)';c.lineWidth=2;for(var i=0;i<20;i++){var x=rnd()*s,y=rnd()*s,w=rr(10,26);c.beginPath();c.arc(x,y,w,PI*1.15,PI*1.85);c.stroke();}},30,30),
 fall:texOf(64,function(c,s){c.fillStyle='rgba(255,255,255,.4)';c.fillRect(0,0,s,s);for(var i=0;i<26;i++){c.fillStyle='rgba(255,255,255,'+rr(.5,1)+')';c.fillRect(rnd()*s,rnd()*s,rr(1,3),rr(12,40));}c.fillStyle='rgba(150,200,230,.35)';for(i=0;i<10;i++)c.fillRect(rnd()*s,0,rr(1,3),s);},2,2),
 cloudb:texOf(64,function(c,s){var g=c.createRadialGradient(s/2,s/2,2,s/2,s/2,s/2);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.6,'rgba(255,255,255,.55)');g.addColorStop(1,'rgba(255,255,255,0)');c.clearRect(0,0,s,s);c.fillStyle=g;c.fillRect(0,0,s,s);}),
 flame:texOf(64,function(c,s){var g=c.createRadialGradient(s/2,s*.7,2,s/2,s*.6,s*.5);g.addColorStop(0,'rgba(255,250,200,1)');g.addColorStop(.35,'rgba(255,170,40,.9)');g.addColorStop(.75,'rgba(220,60,20,.45)');g.addColorStop(1,'rgba(200,30,10,0)');c.clearRect(0,0,s,s);c.fillStyle=g;c.fillRect(0,0,s,s);}),
 halo:texOf(128,function(c,s){c.clearRect(0,0,s,s);var g=c.createRadialGradient(s/2,s/2,s*.08,s/2,s/2,s/2);g.addColorStop(0,'rgba(255,248,210,.95)');g.addColorStop(.55,'rgba(255,220,120,.55)');g.addColorStop(.8,'rgba(255,190,80,.35)');g.addColorStop(.86,'rgba(255,210,110,.85)');g.addColorStop(.9,'rgba(255,200,90,.2)');g.addColorStop(1,'rgba(255,200,90,0)');c.fillStyle=g;c.fillRect(0,0,s,s);})
};
TX.water.wrapS=TX.water.wrapT=T.RepeatWrapping;
var mtx={};function MT(c,name,o){var k=c+name+JSON.stringify(o||{});if(!mtx[k]){var p={color:c,map:TX[name]};if(o)for(var i in o)p[i]=o[i];mtx[k]=new T.MeshLambertMaterial(p);}return mtx[k];}
var VCM=new T.MeshLambertMaterial({vertexColors:true});

/* ---------- 合并静态零件（沿用清明上河图的做法）：按材质把一组零件合成很少几个网格 ---------- */
function bake(g){g.updateMatrixWorld(true);var inv=new T.Matrix4().copy(g.matrixWorld).invert(),by={},list=[],m4=new T.Matrix4(),n3=new T.Matrix3(),v=new T.Vector3();
 g.traverse(function(m){if(!m.isMesh||m.userData.dyn||m.userData.keep)return;var p=m.parent;while(p&&p!==g){if(p.userData.dyn)return;p=p.parent;}list.push(m);});
 if(list.length<2)return;
 list.forEach(function(m){var k=m.material.uuid,b=by[k]||(by[k]={m:m,P:[],N:[],U:[],I:[]});
  var geo=m.geometry,pa=geo.attributes.position,na=geo.attributes.normal,ua=geo.attributes.uv,base=b.P.length/3;m4.multiplyMatrices(inv,m.matrixWorld);n3.getNormalMatrix(m4);
  for(var i=0;i<pa.count;i++){v.fromBufferAttribute(pa,i).applyMatrix4(m4);b.P.push(v.x,v.y,v.z);if(na){v.fromBufferAttribute(na,i).applyMatrix3(n3).normalize();b.N.push(v.x,v.y,v.z);}else b.N.push(0,1,0);if(ua)b.U.push(ua.getX(i),ua.getY(i));else b.U.push(0,0);}
  if(geo.index){var ix=geo.index;for(var j=0;j<ix.count;j++)b.I.push(base+ix.getX(j));}else for(var q=0;q<pa.count;q++)b.I.push(base+q);});
 list.forEach(function(m){m.parent.remove(m);});
 for(var k in by){var b=by[k],bg=new T.BufferGeometry();bg.setAttribute('position',new T.Float32BufferAttribute(b.P,3));bg.setAttribute('normal',new T.Float32BufferAttribute(b.N,3));bg.setAttribute('uv',new T.Float32BufferAttribute(b.U,2));if(b.P.length/3>65535)bg.setIndex(new T.Uint32BufferAttribute(b.I,1));else bg.setIndex(b.I);var mm=new T.Mesh(bg,b.m.material);mm.renderOrder=b.m.renderOrder;g.add(mm);}}
/* 一个关节下面的纯色零件并成一个顶点色网格 */
function bakeC(g){g.updateMatrixWorld(true);var inv=new T.Matrix4().copy(g.matrixWorld).invert(),P=[],N=[],C=[],I=[],list=[],m4=new T.Matrix4(),n3=new T.Matrix3(),v=new T.Vector3();
 g.traverse(function(m){if(!m.isMesh||m.material.map||m.material.transparent||m.material.isMeshBasicMaterial||m.material===VCM||m.userData.dyn||m.userData.keep)return;var p=m.parent;while(p&&p!==g){if(p.userData.dyn)return;p=p.parent;}list.push(m);});
 if(list.length<2)return;
 list.forEach(function(m){var geo=m.geometry,pa=geo.attributes.position,na=geo.attributes.normal,base=P.length/3,col=m.material.color;m4.multiplyMatrices(inv,m.matrixWorld);n3.getNormalMatrix(m4);
  for(var i=0;i<pa.count;i++){v.fromBufferAttribute(pa,i).applyMatrix4(m4);P.push(v.x,v.y,v.z);v.fromBufferAttribute(na,i).applyMatrix3(n3).normalize();N.push(v.x,v.y,v.z);C.push(col.r,col.g,col.b);}
  var ix=geo.index;if(ix)for(var j=0;j<ix.count;j++)I.push(base+ix.getX(j));else for(var q=0;q<pa.count;q++)I.push(base+q);});
 list.forEach(function(m){m.parent.remove(m);});
 var bg=new T.BufferGeometry();bg.setAttribute('position',new T.Float32BufferAttribute(P,3));bg.setAttribute('normal',new T.Float32BufferAttribute(N,3));bg.setAttribute('color',new T.Float32BufferAttribute(C,3));if(P.length/3>65535)bg.setIndex(new T.Uint32BufferAttribute(I,1));else bg.setIndex(I);g.add(new T.Mesh(bg,VCM));}
function bakeTree(g){var ds=[];g.traverse(function(o){if(o!==g&&o.userData.dyn)ds.push(o);});bakeC(g);ds.forEach(bakeC);}

/* ---------- 噪声 ---------- */
function hash(i,j){var h=(i*374761393+j*668265263)|0;h=(h^(h>>>13))*1274126177|0;return ((h^(h>>>16))>>>0)/4294967296;}
function vnoise(x,y){var i=Math.floor(x),j=Math.floor(y),fx=x-i,fy=y-j,u=fx*fx*(3-2*fx),v=fy*fy*(3-2*fy);return lerp(lerp(hash(i,j),hash(i+1,j),u),lerp(hash(i,j+1),hash(i+1,j+1),u),v);}
function fbm(x,y){return vnoise(x,y)*.5+vnoise(x*2.03+5.1,y*2.03+1.7)*.25+vnoise(x*4.1+9.3,y*4.1+3.2)*.125+vnoise(x*8.3,y*8.3)*.0625;}
function ridge(x,y){var n=1-abs(vnoise(x,y)*2-1);return n*n;}

/* ---------- 地形：一块大陆，东边东海，南边南海，北边天上是天宫 ---------- */
var MTN=[],RIV=[],PADS=[],ISL=[],TINT=[],ROAD=[],ROADC=[];
function landR(x,z){var a=abs((x+30)/222),b=abs(z/(z>0?150:166)),p=2.6;return Math.pow(Math.pow(a,p)+Math.pow(b,p),1/p)+(fbm(x*.012+11,z*.012+4)-.5)*.2;}
function segD(px,pz,ax,az,bx,bz){var dx=bx-ax,dz=bz-az,l=dx*dx+dz*dz,t=l?clamp(((px-ax)*dx+(pz-az)*dz)/l,0,1):0,ex=ax+dx*t-px,ez=az+dz*t-pz;return sqrt(ex*ex+ez*ez);}
function lineD(px,pz,pts){var d=1e9;for(var i=0;i<pts.length-1;i++){var e=segD(px,pz,pts[i][0],pts[i][1],pts[i+1][0],pts[i+1][1]);if(e<d)d=e;}return d;}
function rawH(x,z,info){
 var r=landR(x,z),coast=sstep(1.05,.95,r),n=fbm(x*.018+3,z*.018+7);
 var h=-7.5+coast*(9+n*2.6),i,m,d,k;
 for(i=0;i<ISL.length;i++){m=ISL[i];d=sqrt((x-m.x)*(x-m.x)+(z-m.z)*(z-m.z));k=sstep(m.r,m.r*.55,d);if(k>0)h=max(h,-7.5+k*(9.5+n*2));}
 var road=lineD(x,z,ROADC);
 for(i=0;i<MTN.length;i++){m=MTN[i];var dx=x-m.x,dz=z-m.z;d=dx*dx/(m.rx*m.rx)+dz*dz/(m.rz*m.rz);if(d<9){var g=exp(-d*(m.sharp||1.3));h+=m.h*g*(.62+.6*ridge(x*.06+i*7,z*.06+i*3))*(m.cut?sstep(4,14,road):1);}}
 for(i=0;i<PADS.length;i++){m=PADS[i];d=sqrt((x-m.x)*(x-m.x)+(z-m.z)*(z-m.z));k=sstep(m.r,m.r*.72,d);if(k>0)h=lerp(h,m.h,k);}
 k=sstep(3.4,1.9,road);if(k>0)h=lerp(h,2,k);
 var rv=0;for(i=0;i<RIV.length;i++){m=RIV[i];d=lineD(x,z,m.pts);k=sstep(m.w,m.w*.55,d);if(k>0){if(m.bed!==false)h=lerp(h,-1.6,k);if(k>rv)rv=k;}}
 if(info){info.road=road;info.rv=rv;info.n=n;info.coast=coast;}
 return h;
}
var WX=330,GN=440,GSZ=2*WX/GN,HM=new Float32Array((GN+1)*(GN+1));
function H(x,z){var fx=(x+WX)/GSZ,fz=(z+WX)/GSZ;fx=clamp(fx,0,GN-.001);fz=clamp(fz,0,GN-.001);var i=Math.floor(fx),j=Math.floor(fz),u=fx-i,v=fz-j,a=HM[j*(GN+1)+i],b=HM[j*(GN+1)+i+1],c=HM[(j+1)*(GN+1)+i],d=HM[(j+1)*(GN+1)+i+1];return lerp(lerp(a,b,u),lerp(c,d,u),v);}
function buildTerrain(){
 var geo=new T.PlaneGeometry(2*WX,2*WX,GN,GN);geo.rotateX(-PI/2);var p=geo.attributes.position,cols=[],info={},c=new T.Color(),t=new T.Color();
 var cGrass=new T.Color(0x86a957),cGrass2=new T.Color(0x9fb865),cDry=new T.Color(0xb7ad6e),cGreen=new T.Color(0x4f8d5c),cBlue=new T.Color(0x3f7f86),cRock=new T.Color(0xb59a6a),cSand=new T.Color(0xe2d3a4),cDeep=new T.Color(0x456f80),cRoad=new T.Color(0xd2b985),cRiv=new T.Color(0xb59c66);
 for(var i=0;i<p.count;i++){var x=p.getX(i),z=p.getZ(i),h=rawH(x,z,info);HM[i]=h;p.setY(i,h);
  var n=info.n;c.copy(cGrass).lerp(cGrass2,sstep(.35,.7,fbm(x*.05,z*.05)));c.lerp(cDry,sstep(.55,.85,n)*.5);
  if(h>5){c.lerp(cGreen,sstep(5,12,h));c.lerp(cBlue,sstep(13,30,h)*.85);c.lerp(cRock,sstep(28,44,h)*.6*vnoise(x*.2,z*.2));}
  if(h<1.2){c.lerp(cSand,sstep(1.2,0,h));}if(h<-1)c.lerp(cDeep,sstep(-1,-7,h));
  if(info.rv>0)c.lerp(cRiv,info.rv*.6);
  for(var q=0;q<TINT.length;q++){var m=TINT[q],d=sqrt((x-m.x)*(x-m.x)+(z-m.z)*(z-m.z));if(d<m.r){t.setHex(m.c);if(m.c2!==undefined)t.lerp(new T.Color(m.c2),vnoise(x*m.f,z*m.f));c.lerp(t,sstep(m.r,m.r*.55,d)*m.k);}}
  c.lerp(cRoad,sstep(2.7,1.4,info.road)*.9);
  var sh=.92+.16*vnoise(x*.4,z*.4);cols.push(c.r*sh,c.g*sh,c.b*sh);}
 geo.setAttribute('color',new T.Float32BufferAttribute(cols,3));geo.computeVertexNormals();
 var m=new T.Mesh(geo,VCM);scene.add(m);
 /* 海面 */
 var wm=new T.MeshPhongMaterial({color:0x3a86a8,specular:0x9fd0e8,shininess:40,transparent:true,opacity:.72,map:TX.water,depthWrite:false});
 var sf=new T.Mesh(new T.PlaneGeometry(3000,3000),new T.MeshLambertMaterial({color:0x2f6680}));sf.rotation.x=-PI/2;sf.position.y=-17;scene.add(sf);
 var ws=new T.Shape();ws.moveTo(-1500,-1500);ws.lineTo(1500,-1500);ws.lineTo(1500,1500);ws.lineTo(-1500,1500);ws.lineTo(-1500,-1500);var wh=new T.Path();wh.absarc(238,-72,21,0,PI*2,true);ws.holes.push(wh);var wg=new T.ShapeGeometry(ws,48),wp=wg.attributes.position,wu=[];for(var q=0;q<wp.count;q++)wu.push(wp.getX(q)/3000+.5,wp.getY(q)/3000+.5);wg.setAttribute('uv',new T.Float32BufferAttribute(wu,2));
 var w=new T.Mesh(wg,wm);w.rotation.x=-PI/2;
 var wall=new T.Mesh(new T.CylinderGeometry(21,21,16,48,1,true),new T.MeshPhongMaterial({color:0x4aa8d0,transparent:true,opacity:.42,side:T.DoubleSide,depthWrite:false,shininess:80,specular:0xffffff,map:TX.water}));wall.position.set(238,-8,72);wall.renderOrder=3;scene.add(wall);w.position.y=0;w.renderOrder=2;scene.add(w);
 /* 河面：沿河道铺一条带子，流沙河黄、通天河青、子母河清 */
 RIV.forEach(function(rv){var pts=rv.pts,P=[],I=[],U=[],acc=0;for(var j=0;j<pts.length;j++){var a=pts[max(0,j-1)],b=pts[min(pts.length-1,j+1)],dx=b[0]-a[0],dz=b[1]-a[1],L=sqrt(dx*dx+dz*dz)||1,nx=-dz/L,nz=dx/L,hw=rv.w*.82;if(j)acc+=sqrt((pts[j][0]-pts[j-1][0])*(pts[j][0]-pts[j-1][0])+(pts[j][1]-pts[j-1][1])*(pts[j][1]-pts[j-1][1]));P.push(pts[j][0]+nx*hw,rv.y||.12,pts[j][1]+nz*hw,pts[j][0]-nx*hw,rv.y||.12,pts[j][1]-nz*hw);U.push(0,acc/12,1,acc/12);if(j)I.push(2*j-2,2*j-1,2*j,2*j-1,2*j+1,2*j);}
  var g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setIndex(I);g.computeVertexNormals();
  var tx=TX.water.clone();tx.needsUpdate=true;tx.repeat.set(1,1);var mm=new T.Mesh(g,new T.MeshPhongMaterial({color:rv.col,specular:rv.spec||0x888888,shininess:rv.spec?70:30,transparent:true,opacity:rv.op||.88,map:tx,depthWrite:false,side:T.DoubleSide}));mm.renderOrder=3;scene.add(mm);flows.push({t:tx,v:rv.v||.25});});
 return {water:w,wm:wm};
}
var flows=[];
/* ---------- 题签 ---------- */
var tagsEl=document.getElementById('tags'),tags=[],chips=[];
function tag(text,x,y,z,o){var e=document.createElement('div');e.className='tag'+(o&&o.cls?' '+o.cls:'');e.textContent=text;tagsEl.appendChild(e);var t={e:e,p:new T.Vector3(x,y,z),on:null,far:o&&o.far||9999,near:o&&o.near||0,obj:o&&o.obj,h:o&&o.h||0,place:o&&o.place,gp:new T.Vector3(x,o&&o.gy!=null?o.gy:y-4,z)};tags.push(t);return t;}
/* 写字的木牌、石碑：等字体加载完再画一遍 */
var signs=[];
function signTex(text,o){o=o||{};var cv=document.createElement('canvas'),vert=o.vert!==false,n=text.length,W=vert?64:64*n+24,Hh=vert?64*n+24:96;cv.width=W;cv.height=Hh;var tx=new T.CanvasTexture(cv);
 function draw(){var c=cv.getContext('2d');c.fillStyle=o.bg||'#2b4a5a';c.fillRect(0,0,W,Hh);c.strokeStyle=o.edge||'#e0b24a';c.lineWidth=6;c.strokeRect(4,4,W-8,Hh-8);c.fillStyle=o.fg||'#f6d36a';c.font='bold 50px "LXGW WenKai","KaiTi",serif';c.textAlign='center';c.textBaseline='middle';
  for(var i=0;i<n;i++){if(vert)c.fillText(text[i],W/2,12+32+i*64);else c.fillText(text[i],12+32+i*64,Hh/2+2);}tx.needsUpdate=true;}
 draw();signs.push(draw);return {t:tx,w:W/64,h:Hh/64};}
function sign(p,text,x,y,z,s,ry,o){var st=signTex(text,o),m=new T.Mesh(new T.PlaneGeometry(st.w*s,st.h*s),new T.MeshBasicMaterial({map:st.t,side:T.DoubleSide}));m.position.set(x,y,z);m.rotation.y=ry||0;m.userData.keep=true;p.add(m);return m;}
