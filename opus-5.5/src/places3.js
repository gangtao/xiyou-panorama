/* ================= 五庄观 ================= */
place('wuzhuangguan','五庄观',4,-32,{dist:50,el:.55,th:22,desc:'万寿山五庄观，镇元大仙是地仙之祖。观里一棵人参果树，三千年一开花，三千年一结果，再三千年才熟。悟空偷果不成，一怒推倒了果树。'});
cityWall(ZONE,4,-32,24,20,{y:2.6,h:2.4,gate:4,wall:0xd8d0c0,roof:0x3a5a6a,name:'五庄观'});
hall(ZONE,{x:4,y:2.6,z:-38,w:9,d:5,h:3.4,base:1,roof:0x3a5a6a,wall:0xb2382b,plaque:'与世同君',rail:1});
(function(){var x=-3,z=-30,y=2.6,g=REF.tree=dyn(grp(ZONE,x,y,z));fru(g,0x6a4a32,.5,.8,5,0,2.5,0);for(var i=0;i<5;i++){var a=i/5*PI*2;stick(g,0x6a4a32,.22,[0,4,0],[cos(a)*3,6.5,sin(a)*3]);}
 for(i=0;i<10;i++)sph(g,pick([0x4f8a4a,0x5a9a52,0x6aa45a]),rr(1.6,2.4),rr(1.2,1.6),rr(1.6,2.4),rr(-3,3),6.8+rr(0,2),rr(-3,3));
 for(i=0;i<16;i++){var fx=rr(-3.6,3.6),fz=rr(-3.6,3.6),fy=rr(5.4,7);var b=grp(g,fx,fy,fz);sph(b,0xf6e0b0,.14,.14,.14,0,.18,0);sph(b,0xf0d4a0,.11,.16,.11,0,0,0);stick(b,0x4a6a2a,.015,[0,.3,0],[0,.6,0]);}
 tag('人参果树',x,y+11,z,{cls:'mini',near:80});})();
F({x:4,z:-34,y:2.6,name:'镇元大仙',desc:'五庄观观主，地仙之祖，袖里乾坤一抖就把师徒四人连马带担子都装了进去。',head:'human',beard:'long',beardC:0x2a1e16,hat:'daoist',type:'robe',robe:0xe8dcc0,trim:0x8a5a3a,hold:'whisk',act:'talk',s:1.1});
F({x:-1,z:-27,y:2.6,ry:.6,name:'清风',desc:'镇元大仙的童子，奉命拿两个人参果招待唐僧，唐僧却说是三朝未满的孩童，不敢吃。',head:'human',hair:'twin',type:'robe',robe:0x5a8ab0,trim:0x2a4a6a,act:'talk',s:.72});
F({x:1,z:-26,y:2.6,ry:.2,name:'明月',desc:'镇元大仙的童子，发现果子少了，骂得悟空火起。',head:'human',hair:'twin',type:'robe',robe:0x6aa06a,trim:0x2a5a2a,act:'idle',s:.72});
F({x:-3,z:-31,y:9.2,name:'孙悟空（偷果）',desc:'悟空拿金击子去敲人参果，果子遇金而落、遇土而入，打了三个分给八戒沙僧吃。',act:'jump',hold:'hammer',s:.9},WK);
F({x:8,z:-25,y:2.6,ry:-1,name:'猪八戒（嘴馋）',desc:'八戒一口吞了人参果，没尝出滋味，又嚷着要悟空再去偷。',act:'talk',hold:'rake'},BJ);
fru(ZONE,0x7a6a3a,.9,1.1,1.6,6,3.4,-30,8);fru(ZONE,0x8a7a4a,1,.9,.3,6,4.3,-30,8);
for(i=0;i<8;i++)pine(ZONE,4+rr(-22,22),-32+rr(-20,-12),rr(1,1.4));

/* ================= 白虎岭 ================= */
place('baihuling','白虎岭',-20,75,{dist:40,el:.5,yaw:PI,th:22,tz:6,desc:'白虎岭的白骨夫人一心要吃唐僧肉，先变村姑送饭，再变老妇寻女，又变老翁寻妻，三次都被悟空识破打死，唐僧却怪悟空滥杀，把他赶回了花果山。'});
F({x:-26,z:78,name:'白骨精（村姑）',desc:'白骨精第一变：月貌花容的村姑，提着一罐香米饭、一瓶炒面筋。',head:'human',hair:'high',type:'dress',robe:0xe0b0c0,trim:0x8a4a6a,holdL:'basket',act:'walk',circle:{x:-26,z:78,r:2.4,w:.2}});
F({x:-20,z:76,name:'白骨精（老妇）',desc:'白骨精第二变：八十岁的老妇，拄着竹杖哭着来寻女儿。',head:'human',hair:'bun',hairC:0xe8e8e8,type:'dress',robe:0x6a6a7a,trim:0x3a3a4a,hold:'cane',act:'idle',s:.9});
F({x:-14,z:78,name:'白骨精（老翁）',desc:'白骨精第三变：白发老公公，念着经来寻妻女。',head:'human',beard:'long',hair:'bun',hairC:0xeeeeee,type:'robe',robe:0x8a7a6a,hold:'cane',act:'talk',s:.9});
F({x:-20,z:86,y:H(-20,86)+3,name:'白骨夫人',desc:'一堆粉骷髅成精，脊梁上刻着“白骨夫人”四个字。',head:'skull',type:'dress',robe:0xeee8dc,trim:0xb0a898,act:'fly',ex:{ribbon:0xd8d0c0}});
F(face({x:-20,z:70,name:'孙悟空（三打白骨精）',act:'fight'},-20,78),WK);
for(i=0;i<12;i++)deadTree(ZONE,-20+rr(-20,20),88+rr(-12,12),rr(1,1.6));
for(i=0;i<16;i++){var bx=-20+rr(-14,14),bz=84+rr(-10,10);stick(ZONE,0xf1ede2,.08,[bx,H(bx,bz)+.1,bz],[bx+rr(-.8,.8),H(bx,bz)+.1,bz+rr(-.8,.8)]);}
for(i=0;i<3;i++)sph(ZONE,0xf1ede2,.3,.3,.3,-20+rr(-8,8),H(-20,84)+.3,84+rr(-6,6));

/* ================= 平顶山莲花洞 ================= */
place('pingdingshan','平顶山',-42,-94,{dist:46,el:.55,th:22,desc:'平顶山莲花洞的金角大王、银角大王，原是太上老君看炉的两个童子。紫金红葫芦叫一声名字，应了就被装进去，一时三刻化为脓水。'});
cave(ZONE,-42,-100,0,4.6,{name:'莲花洞',rock:0x7a7a6a});
F({x:-46,z:-92,name:'金角大王',desc:'平顶山莲花洞大王，拿七星剑、芭蕉扇。',head:'bluefaced',skin:0x5a7ab8,horn:0xe8c040,angry:1,beard:'wild',beardC:0x1a1a1a,type:'armor',armor:0xe8b430,robe:0x3a4a7a,hold:'sword',holdL:'fan',act:'idle',s:1.15});
F({x:-38,z:-92,name:'银角大王',desc:'平顶山莲花洞二大王，拿紫金红葫芦，叫“孙行者”，悟空应了一声就被装了进去。',head:'bluefaced',skin:0x6a9a6a,horn:0xe8e8f0,angry:1,beard:'wild',beardC:0x1a1a1a,type:'armor',armor:0xd8dce4,robe:0x3a6a4a,hold:'sword',holdL:'gourd',act:'cast',s:1.15});
F(face({x:-44,z:-87,name:'精细鬼',desc:'银角大王手下的小妖，拿着紫金红葫芦去装孙悟空，反被悟空用假葫芦换走了真宝贝。',hold:null,act:'talk'},-40,-85),IMP);
F(face({x:-40,z:-87,name:'伶俐虫',desc:'银角大王手下的小妖，拿着羊脂玉净瓶。',holdL:'vase',hold:null,act:'talk'},-44,-85),C(IMP,{skin:0x8a7a5a}));
F({x:-42,z:-84,name:'孙悟空（变道士）',desc:'悟空变成一个老道士，拿假葫芦说能装天，骗换了精细鬼伶俐虫的宝贝。',head:'monkey',hat:'daoist',type:'robe',robe:0x5a6a8a,act:'talk',hold:'gourd',ex:{tail:true},skin:0xe8b888,fur:0xc48736});
for(i=0;i<8;i++)pine(ZONE,-42+rr(-16,16),-106+rr(-8,4),rr(1,1.4));

/* ================= 火云洞 ================= */
place('huoyundong','火云洞',-62,50,{dist:44,el:.5,yaw:PI,th:20,desc:'号山枯松涧火云洞的红孩儿，牛魔王和铁扇公主的儿子。推五辆小车，鼻子里喷出三昧真火，悟空请来四海龙王下雨也浇不灭，最后观音用天罡刀莲台收了他，做了善财童子。'});
cave(ZONE,-62,58,PI,4.2,{name:'火云洞',rock:0x8a5a4a});
(function(){var cx=-62,cz=48;for(var i=0;i<5;i++){var a=i/5*PI*2-PI/2,x=cx+cos(a)*3.4,z=cz+sin(a)*3.4,y=H(x,z),g=grp(ZONE,x,y,z,a);box(g,0x6a3a2a,1.2,.6,1.4,0,.7,0);for(var s=-1;s<=1;s+=2){var w=tor(g,0x3a2a1a,.35,s*.65,.35,0);w.rotation.y=PI/2;w.scale.set(.35,.35,.6);}flame(ZONE,x,y+1,z,2.4);}
 for(i=0;i<10;i++){var a2=rnd()*PI*2,r2=rr(5,9);flame(ZONE,cx+cos(a2)*r2,H(cx+cos(a2)*r2,cz+sin(a2)*r2),cz+sin(a2)*r2,rr(1.5,3));}tag('五辆小车',cx,H(cx,cz)+7,cz,{cls:'mini',near:60});})();
F({x:-62,z:48,y:H(-62,48)+1.6,name:'红孩儿',desc:'圣婴大王红孩儿，手挺火尖枪，在火云洞修炼成三昧真火。',head:'human',hair:'tuft',hairC:0x1a1a1a,type:'short',skirt:0xd8281a,robe:0xd8281a,pants:0xd8281a,hold:'firespear',act:'cast',s:.8,ex:{ribbon:0xe8281a}});
F(face({x:-55,z:46,name:'孙悟空（被火烧）',act:'fight'},-62,48),WK);
F({x:-58,z:40,y:H(-58,40)+9,name:'东海龙王（降雨）',desc:'悟空请来四海龙王下雨，可凡间雨水浇不灭三昧真火，反而越浇越旺。',head:'dragon',hat:'king',type:'robe',robe:0x2a5a8a,trim:0xe8b430,act:'cast',ex:{cloud:1}});

/* ================= 车迟国 ================= */
place('chechiguo','车迟国',-82,-24,{dist:52,el:.55,th:22,desc:'车迟国国王宠信虎力、鹿力、羊力三位大仙，罚和尚推车做苦工。悟空和三妖斗法：求雨、坐禅、隔板猜枚、砍头、剖腹、下油锅，三妖现出原形。'});
hall(ZONE,{x:-86,y:2,z:-32,w:12,d:6,h:4,base:1.2,roof:0xe8b430,wall:0xc4302a,tiers:2,plaque:'车迟国',rail:1,owlC:0xc99a20});
(function(){var g=grp(ZONE,-74,2,-20);for(var i=0;i<3;i++)box(g,[0xd8d0bc,0xc8c0a8,0xb8b098][i],7-i*2,1.2,7-i*2,0,.6+i*1.2,0);box(g,0x8a6a3a,1.2,1,.8,0,4.1,0);for(i=-1;i<=1;i+=2){var f=box(g,0xe8c040,.06,3,.06,i*1.5,5,1.2);var fl=box(g,0xc4302a,1,1.6,.04,i*1.5+.5,5.8,1.2);fl.userData.dyn=true;}tag('求雨坛',-74,12,-20,{cls:'mini',near:70});})();
[['虎力大仙','tiger',0xe08a2a,'sword',-74,-20,3.6],['鹿力大仙','deer',0xb57a44,'whisk',-77.5,-17,0],['羊力大仙','goat',0xece6d8,'whisk',-70.5,-17,0]].forEach(function(m){F({x:m[4],z:m[5],y:2+m[6],name:m[0],desc:m[0]+'，在车迟国做国师。'+(m[1]==='tiger'?'原是一只黄毛虎，与悟空赌砍头，头被变成黄犬的悟空叼走。':m[1]==='deer'?'原是一只白毛角鹿，赌剖腹剜心，被悟空变的饿鹰叼了心肝。':'原是一只羚羊，赌下滚油锅洗澡，冷龙被悟空赶走，炸成一副羊骨。'),head:m[1],skin:m[2],hat:'daoist',type:'robe',robe:0x6a4a8a,trim:0xe8c050,hold:m[3],act:'cast',beard:m[1]==='deer'?'long':null});});
F({x:-86,z:-25,y:3.2,name:'车迟国王',desc:'车迟国国王，被三个妖道哄得灭佛崇道，后来幡然醒悟，佛道并重。',head:'human',hat:'crown',beard:'short',type:'robe',robe:0xe8b830,trim:0xc4302a,act:'throne',s:1.1});stoolT(ZONE,-86,3.2,-25.5,0,1.8);
(function(){var g=grp(ZONE,-72,2,-32,.3);box(g,0x7a5a3a,3,1,2,0,1,0);for(var i=0;i<6;i++)box(g,0xc8b89a,.8,.5,.6,rr(-1,1),1.7,rr(-.6,.6));for(var s=-1;s<=1;s+=2){var w=tor(g,0x3a2a1a,.6,s*1.3,.6,0);w.rotation.y=PI/2;w.scale.set(.6,.6,.8);}})();
for(i=0;i<5;i++)F({x:-74+i*1.1,z:-30.5,y:2,ry:.3+PI,name:'推车和尚',desc:'车迟国的五百个和尚被罚做苦工，推车运砖拽木，悟空来了才把他们放了。',act:'carry'},MONK);
F({x:-77,z:-32,y:2,ry:1.2,name:'道士监工',desc:'看管推车和尚的小道士。',head:'human',hat:'daoist',type:'robe',robe:0x5a6a8a,hold:'whisk',act:'talk'});

/* ================= 通天河 ================= */
place('tongtianhe','通天河',-98,28,{dist:52,el:.5,th:12,desc:'通天河宽八百里，灵感大王每年要吃一对童男童女。悟空八戒变成陈家庄的一秤金和陈关保去赴祭。后来观音提着鱼篮收了这条金鱼精，老鼋驮师徒过河。'});
house(-84,34,0,6,4,{y:2,plaque:'陈家庄'});house(-80,40,-PI/2,4.4,3.2,{y:2});
F({x:-86,z:38,y:2,name:'陈澄',desc:'陈家庄的老员外，今年轮到他家女儿一秤金上供。',head:'human',beard:'long',hat:'cap',type:'robe',robe:0x5a4a7a,act:'talk',s:.95});
F({x:-82,z:38,y:2,name:'陈清',desc:'陈澄的弟弟，儿子陈关保也要去祭灵感大王。',head:'human',beard:'short',hat:'cap',type:'robe',robe:0x4a6a5a,act:'idle',s:.95});
F({x:-88,z:40,y:2,name:'一秤金',desc:'陈澄的女儿，八岁，悟空让八戒变成她的样子去顶替。',head:'human',hair:'twin',type:'dress',robe:0xe88aa0,act:'jump',s:.6});
F({x:-90,z:40,y:2,name:'陈关保',desc:'陈清的儿子，七岁，悟空变成他的模样去赴祭。',head:'human',hair:'tuft',type:'short',skirt:0x5a8ab0,robe:0x5a8ab0,act:'jump',s:.6});
F({x:-99,z:12,y:-.7,name:'灵感大王',desc:'通天河的金鱼精，原是观音莲花池里养大的金鱼，手拿一朵未开的菡萏，炼成九瓣铜锤。',head:'fish',type:'armor',armor:0xe8b430,robe:0xe86a2a,hold:'hammer',act:'fight',s:1.25});
F({x:-92,z:20,name:'鱼篮观音',desc:'观音来不及梳妆，在紫竹林里削篾编了一只竹篮，到通天河念咒收了金鱼。',holdL:'basket',hold:null,act:'idle',ex:{halo:2.4}},GY);
Q({x:-100,z:30,y:-.2,kind:'turtle',s:3,act:'walk',name:'老鼋',desc:'通天河的老鼋，驮唐僧师徒过河，托他们问佛祖自己几时能得人身。唐僧忘了问，回程时被他掀进了河里。',path:[[-99,44],[-101,30],[-102,16],[-100,0],[-102,16],[-101,30]],v:.6});

/* ================= 金兜山 ================= */
place('jindoushan','金兜山',-122,-91,{dist:34,el:.45,th:22,tz:-7,desc:'金兜山金兜洞的独角兕大王，是老君的青牛偷了金刚琢下界。金刚琢能套去一切兵器法宝，连哪吒的六件兵器、火德星君的火具都被套走。'});
cave(ZONE,-122,-104,0,4.4,{name:'金兜洞',rock:0x6a7a7a});
F({x:-122,z:-96,name:'独角兕大王',desc:'青牛精，额上一只独角，手里一个白森森的金刚琢，套走了悟空的金箍棒。',head:'ox',skin:0x4a5a6a,horn:0xe9dcc0,type:'armor',armor:0x3a3a42,robe:0x2a3a4a,hold:'spear',act:'cast',s:1.25});
F(face({x:-117,z:-93,name:'小妖',act:'march'},-122,-90),IMP);F(face({x:-127,z:-93,name:'小妖',act:'idle'},-122,-90),C(IMP,{skin:0x8a6a6a}));
for(i=0;i<8;i++)pine(ZONE,-122+rr(-14,14),-110+rr(-8,4),rr(1,1.4));

/* ================= 女儿国 ================= */
place('nvguo','女儿国',-138,28,{dist:44,el:.5,th:20,tz:-4,desc:'西梁女国，国中都是女子，喝了子母河的水就会怀胎。女王愿以一国之富招唐僧为王，唐僧不为所动，悟空设计倒换关文，师徒脱身西去。'});
cityWall(ZONE,-139,22,30,24,{y:2,h:3,gate:5,wall:0xe0c8c0,roof:0x9a4a6a,gwall:0xd86a8a,name:'西梁女国'});
hall(ZONE,{x:-139,y:2,z:16,w:12,d:6,h:4,base:1.2,roof:0xe8b430,wall:0xd8506a,col:0xd8506a,tiers:2,rail:1,plaque:'凤阁',pearl:0xf08aa8,owlC:0xc99a20});
F({x:-139,z:22,y:2,name:'女儿国国王',desc:'西梁女国的女王，见了唐僧满心欢喜：“御弟哥哥，那里走？我和你耍风月儿去来。”',head:'human',hat:'phoenix',hair:'high',type:'dress',robe:0xd83a5a,trim:0xe8b430,act:'talk',s:1.05,ex:{ribbon:0xf3d14a}});
F({x:-136,z:24,y:2,ry:-.4,name:'唐僧（女儿国）',desc:'唐僧在女儿国，被女王留住，几乎走不脱。',act:'pray'},TS);
[[-143,23],[-146,21],[-133,21]].forEach(function(m,i){F(face({x:m[0],z:m[1],y:2,name:['太师','驿丞','女官'][i],desc:'女儿国的女官，替女王去驿馆说媒。',head:'human',hair:'high',hat:i?null:'official',type:'dress',robe:[0x6a4a8a,0x3a6a8a,0xe8a0b0][i],trim:0xe8c050,holdL:i<2?'tablet':'basket',act:'bow'},-139,22));});
[[-142,34],[-136,34],[-146,32],[-132,32]].forEach(function(m){F({x:m[0],z:m[1],y:2,name:'女兵',desc:'女儿国把守城门的女兵。',head:'human',hair:'high',type:'armor',armor:0xd8a0a8,robe:0xc44a6a,hold:'spear',act:'idle'});});
for(i=0;i<6;i++){var wx=-139+rr(-10,10),wz=26+rr(-4,4);F({x:wx,z:wz,y:2,name:'女儿国百姓',desc:'女儿国城里的女子，满街争看取经的和尚。',head:'human',hair:pick(['high','bun','twin']),type:'dress',robe:pick([0xe8a0b0,0xf0c080,0x8ac0d0,0xb0d090,0xd0a0e0]),act:'walk',circle:{x:wx,z:wz,r:rr(1.5,3),w:rr(.2,.35),y:2}});}
F({x:-126,z:58,name:'喝子母河水的妇人',desc:'子母河边打水的妇人。唐僧八戒误喝了河水，肚子一天天大起来，要喝落胎泉的水才能消。',head:'human',hair:'bun',type:'dress',robe:0x8ac0a0,hold:'bowl',act:'idle'});
for(i=0;i<10;i++)peachTree(ZONE,-139+rr(-20,20),40+rr(0,10),rr(1,1.3));

/* ================= 火焰山 ================= */
place('huoyanshan','火焰山',-164,-66,{dist:62,el:.5,th:26,tz:-12,desc:'八百里火焰山，四周寸草不生，是当年悟空蹬倒八卦炉落下的几块火砖。铁扇公主的芭蕉扇一扇熄火、二扇生风、三扇下雨。悟空三调芭蕉扇，与牛魔王大战。'});
for(i=0;i<46;i++){var fx2=-164+rr(-34,34),fz2=-80+rr(-12,10),fy2=H(fx2,fz2);if(fy2<4)continue;flame(ZONE,fx2,fy2-.5,fz2,rr(3,6.5),{k:1.2});}
cave(ZONE,-142,-60,-.4,3.8,{name:'芭蕉洞',rock:0x6a7a6a});
F({x:-144,z:-56,name:'铁扇公主',desc:'翠云山芭蕉洞的罗刹女，牛魔王的妻子，红孩儿的母亲。一把芭蕉扇把悟空扇出五万多里。',head:'human',hair:'high',hat:'tiara',type:'dress',robe:0x3a8a6a,trim:0xe8b430,hold:'fan',act:'fan',ex:{ribbon:0xe8b430},s:1.05});
F(face({x:-166,z:-56,name:'牛魔王',desc:'平天大圣牛魔王，当年和悟空结拜的大哥。现出原形是一头万丈白牛，最后被哪吒、托塔天王合力降伏。',head:'ox',skin:0x2a2422,horn:0xe9dcc0,type:'armor',armor:0x2a2a30,robe:0x5a1a1a,hold:'club',act:'fight',s:1.45,ex:{cape:0x5a1a1a}},-160,-56));
F(face({x:-160,z:-56,name:'孙悟空（三调芭蕉扇）',act:'fight'},-166,-56),WK);
F({x:-152,z:-50,name:'火焰山土地',desc:'火焰山的土地，原是兜率宫看炉的道人，因走了火被贬到此地。他告诉悟空芭蕉扇的来历。',head:'human',beard:'long',hair:'bun',hairC:0xeeeeee,type:'robe',robe:0x8a6a3a,hold:'cane',s:.8,act:'talk'});
F({x:-173,z:-50,name:'玉面公主',desc:'积雷山摩云洞的玉面狐狸，招了牛魔王做女婿。',head:'human',hair:'high',type:'dress',robe:0xf0e0d0,trim:0xd88aa0,act:'idle'});

/* ================= 盘丝洞 ================= */
place('pansidong','盘丝洞',-164,88,{dist:46,el:.5,yaw:PI,th:22,desc:'盘丝岭盘丝洞住着七个蜘蛛精，肚脐眼里冒出丝绳，把洞府罩得严严实实。八戒变成鲇鱼精钻进濯垢泉里戏耍她们。她们的师兄是黄花观的多目怪蜈蚣精。'});
cave(ZONE,-166,98,PI,4.6,{name:'盘丝洞',rock:0x6a6a6a});
(function(){var wm=new T.MeshBasicMaterial({map:TX.web,transparent:true,side:T.DoubleSide,depthWrite:false,opacity:.9});for(var i=0;i<6;i++){var w=new T.Mesh(new T.PlaneGeometry(6,6),wm),x=-166+rr(-8,8),z=95+rr(-2,1);w.position.set(x,H(x,z)+rr(3,6),z);w.rotation.set(rr(-.3,.3),rr(-.6,.6),rnd()*3);w.userData.keep=true;ZONE.add(w);}
 for(i=0;i<5;i++){spider(ZONE,-166+rr(-7,7),H(-166,94)+rr(3,7),94+rr(-1,1),.6);}
 var pool=new T.Mesh(new T.CircleGeometry(6,28),new T.MeshPhongMaterial({color:0x7ac8d8,transparent:true,opacity:.8,shininess:60,depthWrite:false}));pool.rotation.x=-PI/2;var py=H(-158,82);pool.position.set(-158,py+.35,82);ZONE.add(pool);pool.userData.keep=true;for(i=0;i<12;i++){var a=i/12*PI*2;rock(ZONE,-158+cos(a)*6.3,py+.2,82+sin(a)*6.3,rr(.8,1.2));}
 tag('濯垢泉',-158,py+6,82,{cls:'mini',near:60});
 XN.forEach(function(n,i){var a=i/7*PI*2;F({x:-158+cos(a)*3.5,z:82+sin(a)*3.5,y:py,ry:a+PI,name:'蜘蛛精',desc:'盘丝洞的七个蜘蛛精之一，在濯垢泉里洗澡，被八戒撞见。',head:'human',hair:'high',type:'dress',robe:n[1],trim:0x2a2a2a,act:'swim',ex:{spider:1}});});
 F({x:-158,z:82,y:py,name:'猪八戒（鲇鱼精）',desc:'八戒变成一个鲇鱼精，在濯垢泉里钻来钻去，追着蜘蛛精戏耍。',act:'swim',hold:null},BJ);})();
hall(ZONE,{x:-180,y:H(-180,80),z:80,w:6,d:4,h:2.8,base:.6,roof:0x5a6a4a,wall:0xc8a860,plaque:'黄花观',ry:.6});
F({x:-178,z:84,name:'多目怪',desc:'黄花观的道士，蜈蚣成精。脱了衣服，两胁下一千只眼睛迸放金光。',head:'human',skin:0xd8c8a0,hat:'daoist',type:'robe',robe:0x6a7a3a,trim:0xe8c050,hold:'sword',act:'cast',face:function(h){for(var i=0;i<10;i++)sph(h,0xf3d14a,.03,.03,.02,rr(-.15,.15),rr(.1,.45),.24);}});

/* ================= 狮驼岭 ================= */
place('shituoling','狮驼岭',-197,-25,{dist:42,el:.5,th:30,tz:-9,desc:'八百里狮驼岭住着三个魔头：文殊的青毛狮子、普贤的黄牙白象，还有如来的舅舅大鹏金翅雕。狮驼城里满城都是妖精，悟空被大鹏装进阴阳二气瓶，最后请如来亲自来收。'});
(function(){var g=grp(ZONE,-196,H(-196,-28),-28);for(var s=-1;s<=1;s+=2)box(g,MT(0x8a8070,'brick'),12,4,2,s*9,2,0);box(g,MT(0x8a8070,'brick'),6,5,2.6,0,2.5,0);box(g,0x1a1210,3,3,2.7,0,1.5,0);hall(g,{x:0,y:5,z:0,w:6,d:2.6,h:2,base:.2,roof:0x3a3a3a,wall:0x5a2a2a,plaque:'狮驼城'});})();
F({x:-200,z:-24,name:'青狮精',desc:'狮驼洞大大王，原是文殊菩萨的青毛狮子，一口能吞十万天兵。悟空被他吞下肚去，在肚里翻跟头竖蜻蜓。',head:'lion',type:'armor',armor:0x2a6a6a,robe:0x1a4a5a,hold:'sword',act:'idle',s:1.4});
F({x:-192,z:-24,name:'白象精',desc:'狮驼洞二大王，原是普贤菩萨的黄牙白象，长鼻子一卷就把人卷走。',head:'elephant',type:'armor',armor:0xe8e4dc,robe:0x8a7a5a,hold:'spear',act:'idle',s:1.45});
F({x:-196,z:-34,y:30,name:'大鹏金翅雕',desc:'狮驼国三大王云程万里鹏，如来的舅舅，一翅九万里，比悟空的筋斗云还快。',head:'bird',type:'armor',armor:0xe8b430,robe:0x8a3a1a,hold:'trident',act:'fly',s:1.4,ex:{wings:0xd9a53a},circle:{x:-196,z:-40,r:18,w:.25,y:30}});
for(i=0;i<10;i++)F({x:-196+cos(i*.63)*6,z:-18+sin(i*.63)*3,ry:i*.63+PI/2,act:'march',circle:{x:-196,z:-18,r:6,w:.18,ph:i*.63}},C(IMP,{skin:pick([0x6a8a6a,0x8a6a5a,0x7a7a9a]),head:pick(['human','tiger','weasel','mouse','human'])}));
for(i=0;i<20;i++){var sx=-196+rr(-16,16),sz=-34+rr(-12,8);sph(ZONE,0xf1ede2,.3,.3,.3,sx,H(sx,sz)+.2,sz);}

/* ================= 比丘国 ================= */
place('biqiuguo','比丘国',-186,64,{dist:40,el:.55,th:14,desc:'比丘国的国丈是南极寿星的白鹿成精，要用一千一百一十一个小儿的心肝做药引，都装在鹅笼里。悟空打退白鹿，寿星赶来收回了坐骑。'});
hall(ZONE,{x:-186,y:2.2,z:60,w:8,d:5,h:3.2,base:1,roof:0xe8b430,wall:0xc4302a,plaque:'比丘国',rail:1});
F({x:-188,z:66,y:2.2,name:'国丈（白鹿精）',desc:'比丘国国丈，进献美后迷惑国王，要拿小儿心肝做长生药。',head:'deer',skin:0xe8e0d0,beard:1,hat:'daoist',type:'robe',robe:0x7a5a9a,hold:'cane',act:'talk'});
F({x:-183,z:66,y:2.2,name:'南极仙翁',desc:'南极寿星，大脑门，白胡子。追到比丘国，说声“孽畜”，白鹿就现了原形。',head:'human',beard:'long',type:'robe',robe:0xe8c060,trim:0xc4302a,hold:'cane',holdL:'peach',act:'idle',face:function(h){sph(h,SKIN,.24,.3,.24,0,.52,.02);},s:.95});
Q({x:-180,z:68,kind:'deer',c:0xf4f0e6,act:'idle',name:'白鹿',desc:'南极寿星的坐骑白鹿。'});
for(i=0;i<5;i++){var cg=grp(ZONE,-192+i*1.6,2.2,68);for(var k=0;k<6;k++)cyl(cg,0xc89a5a,.03,1.1,cos(k)*.5,.55,sin(k)*.5,6);var ch=tor(cg,0xc89a5a,.5,0,1.1,0);ch.rotation.x=PI/2;}tag('鹅笼',-188,7,68,{cls:'mini',near:50});

/* ================= 无底洞 ================= */
place('wudidong','无底洞',-206,90,{dist:40,el:.45,yaw:PI,th:22,desc:'陷空山无底洞的地涌夫人，是金鼻白毛老鼠精，偷吃了如来的香花宝烛，托塔天王认她做义女。她把唐僧掳到洞中逼婚，悟空变成桃子钻进了她的肚子。'});
cave(ZONE,-206,96,PI,5.6,{name:'陷空山无底洞',rock:0x6a6058,ss:.32});
F({x:-206,z:90,name:'地涌夫人',desc:'金鼻白毛老鼠精，自称地涌夫人，在洞里铺设筵席要和唐僧成亲。',head:'human',hair:'high',hat:'tiara',type:'dress',robe:0xf0f0f0,trim:0xe8b430,act:'dance',ex:{ribbon:0xe8c0c8},face:function(h){sph(h,0xe8e0e0,.1,.1,.03,-.2,.52,0);sph(h,0xe8e0e0,.1,.1,.03,.2,.52,0);sph(h,0xe8b430,.03,.03,.03,0,.25,.27);}});
F(face({x:-202,z:86,name:'托塔天王（收鼠精）',desc:'悟空在洞里搜出天王父子的牌位，告到玉帝面前，李天王只得带哪吒来收了义女。',head:'human',beard:'short',type:'armor',armor:0xe8b430,robe:0x8a2a2a,hat:'helmet',holdL:'tower',liftL:1,hold:'sword',act:'idle'},-206,90));

/* ================= 小雷音寺 ================= */
place('xiaoleiyin','小雷音寺',-205,-94,{dist:44,el:.55,th:20,desc:'小西天的黄眉大王，原是弥勒佛敲磬的黄眉童子，偷了金铙和人种袋，变出一座假雷音寺骗唐僧下拜，又用金铙把悟空合在里面。'});
hall(ZONE,{x:-205,y:3,z:-100,w:10,d:6,h:3.8,base:1.2,roof:0xe8b430,wall:0xd88a3a,tiers:2,plaque:'小雷音寺',rail:1,owlC:0xc99a20});
F({x:-205,z:-92,y:3,name:'黄眉大王',desc:'冒充佛祖的黄眉老佛，两道黄眉毛，手持金铙，背着人种袋，把二十八宿都装了进去。',head:'human',skin:0xe8c8a0,angry:1,hair:'bald',type:'monk',robe:0xe8b430,kasaya:0x8a3a1a,hold:'cymbal',holdL:'cymbal',act:'cast',s:1.2,face:function(h){box(h,0xf3d14a,.14,.05,.03,-.1,.37,.24).rotation.z=-.4;box(h,0xf3d14a,.14,.05,.03,.1,.37,.24).rotation.z=.4;}});
F(face({x:-210,z:-90,name:'弥勒佛',desc:'笑口常开的东来佛祖，变成瓜农种了一片西瓜，让悟空变成熟瓜被黄眉吃下肚，收回了童子。',head:'human',hair:'bald',type:'monk',robe:0xe8e0c8,kasaya:0xe8a040,belly:true,bellyC:SKIN,act:'idle',s:1.1,ex:{beads:1,beadsN:12}},-205,-92));
for(i=0;i<6;i++)sph(ZONE,0x3a7a3a,.6,.5,.7,-212+rr(-3,3),H(-212,-86)+.4,-86+rr(-2,2));tag('瓜田',-212,H(-212,-86)+4,-86,{cls:'mini',near:50});
