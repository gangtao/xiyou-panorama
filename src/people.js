/* ---------- 人物：一个能动的人形，换头、换帽、换衣、换兵器，就成了不同的角色 ---------- */
var actors=[];
var SKIN=0xf0c9a0;
/* ---- 头 ---- */
/* 妖怪名单：1 凶相，2 大魔头（更大、长角、獠牙更长） */
var FIERCE={'黑熊精':2,'凌虚子':1,'白衣秀士':1,'黄风怪':2,'虎先锋':2,'小妖':1,'白骨夫人':2,'金角大王':2,'银角大王':2,'精细鬼':1,'伶俐虫':1,'红孩儿':1,'虎力大仙':1,'鹿力大仙':1,'羊力大仙':1,'灵感大王':2,'独角兕大王':2,'牛魔王':2,'多目怪':2,'青狮精':2,'白象精':2,'大鹏金翅雕':2,'国丈':1,'黄眉大王':2,'牛头':1,'马面':1,'小鬼':1,'六耳猕猴':1,'沙悟净':1,'猪刚鬣':1};
var FZ_ON=0;
function fangs(h,y,z,sep,L){for(var s=-1;s<=1;s+=2){mk(GK,0xfffbea,h,.022,L,.022,s*sep,y-L*.4,z).rotation.x=PI;mk(GK,0xfffbea,h,.02,L*.8,.02,s*(sep+.035),y-.03,z-.01);}}
function eyes(h,y,z,sep,r,c){if(FZ_ON&&(c==null||c<0x404040))c=0xff2a10;else if(FZ_ON&&c!==0xffffff)c=0xffd23a;sph(h,c||0x1a1010,r||.035,r||.035,r||.03,-sep,y,z);sph(h,c||0x1a1010,r||.035,r||.035,r||.03,sep,y,z);}
var HEADS={
 human:function(h,o){var sk=o.skin||SKIN,F=o.fierce,fem=o.type==='dress',bc0=dark(o.hairC||0x1c1612,1);sph(h,sk,.25,.29,.26,0,.28,0);sph(h,sk,.19,.12,.17,0,.17,.075);
  for(var s=-1;s<=1;s+=2){if(F)sph(h,dark(sk,.55),.075,.055,.02,s*.088,.31,.214);sph(h,F?0xf2d050:0xfbf7ef,.052,.034,.022,s*.088,.305,.228);sph(h,F?0xff2a10:(o.iris||0x22160e),.026,.03,.02,s*.088,.305,.243);box(h,dark(sk,.78),.1,.014,.02,s*.088,.33,.236);
   var bw=box(h,bc0,.1,F?.034:fem?.014:.02,.025,s*.09,.36,.236);bw.rotation.z=o.angry||F?s*.38:-s*.12;
   sph(h,dark(sk,.96),.045,.08,.04,s*.255,.27,0);sph(h,dark(sk,.85),.02,.045,.02,s*.27,.27,.01);if(fem)sph(h,0xf0a0a0,.045,.03,.01,s*.13,.22,.225);}
  var ns=box(h,dark(sk,.96),.035,.1,.04,0,.27,.25);ns.rotation.x=-.25;sph(h,dark(sk,.92),.042,.03,.035,0,.225,.262);sph(h,dark(sk,.7),.01,.008,.01,-.018,.215,.29);sph(h,dark(sk,.7),.01,.008,.01,.018,.215,.29);
  box(h,o.lip||(fem?0xd0505a:0xb4473b),fem?.05:F?.12:.08,fem?.018:.024,.02,0,.165,.245);if(F){box(h,0x3a0a08,.1,.03,.02,0,.16,.247);fangs(h,.165,.25,.035,F>1?.09:.06);}
  if(o.face)o.face(h,o);
  var hc=o.hairC||0x1c1612,hs=o.hair||'cap';
  if(hs==='cap'||hs==='bun'||hs==='twin'||hs==='long'||hs==='high'){sph(h,hc,.265,.22,.275,0,.37,-.03);sph(h,hc,.25,.26,.2,0,.28,-.09);}
  if(hs==='bun')sph(h,hc,.11,.11,.11,0,.6,-.05);
  if(hs==='high'){sph(h,hc,.13,.18,.13,0,.66,-.04);fru(h,hc,.05,.1,.2,0,.55,-.04);}
  if(hs==='twin'){sph(h,hc,.1,.1,.1,-.18,.55,-.02);sph(h,hc,.1,.1,.1,.18,.55,-.02);}
  if(hs==='long'){box(h,hc,.42,.62,.12,0,.02,-.2);}
  if(hs==='bald'){sph(h,dark(sk,.97),.255,.27,.265,0,.33,-.02);}
  if(hs==='ring'){sph(h,dark(sk,.97),.255,.27,.265,0,.33,-.02);var rg=tor(h,hc,.25,0,.3,-.02);rg.rotation.x=PI/2;rg.scale.set(.26,.26,.6);}
  if(hs==='tuft'){sph(h,hc,.06,.09,.06,0,.58,.02);sph(h,hc,.05,.07,.05,-.15,.5,.05);sph(h,hc,.05,.07,.05,.15,.5,.05);}
  if(o.beard==='long'){var bc=o.beardC||0xf4f1ea;mk(GK,bc,h,.15,.55,.1,0,-.05,.18).rotation.x=PI;sph(h,bc,.07,.04,.03,-.07,.2,.25);sph(h,bc,.07,.04,.03,.07,.2,.25);}
  if(o.beard==='short'){var bc2=o.beardC||0x2a1e16;sph(h,bc2,.18,.13,.13,0,.12,.14);}
  if(o.beard==='wild'){var bc3=o.beardC||0xb3361e;for(var i=0;i<6;i++)mk(GK,bc3,h,.06,.25,.06,-.15+i*.06,.05,.18).rotation.x=PI*.85;sph(h,bc3,.2,.12,.12,0,.12,.14);}
  if(o.eye3){box(h,0xb8261b,.03,.08,.02,0,.42,.24);}
  if(o.mark){sph(h,0xc22a2a,.025,.025,.02,0,.39,.25);}
  if(F>1&&!o.horn&&!o.hat){for(var s2=-1;s2<=1;s2+=2){var p0=[s2*.14,.5,.05],p1=[s2*.26,.68,0],p2=[s2*.24,.86,-.1];stick(h,0xe8dcc0,.04,p0,p1);stick(h,0xd8c8a0,.025,p1,p2);}}
 },
 monkey:function(h,o){var fur=o.fur||0xc48736,face=o.faceC||0xf0c49a;sph(h,fur,.29,.3,.28,0,.29,-.02);
  sph(h,face,.21,.2,.13,0,.26,.17);sph(h,face,.12,.1,.1,-.08,.34,.2);sph(h,face,.12,.1,.1,.08,.34,.2);
  sph(h,dark(face,.92),.12,.08,.1,0,.16,.24);box(h,0x7a2a20,.1,.015,.02,0,.13,.32);
  eyes(h,.32,.3,.075,.045,0xf2c230);eyes(h,.32,.33,.075,.022,0x111111);
  box(h,dark(fur,.7),.09,.03,.03,-.08,.4,.27).rotation.z=-.3;box(h,dark(fur,.7),.09,.03,.03,.08,.4,.27).rotation.z=.3;
  var ears=o.ears||2;for(var i=0;i<ears/2;i++){sph(h,face,.06,.08,.04,-.29,.28+i*.13,.02-i*.04);sph(h,face,.06,.08,.04,.29,.28+i*.13,.02-i*.04);}
  sph(h,dark(fur,.85),.08,.12,.08,0,.56,-.04);
  for(var s=-1;s<=1;s+=2){mk(GK,fur,h,.07,.18,.04,s*.25,.16,.1).rotation.z=s*2.1;mk(GK,dark(fur,.9),h,.05,.14,.04,s*.22,.08,.08).rotation.z=s*2.5;sph(h,0x3a1a10,.012,.01,.01,s*.025,.2,.335);sph(h,0xfffbea,.012,.02,.01,s*.04,.115,.325);}
  box(h,dark(fur,.6),.22,.03,.04,0,.43,.24);
  if(o.hoop!==false){var r=tor(h,0xe8b730,.27,0,.43,0);r.rotation.x=PI/2;r.scale.set(.285,.285,.5);}
 },
 pig:function(h,o){var c=o.skin||0xf2b8ae;sph(h,c,.32,.31,.3,0,.28,0);var sn=cyl(h,dark(c,.95),.13,.2,0,.22,.3);sn.rotation.x=PI/2;sph(h,dark(c,.7),.03,.04,.02,-.05,.23,.4);sph(h,dark(c,.7),.03,.04,.02,.05,.23,.4);
  eyes(h,.37,.25,.11,.035);var e1=sph(h,dark(c,.92),.2,.22,.05,-.3,.33,.05);e1.rotation.set(.2,.6,.6);var e2=sph(h,dark(c,.92),.2,.22,.05,.3,.33,.05);e2.rotation.set(.2,-.6,-.6);
  box(h,0x5a2a24,.12,.02,.02,0,.1,.26);sph(h,0x262020,.12,.07,.12,0,.58,-.02);
  if(o.monkcap){fru(h,0x2c2c34,.27,.3,.16,0,.55,-.02);}},
 ox:function(h,o){var c=o.skin||0x3a3230;sph(h,c,.3,.3,.3,0,.3,0);sph(h,o.muz||dark(c,1.4),.2,.15,.16,0,.18,.22);sph(h,0x111111,.025,.03,.02,-.06,.19,.37);sph(h,0x111111,.025,.03,.02,.06,.19,.37);
  eyes(h,.37,.25,.12,.045,0xe6c94a);var hc=o.horn||0xe9dcc0;for(var s=-1;s<=1;s+=2){var a=mk(GK,hc,h,.07,.42,.07,s*.38,.52,0);a.rotation.z=-s*1.0;var b=mk(GK,hc,h,.05,.25,.05,s*.55,.7,0);b.rotation.z=-s*.2;}
  sph(h,c,.08,.05,.1,-.3,.38,0);sph(h,c,.08,.05,.1,.3,.38,0);if(o.ring!==false){var r=tor(h,0xe8b730,.06,0,.12,.36);r.scale.set(.06,.06,.06);}},
 lion:function(h,o){var c=o.skin||0x3d8a8e,mn=o.mane||0x2a5e66;for(var i=0;i<12;i++){var a=i/12*PI*2;sph(h,mn,.14,.14,.14,cos(a)*.3,.3+sin(a)*.3,-.05);}sph(h,mn,.32,.32,.2,0,.3,-.12);
  sph(h,c,.26,.27,.25,0,.3,.04);sph(h,dark(c,1.25),.15,.11,.12,0,.2,.24);sph(h,0x222222,.05,.03,.03,0,.25,.34);eyes(h,.37,.25,.1,.05,0xf2d04a);eyes(h,.37,.28,.1,.025,0x111111);box(h,0x8c2a20,.12,.03,.02,0,.12,.3);},
 elephant:function(h,o){var c=o.skin||0xe8e4dc;sph(h,c,.3,.3,.3,0,.32,0);for(var s=-1;s<=1;s+=2){var e=sph(h,dark(c,.95),.28,.32,.04,s*.36,.28,-.05);e.rotation.y=s*.5;}
  var y=.25,z=.26,a=0;for(var i=0;i<5;i++){var r=.1-i*.013,c2=cyl(h,dark(c,.97),r,.16,0,y,z);c2.rotation.x=a;y-=.13*cos(a);z+=.13*sin(a);a+=.25;}
  for(s=-1;s<=1;s+=2){var t=mk(GK,0xfff8ea,h,.035,.3,.035,s*.12,.12,.3);t.rotation.x=1.9;}eyes(h,.38,.27,.13,.035);},
 bird:function(h,o){var c=o.skin||0xd9a53a;sph(h,c,.24,.27,.26,0,.3,0);var b=mk(GK,0xe8c440,h,.09,.32,.09,0,.24,.36);b.rotation.x=PI/2+.4;mk(GK,0xe8c440,h,.06,.16,.06,0,.16,.3).rotation.x=PI/2-.6;
  eyes(h,.36,.2,.1,.045,0xffffff);eyes(h,.36,.23,.1,.022,0x111111);for(var i=0;i<5;i++){var f=mk(GK,i%2?0xb8401e:dark(c,.8),h,.05,.4,.05,0,.55,-.05-i*.06);f.rotation.x=-.5-i*.18;}},
 tiger:function(h,o){var c=o.skin||0xe08a2a;mk(GS,MT(c,'tiger'),h,.29,.28,.28,0,.3,0);sph(h,0xf6efe0,.16,.11,.12,0,.2,.2);sph(h,0x2a1a14,.05,.03,.03,0,.25,.32);eyes(h,.36,.24,.1,.045,0xe6d14a);eyes(h,.36,.27,.1,.022,0x111111);
  sph(h,c,.08,.08,.04,-.21,.55,0);sph(h,c,.08,.08,.04,.21,.55,0);sph(h,0xf6efe0,.2,.06,.1,0,.42,.18);},
 deer:function(h,o){var c=o.skin||0xb57a44;sph(h,c,.23,.26,.25,0,.3,0);sph(h,dark(c,1.15),.13,.12,.18,0,.22,.2);sph(h,0x222222,.04,.03,.03,0,.24,.36);eyes(h,.34,.21,.11,.04);
  for(var s=-1;s<=1;s+=2){stick(h,0xd9c08a,.025,[s*.12,.5,0],[s*.3,.85,-.05]);stick(h,0xd9c08a,.02,[s*.2,.65,-.02],[s*.38,.7,.05]);stick(h,0xd9c08a,.02,[s*.25,.75,-.04],[s*.2,.95,-.1]);sph(h,c,.08,.04,.06,s*.25,.45,0);}
  if(o.beard)mk(GK,0xf4f1ea,h,.08,.3,.06,0,-.02,.18).rotation.x=PI;},
 goat:function(h,o){var c=o.skin||0xece6d8;sph(h,c,.24,.27,.25,0,.3,0);sph(h,dark(c,.97),.12,.12,.16,0,.2,.2);eyes(h,.34,.22,.11,.04,0xb48a3a);
  for(var s=-1;s<=1;s+=2){var t=tor(h,0x8a7a62,.15,s*.22,.48,-.02);t.rotation.y=PI/2;t.scale.set(.18,.18,.4);}mk(GK,0xf4f1ea,h,.07,.28,.05,0,0,.2).rotation.x=PI;},
 mouse:function(h,o){var c=o.skin||0x9a9090;sph(h,c,.24,.24,.26,0,.28,0);var sn=mk(GK,c,h,.13,.25,.13,0,.24,.3);sn.rotation.x=PI/2;sph(h,0xe08a9a,.03,.03,.03,0,.24,.43);eyes(h,.33,.2,.1,.035);
  sph(h,dark(c,1.1),.14,.14,.03,-.22,.5,0);sph(h,dark(c,1.1),.14,.14,.03,.22,.5,0);sph(h,0xe9a9b0,.1,.1,.03,-.22,.5,.01);sph(h,0xe9a9b0,.1,.1,.03,.22,.5,.01);},
 bear:function(h,o){var c=o.skin||0x1e1a1a;sph(h,c,.3,.29,.29,0,.3,0);sph(h,0x6a5a4a,.15,.12,.14,0,.21,.22);sph(h,0x111111,.05,.035,.03,0,.25,.35);eyes(h,.36,.24,.11,.035,0xd9c27a);sph(h,c,.1,.1,.06,-.24,.55,0);sph(h,c,.1,.1,.06,.24,.55,0);},
 weasel:function(h,o){var c=o.skin||0xc9962e;sph(h,c,.24,.24,.27,0,.3,0);var sn=mk(GK,c,h,.14,.3,.14,0,.25,.32);sn.rotation.x=PI/2;sph(h,0x221a12,.035,.035,.03,0,.25,.47);sph(h,0xf3e6c0,.14,.1,.15,0,.18,.18);eyes(h,.36,.22,.11,.04,0x1a1010);
  sph(h,c,.07,.07,.04,-.18,.53,0);sph(h,c,.07,.07,.04,.18,.53,0);},
 dragon:function(h,o){var c=o.skin||0x3d8a5a;sph(h,c,.27,.27,.28,0,.32,0);var sn=sph(h,dark(c,1.1),.2,.15,.26,0,.24,.25);sph(h,0x111111,.03,.03,.03,-.07,.27,.5);sph(h,0x111111,.03,.03,.03,.07,.27,.5);
  eyes(h,.4,.22,.12,.06,0xf3e080);eyes(h,.4,.27,.12,.03,0x111111);box(h,0x9a2a20,.2,.03,.03,0,.15,.46);
  for(var s=-1;s<=1;s+=2){stick(h,0xe8c060,.03,[s*.1,.5,-.05],[s*.25,.85,-.2]);stick(h,0xe8c060,.025,[s*.18,.68,-.12],[s*.35,.75,-.05]);stick(h,0x1c2a20,.012,[s*.1,.22,.45],[s*.5,.05,.55]);}
  var bc=o.beardC||0xece4d0;mk(GK,bc,h,.16,.5,.1,0,-.05,.25).rotation.x=PI;},
 skull:function(h,o){sph(h,0xf1ede2,.24,.27,.25,0,.3,0);sph(h,0x111111,.07,.07,.04,-.09,.32,.2);sph(h,0x111111,.07,.07,.04,.09,.32,.2);sph(h,0x111111,.03,.05,.03,0,.22,.23);box(h,0xe8e2d4,.18,.08,.12,0,.08,.16);},
 shrimp:function(h,o){var c=o.skin||0xe8603a;sph(h,c,.22,.25,.3,0,.3,.05);for(var i=0;i<3;i++)sph(h,dark(c,.9-i*.05),.23-i*.02,.08,.28,0,.48+i*.07,-.02-i*.06);eyes(h,.4,.25,.12,.05,0x111111);
  stick(h,c,.012,[-.08,.42,.3],[-.5,1.1,.5]);stick(h,c,.012,[.08,.42,.3],[.5,1.1,.5]);mk(GK,c,h,.05,.3,.05,0,.32,.4).rotation.x=PI/2;},
 crab:function(h,o){var c=o.skin||0xc8402a;sph(h,c,.42,.2,.32,0,.25,0);stick(h,c,.025,[-.12,.4,.15],[-.15,.6,.2]);stick(h,c,.025,[.12,.4,.15],[.15,.6,.2]);sph(h,0x111111,.06,.06,.06,-.15,.63,.2);sph(h,0x111111,.06,.06,.06,.15,.63,.2);box(h,0x7a1a10,.18,.02,.02,0,.18,.31);},
 horse:function(h,o){var c=o.skin||0x9a6a42;sph(h,c,.2,.26,.24,0,.32,-.02);var sn=sph(h,c,.15,.15,.3,0,.2,.22);sph(h,dark(c,.7),.12,.08,.1,0,.14,.45);eyes(h,.36,.12,.17,.04,0xe8d05a);mk(GK,c,h,.06,.18,.05,-.12,.6,-.05);mk(GK,c,h,.06,.18,.05,.12,.6,-.05);for(var i=0;i<4;i++)box(h,0x2a1a12,.06,.15,.12,0,.55-i*.12,-.22);},
 fish:function(h,o){var c=o.skin||0xe86a2a;sph(h,c,.3,.3,.32,0,.3,.02);sph(h,0xf4d06a,.22,.2,.1,0,.2,.24);eyes(h,.42,.28,.2,.09,0xffffff);eyes(h,.43,.36,.2,.045,0x111111);box(h,0x8a2a10,.2,.04,.04,0,.13,.33);
  for(var s=-1;s<=1;s+=2){var f=sph(h,dark(c,1.15),.2,.12,.04,s*.33,.3,-.05);f.rotation.z=s*.6;}var fn=sph(h,dark(c,1.15),.04,.2,.25,0,.6,-.1);},
 bluefaced:function(h,o){HEADS.human(h,o);var hc=o.horn||0xe8c040;mk(GK,hc,h,.06,.3,.06,0,.68,.05);sph(h,0xc02a1a,.03,.03,.02,-.09,.3,.25);sph(h,0xc02a1a,.03,.03,.02,.09,.3,.25);for(var s=-1;s<=1;s+=2)mk(GK,0xffffff,h,.018,.06,.018,s*.05,.14,.24).rotation.x=PI;},
 buddha:function(h,o){var sk=o.skin||0xe8b84a;sph(h,sk,.26,.3,.27,0,.28,0);box(h,0x1a1208,.08,.012,.02,-.085,.32,.24).rotation.z=.15;box(h,0x1a1208,.08,.012,.02,.085,.32,.24).rotation.z=-.15;sph(h,dark(sk,.92),.035,.05,.04,0,.25,.26);box(h,0xa03a28,.06,.016,.02,0,.17,.24);
  for(var i=0;i<26;i++){var a=i/26*PI*2,b=(i%3)*.25+.15;sph(h,0x2a3a7a,.06,.06,.06,cos(a)*.24*cos(b),.36+sin(b)*.22,sin(a)*.24*cos(b)-.02);}sph(h,0x2a3a7a,.13,.13,.13,0,.6,-.02);sph(h,0xc42a2a,.03,.03,.02,0,.4,.255);
  for(var s=-1;s<=1;s+=2)box(h,sk,.05,.26,.06,s*.26,.2,0);}
};
/* ---- 帽冠 ---- */
var HATS={
 crown:function(h,o){var c=o.hatC||0x1a1a22;box(h,c,.5,.04,.62,0,.66,.02);fru(h,c,.17,.2,.2,0,.56,0);for(var i=-4;i<=4;i++){cyl(h,0x222222,.006,.24,i*.055,.53,.32);sph(h,pick([0xe84a3a,0xf3d14a,0x4ab07a,0xffffff]),.022,.022,.022,i*.055,.42,.32);cyl(h,0x222222,.006,.24,i*.055,.53,-.28);}},
 phoenix:function(h,o){var c=0xe8b430;fru(h,c,.26,.29,.18,0,.5,0);for(var i=0;i<7;i++){var a=(i-3)*.35;mk(GK,c,h,.05,.22,.03,sin(a)*.27,.68,cos(a)*.27).rotation.z=-a*.3;sph(h,0xff5a5a,.03,.03,.03,sin(a)*.27,.78,cos(a)*.27);}var f=sph(h,0xd84a2a,.2,.08,.04,0,.75,-.1);for(var s=-1;s<=1;s+=2){stick(h,c,.012,[s*.25,.55,.1],[s*.38,.4,.15]);sph(h,0xffffff,.025,.025,.025,s*.38,.38,.15);}},
 vairocana:function(h,o){fru(h,0xc9352a,.24,.27,.12,0,.46,0);for(var i=0;i<5;i++){var a=(i-2)*.42,m=box(h,0xf0c43c,.13,.24,.02,sin(a)*.26,.62,cos(a)*.26);m.rotation.y=a;sph(h,0xc9352a,.035,.035,.01,sin(a)*.275,.63,cos(a)*.275);}sph(h,0xf0c43c,.06,.06,.06,0,.6,0);for(var s=-1;s<=1;s+=2){box(h,0xc9352a,.04,.35,.02,s*.27,.32,-.1).rotation.z=s*.1;}},
 daoist:function(h,o){sph(h,0x1c1612,.12,.1,.12,0,.58,-.02);var c=o.hatC||0xe8c050;fru(h,c,.08,.1,.12,0,.66,-.02);stick(h,c,.012,[-.18,.64,-.02],[.18,.64,-.02]);},
 helmet:function(h,o){var c=o.hatC||0xd9a53a;sph(h,c,.29,.22,.3,0,.42,-.02);fru(h,dark(c,.85),.3,.31,.08,0,.36,-.02);box(h,c,.08,.15,.04,0,.52,.27);mk(GK,0xc42a1a,h,.08,.3,.08,0,.78,-.04);sph(h,c,.06,.06,.06,0,.65,-.03);for(var s=-1;s<=1;s+=2)box(h,c,.06,.22,.16,s*.29,.25,-.04);},
 pheasant:function(h,o){var c=0xe8b430;fru(h,c,.24,.28,.16,0,.5,0);sph(h,0xd83a2a,.05,.05,.05,0,.58,.25);for(var s=-1;s<=1;s+=2){var pts=[[s*.12,.56,.05]];for(var i=1;i<9;i++){var t=i/8;pts.push([s*(.12+t*.55),.56+sin(t*PI*.85)*1.1,.05-t*.7]);}for(i=0;i<pts.length-1;i++)stick(h,i%2?0xf4e8c8:0x8a5a2a,.018,pts[i],pts[i+1]);}},
 official:function(h,o){var c=o.hatC||0x1c1a1e;fru(h,c,.22,.27,.22,0,.5,-.02);sph(h,c,.18,.12,.16,0,.62,-.06);box(h,c,1.1,.03,.04,0,.55,-.14);},
 erlang:function(h,o){var c=0xe8b430;fru(h,c,.25,.29,.18,0,.5,0);for(var i=-1;i<=1;i++){mk(GK,c,h,.06,.25,.04,i*.14,.7,.18);}sph(h,0xd83a2a,.04,.04,.04,0,.58,.27);for(var s=-1;s<=1;s+=2){var w=box(h,c,.3,.04,.1,s*.35,.58,-.05);w.rotation.z=s*.5;}},
 guanyin:function(h,o){var c=0xf8f6f0;sph(h,c,.3,.3,.3,0,.38,-.06);box(h,c,.5,.8,.12,0,.05,-.25);fru(h,0xe8c050,.12,.15,.12,0,.66,0);sph(h,0xe8c050,.05,.05,.05,0,.75,0);sph(h,0xe85a5a,.03,.03,.03,0,.6,.13);},
 tiara:function(h,o){var c=o.hatC||0xf3d14a;for(var i=0;i<5;i++){var a=(i-2)*.5;sph(h,pick([0xf08aa8,0xf3d14a,0xffffff,0x8ac0f0]),.05,.05,.05,sin(a)*.2,.62,cos(a)*.2-.05);}stick(h,c,.015,[.05,.62,-.05],[.32,.55,-.12]);sph(h,0xffffff,.03,.03,.03,.32,.55,-.12);},
 king:function(h,o){var c=o.hatC||0xe8b430;fru(h,c,.2,.24,.24,0,.54,-.02);box(h,c,.08,.14,.04,0,.6,.2);sph(h,0xd83a2a,.04,.04,.03,0,.6,.22);},
 straw:function(h,o){mk(GK,0xd9c07a,h,.45,.22,.45,0,.6,0);},
 cap:function(h,o){sph(h,o.hatC||0x3a3a5a,.27,.15,.28,0,.47,-.02);},
 ox:function(h,o){var c=0xd9a53a;fru(h,c,.22,.25,.08,0,.5,0);},
 band:function(h,o){var r=tor(h,o.hatC||0xc42a1a,.27,0,.4,0);r.rotation.x=PI/2;r.scale.set(.28,.28,.5);}
};
/* ---- 兵器与随身物（握在手心，沿竖直方向） ---- */
var PROPS={
 staff:function(g){cyl(g,0xc42a1a,.04,3.2,0,0,0);cyl(g,0xe8b730,.055,.3,0,1.5,0);cyl(g,0xe8b730,.055,.3,0,-1.5,0);},
 rake:function(g){cyl(g,0x8a6a42,.035,2.6,0,.4,0);box(g,0xb8b8c0,.6,.12,.08,0,1.7,0);for(var i=0;i<9;i++)mk(GK,0xc8c8d0,g,.025,.28,.025,-.27+i*.067,1.85,.02).rotation.x=0;box(g,0xe8b730,.2,.1,.1,0,1.6,0);},
 spade:function(g){cyl(g,0x8a6a42,.035,2.8,0,.3,0);var c=tor(g,0xd0d0d8,.25,0,1.85,0);c.scale.set(.25,.25,.4);box(g,0xd0d0d8,.35,.25,.03,0,-1.15,0);},
 khakkhara:function(g){cyl(g,0xb8902a,.03,2.6,0,.5,0);var r=tor(g,0xe8c040,.2,0,1.9,0);r.scale.set(.2,.28,.6);for(var i=0;i<6;i++){var t=tor(g,0xe8c040,.06,(i%2?.1:-.1),1.75+Math.floor(i/2)*.12,0);t.scale.set(.06,.06,.4);}},
 tower:function(g){var p2=grp(g,0,.05,.12);for(var i=0;i<4;i++){fru(p2,0xe8b430,.12-i*.02,.13-i*.02,.12,0,i*.17+.06,0,6);fru(p2,0xd9963a,.05,.17-i*.025,.05,0,i*.17+.15,0,6);}cone(p2,0xe8c040,.03,.15,0,.78,0);},
 trident:function(g){cyl(g,0x8a6a42,.035,3,0,.4,0);mk(GK,0xdcdce4,g,.06,.55,.02,0,2.1,0);mk(GK,0xdcdce4,g,.04,.35,.02,-.13,1.98,0);mk(GK,0xdcdce4,g,.04,.35,.02,.13,1.98,0);box(g,0xdcdce4,.32,.05,.04,0,1.82,0);},
 spear:function(g){cyl(g,0x8a5a32,.03,2.8,0,.3,0);mk(GK,0xdcdce4,g,.06,.4,.03,0,1.9,0);sph(g,0xd8281a,.1,.12,.1,0,1.62,0);},
 firespear:function(g){cyl(g,0xb83a1a,.03,2.4,0,.3,0);mk(GK,0xf3d14a,g,.07,.45,.04,0,1.72,0);sph(g,0xff5a1a,.12,.14,.12,0,1.45,0);flame(g,0,1.85,0,.6);},
 fan:function(g){cyl(g,0x6a4a2a,.03,.7,0,.2,0);var l=sph(g,0x5a9a3a,.55,.75,.04,0,1.2,0);sph(g,0x3a7a2a,.02,.7,.05,0,1.2,0);},
 gourd:function(g){sph(g,0xe8b84a,.13,.13,.13,0,.08,.08);sph(g,0xe8b84a,.09,.09,.09,0,.27,.08);cyl(g,0x6a4a2a,.02,.08,0,.38,.08);var r=tor(g,0xc42a1a,.05,0,.18,.08);r.rotation.x=PI/2;},
 whisk:function(g){cyl(g,0x8a5a32,.025,.5,0,.15,0);for(var i=0;i<8;i++){var m=mk(GK,0xf8f6f0,g,.03,.6,.03,rr(-.04,.04),-.35,rr(-.04,.04));m.rotation.x=PI+rr(-.15,.15);}},
 vase:function(g){sph(g,0xf4f4f4,.08,.12,.08,0,.05,.05);cyl(g,0xf4f4f4,.025,.15,0,.2,.05);stick(g,0x5a8a3a,.01,[0,.25,.05],[0,.55,.1]);for(var i=0;i<4;i++)mk(GSl,0x6aa04a,g,.03,.08,.02,rr(-.05,.05),.35+i*.06,.08);},
 sword:function(g){box(g,0x6a4a2a,.04,.2,.04,0,0,0);box(g,0xe8b430,.2,.04,.06,0,.12,0);box(g,0xe0e4ea,.07,1.1,.02,0,.7,0);},
 axe:function(g){cyl(g,0x6a4a2a,.04,2.4,0,.4,0);var b=sph(g,0xd8d8e0,.4,.35,.04,.3,1.4,0);box(g,0xe8b430,.12,.25,.1,0,1.4,0);},
 club:function(g){cyl(g,0x4a4a52,.06,2.6,0,.5,0);cyl(g,0x2a2a30,.09,.5,0,1.7,0);},
 pipa:function(g){var b=sph(g,0xb86a2a,.3,.4,.08,0,.2,.1);cyl(g,0x6a3a1a,.04,.6,0,.75,.1);box(g,0x3a1a0a,.15,.04,.04,0,1.05,.1);},
 umbrella:function(g){cyl(g,0x6a4a2a,.03,1.6,0,.4,0);var u=mk(GK8,0xc42a1a,g,.55,.35,.55,0,1.3,0);for(var i=0;i<8;i++){var a=i/8*PI*2;box(g,0xe8b430,.04,.3,.04,cos(a)*.52,1.05,sin(a)*.52);}},
 snake:function(g){var y=0,a=0;for(var i=0;i<8;i++){sph(g,0x3a7a4a,.06,.06,.06,sin(a)*.15,y,cos(a)*.15);y+=.1;a+=.8;}sph(g,0x3a7a4a,.09,.07,.12,sin(a)*.15,y,cos(a)*.15);},
 cymbal:function(g){var c=cyl(g,0xe8c040,.35,.04,0,.2,.15);c.rotation.x=PI/2;sph(g,0xe8c040,.08,.08,.06,0,.2,.17);},
 hoop:function(g){var r=tor(g,0xe8e4d8,.3,0,.2,.1);r.scale.set(.3,.3,.8);},
 tablet:function(g){box(g,0xece4d4,.08,.5,.03,0,.2,.08).rotation.x=-.3;},
 book:function(g){box(g,0x3a2a1a,.3,.4,.06,0,.15,.12);box(g,0xf4ecd8,.28,.38,.07,0,.15,.12);},
 brush:function(g){cyl(g,0x6a4a2a,.015,.35,0,.15,0);mk(GK,0x111111,g,.025,.08,.025,0,-.05,0).rotation.x=PI;},
 basket:function(g){var b=fru(g,0xc89a5a,.2,.13,.18,0,-.05,.1);for(var i=0;i<5;i++)sph(g,pick([0xf08aa8,0xf0a05a,0xf8d040]),.07,.07,.07,rr(-.1,.1),.06,.1+rr(-.08,.08));var h2=tor(g,0xa87a3a,.18,0,.08,.1);h2.rotation.y=PI/2;},
 peach:function(g){sph(g,0xf49a7a,.12,.13,.12,0,.05,.1);sph(g,0xf5c0a0,.06,.06,.06,-.04,.1,.18);mk(GSl,0x5a9a3a,g,.06,.02,.04,.05,.16,.1);},
 lantern:function(g){cyl(g,0x6a4a2a,.015,.6,0,.25,0);sph(g,0xd8281a,.12,.15,.12,0,-.1,0);},
 ring:function(g){var r=tor(g,0xe8c040,.22,0,.15,.1);r.scale.set(.22,.22,.6);},
 hammer:function(g){cyl(g,0x6a4a2a,.03,.6,0,.2,0);cyl(g,0xe8c040,.1,.25,0,.55,0).rotation.z=PI/2;},
 drum:function(g){var d=cyl(g,0xc42a1a,.25,.15,0,.1,.2);d.rotation.x=PI/2;},
 mirror:function(g){var m=cyl(g,0xe8c040,.2,.04,0,.25,.1);m.rotation.x=PI/2;cyl(g,0xdce8f0,.17,.05,0,.25,.1).rotation.x=PI/2;},
 rabbit:function(g){sph(g,0xffffff,.15,.12,.18,0,.05,.12);sph(g,0xffffff,.09,.09,.09,0,.15,.25);sph(g,0xffffff,.025,.1,.02,-.03,.3,.24);sph(g,0xffffff,.025,.1,.02,.03,.3,.24);},
 pestle:function(g){cyl(g,0xd8c8a0,.04,.6,0,.25,0);},
 bundle:function(g){sph(g,0x3a6a9a,.25,.22,.2,0,-.1,-.15);}
};
/* ---- 人形 ---- */
function figure(p,o){
 var fzn=(o.name||'').replace(/（.*）/,'');if(o.fierce==null&&FIERCE[fzn]&&!/村姑|老妇|老翁/.test(o.name||''))o.fierce=FIERCE[fzn];if(o.fierce>1&&!o.noGrow){o=C(o,{s:(o.s||1)*1.15,noGrow:1});}
 var s=o.s||1,y0=o.y==null?H(o.x,o.z):o.y,root=grp(p,o.x,y0,o.z,o.ry||0);root.scale.setScalar(s);
 var robe=o.robe||0x7a5a3a,trim=o.trim||dark(robe,.7),pants=o.pants||dark(robe,.8),type=o.type||'robe',skin=o.skin||SKIN,boot=o.boot||0x2a2420,fur=o.fur;
 var body=dyn(grp(root,0,.95,0)),legL=dyn(grp(body,-.13,0,0)),legR=dyn(grp(body,.13,0,0));
 [legL,legR].forEach(function(L){if(type==='fur'){fru(L,fur,.08,.11,.85,0,-.42,0);sph(L,o.faceC||0xe8c09a,.09,.06,.14,0,-.88,.05);}
  else{fru(L,pants,.08,.11,.85,0,-.42,0);box(L,boot,.16,.14,.3,0,-.88,.05);var tt=mk(GK,boot,L,.07,.12,.05,0,-.85,.24);tt.rotation.x=1.25;fru(L,dark(pants,.85),.1,.1,.06,0,-.72,0);}});
 var torso;
 if(type==='fur'){torso=sph(body,fur,.26,.42,.22,0,.38,0);sph(body,o.faceC||0xe8c09a,.17,.3,.1,0,.36,.14);}
 else if(type==='armor'){var ac=o.armor||0xd9a53a;torso=fru(body,ac,.27,.29,.72,0,.36,0);sph(body,dark(ac,1.1),.18,.16,.1,0,.48,.22);sph(body,ac,.17,.13,.17,-.32,.66,0);sph(body,ac,.17,.13,.17,.32,.66,0);fru(body,robe,.3,.44,.55,0,-.22,0);
  var mr=cyl(body,0xf0d870,.12,.03,0,.42,.27);mr.rotation.x=PI/2;var mr2=tor(body,dark(ac,.7),.13,0,.42,.285);mr2.scale.set(.13,.13,.4);
  for(var s3=-1;s3<=1;s3+=2){sph(body,dark(ac,.8),.07,.05,.06,s3*.36,.7,.14);if(o.fierce)for(var q=0;q<3;q++)mk(GK,0xe8e0d0,body,.035,.16,.035,s3*(.28+q*.06),.78,-.04+q*.05).rotation.z=-s3*.5;}
  for(var k=0;k<8;k++){var a=k/8*PI*2,pl=box(body,ac,.16,.36,.03,sin(a)*.36,-.18,cos(a)*.36);pl.rotation.y=a;pl.rotation.x=.18*cos(a);}fru(body,o.belt||0x6a2a1a,.31,.31,.1,0,.03,0);}
 else{torso=fru(body,robe,.25,.31,.72,0,.36,0);}
 if(type==='robe'||type==='monk'){fru(body,robe,.3,.5,.92,0,-.41,0);fru(body,trim,.5,.52,.08,0,-.86,0);fru(body,o.belt||trim,.31,.31,.09,0,.06,0);}
 if(type==='dress'){fru(body,robe,.24,.58,1.02,0,-.44,0);fru(body,trim,.58,.6,.07,0,-.94,0);fru(body,o.belt||trim,.27,.27,.12,0,.12,0);box(body,o.apron||trim,.24,.75,.03,0,-.38,.4).rotation.x=-.22;}
 if(type==='short'){fru(body,MT(o.skirt||0xe0902a,'tiger'),.3,.44,.5,0,-.2,0);fru(body,o.belt||0x8a2a1a,.31,.31,.09,0,.05,0);}
 if(type==='monk'){var km=MT(o.kasaya||0xc0302a,'kasaya');var kp=fru(body,km,.27,.33,.6,0,.33,.02);kp.scale.set(1.05,1,1.05);var ks=fru(body,km,.32,.52,.75,0,-.32,.02);ks.scale.set(1.04,1,1.04);}
 if(type!=='fur'){var col=tor(body,o.collar||trim,.2,0,.7,0);col.rotation.x=PI/2;col.scale.set(.2,.2,.6);}
 cyl(body,skin,.09,.14,0,.78,0);
 if(type!=='fur'){for(var s4=-1;s4<=1;s4+=2){var cc=box(body,o.collar||trim,.055,.4,.02,s4*.075,.52,.262);cc.rotation.z=s4*.4;cc.rotation.x=-.08;}}
 if(type==='robe'||type==='monk'||type==='dress'){var rr0=type==='dress'?.41:.4,fy=type==='dress'?-.45:-.42,fl=type==='dress'?.95:.85;for(var k2=0;k2<10;k2++){var a2=k2/10*PI*2+.3,fd=box(body,dark(robe,.84),.025,fl,.02,sin(a2)*(rr0+.012),fy,cos(a2)*(rr0+.012));fd.rotation.order='YXZ';fd.rotation.set(-.2,a2,0);}
  for(var s5=-1;s5<=1;s5+=2){var sb=box(body,o.belt||trim,.06,.5,.02,s5*.06,-.2,.37);sb.rotation.z=s5*.05;sb.rotation.x=-.2;}}
 if(o.belly)sph(body,o.bellyC||robe,.36,.4,.34,0,.22,.08);
 if(o.ex&&o.ex.pack){stick(body,0x8a6a42,.035,[-.1,.9,-.25],[.1,-.6,-.35]);sph(body,0x3a6a9a,.3,.28,.22,0,.35,-.42);sph(body,0x8a3a2a,.22,.2,.2,.05,.0,-.45);}
 var sleeve=(type==='robe'||type==='dress'||type==='monk')?.2:.12;
 function arm(side){var a=dyn(grp(body,side*.33,.66,0));if(type==='fur')fru(a,fur,.07,.08,.66,0,-.33,0);else{fru(a,o.sleeveC||robe,.08,sleeve,.66,0,-.33,0);if(type==='monk'&&side<0)fru(a,MT(o.kasaya||0xc0302a,'kasaya'),.09,sleeve+.01,.5,0,-.2,0);}
  if(type!=='fur')fru(a,trim,sleeve+.015,sleeve+.03,.08,0,-.64,0);
  var hc_=type==='fur'?(o.faceC||0xe8c09a):skin;sph(a,hc_,.085,.09,.085,0,-.7,0);sph(a,hc_,.03,.05,.03,-side*.06,-.7,.05);if(o.fierce)for(var cw=-1;cw<=1;cw++)mk(GK,0xf4eedc,a,.018,.09,.018,cw*.035,-.81,.03).rotation.x=PI;
  var hd=grp(a,0,-.7,0);a.userData.hand=hd;return a;}
 var aL=arm(-1),aR=arm(1);
 var head=dyn(grp(body,0,.8,0));FZ_ON=o.fierce?1:0;(HEADS[o.head||'human'])(head,o);if(o.fierce&&(o.head&&o.head!=='human'&&o.head!=='bluefaced'&&o.head!=='skull'))fangs(head,.14,.3,.06,o.fierce>1?.12:.08);if(o.fierce>1&&o.head==='skull'){glow(head,-.09,.32,.24,.25,0xff3010);glow(head,.09,.32,.24,.25,0xff3010);}FZ_ON=0;if(o.hat)HATS[o.hat](head,o);
 if(o.hold){var pg=grp(aR.userData.hand,0,0,0);PROPS[o.hold](pg);if(o.holdR)pg.rotation.set(o.holdR[0],o.holdR[1],o.holdR[2]);}
 if(o.holdL){var pl2=grp(aL.userData.hand,0,0,0);PROPS[o.holdL](pl2);if(o.holdLR)pl2.rotation.set(o.holdLR[0],o.holdLR[1],o.holdLR[2]);}
 var ex=o.ex||{},extra=[];
 if(ex.tail){var tc=fur||0xc48736,pts=[[0,0,-.2],[0,-.3,-.45],[0,-.25,-.75],[0,.05,-.9],[0,.3,-.85]];for(var t=0;t<pts.length-1;t++)stick(body,tc,.04,pts[t],pts[t+1]);}
 if(ex.cape){var cp=box(body,ex.cape,.75,1.5,.04,0,-.05,-.3);cp.rotation.x=.12;}
 if(ex.beads){var n=ex.beadsN||9;for(var b=0;b<n;b++){var ba=b/n*PI*2;if(ex.skulls){sph(body,0xf1ede2,.07,.07,.07,sin(ba)*.27,.62-.12*cos(ba)*cos(ba)*0+(cos(ba)>0?-.1*cos(ba):0),cos(ba)*.24+.02);}else sph(body,ex.beadC||0x5a2a1a,.04,.04,.04,sin(ba)*.25,.6+(cos(ba)>0?-.12*cos(ba):0),cos(ba)*.24);}}
 if(ex.ribbon){var rc=ex.ribbon,rp=[];for(var q=0;q<=10;q++){var u=q/10,ang=lerp(-1.6,1.6,u);rp.push([sin(ang)*.55,.5+cos(ang*1.2)*.25-.6*abs(sin(ang))+ (abs(ang)>1.2?-.5*(abs(ang)-1.2)/.4:0),-.25+cos(ang)*-.1]);}for(q=0;q<rp.length-1;q++)stick(body,rc,.035,rp[q],rp[q+1]);}
 if(ex.wings){var wc=ex.wings;for(var sd=-1;sd<=1;sd+=2){var wg=dyn(grp(body,sd*.15,.55,-.2));for(var f=0;f<5;f++){var wf=sph(wg,f%2?wc:dark(wc,.8),.55-f*.06,.12,.06,sd*(.4+f*.05),.15-f*.12,-.05);wf.rotation.z=sd*(.3+f*.15);}extra.push({g:wg,side:sd,k:'wing'});}}
 if(ex.halo){var hl=glow(head,0,.3,-.3,ex.halo,ex.haloC||0xfff0c0);}
 if(ex.lotus){var lt=grp(root,0,.05,0);for(var pi=0;pi<12;pi++){var pa=pi/12*PI*2,pt=sph(lt,pi%2?0xf3a0b8:0xf7c3d0,.32,.12,.18,cos(pa)*.55,.15,sin(pa)*.55);pt.rotation.y=-pa;pt.rotation.z=.5;}fru(lt,0xe88aa0,.6,.45,.25,0,.1,0);}
 if(ex.cloud){var cg=cloud(root,0,.0,0,.7,{n:5,wide:1.2});cg.userData.keep=false;}
 if(ex.wheels){for(var wl=-1;wl<=1;wl+=2){var wh=tor(root,0xe8b430,.22,wl*.15,.08,0);wh.rotation.x=PI/2;wh.scale.set(.22,.22,.5);flame(root,wl*.15,-.05,0,.6);}}
 if(ex.eye3){}
 if(ex.multi){/* 三头六臂 */for(var mh=-1;mh<=1;mh+=2){var h2=grp(head,mh*.4,-.02,-.1,mh*.9);HEADS.human(h2,o);if(o.hair)0;}
  for(var ma=0;ma<2;ma++)for(var ms=-1;ms<=1;ms+=2){var xa=dyn(grp(body,ms*.3,.5-ma*.12,-.08));fru(xa,robe,.07,.1,.6,0,-.3,0);sph(xa,skin,.08,.08,.08,0,-.65,0);var hg=grp(xa,0,-.65,0);var it=['sword','spear','hoop','ring'][ma*2+(ms>0?1:0)];PROPS[it](hg);extra.push({g:xa,side:ms,k:'arm',i:ma});}}
 if(ex.spider){for(var sl=0;sl<4;sl++)for(var ss=-1;ss<=1;ss+=2){stick(body,0x2a2a2a,.025,[ss*.2,-.1,-.1-sl*.05],[ss*.7,-.5+sl*.05,-.2-sl*.18]);}}
 var A={g:root,ry0:o.ry||0,liftL:o.liftL,body:body,head:head,aL:aL,aR:aR,lL:legL,lR:legR,extra:extra,act:o.act||'idle',ph:o.ph==null?rnd()*10:o.ph,x:o.x,z:o.z,y0:y0,s:s,name:o.name,desc:o.desc,ht:(o.ht||2.4)*s,place:o.place,sp:o.sp||1};
 if(o.path){A.path=o.path;A.u=o.u||0;A.v=o.v||1.2;A.loop=o.loop!==false;}
 if(o.circle){A.circle=o.circle;}
 bakeTree(root);actors.push(A);return A;}

/* ---- 动作 ---- */
function pose(a,t){var b=a.body,f=t*a.sp+a.ph,L=a.lL,R=a.lR,AL=a.aL,AR=a.aR,act=a.act,hd=a.head;
 b.position.y=.95;b.rotation.set(0,0,0);L.rotation.set(0,0,0);R.rotation.set(0,0,0);AL.rotation.set(0,0,0);AR.rotation.set(0,0,0);hd.rotation.set(0,0,0);var jy=0;
 if(act==='idle'){b.position.y=.95+sin(f*2)*.012;hd.rotation.y=sin(f*.5)*.45;AL.rotation.z=-.08-sin(f*1.3)*.05;AR.rotation.z=.08+sin(f*1.3)*.05;AR.rotation.x=-.15;}
 else if(act==='walk'||act==='march'){var w=f*(act==='march'?6:5);L.rotation.x=sin(w)*.6;R.rotation.x=-sin(w)*.6;AL.rotation.x=-sin(w)*.5;AR.rotation.x=sin(w)*.5*(a.carry?0.2:1)-(a.carry?.4:0);b.position.y=.95+abs(cos(w))*.05;hd.rotation.y=sin(f*.7)*.2;}
 else if(act==='fight'){var c=f*3,sw=sin(c);AR.rotation.x=-1.6+sw*1.3;AR.rotation.z=.3;AL.rotation.x=-.8-sw*.4;AL.rotation.z=-.4;b.rotation.y=sin(c)*.4;b.rotation.x=.15+sw*.1;L.rotation.x=-.5;R.rotation.x=.4;jy=max(0,sin(f*1.5))*.9;hd.rotation.y=-sin(c)*.3;}
 else if(act==='fly'){b.rotation.x=.25;L.rotation.x=.6;R.rotation.x=.25;AL.rotation.x=-.4;AR.rotation.x=-2.4+sin(f*2)*.2;AR.rotation.z=.2;jy=sin(f*1.4)*.35;}
 else if(act==='sit'||act==='lotus'){b.position.y=.42;L.rotation.x=-1.45;R.rotation.x=-1.45;if(act==='lotus'){L.rotation.z=-.65;R.rotation.z=.65;}AL.rotation.x=-.6;AR.rotation.x=-.6;AL.rotation.z=.25;AR.rotation.z=-.25;if(a.mudra){AR.rotation.x=-1.6;AR.rotation.z=-.1;}hd.rotation.x=sin(f*.4)*.04;hd.rotation.y=sin(f*.3)*.2;b.position.y+=sin(f*1.2)*.008;}
 else if(act==='throne'){b.position.y=.95;L.rotation.x=-1.45;R.rotation.x=-1.45;AL.rotation.x=-.6;AR.rotation.x=-.8+sin(f)*.15;hd.rotation.y=sin(f*.4)*.3;}
 else if(act==='talk'){AR.rotation.x=-.9+sin(f*3)*.35;AR.rotation.z=-.2;AL.rotation.x=-.3;hd.rotation.x=sin(f*3)*.08;hd.rotation.y=sin(f*.6)*.3;b.position.y=.95+sin(f*3)*.01;}
 else if(act==='wave'){AR.rotation.z=2.5+sin(f*6)*.35;AL.rotation.z=-.1;hd.rotation.z=sin(f*2)*.1;jy=abs(sin(f*3))*.15;}
 else if(act==='dance'){a.g.rotation.y=a.ry0+f*.8;AL.rotation.z=-1.8-sin(f*3)*.6;AR.rotation.z=1.8+sin(f*3+1)*.6;AL.rotation.x=sin(f*2)*.4;b.rotation.z=sin(f*3)*.1;L.rotation.x=sin(f*3)*.3;jy=abs(sin(f*3))*.12;}
 else if(act==='bow'){var bw=.5+.5*sin(f*1.2);b.rotation.x=bw*.55;AL.rotation.x=-1.2;AR.rotation.x=-1.2;AL.rotation.z=.45;AR.rotation.z=-.45;}
 else if(act==='pray'){AL.rotation.x=-1.25;AR.rotation.x=-1.25;AL.rotation.z=.5;AR.rotation.z=-.5;hd.rotation.x=.15+sin(f*.8)*.05;}
 else if(act==='fan'){AR.rotation.x=-2+sin(f*4)*.9;AR.rotation.z=-.2;b.rotation.y=sin(f*4)*.3;AL.rotation.z=-.4;}
 else if(act==='jump'){jy=abs(sin(f*3))*1.1;L.rotation.x=-.4*abs(sin(f*3));R.rotation.x=-.4*abs(sin(f*3));AL.rotation.z=-1.2*abs(cos(f*3));AR.rotation.z=1.2*abs(cos(f*3));}
 else if(act==='swim'){b.position.y=.5+sin(f*1.5)*.06;AL.rotation.z=-1.2+sin(f*2)*.5;AR.rotation.z=1.2-sin(f*2)*.5;hd.rotation.y=sin(f)*.4;}
 else if(act==='drum'){AL.rotation.x=-1.8+sin(f*8)*.5;AR.rotation.x=-1.8-sin(f*8)*.5;AL.rotation.z=-.6;AR.rotation.z=.6;jy=abs(sin(f*4))*.2;}
 else if(act==='ride'){b.position.y=.6;L.rotation.z=-.55;R.rotation.z=.55;L.rotation.x=-.5;R.rotation.x=-.5;AL.rotation.x=-.6;AR.rotation.x=-.6;b.position.y=.6+abs(sin(f*5))*.04;hd.rotation.y=sin(f*.4)*.3;}
 else if(act==='trapped'){AR.rotation.z=2.2+sin(f*3)*.5;hd.rotation.y=sin(f*.8)*.5;hd.rotation.z=sin(f*.6)*.15;}
 else if(act==='scratch'){AR.rotation.x=-2.6;AR.rotation.z=-.5+sin(f*10)*.15;hd.rotation.z=.2;AL.rotation.z=-.2;b.position.y=.95+sin(f*2)*.01;}
 else if(act==='carry'){AL.rotation.x=-1.0;AR.rotation.x=-1.0;var w2=f*5;L.rotation.x=sin(w2)*.5;R.rotation.x=-sin(w2)*.5;b.position.y=.95+abs(cos(w2))*.04;}
 else if(act==='cast'){AR.rotation.x=-1.4+sin(f*1.2)*.4;AL.rotation.x=-1.4-sin(f*1.2)*.4;AL.rotation.z=-.3;AR.rotation.z=.3;jy=sin(f)*.1;hd.rotation.x=-.15;}
 else if(act==='kneel'){b.position.y=.55;L.rotation.x=-.2;R.rotation.x=-.2;b.rotation.x=.35+sin(f)*.1;AL.rotation.x=-1.1;AR.rotation.x=-1.1;AL.rotation.z=.4;AR.rotation.z=-.4;}
 else if(act==='lift'){AL.rotation.x=-2.9;AR.rotation.x=-2.9;AL.rotation.z=.25;AR.rotation.z=-.25;hd.rotation.x=-.3;jy=abs(sin(f*3))*.08;}
 else if(act==='hug'){AL.rotation.x=-1.45;AR.rotation.x=-1.45;AL.rotation.z=.55;AR.rotation.z=-.55;b.rotation.x=.12+sin(f*7)*.05;L.rotation.x=-.35;R.rotation.x=.35;}
 else if(act==='point'){AR.rotation.x=-1.65;AR.rotation.z=.08;AL.rotation.z=-.15;AL.rotation.x=-.2;hd.rotation.x=-.05;b.rotation.x=-.05;}
 else if(act==='pointUp'){AR.rotation.x=-2.95;AR.rotation.z=-.1;AL.rotation.z=-.3;hd.rotation.x=-.35;}
 else if(act==='eat'){AR.rotation.x=-2.1+sin(f*5)*.3;AR.rotation.z=-.55;AL.rotation.x=-.8;AL.rotation.z=.3;hd.rotation.x=sin(f*5)*.07;b.position.y=.95+sin(f*5)*.01;}
 else if(act==='run'){var w4=f*10;L.rotation.x=sin(w4)*.9;R.rotation.x=-sin(w4)*.9;AL.rotation.x=-sin(w4)*.8;AR.rotation.x=sin(w4)*.8;b.rotation.x=.25;jy=abs(cos(w4))*.15;}
 else if(act==='twirl'){AR.rotation.x=-2.85;AR.rotation.z=-.15;AL.rotation.z=-1;AL.rotation.x=-.3;b.rotation.y=sin(f*2.4)*.35;L.rotation.x=-.45;R.rotation.x=.35;jy=abs(sin(f*2.4))*.35;}
 else if(act==='kowtow'){b.position.y=.5;L.rotation.x=-.3;R.rotation.x=-.3;b.rotation.x=1.0+sin(f*2.2)*.35;AL.rotation.x=-.9;AR.rotation.x=-.9;AL.rotation.z=.2;AR.rotation.z=-.2;}
 else if(act==='blow'){AL.rotation.x=-1.1;AR.rotation.x=-1.1;AL.rotation.z=-.6;AR.rotation.z=.6;hd.rotation.x=-.12+sin(f*9)*.03;b.rotation.x=-.15;L.rotation.x=-.4;R.rotation.x=.3;}
 else if(act==='shake'){hd.rotation.y=sin(f*9)*.5;AL.rotation.z=-.7;AR.rotation.z=.7;AL.rotation.x=-.5;AR.rotation.x=-.5;b.position.y=.95+abs(sin(f*9))*.01;}
 else if(act==='write'){AL.rotation.x=-1.1;AL.rotation.z=.35;AR.rotation.x=-1.15+sin(f*7)*.12;AR.rotation.z=-.35+sin(f*11)*.1;hd.rotation.x=.3;}
 else if(act==='writhe'){b.position.y=.6;L.rotation.x=-.9;R.rotation.x=-.4;b.rotation.x=.4+sin(f*5)*.25;b.rotation.z=sin(f*3.3)*.3;AL.rotation.x=-1.2;AR.rotation.x=-1.2;AL.rotation.z=.5;AR.rotation.z=-.5;hd.rotation.z=sin(f*4)*.3;}
 if(a.liftL){AL.rotation.x=-1.5+sin(f)*.08;AL.rotation.z=-.2;}
 if(a.shoulder&&(act==='walk')){AR.rotation.x=-2.9;AR.rotation.z=-.3;}
 for(var i=0;i<a.extra.length;i++){var e=a.extra[i];if(e.k==='wing')e.g.rotation.z=e.side*sin(f*(act==='fly'?6:2))*(act==='fly'?.5:.15);else if(e.k==='arm'){e.g.rotation.x=-1.2+sin(f*3+e.i*2+e.side)*.9;e.g.rotation.z=e.side*(.9+e.i*.4);}}
 a.jy=jy;}
/* ---- 四足兽 ---- */
function quad(p,o){var s=o.s||1,y0=o.y==null?H(o.x,o.z):o.y,root=grp(p,o.x,y0,o.z,o.ry||0);root.scale.setScalar(s);var k=o.kind||'horse',c=o.c||0x9a6a42,hh=o.hh||1.25,bl=o.bl||1.1;
 var body=dyn(grp(root,0,hh,0)),legs=[];
 if(k==='elephant'){hh=1.6;body.position.y=hh;}
 var bx=k==='elephant'?.75:k==='turtle'?1.2:k==='rabbit'?.25:k==='dog'?.28:.42,by=k==='elephant'?.7:k==='turtle'?.4:k==='rabbit'?.22:k==='dog'?.3:.42;
 if(k==='turtle'){sph(body,0x5a6a3a,bx,by,bx*1.2,0,0,0);for(var r=0;r<6;r++){var a=r/6*PI*2;sph(body,0x4a5a2e,.35,.1,.35,cos(a)*.6,by*.7,sin(a)*.7);}sph(body,0x7a8a52,.45,.2,.5,0,by*.95,0);}
 else sph(body,c,bx,by,bl*(k==='elephant'?1.1:k==='rabbit'?.3:k==='dog'?.6:1),0,0,0);
 if(o.stripe)body.children[body.children.length-1].material=MT(c,'tiger');
 var lx=k==='turtle'?.9:bx*.7,lz=k==='turtle'?.9:bl*(k==='rabbit'?.2:k==='dog'?.45:.72),ll=k==='turtle'?.4:k==='elephant'?1.5:k==='rabbit'?.25:k==='dog'?.5:hh-.05,lr=k==='elephant'?.2:k==='turtle'?.18:k==='rabbit'?.05:.09;
 [[-1,1],[1,1],[-1,-1],[1,-1]].forEach(function(q){var L=dyn(grp(body,q[0]*lx,k==='turtle'?-.1:-by*.3,q[1]*lz));fru(L,k==='turtle'?0x7a8a52:c,lr,lr*1.15,ll,0,-ll/2,0);if(k==='horse'||k==='deer')box(L,0x2a2420,lr*2,.12,lr*2.4,0,-ll,0);legs.push(L);});
 var head=dyn(grp(body,0,k==='elephant'?.35:by*.6,k==='turtle'?bx*1.25:bl*(k==='rabbit'?.3:k==='dog'?.6:.95)));
 if(k==='horse'){var nk=fru(head,c,.17,.24,.8,0,.25,0);nk.rotation.x=.55;var hd=sph(head,c,.17,.18,.36,0,.6,.35);hd.rotation.x=.5;sph(head,dark(c,.8),.12,.12,.14,0,.5,.62);mk(GK,c,head,.05,.18,.05,-.1,.85,.22);mk(GK,c,head,.05,.18,.05,.1,.85,.22);eyes(head,.68,.38,.13,.04);for(var m=0;m<6;m++)box(head,o.mane||dark(c,.75),.06,.18,.12,0,.75-m*.1,.1-m*.08);
  if(o.saddle){box(body,0xc42a1a,.7,.08,.7,0,by*.95,0);box(body,0xe8b430,.75,.04,.75,0,by*.92,0);box(body,0x6a3a1a,.5,.15,.5,0,by+.05,0);}}
 else if(k==='ox'){sph(head,c,.3,.28,.32,0,.05,.2);sph(head,dark(c,1.3),.2,.15,.15,0,-.03,.45);eyes(head,.12,.35,.18,.04);for(var s2=-1;s2<=1;s2+=2){var hn=mk(GK,0xe9dcc0,head,.06,.4,.06,s2*.3,.3,.15);hn.rotation.z=-s2*1.1;}}
 else if(k==='lion'){for(var i=0;i<12;i++){var aa=i/12*PI*2;sph(head,o.mane||0x2a5e66,.16,.16,.16,cos(aa)*.32,.15+sin(aa)*.32,.05);}sph(head,c,.28,.28,.3,0,.15,.15);sph(head,dark(c,1.2),.16,.12,.14,0,.06,.4);eyes(head,.26,.4,.11,.05,0xf2d04a);box(head,0x8c2a20,.14,.03,.02,0,-.02,.46);}
 else if(k==='elephant'){sph(head,c,.5,.5,.5,0,.1,.3);for(var s3=-1;s3<=1;s3+=2){var e2=sph(head,dark(c,.96),.45,.5,.06,s3*.55,.1,.2);e2.rotation.y=s3*.4;var tk=mk(GK,0xfff8ea,head,.05,.55,.05,s3*.2,-.25,.7);tk.rotation.x=2.1;}var ty=-.05,tz=.7,ta=.3;for(var j=0;j<6;j++){var tr=cyl(head,c,.14-j*.015,.28,0,ty,tz);tr.rotation.x=ta;ty-=.24*cos(ta);tz+=.24*sin(ta);ta-=.12;}eyes(head,.25,.62,.22,.05);
  if(o.saddle){box(body,0xc42a1a,1.1,.1,1.2,0,by*.95,0);fru(body,0xe8b430,.4,.5,.4,0,by+.2,0);}}
 else if(k==='dog'){sph(head,c,.2,.2,.22,0,.12,.1);sph(head,dark(c,1.1),.11,.1,.16,0,.06,.3);sph(head,0x111111,.04,.03,.03,0,.08,.46);eyes(head,.2,.22,.08,.03,0xe8d05a);mk(GK,c,head,.06,.16,.04,-.1,.32,.05);mk(GK,c,head,.06,.16,.04,.1,.32,.05);}
 else if(k==='deer'){var dn=fru(head,c,.1,.15,.6,0,.25,0);dn.rotation.x=.4;sph(head,c,.14,.14,.26,0,.55,.2);eyes(head,.6,.3,.11,.03);for(var s4=-1;s4<=1;s4+=2){stick(head,0xd9c08a,.02,[s4*.08,.65,.1],[s4*.25,1.05,0]);stick(head,0xd9c08a,.015,[s4*.17,.85,.06],[s4*.35,.95,.15]);}for(var sp2=0;sp2<6;sp2++)sph(body,0xf4ecd8,.06,.06,.04,rr(-.3,.3),rr(0,.3),rr(-.5,.5)).position.x=(sp2%2?1:-1)*bx*.9;}
 else if(k==='rabbit'){sph(head,c,.16,.15,.17,0,.1,.05);sph(head,c,.04,.18,.03,-.06,.35,-.02);sph(head,c,.04,.18,.03,.06,.35,-.02);eyes(head,.13,.15,.08,.025,0xd02a3a);}
 else if(k==='turtle'){sph(head,0x7a8a52,.25,.22,.3,0,.0,.2);eyes(head,.08,.38,.13,.04);}
 else if(k==='tiger'){mk(GS,MT(c,'tiger'),head,.28,.26,.28,0,.12,.15);sph(head,0xf6efe0,.15,.1,.12,0,.04,.38);eyes(head,.22,.38,.1,.04,0xe6d14a);}
 if(k!=='turtle'&&k!=='elephant'){var tl=dyn(grp(body,0,by*.3,-bl*(k==='rabbit'?.28:k==='dog'?.55:.95)));if(k==='lion'||k==='horse'||k==='ox'||k==='tiger'){stick(tl,k==='horse'?(o.mane||dark(c,.75)):c,.05,[0,0,0],[0,-.6,-.3]);if(k!=='horse')sph(tl,o.mane||dark(c,.7),.09,.12,.09,0,-.62,-.3);}else sph(tl,c,.08,.08,.08,0,0,0);legs.push(tl);}
 var A={g:root,body:body,head:head,legs:legs,quad:true,kind:k,act:o.act||'idle',ph:rnd()*10,x:o.x,z:o.z,y0:y0,s:s,name:o.name,desc:o.desc,ht:(k==='elephant'?3.4:2.2)*s,place:o.place,hh:body.position.y,sp:o.sp||1,extra:[]};
 if(o.path){A.path=o.path;A.u=o.u||0;A.v=o.v||1.2;A.loop=o.loop!==false;}if(o.circle)A.circle=o.circle;
 if(o.rider){o.rider.y=0;var rd=figure(body,o.rider);rd.g.position.set(0,by*.2+.05,0);rd.act='ride';rd.ridden=true;rd.x=o.x;rd.z=o.z;A.rider=rd;}
 bakeTree(root);actors.push(A);return A;}
function poseQ(a,t){if(a.beast)return poseB(a,t);if(a.roc)return poseR(a,t);if(a.spider)return poseS(a,t);if(a.fish)return poseF(a,t);var f=t*a.sp+a.ph,L=a.legs,i,jy=0;a.body.rotation.set(0,0,0);a.head.rotation.set(0,0,0);a.body.position.y=a.hh;
 if(a.act==='walk'){var w=f*(a.kind==='elephant'?3:a.kind==='turtle'?2:5);L[0].rotation.x=sin(w)*.45;L[3].rotation.x=sin(w)*.45;L[1].rotation.x=-sin(w)*.45;L[2].rotation.x=-sin(w)*.45;a.body.position.y=a.hh+abs(sin(w))*.04;a.head.rotation.x=sin(w*2)*.05;}
 else if(a.act==='hop'){jy=abs(sin(f*4))*.5;L[0].rotation.x=L[1].rotation.x=-.5*abs(sin(f*4));}
 else if(a.act==='run'){var w3=f*9;L[0].rotation.x=L[1].rotation.x=sin(w3)*.8;L[2].rotation.x=L[3].rotation.x=-sin(w3)*.8;jy=abs(sin(w3))*.25;}
 else{for(i=0;i<4;i++)L[i].rotation.x=0;a.head.rotation.y=sin(f*.4)*.4;a.head.rotation.x=sin(f*.9)*.08-.05;a.body.position.y=a.hh+sin(f*1.5)*.01;}
 if(L[4])L[4].rotation.z=sin(f*3)*.4;a.jy=jy;}
/* ---- 龙：一节节身子沿一条起伏的曲线游动 ---- */
var dragons=[];
function dragon(p,o){var g=grp(p,0,0,0),n=o.n||26,segs=[],c=o.c||0xf0f0f0,c2=o.c2||0xe8c060;for(var i=0;i<n;i++){var t=i/(n-1),r=(o.r||.9)*(1-t*.75)*(i<2?.9:1),m=grp(g,0,0,0);mk(GS,i%2?c:dark(c,.94),m,r,r*.9,r*1.3,0,0,0);
  mk(GK,c2,m,r*.25,r*.9,r*.25,0,r*.9,0);if(i===5||i===15){for(var s=-1;s<=1;s+=2){stick(m,c,r*.18,[s*r*.6,-r*.4,0],[s*r*1.4,-r*1.4,r*.3]);for(var k=-1;k<=1;k++)mk(GK,c2,m,r*.08,r*.4,r*.08,s*r*1.4+k*r*.12,-r*1.55,r*.4).rotation.x=PI;}}
  segs.push(m);}
 var h=segs[0];var hr=(o.r||.9)*1.2;sph(h,c,hr*.9,hr*.75,hr*1.3,0,.1,hr*.7);sph(h,dark(c,.95),hr*.6,hr*.4,hr*.7,0,-.15,hr*1.6);eyes(h,hr*.55,hr*1.3,hr*.45,hr*.18,0xf8e060);eyes(h,hr*.56,hr*1.42,hr*.45,hr*.08,0x111111);
 for(var s2=-1;s2<=1;s2+=2){stick(h,c2,hr*.08,[s2*hr*.3,hr*.6,hr*.3],[s2*hr*.9,hr*1.6,-hr*.6]);stick(h,c2,hr*.06,[s2*hr*.6,hr*1.1,-hr*.1],[s2*hr*1.2,hr*1.2,hr*.3]);stick(h,o.wh||0x2a3a5a,hr*.03,[s2*hr*.4,-hr*.1,hr*2],[s2*hr*1.8,-hr*.5,hr*2.6]);}
 box(h,0xb02a1a,hr*.8,hr*.12,hr*.5,0,-.4*hr,hr*1.9);mk(GK,0xffffff,h,hr*.1,hr*.3,hr*.1,-hr*.25,-.45*hr,hr*2.05).rotation.x=PI;mk(GK,0xffffff,h,hr*.1,hr*.3,hr*.1,hr*.25,-.45*hr,hr*2.05).rotation.x=PI;
 if(o.pearl){glow(h,0,-hr*.2,hr*3.2,hr*3,0xfff0b0);sph(h,0xfffbe8,hr*.35,hr*.35,hr*.35,0,-hr*.2,hr*3.2);}
 segs.forEach(function(sg){bakeC(sg);});var D={g:g,segs:segs,f:o.f,sp:o.sp||1,lag:o.lag||.035,name:o.name,desc:o.desc,place:o.place,ht:3};dragons.push(D);return D;}
function poseD(d,t){var v=new T.Vector3(),w=new T.Vector3();for(var i=0;i<d.segs.length;i++){var u=t*d.sp-i*d.lag;d.f(u,v);d.f(u+.01,w);var s=d.segs[i];s.position.copy(v);s.lookAt(w);}}
/* ---- 蜘蛛 ---- */
function spider(p,x,y,z,s,c){var g=grp(p,x,y,z);sph(g,c||0x2a2a2a,.5*s,.4*s,.6*s,0,0,-.4*s);sph(g,c||0x2a2a2a,.3*s,.25*s,.3*s,0,0,.25*s);sph(g,0xd83a2a,.15*s,.08*s,.15*s,0,.35*s,-.4*s);for(var i=0;i<4;i++)for(var sd=-1;sd<=1;sd+=2){var a=(i-1.5)*.4;stick(g,c||0x2a2a2a,.04*s,[0,0,.1*s],[sd*.8*s,.3*s,(.1+sin(a)*.6)*s]);stick(g,c||0x2a2a2a,.035*s,[sd*.8*s,.3*s,(.1+sin(a)*.6)*s],[sd*1.2*s,-.4*s,(.1+sin(a)*.9)*s]);}return g;}
