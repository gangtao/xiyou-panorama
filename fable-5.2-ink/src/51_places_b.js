// ============ 17 流沙河 ============
place('流沙河','八百流沙界，三千弱水深。鹅毛飘不起，芦花定底沉。河中水怪正是被贬的卷帘大将。',p=>{
 river(p,110,16,-6,0,0,0xd8c890,.35);p.add(stoneTablet('流沙河',3.4),7,0,-5);p.add(peak(11,24,61),20,0,-20);p.add(peak(9,18,62),-26,0,-16);p.add(willow(5),10,0,-9);for(let i=0;i<8;i++)p.add(C(M(0x9aa870,'leaf'),.05,.2,R(1.5,2.6),0,0,0,0,0,R(-.2,.2),4),3.5+R(1.5),1,R(-10,10));
 const {W,T,M:MA,B:BJ}=party(p,24,3,{S:0}),SS=p.A('沙僧','沙僧',-6,2,PI/2,null,{y:-3.5,v:false}),MZ=p.A('惠岸行者（木吒）','惠岸',14,-30,0,{base:'cloud',item:'gourd'},{y:14,v:false});
 const boat=G('boat');for(let i=0;i<9;i++){const a=i/9*PI*2;boat.add(S(M(0xf4efdd,'bone'),.34,Math.cos(a)*1.5,.1,Math.sin(a)*1.1))}boat.add(sc(weapon('gourd'),6),S(M(0xc0481f),1.2,0,-.1,0,1.6,.3,1.3));p.dyn(boat,3,.4,3);
 p.onReset=()=>{boat.visible=false};
 p.story=[[5,'师徒三人来到一道大水前，狂澜混波，岸上石碑写着"流沙河"',u=>{go(W,9,4.2,u);go(T,11.5,2.6,u);go(BJ,13.8,4.4,u);go(MA,14,.6,u)}],
  [5,'河中哗喇一声，钻出一个妖精：一头红焰发蓬松，项下骷髅悬九个，手持宝杖甚峥嵘',u=>{vis(SS,true);pos(SS).y=lerp(-3.5,0,ez(u));pos(SS).x=lerp(-6,1,u);SS.act='fight';puff(p,{x:-4,y:0,z:2},Math.sin(PI*u)*.8,.5);W.act='fight';go(T,15,2.6,u)}],
  [5,'八戒抡钯上前，两个在河岸上战了二十回合，不分胜负',u=>{go(BJ,3.5,3,seg(u,0,.3),'run');if(u>.3){BJ.act='fight';SS.act='fight';look(BJ,SS);look(SS,BJ)}}],
  [4.5,'悟空忍不住，举棒劈头就打——那怪急转身，飕地钻入流沙河，再不肯上岸',u=>{go(W,3,1,seg(u,0,.4),'run');W.act='fight';if(u>.5){pos(SS).y=lerp(0,-3.5,(u-.5)*2);pos(SS).x=lerp(1,-6,(u-.5)*2)}BJ.act='idle'}],
  [5,'悟空去南海请观音。菩萨差惠岸行者带一个红葫芦，到河面上叫道："悟净！取经人在此久矣！"',u=>{vis(SS,false);vis(MZ,true);pos(MZ).set(lerp(14,-2,ez(u)),lerp(14,3.5,ez(u)),lerp(-20,-2,ez(u)));MZ.act=u>.7?'point':'idle';W.act='idle';go(W,7,5,u)}],
  [5,'沙悟净闻声出水，拜了唐僧为师。他本是卷帘大将，只因失手打碎玻璃盏，被贬在此',u=>{vis(SS,true);pos(SS).y=lerp(-3.5,0,seg(u,0,.3));go(SS,9,2,seg(u,.3,.8));if(u>.8){look(SS,T);SS.act='kneel'}go(T,11.5,2.4,seg(u,0,.4));look(T,SS)}],
  [5,'取下项上九个骷髅，按九宫布列，把菩萨的葫芦安在当中，化作一只法船',u=>{SS.act='cast';boat.visible=true;boat.scale.setScalar(ez(u));puff(p,{x:3,y:0,z:3},Math.sin(PI*u),1)}],
  [6,'唐僧登上法船，稳似轻舟，飘然渡过八百里弱水。从此师徒四众，齐心西行',u=>{const k=ez(u);boat.position.x=3-k*18;pos(T).set(3-k*18,1,3);T.act='pray';turn(T,-PI/2);[W,BJ,SS].forEach((a,i)=>{fly(a,-14-i*2,3,5+i*1.5,u,'fly')});fly(MA,-13,3,0,u,'run');fly(MZ,0,16,-20,u,'idle')}]];
 const o0=p.onReset;p.onReset=()=>{o0();boat.position.set(3,.4,3)};
});
// ============ 18 五庄观 ============
place('五庄观','万寿山五庄观。观里有株天地灵根人参果树，三千年一开花，三千年一结果，再三千年才得熟。',p=>{
 p.add(hall(13,7,5,{roof:0x5a7a6a,name:'五庄观',tiers:2}),-8,0,-14);p.add(gate(5,5,'万寿山福地',{roof:0x5a7a6a}),18,0,4,-PI/2);p.add(peak(14,30,71),14,0,-24);p.add(pine(8),-19,0,-4);p.add(pine(6),17,0,-8);
 const tr=G('tree');tr.add(TB(M(0x7a6a58,'bark@1x3'),[[0,0,0],[.5,3,.2],[-.3,6,0],[.2,9,.2]],.7,10,8,.4));for(let i=0;i<10;i++){const a=i*.7,r=R(2,4.5);tr.add(S(M(0x6f9a62,'leaf'),R(1.8,2.6),Math.cos(a)*r,8+R(3),Math.sin(a)*r,1.2,.7,1.2))}
 for(let i=0;i<14;i++){const a=i*1.3,r=R(2,5);const f=G('',Math.cos(a)*r,6.6+R(1.5),Math.sin(a)*r);f.add(S(M(0xf8dcc0),.3,0,0,0,1,1.2,1),S(M(0xf8dcc0),.2,0,.42,0),C(M(0x5a8a5a),.02,.02,.5,0,.8,0));for(const s of[-1,1])f.add(S(M(0xf8dcc0),.1,s*.3,.05,0,1.6,.6,.7),S(M(0xf8dcc0),.1,s*.14,-.4,0,.7,1.6,.7));tr.add(f)}bake(tr);tr.userData.keep=true;p.dyn(tr,6,0,-6);
 const {W,T,M:MA,B:BJ,S:SS}=party(p,25,4),ZY=p.A('镇元大仙','镇元大仙',-10,-30,0,{base:'cloud'},{y:16,v:false}),QF=p.A('清风','清风',-5,-5,.4),MY=p.A('明月','明月',-3,-6,.2),GY=p.A('观音菩萨','观音',10,-30,0,null,{y:16,v:false});
 const fr=p.dyn(G('fr',0,0,0,S(M(0xf8dcc0),.3,0,0,0,1,1.2,1),S(M(0xf8dcc0),.2,0,.42,0)),0,0,0);
 p.onReset=()=>{tr.rotation.set(0,0,0);fr.visible=false};
 p.story=[[5,'镇元大仙上天听讲去了，留下清风、明月两个童子，嘱咐打两个人参果款待唐僧',u=>{go(W,12,5.2,u);go(T,14.4,3.6,u);go(BJ,16.8,5.6,u);go(SS,19,4,u);go(MA,19,1,u);go(QF,8,1.5,u);go(MY,9.5,.5,u)}],
  [5,'那果子形似三朝未满的小孩儿，四肢俱全，五官咸备。唐僧战战兢兢："善哉！这是孩子，怎么吃得！"',u=>{fr.visible=true;fr.position.set(pos(QF).x+.5,2,pos(QF).z+.5);QF.act='give';look(QF,T);T.act='fear';look(T,QF)}],
  [5,'八戒嘴馋，撺掇悟空去偷。悟空用金击子敲下三个，兄弟三人各吃了一个——八戒囫囵吞下，没尝出滋味',u=>{fr.visible=false;go(QF,-4,-4,u);go(MY,-2,-5,u);hop(W,5,-2,seg(u,0,.4),2);if(u>.4){go(W,10,5,seg(u,.4,.7),'run');BJ.act='eat';SS.act='eat'}if(u>.7)W.act='eat'}],
  [5,'童子查出少了果子，指着唐僧秃前秃后骂个不停。悟空恼了，一不做二不休，使个推山移岭的神力——',u=>{go(QF,11,1,seg(u,0,.4),'run');go(MY,12,0,seg(u,0,.4),'run');if(u>.4){QF.act=MY.act='point'}T.act='pray';go(W,3.5,-4,seg(u,.5,1),'run')}],
  [4,'把人参果树一推推倒，可怜叶落枒开根出土',u=>{W.act='cast';look(W,{x:6,z:-6});tr.rotation.z=-ez(u)*1.35;act([QF,MY],'fear')}],
  [5.5,'镇元大仙赶回，使一个"袖里乾坤"的手段，迎风把袍袖轻轻一展，将四僧连马一袖子笼住',u=>{vis(ZY,true);pos(ZY).set(lerp(-10,2,ez(u)),lerp(16,2,ez(u)),lerp(-20,3,ez(u)));ZY.act='cast';turn(ZY,PI/2);go(W,11,5,seg(u,0,.3),'run');const k=seg(u,.6,1);[W,T,BJ,SS,MA].forEach(a=>{size(a,1,.05,k);if(k>0){pos(a).x=lerp(a.s0.x,pos(ZY).x+1,k);pos(a).y=lerp(0,3.5,k);pos(a).z=lerp(a.s0.z,3,k)}})}],
  [5,'悟空遍访三岛求方，最后请来观音菩萨。菩萨用净瓶甘露水，口念经咒，把仙树扶起',u=>{[W,T,BJ,SS,MA].forEach((a,i)=>{size(a,.05,1,seg(u,0,.3));pos(a).set(10+i*2.2,0,5-(i%2)*2);turn(a,-PI/2)});pos(ZY).y=0;ZY.act='idle';vis(GY,true);pos(GY).set(8,lerp(16,1,ez(seg(u,0,.5))),lerp(-20,-3,ez(seg(u,0,.5))));if(u>.5){GY.act='cast';tr.rotation.z=-1.35*(1-ez(seg(u,.5,1)))}}],
  [5,'果树依旧青枝绿叶，二十三个果子一个不少。大仙大喜，开人参果会，与悟空结为兄弟',u=>{tr.rotation.z=0;GY.act='idle';ZY.act='laugh';look(ZY,W);W.act='bow';look(W,ZY);act([QF,MY],'cheer');BJ.act='eat';T.act='pray'}]];
});
// ============ 19 白虎岭 ============
place('白虎岭','白虎岭上有个白骨夫人，三次变化来骗唐僧，这便是"三打白骨精"。',p=>{
 p.add(peak(14,32,81),-14,0,-22);p.add(peak(10,22,82),8,0,-20);p.add(peak(7,13,83),22,0,-9);p.add(cave(3.6,'白骨洞',{seed:84}),-18,0,-6);p.add(pine(7),-6,0,-9);p.add(pine(6),14,0,-6);p.add(skullPile(8),-13,0,-2);p.add(rockPile(1.5,4),4,0,-6);
 const circ=p.dyn(TR(MB(0xffd040),2.6,.06,0,0,0,PI/2),6,.15,2);
 const {W,T,M:MA,B:BJ,S:SS}=party(p,2,2),BG=p.A('白骨精','白骨精',-14,-4,1,null,{y:5}),CG=p.A('村姑（白骨精所变）','村姑',0,0,0,null,{v:false}),LF=p.A('老妇（白骨精所变）','老妇',0,0,0,null,{v:false}),LW=p.A('老翁（白骨精所变）','老者',0,0,0,{item:()=>TR(M(0x5a3a2a),.06,.012)},{v:false}),SK=p.A('白骨夫人（原形）','骷髅',0,0,0,null,{v:false});
 const hit=(F,u,cap)=>{W.act='fight';look(W,F);if(u>.5){F.act='lie'}};
 p.story=[[5,'白虎岭上，白骨精在云端望见唐僧："造化！都说吃他一块肉，长寿长生。"',u=>{go(W,8,3.2,u);go(T,6,2,u);go(BJ,3.8,3.4,u);go(SS,1.6,2.2,u);go(MA,3.6,-.4,u);BG.act='point';[W,T,BJ,SS,MA].forEach(a=>turn(a,PI/2));pos(BG).y=5+Math.sin(u*6)*.3}],
  [5,'悟空去摘桃化斋。妖精摇身一变，变作个月貌花容的村姑，提着青砂罐，说是来斋僧',u=>{go(W,22,6,u,'run');pos(BG).set(-12,lerp(5,0,u),0);morph(p,BG,CG,seg(u,.3,.8));if(u>.8){go(CG,3,3,1)}T.act='pray'}],
  [5,'悟空赶回，火眼金睛认得是妖精，当头一棒——妖精使个"解尸法"，留下一具假尸首',u=>{pos(CG).set(lerp(-12,3,seg(u,0,.3)),0,lerp(0,3,seg(u,0,.3)));go(W,5,3.6,seg(u,.2,.5),'run');if(u>.5){W.act='fight';look(W,CG)}CG.act=u>.7?'lie':u<.3?'walk':'give';BJ.act='laugh'}],
  [5,'唐僧责怪悟空无故伤人。山坡上又走来一个八十岁的老妇人，拄着弯头竹杖，一步一声哭',u=>{vis(CG,u<.3);T.act='point';look(T,W);W.act='idle';pos(LF).set(lerp(-14,0,u),0,4);vis(LF,true);size(LF,1,1,1);LF.act='walk';turn(LF,PI/2)}],
  [4.5,'"这是那妖精变的，来寻女儿！"悟空举棒又打，妖精再次脱壳，又丢下一具假尸',u=>{go(W,2,4,seg(u,0,.4),'run');if(u>.4)W.act='fight';LF.act=u>.6?'lie':'fear';T.act='fear'}],
  [5,'唐僧念起紧箍咒，悟空头痛欲裂。那妖精第三次变作一个白发老翁，手掐数珠，口诵佛经',u=>{vis(LF,u<.4);T.act='pray';W.act=u<.6?'hurt':'idle';pos(LW).set(lerp(-14,-2,u),0,1.5);vis(LW,true);LW.act='walk';turn(LW,PI/2)}],
  [5,'悟空唤来土地山神作证，抡起金箍棒——这一回断绝了灵光，现出原形',u=>{go(W,-.5,2.5,seg(u,0,.3),'run');if(u>.3)W.act='fight';morph(p,LW,SK,seg(u,.5,1));if(u>=1)SK.act='lie'}],
  [5,'却是一堆粉骷髅，脊梁上有一行字："白骨夫人"',u=>{SK.act='lie';W.act='point';look(W,SK);BJ.act='point';look(BJ,T)}],
  [6,'八戒从旁撺掇，唐僧认定悟空连伤三命，写下一纸贬书。悟空含泪拜别，回了花果山',u=>{T.act='point';look(T,W);go(W,4,5,seg(u,0,.3));if(u>.3&&u<.6){look(W,T);W.act='kneel'}if(u>.6)fly(W,26,8,10,seg(u,.6,1),'fly');SS.act='bow'}]];
 p.onReset=()=>{circ.visible=false};
});
// ============ 20 平顶山 ============
place('平顶山','平顶山莲花洞。金角、银角两个魔头有五件宝贝，拿着紫金红葫芦叫你名字，答应一声就被吸进去。',p=>{
 const flat=peakGeo(13,20,91);{const q=flat.attributes.position;for(let i=0;i<q.count;i++)if(q.getY(i)>12)q.setY(i,12+(q.getY(i)-12)*.05)}p.add(sh(new THREE.Mesh(flat,rockM)),10,0,-22);p.add(cave(5,'莲花洞',{seed:92}),-9,0,-12);p.add(pine(7),-18,0,-4);p.add(pine(6),3,0,-10);p.add(tree(6,0x7a9a6a),17,0,-4);
 p.add(C(M(0x6a5548,'bark'),.25,.3,7),-2,3.5,-8);p.add(B(M(0x6a5548,'bark'),3,.25,.25),-.6,6.8,-8);
 const {W,T,M:MA,B:BJ,S:SS}=party(p,24,4),JJ=p.A('金角大王','金角',-11,-7,.3),YJ=p.A('银角大王','银角',-6,-6,.1),LJ=p.A('太上老君','太上老君',6,-30,0,{base:'cloud'},{y:16,v:false}),xs=[p.A('精细鬼','小妖',-14,-3,.6),p.A('伶俐虫','小妖红',-3,-9,-.2)],t1=p.A('看金炉童子','童子',0,0,0,{robe:0xe2b23c,weapon:undefined},{v:false}),t2=p.A('看银炉童子','童子',0,0,0,{robe:0xd8dce0,weapon:undefined},{v:false});
 const gd=p.dyn(sc(weapon('gourd'),5),0,0,0),beam=p.dyn(C(MB(0xffe890,{transparent:true,opacity:.5}),.05,.6,1,0,0,0,0,0,0,8,true),0,0,0);
 p.onReset=()=>{gd.visible=false;beam.visible=false};
 p.story=[[5,'平顶山上，银角大王变作跌伤腿的道士骗唐僧，又遣来须弥、峨眉、泰山三座大山压住悟空',u=>{go(W,10,5.2,u);go(T,12.4,3.6,u);go(BJ,14.8,5.6,u);go(SS,17,4,u);go(MA,17,1,u);YJ.act='cast';JJ.act='laugh'}],
  [5,'唐僧、八戒、沙僧连白马都被拿进莲花洞，八戒被四马攒蹄吊在梁上',u=>{YJ.act='idle';[T,SS,MA].forEach((a,i)=>go(a,-12+i*2,-12,u,'run'));go(BJ,-.6,-8,u,'run');if(u>.8){pos(BJ).y=2.2;BJ.act='hang'}W.act='prone';act(xs,'cheer')}],
  [5,'悟空脱身，变化了来洞前叫战，自称"者行孙"。银角托出紫金红葫芦，底朝天、口朝地',u=>{[T,SS,MA].forEach(a=>vis(a,false));BJ.act='hang';pos(BJ).y=2.2;go(W,3,2,u,'run');go(YJ,-4,0,u);if(u>=1){YJ.act='cast';look(YJ,W)}gd.visible=u>.6;gd.position.set(pos(YJ).x+.6,3.6,pos(YJ).z+.6);gd.rotation.z=PI}],
  [5,'"者行孙！我叫你一声，你敢应么？"悟空忍不住应了一声——飕地被吸进葫芦里去',u=>{YJ.act='cast';beam.visible=u>.25&&u<.9;const k=seg(u,.3,.9);beam.position.set((pos(YJ).x+.6+pos(W).x)/2,2.6,(pos(YJ).z+.6+pos(W).z)/2);beam.scale.set(3,Math.hypot(pos(W).x-pos(YJ).x,pos(W).z-pos(YJ).z),3);beam.rotation.set(0,0,PI/2-.25);size(W,1,.05,k);pos(W).x=lerp(3,pos(YJ).x+.6,k);pos(W).y=lerp(0,3.4,k);if(k>=1)vis(W,false);BJ.act='hang'}],
  [5,'悟空变作小虫飞出，又拔毫毛变个假葫芦，把真葫芦调换到手，反过来叫："银角大王！"',u=>{gd.visible=true;vis(W,true);size(W,.05,1,seg(u,0,.3));pos(W).set(4,0,3);pos(W).y=0;W.act=u>.5?'cast':'laugh';if(u>.5){gd.position.set(4.6,3.2,3.4);beam.visible=u<.95;beam.position.set((4.6+pos(YJ).x)/2,2.6,(3.4+pos(YJ).z)/2);const k=seg(u,.6,1);size(YJ,1,.05,k);pos(YJ).y=k*3}}],
  [5,'银角应声被装了进去。金角大王放声大哭，提七星剑来拼命，也被悟空用净瓶装了',u=>{vis(YJ,false);beam.visible=false;go(JJ,0,1,seg(u,0,.4),'run');JJ.act=u>.4&&u<.7?'fight':JJ.act;W.act=u<.7?'fight':'cast';look(W,JJ);if(u>.7){size(JJ,1,.05,(u-.7)/.3);pos(JJ).y=(u-.7)*8}act(xs,'fear')}],
  [5,'太上老君赶来讨宝贝："葫芦是我盛丹的，净瓶是我盛水的。那两个怪，是我看金炉、看银炉的童子。"',u=>{vis(JJ,false);vis(LJ,true);pos(LJ).set(4,lerp(16,2.5,ez(u)),lerp(-20,-1,ez(u)));W.act='point';look(W,LJ);[T,SS,MA].forEach((a,i)=>{vis(a,true);pos(a).set(-9+i*2.2,0,-6+i);a.act='idle'});pos(BJ).y=lerp(2.2,0,u);BJ.act='idle'}],
  [5,'老君揭开葫芦与净瓶，倒出两股仙气，用手一指，仍化为金、银二童子，随他回兜率宫去了',u=>{LJ.act='cast';for(const [t,x] of[[t1,1],[t2,2.6]]){vis(t,true);pos(t).set(x,lerp(3,2.5,u),1);size(t,.05,1,seg(u,0,.5));t.act='bow'}puff(p,{x:1.8,y:2,z:1},Math.sin(PI*seg(u,0,.5)),1);if(u>.6){const k=(u-.6)/.4;[LJ,t1,t2].forEach(a=>pos(a).y=2.5+k*14)}gd.visible=u<.2}]];
});
// ============ 21 火云洞 ============
place('火云洞','号山枯松涧火云洞。牛魔王的儿子红孩儿，炼成三昧真火，连龙王的雨也浇不灭。',p=>{
 p.add(cave(5.5,'火云洞',{seed:101,m:M(0xf0d8c8,'rock')}),-10,0,-12);p.add(peak(12,26,102,0,0,0,M(0xf0d8c8,'rock')),12,0,-20);for(let i=0;i<6;i++){const g=G('');g.add(TB(M(0x5a4a40,'bark'),[[0,0,0],[R(-.5,.5),2.5,0],[R(-1,1),5,R(-.5,.5)]],.25,6,6,.6));for(let k=0;k<3;k++)g.add(TB(M(0x5a4a40,'bark'),[[0,2+k,0],[R(-1.5,1.5),3+k,R(-1,1)]],.08,3,5,.6));p.add(g,-20+i*8+R(2),0,-4-R(6))}
 const carts=[];for(let i=0;i<5;i++){const c=G('cart');c.add(B(M(0x8a5a3a,'wood'),1.2,.5,1.6,0,.7,0));for(const s of[-1,1])c.add(TR(M(0x3a2a20),.45,.08,s*.65,.45,0,0,PI/2,0));const f=flame(3,.7,1.8);f.position.y=.9;c.add(f);p.dyn(c,-8+i*1.9,0,-3+Math.abs(i-2)*.8);carts.push(c)}tickFlames(p);
 const fire=p.dyn(flame(12,5,5),4,0,2);
 const {W,T,M:MA,B:BJ,S:SS}=party(p,24,4),HH=p.A('红孩儿','红孩儿',-6,-7,.3),GY=p.A('观音菩萨','观音',0,-30,0,{base:'cloud'},{y:16,v:false}),SC=p.A('善财童子','善财',0,0,0,null,{v:false}),LW=p.A('龙王','龙王',10,-6,-.5,{base:'cloud'},{y:12,v:false}),xs=[p.A('六健将·云里雾','小妖红',-13,-5,.5),p.A('六健将·急如火','小妖红',-2,-9,-.2),p.A('六健将·快如风','小妖',-15,0,.8)];
 const lt=p.dyn(lotusBase(1.6),0,0,0),kn=G('knives');for(let i=0;i<12;i++){const a=i/12*PI*2;kn.add(sc(C(M(0xdfe6ea),.001,.12,1.6,Math.cos(a)*1,.8,Math.sin(a)*1,0,0,0,4),1,1,.4))}p.dyn(kn,0,0,0);
 p.onReset=()=>{fire.userData.k=0;lt.visible=false;kn.visible=false;carts.forEach(c=>c.children.forEach(f=>{if(f.name==='flame')f.userData.k=.3}))};
 p.story=[[5,'红孩儿变作被吊在树上的小孩哄骗唐僧，一阵旋风，把唐僧摄进了火云洞',u=>{go(W,10,5.2,u);go(BJ,14.8,5.6,u);go(SS,17,4,u);go(MA,17,1,u);go(T,-10,-13,seg(u,.5,1),'hang');pos(T).y=Math.sin(PI*seg(u,.5,1))*4;if(u>=1)vis(T,false);HH.act='laugh'}],
  [5,'悟空上门认亲："我与你父亲牛魔王是结拜兄弟。"红孩儿哪里肯信，推出五辆小车',u=>{go(W,3,2,u,'run');W.act=u>=1?'point':W.act;go(HH,-4,-1,u);carts.forEach((c,i)=>{c.position.z=lerp(-3+Math.abs(i-2)*.8,-.5+Math.abs(i-2)*.8,u)})}],
  [5,'红孩儿一手举火尖枪，一手捏拳，往自家鼻子上捶了两拳，口里喷出火来——五辆车上火光涌出',u=>{HH.act=u<.4?'eat':'cast';carts.forEach(c=>c.children.forEach(f=>{if(f.name==='flame')f.userData.k=.3+u*1.5}));fire.userData.k=seg(u,.4,1);W.act=u>.5?'hurt':'fight'}],
  [5,'这是三昧真火。悟空请来四海龙王下雨，谁知雨水如火上浇油，越泼越旺，悟空被烟火逼得火气攻心',u=>{vis(LW,true);LW.act='cast';fire.userData.k=1+.4*Math.sin(u*20);W.act=u<.6?'hurt':'lie';go(W,8,4,seg(u,0,.6),'hurt');BJ.act='fear'}],
  [5,'观音菩萨亲自前来。把净瓶中的海水倾出，又将莲台留在山坡上，自己隐去',u=>{vis(LW,false);fire.userData.k=1-u;vis(GY,true);pos(GY).set(2,lerp(16,3,ez(u)),lerp(-20,-4,ez(u)));GY.act='cast';lt.visible=u>.6;lt.position.set(0,0,2);W.act='idle';carts.forEach(c=>c.children.forEach(f=>{if(f.name==='flame')f.userData.k=.3}))}],
  [5,'红孩儿见了莲台，学着菩萨盘手盘脚坐在当中',u=>{hop(HH,0,2,u,2,1);if(u>=1){HH.act='sit';turn(HH,0)}GY.act='idle'}],
  [5,'菩萨用杨柳枝往下一指，叫声"退！"——莲台化作三十六把天罡刀，把妖精穿通了两腿',u=>{GY.act='cast';lt.visible=u<.3;kn.visible=u>=.3;kn.position.set(0,0,2);kn.scale.y=ez(seg(u,.3,.6));HH.act=u>.4?'hurt':'sit';pos(HH).y=1}],
  [6,'又抛出五个金箍儿，套在他头顶与手脚上。红孩儿合掌下拜，从此做了善财童子，一步一拜拜到落伽山',u=>{kn.visible=u<.3;pos(HH).y=lerp(1,0,seg(u,0,.3));morph(p,HH,SC,seg(u,.3,.7));if(u>.7){SC.act='kneel';look(SC,GY)}vis(T,u>.6);pos(T).set(-9,0,-6);T.act='pray';turn(T,.5);act(xs,'fear');W.act='laugh'}]];
});
// ============ 22 车迟国 ============
place('车迟国','车迟国敬道灭僧。虎力、鹿力、羊力三位国师与悟空斗法：求雨、坐禅、隔板猜物、砍头下油锅。',p=>{
 p.add(hall(16,8,6,{roof:0xd8b040,wall:0xf4e0c0,tiers:2,name:'车迟国'}),0,0,-16);p.add(wallRun(20,4,-20,-12));p.add(wallRun(20,4,20,-12));p.add(hall(6,5,3.4,{roof:0x5a7a6a,name:'三清观'}),-18,0,-2,.5);
 for(const x of[-8,8]){const g=G('');for(let i=0;i<6;i++)g.add(tableSet(2.2,0x8a5a3a).translateY(i*.9));p.add(g,x,0,-4);p.add(B(M(0xb8281f,'cloth'),1.4,.3,1.4),x,5.6,-4)}
 p.add(C(M(0x3a3a40),1.6,1.2,1.4,0,0,0,0,0,0,14),14,.9,4);const oil=p.dyn(flame(5,1.4,1.2),14,0,4);tickFlames(p);
 const {W,T,M:MA,B:BJ,S:SS}=party(p,24,7),KG=p.A('车迟国王','国王',0,-8,0,null,{y:2}),HL=p.A('虎力大仙','虎力大仙',-7,-1,.5),LL=p.A('鹿力大仙','鹿力大仙',-10,1,.6),YL=p.A('羊力大仙','羊力大仙',-12,3.5,.8),HQ=p.A('黄毛虎（原形）','虎',0,0,0,null,{v:false}),LQ=p.A('白毛角鹿（原形）','鹿',0,0,0,null,{v:false}),YQ=p.A('羚羊（原形）','羊',0,0,0,null,{v:false}),LW=p.A('东海龙王','龙王',0,-10,0,{base:'cloud'},{y:14,v:false}),hs=[p.A('和尚','僧人',16,-4,-1,null,{act:'carry'}),p.A('和尚','僧人',18,-3,-1,null,{act:'carry'})];
 const rain=[];for(let i=0;i<60;i++){const m=new THREE.Mesh(boxG,MB(0x6a8a9a));m.scale.set(.03,1,.03);m.userData.q=[R(-18,18),R(16),R(-12,10)];p.dyn(m);rain.push(m)}let rk=0;p.ticks.push((t,dt)=>rain.forEach(m=>{const q=m.userData.q;q[1]=(q[1]+16-dt*22)%16;m.visible=rk>0;m.position.set(q[0],q[1],q[2])}));
 p.onReset=()=>{rk=0;oil.userData.k=.4};
 p.story=[[5,'车迟国三个国师二十年前求雨有功，国王从此敬道灭僧，五百和尚被罚做苦工拉车',u=>{go(W,10,6,u);go(T,12.4,4.6,u);go(BJ,14.8,6.6,u);go(SS,17,5,u);go(MA,17,2,u);act([HL,LL,YL],'laugh');hs.forEach(h=>h.act='carry')}],
  [6,'第一场赌求雨。虎力大仙登坛摇令牌——悟空早上天拦住风婆雷公："等我棍子往上指才许下雨！"',u=>{hop(HL,-8,-4,seg(u,0,.3),6,5.8);if(u>.3){HL.act='cast';pos(HL).y=5.8}vis(LW,true);LW.act='idle';KG.act='point'}],
  [5,'轮到唐僧登坛，悟空把金箍棒望空一指：风来！云起！雷鸣！雨下！满城水漫',u=>{hop(HL,-7,-1,seg(u,0,.2),4,0);hop(T,8,-4,seg(u,0,.3),6,5.8);if(u>.3){T.act='pray';pos(T).y=5.8;turn(T,0)}W.act='point';LW.act='cast';rk=u>.4?1:0}],
  [5,'又赌"云梯显圣"坐禅、隔板猜枚，三个国师连输几阵',u=>{rk=0;vis(LW,false);hop(HL,-8,-4,seg(u,0,.3),6,5.8);if(u>.3){HL.act='sit';pos(HL).y=5.8}T.act='sit';W.act='laugh';if(u>.7){HL.act='hurt';pos(HL).y=lerp(5.8,0,(u-.7)/.3)}}],
  [5,'虎力大仙不服，要赌砍头。头落地叫声"头来"——却被悟空拔毫毛变条黄犬衔走了',u=>{hop(T,12,4.6,seg(u,0,.3),5,0);pos(HL).y=0;go(HL,-2,3,seg(u,0,.4));HL.act=u>.6?'lie':'laugh';if(u>.6)morph(p,HL,HQ,(u-.6)/.4);W.act='laugh'}],
  [4.5,'红光迸出，倒在尘埃——原来是一只无头的黄毛虎',u=>{HQ.act='lie';KG.act='fear';LL.act='fear'}],
  [5,'鹿力大仙赌剖腹剜心，被悟空毫毛变的饿鹰抓走了五脏，现出原形，是一只白毛角鹿',u=>{go(LL,-5,5,seg(u,0,.4));LL.act=u>.4?'hurt':LL.act;morph(p,LL,LQ,seg(u,.6,1),1);if(u>=1)LQ.act='lie'}],
  [5,'羊力大仙下滚油锅洗澡，仗着一条冷龙护住锅底。悟空叫龙王收了冷龙，他挣不出来，现形是只羚羊',u=>{hop(YL,14,4,seg(u,0,.4),5,1.2);oil.userData.k=.4+u;YL.act='hurt';if(u>.6){morph(p,YL,YQ,(u-.6)/.4,2);YQ.act='lie'}}],
  [5,'国王这才醒悟，放了五百和尚，立下榜文：敬道，也敬僧',u=>{KG.act='bow';look(KG,T);hs.forEach(h=>{h.act='cheer'});W.act='laugh';T.act='pray'}]];
});
// ============ 23 通天河 ============
place('通天河','径过八百里，亘古少人行。河里的灵感大王每年要吃陈家庄一对童男童女。',p=>{
 const rv=river(p,120,22,-10,0,0,0xa8cdd0,.3);p.add(stoneTablet('通天河',3.6),5,0,-7);p.add(hut(6,4.4,3,{roof:0x6c7a80,tile:true}),17,0,-10,-.2);p.add(hut(5,4,2.8),22,0,-3,-.5);p.add(willow(6),8,0,-11);p.add(peak(10,22,111),24,0,-22);p.add(tableSet(2.4),10,0,0);
 const ice=new THREE.Mesh(new THREE.PlaneGeometry(22,120),mats(0xf4fbff,{map:tex('wall@4x12'),transparent:true,opacity:.92}));ice.rotation.x=-PI/2;p.dyn(ice,-10,.24,0);
 const {W,T,M:MA,B:BJ,S:SS}=party(p,25,5),LG=p.A('灵感大王','灵感大王',-8,0,PI/2,null,{y:-5,v:false}),JY=p.A('金鱼（原形）','金鱼',0,0,0,null,{v:false}),GY=p.A('观音菩萨','观音',-2,-30,0,{item:'fishbasket',hat:undefined,hairT:'bun',halo:false,base:'cloud'},{y:16,v:false}),LY=p.A('老鼋','老鼋',-30,2,PI/2,null,{y:-3,v:false}),CC=p.A('陈澄','老者',14,-5,-.4),nn=p.A('童男陈关保','童男',16,-6,-.4),nv=p.A('童女一秤金','童女',17.4,-5.4,-.5),f1=p.A('孙悟空（变作童男）','童男',0,0,0,null,{v:false}),f2=p.A('猪八戒（变作童女）','童女',0,0,0,{fat:1.5},{v:false});
 p.onReset=()=>{ice.visible=false};
 p.story=[[5,'通天河边陈家庄，家家啼哭：灵感大王一年一祭，今年轮到陈家献出童男童女',u=>{go(W,12,5.2,u);go(T,14.4,3.6,u);go(BJ,16.8,5.6,u);go(SS,19,4,u);go(MA,19,1,u);CC.act='bow';look(CC,T)}],
  [5,'悟空变作童男陈关保，八戒变作童女一秤金，被抬到灵感庙里当祭品',u=>{go(W,9,1,seg(u,0,.4));go(BJ,11,1,seg(u,0,.4));morph(p,W,f1,seg(u,.4,1));morph(p,BJ,f2,seg(u,.4,1),1)}],
  [5,'妖怪刚要动口，八戒现了本相一钯筑去，打落两片冰盘大的鱼鳞。妖怪化阵狂风钻入河中',u=>{vis(LG,true);pos(LG).set(lerp(-8,6,seg(u,0,.4)),lerp(-5,0,seg(u,0,.3)),0);morph(p,f2,BJ,seg(u,.4,.7),1);morph(p,f1,W,seg(u,.4,.7));if(u>.7){BJ.act='fight';W.act='fight';pos(LG).set(lerp(6,-8,(u-.7)/.3),lerp(0,-5,(u-.7)/.3),0)}}],
  [5,'妖怪依了鳜婆之计，夜里降下大雪，把八百里通天河冻得结结实实',u=>{vis(LG,false);ice.visible=true;ice.material.opacity=u*.92;rv.visible=true;W.act='idle';BJ.act='idle'}],
  [5,'唐僧取经心切，踏冰而行。走到河心，冰面迸裂，唐僧落水，被妖怪捉进水鼋之第',u=>{go(T,-8,2,seg(u,0,.7));go(W,0,3,seg(u,0,.7));if(u>.7){pos(T).y=-(u-.7)*12;T.act='fear';ice.material.opacity=.92*(1-(u-.7)/.3);vis(LG,true);pos(LG).set(-9,-2,1)}}],
  [5,'悟空请来观音。菩萨连妆也来不及梳，在紫竹林里编了个竹篮，赶到河边，系着丝绦抛入水中',u=>{ice.visible=false;vis(T,false);vis(LG,false);vis(GY,true);pos(GY).set(0,lerp(16,1,ez(u)),lerp(-20,-1,ez(u)));turn(GY,-PI/2);GY.act=u>.7?'give':'idle';W.act='bow';look(W,GY)}],
  [5,'念动颂子："死的去，活的住！"提起篮儿——里面一尾亮灼灼的金鱼，还眨眼动鳞',u=>{GY.act='give';vis(JY,true);pos(JY).set(pos(GY).x-1.6,lerp(-1,2.4,ez(u)),pos(GY).z+.3);JY.g.rotation.z=.3*Math.sin(u*30)}],
  [6,'原来是菩萨莲花池里听经的金鱼。妖氛散尽，河中老鼋浮出水面，驮着师徒四众安然渡过通天河',u=>{fly(GY,6,16,-20,u,'idle');pos(JY).set(pos(GY).x-1.6,pos(GY).y+1.4,pos(GY).z);vis(LY,true);pos(LY).set(lerp(-22,-10,u),lerp(-3,0,seg(u,0,.3)),2);vis(T,u>.4);if(u>.4){pos(T).set(pos(LY).x,2,2);T.act='pray';turn(T,-PI/2);pos(W).set(pos(LY).x+2.4,1.9,2.6);W.act='idle';turn(W,-PI/2)}CC.act='bow'}]];
});
// ============ 24 金兜山 ============
place('金兜山','金兜山金兜洞。独角兕大王有个白森森的圈子——金刚琢，无论什么兵器、水火，都能套去。',p=>{
 p.add(cave(6,'金兜洞',{seed:121}),-10,0,-13);p.add(peak(13,28,122),12,0,-22);p.add(peak(8,16,123),23,0,-8);p.add(pine(7),-19,0,-3);p.add(pine(6),5,0,-10);p.add(rockPile(2,5),-2,0,-9);
 const circ=p.dyn(TR(MB(0xffd040),3,.07,0,0,0,PI/2),14,.15,4);
 const {W,T,M:MA,B:BJ,S:SS}=party(p,16,4),SD=p.A('独角兕大王','兕大王',-9,-7,.4),QN=p.A('青牛（原形）','青牛',0,0,0,null,{v:false}),LJ=p.A('太上老君','太上老君',2,-30,0,{base:'cloud',weapon:'fan'},{y:16,v:false}),NZ=p.A('哪吒','哪吒',10,-8,-.6,null,{y:8,v:false}),LT=p.A('托塔李天王','托塔天王',14,-9,-.6,{base:'cloud'},{y:8,v:false}),HD=p.A('火德星君','仙官',6,-10,-.3,{robe:0xd8402a,base:'cloud',weapon:'firespear'},{y:8,v:false}),xs=[p.A('小妖','小妖',-14,-5,.6),p.A('小妖','狼妖',-4,-9,-.1),p.A('小妖','小妖红',-15,0,.9)];
 const ring=p.dyn(TR(MB(0xf8f8ff),.7,.1),0,0,0),stf=p.dyn(sc(weapon('jingu'),1.5),0,0,0);
 p.onReset=()=>{ring.visible=false;stf.visible=false;ring.scale.setScalar(1)};
 const throwRing=(u,tx,ty,tz)=>{ring.visible=true;const k=ez(u);ring.position.set(lerp(pos(SD).x+1,tx,k),lerp(4,ty,k)+Math.sin(PI*k)*3,lerp(pos(SD).z+1,tz,k));ring.rotation.x=u*18;ring.scale.setScalar(1+k*1.5)};
 p.story=[[5,'悟空去化斋，用金箍棒在地上画了个圈子："师父只在圈里坐着，强似铜墙铁壁。"',u=>{W.act=u<.5?'point':W.act;if(u>.5)fly(W,30,6,10,(u-.5)*2,'fly');T.act='sit';pos(T).set(14,0,4)}],
  [5,'八戒、沙僧耐不住，撺掇师父出了圈子，误入妖洞，穿了纳锦背心，被捆翻拿住',u=>{[T,BJ,SS,MA].forEach((a,i)=>go(a,-9+i*1.6,-12,u));if(u>=1)[T,BJ,SS,MA].forEach(a=>vis(a,false));SD.act='laugh'}],
  [5,'悟空打上门来，与独角兕大王战了三十合。那魔王取出一个亮灼灼白森森的圈子，往空抛起',u=>{fly(W,-2,0,0,seg(u,0,.4),'fly');go(SD,-6,-2,seg(u,0,.4));if(u>.4){W.act='fight';SD.act=u>.75?'cast':'fight';look(W,SD);look(SD,W)}if(u>.75)throwRing((u-.75)*4,pos(W).x,3,pos(W).z)}],
  [4.5,'叫声"着！"唿喇一下，把金箍棒收做一条，套将去了。悟空赤手空拳，翻筋斗逃了性命',u=>{wp(W,false);stf.visible=u<.8;stf.position.set(lerp(pos(W).x,-8,u),3+Math.sin(PI*u)*2,lerp(pos(W).z,-10,u));stf.rotation.z=u*12;ring.position.copy(stf.position);ring.scale.setScalar(1.5);W.act='fear';hop(W,6,4,seg(u,.3,1),4);SD.act='laugh';act(xs,'cheer')}],
  [6,'悟空上天搬救兵：李天王、哪吒的六般兵器，火德星君的火龙火马，水德星君的黄河水，一概被那圈子套去',u=>{ring.visible=false;[NZ,LT,HD].forEach((a,i)=>{vis(a,true);a.act=u<.5?'fight':'fear';if(a.J.wp)a.J.wp.visible=u<.6});SD.act=u>.4&&u<.7?'cast':'laugh';if(u>.4&&u<.7)throwRing((u-.4)/.3,10,8,-8);else ring.visible=false}],
  [5,'如来暗示悟空去找太上老君。老君一查，果然是看牛童子瞌睡，走了青牛，偷了金刚琢',u=>{[NZ,LT,HD].forEach(a=>vis(a,false));vis(LJ,true);pos(LJ).set(2,lerp(16,2.6,ez(u)),lerp(-20,-2,ez(u)));W.act='bow';look(W,LJ);SD.act='idle'}],
  [5,'老君在山峰上喝道："那牛儿还不归家，更待何日？"把芭蕉扇搧了两搧，圈子飞回手中',u=>{LJ.act='fan';SD.act=u>.4?'fear':'cast';ring.visible=true;const k=ez(u);ring.position.set(lerp(pos(SD).x,pos(LJ).x,k),lerp(4,4.6,k),lerp(pos(SD).z,pos(LJ).z,k));ring.rotation.x=u*18}],
  [5,'那怪力软筋麻，现了本相——原来是一只青牛。老君将金刚琢穿了鼻子，跨上牛背，径归兜率宫',u=>{ring.visible=false;morph(p,SD,QN,seg(u,0,.5));if(u>.5){const k=(u-.5)*2;pos(LJ).set(lerp(2,pos(QN).x,k),lerp(2.6,2.2,k),lerp(-2,pos(QN).z,k));LJ.act='ride'}[T,BJ,SS,MA].forEach((a,i)=>{vis(a,true);pos(a).set(-12+i*2,0,-8+i*.5);a.act='idle'});wp(W,true);W.act='laugh';act(xs,'fear')}]];
 const o0=p.onReset;p.onReset=()=>{o0()};
});
// ============ 25 女儿国 ============
place('女儿国','西梁女国，举国无一男子。女王要招唐僧为夫；毒敌山的蝎子精又把唐僧一阵风摄去。',p=>{
 p.add(hall(15,8,5.5,{roof:0xe090a8,wall:0xf8ece0,col:0xc85a7a,tiers:2,name:'西梁女国'}),4,0,-16);p.add(gate(6,5,'迎阳驿',{roof:0xe090a8,col:0xc85a7a}),20,0,2,-PI/2);river(p,70,7,-14,0,0,0xb8d8d0,.3);p.add(stoneTablet('子母河',2.6),-9,0,6);p.add(willow(6),-8,0,-6);p.add(tree(5,0xe8a8b8),12,0,-6);p.add(tree(5,0xe8a8b8),-3,0,-10);
 p.add(cave(4,'琵琶洞',{seed:131}),-24,0,-10);
 const {W,T,M:MA,B:BJ,S:SS}=party(p,-4,6,{dir:1}),NW=p.A('女儿国国王','女王',4,-8,0,null,{y:1}),ng=[p.A('女太师','女官',1,-6,.2),p.A('驿丞','女官',7,-6,-.2,{robe:0x5a8a9a}),p.A('女兵','女兵',-1,-3,.3),p.A('女兵','女兵',9,-3,-.3),p.A('百姓','妇人',14,6,-2),p.A('百姓','妇人',16,8,-2.2,{robe:0x8ab0c0})],XZ=p.A('蝎子精','蝎子精',-22,-6,PI/2),XQ=p.A('蝎子精（原形）','蝎子',0,0,0,null,{v:false}),MR=p.A('昴日星官','昴日星官',-6,-30,0,{base:'cloud'},{y:16,v:false}),GJ=p.A('昴日星官（本相）','大公鸡',0,0,0,null,{v:false});
 const b1=p.dyn(S(M(0xeadba8,'cloth'),.5),0,0,0),b2=p.dyn(S(M(0x2a2a30,'cloth'),.7),0,0,0);
 p.onReset=()=>{b1.visible=b2.visible=false;[T,W,BJ,SS,MA].forEach(a=>turn(a,PI/2))};
 p.story=[[5,'师徒过子母河，唐僧、八戒口渴，喝了河里的水——不多时，肚子渐渐大了起来',u=>{T.act=u<.5?'eat':'hurt';BJ.act=u<.5?'eat':'hurt';b1.visible=b2.visible=u>.5;b1.position.set(pos(T).x+.5,1.7,pos(T).z);b2.position.set(pos(BJ).x+.6,1.7,pos(BJ).z);b1.scale.setScalar(.6*seg(u,.5,1));b2.scale.setScalar(.85*seg(u,.5,1))}],
  [4.5,'这河水饮了便成胎气。悟空赶去解阳山破儿洞，讨来落胎泉水，才解了胎气',u=>{hop(W,-2,8,seg(u,0,.5),5);b1.scale.setScalar(.6*(1-seg(u,.5,1)));b2.scale.setScalar(.85*(1-seg(u,.5,1)));if(u>.6){T.act='idle';BJ.act='laugh'}}],
  [5,'进了西梁女国，满街妇女鼓掌欢笑："人种来了！人种来了！"',u=>{b1.visible=b2.visible=false;go(W,10,6,u);go(T,7.6,4.6,u);go(BJ,5.2,6.6,u);go(SS,3,5,u);go(MA,3,2,u);act(ng.slice(4),'cheer')}],
  [5,'女王见唐僧相貌堂堂，愿以一国之富，招御弟为夫，自己做王后',u=>{go(NW,5.6,1,u);if(u>=1){NW.act='give';look(NW,T)}T.act='pray';turn(T,PI);BJ.act='laugh'}],
  [5,'悟空定下"假亲脱网"之计。倒换了关文，送出城外，唐僧拱手："陛下请回，让贫僧取经去也。"',u=>{go(T,-2,5,u);go(W,-4,7,u);go(BJ,-6,6,u);go(SS,-8,5,u);go(MA,-6,3,u);go(NW,2,3,u);if(u>=1){NW.act='fear';T.act='bow';look(T,NW)}}],
  [4.5,'路旁闪出个女子："唐御弟，哪里走！"一阵旋风，把唐僧摄到毒敌山琵琶洞',u=>{go(XZ,-3,4,seg(u,0,.5),'run');if(u>.5){go(XZ,-22,-7,seg(u,.5,1),'run');pos(T).set(pos(XZ).x+.8,1.4,pos(XZ).z);T.act='hang'}NW.act='fear'}],
  [5,'悟空、八戒打上门去。那女妖使一柄三股叉，又把尾上"倒马毒桩"一蜇，悟空头疼、八戒嘴肿',u=>{vis(T,false);go(W,-17,-3,seg(u,0,.4),'run');go(BJ,-16,-1,seg(u,0,.4),'run');go(XZ,-20,-5,seg(u,0,.3));if(u>.4){XZ.act='fight';W.act=u>.7?'hurt':'fight';BJ.act=u>.8?'hurt':'fight'}}],
  [5,'观音指点：请光明宫昴日星官。星官立在山坡上，现出本相——一只双冠子大公鸡，昂起头来约有六七尺高',u=>{vis(MR,true);pos(MR).set(-10,lerp(16,0,ez(seg(u,0,.5))),lerp(-20,2,ez(seg(u,0,.5))));morph(p,MR,GJ,seg(u,.5,1));if(u>=1){GJ.act='crow';look(GJ,XZ)}XZ.act='fight'}],
  [5,'对妖精叫了一声，那怪即时现了本相，是个琵琶来大小的蝎子精；再叫一声，浑身酥软，死在坡前',u=>{GJ.act='crow';morph(p,XZ,XQ,seg(u,0,.5),1);XQ.act=u<.7?'fight':'idle';if(u>.7)XQ.g.rotation.z=PI*(u-.7)/.3;vis(T,u>.6);pos(T).set(-21,0,-3);T.act='pray';W.act='laugh'}]];
});
// ============ 26 火焰山 ============
place('火焰山','八百里火焰，周围寸草不生。要过此山，须借铁扇公主的芭蕉扇——悟空三调芭蕉扇。',p=>{
 const pk=[[-14,-22,14,30],[2,-26,16,36],[18,-20,12,26],[-26,-10,9,18],[27,-8,8,16]];pk.forEach((q,i)=>p.add(peak(q[2],q[3],141+i,0,0,0,redRockM),q[0],0,q[1]));
 const fls=pk.map((q,i)=>p.dyn(flame(8,q[2]*.5,q[3]*.5),q[0],q[3]*.35,q[1]+q[2]*.25));for(let i=0;i<7;i++)fls.push(p.dyn(flame(4,1.6,3.5),-20+i*7+R(2),0,-9-R(3)));tickFlames(p);
 p.add(cave(4,'芭蕉洞',{seed:149,m:M(0xd8e0c8,'rock')}),22,0,6,-.9);p.add(tree(4,0x6a9a5a),17,0,10);
 const {W,T,M:MA,B:BJ,S:SS}=party(p,-18,7,{dir:1}),TS=p.A('铁扇公主','铁扇公主',19,5,-PI/2),NM=p.A('牛魔王','牛魔王',26,-2,-PI/2,null,{v:false}),BN=p.A('牛魔王（原形·大白牛）','大白牛',0,0,0,null,{v:false}),NZ=p.A('哪吒','哪吒',6,-6,0,null,{y:9,v:false}),LT=p.A('托塔李天王','托塔天王',10,-8,-.4,{base:'cloud'},{y:9,v:false}),TD2=p.A('火焰山土地','土地',-10,3,1),fb=p.A('假八戒（牛魔王所变）','八戒',0,0,0,null,{v:false});
 const bigfan=p.dyn(sc(weapon('fan'),4),0,0,0);
 const setF=k=>fls.forEach(f=>f.userData.k=k);
 p.onReset=()=>{setF(1);bigfan.visible=false;[T,W,BJ,SS,MA].forEach(a=>turn(a,PI/2))};
 p.story=[[5,'火焰山八百里火焰，四周围寸草不生。土地说：这火原是大圣当年蹬倒八卦炉，落下的几块火砖',u=>{TD2.act='point';look(TD2,W);W.act='idle';look(W,TD2);T.act='fear'}],
  [5,'悟空去翠云山借芭蕉扇。铁扇公主恨他害了红孩儿，取扇一搧——把悟空搧出五万余里，直到小须弥山',u=>{go(W,12,5,seg(u,0,.4),'run');if(u>.4){TS.act='fan';const k=(u-.4)/.6;pos(W).set(lerp(12,-40,k),k*14,5);W.act='hurt';W.g.rotation.z=k*14}}],
  [5,'悟空得了定风丹回来，又变个蟭蟟虫钻进她肚里。罗刹女疼痛难禁，却给了一把假扇，越搧火越旺',u=>{W.g.rotation.z=0;pos(W).set(lerp(-30,-6,u),0,5);W.act=u>.6?'fan':'run';TS.act=u<.5?'hurt':'laugh';if(u>.6)setF(1+(u-.6)*2)}],
  [5,'二调：悟空偷了金睛兽，变作牛魔王模样，哄得罗刹女把真扇交了出来',u=>{setF(1);go(W,16,5,seg(u,0,.4));W.act='idle';TS.act=u>.5?'give':'idle';look(TS,W);bigfan.visible=u>.7;bigfan.position.set(pos(W).x,3.4,pos(W).z);if(TS.J.wp)TS.J.wp.visible=u<.7}],
  [5,'牛魔王闻讯赶来，摇身变作猪八戒的模样迎上去："师兄辛苦，等我来拿扇子。"又把扇子骗了回去',u=>{go(W,2,6,seg(u,0,.4));bigfan.position.set(pos(W).x,3.4,pos(W).z);vis(fb,u>.2);pos(fb).set(lerp(20,4.5,seg(u,.2,.6)),0,6);turn(fb,-PI/2);fb.act=u>.6?'give':'walk';if(u>.8){bigfan.position.set(pos(fb).x,3.4,pos(fb).z)}}],
  [4.5,'假八戒现了本相——正是牛魔王！两个撇了扇子，各使兵器，在火焰山下大战',u=>{bigfan.visible=false;if(TS.J.wp)TS.J.wp.visible=true;vis(NM,true);morph(p,fb,NM,seg(u,0,.5));if(u>.5){NM.act='fight';W.act='fight';look(NM,W);look(W,NM)}go(BJ,-6,8,u,'run')}],
  [6,'牛魔王斗不过，现出原身：一只大白牛，头如峻岭，眼若闪光，两只角似两座铁塔，身高八百丈',u=>{morph(p,NM,BN,seg(u,0,.5));if(u>.5){BN.act='roar';look(BN,W)}W.act='spin';hop(W,-4,6,seg(u,.5,1),3);BJ.act='fear'}],
  [5.5,'悟空也变得身高万丈。托塔李天王与哪吒领天兵赶到，哪吒砍下牛头，又长出一个；天王用照妖镜照住本相',u=>{size(W,1,2.2,seg(u,0,.3));W.act='fight';[NZ,LT].forEach(a=>{vis(a,true);a.act='fight'});pos(NZ).set(lerp(6,pos(BN).x-3,u),lerp(9,5,u),lerp(-6,pos(BN).z,u));BN.act=u>.7?'lie':'roar'}],
  [6,'牛王只叫："莫伤我命！情愿归顺佛家。"罗刹女献出真扇。悟空连搧四十九扇，火焰山大雨淙淙，永断火根',u=>{size(W,2.2,1,seg(u,0,.2));BN.act='lie';TS.act='kneel';go(W,-4,2,seg(u,.2,.4));W.act=u>.4?'fan':W.act;bigfan.visible=u>.4;bigfan.position.set(pos(W).x-.6,3+Math.sin(u*40),pos(W).z);look(W,{x:0,z:-20});setF(Math.max(.01,1-seg(u,.45,.95)));T.act='pray'}]];
});
