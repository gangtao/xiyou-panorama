PROPS.cloth=function(g){box(g,0xc0302a,.5,.6,.04,0,.05,.15);box(g,0xf3cf55,.52,.04,.05,0,.2,.15);box(g,0xf3cf55,.04,.62,.05,0,.05,.15);};
PROPS.bowl=function(g){fru(g,0xd8d0c0,.12,.07,.08,0,.05,.12);};
PROPS.cane=function(g){cyl(g,0x6a4a2a,.03,1.6,0,-.3,.05);};
PROPS.pearl=function(g){glow(g,0,.15,.12,.6,0xfff0b0);sph(g,0xfffbe8,.08,.08,.08,0,.15,.12);};
function stoolT(p,x,y,z,ry,w,c){var g=grp(p,x,y,z,ry);box(g,c||0xe8b430,w||1.6,.6,1.1,0,.3,0);box(g,c||0xe8b430,w||1.6,1.6,.2,0,1.1,-.5);return g;}
function canopy(p,x,y,z,c){var g=grp(p,x,y,z);for(var i=-1;i<=1;i+=2)for(var j=-1;j<=1;j+=2)cyl(g,0xc42a1a,.1,4,i*1.6,2,j*1.3);roof(g,c||0xe8b430,4.4,3.6,1.2,4,{});return g;}
/* ================= 天宫：北边天上几座云岛 ================= */
var HY=72;
function isle(x,z,y,r,o){o=o||{};var g=ZONE;fru(g,o.floor||0xf4f0e2,r,r*.96,.8,x,y-.4,z,24);fru(g,o.rim||0xe8c060,r+.3,r+.3,.3,x,y-.5,z,24);
 for(var i=0;i<Math.round(r*1.4);i++){var a=i/Math.round(r*1.4)*PI*2+rr(-.1,.1),rad=r*rr(.85,1.08);cloud(g,x+cos(a)*rad,y-rr(.8,2.5),z+sin(a)*rad,rr(2.2,3.6),{n:5});}
 for(i=0;i<Math.round(r*.6);i++){var a2=rnd()*PI*2,rd=r*sqrt(rnd())*.8;cloud(g,x+cos(a2)*rd,y-rr(2.5,5),z+sin(a2)*rd,rr(3,5),{n:5});}
 return y;}
function rainbow(p,a,b,ya,yb,hgt){var cs=[0xe8504a,0xf0a040,0xf3dc5a,0x6ab86a,0x5a9ad8],dx=b[0]-a[0],dz=b[1]-a[1],L=sqrt(dx*dx+dz*dz),nx=-dz/L,nz=dx/L;for(var k=0;k<cs.length;k++){var prev=null;for(var i=0;i<=16;i++){var t=i/16,y=lerp(ya,yb,t)+sin(t*PI)*hgt,pt=[a[0]+dx*t+nx*(k-2)*.45,y,a[1]+dz*t+nz*(k-2)*.45];if(prev)stick(p,cs[k],.22,prev,pt);prev=pt;}}}
place('tiangong','天宫',8,-240,{y:HY,dist:215,el:.1,ty:HY+10,th:52,desc:'玉皇大帝坐镇凌霄宝殿，南天门有四大天王把守。孙悟空嫌弼马温官小，又搅了蟠桃会、偷吃老君金丹，大闹天宫。'});
/* 凌霄宝殿 */
place('lingxiao','凌霄宝殿',0,-243,{far:420,y:HY,dist:34,el:.32,ty:HY+3,th:20,tz:-12,desc:'玉帝早朝的凌霄宝殿。太白金星启奏招安，玉帝封悟空弼马温；悟空嫌官小反下天宫，又被招上来做了有名无禄的齐天大圣。'});
isle(0,-246,HY,24);
hall(ZONE,{x:0,y:HY,z:-254,w:16,d:9,h:5.5,base:1.6,roof:0xe8b430,wall:0xc4302a,col:0xc4302a,band:0x2a6a6a,tiers:2,rail:1,plaque:'凌霄宝殿',plaqueBg:'#2a4a7a',pearl:0xf3d14a,owlC:0xd99a20});
for(var i=-1;i<=1;i+=2){cyl(ZONE,0xc4302a,.6,12,i*10,HY+6,-240);var dr=grp(ZONE,i*10,HY,-240);for(var k=0;k<40;k++){var a=k*.42,r0=.62+.06*sin(k*.7);sph(dr,k%5?0xe8c040:0xd99a20,.36,.3,.36,cos(a)*r0,.8+k*.26,sin(a)*r0);}sph(dr,0xe8c040,.45,.4,.6,cos(40*.42)*.7,11.4,sin(40*.42)*.7+.3);cloud(ZONE,i*10,HY+12.4,-240,1.6,{n:5});}
box(ZONE,0xf4f0e2,8,1,4,0,HY+.5,-243);stoolT(ZONE,0,HY+1,-243.5,0,2.2);canopy(ZONE,0,HY+1,-243.3);
F({x:0,z:-243.2,y:HY+1.6,name:'玉皇大帝',desc:'总管三界的玉帝。孙悟空闹到凌霄殿外，玉帝急请西天如来降伏。',head:'human',hat:'crown',beard:'short',type:'robe',robe:0xe8b830,trim:0xc4302a,belt:0x2a6a6a,act:'throne',holdL:'tablet',s:1.25,ht:2.6});
F({x:-3.4,z:-242.5,y:HY+1,name:'王母娘娘',desc:'瑶池金母，每年在瑶池设蟠桃盛会，请各路神仙赴宴。',head:'human',hat:'phoenix',hair:'high',type:'dress',robe:0xd84a6a,trim:0xe8b430,act:'idle',ex:{ribbon:0xf3d14a},s:1.1});
F({x:4,z:-238,name:'太白金星',y:HY,desc:'白发白须的老神仙，两次下界招安孙悟空，先封弼马温，后封齐天大圣。',head:'human',beard:'long',hair:'bun',hairC:0xf2f0ea,type:'robe',robe:0xf2efe6,trim:0xe8c050,hold:'whisk',act:'talk'});
[[-7,-236,0x2a5a8a],[-7,-232,0x8a2a3a],[7,-232,0x2a6a4a],[-10,-234,0x6a3a7a],[10,-235,0x2a5a8a],[9,-229,0x8a2a3a]].forEach(function(m,i){F(face({x:m[0],z:m[1],y:HY,name:['文曲星君','武曲星君','赤脚大仙','许旌阳真人','邱弘济真人','张道陵天师'][i],desc:'天庭的文武仙卿，上朝时站班奏事。',head:'human',hat:'official',beard:i%2?'short':'long',beardC:i%2?0x2a1e16:0xe8e4da,type:'robe',robe:m[2],trim:0xe8c050,holdL:'tablet',act:'bow'},0,-243));});
F({x:-12,z:-248,y:HY+7,name:'雷公',desc:'掌管打雷的神，鸟嘴蓝面，背生双翅，手持锤凿，敲着连鼓。',head:'bird',skin:0x5a7ab8,type:'short',skirt:0x5a7ab8,robe:0x3a4a7a,pants:0x3a4a7a,hold:'hammer',holdL:'hammer',act:'drum',ex:{wings:0x4a5a9a}});
F({x:12,z:-248,y:HY+7,name:'电母',desc:'掌管闪电的女神，双手各持一面宝镜，一照就是一道电光。',head:'human',hair:'high',hat:'tiara',type:'dress',robe:0xe0d0f0,trim:0x8a6ab0,hold:'mirror',holdL:'mirror',act:'cast',ex:{ribbon:0x8a6ab0,cloud:1}});
F({x:-14,z:-236,y:HY,name:'千里眼',desc:'天庭的哨探，一眼能望千里。石猴出世时目运两道金光，就是他俩先报给玉帝。',head:'human',skin:0x7a9a6a,angry:1,eye3:1,hair:'tuft',type:'armor',armor:0x8a6a3a,robe:0x3a6a3a,act:'scratch'});
F({x:14,z:-236,y:HY,name:'顺风耳',desc:'天庭的哨探，耳听八方，和千里眼一起站在南天门下。',head:'human',skin:0x9a6a5a,angry:1,hair:'tuft',type:'armor',armor:0x8a6a3a,robe:0x6a3a2a,act:'idle',face:function(h){sph(h,0x9a6a5a,.08,.2,.1,-.28,.3,0);sph(h,0x9a6a5a,.08,.2,.1,.28,.3,0);}});
/* 南天门与大闹天宫 */
place('nantianmen','大闹天宫',70,-220,{far:420,y:HY,dist:38,el:.3,ty:HY+3,th:16,tz:-12,desc:'南天门外，齐天大圣一条金箍棒对阵巨灵神、哪吒三太子、二郎神和十万天兵。四大天王把守天门，托塔天王李靖坐镇云端。'});
isle(70,-224,HY,21);
(function(){var g=grp(ZONE,70,HY,-232);for(var i=-1;i<=1;i++){if(i===0)continue;cyl(g,0xc4302a,.7,10,i*5,5,0);for(var k=0;k<6;k++){var a=k*1.2;sph(g,0xe8c040,.6,.6,.6,i*5+cos(a)*.7,1.2+k*1.5,sin(a)*.7);}cyl(g,0xc4302a,.5,7,i*9,3.5,0);}
 box(g,0xc4302a,20,.8,1.2,0,7.3,0);box(g,0x2a6a6a,19,1.4,1,0,8.3,0);roof(g,0xe8b430,22,5,2.4,9,{pearl:0xf3d14a,owlC:0xd99a20});roof(g,0xe8b430,8,3,1.5,11.8,{});box(g,0xc4302a,6,2.4,1.6,0,11,0);sign(g,'南天门',0,11.1,.85,.7,0,{vert:false,bg:'#2a4a7a'});})();
var TW=[['持国天王','东方持国天王，白面，手抱琵琶。',0xf0d0b0,0x3a7a5a,'pipa'],['增长天王','南方增长天王，青面，手持宝剑。',0x6a8ab0,0x3a4a8a,'sword'],['广目天王','西方广目天王，红面，手缠一条赤龙。',0xc8604a,0x8a2a2a,'snake'],['多闻天王','北方多闻天王，绿面，手擎混元珠伞。',0x6aa07a,0x6a5a2a,'umbrella']];
TW.forEach(function(t,i){var x=70+(i<2?-1:1)*(4+((i%2)*4)),z=-229;F({x:x,z:z,y:HY,name:t[0],desc:t[1]+'四大天王把守南天门，孙悟空打出天门时与他们交过手。',head:'human',skin:t[2],angry:1,beard:'short',type:'armor',armor:0xd9a53a,robe:t[3],hat:'helmet',hold:t[4],s:1.75,act:'idle',ex:{cape:t[3]},ht:2.6});});
F({x:70,z:-214,y:HY,name:'齐天大圣',desc:'孙悟空大闹天宫：偷蟠桃、盗御酒、吃金丹，一条金箍棒打得九曜星闭门闭户，四天王无影无形。',act:'fight',sp:1.3},WKK);
F(face({x:74,z:-218,y:HY,name:'巨灵神',desc:'托塔天王手下的先锋大将，使一柄宣花斧，第一阵就被孙悟空打得斧柄折断。',head:'human',skin:0x8a5a3a,angry:1,beard:'wild',beardC:0x1a1a1a,type:'armor',armor:0x9a7a3a,robe:0x5a3a2a,hat:'helmet',hold:'axe',act:'fight',s:2.1,ht:2.6},70,-214));
F(face({x:65,z:-217,y:HY+1.4,name:'哪吒三太子',desc:'托塔天王的三太子，现出三头六臂，脚踏风火轮，拿斩妖剑、火尖枪、乾坤圈与大圣厮杀。',head:'human',hair:'twin',type:'robe',robe:0xd8281a,trim:0x2a8a5a,hold:'firespear',act:'fight',s:.8,ex:{multi:1,wheels:1,ribbon:0xe8281a}},70,-214));
F(face({x:70,z:-208,y:HY,name:'二郎神',desc:'灌江口显圣二郎真君，额生天眼，使三尖两刃刀，带着哮天犬和梅山六兄弟，与大圣斗变化。',head:'human',eye3:1,hat:'erlang',type:'armor',armor:0xd8dce4,robe:0xf2efe6,hold:'trident',act:'fight',ex:{cape:0xe8e8f0},s:1.15},70,-214));
Q({x:67,z:-208,y:HY,kind:'dog',c:0x2a2a2a,act:'run',s:1.2,ry:PI*.8,name:'哮天犬',desc:'二郎神的细犬，大圣被老君金刚琢打中跌了一跤，哮天犬赶上来一口咬住他的腿肚子。'});
F({x:76,z:-226,y:HY+4,name:'托塔李天王',desc:'托塔天王李靖，掌心托着玲珑宝塔，奉旨率天兵天将下界捉拿妖猴。',head:'human',beard:'short',type:'armor',armor:0xe8b430,robe:0x8a2a2a,hat:'helmet',holdL:'tower',liftL:1,hold:'sword',act:'idle',ex:{cloud:1,cape:0x8a2a2a},s:1.2});
ring(12,70,-214,8.5,function(x,z,a,i){if(i===3||i===9)return;F(face({x:x,z:z,y:HY,act:i%3?'fight':'march',sp:rr(.8,1.2)},70,-214),SOLDIER);});
/* 蟠桃园 */
place('pantaoyuan','蟠桃园',-64,-228,{far:420,y:HY,dist:34,el:.35,ty:HY+2,th:10,desc:'王母的蟠桃园，三千六百株桃树。玉帝让齐天大圣看管，他把熟桃吃了个干净，又搅乱了瑶池蟠桃会。'});
isle(-64,-230,HY,18,{floor:0xe8efd8});
for(i=0;i<14;i++){var px=-64+rr(-13,13),pz=-230+rr(-12,12);if(abs(px+64)<4&&abs(pz+226)<4)continue;peachTree(ZONE,px,pz,rr(1.1,1.5),HY,true);}
paifang(ZONE,-64,HY,-214,0,6,0xc4302a,'蟠桃园',{h:4.6});
var XN=[['红衣仙女',0xd83a3a],['青衣仙女',0x3aa0a0],['素衣仙女',0xf2efe6],['皂衣仙女',0x3a3a4a],['紫衣仙女',0x8a4aa8],['黄衣仙女',0xe8c040],['绿衣仙女',0x5aa04a]];
XN.forEach(function(n,i){var a=i/7*PI*2;F({x:-64+cos(a)*5,z:-226+sin(a)*4,y:HY,ry:a,name:n[0],desc:'七衣仙女奉王母之命到蟠桃园摘桃，撞见孙悟空，被他用定身法定住。',head:'human',hair:'high',hat:'tiara',type:'dress',robe:n[1],trim:0xf3d14a,holdL:'basket',act:i%2?'dance':'idle',ex:{ribbon:dark(n[1],.8)}});});
F({x:-60,z:-234,y:HY+2.6,name:'孙悟空（偷桃）',desc:'玉帝派大圣看管蟠桃园，他把园里熟透的大桃吃了个干净。',act:'sit',hold:'peach',holdL:'peach'},WKK);
F({x:-70,z:-219,y:HY,name:'蟠桃园土地',desc:'管蟠桃园的土地，给大圣介绍园里三千六百株桃树，九千年一熟的吃了与天地齐寿。',head:'human',beard:'long',hair:'bun',hairC:0xeeeeee,type:'robe',robe:0x8a6a3a,hold:'cane',s:.8,act:'talk'});
/* 兜率宫 */
place('doushuaigong','兜率宫',-112,-249,{far:420,y:HY+10,dist:28,el:.35,ty:HY+12,th:14,desc:'离恨天兜率宫，太上老君炼丹之处。悟空醉后闯进来，把五葫芦金丹像吃炒豆一样吃了。后来被捉回来放进八卦炉里炼，反炼成了火眼金睛。'});
isle(-112,-250,HY+10,13);
hall(ZONE,{x:-112,y:HY+10,z:-256,w:10,d:6,h:4,base:1.2,roof:0x3a6a8a,wall:0xb2382b,plaque:'兜率宫',rail:1});
(function(){var g=REF.furnace=dyn(grp(ZONE,-112,HY+10,-247));fru(g,0x8a6a3a,2,2.2,2.6,0,1.9,0,8);fru(g,0xb8902a,2.3,2,.5,0,3.4,0,8);fru(g,0x8a6a3a,1.2,2,1.4,0,4.3,0,8);sph(g,0xb8902a,.5,.5,.5,0,5.3,0);for(var i=0;i<3;i++){var a=i/3*PI*2;cyl(g,0x6a4a2a,.3,1.4,cos(a)*1.6,.3,sin(a)*1.6);}
 box(g,0x2a1a10,1.2,.9,.2,0,2,2.05);flame(g,0,2.2,2.2,1.6);flame(g,0,5.4,0,1.4,{c:0x99eeff});tag('八卦炉',-112,HY+17,-247,{cls:'mini',near:60});})();
F({x:-108,z:-246,y:HY+10,ry:-1.2,name:'太上老君',desc:'兜率宫里炼丹的道祖。大圣偷吃了他五葫芦金丹，后被关进八卦炉炼了七七四十九天，反炼成火眼金睛。',head:'human',beard:'long',hair:'bun',hairC:0xf4f4f0,hat:'daoist',type:'robe',robe:0x7a90a8,trim:0xe8e4d8,hold:'whisk',act:'talk'});
F({x:-115,z:-244,y:HY+10,ry:.9,name:'金炉童子',desc:'老君身边看金炉的童子，后来下界成了平顶山的金角大王。',head:'human',hair:'twin',type:'robe',robe:0xe8b430,trim:0x8a3a1a,hold:'fan',act:'fan',s:.7});
F({x:-109,z:-243,y:HY+10,ry:-.6,name:'银炉童子',desc:'老君身边看银炉的童子，后来下界成了平顶山的银角大王。',head:'human',hair:'twin',type:'robe',robe:0xd8dce4,trim:0x5a6a8a,hold:'fan',act:'fan',s:.7});
Q({x:-118,z:-247,y:HY+10,kind:'ox',c:0x4a5a6a,ry:.6,s:1.1,name:'青牛',desc:'老君的坐骑青牛，偷了金刚琢下界，在金兜山成了独角兕大王。'});
/* 广寒宫 */
place('guanghangong','广寒宫',128,-260,{far:420,y:HY+20,dist:30,el:.3,ty:HY+22,th:12,desc:'月中广寒宫，嫦娥和玉兔住在这里，吴刚在宫外砍桂树。天蓬元帅醉闯广寒宫，从此被贬下凡间。'});
isle(128,-262,HY+20,11,{floor:0xf2f0f8,rim:0xc8d0e0});
(function(){var m=new T.Mesh(new T.SphereGeometry(16,32,20),new T.MeshBasicMaterial({color:0xfff6d8,fog:false}));m.position.set(146,HY+34,-292);ZONE.add(m);m.userData.keep=true;glow(ZONE,146,HY+34,-291,62,0xfff2c0);})();
hall(ZONE,{x:128,y:HY+20,z:-267,w:8,d:5,h:3.4,base:1,roof:0x9ab0c8,wall:0xe8e4f0,col:0xd8d0e8,band:0x7a8aa8,plaque:'广寒宫',plaqueBg:'#4a5a7a',rail:1});
(function(){var g=grp(ZONE,121,HY+20,-260);fru(g,0x6a4a32,.3,.45,3,0,1.5,0);for(var i=0;i<7;i++)sph(g,pick([0x4f8a4a,0x5a9a52]),rr(1,1.5),rr(.8,1.2),rr(1,1.5),rr(-1.2,1.2),3.4+rr(0,1.5),rr(-1.2,1.2));for(i=0;i<20;i++)sph(g,0xf3d14a,.09,.09,.09,rr(-1.6,1.6),3+rr(0,2.4),rr(-1.6,1.6));})();
tag('桂树',121,HY+27,-260,{cls:'mini',near:60});
F({x:128,z:-258,y:HY+20,name:'嫦娥',desc:'广寒宫的仙子，抱着玉兔。天蓬元帅在蟠桃会上喝醉了，闯进广寒宫戏弄嫦娥，被贬下凡成了猪八戒。',head:'human',hair:'high',hat:'tiara',type:'dress',robe:0xf6eef0,trim:0xe0a0b8,act:'dance',holdL:'rabbit',ex:{ribbon:0xe0a0b8}});
Q({x:131,z:-257,y:HY+20,kind:'rabbit',c:0xffffff,act:'hop',s:1.6,name:'玉兔',desc:'广寒宫捣药的玉兔，后来私自下界，在天竺国冒充公主要招唐僧做驸马。'});
F({x:123,z:-258,y:HY+20,ry:-1.6,name:'吴刚',desc:'在月宫里砍桂树的吴刚，桂树随砍随合，永远砍不倒。',head:'human',beard:'short',hair:'bun',type:'short',robe:0x5a6a4a,skirt:0x8a7a5a,hold:'axe',act:'fight',sp:.7});
rainbow(ZONE,[22,-240],[52,-228],HY+.3,HY+.3,6);rainbow(ZONE,[-22,-240],[-48,-232],HY+.3,HY+.3,5);rainbow(ZONE,[-80,-238],[-102,-246],HY+.3,HY+10.3,6);rainbow(ZONE,[88,-232],[120,-256],HY+.3,HY+20.3,8);
for(i=0;i<40;i++){cloud(ZONE,rr(-150,170),HY+rr(-24,-9),rr(-290,-200),rr(3,6),{n:6});}for(i=0;i<12;i++){cloud(ZONE,rr(-160,180),HY+rr(20,40),rr(-320,-290),rr(5,9),{n:6});}

/* ================= 花果山 ================= */
place('huaguoshan','花果山',236,-20,{dist:44,el:.42,ty:10,th:46,tz:-28,tx:4,desc:'东胜神洲傲来国海中的花果山，山顶一块仙石迸裂，生出石猴。石猴跳进瀑布，发现水帘洞，被群猴拜为美猴王。'});
(function(){var top=H(242,-52);var g=REF.stone=dyn(grp(ZONE,242,top-1,-52));sph(g,0xd8d0c0,1.6,2.2,1.6,0,2,0);glow(g,0,2.4,0,8,0xfff0c0);tag('仙石',242,top+6,-52,{cls:'mini',near:90});
 var fy0=H(240,-24)+.3,fy1=fy0+13;for(var ci=0;ci<9;ci++){var cx2=240+(ci-4)*2.2,ch=13+rr(2,6)-abs(ci-4)*1.2;var cm=fru(ZONE,pick([0x7a8a6a,0x6a7a5a,0x8a8a72]),rr(1.2,1.8),rr(1.8,2.6),ch,cx2,fy0+ch/2-1,-27.5-abs(ci-4)*.3,7);cm.rotation.y=rnd()*3;if(ci%2)pine(ZONE,cx2,-27,.6,{y:fy0+ch-1.5});}
 var fall=new T.Mesh(new T.PlaneGeometry(4.2,fy1-fy0),new T.MeshLambertMaterial({map:TX.fall.clone(),transparent:true,opacity:.78,depthWrite:false,emissive:0x2a4a5a}));fall.material.map.needsUpdate=true;fall.position.set(240,(fy0+fy1)/2,-25.4);fall.rotation.x=0;fall.userData.keep=true;ZONE.add(fall);flows.push({t:fall.material.map,v:1.2,y:1});
 var hole=new T.Mesh(new T.CircleGeometry(1,20,0,PI),MB(0x161210));hole.scale.set(2.2,3.6,1);hole.position.set(240,fy0,-25.7);ZONE.add(hole);
 var pool=new T.Mesh(new T.CircleGeometry(4.5,24),new T.MeshPhongMaterial({color:0x5ab0d0,transparent:true,opacity:.85,shininess:60,depthWrite:false}));pool.rotation.x=-PI/2;pool.position.set(240,fy0+.05,-21.5);ZONE.add(pool);
 for(var i=0;i<6;i++)rock(ZONE,240+cos(i)*5,fy0,-21.5+sin(i)*4,1.2);
 sign(ZONE,'花果山福地',233,8.5,-20,.55,0,{bg:'#3b3a35',fg:'#f2ead6',edge:'#8f877a'});sign(ZONE,'水帘洞洞天',247,8.5,-20,.55,0,{bg:'#3b3a35',fg:'#f2ead6',edge:'#8f877a'});box(ZONE,0x6d665a,1,4.6,.5,233,H(233,-20)+2,-20.3);box(ZONE,0x6d665a,1,4.6,.5,247,H(247,-20)+2,-20.3);
 rock(ZONE,240,H(240,-14)+.6,-14,1.6,0x8f8778);stoolT(ZONE,240,H(240,-14)+1.4,-14.4,0,1.6,0x9a917f);
})();
F({x:240,z:-14.2,y:H(240,-14)+2,name:'美猴王',desc:'石猴第一个跳进瀑布，找到水帘洞，群猴拜他为王，称美猴王。',act:'throne',hat:'pheasant',ht:2.5},WKK);
[[236,-12,'马元帅','spear'],[244,-12,'流元帅','sword'],[234,-15,'崩将军','axe'],[246,-15,'芭将军','spear']].forEach(function(m){F(face({x:m[0],z:m[1],name:m[2],desc:'花果山四健将之一，替美猴王操练群猴。',hold:m[3],s:.85,act:'idle',type:'armor',armor:0xb8902a,robe:0x8a2a1a},240,0),MK);});
for(i=0;i<34;i++){var a=rnd()*PI*2,rd=rr(4,15),mx=240+cos(a)*rd,mz=-16+sin(a)*rd*.7;if(H(mx,mz)<1.5||abs(mx-240)<2.5&&abs(mz+14)<2.5)continue;F({x:mx,z:mz,ry:rnd()*6,act:pick(['jump','idle','scratch','jump','wave','dance']),s:rr(.45,.6),fur:pick([0xb07a3a,0xa06a32,0xc08a48,0x8a5a2a])},MK);}
for(i=0;i<24;i++){var tx=240+rr(-30,30),tz=-42+rr(-26,26);if(H(tx,tz)<2||abs(tx-240)<8&&tz>-30)continue;if(rnd()<.5)peachTree(ZONE,tx,tz,rr(1,1.5),null,true);else pine(ZONE,tx,tz,rr(.9,1.4));}
for(i=0;i<8;i++)peak(ZONE,240+rr(-26,26),-48+rr(-18,10),rr(8,20),rr(2.2,3.6));

/* ================= 东海龙宫 ================= */
place('longgong','东海龙宫',230,77,{y:-15,ty:-13,dist:30,el:.62,yaw:1.3,tagY:6,tx:6,tz:-5,desc:'东海龙王敖广的水晶宫。孙悟空来借兵器，挑中了大禹治水留下的定海神针，变作如意金箍棒，一万三千五百斤。'});
hall(ZONE,{x:238,y:-15,z:64,w:14,d:7,h:4.5,base:1.2,roof:0x3aa0a0,wall:0x2a7a9a,col:0x5ac0c0,band:0x1a5a7a,tiers:2,plaque:'水晶宫',plaqueBg:'#1a4a6a',pearl:0xfff0c0,owlC:0x2a8a8a});
for(i=-1;i<=1;i+=2)hall(ZONE,{x:238+i*12,y:-15,z:68,w:6,d:5,h:3.4,base:.8,roof:0x3aa0a0,wall:0x2a7a9a,col:0x5ac0c0,band:0x1a5a7a});
(function(){var g=REF.pillar=dyn(grp(ZONE,226,-15,80));cyl(g,0xe8b430,.9,14,0,7,0);cyl(g,0xc4302a,.95,1.2,0,.6,0);cyl(g,0xc4302a,.95,1.2,0,13.4,0);glow(g,0,7,0,10,0xfff0a0);})();
tag('定海神针',226,2,80,{cls:'mini',near:80});
for(i=0;i<22;i++){var cx=238+rr(-18,18),cz=72+rr(-16,16);if(abs(cx-238)<9&&cz<72)continue;var cg=grp(ZONE,cx,-15,cz),cc=pick([0xe85a5a,0xf08aa8,0xe8a040,0xc04a8a]);for(var k=0;k<5;k++)stick(cg,cc,.12,[0,0,0],[rr(-1,1),rr(1.5,3),rr(-1,1)]);var sw=grp(ZONE,cx+rr(-2,2),-15,cz+rr(-2,2));dyn(sw);for(k=0;k<4;k++)stick(sw,0x3a8a4a,.08,[k*.3,k*1.2,0],[(k+1)*.3*(k%2?-1:1),(k+1)*1.2,0]);wobble.push({g:sw,ph:rnd()*6});}
F({x:238,z:74,y:-15,name:'东海龙王',desc:'东海龙王敖广，被孙悟空强借去定海神针，又凑了一身凤翅紫金冠、锁子黄金甲、藕丝步云履。',head:'dragon',skin:0x3d8a5a,hat:'king',type:'robe',robe:0x2a5a8a,trim:0xe8b430,hold:'tablet',act:'talk',s:1.25});
F({x:229,z:79,y:-15,name:'孙悟空（借宝）',desc:'孙悟空到龙宫借兵器，嫌刀枪都轻，偏要那根能大能小的定海神针。',act:'idle',hold:null},WK);
[[233,78],[243,78],[235,82],[241,82]].forEach(function(m,i){F(face({x:m[0],z:m[1],y:-15,name:'虾兵',desc:'龙宫里的虾兵，听龙王号令。',head:'shrimp',type:'armor',armor:0xe8603a,robe:0x8a3a2a,hold:'spear',act:i%2?'idle':'march'},238,70));});
F(face({x:231,z:73,y:-15,name:'蟹将',desc:'龙宫的蟹将，横着走路的将军。',head:'crab',type:'armor',armor:0xc8402a,robe:0x6a2a1a,hold:'axe',act:'idle',s:1.1},238,80));
F(face({x:245,z:73,y:-15,name:'鳜都司',desc:'龙宫里的鳜都司，带着鲤总兵把一块块铁扛出来给大圣挑。',head:'fish',skin:0x8aa04a,type:'armor',armor:0x6a8a4a,robe:0x3a5a2a,hold:'club',act:'idle'},238,80));
Q({x:236,z:84,y:-15,kind:'turtle',s:1.3,act:'walk',circle:{x:238,z:84,r:3,w:.15},name:'龟丞相',desc:'龙宫的龟丞相，年纪最大，最会出主意。'});
for(i=0;i<16;i++){var fg=grp(ZONE,0,0,0),fc=pick([0xf0a040,0xe85a3a,0xf3d14a,0x5ab0d0]);sph(fg,fc,.35,.3,.7,0,0,0);var tl=mk(GK,fc,fg,.3,.5,.1,0,0,-.8);tl.rotation.x=-PI/2;sph(fg,0x111111,.06,.06,.06,.2,.08,.5);sph(fg,0x111111,.06,.06,.06,-.2,.08,.5);bakeC(fg);swimmers.push({g:fg,cx:238+rr(-12,12),cz:72+rr(-12,12),cy:-12+rr(0,7),r:rr(4,10),w:rr(.2,.5)*(rnd()<.5?-1:1),ph:rnd()*6});}
dragon(ZONE,{name:'东海金龙',desc:'东海龙宫里出来巡海的金龙。',c:0xe8b84a,c2:0xd8402a,r:.9,n:28,sp:.12,lag:.022,place:'东海龙宫',pearl:1,f:function(u,v){v.set(250+cos(u)*22,4+sin(u*2)*5,50+sin(u)*20);}});
