// ============ 地点表（按故事顺序） ============
const SITE=[
 ['花果山',600,0,40],['东海龙宫',672,-30,-66],['地府',470,0,-150],['天宫',450,62,-60],['凌霄宝殿',380,70,-135],['蟠桃园',310,62,-60],['大闹天宫',240,66,-135],['兜率宫',170,72,-60],
 ['普陀山',565,0,205],['长安',430,0,60],['五行山',365,0,-25],['鹰愁涧',300,0,50],['黑风山',235,0,-40],['广寒宫',95,80,-135],['高老庄',170,0,45],['黄风岭',105,0,-40],['流沙河',40,0,45],
 ['五庄观',-25,0,-40],['白虎岭',-90,0,45],['平顶山',-155,0,-40],['火云洞',-220,0,45],['车迟国',-285,0,-40],['通天河',-350,0,45],['金兜山',-415,0,-40],['女儿国',-480,0,45],
 ['火焰山',-545,0,-40],['小雷音寺',-610,0,45],['盘丝洞',-675,0,-40],['狮驼岭',-740,0,45],['比丘国',-805,0,-40],['无底洞',-870,0,45],['灵山',-950,0,0]];
const SP={};SITE.forEach(s=>SP[s[0]]={x:s[1],y:s[2],z:s[3]});
const GROUND=SITE.filter(s=>s[2]<=0);
const SEA=-1.2;
const ISL=[[600,40,50],[565,205,34]];
function landMask(x,z){const e=512+26*(vn(z*.012,3.3)-.5)*2;let m=ez((e-x)/46+.5);for(const s of ISL){const d=Math.hypot(x-s[0],z-s[1]);m=Math.max(m,ez(1.25-d/s[2]))}return m}
function HT(x,z){const m=landMask(x,z);let h=lerp(-30,0,m);h+=m*(fbm(x*.021,z*.021)-.47)*4.5;
 for(const s of GROUND){const d=Math.hypot(x-s[1],z-s[3]);if(d<46)h=lerp(h,s[2],ez((46-d)/14))}
 const d=Math.hypot(x-672,z+66);if(d<60)h=lerp(h,-30,ez((60-d)/22));
 return h}
// ---------- 地面 ----------
{const W=2040,D=900,nx=204,nz=90,g=new THREE.PlaneGeometry(W,D,nx,nz);g.rotateX(-PI/2);g.translate(-160,0,0);const p=g.attributes.position,col=new Float32Array(p.count*3),c=new THREE.Color();
 for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),h=HT(x,z);p.setY(i,h);const n=fbm(x*.01+9,z*.01);
  if(h<-2)c.setRGB(.66,.76,.74).lerp(new THREE.Color(.5,.66,.68),clamp(-h/30));else if(h<-.6)c.setRGB(.95,.92,.82);else{c.setRGB(.86,.92,.84).lerp(new THREE.Color(.99,.97,.92),n);if(x<-480&&x>-610)c.lerp(new THREE.Color(.92,.62,.45),clamp(1-Math.hypot(x+545,z+40)/75));if(x>430&&z<-110)c.lerp(new THREE.Color(.5,.5,.55),clamp(1-Math.hypot(x-470,z+150)/50))}
  col[i*3]=c.r;col[i*3+1]=c.g;col[i*3+2]=c.b}
 g.setAttribute('color',new THREE.BufferAttribute(col,3));g.computeVertexNormals();const uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*90,uv.getY(i)*40);
 const m=new THREE.Mesh(g,new THREE.MeshToonMaterial({vertexColors:true,gradientMap:GRAD,map:tex('ground')}));m.receiveShadow=true;scene.add(m)}
// ---------- 海（留出分开的水路与龙宫上方的水井） ----------
const seaMat=M(0xb5d2d2,'water@60x60');const holePts=[];
{const sh2=new THREE.Shape();sh2.moveTo(430,-450);sh2.lineTo(2600,-450);sh2.lineTo(2600,450);sh2.lineTo(430,450);sh2.closePath();
 // 钥匙孔：从花果山岸边(628,8)到龙宫(672,-66)的水路 + 圆形水井。shape坐标(x,-z)
 const cx=672,cz=-66,rr=30,ax=626,az=12,dir=Math.atan2(az-cz,ax-cx),hw=.24;const hole=new THREE.Path();
 for(let i=0;i<=40;i++){const a=dir+hw+(PI*2-hw*2)*i/40;holePts.push([cx+Math.cos(a)*rr,cz+Math.sin(a)*rr])}
 const px=-Math.sin(dir)*7,pz=Math.cos(dir)*7;holePts.push([ax-px,az-pz],[ax+px,az+pz]);
 holePts.forEach((q,i)=>hole[i?'lineTo':'moveTo'](q[0],-q[1]));hole.closePath();sh2.holes.push(hole);
 const g=new THREE.ShapeGeometry(sh2);g.rotateX(-PI/2);g.translate(0,SEA,0);const uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)/1000,uv.getY(i)/1000);
 const m=new THREE.Mesh(g,seaMat);m.receiveShadow=true;scene.add(m);
 // 水墙
 const wallT=tex('fall').clone();wallT.repeat.set(30,1);wallT.needsUpdate=true;TX.wallT=wallT;
 const pos=[],uvs=[],idx=[];let L=0;const n=holePts.length;for(let i=0;i<=n;i++){const q=holePts[i%n],q0=holePts[(i+n-1)%n];if(i)L+=Math.hypot(q[0]-q0[0],q[1]-q0[1]);const yb=Math.min(SEA-1,HT(q[0],q[1])-1);pos.push(q[0],SEA,q[1],q[0],yb,q[1]);uvs.push(L/230,1,L/230,0);if(i<n)idx.push(i*2,i*2+1,i*2+2,i*2+1,i*2+3,i*2+2)}
 const wg=new THREE.BufferGeometry();wg.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));wg.setAttribute('uv',new THREE.Float32BufferAttribute(uvs,2));wg.setIndex(idx);wg.computeVertexNormals();
 scene.add(new THREE.Mesh(wg,new THREE.MeshBasicMaterial({color:0x9fd0d6,map:wallT,transparent:true,opacity:.42,side:THREE.DoubleSide,depthWrite:false})))}
// ---------- 云雾公告板 ----------
const MIST=[];
function mist(x,y,z,sx,sy,a=.8){MIST.push([x,y,z,sx,sy,a,R(100)])}
let mistMesh=null;
function buildMist(){const n=MIST.length,pos=new Float32Array(n*12),cor=new Float32Array(n*8),par=new Float32Array(n*16),idx=[];
 MIST.forEach((q,i)=>{for(let k=0;k<4;k++){pos.set([q[0],q[1],q[2]],i*12+k*3);cor.set([k%2?1:-1,k<2?-1:1],i*8+k*2);par.set([q[3],q[4],q[5],q[6]],i*16+k*4)}idx.push(i*4,i*4+1,i*4+2,i*4+1,i*4+3,i*4+2)});
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('cor',new THREE.BufferAttribute(cor,2));g.setAttribute('par',new THREE.BufferAttribute(par,4));g.setIndex(idx);g.boundingSphere=new THREE.Sphere(new THREE.Vector3(),1e5);
 const m=new THREE.ShaderMaterial({uniforms:{time:{value:0}},transparent:true,depthWrite:false,blending:THREE.CustomBlending,blendSrc:THREE.SrcAlphaFactor,blendDst:THREE.OneMinusSrcAlphaFactor,blendSrcAlpha:THREE.ZeroFactor,blendDstAlpha:THREE.OneMinusSrcAlphaFactor,
  vertexShader:`attribute vec2 cor;attribute vec4 par;uniform float time;varying vec2 vc;varying vec2 vp;void main(){vc=cor;vp=par.zw;vec3 p=position;p.x+=sin(time*.05+par.w)*par.x*.25;vec4 mv=modelViewMatrix*vec4(p,1.);mv.xy+=cor*par.xy;gl_Position=projectionMatrix*mv;}`,
  fragmentShader:`varying vec2 vc;varying vec2 vp;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
  void main(){float r=length(vc*vec2(1.,1.25));float a=smoothstep(1.,.15,r);a*=.55+.45*n(vc*2.5+vp.y);a*=smoothstep(-1.,-.55,vc.y);gl_FragColor=vec4(1.,.995,.97,a*vp.x);}`});
 mistMesh=new THREE.Mesh(g,m);mistMesh.renderOrder=5;mistMesh.frustumCulled=false;scene.add(mistMesh)}
// ---------- 山峰（皴法贴图、苔点、云雾） ----------
function peakR(a,t,seed){let pr=.5*Math.pow(1-t,1.15)+.5*Math.pow(Math.max(0,1-t*t),1.5);pr*=1+.07*Math.sign(Math.sin(t*13+seed*5));if(t<.1)pr+=.12*Math.pow(1-t/.1,2);const n=fbm(Math.cos(a)*1.6+seed*3.1+5,Math.sin(a)*1.6+t*3+seed);return Math.max(pr*(.45+n*.85),.012)}
function peakGeo(r,h,seed){const g=new THREE.CylinderGeometry(.05,1,1,18,12,true),p=g.attributes.position,lx=(h2(seed,1)-.5)*.7*r,lz=(h2(seed,2)-.5)*.7*r;
 for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),t=y+.5,a=Math.atan2(z,x),rr=peakR(a,t,seed)*r;p.setXYZ(i,Math.cos(a)*rr+lx*t*t,t*h,Math.sin(a)*rr+lz*t*t)}
 const uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setX(i,uv.getX(i)*3);g.computeVertexNormals();return g}
const rockM=M(0xf2f0e4,'rock'),redRockM=M(0xfff4ea,'redrock');
function peak(r,h,seed,x=0,y=0,z=0,m=rockM){const o=new THREE.Mesh(peakGeo(r,h,seed),m);o.position.set(x,y,z);return sh(o)}
function pineS(hh=3){const g=G(''),bk=M(0x6a5548,'bark'),nd=M(0x41604a,'needle');const lean=R(-.4,.4);g.add(TB(bk,[[0,0,0],[lean*hh*.3,hh*.4,R(-.2,.2)],[lean*hh*.1,hh*.75,R(-.3,.3)],[lean*hh*.5,hh,0]],hh*.045,6,5,.5));
 for(let i=0;i<4;i++){const y=hh*(.55+i*.15),xx=lean*hh*.3+R(-hh*.3,hh*.3);g.add(S(nd,hh*R(.2,.3),xx,y,R(-hh*.2,hh*.2),1.5,.32,1.1))}return g}
// 国画松：枝干虬曲，松针成团
function pine(hh=6){const g=G(''),bk=M(0x6a5548,'bark@1x3'),nd=M(0x3d5c47,'needle');const s=R(100);const tp=[[0,0,0]];let x=0,z=0;for(let i=1;i<=5;i++){x+=Math.sin(s+i*1.7)*hh*.12;z+=Math.cos(s*1.3+i*2.1)*hh*.08;tp.push([x,hh*i/5,z])}
 g.add(TB(bk,tp,hh*.05,14,7,.6));for(let i=0;i<4;i++)g.add(TB(bk,[[0,0,0],[Math.cos(i*1.6)*hh*.09,-.05,Math.sin(i*1.6)*hh*.09]],hh*.03,2,5,.7));
 for(let i=2;i<=5;i++){const b=tp[i],n=i===5?3:2;for(let k=0;k<n;k++){const a=s+i*2.2+k*2.4,l=hh*R(.22,.38)*(1.15-i*.08),ex=b[0]+Math.cos(a)*l,ez2=b[2]+Math.sin(a)*l,ey=b[1]+R(-.1,.1)*hh;
   g.add(TB(bk,[[b[0],b[1]-hh*.03,b[2]],[b[0]+Math.cos(a)*l*.5,b[1]+hh*.05,b[2]+Math.sin(a)*l*.5],[ex,ey,ez2]],hh*.02,5,5,.6));
   for(let j=0;j<3;j++)g.add(S(nd,hh*R(.1,.16),ex+R(-.12,.12)*hh,ey+hh*.03+j*hh*.012,ez2+R(-.12,.12)*hh,1.5,.3,1.2))}}return g}
function tree(hh=4,c=0x7a9a6a,o={}){const g=G(''),bk=M(0x6a5548,'bark');g.add(TB(bk,[[0,0,0],[R(-.2,.2),hh*.3,R(-.2,.2)],[R(-.3,.3),hh*.6,R(-.2,.2)]],hh*.06,5,6,.4));const lm=M(c,'leaf');
 for(let i=0;i<(o.n??6);i++){const a=i*2.4,r=hh*.25;g.add(S(lm,hh*R(.2,.3),Math.cos(a)*r*R(.4,1),hh*(.62+R(.25)),Math.sin(a)*r*R(.4,1),1.1,.75,1.1));if(o.fruit)for(let k=0;k<2;k++)g.add(S(M(o.fruit),hh*.045,Math.cos(a+k)*r*1.2,hh*(.5+R(.2)),Math.sin(a+k)*r*1.2))}return g}
function willow(hh=5){const g=G(''),bk=M(0x6a5548,'bark');g.add(TB(bk,[[0,0,0],[.3,hh*.4,0],[-.2,hh*.75,.2]],hh*.05,5,6,.4));for(let i=0;i<14;i++){const a=i*.9,r=hh*R(.15,.4);g.add(C(M(0x8fae7a,'leaf'),.04,.01,hh*R(.4,.6),Math.cos(a)*r-.2,hh*.55,Math.sin(a)*r+.2,0,0,0,4))}g.add(S(M(0x8fae7a,'leaf'),hh*.25,-.2,hh*.8,.2,1.3,.5,1.3));return g}
function bamboo(n=7,hh=6){const g=G(''),m=M(0x6f9a5f),lm=M(0x56824a,'leaf');for(let i=0;i<n;i++){const x=R(-1.5,1.5),z=R(-1.5,1.5),h3=hh*R(.7,1.1),ln=R(-.1,.1);for(let k=0;k<5;k++)g.add(C(m,.06,.065,h3/5-.04,x+ln*k*h3/5,h3/5*(k+.5),z,0,0,-ln,6));for(let k=0;k<4;k++)g.add(S(lm,.5,x+ln*h3+R(-.5,.5),h3*R(.65,1),z+R(-.5,.5),1.3,.12,.5))}return g}
function rockPile(r=2,n=4,m=rockM){const g=G('');for(let i=0;i<n;i++)g.add(sc(peak(r*R(.4,.8),r*R(.6,1.4),R(99),R(-r,r)*.6,0,R(-r,r)*.6,m),1));return g}
function cloudPad(r,n=14){const g=G(''),m=M(WHITE,'cloud@3');g.add(C(m,r,r*.9,1.2,0,-.6,0,0,0,0,28));for(let i=0;i<n;i++){const a=i/n*PI*2,rr=r*R(.92,1.02);g.add(S(m,r*R(.16,.26),Math.cos(a)*rr,-3.2+R(-.4,.3),Math.sin(a)*rr,1.3,.42,1.3))}for(let i=0;i<8;i++){const a=R(7),rr=r*R(.2,.8);g.add(S(m,r*R(.25,.4),Math.cos(a)*rr,-6.5,Math.sin(a)*rr,1.4,.45,1.4))}return g}
// ---------- 建筑 ----------
function roofGeo(w,d,h,up){return geo(`rf${w}|${d}|${h}|${up}`,()=>{const g=new THREE.CylinderGeometry(.1,1,1,24,6,true),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),t=.5-y,a=Math.atan2(z,x),r=Math.hypot(x,z),sq=1/Math.max(Math.abs(Math.cos(a)),Math.abs(Math.sin(a))),cn=Math.pow((sq-1)/.4142,2);
  p.setXYZ(i,Math.cos(a)*r*sq*w/2,h*Math.pow(1-t,1.8)+up*cn*t*t*t,Math.sin(a)*r*sq*d/2)}const uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*Math.round((w+d)/1.6),uv.getY(i)*Math.max(2,Math.round(Math.hypot(w,d)/5)));g.computeVertexNormals();return g})}
function roof(w,d,h,c=0x7c8794,up,x=0,y=0,z=0){const g=G('',x,y,z);up=up??h*.32;const m=sh(new THREE.Mesh(roofGeo(w,d,h,up),M2(c,'tile')));g.add(m);g.add(B(M(c),w*.14,h*.08,d*.06,0,h*1.0,0));for(const s of[-1,1])g.add(C(M(GOLD),.001,h*.07,h*.22,s*w*.07,h*1.1,0,0,0,s*.4,5));
 for(const sx of[-1,1])for(const sz of[-1,1])g.add(S(M(c),h*.06,sx*w*.49,up+h*.02,sz*d*.49));return g}
function plaque(str,w=3,x=0,y=0,z=0,fg,bg,ry=0){const n=[...str].length;const o=new THREE.Mesh(geo('pl',()=>new THREE.PlaneGeometry(1,1)),new THREE.MeshBasicMaterial({map:textTex(str,fg,bg)}));o.scale.set(w,w/n,1);o.position.set(x,y,z);o.rotation.y=ry;o.userData.keep=true;return o}
function hall(w=12,d=8,h=5,o={}){const g=G(''),wc=o.wall??0xf0e6d6,rc=o.roof??0x7c8794,col=M(o.col??0xa8322a),bh=o.base??1;
 g.add(B(M(0xe8e4d8,'stone@3x1'),w+2.4,bh,d+2.4,0,bh/2,0));g.add(B(M(0xf0ede2,'steps@1x1'),w*.3,bh,2,0,bh/2-.02,d/2+1.9,-.44));for(const s of[-1,1])g.add(B(M(0xe0dccf,'stone'),.3,bh*.9,2.2,s*w*.16,bh*.55,d/2+1.9,-.44));
 g.add(B(M(wc,'wall'),w*.92,h,d*.9,0,bh+h/2,0));const nc=Math.max(2,Math.round(w/3));for(let i=0;i<=nc;i++)for(const z of[d/2,-d/2])g.add(C(col,.22,.25,h,-w/2+i*w/nc,bh+h/2,z,0,0,0,8));
 g.add(B(M(o.door??0x5a2a20,'wood'),w*.2,h*.7,.2,0,bh+h*.35,d*.45+.05));g.add(B(M(GOLD),w*.2+.1,.12,.25,0,bh+h*.72,d*.45+.05));for(const s of[-1,1]){g.add(B(M(0x7a4a3a,'brick@1'),w*.16,h*.4,.15,s*w*.3,bh+h*.55,d*.45+.05));g.add(B(M(o.beam??0x3a6a5a),w/nc,.4,.3,s*w*.3,bh+h-.25,d/2))}
 g.add(B(M(o.beam??0x3a6a5a),w+.4,.5,d+.4,0,bh+h+.1,0));g.add(roof(w*1.38,d*1.55,h*.62,rc,undefined,0,bh+h+.3,0));
 if(o.tiers===2){g.add(B(M(wc,'wall'),w*.6,h*.45,d*.55,0,bh+h*1.5,0));g.add(roof(w*.95,d*1.05,h*.5,rc,undefined,0,bh+h*1.72,0))}
 if(o.name)g.add(plaque(o.name,Math.min(w*.3,[...o.name].length*1.1),0,bh+h*.86,d/2+.5,o.nameC,o.nameB));return g}
function pagoda(n=5,r=2.2,fh=2.2,o={}){const g=G('');g.add(C(M(0xe8e4d8,'stone'),r*1.5,r*1.6,.6,0,.3,0,0,0,0,8));let y=.6;for(let i=0;i<n;i++){const rr=r*(1-i*.11);g.add(C(M(o.wall??0xefe2c8,'wall'),rr*.8,rr*.86,fh,0,y+fh/2,0,0,PI/8,0,8));g.add(B(M(0x5a2a20),rr*.3,fh*.6,rr*1.7,0,y+fh*.35,0));g.add(roof(rr*2.5,rr*2.5,fh*.5,o.roof??0x6c7a80,fh*.22,0,y+fh,0));y+=fh+fh*.12}
 g.add(C(M(GOLD),.001,.25*r,r*1.1,0,y+r*.6,0));g.add(S(M(GOLD),r*.16,0,y+.2,0));return g}
function gate(w=8,h=6,name,o={}){const g=G(''),col=M(o.col??0xa8322a);for(const s of[-1,1]){g.add(C(col,.4,.45,h,s*w/2,h/2,0,0,0,0,8));g.add(B(M(0xe8e4d8,'stone'),1.3,.8,1.3,s*w/2,.4,0));if(o.side){g.add(C(col,.3,.35,h*.75,s*w*.95,h*.375,0,0,0,0,8));g.add(roof(w*.6,2.4,1,o.roof??0x7c8794,undefined,s*w*.72,h*.72,0));g.add(B(M(0x3a6a5a),w*.5,.4,.4,s*w*.72,h*.62,0))}}
 g.add(B(M(0x3a6a5a),w+1.4,.6,.6,0,h*.82,0));g.add(B(M(0x3a6a5a),w+1,.4,.5,0,h*.97,0));g.add(roof(w*1.35,3.2,1.5,o.roof??0x7c8794,undefined,0,h+.1,0));if(name)for(const s of[1,-1])g.add(plaque(name,Math.min(w*.6,[...name].length*1.1),0,h*.895,s*.33,o.fg,o.bg,s>0?0:PI));return g}
function cave(r=5,name,o={}){const g=G(''),m=o.m??rockM;g.add(peak(r*1.5,r*2.6,o.seed??R(99),0,0,-r*.9,m));g.add(peak(r*.9,r*1.5,R(99),-r*1.3,0,-r*.3,m));g.add(peak(r*.8,r*1.3,R(99),r*1.3,0,-r*.2,m));
 g.add(sc(S(M(0x0f0d0c),r*.55,0,r*.25,r*.12),1,1.25,.5));g.add(sc(TR(M(0x8a8778,'rock'),r*.56,r*.1,0,r*.26,r*.25,0,0,0,PI),1,1.3,1));for(const s of[-1,1])g.add(B(M(0x8a8778,'rock'),r*.16,r*.5,r*.2,s*r*.56,r*.2,r*.25));
 if(name)g.add(plaque(name,[...name].length*.95,0,r*1.08,r*.4,o.fg??'#e9e2d0',o.bg??'#3a3530'));return g}
function hut(w=5,d=4,h=2.6,o={}){const g=G('');g.add(B(M(o.wall??0xeadfc8,'wall'),w,h,d,0,h/2,0));g.add(B(M(0x5a3a2a,'wood'),w*.2,h*.7,.15,0,h*.35,d/2+.02));g.add(B(M(0x3a2a20),w*.16,h*.3,.1,w*.3,h*.6,d/2+.02));const r=sh(new THREE.Mesh(roofGeo(w*1.3,d*1.5,h*.7,.15),M2(o.roof??0xc9b47a,o.tile?'tile':'thatch@3x2')));r.position.y=h;g.add(r);return g}
function wallRun(len,h=3,x=0,z=0,ry=0,c=0xb9b2a4){const g=G('',x,0,z);g.rotation.y=ry;g.add(B(M(c,'brick@'+Math.round(len/3)+'x1'),len,h,1.2,0,h/2,0));const n=Math.round(len/1.4);for(let i=0;i<n;i+=2)g.add(B(M(c,'brick'),.7,.6,1.2,-len/2+i*len/n+.35,h+.3,0));return g}
function fence(len,x=0,z=0,ry=0,c=0x8a6a4a){const g=G('',x,0,z);g.rotation.y=ry;const m=M(c,'wood');for(let i=0;i<=len;i++)g.add(C(m,.06,.07,1.1,-len/2+i,.55,0,0,0,0,5));for(const y of[.4,.85])g.add(B(m,len,.07,.05,0,y,0));return g}
function tableSet(w=1.6,c=0x7a3a2a){const g=G('');g.add(B(M(c,'wood'),w,.1,w*.6,0,.8,0));for(const sx of[-1,1])for(const sz of[-1,1])g.add(B(M(c,'wood'),.1,.8,.1,sx*w*.44,.4,sz*w*.24));return g}
function throne(c=GOLD){const g=G('');g.add(B(M(c,'brocade'),2.2,.9,1.6,0,.45,0));g.add(B(M(c,'brocade'),2.4,2.6,.3,0,1.9,-.8));for(const s of[-1,1])g.add(B(M(c),.3,.8,1.4,s*1.1,1.2,0)),g.add(S(M(RED),.2,s*1.1,3.3,-.8));return g}
function flame(n=5,r=1,hh=2.5,name='flame'){const g=G(name);for(let i=0;i<n;i++){const a=i/n*PI*2,rr=i?r*.5:0;const f=new THREE.Mesh(geo('fl',()=>new THREE.ConeGeometry(.5,1,7)),MB(i%2?0xff7a1a:0xffb52a));f.scale.set(r*R(.5,.8),hh*R(.6,1),r*R(.5,.8));f.position.set(Math.cos(a)*rr,f.scale.y/2,Math.sin(a)*rr);f.userData.b=[f.scale.y,R(7)];g.add(f);const c=new THREE.Mesh(geo('fl'),MB(0xd8301a));c.scale.set(f.scale.x*1.25,f.scale.y*.75,f.scale.z*1.25);c.position.copy(f.position);c.position.y=c.scale.y/2;c.userData.b=[c.scale.y,R(7)];g.add(c)}g.userData.keep=true;return g}
function stoneTablet(str,hh=3){const g=G('');g.add(B(M(0xcfccc0,'stone'),1.5,hh,.4,0,hh/2+.3,0));g.add(B(M(0xbfbcb0,'stone'),2,.4,.9,0,.2,0));const p=new THREE.Mesh(geo('pl',()=>new THREE.PlaneGeometry(1,1)),new THREE.MeshBasicMaterial({map:textTex(str,'#8a1f18','#d8d4c6',true)}));const n=[...str].length;p.scale.set(1.1,Math.min(hh*.9,1.1*n),1);p.position.set(0,hh/2+.3,.21);p.userData.keep=true;g.add(p);return g}
function stupa(hh=3){const g=G('');g.add(C(M(0xe8e4d8,'stone'),hh*.3,hh*.35,hh*.2,0,hh*.1,0,0,0,0,8));g.add(S(M(WHITE),hh*.25,0,hh*.4,0));g.add(C(M(GOLD),.001,hh*.12,hh*.5,0,hh*.85,0));return g}
function banner(str,c=RED,hh=5){const g=G('');g.add(C(M(0x3a2c22),.07,.08,hh,0,hh/2,0));const p=new THREE.Mesh(geo('pl',()=>new THREE.PlaneGeometry(1,1)),new THREE.MeshBasicMaterial({map:textTex(str,'#f7e2a0','#'+new THREE.Color(c).getHexString(),true),side:THREE.DoubleSide}));const n=[...str].length;p.scale.set(.9,.9*n,1);p.position.set(.55,hh-.45*n-.1,0);p.userData.keep=true;g.add(p);return g}
function skullPile(n=8){const g=G('');for(let i=0;i<n;i++){const x=R(-.8,.8),z=R(-.6,.6),y=.18+R(.5)*(1-Math.hypot(x,z));g.add(S(M(0xf4efdd,'bone'),.2,x,y,z,1,1.05,1.1));g.add(S(M(INK),.05,x-.07,y+.02,z+.17));g.add(S(M(INK),.05,x+.07,y+.02,z+.17))}return g}
