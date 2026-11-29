// ============ 27 小雷音寺 ============
place('小雷音寺','小西天小雷音寺。黄眉怪假扮佛祖，用金铙扣住悟空，又用人种袋把天兵神将一概装去。',p=>{
 p.add(hall(15,8,6,{roof:0xe0b83a,wall:0xf0d8a0,tiers:2,name:'小雷音寺'}),0,0,-16);p.add(pagoda(5,1.8,1.9),-16,0,-10);p.add(pagoda(5,1.8,1.9),16,0,-10);p.add(peak(13,28,151),-24,0,-22);p.add(pine(7),20,0,0);
 for(let i=0;i<10;i++)p.add(S(M(0x4a8a4a,'leaf'),.6,0,0,0,1.2,.8,1),10+R(-3,3)+i%3,.4,5+R(-2,3));p.add(hut(3,2.4,2),17,0,8,-.8);
 const {W,T,M:MA,B:BJ,S:SS}=party(p,24,4),FF=p.A('黄眉怪（假扮佛祖）','假佛',0,-7,0,null,{y:1.2}),HM=p.A('黄眉怪','黄眉怪',0,0,0,null,{v:false}),ML=p.A('弥勒佛','弥勒佛',14,-30,0,{base:'cloud'},{y:16,v:false}),lh=[];for(let i=0;i<4;i++)lh.push(p.A('假罗汉（小妖）','罗汉',(i<2?-1:1)*(4+(i%2)*2.4),-4+(i%2)*2,0));const KJ=p.A('亢金龙','青龙',-8,-30,0,{c:0xe2b23c,h:1.1},{y:15,v:false});
 const c1=p.dyn(sc(S(M(GOLD,'scale@3'),2.6),1,1,1),0,0,0),c2=p.dyn(S(M(GOLD,'scale@3'),2.6),0,0,0),bag=p.dyn(S(M(0xd8c8a0,'cloth'),1),0,0,0),melon=p.dyn(S(M(0x3f8a4f,'cloth'),.6,0,0,0,1,.85,1),0,0,0);
 p.onReset=()=>{c1.visible=c2.visible=bag.visible=melon.visible=false};
 p.story=[[5,'一座楼台殿阁，钟磬悠扬，山门上写着"小雷音寺"。悟空看出凶气，唐僧却执意下马参拜',u=>{go(W,10,5.2,u);go(T,6,2,u);go(BJ,12,6,u);go(SS,14,4,u);go(MA,15,1,u);if(u>=1){T.act='kneel';turn(T,-PI/2-.8)}FF.act='sit';act(lh,'pray')}],
  [5,'莲台上"佛祖"厉声高叫："孙悟空，见如来怎么不拜！"悟空举棒就打——半空丢下一副金铙',u=>{go(W,2,1,seg(u,0,.4),'run');W.act='fight';const k=seg(u,.5,1);c1.visible=c2.visible=k>0;c1.position.set(pos(W).x-6*(1-k),2+6*(1-k),pos(W).z);c2.position.set(pos(W).x+6*(1-k),2+6*(1-k),pos(W).z);c1.scale.set(2.6,2.6,2.6);c2.scale.set(2.6,2.6,2.6)}],
  [4.5,'咣的一声，把悟空连头带足合在金铙之内。"佛祖"现了妖身——原来是个黄眉大王',u=>{vis(W,false);c1.position.set(2,2,1);c2.position.copy(c1.position);morph(p,FF,HM,u);pos(HM).y=lerp(1.2,0,u);act(lh,'laugh');[T,BJ,SS].forEach(a=>a.act='fear')}],
  [5,'二十八宿前来搭救。亢金龙把角尖从合缝里硬钻进去，悟空在角上钻个孔，藏身其中，才被拔了出来',u=>{vis(KJ,true);pos(KJ).set(lerp(-8,-1,ez(u)),lerp(15,3,ez(u)),lerp(-20,1,ez(u)));turn(KJ,1.2);if(u>.8){vis(W,true);pos(W).set(-2,0,3);W.act='cheer';c1.position.x=2-(u-.8)*30;c2.position.x=2+(u-.8)*30;c1.position.y=c2.position.y=2-(u-.8)*8}}],
  [5,'悟空一棒打碎金铙。黄眉怪解下腰间旧白布搭包——人种袋，往上一抛，把悟空、二十八宿、五方揭谛统统装了去',u=>{c1.visible=c2.visible=false;HM.act='cast';bag.visible=true;const k=ez(u);bag.position.set(lerp(0,-1,k),3+Math.sin(PI*k)*5,lerp(-7,2,k));bag.scale.setScalar(1+k*2.5);size(KJ,1,.05,seg(u,.5,1));W.act='fight';hop(W,10,6,seg(u,.5,1),6)}],
  [5,'悟空独自逃脱，正无计可施，西南上一朵彩云——来了笑口常开的弥勒佛："那是我面前司磬的黄眉童儿。"',u=>{bag.visible=false;vis(KJ,false);vis(ML,true);pos(ML).set(12,lerp(16,0,ez(u)),lerp(-20,7,ez(u)));ML.act='laugh';W.act='bow';look(W,ML);HM.act='laugh'}],
  [5,'弥勒在山坡下变作种瓜叟，教悟空变成一个熟透的大西瓜，引那妖怪来吃',u=>{ML.act='idle';const k=seg(u,.2,.7);size(W,1,.05,k);melon.visible=k>.5;melon.position.set(10,.5,6);melon.scale.setScalar(.6*ez(k*2-1)+.01);puff(p,{x:10,y:0,z:6},Math.sin(PI*k),1);if(k>=1)vis(W,false);go(HM,7.5,5,seg(u,.5,1))}],
  [5,'妖怪接瓜张口便啃，悟空乘势一毂辘滚进咽喉，在肚里翻跟头、竖蜻蜓，疼得他满地打滚',u=>{melon.visible=u<.3;HM.act=u<.3?'eat':u<.6?'hurt':'lie';ML.act='laugh'}],
  [5,'弥勒现了本相，收了人种袋，把黄眉童子装进袋里带回极乐世界。悟空放出众神，救了师父',u=>{vis(W,true);size(W,.05,1,seg(u,0,.3));pos(W).set(6,0,7);W.act='laugh';bag.visible=true;bag.position.set(pos(ML).x-1.5,2.5,pos(ML).z);bag.scale.setScalar(1.6);size(HM,1,.05,seg(u,.2,.6));if(u>.6){vis(HM,false);pos(ML).y=(u-.6)*30;bag.position.y=2.5+(u-.6)*30}T.act='pray'}]];
});
// ============ 28 盘丝洞 ============
place('盘丝洞','盘丝岭盘丝洞，七个蜘蛛精在濯垢泉洗澡。她们肚脐里冒出丝绳，把唐僧吊在梁上。',p=>{
 p.add(cave(6,'盘丝洞',{seed:161}),-8,0,-13);p.add(peak(12,26,162),14,0,-22);p.add(pine(7),-19,0,-2);p.add(tree(5,0x8fae7a),18,0,-6);
 p.add(C(M(0xc8e8e4,'water@2'),5,5,.3,0,0,0,0,0,0,20),10,.16,-2);p.add(rockPile(1.3,8),10,0,-2).scale.set(3.6,1,3.6);p.add(stoneTablet('濯垢泉',2.2),16,0,-5);
 const wm=new THREE.MeshBasicMaterial({map:tex('web'),transparent:true,side:THREE.DoubleSide,depthWrite:false,alphaTest:.3});const webs=[[-8,6,-9.5,7,0],[-15,4,-3,6,1],[0,5,-8,6,-.6],[-4,3.4,2,5,.2]].map(q=>{const m=new THREE.Mesh(geo('pl',()=>new THREE.PlaneGeometry(1,1)),wm);m.scale.set(q[3],q[3],1);m.rotation.y=q[4];p.dyn(m,q[0],q[1],q[2]);return m});
 const cols=[0xd86a8a,0x6aa8d8,0xe8c040,0x8a6ab8,0x5ab08a,0xe88a4a,0xf0f0f0],sp=cols.map((c,i)=>p.A('蜘蛛精','蜘蛛精',7+Math.cos(i*.9)*4,-2+Math.sin(i*.9)*3.4,i,{robe:c},{act:'dance'})),sq=cols.map((c,i)=>p.A('蜘蛛精（原形）','蜘蛛',0,0,0,{c2:c},{v:false}));
 const {W,T,M:MA,B:BJ,S:SS}=party(p,26,7),BY=p.A('百眼魔君','百眼魔君',-22,6,PI/2,null,{v:false}),PL2=p.A('毗蓝婆菩萨','毗蓝婆',-6,-30,0,null,{y:16,v:false}),YG=p.A('孙悟空（变作饿老鹰）','鹰',0,0,0,null,{v:false}),WG=p.A('蜈蚣（原形）','青龙',0,0,0,{c:0x8a3a2a,maneC:0x1f1c1c,h:.8},{v:false});
 const rope=p.dyn(C(MB(0xfafafa),.04,.04,5),0,0,0),glow=p.dyn(S(MB(0xffe890,{transparent:true,opacity:.35}),1),0,0,0);
 p.onReset=()=>{rope.visible=glow.visible=false;webs.forEach(w=>w.visible=false)};
 p.story=[[5,'唐僧要亲自去化斋，走到一座庵林，见四个女子在窗前刺绣，三个在踢气球',u=>{go(T,2,3,u);sp.forEach((s,i)=>{s.act=i<3?'cheer':'idle'});[W,BJ,SS].forEach((a,i)=>go(a,20+i*2,7,u))}],
  [5,'女妖把唐僧哄进洞，肚脐里冒出鸭蛋粗细的丝绳，把他捆个"仙人指路"吊在梁上，又用丝篷罩了庄院',u=>{sp.forEach((s,i)=>{go(s,-4+i*1.4,-2+(i%2),seg(u,0,.4),'run');if(u>.4){s.act='cast';look(s,T)}});go(T,-8,-8,seg(u,.3,.7),'fear');rope.visible=u>.7;if(u>.7){pos(T).y=2;T.act='hang';rope.position.set(-8,6.6,-8)}webs.forEach(w=>{w.visible=u>.5;w.scale.setScalar(6*seg(u,.5,1))})}],
  [5,'七个女妖到濯垢泉洗澡。悟空变作一只饿老鹰，把衣架上七套衣服叼个精光',u=>{pos(T).y=2;sp.forEach((s,i)=>{go(s,10+Math.cos(i*.9)*3,-2+Math.sin(i*.9)*2.4,seg(u,0,.5),'run');if(u>.5){s.act='dance';pos(s).y=-1.1}});go(W,18,4,seg(u,0,.3),'run');morph(p,W,YG,seg(u,.3,.6));if(u>.6){YG.act='fly';pos(YG).set(10+Math.cos(u*20)*6,5+Math.sin(u*9),-2+Math.sin(u*20)*5);turn(YG,-u*20)}}],
  [5,'八戒抢着去打妖精，变作鲇鱼精在水里乱钻。女妖跳出泉来，放出丝绳，绊得他跌了个嘴啃地',u=>{vis(YG,u<.2);vis(W,u>.2);size(W,1,1,1);pos(W).set(19,0,5);W.act='laugh';go(BJ,12,1,seg(u,0,.4),'run');sp.forEach((s,i)=>{pos(s).y=lerp(-1.1,0,seg(u,.3,.5));if(u>.5)s.act='cast'});BJ.act=u>.6?'lie':BJ.act;webs[3].visible=u>.5;webs[3].position.set(12,2.5,1.5)}],
  [5,'悟空拔毫毛变出七十个小行者，各持双角叉棒，把丝绳搅断——七个女妖现了本相，是七只巴斗大的蜘蛛',u=>{webs.forEach(w=>w.visible=u<.4);go(W,8,2,seg(u,0,.3),'run');W.act='fight';sp.forEach((s,i)=>morph(p,s,sq[i],seg(u,.3,.8),i%3));if(u>.8)act(sq,'fight');BJ.act='idle'}],
  [5,'她们逃到黄花观，投奔师兄百眼魔君。那道士脱了皂袍，两胁下一千只眼迸放金光，把悟空罩在当中',u=>{vis(BY,true);go(BY,-4,4,seg(u,0,.4));sq.forEach((s,i)=>go(s,-10+i*1.5,7+(i%2)*2,seg(u,0,.5),'walk'));if(u>.5){BY.act='cast';glow.visible=true;glow.position.set(pos(W).x,2,pos(W).z);glow.scale.setScalar(4+Math.sin(u*40)*.4);W.act='hurt'}}],
  [5,'黎山老母指点，悟空请来紫云山千花洞的毗蓝婆菩萨。菩萨从衣领里取出一根绣花针，望空抛去',u=>{vis(PL2,true);pos(PL2).set(lerp(-6,3,ez(u)),lerp(16,1,ez(u)),lerp(-20,6,ez(u)));PL2.act=u>.7?'cast':'idle';glow.visible=u<.85;glow.position.set(pos(W).x,2,pos(W).z);W.act=u<.85?'hurt':'idle'}],
  [5,'金光顿破，那道士合了眼动弹不得，现出原形——一条七尺长短的大蜈蚣。这针是她儿子昴日星官在日眼里炼成的',u=>{morph(p,BY,WG,seg(u,0,.5));pos(WG).y=1;W.act='fight';if(u>.5)sq.forEach(s=>{s.act='idle';s.g.rotation.z=PI*seg(u,.5,.8)});rope.visible=false;pos(T).set(-6,lerp(2,0,u),-5);T.act='pray'}]];
});
// ============ 29 狮驼岭 ============
place('狮驼岭','八百里狮驼岭，三个魔头：青狮、白象、大鹏。骷髅若岭，骸骨如林，满城都是妖怪。',p=>{
 p.add(cave(6.5,'狮驼洞',{seed:171,m:M(0xc8c8c0,'rock')}),-8,0,-14);p.add(peak(15,34,172,0,0,0,M(0xc8c8c0,'rock')),12,0,-24);p.add(peak(9,20,173,0,0,0,M(0xc8c8c0,'rock')),24,0,-10);for(const [x,z] of[[-17,-3],[3,-8],[14,-4],[-14,6],[18,6]])p.add(sc(skullPile(10),1.6),x,0,z);p.add(pine(6),-21,0,2);
 for(const x of[-3,-13])p.add(banner(x===-3?'狮驼':'吃人',0x3a3a40,5),x,0,-7);
 const {W,T,M:MA,B:BJ,S:SS}=party(p,26,5),QS=p.A('青狮精（大魔王）','青狮精',-11,-6,.4),BX=p.A('白象精（二魔王）','白象精',-6,-7,.1),DP=p.A('大鹏金翅雕（三魔王）','大鹏',-1,-6,-.2),ZF=p.A('小钻风','小钻风',10,4,PI/2),QQ=p.A('青毛狮子（原形）','青狮',0,0,0,null,{v:false}),BQ=p.A('六牙白象（原形）','白象',0,0,0,null,{v:false}),DQ=p.A('大鹏（原形）','鹰',0,0,0,{c:0xc9a23a,c2:0xb8902a,h:3.2},{v:false}),WS=p.A('文殊菩萨','文殊',-14,-30,0,null,{y:16,v:false}),PX=p.A('普贤菩萨','普贤',-4,-30,0,null,{y:16,v:false}),RL=p.A('如来佛祖','如来',6,-34,0,{h:6},{y:22,v:false}),f0=p.A('孙悟空（变作小钻风）','小钻风',0,0,0,null,{v:false}),xs=[p.A('小妖','小妖',-16,-2,.7),p.A('小妖','狼妖',3,-9,-.3),p.A('小妖','小妖红',-15,3,.9),p.A('小妖','小妖',5,-4,-.6)];
 const bot=p.dyn(sc(weapon('vase'),14),0,0,0);
 p.onReset=()=>{bot.visible=false};
 p.story=[[5,'太白金星报信：狮驼岭三个魔头神通广大，手下小妖四万七八千。山坳里，小钻风敲着梆子巡山',u=>{go(W,16,5,u);go(T,22,4,u);pos(ZF).x=10+Math.sin(u*6)*3;turn(ZF,Math.cos(u*6)>0?PI/2:-PI/2);ZF.act='walk'}],
  [5,'悟空一棒打倒小钻风，自己变作他的模样，混进狮驼洞打探虚实',u=>{go(W,11,4,seg(u,0,.3),'run');ZF.act=u>.3?'lie':'walk';morph(p,W,f0,seg(u,.4,.8));if(u>.8){vis(ZF,false);go(f0,-3,-2,(u-.8)*5)}}],
  [5,'被三魔识破。老魔青狮张开大口，把悟空一口吞下——悟空在肚里支架子、打秋千，疼得他满地打滚',u=>{pos(f0).set(-3,0,-2);morph(p,f0,W,seg(u,0,.3));go(QS,-5,-2,seg(u,0,.3),'run');if(u>.4){size(W,1,.05,seg(u,.4,.55));if(u>.55)vis(W,false);QS.act=u>.6?'hurt':'eat'}}],
  [5,'二魔白象用长鼻子把八戒一卷卷走；又取出阴阳二气瓶，把悟空装在里面——悟空用菩萨给的救命毫毛钻破了瓶底',u=>{vis(W,true);size(W,.05,1,seg(u,0,.2));pos(W).set(0,0,2);W.act='fight';go(BJ,6,4,seg(u,0,.3),'run');go(BX,3,2,seg(u,0,.3),'run');if(u>.3){BX.act='cast';pos(BJ).set(pos(BX).x+1.4,2.4,pos(BX).z+.6);BJ.act='hang'}bot.visible=u>.5;bot.position.set(-4,0,3);QS.act='idle'}],
  [5,'三魔大鹏最是利害：一翅九万里，两翅就赶过了悟空的筋斗云，一把将他挝住。师徒四人全被拿进狮驼城',u=>{bot.visible=false;pos(BJ).y=0;BJ.act='fear';hop(W,14,8,seg(u,0,.4),6);fly(DP,13,3,8,seg(u,.2,.6),'fly');if(u>.6){W.act='hang';pos(W).set(pos(DP).x+.8,pos(DP).y,pos(DP).z);fly(DP,-1,0,-3,seg(u,.6,1),'fly')}[T,SS].forEach(a=>{a.act='fear'})}],
  [5,'悟空脱身，一路筋斗云直到灵山，向如来哭诉。如来叫来文殊、普贤，同到狮驼城上空',u=>{pos(DP).y=0;DP.act='laugh';pos(W).set(8,0,6);W.act='bow';turn(W,-2.4);[WS,PX,RL].forEach((a,i)=>{vis(a,true);pos(a).y=lerp(16+i*3,i===2?4:2.4,ez(u));pos(a).z=lerp(-30,-9-(i===2?4:0),ez(u))});RL.act='sit'}],
  [5,'二菩萨念动真言："孽畜还不皈正！"青狮、白象丢了兵器，打个滚现了本相——文殊骑青狮，普贤坐白象',u=>{morph(p,QS,QQ,seg(u,0,.5));morph(p,BX,BQ,seg(u,0,.5),1);if(u>.5){QQ.act=BQ.act='lie';const k=(u-.5)*2;pos(WS).set(lerp(-14,pos(QQ).x,k),lerp(2.4,2,k),lerp(-9,pos(QQ).z,k));pos(PX).set(lerp(-4,pos(BQ).x,k),lerp(2.4,2.8,k),lerp(-9,pos(BQ).z,k))}act(xs,'fear')}],
  [6,'大鹏不服，扇翅来抓——如来把手往上一指，那妖翅膊上就抽了筋，飞不去，只在佛顶光焰上盘旋，做了护法',u=>{DP.act='fly';fly(DP,6,10,-10,seg(u,0,.4),'fly');RL.act='point';morph(p,DP,DQ,seg(u,.4,.7),2);if(u>.7){DQ.act='fly';pos(DQ).set(6+Math.cos(u*14)*2.5,13,-13+Math.sin(u*14)*2.5);turn(DQ,-u*14)}T.act='pray';W.act='laugh'}]];
},{cam:[0,11,30],look:[0,3.6,-1]});
// ============ 30 比丘国 ============
place('比丘国','比丘国又叫小子城。国丈要用一千一百一十一个小儿的心肝做药引，家家门口摆着鹅笼。',p=>{
 p.add(hall(14,8,5.5,{roof:0xd8b040,wall:0xf4e0c0,tiers:2,name:'比丘国'}),0,0,-16);p.add(wallRun(18,4,-18,-12));p.add(wallRun(18,4,18,-12));p.add(hut(5,4,3,{roof:0x6c7a80,tile:true}),-17,0,2,.6);p.add(hut(5,4,3,{roof:0x6c7a80,tile:true}),18,0,3,-.6);p.add(willow(6),-10,0,-6);
 const cages=[];for(let i=0;i<5;i++){const c=G('cage');for(let k=0;k<10;k++){const a=k/10*PI*2;c.add(C(M(0x8a6a4a,'wood'),.03,.03,1.4,Math.cos(a)*.6,.7,Math.sin(a)*.6,0,0,0,4))}c.add(C(M(0x8a6a4a,'wood'),.65,.65,.06,0,1.4,0),C(M(0x8a6a4a,'wood'),.65,.65,.06,0,0,0));bake(c);c.userData.keep=true;p.dyn(c,-14+i*2,0,6+(i%2)*1.6);cages.push(c)}
 const {W,T,M:MA,B:BJ,S:SS}=party(p,25,6),KG=p.A('比丘国王','国王',0,-8,0,{skin:0xe8e0c8},{y:2}),GZ=p.A('国丈','国丈',3,-6,-.3),MH=p.A('美后','美后',-3,-7,.3),SX=p.A('南极寿星','寿星',14,-30,0,{base:'cloud'},{y:16,v:false}),BL=p.A('白鹿（原形）','白鹿',0,0,0,null,{v:false}),FT=p.A('孙悟空（变作唐僧）','唐僧',0,0,0,null,{v:false}),ks=cages.map((c,i)=>p.A('小儿','童男',-14+i*2,6+(i%2)*1.6,0,i%2?{robe:0x6a9ac0}:null));
 const hearts=p.dyn(G('hearts'),0,0,0);for(let i=0;i<9;i++)hearts.add(S(M([0xb8281f,0x2a2a2a,0xf4f4f4,0xe2b23c][i%4]),.22,Math.cos(i*.7)*.8,.25+R(.3),Math.sin(i*.7)*.6,1,1.1,.8));
 p.onReset=()=>{hearts.visible=false;cages.forEach((c,i)=>{c.visible=true})};
 p.story=[[5,'比丘国家家门口摆着鹅笼，笼里都是五六岁的小儿。驿丞说：国丈要用一千一百一十一个小儿的心肝做药引',u=>{go(W,10,6,u);go(T,12.4,4.6,u);go(BJ,14.8,6.6,u);go(SS,17,5,u);go(MA,17,2,u);act(ks,'fear');GZ.act='point';KG.act='chair'}],
  [5,'悟空夜里唤来城隍土地，刮起一阵阴风，把鹅笼连小儿全都摄出城外藏好',u=>{W.act='cast';cages.forEach((c,i)=>{c.position.y=u*14;c.position.x=-14+i*2-u*10});ks.forEach((k,i)=>{pos(k).y=u*14;pos(k).x=-14+i*2-u*10});if(u>=1){cages.forEach(c=>c.visible=false);ks.forEach(k=>vis(k,false))}}],
  [5,'国丈又进谗言：唐僧十世修行，他的心肝强似小儿千倍。悟空便变作师父的模样上殿',u=>{GZ.act='point';look(GZ,KG);go(W,4,2,seg(u,0,.4));morph(p,W,FT,seg(u,.4,.9));if(u>=1)turn(FT,PI)}],
  [5,'"要什么心？"假唐僧解衣剖腹，骨都都滚出一堆心来：红心、白心、黄心、悭贪心、利名心……就是没有黑心',u=>{FT.act='give';hearts.visible=u>.3;hearts.position.set(pos(FT).x-.3,0,pos(FT).z-1.6);hearts.scale.setScalar(ez(seg(u,.3,.7)));KG.act='fear';GZ.act='fear'}],
  [4.5,'悟空现了本相："我和尚家都是一片好心，惟你这国丈是个黑心！"',u=>{hearts.visible=u<.5;morph(p,FT,W,seg(u,0,.6));if(u>.6){W.act='fight';look(W,GZ)}}],
  [5,'国丈化道寒光逃回清华洞。悟空八戒追到，正要打杀，南极寿星赶来："大圣慢来！那是我的一副脚力。"',u=>{go(GZ,-10,2,seg(u,0,.5),'run');go(W,-7,3,seg(u,.1,.6),'run');go(BJ,-6,5,seg(u,.1,.6),'run');if(u>.6){W.act='fight';GZ.act='hurt'}vis(SX,true);pos(SX).set(lerp(14,-9,ez(u)),lerp(16,0,ez(u)),lerp(-20,6,ez(u)))}],
  [5,'寿星喝道："孽畜！快现原身！"那怪打个转身，原来是一只白鹿；美后是只白面狐狸',u=>{SX.act='point';look(SX,GZ);morph(p,GZ,BL,seg(u,.2,.7));if(u>.7){BL.act='lie'}W.act='laugh';MH.act='fear'}],
  [6,'寿星牵鹿而去。城隍土地送回鹅笼，一千一百一十一个小儿欢呼雀跃，各家认领回家',u=>{BL.act='walk';go(BL,-20,10,u);go(SX,-18,9,u);cages.forEach((c,i)=>{c.visible=true;c.position.y=(1-ez(u))*14;c.position.x=-14+i*2-(1-ez(u))*10});ks.forEach((k,i)=>{vis(k,true);pos(k).y=(1-ez(u))*14;pos(k).x=-14+i*2-(1-ez(u))*10;k.act='cheer'});KG.act='bow';T.act='pray'}]];
});
// ============ 31 无底洞 ============
place('无底洞','陷空山无底洞，周围三百余里。金鼻白毛老鼠精把唐僧摄入洞中，逼他成亲。',p=>{
 p.add(peak(14,30,181),-14,0,-24);p.add(peak(10,20,182),14,0,-22);p.add(C(M(0x0c0a0a),4.2,4.2,.3,0,0,0,0,0,0,24),-4,.12,-4);p.add(sc(TR(M(0xb8b4a6,'rock'),4.6,.9,0,0,0,PI/2),1,1,.7),-4,.3,-4);p.add(rockPile(2,7),-4,0,-9.5);p.add(gate(5,5,'陷空山无底洞',{col:0x5a5a5a,roof:0x6a6a70,fg:'#e9e2d0',bg:'#3a3530'}),-4,0,-10);
 p.add(hall(8,5,4,{roof:0x6c7a80,name:'镇海禅林寺'}),17,0,-12);p.add(pine(7),8,0,-9);p.add(pine(6),-19,0,0);p.add(tableSet(2),7,0,-2);const pw=p.dyn(G('pw',0,0,0,B(M(GOLD),.5,1.2,.1,-.4,.6,0),B(M(GOLD),.5,1,.1,.4,.5,0),C(M(0x8a6a2a),.25,.2,.4,0,.2,.6)),7,.9,-2);
 const {W,T,M:MA,B:BJ,S:SS}=party(p,26,5),LS=p.A('金鼻白毛老鼠精（地涌夫人）','老鼠精',-10,2,PI/2),BS=p.A('白毛老鼠（原形）','白鼠',0,0,0,null,{v:false}),LT=p.A('托塔李天王','托塔天王',6,-30,0,{base:'cloud'},{y:16,v:false}),NZ=p.A('哪吒','哪吒',10,-30,0,null,{y:16,v:false}),xs=[p.A('小妖','小妖',-10,-4,.8),p.A('小妖','小妖红',1,-5,-.5),p.A('小妖','狼妖',-12,6,1.2)];
 const peach=p.dyn(sc(weapon('peach'),4),0,0,0);
 p.onReset=()=>{peach.visible=false};
 p.story=[[5,'黑松林里，一个女子被绑在树上喊救命。唐僧心慈，救了她同行——悟空早认出是妖精',u=>{go(W,12,5.2,u);go(T,14.4,3.6,u);go(BJ,16.8,5.6,u);go(SS,19,4,u);go(MA,19,1,u);go(LS,10,2.5,u);LS.act='bow'}],
  [5,'借宿镇海禅林寺，那妖精三夜吃了六个和尚。一阵旋风，又把唐僧摄进陷空山无底洞',u=>{go(LS,13.8,3,seg(u,0,.3),'run');if(u>.3){const k=seg(u,.3,1);pos(LS).set(lerp(13.8,-4,k),Math.sin(PI*k)*5-(k>.9?(k-.9)*40:0),lerp(3,-4,k));pos(T).set(pos(LS).x+.8,pos(LS).y+1,pos(LS).z);T.act='hang'}W.act='fight'}],
  [5,'悟空变作个红桃儿，让唐僧摘了献给妖精。妖精一口咬下，悟空一骨碌滚进她肚里',u=>{vis(T,false);vis(LS,true);pos(LS).set(-8,0,1);turn(LS,PI/2);size(W,1,.05,seg(u,0,.3));peach.visible=u>.3&&u<.7;peach.position.set(-7,2.6,1.4);LS.act=u<.7?'eat':'hurt';if(u>.3)vis(W,false)}],
  [5,'妖精只得把唐僧送出洞外。谁知她又使个"遗鞋计"，丢下一只绣鞋变作假身，真身再把唐僧摄回洞里',u=>{vis(W,true);size(W,.05,1,seg(u,0,.2));pos(W).set(-6,0,3);W.act='fight';LS.act=u<.5?'fight':'laugh';look(W,LS);look(LS,W);if(u>.5){pos(LS).y=-(u-.5)*12;puff(p,{x:-8,y:0,z:1},Math.sin(PI*(u-.5)*2),1)}}],
  [5,'悟空搜遍洞府，发现供桌上有两个金字牌位："尊父李天王之位""尊兄哪吒三太子位"',u=>{vis(LS,false);go(W,6,0,seg(u,0,.6),'run');if(u>.6){W.act='point';look(W,{x:7,z:-2})}}],
  [5,'悟空拿了牌位，直上天庭告御状。天王大怒，要捆悟空——哪吒提醒：三百年前确曾饶过一只偷食香花宝烛的老鼠精',u=>{pw.position.y=.9+u*20;fly(W,6,20,-2,u,'fly');BJ.act='idle'}],
  [5,'李天王、哪吒领天兵下界，把三百里无底洞团团围住，一齐杀进去',u=>{[LT,NZ].forEach((a,i)=>{vis(a,true);pos(a).set(lerp(6+i*4,-2+i*3,ez(u)),lerp(16,i?0:1,ez(u)),lerp(-20,-1+i*2,ez(u)));a.act='fight'});pos(W).set(lerp(6,2,u),lerp(20,0,u),lerp(-2,3,u));W.act='fight';act(xs,'fear');vis(LS,u>.6);pos(LS).set(-6,0,0);LS.act='kneel'}],
  [5,'妖精无处可逃，磕头求饶，现出原形——一只金鼻白毛老鼠。哪吒用缚妖索捆了，押回天庭',u=>{morph(p,LS,BS,seg(u,0,.5));if(u>.5)BS.act='lie';vis(T,u>.5);pos(T).set(-3,lerp(-3,0,seg(u,.5,.8)),-2);T.act='pray';turn(T,.3);W.act='laugh'}]];
 const o0=p.onReset;p.onReset=()=>{o0();pw.position.y=.9};
});
// ============ 32 灵山 ============
place('灵山','天竺国灵鹫山大雷音寺。十万八千里，一十四年寒暑，九九八十一难——师徒终于到了西天。',p=>{
 p.add(peak(20,48,191),0,0,-40);p.add(peak(14,34,192),-24,0,-30);p.add(peak(14,32,193),24,0,-30);p.add(hall(20,9,7,{roof:0xe8c040,wall:0xf4e0b0,col:0xb8402a,tiers:2,name:'大雷音寺',nameC:'#f7e2a0',nameB:'#7a1f18',base:2.4}),0,0,-18);
 for(const s of[-1,1]){p.add(pagoda(7,1.8,1.9,{roof:0xe8c040}),s*17,0,-12);p.add(stupa(3),s*8,0,-4);p.add(pine(8),s*23,0,-2);const hb=G('');hb.add(C(M(0xf4f0e6,'stone'),.5,.6,9,0,4.5,0,0,0,0,10),B(M(0xf4f0e6),2.4,.3,.5,0,7.6,0),S(M(0xf4f0e6),.6,0,9.3,0));p.add(hb,s*12,0,5)}
 river(p,60,7,16,12,PI/2,0xb8d8d8,.4);p.add(B(M(0x6a5548,'bark'),.4,.3,8),16,.6,12,0);
 const {W,T,M:MA,B:BJ,S:SS}=party(p,2,19,{dir:-1}),RL=p.A('如来佛祖','如来',0,-10,0,{h:5.4},{y:2.4}),GY=p.A('观音菩萨','观音',-7,-7,.4),AN=p.A('阿难','阿难',5,-4,-.5),JY=p.A('迦叶','迦叶',7.4,-5,-.6),JF=p.A('接引佛祖','接引佛祖',24,12,-PI/2),lh=[];for(let i=0;i<8;i++)lh.push(p.A(i<4?'罗汉':'金刚','罗汉',(i%2?1:-1)*(5+((i/2)|0)*2.6),-2+((i/2)|0)*1.4,(i%2?-1:1)*.9,i<4?null:{armor:0xc9a040,weapon:'rod',rest:'idle'}));
 const LG=p.A('八部天龙（白龙马）','小白龙',0,0,0,{c:0xf4e8c0,maneC:0xe2b23c},{v:false}),boat=G('boat');boat.add(sc(S(M(0x7a5a3a,'wood'),1,0,0,0),3,.35,1),B(M(0x7a5a3a,'wood'),5,.1,1.6,0,.2,0));p.dyn(boat,22,.3,12);const corpse=p.dyn(sc(S(M(0xeadba8,'cloth'),.5),1,.5,3),0,0,0),sut=p.dyn(G('sut',0,0,0,B(M(0xf4efdd),.9,.5,.7,0,.25,0),B(M(0x2a4a7a),.92,.06,.72,0,.52,0)),0,0,0);
 p.onReset=()=>{corpse.visible=false;sut.visible=false;boat.position.set(22,.3,12);[T,W,BJ,SS,MA].forEach(a=>turn(a,PI))};
 p.story=[[5,'灵山脚下凌云渡，一道独木桥又细又滑。接引佛祖撑来一只无底船',u=>{[T,W,BJ,SS,MA].forEach((a,i)=>{go(a,6-i*1.6,15+(i%2),u)});boat.position.x=lerp(22,8,u);pos(JF).set(boat.position.x+2,.3,12);JF.act='point'}],
  [5,'唐僧上船，只见上溜头泱下一个死尸——悟空笑道："师父莫怕，那个原来是你。"脱却凡胎，功行圆满',u=>{pos(T).set(boat.position.x,.5,12);T.act='fear';corpse.visible=true;corpse.position.set(lerp(-14,26,u),.3,12);corpse.rotation.y=PI/2;[W,BJ,SS].forEach(a=>a.act='cheer')}],
  [5,'师徒登上灵山，来到大雷音寺大雄宝殿前，对如来倒身下拜',u=>{corpse.visible=false;[T,W,BJ,SS].forEach((a,i)=>{go(a,-3+i*2,4+(i%2)*1.2,u);if(u>=1){a.act='kneel';turn(a,PI)}});go(MA,5,8,u);RL.act='sit';act(lh,'pray')}],
  [5,'如来命阿难、迦叶到珍楼宝阁传经。二尊者索要"人事"不得，传的竟是无字白本',u=>{go(AN,1,1,u);go(JY,2.6,.4,u);sut.visible=u>.5;sut.position.set(.8,1.6,2);if(u>=1){AN.act='give';JY.act='laugh'}T.act='bow'}],
  [5,'唐僧只得把唐王亲赐的紫金钵盂奉上，才换来有字真经五千零四十八卷',u=>{T.act='give';AN.act='laugh';sut.position.set(-1,lerp(1.6,2.2,u),3.4)}],
  [5,'八大金刚驾云送经回东土——观音查看难簿，九九八十一难还少一难，于是通天河老鼋把师徒翻落水中',u=>{GY.act='point';sut.visible=false;[T,W,BJ,SS].forEach((a,i)=>{a.act='idle';pos(a).y=Math.sin(PI*u)*6})}],
  [6,'真经永传东土。师徒重回灵山受封：唐僧封旃檀功德佛，悟空封斗战胜佛，八戒封净坛使者，沙僧封金身罗汉',u=>{[T,W,BJ,SS].forEach((a,i)=>{pos(a).y=ez(u)*.8;a.act='pray';turn(a,0)});RL.act='point';act(lh,'bow');GY.act='pray'}],
  [6,'白马封八部天龙，在化龙池中退了毛皮，换了头角，盘绕在山门华表柱上。悟空头上的金箍，也自然脱去了',u=>{morph(p,MA,LG,seg(u,0,.4));if(u>.4){const k=seg(u,.4,.8);pos(LG).set(lerp(5,12,k),lerp(1,.5,k),lerp(8,5,k));LG.coil=k>=1?1:0}[T,W,BJ,SS].forEach(a=>a.act='pray');W.act='cheer';RL.act='sit'}]];
},{cam:[0,12,34],look:[0,4,-2]});
