function house(x,z,ry,w,d,o){o=o||{};return hall(ZONE,{x:x,y:o.y==null?H(x,z):o.y,z:z,ry:ry||0,w:w||5,d:d||3.6,h:o.h||2.4,base:.4,roof:o.roof||0x5a6068,wall:o.wall||0xd8cfb8,col:o.col||0x6a4a32,band:o.band||0x6a5a48,band2:o.band2||0x7a6a58,owlC:o.owl||0x4a5058,plaque:o.plaque});}
function fence(x0,z0,x1,z1,c){var dx=x1-x0,dz=z1-z0,L=sqrt(dx*dx+dz*dz),n=Math.round(L/1.2);for(var i=0;i<=n;i++){var x=x0+dx*i/n,z=z0+dz*i/n;cyl(ZONE,c||0x8a6a48,.08,1.2,x,H(x,z)+.6,z,6);}var b=box(ZONE,c||0x8a6a48,L,.1,.1,(x0+x1)/2,H((x0+x1)/2,(z0+z1)/2)+.9,(z0+z1)/2);b.rotation.y=-atan2(dz,dx);}
function ghostFire(x,y,z){flame(ZONE,x,y,z,1.1,{c:0x66ffcc,k:1.4});}
/* ================= 地府 ================= */
place('difu','地府',160,-114,{dist:44,el:.62,th:14,desc:'幽冥地府，十殿阎罗掌管生死簿。孙悟空醉后被勾魂到此，打到森罗殿，把猴属的名字一笔勾了。'});
hall(ZONE,{x:160,y:1.4,z:-122,w:12,d:6,h:4,base:1,roof:0x2a2a36,wall:0x4a2424,col:0x3a1a1a,band:0x2a2a3a,band2:0x3a3a4a,plaque:'森罗殿',plaqueBg:'#2a1a1a',owlC:0x1a1a22});
paifang(ZONE,160,1.4,-100,0,7,0x3a2a2a,'鬼门关',{roof:0x2a2a36,bg:'#2a1a1a',fg:'#e8d8a0',band:0x2a2a3a});
bridge(ZONE,165,-101,.15,8,2.4,0x9a8a8a);tag('奈何桥',165,8,-101,{cls:'mini',near:70});
box(ZONE,0x3a2018,4,1.2,1.6,160,2,-114.5);
F({x:160,z:-116.5,y:1.4,name:'阎罗王',desc:'地府十殿阎王之一。孙悟空闹森罗殿时，十王只得躬身拱手，拿出生死簿来。',head:'human',skin:0x5a4a4a,angry:1,beard:'short',hat:'crown',type:'robe',robe:0x8a1a1a,trim:0x2a2a2a,act:'throne'});
stoolT(ZONE,160,1.4,-117,0,2,0x3a2018);
F(face({x:156,z:-113,name:'崔判官',desc:'掌管生死簿的判官。大圣要过簿子，查到“孙悟空，天产石猴，寿三百四十二岁”，一笔勾销。',head:'human',skin:0x6a5a4a,angry:1,beard:'wild',beardC:0x1a1a1a,hat:'official',type:'robe',robe:0x2a5a3a,trim:0x1a2a1a,hold:'brush',holdL:'book',act:'talk'},160,-106));
F(face({x:163,z:-111,name:'孙悟空（勾簿）',desc:'孙悟空拿过生死簿，把自己和猴属的名字一概勾了，从此不伏地府管辖。',hold:null,act:'talk'},160,-106),WK);
F({x:153,z:-106,name:'牛头',desc:'地府的勾魂鬼使，牛头人身。',head:'ox',skin:0x5a3a2a,ring:false,type:'short',skirt:0x5a4a3a,robe:0x3a2a1a,pants:0x3a2a1a,hold:'trident',act:'idle'});
F({x:167,z:-106,name:'马面',desc:'地府的勾魂鬼使，马面人身。',head:'horse',skin:0x7a5a3a,type:'short',skirt:0x5a4a3a,robe:0x3a2a1a,pants:0x3a2a1a,hold:'spear',act:'idle'});
[[150,-112],[170,-114],[154,-118],[167,-119]].forEach(function(m,i){F({x:m[0],z:m[1],name:'小鬼',desc:'地府里跑腿的小鬼。',head:'human',skin:0x5a7aa8,hair:'tuft',hairC:0xb3361e,angry:1,type:'short',skirt:0x4a3a5a,robe:0x3a3a4a,pants:0x3a3a4a,hold:i%2?'lantern':'spear',act:i%2?'walk':'jump',circle:i%2?{x:m[0],z:m[1],r:2.5,w:.4}:null,s:.75});});
F({x:172,z:-98,name:'孟婆',desc:'奈何桥边熬汤的孟婆，喝了孟婆汤就忘了前世。',head:'human',hair:'bun',hairC:0xe8e8e8,type:'dress',robe:0x5a4a5a,trim:0x3a2a3a,hold:'bowl',act:'idle',s:.9});
for(var i=0;i<12;i++){var a=i/12*PI*2;ghostFire(160+cos(a)*13,H(160+cos(a)*13,-112+sin(a)*10)+1.4,-112+sin(a)*10);}
for(i=0;i<8;i++)deadTree(ZONE,160+rr(-16,16),-112+rr(-14,14)+(i%2?14:-14),rr(1,1.4));

/* ================= 长安 ================= */
place('changan','长安',172,48,{dist:46,el:.5,ty:4,th:20,tz:-14,desc:'大唐都城长安。唐太宗李世民在化生寺做水陆大会，观音显圣，玄奘发愿西去取经，太宗亲送到城外，结为兄弟。'});
cityWall(ZONE,172,30,40,30,{y:2,name:'长安',h:3.6,gate:6});
hall(ZONE,{x:172,y:2,z:22,w:13,d:6,h:4,base:1.4,roof:0xe8b430,wall:0xc4302a,tiers:2,plaque:'太极殿',rail:1,pearl:0xe8b430,owlC:0xc99a20});
pagoda(ZONE,186,2,24,7,1.8,{wall:0xe8dcc0,roof:0x6a5a4a});tag('大雁塔',186,20,24,{cls:'mini',near:120});
[[158,22],[160,32],[184,36],[182,40],[162,40],[176,38]].forEach(function(m,i){house(m[0],m[1],i%2?0:PI/2,4.4,3.2,{y:2});});
F({x:172,z:52,name:'唐太宗',desc:'大唐皇帝李世民。玄奘起程时，太宗亲捧御酒，拈一撮尘土弹入杯中：宁恋本乡一捻土，莫爱他乡万两金。',head:'human',beard:'short',hat:'crown',type:'robe',robe:0xe8b830,trim:0xc4302a,belt:0x2a6a6a,act:'talk',s:1.15,ht:2.6});
[[168,50,'魏征'],[176,50,'房玄龄'],[166,48,'尉迟恭'],[178,48,'秦叔宝']].forEach(function(m,i){F(face({x:m[0],z:m[1],name:m[2],desc:i<2?'大唐的文臣，随太宗出城送别玄奘。':'大唐的武将，夜里替太宗把守宫门，后世贴在门上成了门神。',head:'human',beard:i===2?'wild':'short',beardC:0x1a1a1a,hat:i<2?'official':'helmet',type:i<2?'robe':'armor',robe:[0x8a2a2a,0x2a4a7a,0x3a3a3a,0x6a2a2a][i],trim:0xe8c050,holdL:i<2?'tablet':null,hold:i<2?null:(i===2?'club':'sword'),act:i<2?'bow':'idle'},172,52));});
F(face({x:172,z:56,name:'玄奘法师',desc:'贞观十三年，玄奘辞别唐王，从长安出发往西天取经。',act:'pray'},172,50),TS);
[[166,58],[178,58]].forEach(function(m){F({x:m[0],z:m[1],name:'唐军',desc:'守城门的唐军。',head:'human',type:'armor',armor:0x8a8a92,robe:0xa8302a,hat:'helmet',hatC:0x8a8a92,hold:'spear',act:'idle'});});
for(i=0;i<10;i++){var cx=166+rr(-8,14),cz=30+rr(-4,8);F({x:cx,z:cz,y:2,name:pick(['长安百姓','货郎','书生','妇人']),desc:'长安城里的百姓。',head:'human',hair:pick(['cap','bun','high']),hat:pick([null,'cap','straw']),type:pick(['robe','robe','dress']),robe:pick([0x6a8aa8,0xa87a5a,0x7a9a6a,0xc89a8a,0x8a6a9a]),act:'walk',circle:{x:cx,z:cz,r:rr(2,4),w:rr(.15,.3)*(rnd()<.5?-1:1),y:2},s:.95});}
for(i=0;i<10;i++){willow(ZONE,150+i*5,62+rr(-1,1),rr(1,1.3));}

/* ================= 五行山 ================= */
place('wuxingshan','五行山',143,-58,{dist:52,el:.5,th:30,tz:-12,desc:'孙悟空被如来翻掌压在五行山下五百年，饥餐铁丸，渴饮铜汁。唐僧揭了山顶的六字真言帖子，他才出来拜师。'});
(function(){var y=H(143,-60);F({x:143,z:-57.5,y:y-1.2,name:'孙悟空（压在山下）',desc:'压在五行山下的孙悟空，只露出头和一只手，见了唐僧就喊“师父，你怎么此时才来”。',act:'trapped',hoop:false},WK);
 for(var i=0;i<9;i++){var a=PI*(i/8);rock(ZONE,143+cos(a)*2.2,y-.3+rr(0,1),-58.5-sin(a)*1.2+.4,rr(1.2,1.8));}rock(ZONE,141.5,y+.4,-56.6,1,0x8f8778);rock(ZONE,144.5,y+.4,-56.6,1,0x8f8778);
 var ty=H(143,-77);var tp=REF.tie=sign(ZONE,'唵嘛呢叭咪吽',143,ty+3.2,-75.3,.5,0,{bg:'#e8c040',fg:'#8a1a1a',edge:'#c4302a'});box(ZONE,0x7a7268,.8,2,.6,143,ty+1,-76);tag('六字真言帖',143,ty+8,-76,{cls:'mini',near:90});})();
F(face({x:148,z:-53,name:'五行山土地',desc:'如来留下看守的土地，饿了喂大圣铁丸子，渴了喂溶化的铜汁。',head:'human',beard:'long',hair:'bun',hairC:0xeeeeee,type:'robe',robe:0x8a6a3a,hold:'cane',holdL:'bowl',s:.8,act:'talk'},143,-57));
F(face({x:138,z:-53,name:'山神',desc:'五行山的山神，和土地一起看守大圣。',head:'human',beard:'short',type:'robe',robe:0x5a7a4a,hold:'cane',s:.85,act:'idle'},143,-57));
for(i=0;i<10;i++)pine(ZONE,143+rr(-18,18),-70+rr(-10,8),rr(.9,1.3));

/* ================= 鹰愁涧 ================= */
place('yingchoujian','鹰愁涧',114,46,{dist:42,el:.5,th:16,desc:'蛇盘山鹰愁陡涧，西海龙王三太子玉龙在此潜藏，一口吞了唐僧的白马。观音收服他，化作白龙马驮唐僧西去。'});
dragon(ZONE,{name:'小白龙',desc:'西海龙王三太子，纵火烧了殿上明珠被贬。在鹰愁涧吃了唐僧的马，后被观音点化成白龙马。',c:0xf6f6f2,c2:0xe8c060,r:.75,n:26,sp:.35,lag:.03,place:'鹰愁涧',f:function(u,v){v.set(114+cos(u)*9,9+sin(u*2)*3.5,46+sin(u)*12);}});
for(i=0;i<10;i++)pine(ZONE,114+rr(-16,16),46+rr(-16,16),rr(.9,1.3));
sign(ZONE,'鹰愁陡涧',120,H(120,40)+2.5,42,.45,-.6,{bg:'#3b3a35',fg:'#f2ead6',edge:'#8f877a'});

/* ================= 观音禅院与黑风山 ================= */
place('heifengshan','黑风山',94,-84,{dist:50,el:.55,th:22,desc:'观音禅院的金池长老贪看唐僧的锦斓袈裟，放火要烧死师徒。黑风山的黑熊精趁火打劫，把袈裟偷回了黑风洞。'});
(function(){var y=3.5,g=hall(ZONE,{x:100,y:y,z:-76,w:8,d:5,h:3,base:.8,roof:0x4a5a6a,wall:0xc8a060,plaque:'观音禅院'});for(var i=0;i<7;i++)flame(ZONE,100+rr(-5,5),y+5.5+rr(0,1.4),-76+rr(-2.5,2.5),rr(1.8,3));})();
cave(ZONE,90,-98,0,4,{name:'黑风洞',rock:0x4a4a4a});
F({x:96,z:-71,y:3.5,name:'金池长老',desc:'观音禅院的老和尚，活了二百七十岁，为夺袈裟放火烧禅房，结果烧了自家寺院，羞愤撞墙而死。',head:'human',hair:'bald',beard:'long',type:'monk',robe:0x8a6a3a,kasaya:0xa85a2a,hold:'khakkhara',act:'talk',s:.9});
F({x:104,z:-71,y:3.5,ry:-.5,name:'广智',desc:'金池长老的徒孙，出主意放火烧唐僧。',act:'walk',circle:{x:104,z:-71,r:2,w:.6,y:3.5}},MONK);
F({x:90,z:-92,name:'黑熊精',desc:'黑风山黑风洞的熊罴怪，偷了袈裟要开“佛衣会”。后被观音收去，做了落伽山的守山大神。',head:'bear',type:'armor',armor:0x2a2a30,robe:0x1a1a1e,hold:'spear',act:'idle',s:1.2});
F(face({x:86,z:-90,name:'凌虚子',desc:'黑熊精的朋友，苍狼精变的道士，被悟空一棒打死。'},90,-80),C(IMP,{head:'human',skin:0x9a9a9a,hat:'daoist',type:'robe',robe:0x5a6a7a,hold:'sword',act:'talk'}));
F(face({x:94,z:-90,name:'白衣秀士',desc:'黑熊精的朋友，一条白花蛇精。'},90,-80),C(IMP,{skin:0xe8e8e0,hair:'cap',type:'robe',robe:0xf0f0ea,act:'talk',hold:null}));
for(i=0;i<8;i++)pine(ZONE,92+rr(-14,14),-104+rr(-10,6),rr(1,1.4),{c:0x26432c});

/* ================= 高老庄 ================= */
place('gaolaozhuang','高老庄',68,16,{dist:44,el:.55,th:12,desc:'乌斯藏国高老庄。猪八戒变成黑胖汉子入赘高太公家，三年后露出猪相，把高翠兰锁在后宅。悟空变成翠兰等他，收他做了师弟。'});
house(68,10,0,8,4.5,{y:2,plaque:'高府',roof:0x4a5058,wall:0xece4d0});house(60,16,PI/2,5,3.6,{y:2});house(76,16,-PI/2,5,3.6,{y:2});
fence(58,24,64,24);fence(72,24,78,24);fence(58,24,58,6);fence(78,24,78,6);
for(i=0;i<6;i++){var fx=52-i*2.2;box(ZONE,i%2?0x9ab85a:0xd8c060,1.8,.15,14,fx,H(fx,10)+.08,10);}
for(i=0;i<4;i++)cone(ZONE,0xd8b860,1,1.8,47+i*2,H(47+i*2,22)+.9,22);
F({x:68,z:15,y:2,name:'高太公',desc:'高老庄的庄主，为了赶走妖怪女婿，四处请法师。',head:'human',beard:'long',hat:'cap',type:'robe',robe:0x6a4a8a,trim:0x3a2a4a,act:'talk',hold:'cane',s:.95});
F({x:64,z:13,y:2,ry:.4,name:'高翠兰',desc:'高太公的三女儿，招了猪八戒做女婿，被他锁在后院半年。',head:'human',hair:'high',type:'dress',robe:0xe88aa0,trim:0xc44a6a,act:'idle'});
F(face({x:70,z:20,y:2,name:'猪刚鬣',desc:'猪八戒在高老庄时自称猪刚鬣，力气大，耕田耙地不用牛，就是饭量太大。',act:'fight',hat:null},72,20),BJ);
F(face({x:74,z:20,y:2,name:'孙悟空（降八戒）',act:'fight'},70,20),WK);
[[50,6],[54,14],[46,18]].forEach(function(m,i){F({x:m[0],z:m[1],name:'庄客',desc:'高老庄的庄稼人。',head:'human',hat:'straw',type:'short',skirt:0x8a7a5a,robe:0x7a8aa0,pants:0x5a6a7a,hold:i===1?'rake':null,act:'walk',circle:{x:m[0],z:m[1],r:2.2,w:.3}});});
Q({x:52,z:12,kind:'ox',c:0x7a5a3a,act:'walk',circle:{x:52,z:10,r:4,w:.12},name:'耕牛',desc:'高老庄田里的耕牛。'});
for(i=0;i<8;i++)bush(ZONE,68+rr(-14,14),16+rr(-12,-8),rr(.9,1.3));

/* ================= 黄风岭 ================= */
place('huangfengling','黄风岭',50,-64,{dist:46,el:.55,th:18,desc:'黄风岭黄风洞的黄风怪，原是灵山脚下得道的黄毛貂鼠，偷了琉璃盏里的清油。一口三昧神风吹得悟空眼睛酸痛，后被灵吉菩萨用定风丹收服。'});
cave(ZONE,50,-74,0,4.4,{name:'黄风洞',rock:0xa08a5a});
F({x:50,z:-68,name:'黄风怪',desc:'黄毛貂鼠成精，张口一吹，三昧神风飞沙走石。',head:'weasel',type:'armor',armor:0xd9a53a,robe:0x8a6a2a,hold:'trident',act:'cast',s:1.15});
F(face({x:45,z:-64,name:'虎先锋',desc:'黄风怪手下的先锋，用金蝉脱壳之计抓走了唐僧。'},50,-56),C(IMP,{head:'tiger',type:'armor',armor:0x8a6a3a,robe:0x5a3a2a,hold:'sword',act:'fight',s:1.1}));
F(face({x:54,z:-63,name:'小妖',act:'march'},50,-56),C(IMP,{head:'weasel',skin:0xb8862e}));
(function(){var g=grp(ZONE,42,H(42,-60),-60),m=new T.MeshLambertMaterial({color:0xd8b870,transparent:true,opacity:.45,depthWrite:false});for(var i=0;i<9;i++){var t=new T.Mesh(GTor,m);t.scale.set(.6+i*.35,.6+i*.35,1.4);t.rotation.x=PI/2;t.position.y=1+i*1.1;g.add(t);t.userData.keep=true;}tornados.push({g:g,cx:42,cz:-60,ph:0});})();
for(i=0;i<10;i++)rock(ZONE,50+rr(-16,16),null,-64+rr(-12,10),rr(.8,1.8),0xb89a6a);

/* ================= 流沙河 ================= */
place('liushahe','流沙河',28,26,{dist:44,el:.5,th:12,desc:'八百流沙界，三千弱水深，鹅毛飘不起，芦花定底沉。沙悟净在这里吃人，与八戒大战。观音的木吒来点化，他用颈上九个骷髅结成法船渡唐僧过河。'});
F(face({x:26,z:16,y:-.8,name:'沙悟净（流沙河）',desc:'在流沙河作怪的沙悟净，颈下挂着九个取经人的骷髅，从水里钻出来与八戒厮杀。',act:'fight'},34,16),SS);
F(face({x:34,z:16,name:'猪八戒（战流沙）',act:'fight'},26,16),BJ);
F({x:30,z:22,y:10,name:'孙悟空（观战）',desc:'悟空不善水战，驾着云在半空观战，等沙僧上岸就下来打。',act:'fly',ex:{tail:true,cloud:1}},WK);
F({x:24,z:32,y:6,name:'木吒',desc:'观音的大徒弟惠岸行者，奉命来流沙河点化沙僧。',head:'human',hair:'bun',type:'robe',robe:0xe8e0c8,trim:0x8a5a3a,hold:'staff',act:'idle',ex:{cloud:1}});
sign(ZONE,'流沙河',36,H(36,30)+2.2,32,.55,-.4,{bg:'#3b3a35',fg:'#f2ead6',edge:'#8f877a'});box(ZONE,0x6d665a,.9,3,.4,36,H(36,30)+1,32.2);
(function(){var g=REF.raft=dyn(grp(ZONE,22,0,6));for(var i=0;i<9;i++){sph(g,0xf1ede2,.5,.5,.5,cos(i/9*PI*2)*2.2,.3,sin(i/9*PI*2)*1.4);}box(g,0x8a6a48,3.6,.2,2.4,0,.2,0);tag('骷髅法船',22,4,6,{cls:'mini',near:60});})();
for(i=0;i<20;i++){var rx=28+rr(-10,10),rz=26+rr(-24,24);if(H(rx,rz)>.5&&H(rx,rz)<2.2){var rg=grp(ZONE,rx,H(rx,rz),rz);for(var k=0;k<5;k++)stick(rg,0xb8a860,.04,[0,0,0],[rr(-.4,.4),rr(1.4,2.2),rr(-.4,.4)]);}}
