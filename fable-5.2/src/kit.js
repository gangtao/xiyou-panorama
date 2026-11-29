/* ---------- scenery kit ---------- */
function hall(p,x,z,w,d,h,o){o=o||{};const g=grp(p,x,o.y||0,z);g.rotation.y=o.ry||0;const wall=o.wall||0xb03a2a,roof=o.roof||0x3a4a52,col=o.col||0x9a1e16,b=o.base===undefined?.8:o.base;
 if(b){box(g,o.basec||0xd4cec0,w+2.4,b,d+2.4,0,b/2,0);box(g,0xc4beb0,w*.3,b*.5,1.4,0,b*.25,d/2+1.7);}
 box(g,wall,w,h,d,0,b+h/2,0);box(g,o.door||0x4a1810,w*.2,h*.72,.12,0,b+h*.36,d/2+.02);
 for(const s of[-1,1]){box(g,o.win||0xe8d8a8,w*.14,h*.3,.1,s*w*.3,b+h*.55,d/2+.02);}
 const n=Math.max(2,Math.round(w/3));for(let i=0;i<=n;i++)cyl(g,col,.2,.2,h,-w/2+i*w/n,b+h/2,d/2+.7);
 box(g,o.beam||0x2a5a8a,w+.6,.3,.3,0,b+h-.1,d/2+.7);
 const rw=(w+3.6)*.71,rd=(d+3.6)*.71,rh=h*.5+.6;M(g,GEO.fru,roof,rw,rh,rd,0,b+h+rh/2,0);box(g,o.ridge||roof,w*.46,.3,.3,0,b+h+rh+.1,0);
 for(const s of[-1,1]){sph(g,o.orn||GOLD,.25,s*w*.23,b+h+rh+.3,0,1.4);for(const t of[-1,1])cone(g,roof,.25,1.3,s*(w/2+1.6),b+h+.35,t*(d/2+1.6),t*-.9,0,s*.9);}
 if(o.tier){const w2=w*.62,d2=d*.62,h2=h*.55,y=b+h+rh*.75;box(g,wall,w2,h2,d2,0,y+h2/2,0);M(g,GEO.fru,roof,(w2+3)*.71,rh*.9,(d2+3)*.71,0,y+h2+rh*.45,0);box(g,roof,w2*.5,.3,.3,0,y+h2+rh*.9+.1,0);sph(g,o.orn||GOLD,.3,0,y+h2+rh*.9+.5,0,1.5);}
 return g;}
function pagoda(p,x,z,n,r,o){o=o||{};const g=grp(p,x,o.y||0,z);let y=0;for(let i=0;i<n;i++){const q=r*(1-i*.09),h=r*.9;M(g,GEO.oct,o.wall||0xd8c8a0,q,h,q,0,y+h/2,0);M(g,GEO.cone,o.roof||0x4a4a52,q*1.6,h*.4,q*1.6,0,y+h+h*.15,0);y+=h*1.25;}cone(g,GOLD,r*.15,r*1.2,0,y+r*.5,0);return g;}
function tree(p,x,z,s,k,y){const g=grp(p,x,y||0,z);s=s||1;g.scale.setScalar(s);g.rotation.y=R(6);
 if(k=='pine'){cyl(g,0x5a3a22,.18,.26,2.4,0,1.2,0);for(let i=0;i<3;i++)cone(g,i%2?0x2f6a3a:0x285a32,1.5-i*.35,1.8,0,2.2+i*1.1,0);}
 else if(k=='peach'){cyl(g,0x5a3a22,.2,.28,1.8,0,.9,0);for(let i=0;i<5;i++)sph(g,i%2?0xf5a8c0:0x6ab050,R(.9,1.3),R(-1,1),2.4+R(-.4,.7),R(-1,1));for(let i=0;i<6;i++)sph(g,0xf06a7a,.22,R(-1.4,1.4),R(1.6,2.6),R(-1.4,1.4));}
 else if(k=='willow'){cyl(g,0x5a4a2a,.2,.3,2.6,0,1.3,0);sph(g,0x8ac060,1.5,0,3.2,0,.7);for(let i=0;i<10;i++){const a=i/10*PI*2;cyl(g,0x9ad070,.08,.03,2.2,cos(a)*1.3,2.2,sin(a)*1.3);}}
 else if(k=='bamboo'){for(let i=0;i<4;i++){const bx=R(-.5,.5),bz=R(-.5,.5);cyl(g,0x5aa04a,.06,.07,4.5,bx,2.25,bz,R(-.08,.08),0,R(-.08,.08));for(let j=0;j<3;j++)sph(g,0x6ab85a,.5,bx+R(-.4,.4),3+j*.6,bz+R(-.4,.4),.3,1);}}
 else if(k=='dead'){cyl(g,0x4a3a30,.15,.26,2.6,0,1.3,0);for(let i=0;i<4;i++)cyl(g,0x4a3a30,.04,.09,1.4,R(-.5,.5),2.6+R(-.6,.4),R(-.5,.5),R(-1,1),0,R(-1,1));}
 else if(k=='red'){cyl(g,0x5a3a22,.2,.28,2,0,1,0);for(let i=0;i<4;i++)sph(g,i%2?0xd85a2a:0xe8902a,R(.9,1.3),R(-.8,.8),2.5+R(-.3,.7),R(-.8,.8));}
 else if(k=='gui'){cyl(g,0x6a5a3a,.3,.42,3,0,1.5,0);for(let i=0;i<6;i++)sph(g,i%2?0x5a9a4a:0x7ab85a,R(1.2,1.7),R(-1.4,1.4),3.5+R(-.4,1),R(-1.4,1.4));for(let i=0;i<14;i++)sph(g,0xf5d040,.12,R(-2,2),R(2.6,4.4),R(-2,2));}
 else{cyl(g,0x5a3a22,.2,.28,1.8,0,.9,0);for(let i=0;i<4;i++)sph(g,i%2?0x4a8a3a:0x5a9a44,R(.9,1.4),R(-.8,.8),2.4+R(-.3,.8),R(-.8,.8));}
 return g;}
function trees(p,n,r0,r1,k,s,a0,a1){for(let i=0;i<n;i++){const a=R(a0||0,a1||PI*2),q=R(r0,r1);let tz=sin(a)*q;if(tz>8)tz=-tz;tree(p,cos(a)*q,tz,(s||1)*R(.8,1.3),Array.isArray(k)?k[i%k.length]:k);}}
function rock(p,x,y,z,sx,sy,sz,c){const m=M(p,GEO.ico,c||0x7a7a74,sx,sy,sz,x,y,z,R(3),R(3),R(3));return m;}
function mount(p,x,z,r,h,c,snow,y){const g=grp(p,x,y||0,z);c=c||0x6a7a5a;M(g,GEO.cone,c,r,h,r,0,h/2,0);for(let i=0;i<5;i++){const a=R(6.28);rock(g,cos(a)*r*.5,h*R(.1,.35),sin(a)*r*.5,r*R(.3,.5),h*R(.25,.45),r*R(.3,.5),c);}if(snow)cone(g,snow,r*.32,h*.3,0,h*.86,0);return g;}
function gate(p,x,z,w,h,o){o=o||{};const g=grp(p,x,o.y||0,z);g.rotation.y=o.ry||0;const c=o.c||0x9a1e16;for(const s of[-1,1]){cyl(g,c,.3,.34,h,s*w/2,h/2,0);box(g,0xc4beb0,.9,.5,.9,s*w/2,.25,0);}box(g,o.beam||0x2a5a8a,w+1.6,.5,.5,0,h-.6,0);box(g,c,w+.8,.35,.4,0,h-1.5,0);M(g,GEO.fru,o.roof||0x3a4a52,(w+3)*.71,1,1.6,0,h+.3,0);if(o.t)sign(g,o.t,o.t.length*1.0,1.0,0,h-1.05,.3,0,o.fg,o.bg).userData.nb=1;return g;}
function wallc(p,x1,z1,x2,z2,h,c,t){const dx=x2-x1,dz=z2-z1,L=Math.hypot(dx,dz);const m=box(p,c||0x8a8478,L,h,t||1,(x1+x2)/2,h/2,(z1+z2)/2,0,-Math.atan2(dz,dx),0);const n=Math.floor(L/1.6);for(let i=0;i<n;i+=2){const u=(i+.5)/n;box(p,c||0x8a8478,L/n,.4,t||1,x1+dx*u,h+.2,z1+dz*u,0,-Math.atan2(dz,dx),0);}return m;}
function hut(p,x,z,s,ry,c){const g=grp(p,x,0,z);g.rotation.y=ry||0;g.scale.setScalar(s||1);box(g,c||0xd8c8a0,3,1.8,2.4,0,.9,0);M(g,GEO.pyr,0xb89a50,2.6,1.4,2.2,0,2.5,0);box(g,0x5a3a1a,.7,1.2,.1,0,.6,1.2);return g;}
function cave(p,x,z,r,c,ry,t){const g=grp(p,x,0,z);g.rotation.y=ry||0;c=c||0x6a6a62;M(g,GEO.hemi,c,r,r*.9,r*.8,0,0,0);for(let i=0;i<7;i++)rock(g,R(-r,r)*.8,R(0,r*.6),R(-r,0)*.6,r*R(.3,.5),r*R(.3,.6),r*R(.3,.5),c);
 M(g,GEO.hemi,0x0a0a0c,r*.42,r*.55,r*.3,0,0,r*.62);M(g,GEO.arc,0x4a4a44,r*.44,r*.56,r*.5,0,0,r*.74);if(t)sign(g,t,t.length*r*.14,r*.14,0,r*.72,r*.86,0).userData.nb=1;return g;}
function table(p,x,z,w,d,c,y){const g=grp(p,x,y||0,z);box(g,c||0x6a2a1a,w,.12,d,0,.8,0);for(const s of[-1,1])for(const t of[-1,1])box(g,c||0x6a2a1a,.1,.8,.1,s*(w/2-.1),.4,t*(d/2-.1));return g;}
function lotus(p,x,y,z,r,c){const g=grp(p,x,y,z);cyl(g,0xe8b923,r*.6,r*.6,r*.3,0,r*.25,0);for(let k=0;k<2;k++)for(let i=0;i<10;i++){const a=i/10*PI*2+k*.3;sph(g,c||(k?0xf8b0c8:0xf590b0),r*.34,cos(a)*r*(.85-k*.2),r*(.12+k*.2),sin(a)*r*(.85-k*.2),.7,1).rotation.y=-a;}return g;}
function banner(p,x,z,h,c,t){const g=grp(p,x,0,z);cyl(g,0x5a3a1a,.07,.07,h,0,h/2,0);box(g,c||REDC,1.2,h*.45,.05,.65,h*.72,0);if(t)sign(g,t,1,h*.42,.65,h*.72,.04,0,'#fff2c0','#a01a12',1).userData.nb=1;return g;}
function lantern(p,x,y,z){cyl(p,0x5a3a1a,.05,.05,y,x,y/2,z);sph(p,GL(0xff5a30),.3,x,y,z,1.2);}
function stele(p,x,z,t,h,ry){const g=grp(p,x,0,z);g.rotation.y=ry||0;h=h||t.length*.9+.6;box(g,0x7a7a78,1.3,h,.4,0,h/2,0);box(g,0x5a5a58,1.7,.3,.7,0,.15,0);sign(g,t,.9,t.length*.85,0,h/2+.1,.21,0,'#e8e0c8','#55554f',1).userData.nb=1;return g;}
function waterPlane(P,w,d,x,z,c,y,op){const m=new T3.Mesh(new T3.PlaneGeometry(w,d).rotateX(-PI/2),new T3.MeshPhongMaterial({color:c||0x3a90c8,transparent:true,opacity:op||.82,shininess:80}));m.position.set(x,y||.12,z);P.dyn.add(m);return m;}
function fence(p,x1,z1,x2,z2,c){const n=Math.ceil(Math.hypot(x2-x1,z2-z1)/1.2);for(let i=0;i<=n;i++)cyl(p,c||0x8a6a3a,.06,.06,1,lerp(x1,x2,i/n),.5,lerp(z1,z2,i/n));box(p,c||0x8a6a3a,Math.hypot(x2-x1,z2-z1),.08,.08,(x1+x2)/2,.75,(z1+z2)/2,0,-Math.atan2(z2-z1,x2-x1),0);}
function throne(p,x,z,c,y){const g=grp(p,x,y||0,z);box(g,c||GOLD,1.6,.6,1.2,0,.3,0);box(g,c||GOLD,1.8,1.9,.2,0,1.2,-.6);for(const s of[-1,1])box(g,c||GOLD,.2,.6,1.2,s*.8,.8,0);return g;}
function bridge(p,x,z,len,w,ry,c){const g=grp(p,x,0,z);g.rotation.y=ry||0;for(let i=0;i<9;i++){const u=(i-4)/4,a=u*.5;box(g,c||0xc8c2b4,len/8,.3,w,u*len/2,.3+cos(u*PI/2)*len*.12,0,0,0,-a*.6);for(const s of[-1,1])box(g,c||0xc8c2b4,.15,.7,.15,u*len/2,.75+cos(u*PI/2)*len*.12,s*w/2);}return g;}
function house(p,x,z,w,d,h,ry,c,rc){return hall(p,x,z,w,d,h,{ry,wall:c||0xd8ccb0,roof:rc||0x55555c,base:.2,col:0x6a3a1a,beam:0x6a3a1a,orn:0x55555c});}
