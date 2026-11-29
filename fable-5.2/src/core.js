'use strict';
const T3=THREE,PI=Math.PI,sin=Math.sin,cos=Math.cos,abs=Math.abs;
let _sd=20261;function R(a=1,b){_sd=(_sd*16807)%2147483647;const u=_sd/2147483647;return b===undefined?u*a:a+u*(b-a);}
const lerp=(a,b,t)=>a+(b-a)*t,clamp=(x,a,b)=>x<a?a:x>b?b:x;
const sst=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t);};
/* ---------- geometry / material kit ---------- */
const GEO={sph:new T3.SphereGeometry(1,12,8),box:new T3.BoxGeometry(1,1,1),cone:new T3.ConeGeometry(1,1,10),
 pyr:new T3.ConeGeometry(1,1,4).rotateY(PI/4),fru:new T3.CylinderGeometry(.42,1,1,4).rotateY(PI/4),
 tor:new T3.TorusGeometry(1,.13,6,18),tort:new T3.TorusGeometry(1,.05,5,18),hemi:new T3.SphereGeometry(1,12,5,0,PI*2,0,PI/2),
 ico:new T3.IcosahedronGeometry(1,0),oct:new T3.CylinderGeometry(1,1,1,8),disc:new T3.CircleGeometry(1,20).rotateX(-PI/2),
 arc:new T3.TorusGeometry(1,.13,6,12,PI)};
const _cg={};function cylGeo(k){k=Math.round(k*10)/10;return _cg[k]||(_cg[k]=new T3.CylinderGeometry(k,1,1,12));}
const _m={};function mat(c){return _m[c]||(_m[c]=Object.assign(new T3.MeshLambertMaterial({color:c}),{userData:{b:1}}));}
const _g={};function GL(c){return _g[c]||(_g[c]=Object.assign(new T3.MeshBasicMaterial({color:c}),{userData:{b:2}}));}
function TR(c,op,o){return new T3.MeshLambertMaterial(Object.assign({color:c,transparent:true,opacity:op,depthWrite:false},o||{}));}
function M(p,geo,c,sx,sy,sz,x,y,z,rx,ry,rz){const o=new T3.Mesh(geo,c.isMaterial?c:mat(c));o.scale.set(sx,sy,sz);o.position.set(x||0,y||0,z||0);o.rotation.set(rx||0,ry||0,rz||0);p.add(o);return o;}
const sph=(p,c,r,x,y,z,sy=1,sz=1)=>M(p,GEO.sph,c,r,r*sy,r*sz,x,y,z);
const box=(p,c,w,h,d,x,y,z,rx,ry,rz)=>M(p,GEO.box,c,w,h,d,x,y,z,rx,ry,rz);
const cyl=(p,c,rt,rb,h,x,y,z,rx,ry,rz)=>M(p,cylGeo(rt/rb),c,rb,h,rb,x,y,z,rx,ry,rz);
const cone=(p,c,r,h,x,y,z,rx,ry,rz)=>M(p,GEO.cone,c,r,h,r,x,y,z,rx,ry,rz);
const tor=(p,c,r,x,y,z,rx=PI/2,ry,rz)=>M(p,GEO.tor,c,r,r,r,x,y,z,rx,ry,rz);
const tort=(p,c,r,x,y,z,rx=PI/2,ry,rz)=>M(p,GEO.tort,c,r,r,r,x,y,z,rx,ry,rz);
function grp(p,x,y,z,j){const g=new T3.Group();g.position.set(x||0,y||0,z||0);if(j)g.userData.j=1;if(p)p.add(g);return g;}
/* ---------- baking: merge static meshes into one vertex-coloured mesh per joint ---------- */
const BM=new T3.MeshLambertMaterial({vertexColors:true}),BG=new T3.MeshBasicMaterial({vertexColors:true});
function bake(root){root.updateMatrixWorld(true);_bake(root);return root;}
function _bake(root){
 const inv=new T3.Matrix4().copy(root.matrixWorld).invert(),B=[0,{p:[],n:[],c:[],i:[]},{p:[],n:[],c:[],i:[]}],rm=[];
 const v=new T3.Vector3(),m4=new T3.Matrix4(),n3=new T3.Matrix3();
 (function walk(o){for(const ch of o.children){
  if(ch.userData.j){_bake(ch);continue;}
  if(ch.isMesh){const k=ch.material.userData.b;if(k&&!ch.userData.nb){const b=B[k],ge=ch.geometry,ps=ge.attributes.position.array,ns=ge.attributes.normal.array,ix=ge.index?ge.index.array:null;
    m4.multiplyMatrices(inv,ch.matrixWorld);n3.getNormalMatrix(m4);const fl=m4.determinant()<0,base=b.p.length/3,col=ch.material.color;
    for(let i=0;i<ps.length;i+=3){v.set(ps[i],ps[i+1],ps[i+2]).applyMatrix4(m4);b.p.push(v.x,v.y,v.z);v.set(ns[i],ns[i+1],ns[i+2]).applyMatrix3(n3).normalize();b.n.push(v.x,v.y,v.z);b.c.push(col.r,col.g,col.b);}
    const n=ix?ix.length:ps.length/3;for(let i=0;i<n;i+=3){const a=ix?ix[i]:i,bb=ix?ix[i+1]:i+1,c=ix?ix[i+2]:i+2;if(fl)b.i.push(base+a,base+c,base+bb);else b.i.push(base+a,base+bb,base+c);}
    rm.push(ch);}continue;}
  if(ch.userData.nb)continue;walk(ch);}})(root);
 rm.forEach(o=>o.parent.remove(o));
 (function prune(o){for(const ch of o.children.slice()){if(ch.userData.j||ch.isMesh||ch.userData.nb||ch.isPoints||ch.isLine)continue;prune(ch);if(!ch.children.length)o.remove(ch);}})(root);
 for(let k=1;k<3;k++){const b=B[k];if(!b.p.length)continue;const g=new T3.BufferGeometry();
  g.setAttribute('position',new T3.Float32BufferAttribute(b.p,3));g.setAttribute('normal',new T3.Float32BufferAttribute(b.n,3));g.setAttribute('color',new T3.Float32BufferAttribute(b.c,3));
  g.setIndex(b.p.length/3>65535?new T3.Uint32BufferAttribute(b.i,1):new T3.Uint16BufferAttribute(b.i,1));
  const me=new T3.Mesh(g,k==1?BM:BG);me.userData.nb=1;root.add(me);}
}
/* ---------- canvas text sign ---------- */
function sign(p,txt,w,h,x,y,z,ry,fg,bg,vert){const c=document.createElement('canvas');const n=txt.length;c.width=vert?64:64*n;c.height=vert?64*n:64;const g=c.getContext('2d');
 g.fillStyle=bg||'#3a1408';g.fillRect(0,0,c.width,c.height);g.strokeStyle=fg||'#f5d36a';g.lineWidth=4;g.strokeRect(2,2,c.width-4,c.height-4);
 g.fillStyle=fg||'#f5d36a';g.font='bold 46px "Kaiti SC","STKaiti","KaiTi","Noto Serif CJK SC","WenQuanYi Zen Hei",serif';g.textAlign='center';g.textBaseline='middle';
 for(let i=0;i<n;i++)g.fillText(txt[i],vert?32:32+64*i,vert?32+64*i:34);
 const t=new T3.CanvasTexture(c);const m=new T3.Mesh(new T3.PlaneGeometry(w,h),new T3.MeshBasicMaterial({map:t}));m.position.set(x,y,z);m.rotation.y=ry||0;p.add(m);return m;}
/* ---------- heads ---------- */
const GOLD=0xe8b923,WHT=0xf4f1e8,BLK=0x1b1b1f,REDC=0xc0241c;
function eyes(hg,ex,ey,ez,r,o){for(const s of[-1,1]){
  if(o.ev){sph(hg,GL(o.ev===1?0xff2a10:o.ev),r*1.25,s*ex,ey,ez,.8,.6);sph(hg,BLK,r*.45,s*ex,ey,ez+r*.6,1.5,.5);box(hg,BLK,r*3,r*.7,r,s*ex,ey+r*1.5,ez+r*.2,0,0,-s*.5);}
  else{sph(hg,WHT,r,s*ex,ey,ez,.8,.6);sph(hg,BLK,r*.55,s*ex,ey,ez+r*.45,1,.6);box(hg,o.brow||o.hair||BLK,r*2.4,r*.4,r*.5,s*ex,ey+r*1.7,ez+r*.1,0,0,s*(o.sad?.25:-.12));}}}
function fangs(hg,y,z,w,big){for(const s of[-1,1]){cone(hg,WHT,.028,.11,s*w,y,z,PI);if(big)cone(hg,WHT,.035,.2,s*w*1.5,y+.06,z-.02,0,0,-s*.35);}}
function horns(hg,k,c){c=c||0xd8cfa8;for(const s of[-1,1]){
  if(k=='ox'){cyl(hg,c,.05,.07,.26,s*.3,.2,0,0,0,-s*1.1);cone(hg,c,.05,.26,s*.44,.36,0,0,0,-s*.1);}
  else if(k=='goat'){cone(hg,c,.05,.4,s*.13,.36,-.1,-.7,0,-s*.2);}
  else if(k=='demon'){cone(hg,c,.055,.3,s*.14,.34,.05,.2,0,-s*.3);}
  else if(k=='antler'){cyl(hg,c,.02,.03,.4,s*.13,.42,-.02,0,0,-s*.3);cyl(hg,c,.015,.02,.2,s*.22,.5,.04,.6,0,-s*.8);cyl(hg,c,.015,.02,.18,s*.14,.56,-.08,-.7,0,s*.2);}
 }if(k=='one'){cone(hg,c,.07,.42,0,.4,.1,.35);}}
const HD={ // fur colour, muzzle[r,len,col], ears, horn, extras
 ox:{c:0x5b3b25,mz:[.15,.2,0x8a6a55],ear:'side',horn:'ox',ring:1},wox:{c:0xeeeae0,mz:[.15,.2,0xd9b9b0],ear:'side',horn:'ox',ring:1},qox:{c:0x3e5a6a,mz:[.15,.2,0x6a8090],ear:'side',horn:'one',ring:1},
 bear:{c:0x1d1a1a,mz:[.12,.13,0x6a5a4a],ear:'round'},tiger:{c:0xe09a2a,mz:[.12,.1,0xf5ead0],ear:'round',stripe:1,wh:1},
 lion:{c:0x5d8a7a,mz:[.14,.13,0xcfe0d0],ear:'round',mane:0x2f5a50},glion:{c:0xd9a441,mz:[.14,.13,0xf0e0b0],ear:'round',mane:0x9a6a1a},
 eleph:{c:0xe8e6e0,ear:'flop',trunk:1},wolf:{c:0x6a6a72,mz:[.1,.22,0x8a8a92],ear:'point'},fox:{c:0xe8e0d8,mz:[.08,.2,0xffffff],ear:'point'},rfox:{c:0xd9702a,mz:[.08,.2,0xffffff],ear:'point'},
 deer:{c:0xf0ece4,mz:[.1,.2,0xe0d0c0],ear:'side',horn:'antler'},goat:{c:0xd8d0c0,mz:[.1,.18,0xc8c0b0],ear:'side',horn:'goat',beard:1},rat:{c:0xe8e8ea,mz:[.08,.2,0xe6b422],ear:'round',wh:1},
 marten:{c:0xd9a23a,mz:[.08,.18,0xf0d090],ear:'round',wh:1},leopard:{c:0xd9b040,mz:[.11,.1,0xf5ead0],ear:'round',wh:1},horse:{c:0x7a5a3a,mz:[.12,.3,0x5a4030],ear:'point'},
 whorse:{c:0xf6f6f2,mz:[.12,.3,0xe0dcd8],ear:'point'},dog:{c:0x30302e,mz:[.09,.22,0x30302e],ear:'point'},rabbit:{c:0xfafafa,mz:[.08,.08,0xffe0e0],ear:'long'},
 dragon:{c:0x2f8f7a,mz:[.14,.3,0x3fa58a],ear:'side',horn:'antler',wh:2},wdragon:{c:0xf2f2ee,mz:[.14,.3,0xe4e4e0],ear:'side',horn:'antler',wh:2},
 rhino:{c:0x7a7a80,mz:[.15,.24,0x8a8a90],ear:'round',horn:'one'},cow:{c:0x2a2a2a,mz:[.15,.2,0x8a7a70],ear:'side',horn:'ox'},mface:{c:0x5a4030,mz:[.12,.34,0x3a2a20],ear:'point'},
 fishh:{c:0xe85a2a,mz:[.12,.12,0xf08a4a],fin:1},turtle:{c:0x5a7a3a,mz:[.11,.12,0x6a8a4a]},shrimp:{c:0xe86a5a,mz:[.07,.3,0xe86a5a],wh:2},crab:{c:0xc8402a,mz:[.1,.05,0xc8402a],stalk:1},
 bird:{c:0xd9a520,beak:0x3a3a3a,crest:1},rooster:{c:0xf2efe6,beak:0xe8a020,comb:1},eagle:{c:0x5a4630,beak:0xe0b030},boar:{c:0x2a2422,mz:[.15,.2,0x3a302e],ear:'flop',tusk:1}};
function ahead(hg,k,o){const d=HD[k],c=o.fur||d.c;sph(hg,c,.26,0,0,0,1.02,1);
 if(d.mz){const m=d.mz;sph(hg,o.fur2||m[2],m[0],0,-.07,.16+m[1]*.5,.82,1+m[1]/m[0]*.7);sph(hg,BLK,.04,0,-.03,.2+m[1]*1.1+m[0]*.5,.8,.8);
  if(o.ev)fangs(hg,-.17,.16+m[1]*.8,m[0]*.5,d.tusk||o.ev);else if(d.tusk)fangs(hg,-.15,.3,.1,1);}
 eyes(hg,.11,.08,.2,.045,o);
 for(const s of[-1,1]){
  if(d.ear=='round')sph(hg,c,.09,s*.2,.22,0,1,.5);
  else if(d.ear=='point')cone(hg,c,.07,.2,s*.15,.28,0,0,0,-s*.25);
  else if(d.ear=='flop')sph(hg,c,k=='eleph'?.26:.15,s*(k=='eleph'?.36:.27),k=='eleph'?0:.02,-.02,1.2,.25);
  else if(d.ear=='side')cone(hg,c,.05,.2,s*.3,.08,-.02,0,0,-s*1.5);
  else if(d.ear=='long'){sph(hg,c,.06,s*.1,.45,-.03,3.2,.5);sph(hg,0xffc0c8,.035,s*.1,.45,-.01,3,.4);}
  if(d.wh)for(let i=0;i<d.wh+1;i++)cyl(hg,d.wh>1?c:WHT,.006,.008,d.wh>1?.6:.26,s*(.18+(d.wh>1?.15:0)),-.08-i*.03,.3,0,0,s*(1.3+i*.25));
  if(d.stalk){cyl(hg,c,.02,.02,.2,s*.1,.3,.1);sph(hg,BLK,.04,s*.1,.42,.1);}
 }
 if(d.horn)horns(hg,d.horn,k=='dragon'?0xe8d9a0:undefined);
 if(d.ring)tort(hg,GOLD,.06,0,-.16,.42,0);
 if(d.stripe){for(let i=-1;i<2;i++)box(hg,BLK,.035,.14,.04,i*.08,.2,.2,-.5);sph(hg,GL(0xf5ead0),0.001,0,0,0);}
 if(d.mane){for(let i=0;i<11;i++){const a=i/11*PI*2;sph(hg,d.mane,.13,sin(a)*.27,cos(a)*.27,-.08);}sph(hg,d.mane,.28,0,0,-.14);}
 if(d.trunk){let y=-.05,z=.24;for(let i=0;i<7;i++){sph(hg,c,.1-i*.009,0,y,z);y-=.1;z+=i<3?.05:(i<5?.0:.06);}for(const s of[-1,1])cone(hg,0xfffff0,.035,.4,s*.13,-.22,.3,2.2,0,0);}
 if(d.beard)cone(hg,WHT,.06,.25,0,-.3,.2,PI);
 if(d.beak){cone(hg,d.beak,.09,.26,0,-.03,.34,PI/2+.25);if(d.crest)for(let i=0;i<3;i++)cone(hg,0xc03020,.04,.22,0,.3,-.05-i*.07,-.4);}
 if(d.comb){for(let i=0;i<3;i++)sph(hg,0xd81e1e,.07,0,.3,.1-i*.09,1.2,.8);sph(hg,0xd81e1e,.05,0,-.16,.22,1.6,.7);}
 if(d.fin){cone(hg,0xf0a040,.1,.25,0,.3,-.02,0,0,0).scale.x=.03;for(const s of[-1,1])sph(hg,0xf0a040,.1,s*.27,0,0,.8,.2);}
 if(o.hornx)horns(hg,o.hornx,o.hornc);
}
function hat(hg,k,o){const hc=o.hatc||GOLD;switch(k){
 case'band':tort(hg,GOLD,.262,0,.1,0);sph(hg,GOLD,.035,-.04,.12,.26);sph(hg,GOLD,.035,.04,.12,.26);break;
 case'pilu':cyl(hg,GOLD,.27,.26,.1,0,.17,0);for(let i=0;i<5;i++){const a=(i-2)*.62;cone(hg,i%2?GOLD:REDC,.1,.3,sin(a)*.2,.36,cos(a)*.2-.02).scale.z=.04;}sph(hg,REDC,.2,0,.2,-.04);box(hg,REDC,.3,.5,.04,0,-.1,-.26);break;
 case'feather':cyl(hg,GOLD,.16,.2,.14,0,.28,0);sph(hg,REDC,.06,0,.4,0);for(const s of[-1,1]){cyl(hg,0xb0522a,.012,.02,.7,s*.22,.66,-.1,-.3,0,-s*.45);cyl(hg,0xd9762a,.006,.012,.6,s*.5,1.18,-.36,-.9,0,-s*.5);cone(hg,GOLD,.05,.16,s*.2,.3,.05,0,0,-s*.5);}break;
 case'emperor':cyl(hg,GOLD,.2,.24,.16,0,.26,0);box(hg,BLK,.4,.03,.75,0,.37,0,.08);box(hg,REDC,.38,.012,.73,0,.352,0,.08);for(let i=-3;i<4;i++){cyl(hg,WHT,.008,.008,.2,i*.055,.25,.37);cyl(hg,WHT,.008,.008,.2,i*.055,.31,-.37);}break;
 case'official':cyl(hg,BLK,.23,.26,.16,0,.2,0);sph(hg,BLK,.17,0,.3,-.1);for(const s of[-1,1])box(hg,BLK,.3,.07,.02,s*.38,.2,-.14);break;
 case'bun':sph(hg,o.hair,.1,0,.32,-.03);cyl(hg,o.pin||0xd8c080,.012,.012,.36,0,.33,-.03,0,0,PI/2);break;
 case'daoguan':sph(hg,o.hair,.1,0,.32,-.03);cyl(hg,hc,.1,.07,.12,0,.36,-.03);cyl(hg,hc,.012,.012,.36,0,.36,-.03,0,0,PI/2);break;
 case'helmet':M(hg,GEO.hemi,hc,.285,.3,.285,0,.02,0);tor(hg,hc,.27,0,.06,0);cyl(hg,hc,.03,.03,.14,0,.36,0);sph(hg,REDC,.07,0,.46,0,1.3);for(const s of[-1,1])box(hg,hc,.03,.22,.16,s*.27,-.05,-.02);break;
 case'veil':M(hg,GEO.hemi,WHT,.3,.32,.3,0,0,-.03,-.15);box(hg,WHT,.56,.9,.06,0,-.45,-.27,.1);sph(hg,GOLD,.05,0,.26,.2);sph(hg,REDC,.025,0,.26,.245);sph(hg,BLK,.12,0,.36,-.03);break;
 case'buddha':M(hg,GEO.hemi,0x1c2a5a,.275,.28,.275,0,.02,-.02,-.2);sph(hg,0x1c2a5a,.11,0,.3,-.03);for(let i=0;i<9;i++){const a=i/9*PI*2;sph(hg,0x24346a,.05,sin(a)*.2,.2,cos(a)*.2-.03);}sph(hg,REDC,.022,0,.13,.245);for(const s of[-1,1])sph(hg,o.skin,.05,s*.26,-.1,0,2.2,.6);break;
 case'phoenix':sph(hg,o.hair,.13,0,.36,-.04,1.2);tor(hg,GOLD,.2,0,.22,0);for(let i=-2;i<3;i++){cone(hg,GOLD,.035,.2,i*.07,.36-abs(i)*.03,.18);sph(hg,i%2?0x2aa0d8:REDC,.025,i*.07,.26,.21);}for(const s of[-1,1])cyl(hg,GOLD,.01,.01,.26,s*.24,.05,.05);break;
 case'buns2':for(const s of[-1,1]){sph(hg,o.hair,.1,s*.17,.3,-.02);sph(hg,o.rib||REDC,.04,s*.17,.22,.06);}break;
 case'bunhi':sph(hg,o.hair,.12,0,.36,-.06,1.3);sph(hg,o.hair,.09,0,.5,-.08);sph(hg,o.rib||0xf06a9a,.045,.1,.3,.14);cyl(hg,GOLD,.01,.01,.3,0,.42,-.06,0,0,1.2);box(hg,o.hair,.4,.6,.08,0,-.3,-.24);break;
 case'straw':cone(hg,0xd9b96a,.48,.22,0,.3,0);break;
 case'turban':tor(hg,hc,.22,0,.18,0);sph(hg,hc,.2,0,.24,0,.6);break;
 case'king':cyl(hg,GOLD,.25,.23,.14,0,.26,0);for(let i=0;i<6;i++){const a=i/6*PI*2;cone(hg,GOLD,.04,.14,sin(a)*.22,.4,cos(a)*.22);}sph(hg,REDC,.04,0,.28,.24);break;
 case'tuft':for(const p of[[0,.3,.1],[-.2,.2,0],[.2,.2,0]]){sph(hg,o.hair,.07,p[0],p[1],p[2]);}sph(hg,REDC,.03,0,.24,.14);break;
 case'wild':for(let i=0;i<12;i++){const a=i/12*PI*2;cone(hg,o.hair,.07,.34+(i%3)*.08,sin(a)*.17,.3,cos(a)*.15-.06,cos(a)*.5,0,-sin(a)*.6);}break;
 case'ring':tort(hg,GOLD,.262,0,.12,0);sph(hg,GOLD,.05,0,.14,.26,1,.4);for(let i=0;i<8;i++){const a=i/8*PI*2;cone(hg,o.hair,.07,.26,sin(a)*.17,.3,cos(a)*.15-.06,cos(a)*.6,0,-sin(a)*.7);}box(hg,o.hair,.44,.4,.1,0,-.14,-.22);break;
 case'star':cyl(hg,hc,.14,.2,.2,0,.3,0);sph(hg,WHT,.05,0,.44,0);break;
 case'hood':M(hg,GEO.hemi,hc,.3,.32,.3,0,0,-.03,-.15);box(hg,hc,.5,.5,.06,0,-.25,-.27,.1);break;
 case'tall':cyl(hg,hc,.18,.22,.5,0,.48,0);break;
 case'flower':sph(hg,o.hair,.12,0,.34,-.05);for(let i=0;i<5;i++)sph(hg,[0xf06a9a,0xf5d040,0xffffff][i%3],.05,(i-2)*.09,.3,.14);box(hg,o.hair,.4,.6,.08,0,-.3,-.24);break;
 }}
function head(hg,o){const k=o.hd||'human';
 if(k=='human'||k=='demon'){const sk=o.skin;sph(hg,sk,.25,0,0,0,1.08,.98);
  for(const s of[-1,1]){if(o.ev||k=='demon')cone(hg,sk,.05,.2,s*.26,.06,-.02,0,0,-s*1.1);else sph(hg,sk,.055,s*.25,0,0,1.4,.6);}
  eyes(hg,.095,.05,.2,.042,o);sph(hg,sk,.04,0,-.03,.245,1.2);
  if(o.ev){box(hg,0x3a0808,.16,.05,.03,0,-.13,.215);fangs(hg,-.17,.21,.06,o.tusk);}else box(hg,o.lip||0x9a3b32,.085,.018,.02,0,-.125,.222);
  if(o.hair!==null&&!o.bald){M(hg,GEO.hemi,o.hair,.262,.27,.262,0,.03,-.025,-.3);if(o.fem)sph(hg,o.hair,.2,0,-.02,-.12);}
  if(o.rouge)for(const s of[-1,1])sph(hg,0xf0a0a0,.035,s*.15,-.05,.18,.6,.4);
 }else if(k=='monkey'){const fu=o.fur||0xa8672a;sph(hg,fu,.26,0,0,0,1.02,1);
  sph(hg,0xf0b48a,.19,0,.03,.1,1.0,.9);sph(hg,0xf0b48a,.11,-.08,.1,.14);sph(hg,0xf0b48a,.11,.08,.1,.14);sph(hg,0xf6c8a0,.13,0,-.1,.17,.75,.9);
  for(const s of[-1,1]){sph(hg,o.fire?GL(0xffd020):0xfff0a0,.048,s*.085,.08,.225,.8,.6);sph(hg,o.fire?GL(0xff3010):0x7a1a08,.026,s*.085,.08,.26,1,.5);box(hg,0x5a2a0a,.1,.02,.03,s*.085,.14,.25,0,0,-s*.25);sph(hg,0xf0b48a,.07,s*.27,.03,-.02,1.2,.4);sph(hg,fu,.05,s*.22,-.12,.08);}
  sph(hg,0xb07050,.025,0,-.03,.29);box(hg,0x7a2a1a,.1,.014,.02,0,-.13,.275);
 }else if(k=='pig'){const sk=o.skin;sph(hg,sk,.29,0,0,0,1,1);cyl(hg,0xe8a0a0,.1,.12,.2,0,-.06,.3,PI/2);cyl(hg,0xd88888,.1,.1,.02,0,-.06,.405,PI/2);
  for(const s of[-1,1]){sph(hg,0x5a2020,.025,s*.04,-.06,.41);sph(hg,sk,.17,s*.3,.08,.02,1.3,.25).rotation.z=-s*.5;sph(hg,sk,.1,s*.16,-.14,.14);cone(hg,WHT,.02,.09,s*.1,-.1,.33,0,0,0);}
  eyes(hg,.11,.1,.24,.04,o);box(hg,0x7a2a2a,.16,.02,.02,0,-.2,.24);if(o.bristle)for(let i=0;i<5;i++)cone(hg,BLK,.03,.12,0,.3,.1-i*.08,-.3);
 }else if(k=='skull'){sph(hg,0xeeeadc,.24,0,.02,0,1.05,1);box(hg,0xeeeadc,.22,.14,.18,0,-.16,.1);for(const s of[-1,1]){sph(hg,BLK,.07,s*.09,.04,.19,1,.5);sph(hg,GL(o.ev===1||!o.ev?0xff3020:o.ev),.03,s*.09,.04,.21);}sph(hg,BLK,.03,0,-.06,.23,1.4,.5);for(let i=-2;i<3;i++)box(hg,BLK,.012,.08,.02,i*.04,-.19,.19);
 }else ahead(hg,k,o);
 if(o.beard){const bc=o.beard===1?o.hair:o.beard,L=o.bl||.3;cone(hg,bc,.11,L,0,-.2-L/2,.16,PI);for(const s of[-1,1])cyl(hg,bc,.012,.02,.2,s*.07,-.16,.23,0,0,s*.5);if(o.bl>.4)for(const s of[-1,1])cone(hg,bc,.05,L*.8,s*.14,-.15-L*.4,.12,PI);}
 if(o.eye3){sph(hg,WHT,.035,0,.16,.225,1.5,.5);sph(hg,GL(0xffd020),.02,0,.16,.24,1.6,.5);}
 if(o.hat)hat(hg,o.hat,o);
 if(o.halo){M(hg,GEO.oct,GL(o.halo===1?0xffe680:o.halo),.5,.02,.5,0,.1,-.3,PI/2);M(hg,GEO.tort,GL(0xffb020),.52,.52,.52,0,.1,-.3);}
}
/* ---------- weapons (along +Y, grip at origin) ---------- */
const WPN={
 staff(g){cyl(g,0xb01818,.035,.035,1.9,0,.25,0);cyl(g,GOLD,.042,.042,.2,0,1.2,0);cyl(g,GOLD,.042,.042,.2,0,-.7,0);},
 club(g){cyl(g,0x222226,.05,.04,2,0,.3,0);},
 rake(g){cyl(g,0x8a6a3a,.03,.03,2,0,.4,0);box(g,0xc8c8d0,.6,.08,.08,0,1.4,0);for(let i=0;i<9;i++)cone(g,0xe0e0e8,.02,.22,-.28+i*.07,1.4,.13,PI/2);},
 spade(g){cyl(g,0x7a5a3a,.03,.03,2.1,0,.3,0);M(g,GEO.arc,0xd0d0d8,.2,.2,.1,0,1.5,0);box(g,0xd0d0d8,.26,.2,.03,0,-.8,0);tort(g,GOLD,.06,0,-.65,0);},
 sword(g){box(g,0xdfe6ee,.07,.95,.02,0,.55,0);box(g,GOLD,.22,.04,.05,0,.07,0);cyl(g,0x5a2a1a,.025,.025,.16,0,-.02,0);},
 blade(g){cyl(g,0x7a2a1a,.03,.03,1.9,0,.2,0);box(g,0xdfe6ee,.2,.6,.025,.07,1.35,0,0,0,-.12);cone(g,REDC,.07,.14,0,1.02,0,PI);},
 spear(g){cyl(g,0x7a2a1a,.028,.028,2.2,0,.4,0);cone(g,0xdfe6ee,.06,.3,0,1.65,0);sph(g,REDC,.07,0,1.46,0,1.4);},
 fspear(g){cyl(g,0x7a2a1a,.028,.028,2.2,0,.4,0);cone(g,GL(0xffa020),.07,.36,0,1.68,0);sph(g,REDC,.08,0,1.46,0,1.4);},
 tri(g){cyl(g,0x444450,.03,.03,2.2,0,.4,0);cone(g,0xdfe6ee,.05,.4,0,1.7,0);for(const s of[-1,1]){cone(g,0xdfe6ee,.04,.3,s*.14,1.6,0);box(g,0xdfe6ee,.14,.04,.03,s*.07,1.46,0);}},
 fork(g){cyl(g,0x444450,.03,.03,2,0,.3,0);box(g,0x9a9aa8,.4,.04,.04,0,1.3,0);for(let i=-1;i<2;i++)cone(g,0xc8c8d8,.03,.34,i*.18,1.48,0);},
 halberd(g){cyl(g,0x7a2a1a,.03,.03,2.3,0,.4,0);cone(g,0xdfe6ee,.05,.34,0,1.72,0);for(const s of[-1,1])M(g,GEO.arc,0xdfe6ee,.14,.14,.06,s*.16,1.42,0,0,0,s*PI/2);},
 axe(g){cyl(g,0x6a4a2a,.03,.03,1.1,0,.35,0);for(const s of[-1,1])sph(g,0xc8ccd4,.22,s*.13,.8,0,1,.12);},
 mace(g){cyl(g,0x444450,.03,.03,1.5,0,.4,0);sph(g,0x5a5a66,.14,0,1.2,0,1.6);for(let i=0;i<8;i++){const a=i/8*PI*2;cone(g,0xc0c0c8,.03,.12,sin(a)*.16,1.1+(i%2)*.2,cos(a)*.16,cos(a)*1.5,0,-sin(a)*1.5);}},
 hammer(g){cyl(g,0x6a4a2a,.03,.03,1.2,0,.35,0);sph(g,0xc88a3a,.2,0,1,0);for(let i=0;i<9;i++){const a=i/9*PI*2;sph(g,0xd8a04a,.07,sin(a)*.18,1,cos(a)*.18);}},
 fan(g){cyl(g,0x6a4a2a,.025,.025,.5,0,.1,0);sph(g,0x3f9a3a,.42,0,.75,0,1.25,.05);cyl(g,0x2a6a2a,.012,.012,.9,0,.75,.02);},
 bfan(g){cyl(g,0x6a4a2a,.04,.04,.7,0,.1,0);sph(g,0x3f9a3a,.8,0,1.2,0,1.25,.04);cyl(g,0x2a6a2a,.02,.02,1.8,0,1.2,.03);},
 whisk(g){cyl(g,0x7a2a1a,.02,.02,.5,0,.15,0);cone(g,WHT,.08,.6,0,.62,0,PI).rotation.z=.0;sph(g,WHT,.07,0,.9,0,1,1);},
 vase(g){sph(g,WHT,.11,0,.1,0,1.3);cyl(g,WHT,.035,.05,.16,0,.3,0);cyl(g,0x3f9a3a,.008,.008,.4,.04,.5,0,0,0,-.3);for(let i=0;i<4;i++)sph(g,0x4aaa4a,.04,.06+i*.035,.5+i*.07,0,2,.4);},
 pagoda(g){for(let i=0;i<5;i++){cyl(g,GOLD,.09-i*.012,.1-i*.012,.1,0,.1+i*.15,0);cone(g,0xc89010,.14-i*.016,.06,0,.18+i*.15,0);}cone(g,GOLD,.02,.14,0,.92,0);},
 ring(g){M(g,GEO.tor,GL(0xf8f8ff),.2,.2,.2,0,.2,0);},
 gourd(g){sph(g,0xb0301a,.12,0,.08,0);sph(g,0xb0301a,.08,0,.24,0);cyl(g,0x5a3a1a,.015,.02,.08,0,.34,0);},
 book(g){box(g,0xf0e8d0,.3,.04,.22,0,.05,.1);box(g,0x2a3a7a,.31,.01,.23,0,.075,.1);},
 bowl(g){M(g,GEO.hemi,0x6a2a8a,.14,.1,.14,0,.08,.05,PI);},
 zhang(g){cyl(g,0xb89040,.025,.025,2.1,0,.4,0);tort(g,GOLD,.14,0,1.56,0,0);for(let i=0;i<4;i++)tort(g,GOLD,.045,(i%2?-1:1)*.13,1.46+(i>>1)*.14,0,0);cone(g,GOLD,.03,.12,0,1.76,0);},
 pipa(g){sph(g,0x8a5a2a,.18,0,.3,.05,1.5,.4);box(g,0x6a3a1a,.05,.5,.04,0,.75,.05);},
 umbrella(g){cyl(g,0x6a4a2a,.02,.02,1.6,0,.6,0);cone(g,0xd8b020,.5,.3,0,1.45,0);},
 snake(g){for(let i=0;i<8;i++)sph(g,0xb03030,.05,sin(i*.9)*.08,.1+i*.09,cos(i*.9)*.08);sph(g,0xb03030,.07,0,.85,.05);},
 cane(g){cyl(g,0x6a4a2a,.03,.035,1.7,0,.45,0);sph(g,0x8a6a3a,.08,0,1.34,.04);cone(g,0x8a6a3a,.04,.14,0,1.36,.14,PI/2);sph(g,0xb0301a,.07,.08,1.1,0);},
 pestle(g){cyl(g,0xe8f0e8,.05,.035,.8,0,.3,0);},
 brush(g){cyl(g,0x6a4a2a,.015,.015,.4,0,.15,0);cone(g,BLK,.025,.1,0,.4,0);},
 basket(g){cyl(g,0xb89858,.2,.14,.2,0,-.15,.05);M(g,GEO.arc,0xb89858,.18,.18,.1,0,-.05,.05);},
 scroll(g){cyl(g,0xf0e8c8,.05,.05,.4,0,.1,.05,0,0,PI/2);},
 cup(g){cyl(g,GOLD,.06,.035,.1,0,.08,.03);},
 peach(g){sph(g,0xf59ab0,.1,0,.08,.04);cone(g,0x3f9a3a,.04,.08,.03,.2,.04);},
 flag(g){cyl(g,0x6a4a2a,.02,.02,2.4,0,.6,0);box(g,o=>0,0,0,0);},
 lotus(g){cyl(g,0x3f9a3a,.012,.012,.6,0,.25,0);for(let i=0;i<6;i++){const a=i/6*PI*2;sph(g,0xf8b0c8,.06,sin(a)*.05,.6,cos(a)*.05,1.6,.6);}},
 hoe(g){cyl(g,0x8a6a3a,.025,.025,1.6,0,.4,0);box(g,0x55555a,.2,.04,.14,0,1.2,.08);},
 whip(g){cyl(g,0x3a3a3a,.03,.02,1.1,0,.5,0);for(let i=0;i<6;i++)tort(g,0x8a8a8a,.035,0,.2+i*.16,0);},
 ruyi(g){cyl(g,0xd8f0d8,.02,.02,.5,0,.2,0);sph(g,0xd8f0d8,.07,0,.48,.03,.7,.5);},
 tablet(g){box(g,0xf0ead8,.08,.5,.02,0,.3,0);},
 needle(g){cyl(g,GL(0xfff0a0),.01,.01,.5,0,.3,0);},
 fork2(g){cyl(g,0x6a4a2a,.03,.03,2,0,.3,0);for(const s of[-1,1])cone(g,0xc8c8d8,.03,.4,s*.1,1.5,0,0,0,-s*.2);},
 drum(g){cyl(g,0xb0301a,.14,.14,.1,0,.1,.1,PI/2);},
 mirror(g){cyl(g,0xd8e8f0,.14,.14,.02,0,.25,.02,PI/2);cyl(g,GOLD,.02,.02,.2,0,.05,0);},
 jian(g){cyl(g,0xb8a050,.04,.03,1.0,0,.45,0);for(let i=0;i<5;i++)cyl(g,GOLD,.05,.05,.03,0,.15+i*.18,0);}
};
WPN.flag=function(g){cyl(g,0x6a4a2a,.02,.02,2.4,0,.6,0);box(g,REDC,.7,.5,.02,.37,1.5,0);};
/* ---------- humanoid ---------- */
function H(o){o=Object.assign({skin:0xf0c8a0,robe:0x8899aa,long:1,hair:0x1a1a1a,s:1},o);
 if(o.ev&&!o.claw)o.claw=1;
 const f=new T3.Group(),J={},fat=o.fat||1,W=.3*fat,r2=o.robe2||0x33333a,sk=o.hand||o.fur||(HD[o.hd]?HD[o.hd].c:o.skin);
 const body=J.body=grp(f,0,.9,0,1);
 for(const sd of[-1,1]){const l=J[sd<0?'lR':'lL']=grp(f,sd*.14*fat,.9,0,1);cyl(l,o.pants||r2,.1,.085,.75,0,-.42,0);box(l,o.shoe||0x222226,.15,.11,.3,0,-.84,.06);sph(l,o.shoe||0x222226,.07,0,-.82,.2,.9);
  if(o.claw&&o.barefoot)for(let i=-1;i<2;i++)cone(l,0xf0f0e0,.02,.1,i*.05,-.86,.24,PI/2);}
 cyl(body,o.robe,W*.86,W,.62,0,.31,0);sph(body,o.robe,W*.88,0,.6,0,.42);
 if(o.long){cyl(body,o.robe,W*1.03,W*1.55,.8,0,-.36,0);cyl(body,r2,W*1.57,W*1.6,.06,0,-.75,0);for(let i=0;i<6;i++){const a=i/6*PI*2+.3;box(body,r2,.012,.7,.012,sin(a)*W*1.32,-.38,cos(a)*W*1.32);}}
 else{cyl(body,o.skirt||o.robe,W*1.02,W*1.3,.34,0,-.14,0);}
 cyl(body,o.belt||r2,W*1.05,W*1.05,.08,0,.04,0);if(o.sash){box(body,o.sash,.1,.5,.03,.05,-.22,W*1.15);box(body,o.sash,.08,.4,.03,-.06,-.18,W*1.15);}
 if(o.collar!==0)for(const s of[-1,1])box(body,o.collar||WHT,.05,.42,.03,s*.07,.44,W*.9,-.08,0,s*.42);
 if(o.belly)sph(body,o.bellyc||o.robe,W*1.18,0,.2,.12,1,.9);
 if(o.chest){sph(body,sk,W*.8,0,.34,.1,1.1,.7);}
 if(o.armor){const ac=o.armor;sph(body,ac,W*.8,0,.36,.12,1.1,.6);sph(body,0xf4f4ff,.09,0,.38,W*.92,1,.4);for(const s of[-1,1]){sph(body,ac,.15,s*(W+.08),.6,0,.7);cone(body,ac,.08,.14,s*(W+.2),.62,0,0,0,-s*1.3);}
  for(let i=0;i<7;i++){const a=(i-3)*.5;box(body,ac,.15,.36,.03,sin(a)*W*1.35,-.2,cos(a)*W*1.35,0,a,0);}tor(body,ac,W*1.06,0,.04,0);}
 if(o.cape){box(body,o.cape,W*2.5,1.25,.04,0,-.05,-W*1.1-.08,.12);box(body,o.cape,W*2.3,.08,.2,0,.6,-W*.6);}
 if(o.kasaya){const kc=o.kasaya;box(body,kc,.2,.95,.03,0,.24,W*.96,0,0,.75);box(body,kc,.2,.95,.03,0,.24,-W*.96,0,0,-.75);cyl(body,kc,W*1.07,W*1.58,.5,0,-.3,0);for(let i=0;i<8;i++){const a=i/8*PI*2;box(body,GOLD,.015,.5,.015,sin(a)*W*1.36,-.3,cos(a)*W*1.36);}tort(body,GOLD,.05,-.12,.5,W*.98,0);}
 if(o.tiger){cyl(body,0xe09a2a,W*1.06,W*1.4,.4,0,-.16,0);for(let i=0;i<8;i++){const a=i/8*PI*2;box(body,BLK,.03,.3,.02,sin(a)*W*1.26,-.16,cos(a)*W*1.26,0,a,.3);}}
 if(o.neck=='skulls')for(let i=0;i<9;i++){const a=(i-4)*.36;sph(body,0xf0f0e4,.055,sin(a)*W*.95,.5-cos(a)*.14,cos(a)*W*.95);}
 if(o.neck=='beads')for(let i=0;i<12;i++){const a=(i-5.5)*.3;sph(body,o.beadc||0x7a4a2a,.035,sin(a)*W*.93,.5-cos(a)*.16,cos(a)*W*.93);}
 if(o.ribbon)for(const s of[-1,1]){const c=o.ribbon;box(body,c,.08,1.3,.015,s*(W+.25),.5,-.15,.3,0,s*.5);box(body,c,.08,.6,.015,s*(W+.5),1.05,-.3,.6,0,-s*.6);}
 if(o.wings)for(const s of[-1,1]){const w=sph(body,o.wings,.9,s*.75,.5,-.25,.5,.06);w.rotation.z=s*.5;for(let i=0;i<4;i++)cone(body,o.wings,.12,.6,s*(.5+i*.25),.05-i*.02,-.27,PI,0,s*.3).scale.z=.03;}
 cyl(body,o.hd&&o.hd!='human'&&o.hd!='demon'&&o.hd!='skull'?sk:o.skin,.09,.1,.14,0,.68,0);
 for(const sd of[-1,1]){const a=J[sd<0?'aR':'aL']=grp(body,sd*(W+.07),.56,0,1);sph(a,o.robe,.115,0,0,0);
  if(o.bare){cyl(a,sk,.08,.07,.55,0,-.3,0);}else if(o.sleeve){cyl(a,o.robe,.09,.2,.56,0,-.3,0);cyl(a,r2,.2,.2,.03,0,-.585,0);}else{cyl(a,o.robe,.09,.075,.55,0,-.3,0);cyl(a,o.cuff||r2,.085,.085,.08,0,-.54,0);}
  sph(a,sk,.085,0,-.63,0);if(o.claw)for(let i=-1;i<2;i++)cone(a,0xf4f0d8,.018,.13,i*.05,-.74,.02,PI);}
 if(o.arms6){for(const sd of[-1,1])for(let i=0;i<2;i++){const a=grp(body,sd*(W+.05),.52,-.04);a.rotation.set(-.6-i*1.2,0,sd*(1.1+i*.3));cyl(a,o.robe,.08,.065,.55,0,-.3,0);sph(a,sk,.08,0,-.62,0);const w=grp(a,0,-.62,0);w.rotation.x=PI/2;WPN[['sword','ring','mace','blade'][i*2+(sd>0?1:0)]](w);w.scale.setScalar(.7);}
  }
 if(o.wp){J.wp=grp(J.aR,0,-.63,.03,1);J.wp.rotation.x=PI/2;WPN[o.wp](J.wp);if(o.wps)J.wp.scale.setScalar(o.wps);}
 if(o.wpL){J.wpL=grp(J.aL,0,-.63,.03,1);J.wpL.rotation.x=PI/2;WPN[o.wpL](J.wpL);}
 const hd=J.head=grp(body,0,.92,0,1);if(o.hs)hd.scale.setScalar(o.hs);head(hd,o);
 if(o.heads3)for(const s of[-1,1]){const h2=grp(hd,s*.3,-.02,-.08);h2.rotation.y=s*1.3;h2.scale.setScalar(.8);head(h2,Object.assign({},o,{hat:o.hat,halo:0}));}
 if(o.tail){const t=J.tail=grp(body,0,0,-W*.9,1);let y=0,z=0;for(let i=0;i<7;i++){sph(t,o.tail,.05-i*.003,0,y,z);z-=.11*cos(i*.35);y+=.11*sin(i*.35);}}
 if(o.extra)o.extra(body,J,o);
 f.scale.setScalar(o.s);bake(f);return{g:f,J,k:'h',s:o.s,h:2.1*o.s};}
/* ---------- quadruped ---------- */
function Q(o){o=Object.assign({c:0x7a5a3a,s:1,L:1.5,r:.4,leg:.7,hd:'horse',hs:1,neck:.3},o);const f=new T3.Group(),J={legs:[]},c=o.c;
 const b=J.body=grp(f,0,o.leg+o.r*.8,0,1);sph(b,c,o.r,0,0,0,1,o.L/(2*o.r));if(o.c2)sph(b,o.c2,o.r*.85,0,-o.r*.25,0,.9,o.L/(2*o.r)*.9);
 if(o.stripe)for(let i=0;i<6;i++)tor(b,BLK,o.r*1.0,0,0,-o.L*.38+i*o.L*.15,0).scale.z=.5;
 if(o.spots)for(let i=0;i<14;i++){const a=R(PI)-PI/2;sph(b,o.spots,.07,sin(a)*o.r,cos(a)*o.r*.95,R(-o.L*.4,o.L*.4),1,1);}
 if(o.saddle){box(b,REDC,o.r*1.7,.08,.6,0,o.r*.95,0);box(b,0x7a4a2a,.36,.12,.4,0,o.r+.05,0);for(const s of[-1,1]){box(b,REDC,.04,.5,.5,s*o.r*.98,o.r*.3,0);sph(b,REDC,.07,s*.12,-.02,o.L/2+.15);}}
 if(o.shell){M(b,GEO.hemi,o.shell,o.r*1.25,o.r*1.1,o.L*.6,0,0,0);for(let i=0;i<7;i++)sph(b,0x3a5a2a,.12,sin(i*2.4)*o.r*.6,o.r*.95,cos(i*1.7)*o.L*.3,.4);}
 if(o.hump)sph(b,c,o.r*.7,0,o.r*.7,o.L*.2);
 if(o.wings)for(const s of[-1,1])sph(b,o.wings,.7,s*.6,o.r*.8,0,.08,.5).rotation.z=s*.6;
 for(const z of[1,-1])for(const s of[-1,1]){const l=grp(b,s*o.r*.6,-o.r*.3,z*o.L*.33,1);cyl(l,c,o.lr||.09,(o.lr||.09)*.8,o.leg,0,-o.leg/2,0);sph(l,o.hoof||BLK,(o.lr||.09)*1.15,0,-o.leg-o.r*.5+.06,.03,.6,1.2);
  if(o.claw)for(let i=-1;i<2;i++)cone(l,WHT,.02,.1,i*.05,-o.leg-o.r*.5+.04,.14,PI/2);J.legs.push(l);}
 const ny=o.r*.5+o.neck*.8,nz=o.L/2+o.neck*.4;cyl(b,c,o.r*.5,o.r*.7,o.neck*1.5+.2,0,ny*.6,nz-.15,.8-o.neck);
 const h=J.head=grp(b,0,ny+.1,nz+.1,1);h.scale.setScalar(o.hs);ahead(h,o.hd,o);
 if(o.manec)for(let i=0;i<6;i++)sph(b,o.manec,.1,0,ny*.9-i*.08,nz-.12-i*.1,1.4,.8);
 const t=J.tail=grp(b,0,o.r*.3,-o.L/2,1);
 if(o.tailk=='long'){for(let i=0;i<8;i++)sph(t,c,.06,0,-i*.02+sin(i*.5)*.1,-i*.14);if(o.tuft)sph(t,o.tuft,.1,0,.05,-1.15,1,1.6);}
 else if(o.tailk=='bush'){sph(t,o.tailc||c,.16,0,0,-.35,.9,2.6);sph(t,WHT,.1,0,0,-.72);}
 else if(o.tailk=='hair'){cone(t,o.tailc||c,.1,.8,0,-.3,-.15,PI-.4);}
 else sph(t,c,.08,0,0,-.05);
 f.scale.setScalar(o.s);bake(f);return{g:f,J,k:'q',s:o.s,h:(o.leg+o.r*2+.6)*o.s};}
/* ---------- special creatures ---------- */
function Dragon(o){o=Object.assign({c:0x2f8f7a,c2:0xf0e080,n:14,s:1,hd:'dragon'},o);const f=new T3.Group(),J={seg:[]};
 const h=J.head=grp(f,0,0,0,1);h.scale.setScalar(1.7);ahead(h,o.hd,o);
 for(let i=0;i<o.n;i++){const g=grp(f,0,0,-i*.6,1),r=.34*(1-i/o.n*.7);sph(g,o.c,r,0,0,0,1,1.5);sph(g,o.c2,r*.8,0,-r*.3,0,.8,1.4);cone(g,o.fin||0xd04020,r*.5,r*1.1,0,r*1.1,0).scale.x=.15;
  if(i==2||i==8)for(const s of[-1,1]){cyl(g,o.c,.07,.05,.5,s*.35,-.3,0,0,0,s*.6);for(let k=-1;k<2;k++)cone(g,WHT,.02,.14,s*.5+k*.05,-.56,.05,PI);}
  if(i==o.n-1)for(let k=-1;k<2;k++)cone(g,o.fin||0xd04020,.07,.5,k*.1,0,-.3,-PI/2-.0,0,k*.4);J.seg.push(g);}
 f.scale.setScalar(o.s);bake(f);return{g:f,J,k:'x',s:o.s,h:1.5*o.s,anim(t,a){const sp=a.mv?5:2.2;h.position.set(0,1.2+sin(t*sp)*.25,0);h.rotation.y=sin(t*sp)*.25;
  for(let i=0;i<o.n;i++){const g=J.seg[i],u=t*sp-(i+1)*.55;g.position.set(sin(u)*.55*(1+i*.04),1.2+sin(u*.7+1)*.35-i*.02,-(i+1)*.52);g.rotation.y=cos(u)*.5;}}};}
function Spider(o){o=Object.assign({c:0x2a1a2a,c2:0xc02a4a,s:1},o);const f=new T3.Group(),J={legs:[]};const b=J.body=grp(f,0,.75,0,1);
 sph(b,o.c,.55,0,.1,-.55,.85,1.15);for(let i=0;i<4;i++)sph(b,o.c2,.14,0,.5-i*.02,-.25-i*.25,.5);sph(b,o.c,.34,0,0,.15);for(let i=0;i<8;i++)sph(b,GL(0xff2010),.04,(i%4-1.5)*.1,.14+(i>>2)*.1,.44);
 for(const s of[-1,1]){cone(b,WHT,.04,.24,s*.1,-.18,.42,PI);sph(b,o.c2,.07,s*.1,-.05,.42);}
 for(const s of[-1,1])for(let i=0;i<4;i++){const l=grp(b,s*.25,.05,.25-i*.17,1);l.rotation.y=s*(i-1.5)*-.42;cyl(l,o.c,.05,.04,1,s*.42,.3,0,0,0,-s*.95);cyl(l,o.c,.04,.015,1.25,s*1.1,.0,0,0,0,s*.45);sph(l,o.c2,.07,s*.83,.6,0);l.userData.b0=l.rotation.y;J.legs.push(l);}
 f.scale.setScalar(o.s);bake(f);return{g:f,J,k:'x',s:o.s,h:1.6*o.s,anim(t,a){const sp=a.mv?14:3;b.position.y=.75+sin(t*3)*.05;J.legs.forEach((l,i)=>{l.rotation.y=l.userData.b0+sin(t*sp+i*1.9)*.22;l.rotation.z=sin(t*sp+i*1.3)*.1;});}};}
function Fish(o){o=Object.assign({c:0xe85a2a,c2:0xf8d040,s:1},o);const f=new T3.Group(),J={};const b=J.body=grp(f,0,.8,0,1);sph(b,o.c,.3,0,0,0,1.1,2);sph(b,o.c2,.24,0,-.1,.05,.9,1.8);
 for(const s of[-1,1]){sph(b,WHT,.06,s*.2,.08,.4);sph(b,BLK,.03,s*.24,.08,.42);sph(b,o.c2,.16,s*.3,-.1,.1,.2,1).rotation.z=s*.8;}cone(b,o.c2,.2,.36,0,.38,-.05).scale.x=.12;
 const t=J.tail=grp(b,0,0,-.55,1);for(const k of[-1,1])cone(t,o.c2,.2,.5,0,k*.14,-.22,-PI/2+k*.5).scale.x=.12;
 f.scale.setScalar(o.s);bake(f);return{g:f,J,k:'x',s:o.s,h:1.3*o.s,anim(t2,a){t.rotation.y=sin(t2*8+a.ph)*.6;b.rotation.y=sin(t2*8+a.ph+1)*.12;b.position.y=.8+sin(t2*2+a.ph)*.1;}};}
function Bird(o){o=Object.assign({c:0xd9a520,c2:0x7a4a10,s:1,hd:'bird',span:1.6},o);const f=new T3.Group(),J={};const b=J.body=grp(f,0,.9,0,1);
 sph(b,o.c,.36,0,0,0,1,1.5);sph(b,o.c3||o.c,.3,0,-.08,.12,.95,1.3);for(const s of[-1,1]){cyl(b,0xe0b030,.035,.03,.55,s*.14,-.55,0);for(let k=-1;k<2;k++)cone(b,o.ev?BLK:0xe0b030,.025,.2,s*.14+k*.06,-.84,.1,PI/2);}
 for(let k=-2;k<3;k++)cone(b,o.tailc||o.c2,.09,o.rooster?1:.7,k*.08,o.rooster?.45:.05,-.75,o.rooster?-.5:-PI/2,0,k*.2).scale.x=.25;
 const h=J.head=grp(b,0,.42,.42,1);ahead(h,o.hd,o);cyl(b,o.c,.14,.2,.4,0,.24,.3,.7);
 J.wL=grp(b,.3,.15,0,1);J.wR=grp(b,-.3,.15,0,1);for(const[w,s]of[[J.wL,1],[J.wR,-1]]){sph(w,o.c,o.span*.5,s*o.span*.5,0,0,.07,.55);for(let i=0;i<5;i++)cone(w,o.c2,.1,.6,s*(o.span*.25+i*o.span*.17),0,-.38,-PI/2,0,s*.1).scale.y=.6*1;}
 f.scale.setScalar(o.s);bake(f);return{g:f,J,k:'x',s:o.s,h:1.7*o.s,anim(t,a){const fl=a.fl||a.mv,k=fl?sin(t*9)*.75:(o.rooster?-1.25:-1.1)+sin(t*2)*.04;J.wL.rotation.z=k;J.wR.rotation.z=-k;h.rotation.x=sin(t*3+a.ph)*.15;b.rotation.x=fl?.5:(a.act=='crow'?-.5:0);if(a.act=='crow')h.rotation.x=-.6+sin(t*20)*.05;}};}
function Scorpion(o){o=Object.assign({c:0x3a1a3a,c2:0xb030a0,s:1},o);const f=new T3.Group(),J={};const b=J.body=grp(f,0,.5,0,1);for(let i=0;i<5;i++)sph(b,i%2?o.c2:o.c,.4-i*.03,0,0,.4-i*.35,.5,1);
 for(const s of[-1,1]){for(let i=0;i<4;i++){cyl(b,o.c,.04,.03,.8,s*.6,-.1,.3-i*.3,0,0,s*1.0);}sph(b,GL(0xff3010),.04,s*.1,.15,.75);}
 J.pL=grp(b,.3,0,.6,1);J.pR=grp(b,-.3,0,.6,1);for(const[p,s]of[[J.pL,1],[J.pR,-1]]){cyl(p,o.c,.06,.06,.7,s*.2,0,.3,PI/2,0,-s*.5);sph(p,o.c2,.2,s*.38,0,.7,.6,1.4);cone(p,o.c,.07,.4,s*.3,0,1,PI/2);cone(p,o.c,.07,.4,s*.48,0,1,PI/2);}
 const t=J.tail=grp(b,0,.1,-1,1);let y=0,z=0;for(let i=0;i<7;i++){sph(t,i%2?o.c2:o.c,.2-i*.012,0,y,z);const a=i*.42;z-=.3*cos(a);y+=.3*sin(a);}cone(t,GL(0xfff060),.08,.4,0,y-.1,z+.25,PI/2+.6);
 f.scale.setScalar(o.s);bake(f);return{g:f,J,k:'x',s:o.s,h:1.6*o.s,anim(t2,a){J.pL.rotation.y=sin(t2*4)*.3;J.pR.rotation.y=-sin(t2*4)*.3;t.rotation.x=sin(t2*(a.act=='fight'?9:2))*(a.act=='fight'?.5:.12);b.position.y=.5+sin(t2*3)*.04;}};}
function Centi(o){o=Object.assign({c:0x6a2a12,c2:0xe8b020,s:1,n:12},o);const f=new T3.Group(),J={seg:[]};
 for(let i=0;i<o.n;i++){const g=grp(f,0,.4,-i*.5,1);sph(g,i?o.c:o.c2,i?.3:.36,0,0,0,.55,1);for(const s of[-1,1]){cyl(g,o.c2,.03,.02,.6,s*.42,-.12,0,0,0,s*1.1);if(!i){sph(g,GL(0xff3010),.05,s*.14,.1,.3);cyl(g,o.c2,.02,.01,.7,s*.2,.25,.5,1,0,-s*.3);cone(g,WHT,.04,.24,s*.1,-.1,.4,PI/2+.5);}else sph(g,GL(0xffe040),.05,s*.2,.12,0);}J.seg.push(g);}
 f.scale.setScalar(o.s);bake(f);return{g:f,J,k:'x',s:o.s,h:1.2*o.s,anim(t,a){for(let i=0;i<o.n;i++){const g=J.seg[i],u=t*4-i*.6;g.position.x=sin(u)*.35;g.position.y=.4+(i<3?(3-i)*.35:0)+sin(u*1.3)*.05;g.rotation.y=cos(u)*.4;g.rotation.x=i<3?-.5:0;}}};}
/* ---------- poses ---------- */
function neutral(f){const J=f.J;f.g.rotation.set(0,0,0);f.g.position.y=0;if(f.k=='h'){J.body.rotation.set(0,0,0);J.body.position.y=.9;J.head.rotation.set(0,0,0);J.aL.rotation.set(0,0,0);J.aR.rotation.set(J.wp?-1.25:0,0,0);J.lL.rotation.set(0,0,0);J.lR.rotation.set(0,0,0);if(J.wp)J.wp.rotation.set(PI/2,0,0);}
 else if(f.k=='q'){J.body.rotation.set(0,0,0);J.head.rotation.set(0,0,0);for(const l of J.legs)l.rotation.x=0;J.tail.rotation.set(0,0,0);}}
const POSE={
 idle(J,t,a,g){J.body.position.y=.9+sin(t*2+a.ph)*.012;J.aL.rotation.x=sin(t*1.5+a.ph)*.08;J.aL.rotation.z=.08;J.aR.rotation.z=-.08;if(!J.wp)J.aR.rotation.x=-sin(t*1.5+a.ph)*.08;J.head.rotation.y=sin(t*.6+a.ph)*.3;},
 walk(J,t,a){const k=sin(t*9+a.ph);J.lL.rotation.x=k*.6;J.lR.rotation.x=-k*.6;J.aL.rotation.x=-k*.5;if(!J.wp)J.aR.rotation.x=k*.5;J.body.position.y=.9+abs(k)*.04;},
 stagger(J,t,a){POSE.walk(J,t*.6,a);J.body.rotation.z=sin(t*3)*.3;J.head.rotation.z=sin(t*3+1)*.3;},
 fight(J,t,a,g){const k=sin(t*7+a.ph);J.aR.rotation.x=-1.6+k*1.1;J.aL.rotation.x=-.6-k*.3;J.aL.rotation.z=.4;J.body.rotation.y=k*.35;J.body.rotation.x=.15;J.lL.rotation.x=-.45;J.lR.rotation.x=.45;g.position.y=abs(sin(t*3.5+a.ph))*.3;},
 spin(J,t,a,g){J.aR.rotation.x=-2.7;J.aL.rotation.x=-.5;J.aL.rotation.z=.6;if(J.wp)J.wp.rotation.z=t*13;J.lL.rotation.x=-.3;J.lR.rotation.x=.3;g.position.y=abs(sin(t*2.5))*.25;J.body.rotation.y=sin(t*2)*.3;},
 bow(J,t,a){J.body.rotation.x=.65+sin(t*2.5+a.ph)*.12;J.aL.rotation.set(-1.1,0,-.4);J.aR.rotation.set(-1.1,0,.4);},
 kneel(J,t,a,g){g.position.y=-.72;J.lL.rotation.x=1.5;J.lR.rotation.x=1.5;J.body.rotation.x=.35;J.aL.rotation.set(-1.0,0,-.4);J.aR.rotation.set(-1.0,0,.4);},
 kowtow(J,t,a,g){g.position.y=-.72;J.lL.rotation.x=1.5;J.lR.rotation.x=1.5;J.body.rotation.x=.5+(sin(t*3+a.ph)+1)*.42;J.aL.rotation.set(-1.9,0,-.2);J.aR.rotation.set(-1.9,0,.2);},
 cower(J,t,a,g){POSE.kneel(J,t,a,g);g.rotation.z=sin(t*31+a.ph)*.04;J.aL.rotation.x=J.aR.rotation.x=-2.6;J.body.rotation.x=.7;},
 sit(J,t,a,g){g.position.y=-.68;J.lL.rotation.set(-1.5,0,.55);J.lR.rotation.set(-1.5,0,-.55);J.aL.rotation.set(-.7,0,-.5);J.aR.rotation.set(-.7,0,.5);J.body.position.y=.9+sin(t*1.5+a.ph)*.01;},
 preach(J,t,a,g){POSE.sit(J,t,a,g);J.aR.rotation.set(-1.7,0,.2);J.head.rotation.y=sin(t*.5)*.2;},
 chair(J,t,a,g){g.position.y=-.25;J.lL.rotation.x=-1.4;J.lR.rotation.x=-1.4;J.aL.rotation.set(-.6,0,.2);J.aR.rotation.set(-.6,0,-.2);J.head.rotation.y=sin(t*.6+a.ph)*.25;},
 lie(J,t,a,g){g.rotation.x=-1.5;g.position.y=.3;J.aL.rotation.z=.5;J.aR.rotation.z=-.5;},
 dead(J,t,a,g){g.rotation.x=-1.5;g.position.y=.3;J.aL.rotation.z=1.2;J.aR.rotation.z=-1.;J.lL.rotation.z=.3;},
 roll(J,t,a,g){g.rotation.x=-1.5;g.rotation.z=sin(t*5)*.9;g.position.y=.4;J.aL.rotation.x=J.aR.rotation.x=-1.4+sin(t*9)*.5;J.lL.rotation.x=sin(t*9)*.6;J.lR.rotation.x=-sin(t*9)*.6;},
 trapped(J,t,a,g){g.rotation.x=1.3;g.position.y=.4;J.head.rotation.x=-1.0+sin(t*1.2)*.1;J.head.rotation.y=sin(t*.8)*.4;J.aL.rotation.x=-2.7+sin(t*2)*.2;J.aR.rotation.x=-2.5-sin(t*2)*.2;},
 swim(J,t,a,g){g.rotation.x=1.2;g.position.y=.3;J.head.rotation.x=-.9;J.aL.rotation.x=-2.6+sin(t*6)*.7;J.aR.rotation.x=-2.6-sin(t*6)*.7;J.lL.rotation.x=sin(t*8)*.4;J.lR.rotation.x=-sin(t*8)*.4;},
 dance(J,t,a,g){const k=sin(t*3+a.ph);J.aL.rotation.set(-.4,0,1.5+k*.6);J.aR.rotation.set(-.4,0,-1.5+k*.6);J.body.rotation.y=sin(t*1.5+a.ph)*.7;J.body.rotation.z=k*.12;g.position.y=abs(sin(t*3+a.ph))*.12;},
 cheer(J,t,a,g){J.aL.rotation.set(-2.8+sin(t*8+a.ph)*.3,0,.3);J.aR.rotation.set(-2.8-sin(t*8+a.ph)*.3,0,-.3);g.position.y=abs(sin(t*5+a.ph))*.35;},
 pray(J,t,a){J.aL.rotation.set(-1.15,0,-.5);J.aR.rotation.set(-1.15,0,.5);J.head.rotation.x=.15+sin(t*1.5+a.ph)*.05;},
 fan(J,t,a){J.aR.rotation.set(-1.5,0,sin(t*6)*.9);J.body.rotation.y=sin(t*6)*.3;J.aL.rotation.z=.4;},
 fly(J,t,a,g){J.body.rotation.x=.45;J.lL.rotation.x=.5;J.lR.rotation.x=.7;J.aL.rotation.x=-.4;J.aL.rotation.z=.4;if(!J.wp)J.aR.rotation.x=-2.2;g.position.y=sin(t*2+a.ph)*.15;},
 eat(J,t,a){J.aR.rotation.set(-2.0+sin(t*9)*.25,0,.55);J.aL.rotation.set(-1.9-sin(t*9)*.25,0,-.55);J.head.rotation.x=sin(t*9)*.12;},
 point(J,t,a){J.aR.rotation.set(-1.5+sin(t*4)*.08,0,0);J.aL.rotation.z=.5;J.body.rotation.x=.1;},
 pain(J,t,a,g){J.aL.rotation.set(-2.8,0,-.5);J.aR.rotation.set(-2.8,0,.5);J.body.rotation.z=sin(t*13)*.25;J.body.rotation.x=.4;g.position.y=-.2+abs(sin(t*6))*.2;},
 pick(J,t,a){J.aL.rotation.x=-2.7+sin(t*3+a.ph)*.3;J.aR.rotation.x=-2.5-sin(t*3+a.ph)*.3;J.head.rotation.x=-.3;},
 freeze(J){J.aL.rotation.x=-2.6;J.aR.rotation.x=-1.3;J.head.rotation.x=-.3;J.lL.rotation.x=-.3;},
 hang(J,t,a,g){J.aL.rotation.set(PI,0,.15);J.aR.rotation.set(PI,0,-.15);g.rotation.z=sin(t*2+a.ph)*.12;J.lL.rotation.x=sin(t*4)*.2;J.lR.rotation.x=-sin(t*4)*.2;},
 tied(J,t,a,g){J.aL.rotation.set(.6,0,-.5);J.aR.rotation.set(.6,0,.5);J.body.rotation.z=sin(t*4+a.ph)*.08;J.head.rotation.y=sin(t*3)*.5;},
 cry(J,t,a){J.aL.rotation.set(-2.3,0,-.6);J.aR.rotation.set(-2.3,0,.6);J.head.rotation.x=.4;J.body.rotation.x=.25+sin(t*10)*.03;},
 write(J,t,a){J.aR.rotation.set(-1.3+sin(t*11)*.12,0,sin(t*7)*.25);J.body.rotation.x=.25;J.head.rotation.x=.3;},
 push(J,t,a){J.aL.rotation.x=J.aR.rotation.x=-1.5+sin(t*5)*.2;J.body.rotation.x=.35;J.lL.rotation.x=-.5;J.lR.rotation.x=.5;},
 hold(J,t,a){J.aL.rotation.set(-1.35,0,-.25);J.aR.rotation.set(-1.35,0,.25);J.head.rotation.y=sin(t+a.ph)*.2;},
 chop(J,t,a){const k=sin(t*4+a.ph);J.aR.rotation.x=-1.7+k*.9;J.aL.rotation.set(-1.5+k*.8,0,-.4);J.body.rotation.x=.2-k*.15;},
 laugh(J,t,a,g){J.body.rotation.x=-.2;g.position.y=abs(sin(t*9))*.07;J.aL.rotation.z=.8;J.aR.rotation.z=-.8;J.head.rotation.x=-.3;},
 ride(J,t,a,g){J.lL.rotation.set(-.5,0,.6);J.lR.rotation.set(-.5,0,-.6);J.aL.rotation.x=-.8;J.aR.rotation.x=J.wp?-1.25:-.8;g.position.y=sin(t*8)*.03;},
 blow(J,t,a){J.body.rotation.x=.35+sin(t*5)*.08;J.head.rotation.x=-.2;J.aL.rotation.z=1.;J.aR.rotation.z=-1.;},
 drink(J,t,a){J.aR.rotation.set(-2.2,0,.5);J.head.rotation.x=-.4;},
 sleep(J,t,a,g){g.rotation.x=-1.5;g.rotation.z=.0;g.position.y=.3;J.aL.rotation.x=-2.6;J.body.position.y=.9+sin(t*1.5)*.03;},
 belly(J,t,a,g){J.aL.rotation.set(-.9,0,-.7);J.aR.rotation.set(-.9,0,.7);J.body.rotation.x=.3+sin(t*6)*.08;g.rotation.z=sin(t*7)*.08;},
 carry(J,t,a){POSE.walk(J,t,a);J.aL.rotation.x=J.aR.rotation.x=-2.9;}
};
const QPOSE={
 idle(J,t,a){J.head.rotation.x=sin(t*1.2+a.ph)*.12;J.head.rotation.y=sin(t*.7+a.ph)*.3;J.tail.rotation.y=sin(t*3+a.ph)*.4;},
 walk(J,t,a){const sp=a.spd>9?13:8;J.legs.forEach((l,i)=>l.rotation.x=sin(t*sp+(i==0||i==3?0:PI))*.6);J.head.rotation.x=sin(t*sp)*.06;J.tail.rotation.y=sin(t*5)*.3;J.body.position.y+=0;},
 eat(J,t,a){J.head.rotation.x=.9+sin(t*5)*.1;},
 rear(J,t,a,g){g.rotation.x=-.6;J.legs[0].rotation.x=-1+sin(t*9)*.4;J.legs[1].rotation.x=-1-sin(t*9)*.4;g.position.y=.3;J.head.rotation.x=-.2;},
 fight(J,t,a,g){g.rotation.x=-.25+sin(t*6)*.2;g.position.y=abs(sin(t*6))*.3;J.legs[0].rotation.x=-.6+sin(t*12)*.5;J.legs[1].rotation.x=-.6-sin(t*12)*.5;J.head.rotation.x=sin(t*12)*.2;J.tail.rotation.y=sin(t*9)*.6;},
 lie(J,t,a,g){g.position.y=-(.45);J.legs.forEach((l,i)=>l.rotation.x=i<2?-1.4:1.4);J.head.rotation.x=.3;},
 kneel(J,t,a,g){g.rotation.x=.22;J.legs[0].rotation.x=J.legs[1].rotation.x=-1.4;J.head.rotation.x=.5;g.position.y=-(.2);},
 dead(J,t,a,g){g.rotation.z=1.45;g.position.y=.35;J.legs.forEach((l,i)=>l.rotation.x=i<2?-.3:.3);},
 roll(J,t,a,g){g.rotation.z=1.45+sin(t*6)*.5;g.position.y=.4;J.legs.forEach((l,i)=>l.rotation.x=sin(t*10+i)*.6);}
};
