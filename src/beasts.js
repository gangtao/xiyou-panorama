/* ================= 妖怪原形：熊、狮、象、牛、虎、鹿、鼠、貂、大鹏、蜘蛛、金鱼 ================= */
var BK={
 bear:{c:0x1c1818,c2:0x3a302a,len:2.2,bw:.95,bh:.85,hh:1.1,hs:.62,leg:.32,claw:1,ear:'round',tail:'stub',shag:1,muz:0x5a4a3a},
 lion:{c:0x3a8a8a,c2:0x9ac8b8,len:2.3,bw:.72,bh:.66,hh:1.25,hs:.55,leg:.22,claw:1,ear:'round',tail:'tuft',mane:0x1e4e56,muz:0x7ab0a8},
 tiger:{c:0xe08a2a,c2:0xf6efe0,len:2.4,bw:.66,bh:.6,hh:1.1,hs:.5,leg:.2,claw:1,ear:'round',tail:'long',stripe:1,muz:0xf6efe0},
 elephant:{c:0xe8e2d6,c2:0xd8d0c2,len:2.8,bw:1.15,bh:1.05,hh:1.9,hs:.8,leg:.38,ear:'fan',tail:'thin',trunk:1,tusk:6,foot:1,muz:0xe0d8ca},
 ox:{c:0x3e4c5a,c2:0x56626e,len:2.6,bw:.9,bh:.85,hh:1.45,hs:.58,leg:.24,ear:'side',tail:'tuft',horn:1,hoof:1,muz:0x6a7480},
 deer:{c:0xf4f0e6,c2:0xffffff,len:1.9,bw:.5,bh:.5,hh:1.35,hs:.36,leg:.11,ear:'side',tail:'stub',antler:1,hoof:1,muz:0xe8e0d0,spots:1},
 mouse:{c:0xf4f2ee,c2:0xffffff,len:1.8,bw:.62,bh:.55,hh:.62,hs:.48,leg:.12,claw:1,ear:'big',tail:'rat',snout:1,muz:0xf0b0b8,nose:0xe8b430},
 marten:{c:0xc9962e,c2:0xf3e0b0,len:2.4,bw:.5,bh:.45,hh:.8,hs:.4,leg:.13,claw:1,ear:'round',tail:'bush',snout:1,shag:1,muz:0xf3e6c0}
};
var _bglow=function(p,x,y,z,s){var g=glow(p,x,y,z,s,0xff3a18);g.material.blending=T.AdditiveBlending;return g;};
function beast(p,o){var K=BK[o.kind],s=o.s||1,y0=o.y==null?H(o.x,o.z):o.y,root=grp(p,o.x,y0,o.z,o.ry||0);root.scale.setScalar(s);
 var c=o.c||K.c,c2=o.c2||K.c2,L=K.len,bw=K.bw,bh=K.bh,hh=K.hh,hs=K.hs,mt=K.stripe?MT(c,'tiger'):c;
 var body=dyn(grp(root,0,hh,0));
 mk(GS,mt,body,bw,bh,L*.36,0,.05,L*.2);mk(GS,mt,body,bw*.9,bh*.88,L*.34,0,0,-L*.22);sph(body,c2,bw*.75,bh*.5,L*.42,0,-bh*.42,0);
 if(K.shag){for(var i=0;i<14;i++){var a=rr(-.9,.9),zz=rr(-L*.4,L*.45);mk(GK,dark(c,.8),body,.12*bw,.35*bh,.12*bw,sin(a)*bw*.9,cos(a)*bh*.92,zz).rotation.set(0,0,-a);}}
 if(K.spots)for(i=0;i<8;i++)sph(body,0xffffff,.08,.06,.08,(i%2?1:-1)*bw*.9,rr(-.1,.3),rr(-L*.3,L*.3));
 if(o.saddle){box(body,0xc42a1a,bw*1.6,.1,L*.5,0,bh*.95,0);}
 /* 腿：大腿、小腿、爪或蹄 */
 var legs=[];[[-1,1],[1,1],[-1,-1],[1,-1]].forEach(function(q){var g=dyn(grp(body,q[0]*bw*.62,-bh*.25,q[1]*L*.3));var lr=K.leg,ll=hh-bh*.1;
  fru(g,mt,lr*1.25,lr*.85,ll*.55,0,-ll*.25,0);fru(g,mt,lr*.8,lr*.7,ll*.5,0,-ll*.72,q[1]>0?.04:-.04);
  if(K.hoof){box(g,0x2a2420,lr*1.6,.14,lr*2,0,-ll+.07,.02);}
  else if(K.foot){cyl(g,dark(c,.92),lr*.9,.16,0,-ll+.08,0);}
  else{sph(g,dark(c,.9),lr*1.1,.1,lr*1.4,0,-ll+.08,.08);if(K.claw)for(var k=-1;k<=1;k++){var cl=mk(GK,0xf4eedc,g,.035*lr*4,.18*lr*4,.035*lr*4,k*lr*.55,-ll+.06,lr*1.3+.05);cl.rotation.x=PI/2+.4;}}
  legs.push(g);});
 /* 脖子和头 */
 var nk=fru(body,mt,hs*.55,bw*.6,L*.3,0,bh*.35,L*.48);nk.rotation.x=1.1;
 var head=dyn(grp(body,0,bh*.55,L*.6));
 mk(GS,K.stripe?MT(c,'tiger'):c,head,hs,hs*.88,hs*.92,0,0,0);
 var mz=sph(head,K.muz,hs*.55,hs*.45,hs*(K.snout?.9:.6),0,-hs*.18,hs*(K.snout?.85:.7));
 sph(head,K.nose||0x1a1212,hs*.16,hs*.12,hs*.1,0,-hs*.05,hs*(K.snout?1.65:1.25));
 /* 眼：凶光 */
 for(var e=-1;e<=1;e+=2){sph(head,dark(c,.4),hs*.2,hs*.13,hs*.1,e*hs*.38,hs*.2,hs*.75);sph(head,0xffd23a,hs*.14,hs*.1,hs*.08,e*hs*.38,hs*.18,hs*.82);sph(head,0xc01808,hs*.06,hs*.09,hs*.06,e*hs*.38,hs*.18,hs*.88);
  var br=box(head,dark(c,.5),hs*.42,hs*.08,hs*.12,e*hs*.36,hs*.36,hs*.78);br.rotation.z=e*.45;}
 var gl1=_bglow(head,-hs*.38,hs*.18,hs*.95,hs*.7),gl2=_bglow(head,hs*.38,hs*.18,hs*.95,hs*.7);
 /* 上牙、下巴 */
 for(e=-1;e<=1;e+=2)mk(GK,0xfffbea,head,hs*.07,hs*.32,hs*.07,e*hs*.22,-hs*.42,hs*(K.snout?1.25:.98)).rotation.x=PI;
 var jaw=dyn(grp(head,0,-hs*.35,hs*.3));box(jaw,0x6a1010,hs*.7,hs*.06,hs*(K.snout?1.4:1),0,.02,hs*.45);sph(jaw,K.muz,hs*.45,hs*.18,hs*(K.snout?.75:.55),0,-hs*.08,hs*.45);
 for(e=-1;e<=1;e+=2){mk(GK,0xfffbea,jaw,hs*.06,hs*.26,hs*.06,e*hs*.2,hs*.12,hs*(K.snout?.95:.75));}
 /* 耳、角、鬃 */
 for(e=-1;e<=1;e+=2){if(K.ear==='round'){sph(head,c,hs*.24,hs*.24,hs*.1,e*hs*.62,hs*.7,-hs*.1);sph(head,0x6a3a3a,hs*.14,hs*.14,hs*.06,e*hs*.62,hs*.7,-hs*.04);}
  else if(K.ear==='side'){var ea=sph(head,c,hs*.32,hs*.12,hs*.08,e*hs*.95,hs*.35,-hs*.1);ea.rotation.z=e*.4;}
  else if(K.ear==='big'){sph(head,c,hs*.5,hs*.5,hs*.07,e*hs*.75,hs*.75,-hs*.15);sph(head,0xf0a8b0,hs*.36,hs*.36,hs*.05,e*hs*.75,hs*.75,-hs*.1);}
  else if(K.ear==='fan'){var fe=sph(head,dark(c,.96),hs*.95,hs*1.05,hs*.12,e*hs*1.05,hs*.05,-hs*.25);fe.rotation.y=e*.5;}
  if(K.horn){var p0=[e*hs*.6,hs*.55,0],p1=[e*hs*1.5,hs*.85,-hs*.05],p2=[e*hs*1.9,hs*1.6,hs*.1],p3=[e*hs*1.7,hs*2.2,hs*.35];stick(head,0xe9dcc0,hs*.16,p0,p1);stick(head,0xe0d2b0,hs*.12,p1,p2);stick(head,0xd8c8a0,hs*.07,p2,p3);}
  if(K.antler){var a0=[e*hs*.3,hs*.75,0],a1=[e*hs*.8,hs*1.8,-hs*.2],a2=[e*hs*1.4,hs*2.6,-hs*.1];stick(head,0xd9c08a,.05,a0,a1);stick(head,0xd9c08a,.04,a1,a2);stick(head,0xd9c08a,.035,a1,[e*hs*.4,hs*2.4,hs*.2]);stick(head,0xd9c08a,.03,[e*hs*1.1,hs*2.2,-hs*.15],[e*hs*1.9,hs*2.3,hs*.1]);}
  if(K.tusk){for(var t=0;t<K.tusk/2;t++){var tp=[e*(hs*.3+t*hs*.12),-hs*.4-t*hs*.05,hs*.8],tq=[e*(hs*.5+t*hs*.22),-hs*.2+t*hs*.15,hs*(1.9-t*.25)];stick(head,0xfffbea,hs*(.08-t*.02),tp,tq);}}}
 if(K.mane){for(i=0;i<22;i++){var ma=i/22*PI*2;mk(GK,K.mane,head,hs*.28,hs*.75,hs*.28,cos(ma)*hs*.95,sin(ma)*hs*.95,-hs*.3).rotation.set(-.5,0,ma-PI/2);}for(i=0;i<10;i++)mk(GK,K.mane,body,bw*.25,bh*.6,bw*.25,rr(-bw*.5,bw*.5),bh*.7,L*(.25+i*.025)).rotation.x=-.6;}
 if(K.trunk){var tr=dyn(grp(head,0,-hs*.15,hs*.9)),ty=0,tz=0,ta=.2;for(i=0;i<8;i++){var r1=hs*(.3-i*.025);cyl(tr,dark(c,.97),r1,hs*.32,0,ty,tz).rotation.x=ta;ty-=hs*.3*cos(ta);tz+=hs*.3*sin(ta);ta-=.05;}head.userData.trunk=tr;}
 /* 尾巴 */
 var tl=dyn(grp(body,0,bh*.3,-L*.55)),tp_=[0,0,0];
 if(K.tail==='long'||K.tail==='tuft'||K.tail==='rat'||K.tail==='thin'){var n=K.tail==='rat'?7:5;for(i=0;i<n;i++){var np=[0,tp_[1]-.18-i*.02,tp_[2]-.28];stick(tl,K.tail==='rat'?0xf0b0b8:mt,K.tail==='rat'?.04:.07*(1-i/n)+.02,tp_,np);tp_=np;}if(K.tail==='tuft')sph(tl,dark(c,.6),.14,.2,.14,tp_[0],tp_[1]-.05,tp_[2]);}
 else if(K.tail==='bush'){for(i=0;i<6;i++)sph(tl,i%2?c:dark(c,.85),.22-i*.015,.22-i*.015,.3,0,-i*.08,-i*.3);}
 else sph(tl,c,.15,.15,.15,0,0,0);
 legs.push(tl);
 bakeC(body);legs.forEach(bakeC);bakeC(head);bakeC(jaw);if(head.userData.trunk)bakeC(head.userData.trunk);
 var A={g:root,body:body,head:head,jaw:jaw,legs:legs,quad:true,beast:true,kind:o.kind,act:o.act||'idle',ph:rnd()*10,x:o.x,z:o.z,y0:y0,s:s,name:o.name,desc:o.desc,ht:(hh+bh+hs)*s,place:o.place,hh:hh,sp:o.sp||1,extra:[],L:L};
 actors.push(A);return A;}
function poseB(a,t){var f=t*a.sp+a.ph,L=a.legs,b=a.body,hd=a.head,jw=a.jaw,act=a.act,jy=0,i;b.rotation.set(0,0,0);hd.rotation.set(0,0,0);jw.rotation.set(0,0,0);b.position.y=a.hh;for(i=0;i<4;i++)L[i].rotation.set(0,0,0);
 if(act==='walk'||act==='run'||act==='prowl'){var w=f*(act==='run'?9:act==='prowl'?3.5:5),A=act==='run'?.8:.45;L[0].rotation.x=sin(w)*A;L[3].rotation.x=sin(w)*A;L[1].rotation.x=-sin(w)*A;L[2].rotation.x=-sin(w)*A;b.position.y=a.hh+abs(sin(w))*.06*(act==='run'?3:1);hd.rotation.y=sin(w*.5)*.15;if(act==='prowl'){b.position.y-=.15;hd.rotation.x=.2;jw.rotation.x=.15+.1*sin(f*2);}if(act==='run')jy=abs(sin(w))*.2;}
 else if(act==='roar'){var r=.5+.5*sin(f*1.6);b.rotation.x=-.32*r;L[0].rotation.x=L[1].rotation.x=-1.1*r;L[2].rotation.x=L[3].rotation.x=.3*r;hd.rotation.x=-.45*r;jw.rotation.x=.25+.5*r;b.position.y=a.hh+.25*r;hd.rotation.z=sin(f*7)*.06*r;}
 else if(act==='kneel'){b.position.y=a.hh*.55;b.rotation.x=.25;L[0].rotation.x=L[1].rotation.x=-1.4;L[2].rotation.x=L[3].rotation.x=1.2;hd.rotation.x=.4;}
 else if(act==='fight'){var c=f*4;b.rotation.x=-.15+sin(c)*.15;L[0].rotation.x=-.8+sin(c)*.6;L[1].rotation.x=-.8-sin(c)*.6;hd.rotation.x=-.2+sin(c)*.2;jw.rotation.x=.3+.3*abs(sin(c));jy=abs(sin(c*.5))*.3;}
 else{hd.rotation.y=sin(f*.4)*.45;hd.rotation.x=sin(f*.9)*.08;b.position.y=a.hh+sin(f*1.5)*.015;jw.rotation.x=max(0,sin(f*.7))*.2;}
 if(L[4]){L[4].rotation.x=-.2+sin(f*2)*.1;L[4].rotation.y=sin(f*2.6)*.5;}
 if(hd.userData.trunk)hd.userData.trunk.rotation.x=sin(f*1.3)*.25+(act==='roar'?-.9:0);
 a.jy=jy;}

/* ---- 大鹏金翅雕的原形：遮天的大鸟 ---- */
function roc(p,o){var s=o.s||1,root=grp(p,o.x,o.y,o.z,o.ry||0);root.scale.setScalar(s);var body=dyn(grp(root,0,0,0)),c=0xd9a53a,c2=0xb8401e;
 sph(body,c,.8,.75,1.6,0,0,0);sph(body,0xf0d070,.6,.55,1.1,0,-.25,.3);
 var nk=fru(body,c,.35,.6,1,0,.4,1.3);nk.rotation.x=1;var head=dyn(grp(body,0,.85,1.9));sph(head,c,.42,.4,.5,0,0,0);
 var bk=mk(GK,0xe8c440,head,.18,.7,.18,0,-.08,.62);bk.rotation.x=PI/2+.5;mk(GK,0xc89a20,head,.12,.3,.12,0,-.3,.75).rotation.x=PI-.3;
 for(var e=-1;e<=1;e+=2){sph(head,0xffd23a,.1,.08,.06,e*.22,.1,.36);sph(head,0xc01808,.05,.06,.04,e*.22,.1,.4);_bglow(head,e*.22,.1,.45,.5);var br=box(head,0x3a1a0a,.22,.05,.08,e*.2,.2,.36);br.rotation.z=e*.5;}
 for(var i=0;i<7;i++){var f=mk(GK,i%2?c2:0xe8c040,head,.06,.6,.06,0,.35,-.1-i*.1);f.rotation.x=-.4-i*.17;}
 var wings=[];for(e=-1;e<=1;e+=2){var w=dyn(grp(body,e*.6,.3,.2));for(i=0;i<7;i++){var fb=box(w,i%2?c:dark(c,.85),.9,.08,1.6-i*.12,e*(.5+i*.75),0,-i*.12);fb.rotation.y=e*-.08*i;}for(i=0;i<6;i++){var pf=box(w,c2,.35,.05,1.3,e*(4.6+i*.05),-.02,-.5-i*.25);pf.rotation.y=e*(-.3-i*.12);}wings.push(w);}
 var tl=dyn(grp(body,0,0,-1.5));for(i=0;i<7;i++){var tf=box(tl,i%2?c2:c,.3,.05,1.6,(i-3)*.22,0,-.7);tf.rotation.y=(i-3)*.12;}
 for(e=-1;e<=1;e+=2){var lg=grp(body,e*.35,-.6,.2);cyl(lg,0xe8c440,.1,.7,0,-.3,0);for(var k=-1;k<=1;k++){var cl=mk(GK,0x2a2020,lg,.05,.35,.05,k*.1,-.7,.15);cl.rotation.x=PI/2+.6;}}
 bakeC(body);bakeC(head);wings.forEach(bakeC);bakeC(tl);
 var A={g:root,body:body,head:head,wings:wings,quad:true,roc:true,act:'fly',ph:rnd()*10,x:o.x,z:o.z,y0:o.y,s:s,name:o.name,desc:o.desc,ht:3*s,place:o.place,sp:1,extra:[],legs:[]};actors.push(A);return A;}
function poseR(a,t){var f=t+a.ph,fl=sin(f*(a.act==='swoop'?7:3.2));a.wings[0].rotation.z=fl*.55;a.wings[1].rotation.z=-fl*.55;a.body.position.y=-fl*.2;a.body.rotation.x=a.act==='swoop'?.35:sin(f*.7)*.05;a.head.rotation.y=sin(f*.5)*.3;a.jy=0;}

/* ---- 蜘蛛精原形：斗大的花蜘蛛，八条腿会爬 ---- */
function bigSpider(p,o){var s=o.s||1,y0=o.y==null?H(o.x,o.z):o.y,root=grp(p,o.x,y0,o.z,o.ry||0);root.scale.setScalar(s);var body=dyn(grp(root,0,.6,0)),c=o.c||0x2a2228;
 sph(body,c,.42,.32,.45,0,0,.25);sph(body,c,.7,.6,.8,0,.2,-.7);sph(body,0xc8201a,.3,.05,.4,0,.78,-.7);sph(body,0xe8c040,.12,.04,.15,0,.8,-.4);for(var i=0;i<6;i++)sph(body,0x8a2a1a,.08,.04,.08,(i%2?.25:-.25),.6,-.4-i*.15);
 for(i=0;i<4;i++)sph(body,0xff2a10,.06,.06,.04,(i%2?.1:-.1),.12+(i>1?.08:0),.66);_bglow(body,0,.15,.7,.5);
 for(var e=-1;e<=1;e+=2)mk(GK,0x1a1010,body,.05,.25,.05,e*.1,-.15,.65).rotation.x=PI-.4;
 var legs=[];for(i=0;i<4;i++)for(e=-1;e<=1;e+=2){var g=dyn(grp(body,e*.3,.05,.45-i*.22));var a=(i-1.5)*.45,kx=e*1.1,kz=sin(a)*.8;stick(g,c,.05,[0,0,0],[kx,.6,kz]);stick(g,c,.045,[kx,.6,kz],[e*1.7,-.6,kz*1.5]);sph(g,0xc8201a,.06,.06,.06,kx,.6,kz);legs.push(g);}
 bakeC(body);legs.forEach(bakeC);
 var A={g:root,body:body,legs:legs,quad:true,spider:true,act:'walk',ph:rnd()*10,x:o.x,z:o.z,y0:y0,s:s,name:o.name,desc:o.desc,ht:1.4*s,place:o.place,sp:1,extra:[]};actors.push(A);return A;}
function poseS(a,t){var f=t*3+a.ph;for(var i=0;i<a.legs.length;i++){var l=a.legs[i];l.rotation.x=sin(f+i*1.3)*(a.act==='walk'?.35:.08);l.rotation.y=sin(f+i)*.15;}a.body.position.y=.6+abs(sin(f*2))*.05;a.jy=0;}

/* ---- 灵感大王原形：大金鱼 ---- */
function bigFish(p,o){var s=o.s||1,root=grp(p,o.x,o.y,o.z,o.ry||0);root.scale.setScalar(s);var body=dyn(grp(root,0,0,0)),c=0xf08a20;
 sph(body,c,.7,.8,1.2,0,0,0);sph(body,0xf4c040,.5,.55,.9,0,-.15,.2);for(var i=0;i<12;i++)sph(body,0xe86a10,.18,.18,.06,(i%2?1:-1)*.62,rr(-.4,.4),rr(-.7,.6));
 for(var e=-1;e<=1;e+=2){sph(body,0xffffff,.2,.2,.12,e*.45,.25,.8);sph(body,0x111111,.1,.12,.08,e*.5,.25,.88);var fn=sph(body,0xf0b040,.5,.06,.3,e*.75,-.2,.2);fn.rotation.z=e*.5;}
 box(body,0x8a2a10,.4,.06,.06,0,-.15,1.15);sph(body,0xe86a10,.06,.5,.6,0,.85,0);
 var tl=dyn(grp(body,0,0,-1.1));for(i=0;i<5;i++){var t=sph(tl,i%2?0xf0a030:0xe86a10,.05,.6,.8,(i-2)*.15,(i-2)*.2,-.6);t.rotation.x=(i-2)*.3;}
 bakeC(body);bakeC(tl);var A={g:root,body:body,tail:tl,quad:true,fish:true,act:'swim',ph:rnd()*10,x:o.x,z:o.z,y0:o.y,s:s,name:o.name,desc:o.desc,ht:2*s,place:o.place,sp:1,extra:[],legs:[]};actors.push(A);return A;}
function poseF(a,t){var f=t*4+a.ph;a.tail.rotation.y=sin(f)*.5;a.body.rotation.y=-sin(f)*.08;a.jy=0;}
