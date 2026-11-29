// ============ 人物部件 ============
function skirtGeo(rt,rb,len,pl=9,amp=.07,zs=.8){return geo(`sk${rt}|${rb}|${len}|${pl}|${amp}|${zs}`,()=>{const g=new THREE.CylinderGeometry(rt,rb,len,40,6,true),p=g.attributes.position;
 for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),t=.5-y/len,a=Math.atan2(z,x),k=1+amp*t*Math.sin(a*pl)+amp*.6*t*Math.sin(a*pl*2.3+1);p.setXYZ(i,x*k,y-len/2,z*k*zs)}g.computeVertexNormals();return g})}
function sleeveGeo(len,rt,rb){return geo(`sl${len}|${rt}|${rb}`,()=>{const g=new THREE.CylinderGeometry(rt,rb,len,16,5,true),p=g.attributes.position;
 for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),t=.5-y/len,a=Math.atan2(z,x);p.setXYZ(i,x*(1+.07*t*Math.sin(a*6)),y-len/2-(z<0?t*t*.1:0),z*(1+t*1.5)-t*rb*1.2)}g.computeVertexNormals();return g})}
const capG=new THREE.SphereGeometry(1,16,8,0,PI*2,0,PI*.56);
function cap(m,r,x,y,z,rx=-.45,sx=1,sy=1,sz=1){const o=new THREE.Mesh(capG,m);o.position.set(x,y,z);o.rotation.x=rx;o.scale.set(r*sx,r*sy,r*sz);return sh(o)}
function hand(skin,side){const g=G('');g.add(S(skin,.046,0,-.045,0,.85,1.1,.5));
 for(let i=0;i<4;i++){const x=-.028+i*.0185;g.add(C(skin,.0098,.009,.05,x,-.105,.012,-.5,0,0,6));g.add(C(skin,.009,.007,.042,x,-.136,.04,-1.35,0,0,6))}
 g.add(C(skin,.0115,.009,.05,-side*.046,-.06,.022,-.7,0,-side*.6,6));return g}
function face(h,o={}){const ex=o.ex??.062,ey=o.ey??.022,ez=o.ez??.138,es=o.es??1,ink=M(INK),wh=M(o.eyeW??0xfffdf5);
 for(const s of[-1,1]){h.add(S(wh,.03*es,s*ex,ey,ez,1.25,.74,.5));h.add(S(o.glow?MB(o.iris??0xffc400):M(o.iris??0x3a2414),.018*es,s*ex,ey,ez+.011*es,1,1,.5));h.add(S(o.glow?MB(o.pupil??0x7a1000):ink,.009*es,s*ex,ey,ez+.02*es,1,1,.5));
  h.add(B(ink,.075*es,.009*es,.012,s*ex,ey+.021*es,ez+.006,0,0,s*(o.lid??-.08)));
  if(o.brow!==0)h.add(B(M(o.browC??INK),.08*es,.017*es*(o.browW??1),.022,s*(ex+.006),ey+.058*es,ez+.002,0,0,s*(o.angry??-.12)))}}
function fangs(h,y,z,w=.04,l=.05,up=false){const m=M(0xfffbe8);for(const s of[-1,1])h.add(C(m,up?0.001:.012,up?.012:0.001,l,s*w,y,z,0,0,0,6))}
function horns(h,type,c=0x2a2622,s=1){const m=M(c,'bark');
 if(type==='bull')for(const d of[-1,1])h.add(TB(m,[[d*.1*s,.1*s,0],[d*.24*s,.16*s,.0],[d*.3*s,.3*s,.03],[d*.24*s,.42*s,.06]],.04*s,10,7,.85));
 if(type==='demon')for(const d of[-1,1])h.add(TB(m,[[d*.08*s,.12*s,.04],[d*.12*s,.22*s,.06],[d*.1*s,.3*s,.1]],.028*s,6,6,.9));
 if(type==='goat')for(const d of[-1,1])h.add(TB(m,[[d*.07*s,.13*s,0],[d*.1*s,.26*s,-.06],[d*.16*s,.3*s,-.16],[d*.2*s,.22*s,-.22]],.028*s,10,6,.8));
 if(type==='deer')for(const d of[-1,1]){h.add(TB(m,[[d*.07*s,.13*s,0],[d*.12*s,.3*s,-.03],[d*.2*s,.46*s,-.05]],.017*s,8,5,.6));h.add(TB(m,[[d*.11*s,.27*s,-.02],[d*.07*s,.38*s,.05]],.012*s,4,5,.6));h.add(TB(m,[[d*.16*s,.38*s,-.04],[d*.25*s,.42*s,.03]],.012*s,4,5,.6))}
 if(type==='rhino')h.add(TB(m,[[0,.08*s,.2*s],[0,.2*s,.26*s],[0,.36*s,.22*s]],.045*s,8,7,.9));
 if(type==='dragon')for(const d of[-1,1]){h.add(TB(m,[[d*.07*s,.12*s,-.02],[d*.1*s,.26*s,-.1],[d*.16*s,.36*s,-.2]],.02*s,8,5,.6));h.add(TB(m,[[d*.09*s,.24*s,-.08],[d*.05*s,.32*s,-.16]],.013*s,4,5,.6))}}
// 帽冠
function hat(h,type,o={}){const gold=M(GOLD),ink=M(INK);
 switch(type){
 case'pilu':{ // 毗卢帽
  h.add(C(gold,.172,.168,.05,0,.085,0,0,0,0,16));h.add(S(M(RED,'kasaya@1'),.15,0,.14,0,1,.9,1));
  for(let i=0;i<5;i++){const a=(i-2)*.62,x=Math.sin(a)*.15,z=Math.cos(a)*.15;const p=G('',x,.2,z);p.rotation.set(-.22,a,0,'YXZ');p.add(sc(S(gold,.07,0,0,0),1,1.55,.16),sc(S(M(RED,'kasaya@1'),.057,0,-.002,.008),1,1.5,.16),sc(S(gold,.02,0,0,.02),1,1.3,.5),C(gold,.001,.03,.06,0,.12,0,0,0,0,4));h.add(p)}
  for(let i=0;i<3;i++){const a=PI+(i-1)*.7;const p=G('',Math.sin(a)*.15,.19,Math.cos(a)*.15);p.rotation.set(-.2,a,0,'YXZ');p.add(sc(S(gold,.065,0,0,0),1,1.4,.16),sc(S(M(RED),.052,0,0,.008),1,1.35,.16));h.add(p)}
  for(const s of[-1,1]){h.add(B(M(RED,'kasaya@1'),.07,.3,.012,s*.17,-.1,-.01,0,0,s*.07));h.add(B(gold,.074,.02,.014,s*.18,-.25,-.01))}break}
 case'band':{h.add(TR(gold,.166,.013,0,.07,0,PI/2));for(const s of[-1,1])h.add(TR(gold,.028,.009,s*.03,.085,.165,0,0,s>0?-.4:PI+.4,PI*1.5))}break;
 case'phoenix':{h.add(C(gold,.13,.17,.09,0,.14,0,0,0,0,12));h.add(S(M(RED),.035,0,.16,.14));h.add(S(gold,.06,0,.22,0));for(const s of[-1,1]){h.add(TB(M(0xb5452a,'fur'),[[s*.08,.2,0],[s*.3,.55,-.1],[s*.5,.95,-.35],[s*.55,1.05,-.7]],.016,14,5,.5));h.add(sc(S(gold,.05,s*.14,.17,.05),.4,1.3,1))}}break;
 case'guanyin':{h.add(S(M(INK),.085,0,.2,-.02,1,1.25,1));h.add(cap(M(WHITE,'cloth'),.21,0,.03,-.025,-.5,1,1.55,1.05));
  h.add(sc(LA(M2(WHITE,'cloth'),[[.19,.02],[.22,-.2],[.27,-.5],[.3,-.8]],10,0,0,-.09),1,1,.45));
  h.add(C(gold,.05,.075,.07,0,.19,.09,-.25,0,0,8));h.add(S(M(RED),.022,0,.2,.14));h.add(S(M(RED),.012,0,.085,.158))}break;
 case'mian':{h.add(C(gold,.12,.16,.1,0,.15,0,0,0,0,12));h.add(B(M(0x2a2320),.3,.02,.5,0,.22,0,.1));for(const z of[-.24,.24])for(let i=0;i<7;i++){const x=-.12+i*.04;h.add(C(M(i%2?0xd04030:0x3a7a5a),.008,.008,.13,x,.15+(z>0?-.03:.02),z,0,0,0,4))}h.add(C(gold,.012,.012,.42,0,.17,0,0,0,PI/2,5))}break;
 case'helmet':{const c=o.hatC??0x4a4e55;if(o.head==='beast'){const fm=M(o.c??0x333,'fur');for(const s of[-1,1]){h.add(S(fm,.075,s*.2,.2,-.02));h.add(S(M(0x1a1412),.04,s*.2,.2,.03,1,1,.5))}}h.add(cap(M(c,'scale@2'),.19,0,.02,0,-.2,1,1.05,1));h.add(C(M(c),.19,.2,.03,0,.03,0,-.2,0,0,14));h.add(C(gold,.02,.035,.1,0,.24,-.03));h.add(S(M(o.plume??RED,'fur'),.07,0,.34,-.05,.8,1.3,.8));
  for(const s of[-1,1])h.add(sc(S(M(c,'scale@2'),.09,s*.165,-.06,-.02),.3,1.2,1));h.add(sc(S(M(c,'scale@2'),.13,0,-.06,-.14),1.2,1.1,.4))}break;
 case'crown':{h.add(S(M(INK),.07,0,.2,-.02));h.add(C(gold,.075,.06,.09,0,.2,-.02,0,0,0,8));h.add(C(gold,.006,.006,.3,0,.2,-.02,0,0,PI/2,5));h.add(S(M(RED),.018,0,.2,.05))}break;
 case'dao':{h.add(S(M(o.hair??INK),.06,0,.21,-.02));h.add(C(M(0x355a8a),.06,.07,.07,0,.21,-.02,0,0,0,8));h.add(C(gold,.006,.006,.26,0,.22,-.02,0,0,PI/2,5))}break;
 case'king':{h.add(C(gold,.19,.165,.1,0,.14,0,0,0,0,14,true));for(let i=0;i<8;i++){const a=i*PI/4;h.add(C(gold,.001,.03,.09,Math.sin(a)*.18,.23,Math.cos(a)*.18,0,0,0,4))}h.add(S(M(RED),.025,0,.14,.18))}break;
 case'gauze':{h.add(C(M(0x1f1c1c),.15,.165,.1,0,.14,-.01,0,0,0,12));h.add(B(M(0x1f1c1c),.14,.12,.1,0,.22,-.07));for(const s of[-1,1])h.add(sc(S(M(0x1f1c1c),.11,s*.26,.12,-.08),1.3,.28,.12))}break;
 case'monk':{h.add(cap(M(o.hatC??0x55504a,'cloth'),.172,0,.02,0,-.25,1,1,1))}break;
 case'sha':{h.add(TR(gold,.168,.014,0,.06,0,PI/2));h.add(TR(gold,.035,.01,0,.09,.16,0,0,0,PI))}break;
 case'hood':{h.add(cap(M(o.hatC??0x6a5a4a,'cloth'),.19,0,.01,-.02,-.35,1,1.1,1.1))}break;
 case'straw':{h.add(C(M(0xcdb878,'thatch'),.03,.32,.12,0,.2,0,0,0,0,14))}break;
 case'tall':{h.add(C(M(o.hatC??WHITE),.06,.11,.34,0,.3,0,0,0,0,8));h.add(C(M(o.hatC??WHITE),.13,.13,.03,0,.14,0,0,0,0,10))}break;
 case'soldier':{const c=o.hatC??0xb9a25a;h.add(cap(M(c),.18,0,.03,0,-.2));h.add(C(M(RED),.004,.03,.12,0,.25,-.03))}break;
 case'flower':{h.add(S(M(INK),.07,0,.19,-.03,1.2,.9,1));for(let i=0;i<5;i++){const a=(i-2)*.5;h.add(S(M(i%2?0xe48a9a:GOLD),.022,Math.sin(a)*.12,.17,Math.cos(a)*.12))}h.add(C(gold,.004,.004,.24,0,.2,-.03,0,0,1.2,4))}break;
 case'queen':{h.add(S(M(INK),.08,0,.2,-.03,1.3,1,1));h.add(C(gold,.17,.15,.07,0,.13,0,0,0,0,12,true));for(let i=0;i<7;i++){const a=(i-3)*.42;h.add(sc(S(gold,.035,Math.sin(a)*.16,.22,Math.cos(a)*.16),.9,1.5,.3));h.add(S(M(i%2?RED:0x3a8a7a),.012,Math.sin(a)*.17,.22,Math.cos(a)*.17))}for(const s of[-1,1])for(let i=0;i<3;i++)h.add(S(gold,.012,s*.17,.06-i*.035,.06))}break;
 case'curls':{const m=M(o.hair??0x26324f);h.add(cap(m,.17,0,.01,-.01,-.3,1,1.05,1));for(let j=0;j<5;j++){const n=11-j*2,rr=.165*Math.cos(j*.3),y=.03+.165*Math.sin(j*.3);for(let i=0;i<n;i++){const a=i/n*PI*2+j*.4;if(j<2&&Math.cos(a)>.55)continue;h.add(S(m,.03,Math.sin(a)*rr,y,Math.cos(a)*rr-.01))}}h.add(S(m,.065,0,.2,-.02));h.add(S(M(RED),.014,0,.24,.03));h.add(S(M(RED),.012,0,.085,.158))}break;
 }}
function hair(h,type,c=INK){const m=M(c,'fur');if(type==='bun'){h.add(cap(m,.17,0,.012,-.012,-.42));h.add(S(m,.06,0,.2,-.03))}
 if(type==='long'){h.add(cap(m,.172,0,.012,-.012,-.42));h.add(S(m,.13,0,-.14,-.11,1.1,1.8,.5));h.add(S(m,.07,0,.19,-.04,1.2,.8,1));for(const s of[-1,1])h.add(S(m,.03,s*.14,-.14,.03,.8,3.2,.8))}
 if(type==='wild'){h.add(cap(m,.18,0,.012,-.012,-.42));for(let i=0;i<12;i++){const a=i/12*PI*2;h.add(C(m,.001,.045,.2,Math.sin(a)*.16,.1+R(.08),Math.cos(a)*.14-.04,Math.cos(a)*.9,0,-Math.sin(a)*.9,5))}}
 if(type==='short')h.add(cap(m,.168,0,.012,-.012,-.42));
 if(type==='kid'){for(const s of[-1,1])h.add(S(m,.05,s*.1,.17,0));h.add(sc(S(m,.06,0,.13,.1),1,.5,.6))}}
function beard(h,type,c=INK){const m=M(c,'fur');
 if(type==='long'){h.add(sc(C(m,.07,.005,.34,0,-.3,.11,.12,0,0,8),1,1,.5));for(const s of[-1,1])h.add(TB(m,[[s*.03,-.07,.16],[s*.09,-.11,.15],[s*.11,-.24,.13]],.012,6,5,.6))}
 if(type==='three'){for(const s of[-1,0,1])h.add(TB(m,[[s*.06,-.1,.13],[s*.07,-.24,.14],[s*.065,-.4,.12]],.014,6,5,.7))}
 if(type==='curly'){for(let i=0;i<14;i++){const a=(i/13-.5)*2.6;h.add(S(m,.036,Math.sin(a)*.13,-.1-Math.cos(a)*.05,Math.cos(a)*.1+.02))}for(let i=0;i<6;i++)h.add(S(m,.034,R(-.06,.06),-.2+R(-.03,.03),.1))}
 if(type==='short'){h.add(sc(S(m,.09,0,-.13,.08),1.1,.8,.7))}}
// ---------- 头 ----------
function headHuman(h,o){const sk=M(o.skin??0xf0d0aa);
 h.add(S(sk,.16,0,0,0,1,1.14,1.02));h.add(S(sk,.115,0,-.085,.03,1,.95,1));
 for(const s of[-1,1]){h.add(S(sk,.048,s*.158,-.01-(o.longEar?.03:0),0,.4,1+(o.longEar?.9:0),.8));h.add(S(M(0xd9a98a),.022,s*.165,-.005,.012,.3,1.1,.7))}
 h.add(S(sk,.028,0,-.03,.165,.85,1.25,1));for(const s of[-1,1])h.add(S(sk,.014,s*.018,-.05,.163));
 face(h,{iris:o.iris,glow:o.glow,angry:o.angry,lid:o.lid,browC:o.browC??o.hair??INK,browW:o.browW,es:o.es});
 h.add(B(M(o.lip??0xa84a3a),.058,.014,.012,0,-.1,.148));h.add(B(M(INK),.05,.004,.014,0,-.1,.15));
 if(o.fang)fangs(h,-.12,.14,.03,.045);
 if(o.blush)for(const s of[-1,1])h.add(S(M(0xf0a9a0),.03,s*.09,-.045,.125,1,.7,.3));
 if(o.wrinkle)for(const s of[-1,1]){h.add(B(M(0xb89a7a),.05,.005,.01,s*.05,.105,.13));h.add(B(M(0xb89a7a),.004,.05,.01,s*.1,-.06,.13,0,0,s*.3))}
 if(o.hairT)hair(h,o.hairT,o.hair??INK);if(o.hat)hat(h,o.hat,o);if(o.beard)beard(h,o.beard,o.beardC??o.hair??INK);
 if(o.horn)horns(h,o.horn,o.hornC);
 if(o.third)h.add(sc(S(MB(0xffd040),.02,0,.085,.16),.7,1.4,.4))}
function headMonkey(h,o){const fur=M(o.fur??0xb0763a,'fur'),fc=M(0xf3b9a0),mz=M(0xf7d7c0);
 h.add(S(fur,.168,0,0,0,1,1.1,1));
 for(const s of[-1,1]){h.add(S(fc,.08,s*.048,.04,.1,1,1.08,.62));h.add(S(M(0xc8402e),.04,s*.05,.03,.137,1.25,.85,.4));h.add(S(fur,.07,s*.125,-.07,.03,.75,1.3,.95));h.add(S(fc,.055,s*.175,.01,-.01,.35,1.15,.95));h.add(S(M(0xd98a78),.03,s*.185,.01,0,.3,1,.8));h.add(S(fur,.05,s*.055,.092,.128,1.35,.42,.7))}
 h.add(S(fc,.09,0,-.05,.098,1,1,.62));h.add(S(mz,.072,0,-.07,.135,1.1,.78,.72));
 h.add(S(fc,.02,0,-.035,.19,1.2,.8,.8));for(const s of[-1,1])h.add(S(M(INK),.007,s*.011,-.04,.205));
 h.add(B(M(0x7a2a20),.085,.01,.012,0,-.09,.193));for(const s of[-1,1])h.add(B(M(0x7a2a20),.02,.008,.012,s*.047,-.084,.186,0,0,s*.6));
 face(h,{ex:.05,ey:.03,ez:.152,iris:0xffc928,pupil:0x5a1000,glow:true,brow:0,es:1.05,lid:.12,eyeW:0xfff3c0});
 h.add(S(fur,.05,0,.17,.02,1.2,.7,1));
 if(o.hat)hat(h,o.hat,o)}
function headPig(h,o){const sk=M(o.skin??0xe9b5a6),dk=M(0x6a4038);
 h.add(S(sk,.19,0,0,0,1.05,1.05,1));h.add(S(sk,.15,0,-.1,.04,1.2,.8,1));
 h.add(C(sk,.075,.085,.12,0,-.04,.2,PI/2,0,0,12));h.add(C(M(0xd9968a),.078,.078,.012,0,-.04,.262,PI/2,0,0,12));for(const s of[-1,1]){h.add(S(dk,.018,s*.03,-.04,.265,1,1.3,.5));
  const e=G('',s*.17,.1,.02);e.rotation.set(.5,0,s*-.9);e.add(sc(S(sk,.12,0,-.08,0),.8,1.2,.18),sc(S(M(0xd9968a),.08,0,-.08,.012),.7,1.1,.12));h.add(e);
  h.add(C(M(0xfffbe8),.001,.014,.05,s*.07,-.1,.2,-.3,0,0,6))}
 face(h,{ex:.075,ey:.06,ez:.158,es:.85,angry:.18,browW:1.6});
 h.add(B(M(0x8a3a30),.1,.014,.02,0,-.12,.17));h.add(S(M(INK,'fur'),.1,0,.16,-.03,1.3,.5,1.1));
 h.add(TR(M(GOLD),.185,.012,0,.1,0,PI/2+.15))}
// 兽头：熊、虎、狮、牛、象、狼、鼠、兔、鹿、羊、犀……
function headBeast(h,o){const c=o.c??0x5a4a3a,m=M(c,o.tx??'fur'),s=o.s??1,sn=o.snout??.5,dk=M(o.noseC??INK);
 h.add(S(m,.18*s,0,0,0,1.05,1,1));
 const sz=.18*s+sn*.12*s;h.add(S(o.muzzleC!==undefined?M(o.muzzleC,'fur'):m,.1*s,0,-.05*s,sz-.06*s,1.05,.8,.6+sn));
 h.add(S(dk,.03*s,0,-.02*s,sz+.02*s+sn*.04*s,1.3,.8,.8));
 if(!o.shut){h.add(S(M(0x7a1a14),.075*s,0,-.115*s,sz-.07*s,1,.45,.6+sn));fangs(h,-.105*s,sz-.02*s+sn*.03,.045*s,.07*s*(o.fang??1));fangs(h,-.13*s,sz-.03*s+sn*.02,.03*s,.045*s,true)}
 const et=o.ear??'round';for(const d of[-1,1]){
  if(et==='round'){h.add(S(m,.06*s,d*.14*s,.15*s,-.01));h.add(S(M(0x2a1a14),.035*s,d*.14*s,.15*s,.015,1,1,.5))}
  if(et==='point'){h.add(C(m,.001,.055*s,.15*s,d*.12*s,.2*s,-.02,0,0,-d*.3,6));h.add(C(M(0xe0a9a0),.001,.03*s,.09*s,d*.12*s,.19*s,0,0,0,-d*.3,6))}
  if(et==='long'){h.add(sc(S(m,.05*s,d*.07*s,.34*s,-.04),.7,3.4,.4));h.add(sc(S(M(0xf0b0b0),.03*s,d*.07*s,.34*s,-.03),.6,3,.3))}
  if(et==='flap'){const e=G('',d*.17*s,.05*s,-.02);e.rotation.set(0,d*.5,0);e.add(sc(S(m,.2*s,d*.1*s,-.05*s,0),.8,1.15,.1));h.add(e)}
  if(et==='side'){h.add(sc(S(m,.07*s,d*.2*s,.06*s,-.02),1.2,.6,.3))}
  if(o.cheek)h.add(S(o.cheekC!==undefined?M(o.cheekC,'fur'):m,.08*s,d*.14*s,-.08*s,.03,.8,1.2,.8));
  if(o.whisk)for(let i=0;i<3;i++)h.add(C(M(0xf4f0e0),.003,.003,.2*s,d*(.12*s+.08*s),-.05*s-i*.02,sz-.02,0,0,PI/2+d*(i-1)*.25,4))}
 face(h,{ex:(o.ex??.075)*s,ey:.05*s,ez:.155*s,es:(o.es??1.15)*s,iris:o.iris??0xffd21f,pupil:0x300,glow:o.glow!==false,angry:o.angry??.42,browC:o.browC??INK,browW:1.7,lid:.25});
 if(o.mane){const mm=M(o.mane,'fur');for(let i=0;i<16;i++){const a=i/16*PI*2;h.add(S(mm,.085*s,Math.sin(a)*.2*s,Math.cos(a)*.2*s,-.05*s,1,1,1))}h.add(S(mm,.2*s,0,0,-.1*s))}
 if(o.horn)horns(h,o.horn,o.hornC,s);
 if(o.trunk){h.add(TB(m,[[0,-.03*s,sz],[0,-.14*s,sz+.12*s],[0,-.36*s,sz+.14*s],[0,-.52*s,sz+.08*s],[0,-.6*s,sz+.16*s]],.05*s,12,7,.5));for(const d of[-1,1])h.add(TB(M(0xfffbe8),[[d*.07*s,-.09*s,sz-.03*s],[d*.1*s,-.22*s,sz+.1*s],[d*.1*s,-.24*s,sz+.3*s]],.02*s,8,6,.8))}
 if(o.king)h.add(B(M(INK),.1*s,.012,.01,0,.13*s,.17*s)),h.add(B(M(INK),.012,.08*s,.01,0,.13*s,.17*s)),h.add(B(M(INK),.07*s,.012,.01,0,.165*s,.165*s)),h.add(B(M(INK),.07*s,.012,.01,0,.095*s,.172*s));
 if(o.ring)h.add(TR(M(GOLD),.03*s,.008,0,-.05*s,sz+.07*s,0,0,0));
 if(o.hat)hat(h,o.hat,o);if(o.beard)beard(h,o.beard,o.beardC??c)}
function headBird(h,o){const m=M(o.c??0xc9a23a,'fur');h.add(S(m,.16,0,0,0,1,1.05,1.05));h.add(C(M(o.beak??0xe0a020),.001,.06,.2,0,-.04,.2,PI/2+.25,0,0,6));h.add(C(M(0xb07a10),.001,.04,.1,0,-.085,.17,PI/2-.2,0,0,6));
 face(h,{ex:.085,ey:.04,ez:.125,iris:0xffe030,glow:true,angry:.5,es:1.1,browC:o.c2??0x3a2a10,browW:1.8});
 if(o.comb){for(let i=0;i<4;i++)h.add(S(M(RED),.04,0,.17+Math.sin(i)*.01,.09-i*.05,.4,1,1));h.add(S(M(RED),.035,0,-.14,.12,.5,1.4,.6))}
 else for(let i=0;i<5;i++)h.add(C(m,.001,.03,.16,(i-2)*.03,.18,-.06-Math.abs(i-2)*.01,-.5,0,-(i-2)*.2,5))}
function headSkull(h){const m=M(0xf4efdd,'bone');h.add(S(m,.155,0,.01,0,1,1.1,1.05));h.add(B(m,.14,.09,.12,0,-.11,.05));for(const s of[-1,1]){h.add(S(M(INK),.04,s*.06,.02,.125,1,1.1,.5));h.add(S(MB(0x6cf0a0),.012,s*.06,.02,.14))}
 h.add(S(M(INK),.018,0,-.045,.15,1,1.5,.5));for(let i=0;i<6;i++)h.add(B(M(INK),.004,.045,.01,-.05+i*.02,-.125,.112));h.add(B(M(INK),.12,.006,.01,0,-.12,.113))}
function headDragon(h,o){const c=o.c??0x3a7a6a,m=M(c,'scale@2'),s=o.s??1;h.add(S(m,.17*s,0,0,0,1,.95,1.1));h.add(S(m,.11*s,0,-.04*s,.2*s,1.05,.8,1.5));h.add(S(M(0x7a1a14),.08*s,0,-.11*s,.2*s,1,.4,1.5));h.add(S(m,.09*s,0,-.15*s,.17*s,.95,.4,1.5));
 fangs(h,-.105*s,.3*s,.05*s,.06*s);for(const d of[-1,1]){h.add(S(M(INK),.014*s,d*.04*s,-.01*s,.36*s));h.add(TB(M(o.whC??0xf2e6c0),[[d*.07*s,-.04*s,.32*s],[d*.25*s,.02*s,.4*s],[d*.4*s,-.1*s,.3*s],[d*.5*s,-.02*s,.2*s]],.01*s,10,4,.5));h.add(sc(S(M(o.maneC??0xcfe0d0,'fur'),.07*s,d*.16*s,-.02*s,-.06*s),.6,1.3,1.3))}
 face(h,{ex:.085*s,ey:.06*s,ez:.13*s,es:1.2*s,iris:0xffd21f,glow:true,angry:.45,browC:o.maneC??0xcfe0d0,browW:2.2});
 horns(h,'dragon',o.hornC??0xd8c9a0,s);h.add(sc(S(M(o.maneC??0xcfe0d0,'fur'),.1*s,0,-.19*s,.1*s),.9,1,.8));if(o.hat)hat(h,o.hat,o)}
const HEADS={human:headHuman,monkey:headMonkey,pig:headPig,beast:headBeast,bird:headBird,skull:headSkull,dragon:headDragon};

// ---------- 兵器、道具（沿+Y，握点在原点） ----------
function weapon(t,o={}){const g=G(''),gold=M(GOLD),iron=M(0x8a8f96),dark=M(0x3a2c22,'wood'),red=M(RED);
 const shaft=(l,c,r=.016,y0=-.55)=>g.add(C(c||dark,r,r,l,0,y0+l/2,0,0,0,0,8));
 switch(t){
 case'jingu':g.add(C(M(0x8a1f18),.022,.022,1.5,0,.3,0,0,0,0,8));for(const y of[-.4,1])g.add(C(gold,.03,.03,.14,0,y,0,0,0,0,8));for(const y of[-.31,.91])g.add(C(gold,.033,.033,.02,0,y,0,0,0,0,8));break;
 case'xizhang':shaft(1.85,gold,.014,-.85);g.add(TR(gold,.1,.014,0,1.12,0));g.add(C(gold,.001,.03,.1,0,1.27,0,0,0,0,6));g.add(S(gold,.03,0,1.0,0));for(let i=0;i<9;i++){const a=i/9*PI*2;g.add(TR(gold,.028,.006,Math.cos(a)*.1,1.12+Math.sin(a)*.1-.03,(i%2?.012:-.012),0,PI/2*(i%2),0))}break;
 case'rake':shaft(1.7,dark,.02,-.6);g.add(B(iron,.46,.07,.06,0,1.1,0));for(let i=0;i<9;i++)g.add(C(M(0xd0d4da),.001,.014,.2,-.2+i*.05,1.1,.12,PI/2,0,0,6));g.add(C(gold,.03,.03,.08,0,1.02,0));break;
 case'spade':shaft(1.9,dark,.018,-.8);g.add(sc(TR(M(0xd0d4da),.13,.022,0,1.2,0,0,0,PI,PI),1,1,.5));g.add(sc(C(M(0xd0d4da),.11,.05,.16,0,-.86,0),1,1,.2));for(const y of[1.02,-.74])g.add(TR(gold,.035,.008,0,y,0,PI/2));break;
 case'spear':shaft(2.0,M(0x1f1c1c),.017,-.8);g.add(sc(C(M(0xd0d4da),.001,.045,.26,0,1.33,0,0,0,0,4),1,1,.4));g.add(S(M(o.tassel??0x111111,'fur'),.07,0,1.14,0,1,1.3,1));break;
 case'firespear':shaft(2.0,red,.017,-.8);g.add(sc(C(M(0xd0d4da),.001,.045,.26,0,1.33,0,0,0,0,4),1,1,.4));g.add(S(MB(0xff7a20),.06,0,1.14,0,1,1.4,1));break;
 case'sword':g.add(sc(C(M(0xdfe6ea),.004,.03,.8,0,.5,0,0,0,0,4),1,1,.3));g.add(B(gold,.14,.025,.03,0,.09,0));g.add(C(dark,.016,.016,.16,0,0,0));g.add(S(gold,.022,0,-.09,0));break;
 case'blade':shaft(1.6,dark,.018,-.6);g.add(sc(S(M(0xdfe6ea),.2,.05,1.2,0),.4,1.4,.08));g.add(C(gold,.03,.03,.06,0,1.0,0));break;
 case'trident':shaft(2.0,gold,.016,-.8);for(const x of[-.09,0,.09]){g.add(sc(C(M(0xdfe6ea),.001,.03,x?.26:.36,x,x?1.35:1.4,0,0,0,0,4),1,1,.4))}g.add(B(gold,.2,.03,.03,0,1.21,0));break;
 case'fork':shaft(1.8,dark,.018,-.7);g.add(TR(iron,.1,.014,0,1.2,0,0,0,PI,PI));for(const x of[-.1,.1])g.add(C(iron,.001,.014,.22,x,1.3,0,0,0,0,5));g.add(C(iron,.001,.014,.3,0,1.26,0,0,0,0,5));break;
 case'club':shaft(1.0,dark,.02,-.3);g.add(C(iron,.07,.04,.5,0,.9,0,0,0,0,8));for(let i=0;i<12;i++){const a=i*2.4,y=.72+i*.03;g.add(C(M(0xd0d4da),.001,.014,.06,Math.cos(a)*.07,y,Math.sin(a)*.07,Math.sin(a)*1.57,0,-Math.cos(a)*1.57,4))}break;
 case'rod':g.add(C(iron,.03,.03,1.9,0,.4,0,0,0,0,8));for(const y of[-.5,1.3])g.add(C(M(0x2a2a2e),.04,.04,.1,0,y,0));break;
 case'pagoda':for(let i=0;i<5;i++){g.add(C(gold,.05-i*.006,.055-i*.006,.05,0,.08+i*.07,0,0,0,0,6));g.add(C(M(RED),.075-i*.008,.08-i*.008,.012,0,.11+i*.07,0,0,0,0,6))}g.add(C(gold,.001,.02,.08,0,.47,0));break;
 case'whisk':shaft(.5,dark,.012,-.1);g.add(sc(C(M(WHITE,'fur'),.02,.06,.5,0,.6,.0,0,0,0,8),1,1,1));break;
 case'fan':shaft(.3,dark,.014,-.1);g.add(sc(S(M(0x3f8a4f,'leaf'),.3,0,.5,0),.8,1.1,.05));for(let i=-2;i<=2;i++)g.add(C(M(0x1e4a2a),.005,.005,.5,i*.05,.48,.012,0,0,-i*.2,4));break;
 case'gourd':g.add(S(M(o.c??0xc0481f),.07,0,-.02,0));g.add(S(M(o.c??0xc0481f),.045,0,.07,0));g.add(C(gold,.012,.016,.04,0,.13,0));g.add(TR(gold,.035,.006,0,.035,0,PI/2));break;
 case'vase':g.add(LA(M(0xf8fbfb),[[.001,-.06],[.035,-.06],[.055,0],[.04,.06],[.018,.1],[.016,.16],[.03,.18]],10));g.add(TB(M(0x4a8a4a),[[0,.17,0],[.02,.3,0],[.09,.38,0]],.006,6,4));for(let i=0;i<5;i++)g.add(sc(S(M(0x5a9a5a),.03,.02+i*.02,.27+i*.03,0),.3,1,.2));break;
 case'willow':g.add(TB(M(0x4a8a4a),[[0,-.05,0],[.0,.2,0],[.08,.4,0],[.2,.42,0]],.007,8,4));for(let i=0;i<8;i++)g.add(sc(S(M(0x5a9a5a),.035,.02+i*.025,.18+i*.035,0),.28,1,.2));break;
 case'ring':g.add(TR(MB(0xf4f4ff),.12,.02,0,.05,0));break;
 case'tablet':g.add(B(M(0xf4efdd),.05,.34,.012,0,.15,0));break;
 case'cane':shaft(1.3,dark,.016,-.75);g.add(TR(dark,.05,.016,.05,.55,0,0,0,0,PI));break;
 case'basket':g.add(C(M(0xb89a5a,'thatch'),.11,.08,.12,0,-.14,0,0,0,0,10));g.add(TR(M(0x8a6a3a),.1,.008,0,-.07,0,0,0,0,PI));g.add(S(M(WHITE),.04,.03,-.09,0));g.add(S(M(WHITE),.04,-.03,-.09,.02));break;
 case'fishbasket':g.add(C(M(0x7a8a4a,'thatch'),.13,.09,.16,0,-.18,0,0,0,0,10,true));g.add(TR(M(0x5a6a3a),.12,.008,0,-.09,0,0,0,0,PI));break;
 case'peach':g.add(S(M(0xf4a9a0),.07,0,0,0,1,1.05,1));g.add(sc(S(M(0x5a9a5a),.04,.04,.06,0),1,.3,.6));break;
 case'bowl':g.add(LA(M2(0x6a3a7a),[[.001,-.03],[.05,-.02],[.085,.04]],10));break;
 case'book':g.add(B(M(0xf4efdd),.16,.2,.03,0,.02,.02));g.add(B(M(0x2a4a7a),.165,.205,.01,0,.02,0));break;
 case'brush':shaft(.3,dark,.008,-.05);g.add(C(M(INK),.001,.014,.05,0,-.07,0));break;
 case'pipa':g.add(sc(S(M(0x9a6a3a,'wood'),.13,0,.05,0),.8,1.2,.35));g.add(B(M(0x5a3a1a),.035,.36,.03,0,.3,0));break;
 case'hammer':shaft(1.0,dark,.02,-.3);g.add(C(iron,.09,.09,.22,0,.75,0,0,0,PI/2,8));break;
 case'axe':shaft(1.2,dark,.018,-.4);g.add(sc(C(M(0xd0d4da),.16,.16,.02,.1,.72,0,PI/2,0,0,10),1,1,1));break;
 case'flag':shaft(2.4,dark,.016,-.6);g.add(PL(M2(o.c??RED,'cloth'),.6,.9,.32,1.3,0));break;
 case'dswords':g.add(sc(C(M(0xdfe6ea),.004,.03,.8,0,.5,0,0,0,0,4),1,1,.3));g.add(B(gold,.12,.02,.03,0,.09,0));break;
 case'needle':g.add(C(MB(0xfff7c0),.004,.004,.5,0,.2,0));break;
 case'pestle':shaft(.7,M(0xdfe6ea),.03,-.1);break;
 case'chain':for(let i=0;i<8;i++)g.add(TR(iron,.03,.008,0,-.05-i*.05,0,0,i%2*PI/2,0));break;
 case'lantern':shaft(.6,dark,.01,-.1);g.add(S(M(RED),.08,0,-.2,.0,1,1.2,1));break;
 case'cymbal':g.add(sc(S(gold,.16,0,.05,0),1,.3,1));break;
 case'luggage':g.add(C(dark,.015,.015,1.4,0,.1,0,PI/2,0,0,6));for(const z of[-.6,.6]){g.add(B(M(0x8a6a4a,'thatch'),.22,.22,.22,0,-.15,z));g.add(C(M(INK),.004,.004,.26,0,.0,z))}break;
 }return g}
function lotusBase(r=.5,c=0xf2a9b5){const g=G('');g.add(C(M(0x6a9a6a),r*.75,r*.5,.1,0,.05,0,0,0,0,14));for(let j=0;j<2;j++)for(let i=0;i<12;i++){const a=i/12*PI*2+j*.26,rr=r*(1-j*.2);const p=G('',Math.sin(a)*rr*.8,.14+j*.1,Math.cos(a)*rr*.8);p.rotation.set(.75-j*.25,a,0,'YXZ');p.add(sc(S(M(j?0xf8d4da:c),r*.3,0,0,0),.75,.16,1.25));g.add(p)}
 g.add(C(M(0xe9c45a),r*.62,r*.62,.08,0,.3,0,0,0,0,14));return g}
function cloudBase(r=.7){const g=G(''),m=M(WHITE,'cloud');for(let i=0;i<7;i++){const a=i/7*PI*2;g.add(S(m,r*.5,Math.cos(a)*r*.7,-.02,Math.sin(a)*r*.7,1,.42,1))}g.add(S(m,r*.8,0,0,0,1,.4,1));return g}
function halo(r=.34,y=.05,z=-.14){const g=G('',0,y,z);g.add(C(M2(0xf6e3a0),r,r,.012,0,0,0,PI/2,0,0,24));g.add(TR(M(GOLD),r,.012,0,0,0));g.add(TR(M(0xf0b060),r*.72,.008,0,0,.012));return g}

// ============ 人形 ============
function human(o={}){
 const root=G('root'),szg=G('sz'),body=G('body',0,.88,0),chest=G('chest',0,.02,0);root.add(szg);szg.add(body);body.add(chest);szg.scale.setScalar(o.h??1.6);
 const skin=M(o.skin??0xf0d0aa,o.skinTx),robe=M(o.robe??0x8a98a8,o.robeTx??'cloth'),top=o.top!==undefined?M(o.top,o.topTx??'cloth'):robe,slv=o.slv!==undefined?M2(o.slv,o.slvTx??'cloth'):(o.top!==undefined?M2(o.top,o.topTx??'cloth'):M2(o.robe??0x8a98a8,o.robeTx??'cloth'));
 const fat=o.fat??1,w=o.w??1,gold=M(GOLD);
 chest.add(sc(C(top,.2*w,.165*w*fat,.5,0,.27,0,0,0,0,14),1,1,.68*Math.min(fat,1.25)));chest.add(S(top,.2*w,0,.5,0,1.12,.42,.74));chest.add(C(skin,.055,.065,.1,0,.6,0));
 if(fat>1.12)chest.add(S(o.bellyC!==undefined?M(o.bellyC):top,.2*fat,0,.16,.06,1.05,1,.95));
 if(o.bare){chest.add(S(skin,.2*fat,0,.2,.07,.95,1,.8));chest.add(S(M(INK),.012,0,.12,.07+.2*fat*.8))}
 if(o.collar!==false&&!o.armor){const cm=M(o.collarC??WHITE);for(const s of[-1,1])chest.add(B(cm,.045,.36,.03,s*.055,.42,.118,-.12,0,s*.42))}
 chest.add(sc(C(M(o.belt??0x3a2a20),.172*w*fat,.172*w*fat,.055,0,.05,0,0,0,0,14),1,1,.72));if(o.beltKnot)chest.add(S(M(o.beltKnot),.03,0,.05,.13*fat)),chest.add(B(M(o.beltKnot),.03,.3,.012,.02,-.1,.14*fat,0,0,.08));
 if(o.armor){const am=M(o.armor,'scale@3');chest.add(S(am,.2*w,0,.32,.03,1.02,1.15,.8));chest.add(S(gold,.055,0,.36,.16,1,1,.35));for(const s of[-1,1]){chest.add(S(am,.1,s*.26*w,.5,0,1.15,.75,1.1));chest.add(TR(gold,.085,.012,s*.26*w,.47,0,PI/2,0,0))}
  chest.add(sc(LA(M2(o.armor,'scale@3'),[[.18*w,.02],[.24*w,-.16],[.27*w,-.3]],14,0,.02,0),1,1,.78));chest.add(S(M(o.beastBelt??GOLD),.05,0,.05,.135,1.2,1,.5))}
 if(o.kasaya){const km=M2(0xffffff,'kasaya@2');chest.add(rot(sc(C(km,.215,.2,.56,0,.27,.004,0,0,0,16,true),1,1,.74),0,0,.0));chest.add(S(M(0xffffff,'kasaya@2'),.1,-.19,.5,0,1.2,.5,1.1));chest.add(TR(gold,.04,.01,-.1,.42,.14,0,0,0));chest.add(B(gold,.3,.02,.02,.03,.34,.15,0,0,-.5))}
 if(o.necklace)chest.add(rot(TR(M(o.necklace),.11,.012,0,.5,.07),1.1,0,0)),chest.add(S(M(o.necklace),.025,0,.4,.15));
 if(o.skulls)for(let i=0;i<9;i++){const a=(i/8-.5)*2.2;chest.add(S(M(0xf4efdd,'bone'),.032,Math.sin(a)*.15,.46-Math.cos(a)*.13,.06+Math.cos(a)*.09,1,1.1,1))}
 if(o.scarf)chest.add(TR(M(o.scarf),.08,.03,0,.58,0,PI/2)),chest.add(B(M(o.scarf),.05,.2,.02,.05,.5,.1,0,0,.2));
 if(o.cape)chest.add(sc(LA(M2(o.cape,'cloth'),[[.2,.52],[.3,.1],[.38,-.4],[.42,-.72]],12,0,0,-.06),1,1,.5));
 if(o.halo)chest.add(at(halo(o.halo===true?.34:o.halo),0,.82,-.16));
 if(o.wings){for(const s of[-1,1]){const wg=G(s<0?'wL':'wR',s*.12,.4,-.12);const fm=M2(o.wings,'fur');for(let i=0;i<6;i++)wg.add(sc(S(fm,.3,s*(.15+i*.14),.1-i*.06,-.02*i),.5,1.5-i*.12,.05).rotateZ(-s*(.5+i*.1)));chest.add(wg)}}
 if(o.back)chest.add(at(o.back(),0,.3,-.16));
 const head=G('head',0,.8,0);chest.add(head);if(o.hs)head.scale.setScalar(o.hs);(HEADS[o.head??'human'])(head,o);
 const bareArm=o.sleeve==='bare',wide=(o.sleeve??'wide')==='wide',am=bareArm?skin:(o.slv!==undefined?M(o.slv,o.slvTx??'cloth'):top);
 for(const s of[-1,1]){const n=s<0?'R':'L';const shd=G('sh'+n,s*.235*w,.5,0),el=G('el'+n,0,-.28,0),ha=G('ha'+n,0,-.27,0);chest.add(shd);shd.add(el);el.add(ha);
  shd.add(C(am,.062,.052,.3,0,-.14,0));shd.add(S(am,.066,0,0,0));el.add(S(am,.052,0,0,0));el.add(C(bareArm||wide?skin:am,.046,.038,.27,0,-.135,0));
  if(wide){const sl=new THREE.Mesh(sleeveGeo(.3,.07,o.slvR??.15),slv);sl.position.y=.04;el.add(sh(sl))}
  if(o.bracer)el.add(C(M(o.bracer),.05,.045,.14,0,-.17,0));
  ha.add(hand(o.handC!==undefined?M(o.handC,o.skinTx):skin,s));
  if(o.claws)for(let i=0;i<4;i++)ha.add(C(M(0xf4efdd),.008,.001,.06,-.028+i*.0185,-.17,.07,-1.4,0,0,5));
  if(s<0){const wp=G('wp',0,-.07,.025);wp.rotation.x=PI/2;if(o.weapon)wp.add(typeof o.weapon==='string'?weapon(o.weapon,o):o.weapon());ha.add(wp)}
  else if(o.item){const it=G('itL',0,-.07,.025);it.rotation.x=PI/2;it.add(typeof o.item==='string'?weapon(o.item,o):o.item());ha.add(it)}}
 const legM=M(o.legs??o.robe??0x555b66,o.legsTx??'cloth'),boot=M(o.boot??0x1f1c1c);
 for(const s of[-1,1]){const n=s<0?'R':'L';const hip=G('hip'+n,s*.095*w,0,0),kn=G('kn'+n,0,-.42,0);body.add(hip);hip.add(kn);
  hip.add(C(legM,.08*Math.min(fat,1.2),.062,.44,0,-.21,0));kn.add(S(legM,.06,0,0,0));kn.add(C(o.boot!==undefined||!o.barefoot?boot:skin,.056,.046,.4,0,-.2,0));kn.add(S(o.barefoot?skin:boot,.062,0,-.415,.045,.9,.62,1.75))}
 const sk=o.skirt??'long';if(sk!=='none'){const len=sk==='long'?.78:sk==='mid'?.55:.34,g2=G('skirt',0,.06,0);const m2=o.skirtC!==undefined?M2(o.skirtC,o.skirtTx??'cloth'):M2(o.robe??0x8a98a8,o.robeTx??'cloth');
  g2.add(sh(new THREE.Mesh(skirtGeo(.172*w*fat,(sk==='long'?.3:sk==='mid'?.27:.25)*w*Math.min(fat,1.2),len,o.pleats??9,o.pleatA??.08),m2)));
  if(o.kasaya)g2.add(sh(new THREE.Mesh(skirtGeo(.18*w,.31*w,.62,7,.06),M2(0xffffff,'kasaya@2'))));
  if(o.apron)g2.add(B(M(o.apron,o.apronTx),.16,len*.8,.02,0,-len*.45,.2*w,-.12));body.add(g2)}
 if(o.tail){const tl=G('tail',0,.02,-.12);tl.add(TB(M(o.tail,'fur'),[[0,0,0],[0,-.1,-.22],[0,.12,-.42],[0,.4,-.42],[.05,.52,-.3]],.03,14,6,.4));body.add(tl)}
 if(o.base==='lotus')szg.add(lotusBase(.48)),body.position.y+=.36,root.userData.lift=.36;
 if(o.base==='cloud')szg.add(at(cloudBase(.6),0,.12,0)),body.position.y+=.25,root.userData.lift=.25;
 if(o.base==='lotuscloud')szg.add(at(cloudBase(.75),0,.14,0)),szg.add(at(lotusBase(.46),0,.24,0)),body.position.y+=.6,root.userData.lift=.6;
 if(o.extra)o.extra(root,chest,head,body);
 root.userData.kind='human';root.userData.hold=o.hold??(o.weapon&&['jingu','xizhang','rake','spade','spear','firespear','trident','fork','rod','blade','cane','flag'].includes(o.weapon)?'staff':'');root.userData.long=sk==='long';
 return bake(root)}

// ============ 四足 ============
function quad(o={}){const root=G('root'),szg=G('sz');root.add(szg);szg.scale.setScalar(o.h??1);
 const m=M(o.c??0x8a7a6a,o.tx??'fur'),L=o.len??1.2,W=o.wd??.36,D=o.dp??.4,ht=o.ht??1,body=G('body',0,ht,0);szg.add(body);
 body.add(S(m,1,0,0,0,W,D,L*.55));body.add(S(m,1,0,.02,L*.3,W*.95,D*1.02,L*.3));body.add(S(m,1,0,0,-L*.32,W*.98,D*1.0,L*.3));
 if(o.belly!==undefined)body.add(S(M(o.belly,'fur'),1,0,-D*.25,0,W*.85,D*.8,L*.5));
 if(o.hump)body.add(S(m,W*.9,0,D*.8,L*.2,1,.8,1.1));
 if(o.shell){body.add(S(M(o.shell,'scale@3'),1,0,D*.5,0,W*1.25,D*1.3,L*.62));}
 const neck=G('neck',0,D*.45,L*.48);neck.rotation.x=o.neckA??.7;body.add(neck);const nl=o.neck??.5;neck.add(sc(C(m,W*.5,W*.72,nl,0,nl/2,0,0,0,0,10),1,1,1.15));
 if(o.maneC!==undefined&&!o.lion)for(let i=0;i<6;i++)neck.add(S(M(o.maneC,'fur'),W*.3,0,nl*(i/5),-W*.55,.4,1.2,1));
 const head=G('head',0,nl,0);head.rotation.x=-(o.neckA??.7)+(o.headA??.25);neck.add(head);const hg=G('');hg.scale.setScalar(o.hs??1.6);(o.headFn??headBeast)(hg,o.headO??{c:o.c,tx:o.tx});
 if(o.horse){const hh=G('');hh.add(S(m,.13,0,0,.02,1,1.15,1.1));hh.add(S(m,.1,0,-.1,.2,.95,.9,1.9));hh.add(S(M(0x3a3030),.07,0,-.14,.36,1,.8,.7));for(const s of[-1,1]){hh.add(C(m,.001,.04,.13,s*.07,.16,-.02,0,0,-s*.2,5));hh.add(S(M(INK),.022,s*.105,.02,.1,.5,1,1));hh.add(S(M(WHITE),.008,s*.115,.026,.106));hh.add(S(M(INK),.012,s*.035,-.15,.42))}
   hh.add(S(M(o.maneC??WHITE,'fur'),.07,0,.16,.06,.6,1,1.4));if(o.bridle){hh.add(TR(M(o.bridle),.085,.012,0,-.1,.28,0,0,0));hh.add(TR(M(o.bridle),.135,.012,0,.02,.02,PI/2-.2,0,0));hh.add(S(M(GOLD),.02,0,.1,.13))}hh.scale.setScalar(o.hs??1.6);head.add(hh)}
 else head.add(hg);
 const lr=o.legR??.07,ll=ht-D*.5;let i=0;for(const z of[1,-1])for(const s of[-1,1]){const q=G('q'+i,s*W*.62,-D*.45,z*L*.4),k=G('k'+i,0,-ll*.5,0);body.add(q);q.add(k);q.add(C(m,lr*1.25,lr,ll*.52,0,-ll*.25,0));q.add(S(m,lr*1.3,0,0,0));k.add(S(m,lr,0,0,0));k.add(C(m,lr*.9,lr*.8,ll*.5,0,-ll*.25,0));k.add(C(M(o.hoof??0x2a2420),lr*1.05,lr*1.2,ll*.12,0,-ll*.5,lr*.2));
  if(o.claws)for(let c=0;c<3;c++)k.add(C(M(0xf4efdd),.001,lr*.25,lr*1.2,(c-1)*lr*.6,-ll*.52,lr*1.3,PI/2,0,0,4));i++}
 const tl=G('tail',0,D*.3,-L*.56);const tt=o.tailT??'thin';
 if(tt==='horse')tl.add(TB(M(o.maneC??WHITE,'fur'),[[0,0,0],[0,-.1,-.2],[0,-.5,-.3],[0,-.8,-.25]],.07,8,6,.6));
 else if(tt==='bush')tl.add(TB(m,[[0,0,0],[0,.1,-.25],[0,.25,-.5],[0,.2,-.7]],W*.3,8,7,.3));
 else if(tt==='puff')tl.add(S(m,W*.4,0,0,0));
 else tl.add(TB(m,[[0,0,0],[0,-.1,-.2],[0,-.4,-.3],[0,-.6,-.22]],lr*.5,8,5,.3)),tl.add(S(M(o.tuft??INK,'fur'),lr,0,-.62,-.22,1,1.6,1));
 body.add(tl);
 if(o.saddle){body.add(S(M(o.saddle,'brocade'),1,0,D*.55,0,W*1.08,D*.6,L*.3));body.add(S(M(0x5a3a2a,'wood'),1,0,D*.95,.02,W*.5,D*.2,L*.2));for(const s of[-1,1])body.add(TR(M(GOLD),.07,.012,s*W*1.05,-D*.4,0,0,PI/2,0))}
 if(o.extra)o.extra(root,body,head);
 root.userData.kind='quad';return bake(root)}

function spider(o={}){const root=G('root'),szg=G('sz'),body=G('body',0,.75,0);root.add(szg);szg.add(body);szg.scale.setScalar(o.h??1);const m=M(o.c??0x2a2428,'fur'),c2=M(o.c2??0xb8281f);
 body.add(S(m,.35,0,0,.2,1,.8,1));body.add(S(m,.55,0,.12,-.55,1,.85,1.2));for(let i=0;i<4;i++)body.add(S(c2,.14,0,.5-i*.03,-.25-i*.2,1.6,.3,.5));
 for(const s of[-1,1]){for(let j=0;j<2;j++){body.add(S(MB(0xff3020),.045-j*.012,s*(.1+j*.1),.12+j*.06,.47-j*.05));}body.add(C(M(0xf4efdd),.03,.001,.2,s*.09,-.15,.48,.3,0,0,5))}
 if(o.scorpion){const tl=G('tail',0,.2,-1);tl.add(TB(m,[[0,0,0],[0,.5,-.4],[0,1.2,-.3],[0,1.6,.3],[0,1.4,.8]],.12,14,7,.4));tl.add(C(M(0xf4efdd),.06,.001,.3,0,1.28,.92,2.2,0,0,6));body.add(tl);
  for(const s of[-1,1]){const cl=G(s<0?'clR':'clL',s*.3,0,.4);cl.add(TB(m,[[0,0,0],[s*.4,.1,.4],[s*.3,.1,.9]],.07,8,6));cl.add(sc(S(m,.2,s*.3,.1,1.1),.7,.5,1.3));cl.add(C(M(0x1a1512),.03,.001,.3,s*.22,.1,1.4,PI/2,0,0,5));cl.add(C(M(0x1a1512),.03,.001,.3,s*.4,.1,1.4,PI/2,0,0,5));body.add(cl)}}
 let i=0;for(const s of[-1,1])for(let j=0;j<4;j++){const a=(j-1.5)*.5;const l=G('l'+i,s*.25,0,.15-j*.12),k=G('n'+i,s*.75,.45,0);l.rotation.y=-s*a;l.add(rot(C(m,.035,.045,.9,s*.37,.22,0),0,0,-s*1.03));l.add(k);k.add(rot(C(m,.012,.035,1.25,s*.3,-.55,0),0,0,s*.5));body.add(l);i++}
 root.userData.kind='spider';return bake(root)}

function bird(o={}){const root=G('root'),szg=G('sz'),body=G('body',0,o.ht??.7,0);root.add(szg);szg.add(body);szg.scale.setScalar(o.h??1);const m=M(o.c??0xc9a23a,'fur'),m2=M2(o.c2??0x5a3a1a,'fur');
 body.add(S(m,.3,0,0,0,.9,1,1.3));body.add(S(M(o.breast??o.c??0xc9a23a,'fur'),.24,0,-.02,.15,.9,1,1));const head=G('head',0,.36,.26);body.add(head);headBird(head,o);head.scale.setScalar(o.hs??1);body.add(C(m,.1,.16,.3,0,.2,.2,.5));
 for(const s of[-1,1]){const w=G(s<0?'wR':'wL',s*.22,.12,0);for(let i=0;i<7;i++)w.add(rot(sc(S(m2,.26,s*(.2+i*.17),0,-.05*i),.42,.06,1.5-i*.13),0,-s*i*.08,0));w.add(sc(S(m,.3,s*.3,.02,.05),1.6,.12,.9));body.add(w);
  const lg=G(s<0?'hipR':'hipL',s*.12,-.2,0);lg.add(C(M(0xd9a020),.03,.025,(o.ht??.7)-.2,0,-((o.ht??.7)-.2)/2,0));for(let i=-1;i<=1;i++)lg.add(C(M(0xd9a020),.02,.006,.2,i*.07,-(o.ht??.7)+.22,.09,PI/2,0,-i*.4,5));body.add(lg)}
 const tl=G('tail',0,.05,-.35);for(let i=-3;i<=3;i++)tl.add(rot(sc(S(M2(o.tailC??o.c2??0x5a3a1a,'fur'),.3,i*.05,(o.comb?.3:0)-Math.abs(i)*.03,-.3),.3,.06,1.6),o.comb?.9:0,-i*.15,0));body.add(tl);
 root.userData.kind='bird';return bake(root)}

function dragon(o={}){const root=G('root'),szg=G('sz');root.add(szg);szg.scale.setScalar(o.h??1);const m=M(o.c??0xf4f4ee,'scale@2'),n=o.n??16;
 for(let i=0;i<n;i++){const s=G('d'+i),r=.26*(i===0?1:1-Math.pow(i/n,2)*.85);if(i===0){const hg=G('');headDragon(hg,{c:o.c??0xf4f4ee,maneC:o.maneC??0xa9d0d8,s:2.1});s.add(hg)}else{s.add(S(m,r,0,0,0,1,1,1.6));s.add(C(M(o.maneC??0xa9d0d8,'fur'),.001,r*.5,r*1.1,0,r*1.05,0,-.4,0,0,4));if(i===3||i===9)for(const d of[-1,1]){s.add(rot(C(m,.07,.05,.5,d*.3,-.2,0),0,0,d*.9));for(let c=0;c<3;c++)s.add(C(M(0xf4efdd),.001,.02,.14,d*.48,-.42,(c-1)*.07,0,0,d*.2,4))}
   if(i===n-1)s.add(sc(S(M(o.maneC??0xa9d0d8,'fur'),.2,0,0,-.25),.2,1.3,1.6))}szg.add(s)}
 root.userData.kind='dragon';root.userData.n=n;return bake(root)}

function fish(o={}){const root=G('root'),szg=G('sz'),body=G('body');root.add(szg);szg.add(body);szg.scale.setScalar(o.h??1);const m=M(o.c??0xe0703a,'scale@2');
 body.add(S(m,.2,0,0,0,.45,.75,1.4));for(const s of[-1,1]){body.add(S(M(WHITE),.03,s*.07,.03,.2,.5,1,1));body.add(S(M(INK),.016,s*.085,.03,.205,.5,1,1));body.add(rot(sc(S(M2(o.fin??0xf0b060),.1,s*.1,-.06,.05),.1,.8,1),0,0,s*.8))}
 body.add(sc(S(M2(o.fin??0xf0b060),.12,0,.15,-.05),.08,.8,1.4));const tl=G('tail',0,0,-.26);tl.add(sc(S(M2(o.fin??0xf0b060),.2,0,0,-.13),.06,1.2,1));body.add(tl);root.userData.kind='fish';return bake(root)}
