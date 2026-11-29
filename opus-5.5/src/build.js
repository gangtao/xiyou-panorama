/* ---------- 建筑：曲面庑殿顶、殿堂、宝塔、城墙、牌楼、桥、洞府 ---------- */
TX.tiles=texOf(64,function(c,s){c.fillStyle='#ffffff';c.fillRect(0,0,s,s);for(var x=0;x<s;x+=8){var g=c.createLinearGradient(x,0,x+8,0);g.addColorStop(0,'rgba(0,0,0,.28)');g.addColorStop(.5,'rgba(255,255,255,.1)');g.addColorStop(1,'rgba(0,0,0,.28)');c.fillStyle=g;c.fillRect(x,0,8,s);}c.fillStyle='rgba(0,0,0,.22)';for(var y=0;y<s;y+=16)c.fillRect(0,y,s,2);},1,1);
var roofCache={};
function roofGeo(W,D,Hh,curl){var k=[W,D,Hh,curl].join('_');if(roofCache[k])return roofCache[k];
 var L=9,K=10,P=[],U=[],I=[],ridgeX=max(W/2-D/2,W*.06);
 for(var li=0;li<=L;li++){var s=li/L,hx=lerp(W/2,ridgeX,s),hz=lerp(D/2,.02,s),y=Hh*Math.pow(s,1.65);
  for(var side=0;side<4;side++)for(var q=0;q<K;q++){var t=q/K,a=t*2-1,cx,cz;
   if(side===0){cx=lerp(-hx,hx,t);cz=hz;}else if(side===1){cx=hx;cz=lerp(hz,-hz,t);}else if(side===2){cx=lerp(hx,-hx,t);cz=-hz;}else{cx=-hx;cz=lerp(-hz,hz,t);}
   var cn=Math.pow(abs(a),5),e=(1-s)*(1-s),sw=1+.07*cn*e;P.push(cx*sw,y+curl*Hh*cn*e,cz*sw);U.push((side+t)*W/4,s*Hh*1.6);}}
 var R=4*K;for(li=0;li<L;li++)for(var j=0;j<R;j++){var a0=li*R+j,a1=li*R+(j+1)%R,b0=a0+R,b1=a1+R;I.push(a0,a1,b1,a0,b1,b0);}
 var g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setIndex(I);g.computeVertexNormals();roofCache[k]=g;return g;}
function roof(p,c,W,D,Hh,y,o){o=o||{};var m=new T.Mesh(roofGeo(W,D,Hh,o.curl==null?.55:o.curl),MT(c,'tiles',{side:T.DoubleSide}));m.position.y=y;p.add(m);
 var rl=max(W-D,W*.12)+.2;box(p,dark(c,.7),rl,Hh*.12,Hh*.12+.12,0,y+Hh,0);
 if(o.owl!==false){var oc=o.owlC||dark(c,.75);box(p,oc,.22,Hh*.35,.3,rl/2,y+Hh+Hh*.12,0).rotation.z=-.2;box(p,oc,.22,Hh*.35,.3,-rl/2,y+Hh+Hh*.12,0).rotation.z=.2;}
 if(o.pearl){sph(p,o.pearl,.35,.35,.35,0,y+Hh+.45,0);}
 return m;}
/* 殿堂：台基、红柱、隔扇、斗拱带、曲面屋顶，可重檐 */
function hall(p,o){var g=grp(p,o.x||0,o.y||0,o.z||0,o.ry||0),w=o.w||8,d=o.d||5,h=o.h||3,bh=o.base==null?.9:o.base,roofC=o.roof||0x2f6f8f,wallC=o.wall||0xb2382b,colC=o.col||0xa8302a,baseC=o.baseC||0xdcd5c2;
 box(g,baseC,w+2.4,bh,d+2.4,0,bh/2,0);
 if(o.rail){var rc=o.railC||0xf1ead8;for(var ri=-1;ri<=1;ri+=2){box(g,rc,w+2.4,.35,.12,0,bh+.17,ri*(d/2+1.15));box(g,rc,.12,.35,d+2.4,ri*(w/2+1.15),bh+.17,0);}}
 var st=min(3,w*.35);for(var s=0;s<3;s++)box(g,dark(baseC,.95-s*.03),st,bh*(1-s/3),.5,0,bh*(1-s/3)/2,d/2+1.2+.25+s*.5);
 var nc=max(2,Math.round(w/2.1)),i;for(i=0;i<=nc;i++){var x=-w/2+w*i/nc;cyl(g,colC,.17,h,x,bh+h/2,d/2+.25);cyl(g,colC,.17,h,x,bh+h/2,-d/2-.25);}
 for(i=1;i<Math.round(d/2.1);i++){var z=-d/2+d*i/Math.round(d/2.1);cyl(g,colC,.17,h,w/2+.25,bh+h/2,z);cyl(g,colC,.17,h,-w/2-.25,bh+h/2,z);}
 box(g,MT(wallC,'lattice'),w,h*.92,d,0,bh+h*.46,0);
 box(g,o.band||0x2e5e5a,w+.8,.45,d+.8,0,bh+h+.2,0);box(g,o.band2||0x3f7c8a,w+1.1,.25,d+1.1,0,bh+h+.5,0);
 if(o.plaque){sign(g,o.plaque,0,bh+h*.86,d/2+.45,.42,0,{vert:false,bg:o.plaqueBg||'#1f3c5a',fg:'#f3d16a'});}
 var rh=o.rh||(d+2.4)*.36;roof(g,roofC,w+2.6,d+2.6,rh,bh+h+.6,{pearl:o.pearl,owlC:o.owlC});
 if(o.tiers===2){var w2=w*.72,d2=d*.7,h2=h*.55,y2=bh+h+.6+rh*.42;box(g,MT(wallC,'lattice'),w2,h2,d2,0,y2+h2/2,0);for(i=0;i<=3;i++){cyl(g,colC,.13,h2,-w2/2+w2*i/3,y2+h2/2,d2/2+.15);}box(g,o.band||0x2e5e5a,w2+.6,.35,d2+.6,0,y2+h2+.15,0);roof(g,roofC,w2+2.2,d2+2.2,(d2+2.2)*.42,y2+h2+.35,{pearl:o.pearl,owlC:o.owlC});}
 return g;}
/* 八角宝塔 */
function pagoda(p,x,y,z,n,r,o){o=o||{};var g=grp(p,x,y,z),hy=0,wc=o.wall||0xe8dcc0,rc=o.roof||0x3a5f6a;box(g,0xd6ccb4,r*2.6,.8,r*2.6,0,.4,0);hy=.8;
 for(var i=0;i<n;i++){var rr2=r*(1-i*.08),hh=r*(i?0.9:1.3);fru(g,wc,rr2,rr2,hh,0,hy+hh/2,0,8);fru(g,0x7a2a1a,rr2*.3,rr2*.3,hh*.5,0,hy+hh*.45,rr2*.88,8);
  var rf=fru(g,rc,rr2*.55,rr2*1.55,rr2*.45,0,hy+hh+rr2*.22,0,8);hy+=hh+rr2*.45;}
 cone(g,o.top||0xd9a93a,r*.25,r*1.4,0,hy+r*.7,0);for(var k=0;k<5;k++)tor(g,o.top||0xd9a93a,r*.22,0,hy+.3+k*.25,0).rotation.x=PI/2;return g;}
/* 城墙一圈，南面开门，门上城楼 */
function cityWall(p,cx,cz,w,d,o){o=o||{};var g=grp(p,cx,o.y||2,cz,o.ry||0),hh=o.h||3.2,th=1.8,wc=o.wall||0xbdb39c,m=MT(wc,'brick'),i;
 function seg(x0,z0,x1,z1){var L=sqrt((x1-x0)*(x1-x0)+(z1-z0)*(z1-z0)),a=atan2(z1-z0,x1-x0),s=box(g,m,L,hh,th,(x0+x1)/2,hh/2,(z0+z1)/2);s.rotation.y=-a;
  var n=Math.floor(L/1.2);for(var k=0;k<n;k++){var t=(k+.5)/n,b=box(g,wc,.6,.5,th*.25,lerp(x0,x1,t),hh+.25,lerp(z0,z1,t)+th*.38*cos(a));b.rotation.y=-a;}}
 var gw=o.gate||5;seg(-w/2,-d/2,w/2,-d/2);seg(w/2,-d/2,w/2,d/2);seg(-w/2,-d/2,-w/2,d/2);seg(-w/2,d/2,-gw/2,d/2);seg(gw/2,d/2,w/2,d/2);
 box(g,m,gw+3,hh+.6,th*1.6,0,(hh+.6)/2,d/2);box(g,0x2a1a10,gw-1.2,hh*.62,th*1.7,0,hh*.31,d/2);
 hall(g,{x:0,y:hh+.6,z:d/2,w:gw+1,d:2.6,h:2,base:.2,roof:o.roof||0x34586a,wall:o.gwall||0xa8382b,plaque:o.name});
 for(i=-1;i<=1;i+=2){hall(g,{x:i*w/2,y:hh,z:d/2,w:2,d:2,h:1.4,base:.1,roof:o.roof||0x34586a});hall(g,{x:i*w/2,y:hh,z:-d/2,w:2,d:2,h:1.4,base:.1,roof:o.roof||0x34586a});}
 return g;}
/* 牌楼 */
function paifang(p,x,y,z,ry,w,c,text,o){o=o||{};var g=grp(p,x,y,z,ry),h=o.h||5;for(var i=-1;i<=1;i+=2){cyl(g,c,.3,h,i*w/2,h/2,0);box(g,0xd8d0bc,.9,.6,.9,i*w/2,.3,0);}
 box(g,c,w+1,.5,.5,0,h-.4,0);box(g,o.band||0x2e5e5a,w+.6,1,.4,0,h-1.2,0);roof(g,o.roof||0x2f6f8f,w+2.2,1.6,.9,h-.15,{});if(text)sign(g,text,0,h-1.2,.25,.55,0,{vert:false,bg:o.bg||'#1f3c5a',fg:o.fg||'#f3d16a'});return g;}
/* 拱桥 */
function bridge(p,x,z,ry,len,w,c){var g=grp(p,x,0,z,ry),n=14,cc=c||0xd8d2c4;for(var i=0;i<n;i++){var t=(i+.5)/n,y=2+sin(t*PI)*2.4,dy=cos(t*PI)*2.4*PI/len,b=box(g,cc,len/n+.15,.5,w,-len/2+len*t,y,0);b.rotation.z=Math.atan(dy);
  if(i%2===0){cyl(g,cc,.12,.8,-len/2+len*t,y+.55,w/2-.1);cyl(g,cc,.12,.8,-len/2+len*t,y+.55,-w/2+.1);}}
 for(i=-1;i<=1;i+=2){fru(g,cc,1.2,1.4,3,i*len*.3,.5,0);}return g;}
/* 山洞：一堆山石，正面黑洞，门口一块石碑 */
function cave(p,x,z,ry,r,o){o=o||{};var g=grp(p,x,H(x,z)-.3,z,ry),rc=o.rock||0x8a8070;
 for(var i=0;i<9;i++){var a=-PI*.15+i/8*PI*1.3,rad=r*(1+rr(-.1,.2)),m=mk(GDod,rc,g,rr(.5,.8)*r,rr(.7,1.1)*r,rr(.5,.7)*r,cos(a+PI)*rad*.75,r*.55+rr(0,.3)*r,-sin(a)*rad*.4-r*.3);m.rotation.set(rnd(),rnd(),rnd());}
 mk(GDod,dark(rc,.9),g,r*1.15,r*1.2,r*.9,0,r*1.25,-r*.6).rotation.set(.3,.5,.1);
 var hole=new T.Mesh(new T.CircleGeometry(1,20,0,PI),MB(o.hole||0x141010));hole.scale.set(r*.55,r*.85,1);hole.position.set(0,0.05,r*.18);g.add(hole);
 if(o.name){box(g,0x6d665a,.7,r*.5,.3,r*.9,r*.25,r*.6);sign(g,o.name,r*.9,r*.25+r*.62,r*.78,o.ss||.4,0,{bg:'#3b3a35',fg:'#f2ead6',edge:'#8f877a'});box(g,0x5b554a,1,.3,.6,r*.9,.15,r*.6);}
 return g;}

/* ---------- 树木山石云 ---------- */
function pine(p,x,z,s,o){var y=(o&&o.y!=null)?o.y:H(x,z),g=grp(p,x,y,z,rnd()*6);s=s||1;var c=(o&&o.c)||pick([0x2f5e3c,0x356843,0x2a5636]);fru(g,0x6b4a32,.12*s,.22*s,2.2*s,0,1.1*s,0);
 for(var i=0;i<4;i++){var r=(1.5-i*.3)*s,m=mk(GK8,c,g,r,1*s,r*.85,rr(-.15,.15)*s,(1.6+i*.75)*s,rr(-.15,.15)*s);m.rotation.y=rnd()*3;}return g;}
function bush(p,x,z,s,c,y){var g=grp(p,x,y==null?H(x,z):y,z);s=s||1;c=c||pick([0x58823f,0x4f7a3a,0x6b9145]);fru(g,0x6b4a32,.1*s,.16*s,1.4*s,0,.7*s,0);
 for(var i=0;i<5;i++)mk(GSl,i?dark(c,rr(.85,1.1)):c,g,rr(.7,1)*s,rr(.55,.8)*s,rr(.7,1)*s,rr(-.6,.6)*s,(1.6+rr(0,.7))*s,rr(-.6,.6)*s);return g;}
function peachTree(p,x,z,s,y,fruit){var g=grp(p,x,y==null?H(x,z):y,z,rnd()*6);s=s||1;stick(g,0x6a4530,.13*s,[0,0,0],[.2*s,1.6*s,0]);stick(g,0x6a4530,.08*s,[.15*s,1.3*s,0],[-.7*s,2.1*s,.3*s]);stick(g,0x6a4530,.08*s,[.18*s,1.4*s,0],[.9*s,2*s,-.3*s]);
 for(var i=0;i<6;i++)mk(GSl,pick([0xf3a9b9,0xf6bfc9,0xeea0b2,0x7fa65a]),g,rr(.5,.75)*s,rr(.4,.6)*s,rr(.5,.75)*s,rr(-.9,.9)*s,(2.1+rr(0,.6))*s,rr(-.8,.8)*s);
 if(fruit)for(i=0;i<7;i++){sph(g,0xf08a5d,.16*s,.17*s,.16*s,rr(-1,1)*s,(1.8+rr(0,.8))*s,rr(-1,1)*s);}return g;}
function bamboo(p,x,z,n,y){var g=grp(p,x,y==null?H(x,z):y,z);for(var i=0;i<(n||7);i++){var bx=rr(-1.2,1.2),bz=rr(-1.2,1.2),h=rr(4,6.5),c=pick([0x5f9a4a,0x6ea653,0x4f8a40]);cyl(g,c,.07,h,bx,h/2,bz,6);for(var k=0;k<4;k++){var l=mk(GSl,0x5d9a48,g,.5,.1,.18,bx+rr(-.3,.3),h*(.55+k*.12),bz+rr(-.3,.3));l.rotation.y=rnd()*6;}}return g;}
function deadTree(p,x,z,s){var g=grp(p,x,H(x,z),z,rnd()*6);s=s||1;stick(g,0x4a3a30,.14*s,[0,0,0],[.2*s,2.4*s,0]);stick(g,0x4a3a30,.07*s,[.1*s,1.6*s,0],[-1*s,2.6*s,.2*s]);stick(g,0x4a3a30,.06*s,[.2*s,2.1*s,0],[1*s,3*s,-.3*s]);stick(g,0x4a3a30,.05*s,[-.6*s,2.3*s,.1*s],[-1.1*s,3.1*s,0]);return g;}
function willow(p,x,z,s){var g=grp(p,x,H(x,z),z,rnd()*6);s=s||1;fru(g,0x5e4434,.14*s,.24*s,2.6*s,0,1.3*s,0);sph(g,0x88ad5a,1.5*s,.9*s,1.5*s,0,2.9*s,0);for(var i=0;i<10;i++){var a=i/10*PI*2;fru(g,0x9cbc68,.18*s,.05*s,1.8*s,cos(a)*1.2*s,2*s,sin(a)*1.2*s,5);}return g;}
function rock(p,x,y,z,s,c){var m=mk(GIco,c||pick([0x8f8778,0x9a917f,0x7f7768]),p,s*rr(.8,1.2),s*rr(.6,1),s*rr(.8,1.2),x,y==null?H(x,z):y,z);m.rotation.set(rnd()*3,rnd()*3,rnd()*3);return m;}
/* 青绿山水式的石峰：一摞石块，上青下赭 */
function peak(p,x,z,h,r,o){o=o||{};var y0=H(x,z)-1.5,g=grp(p,x,y0,z,rnd()*6),cs=o.cols||[0xa98d62,0x8f9a68,0x5f9470,0x4a8a80,0x3f7f8a],n=5,y=0,ox=0,oz=0;
 for(var i=0;i<n;i++){var t=i/(n-1),hh=h/n*rr(.9,1.15),rb=r*(1-t*.62),rt=rb*rr(.68,.82),m=fru(g,cs[i],rt,rb,hh,ox,y+hh/2,oz,7);m.rotation.y=rnd()*3;y+=hh*.92;ox+=rr(-.2,.2)*r;oz+=rr(-.2,.2)*r;}
 mk(GK,cs[n-1],g,r*.32,r*.9,r*.32,ox,y+r*.4,oz);
 if(o.pine!==false&&h>7){pine(g,ox+r*.25,oz,.45,{y:y-hh*.2});pine(g,r*.5,0,.5,{y:h*.45});}return g;}
var cloudM=new T.MeshLambertMaterial({color:0xffffff,emissive:0x8a8a90});
var cloudM2=new T.MeshLambertMaterial({color:0xfff4e8,emissive:0x8c7f78});
function cloud(p,x,y,z,s,o){var g=grp(p,x,y,z);o=o||{};var n=o.n||7,m=o.m||cloudM;for(var i=0;i<n;i++){var a=i/n*PI*2,r=rr(.3,1)*s;mk(GS,m,g,rr(.6,1)*s,rr(.35,.55)*s,rr(.6,1)*s,cos(a)*r*(o.wide||1.4),rr(-.1,.2)*s,sin(a)*r*.8);}return g;}
/* 祥云卷：几个扁圆加一圈卷边 */
function ruyiCloud(p,x,y,z,s){var g=grp(p,x,y,z);for(var i=0;i<3;i++){var t=tor(g,cloudM2,s*(.5-i*.12),i*s*.35-s*.3,0,0);t.rotation.x=PI/2;t.scale.set(s*(.5-i*.12),s*(.5-i*.12),s*1.6);}sph(g,cloudM2,s*.9,s*.3,s*.6,0,0,0);return g;}
var flames=[];
function flame(p,x,y,z,s,o){var sp=new T.Sprite(new T.SpriteMaterial({map:TX.flame,color:o&&o.c||0xffffff,transparent:true,depthWrite:false,blending:T.AdditiveBlending,fog:true}));sp.position.set(x,y+s*.45,z);sp.scale.set(s*.7,s,1);sp.userData.keep=true;p.add(sp);flames.push({s:sp,b:s,y:y+s*.45,ph:rnd()*9,k:o&&o.k||1});return sp;}
function glow(p,x,y,z,s,c){var sp=new T.Sprite(new T.SpriteMaterial({map:TX.halo,color:c||0xffffff,transparent:true,depthWrite:false,fog:false}));sp.position.set(x,y,z);sp.scale.set(s,s,1);sp.userData.keep=true;p.add(sp);return sp;}
