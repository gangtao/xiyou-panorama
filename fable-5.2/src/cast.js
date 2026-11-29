/* ---------- character presets ---------- */
const MFUR=0xa8672a;
function WK(v,o){const b={hd:'monkey',hand:MFUR,tail:MFUR,s:.95,long:0,collar:0};
 const V={stone:{robe:MFUR,pants:MFUR,shoe:MFUR,skirt:0x4a8a3a,bare:1},
  armor:{robe:0xd8a020,armor:GOLD,cape:0xc0201a,hat:'feather',wp:'staff',pants:0xb02a1a,shoe:0x7a4a9a,collar:GOLD},
  bmw:{robe:0xb8201a,robe2:0x2a2a30,long:1,hat:'official',collar:WHT,sleeve:1,belt:0x2a8a5a},
  xz:{robe:0xe8c040,robe2:0xb02a1a,pants:0xb02a1a,tiger:1,hat:'band',wp:'staff',cuff:0xb02a1a,collar:0xb02a1a,sash:0xb02a1a},
  fire:{robe:0xd8a020,armor:GOLD,cape:0xc0201a,hat:'feather',wp:'staff',pants:0xb02a1a,fire:1},
  buddha:{robe:0xd8a020,armor:GOLD,cape:0xc0201a,wp:'staff',pants:0xb02a1a,halo:1}};
 return H(Object.assign(b,V[v||'xz'],o));}
const TS=o=>H(Object.assign({skin:0xf6dcc4,robe:0xf0e6c8,robe2:0xb8a070,kasaya:0xc8201a,hat:'pilu',bald:1,wp:'zhang',sleeve:1,lip:0xb04a40},o));
const BJ=o=>H(Object.assign({hd:'pig',skin:0xf0b0a0,robe:0x26262e,robe2:0x3a5a9a,pants:0x3a5a9a,belly:1,bellyc:0xf0b0a0,fat:1.32,wp:'rake',long:0,bristle:1,s:1.1,neck:'beads',collar:0x3a5a9a,sash:0x3a5a9a,hs:1.05},o));
const SS=o=>H(Object.assign({skin:0xc89a70,robe:0x6a4a2a,robe2:0xd8b040,pants:0x3a3a4a,hat:'ring',hair:0x2a1a12,beard:0x2a1a12,neck:'skulls',wp:'spade',long:0,s:1.12,sash:0xd8b040},o));
const BLM=o=>Q(Object.assign({hd:'whorse',c:0xf6f6f2,saddle:1,manec:0xe8e8e8,tailk:'hair',tailc:0xe8e8e8,neck:.55,leg:.9,L:1.7,r:.42,s:1.15},o));
const HORSE=(c,o)=>Q(Object.assign({hd:'horse',fur:c,c:c,manec:0x2a1a12,tailk:'hair',tailc:0x2a1a12,neck:.55,leg:.9,L:1.7,r:.42,s:1.1},o));
const GY=o=>H(Object.assign({robe:0xfafaf6,robe2:0xb8d8e8,hat:'veil',fem:1,sleeve:1,wp:'vase',halo:1,s:1.18,skin:0xf8e2d2,ribbon:0xdff0ff,neck:'beads',beadc:GOLD,rouge:1,lip:0xc04040},o));
const RL=o=>H(Object.assign({skin:0xf0c050,robe:0xd87a1a,robe2:0xb0401a,kasaya:0xb8301a,hat:'buddha',halo:1,s:3.2,sleeve:1,hair:null,bald:1},o));
const LJ=o=>H(Object.assign({robe:0xe8dca0,robe2:0x6a4a9a,hair:0xf4f4f4,beard:0xf4f4f4,bl:.55,brow:0xf4f4f4,hat:'daoguan',wp:'whisk',sleeve:1,s:1.08},o));
const YD=o=>H(Object.assign({robe:0xe0b020,robe2:0xb02a1a,hat:'emperor',beard:1,bl:.4,sleeve:1,s:1.15,belt:0x2a8a5a},o));
const WM=o=>H(Object.assign({robe:0xd8402a,robe2:GOLD,hat:'phoenix',fem:1,sleeve:1,s:1.1,rouge:1,ribbon:0xf5d040},o));
const TB=o=>H(Object.assign({robe:0xf4f4f0,robe2:0x8ab0d0,hair:0xf4f4f4,beard:0xf4f4f4,bl:.5,brow:0xf4f4f4,hat:'bun',wp:'whisk',sleeve:1},o));
const ERL=o=>H(Object.assign({robe:0x4a8a6a,armor:0xc8d0d8,cape:0x2a5a9a,eye3:1,hat:'helmet',hatc:0xc8d0d8,wp:'tri',long:0,s:1.15,pants:0x2a2a3a},o));
const NZ=o=>H(Object.assign({robe:0xd8301a,robe2:GOLD,hat:'buns2',ribbon:0xe8201a,wp:'fspear',long:0,s:.85,arms6:1,heads3:1,pants:0x2a8a5a,skin:0xf8dcc8,extra(b){for(const s of[-1,1]){M(b,GEO.tor,GL(0xff9a20),.22,.22,.22,s*.16,-.92,0,0,PI/2);sph(b,GL(0xffd040),.08,s*.16,-.92,0);}}},o));
const LTW=o=>H(Object.assign({robe:0x8a2a1a,armor:GOLD,cape:0x7a1a12,hat:'helmet',beard:1,bl:.4,wp:'halberd',wpL:'pagoda',long:0,s:1.2,pants:0x2a2a3a},o));
const DK=(c,o)=>H(Object.assign({hd:'dragon',fur:c,robe:c==0x2f8f7a?0xb8301a:0x2a4a9a,robe2:GOLD,hat:'king',sleeve:1,s:1.15,beard:0xe8e8e0,hornx:0},o));
const SOLD=(c,o)=>H(Object.assign({robe:c||0x3a5a9a,armor:0xb8c0c8,hat:'helmet',hatc:0xb8c0c8,wp:'spear',long:0,pants:0x2a2a3a},o));
const IMPH=['wolf','boar','leopard','rfox','bear','rhino','goat','tiger'],IMPW=['blade','fork','mace','spear','axe','club'];
const IMP=(i,o)=>H(Object.assign({hd:IMPH[i%8],ev:0xffe020,robe:[0x4a3a2a,0x3a4a3a,0x5a2a2a,0x3a3a5a][i%4],long:0,bare:1,wp:IMPW[i%6],s:1.05,collar:0,barefoot:1,pants:0x2a2a2a},o));
const MONK=(o)=>H(Object.assign({bald:1,robe:0xb8862a,robe2:0x7a5a1a,sleeve:1,neck:'beads'},o));
const FAIRY=(c,o)=>H(Object.assign({fem:1,robe:c,robe2:WHT,sleeve:1,hat:'bunhi',ribbon:0xfff0f8,skin:0xf8e2d2,rouge:1,lip:0xc04040,s:.98},o));
const OFFI=(c,o)=>H(Object.assign({robe:c||0x2a5a9a,robe2:0x1a1a2a,hat:'official',beard:1,wp:'tablet',sleeve:1},o));
const VILL=(i,o)=>H(Object.assign({robe:[0x7a6a4a,0x5a6a7a,0x8a5a3a,0x6a7a5a][i%4],long:i%2,hat:['straw','turban',0,'bun'][i%4],hatc:0x4a5a7a,pants:0x4a4a4a},o));
const MKY=(i,o)=>H(Object.assign({hd:'monkey',fur:[MFUR,0x8a5a2a,0xb87a3a,0x7a4a1a][i%4],robe:[MFUR,0x8a5a2a,0xb87a3a,0x7a4a1a][i%4],hand:MFUR,tail:MFUR,long:0,bare:1,collar:0,s:.55+((i*7)%5)*.06,pants:MFUR,shoe:MFUR,skirt:[0x4a8a3a,0xb03a2a,0x3a5a9a][i%3]},o));
const DAO=(c,o)=>H(Object.assign({robe:c||0x3a5a7a,robe2:0x1a1a2a,hat:'bun',beard:1,wp:'whisk',sleeve:1},o));
const GHOST=(i,o)=>H(Object.assign({hd:'demon',skin:[0x6a9a8a,0x8a7aa0,0x9a9a6a][i%3],ev:0xffe020,hat:'wild',hair:0xb02a1a,robe:0x2a2a30,long:0,bare:1,wp:['fork','mace','whip'][i%3],collar:0},o));
const DEM=o=>H(Object.assign({ev:1,s:1.5,long:0,armor:0x4a4a55,pants:0x2a2a2a,cape:0x3a1010},o));
const LADY=(c,o)=>H(Object.assign({fem:1,robe:c,robe2:GOLD,sleeve:1,hat:'flower',skin:0xf8e2d2,rouge:1,lip:0xc02a2a},o));
const KING=(c,o)=>H(Object.assign({robe:c||0xd8a020,robe2:0xb02a1a,hat:'king',beard:1,sleeve:1,s:1.08},o));
const LUOHAN=(i,o)=>H(Object.assign({bald:1,skin:[0xe8b070,0xd8a060,0xf0c890][i%3],robe:[0xb8562a,0x8a6a2a,0x6a7a3a,0x9a3a2a][i%4],kasaya:[0xd8a020,0xb8301a][i%2],sleeve:1,halo:i%3==0?1:0,brow:i%5==0?0xf4f4f4:BLK,beard:i%4==0?0xf4f4f4:0},o));
const KINGK=(c,wp,o)=>H(Object.assign({robe:0x8a2a1a,armor:c,hat:'helmet',hatc:c,wp:wp,long:0,s:1.5,beard:1,skin:[0xf0c8a0,0x5a8ad0,0xd85a4a,0xf0f0e8][o&&o.i||0],cape:0x2a5a2a,pants:0x2a2a3a},o));
/* pilgrims helper: returns actors placed around (x,z) */
function team(P,x,z,o){o=o||{};const c=P.c;
 if(o.ts!==0)P.A('ts','唐僧',TS(),x,z,o.tso);
 if(o.wk!==0)P.A('wk','孙悟空',o.wkf||WK('xz'),x+2.4,z+1.6,o.wko);
 if(o.bj!==0)P.A('bj','猪八戒',o.bjf||BJ(),x-2.4,z+1.4,o.bjo);
 if(o.ss!==0)P.A('ss','沙僧',SS(),x-1.4,z-2,o.sso);
 if(o.bm!==0)P.A('bm','白龙马',BLM(),x+1.6,z-2.6,o.bmo);return c;}
const DESC={
'孙悟空':'花果山仙石所化，号美猴王、齐天大圣。会七十二变、筋斗云，使如意金箍棒；大闹天宫后被压五行山，后保唐僧西天取经，终成斗战胜佛。',
'唐僧':'法名玄奘，号三藏，如来二弟子金蝉子转世。奉唐王旨意西天取经，历九九八十一难，终成旃檀功德佛。',
'猪八戒':'原是掌管天河的天蓬元帅，因醉戏嫦娥被贬下凡，错投猪胎。使九齿钉耙，后封净坛使者。',
'沙僧':'原是凌霄殿卷帘大将，失手打碎玻璃盏被贬流沙河。使降妖宝杖，任劳任怨，后封金身罗汉。',
'白龙马':'西海龙王三太子敖烈，纵火烧了殿上明珠获罪，经观音点化变作白马驮唐僧西行，后封八部天龙。',
'观音菩萨':'南海普陀落伽山大慈大悲救苦救难观世音菩萨，手托净瓶杨柳，是取经事业的组织者，屡次救师徒于危难。',
'如来佛祖':'西天灵山大雷音寺释迦牟尼尊者。一掌把悟空压在五行山下，又造三藏真经传于东土。',
'玉皇大帝':'天庭之主，居凌霄宝殿。两次招安悟空，封其为弼马温、齐天大圣。',
'王母娘娘':'居瑶池，掌蟠桃园，开蟠桃盛会宴请诸仙，唯独没请齐天大圣。',
'太上老君':'道教之祖，居三十三天兜率宫，八卦炉炼金丹。金刚琢、紫金葫芦、芭蕉扇都是他的宝贝。',
'太白金星':'天庭的和事佬，两次下界招安悟空，取经路上也多次暗中报信相助。',
'二郎神':'灌江口显圣二郎真君杨戬，额生神目，使三尖两刃刀，带哮天犬与梅山六兄弟，与悟空斗变化不分上下。',
'哮天犬':'二郎神的细犬，大闹天宫时一口咬住悟空腿肚子。',
'哪吒':'托塔天王三太子，脚踏风火轮，能变三头六臂，使火尖枪、乾坤圈、混天绫等六件兵器。',
'托塔李天王':'降魔大元帅李靖，手托玲珑宝塔，奉旨率十万天兵讨伐花果山。',
'巨灵神':'李天王帐下先锋，使一对宣花板斧，一合被悟空打断斧柄。',
'东海龙王':'敖广，东海水晶宫之主。悟空来借兵器，取走了镇海之宝定海神针。',
'嫦娥':'广寒宫中的太阴仙子。天蓬元帅醉后调戏于她，因此被贬下凡。',
'玉兔':'广寒宫捣药的玉兔，后来私自下凡，在天竺国假扮公主。',
'吴刚':'在月宫中伐桂的仙人，桂树随砍随合。',
'天蓬元帅':'掌管天河八万水兵的元帅，猪八戒的前身。',
'卷帘大将':'凌霄殿下侍奉銮舆的卷帘大将，沙僧的前身，蟠桃会上失手打碎玻璃盏。',
'镇元大仙':'万寿山五庄观之主，地仙之祖，号与世同君。有人参果树，一招“袖里乾坤”笼尽师徒。',
'清风':'镇元大仙的弟子，一千三百二十岁。','明月':'镇元大仙的弟子，一千二百岁。',
'白骨夫人':'白虎岭上一具白骨成精，三次变化（村姑、老妇、老翁）来骗唐僧，都被悟空识破打死。',
'金角大王':'平顶山莲花洞妖王，本是太上老君看金炉的童子，带了紫金红葫芦等五件宝贝下界。',
'银角大王':'金角之弟，本是老君看银炉的童子，会移山倒海之法，以三座大山压住悟空。',
'红孩儿':'牛魔王与铁扇公主之子，号圣婴大王，在火焰山修炼三百年，炼成三昧真火；后被观音收为善财童子。',
'牛魔王':'号平天大圣，悟空的结义大哥，红孩儿之父。原形是一只大白牛，被天兵收服。',
'铁扇公主':'又名罗刹女，住翠云山芭蕉洞，有一把能灭火焰山之火的芭蕉扇。',
'玉面公主':'积雷山摩云洞万岁狐王之女，招牛魔王为婿，原形是玉面狸。',
'黑熊精':'黑风山黑风洞的熊罴怪，偷了锦襕袈裟要开“佛衣会”，后被观音收作落伽山守山大神。',
'金池长老':'观音院二百七十岁的老院主，贪图唐僧袈裟，放火害人反烧了自家禅院。',
'黄风怪':'黄风岭黄风洞妖王，本是灵山脚下得道的黄毛貂鼠，偷吃了琉璃盏里的清油，会吹三昧神风。',
'灵吉菩萨':'小须弥山的菩萨，持定风丹与飞龙宝杖，降伏黄风怪。',
'虎先锋':'黄风怪手下前路先锋，一只猛虎成精，用金蝉脱壳计摄走唐僧。',
'高太公':'高老庄的庄主，招了个会干活的女婿，谁知是个猪妖。','高翠兰':'高太公的三女儿，被猪刚鬣关在后宅半年。',
'虎力大仙':'车迟国国师，原形是一只黄毛虎，与悟空赌砍头而死。','鹿力大仙':'车迟国二国师，原形是一只白毛角鹿，赌剖腹而死。','羊力大仙':'车迟国三国师，原形是一只羚羊，赌下油锅而死。',
'灵感大王':'通天河里的妖怪，本是观音莲花池里听经的金鱼，每年要陈家庄献童男童女。',
'老鼋':'通天河里的老白鼋，驮师徒过河，托唐僧问佛祖自己何时修成人身。',
'独角兕大王':'金兜山金兜洞妖王，太上老君的坐骑青牛，偷了金刚琢下界，套走诸神兵器。',
'女儿国国王':'西梁女国之主，对唐僧一见钟情，愿以一国之富招他为夫。',
'蝎子精':'毒敌山琵琶洞的女妖，倒马毒桩厉害，连如来也被蜇过，最后被昴日星官降伏。',
'昴日星官':'二十八宿之一，本相是一只双冠大公鸡，一声啼叫蝎子精现形而死。',
'如意真仙':'牛魔王的兄弟，霸占解阳山落胎泉。',
'黄眉大王':'小西天小雷音寺的妖王，本是弥勒佛面前司磬的黄眉童子，偷了金铙和人种袋。',
'弥勒佛':'笑口常开的东来佛祖，亲自来收走了自己的黄眉童子。',
'百眼魔君':'黄花观的道士，蜈蚣成精，胁下有一千只眼，放金光困人，被毗蓝婆菩萨收服。',
'毗蓝婆菩萨':'昴日星官的母亲，用绣花针破了百眼魔君的金光。',
'青狮精':'狮驼岭大魔王，文殊菩萨的坐骑青毛狮子，曾一口吞下十万天兵。',
'白象精':'狮驼岭二魔王，普贤菩萨的坐骑六牙白象，长鼻能卷人。',
'大鹏金翅雕':'狮驼岭三魔王，与孔雀同为凤凰所生，一翅九万里，如来也要叫他一声舅舅。',
'文殊菩萨':'五台山文殊师利菩萨，坐骑青狮。','普贤菩萨':'峨眉山普贤菩萨，坐骑六牙白象。',
'比丘国国丈':'南极寿星的坐骑白鹿下界成精，要用一千一百一十一个小儿的心肝做药引。',
'寿星':'南极老人星，手拄龙头拐，白鹿是他的坐骑。',
'地涌夫人':'陷空山无底洞的金鼻白毛老鼠精，偷吃了如来的香花宝烛，拜李天王为父、哪吒为兄。',
'阿难':'如来座下尊者，传经时向唐僧索要“人事”。','迦叶':'如来座下尊者，与阿难一同掌管藏经宝阁。',
'阎罗王':'十殿阎王之第五殿，悟空大闹地府，逼他取出生死簿。',
'判官崔珏':'地府掌案判官，手执生死簿与勾魂笔。',
'牛头':'地府的勾魂使者。','马面':'地府的勾魂使者。','孟婆':'在奈何桥头给亡魂喝忘却前尘的孟婆汤。',
'地藏王菩萨':'幽冥教主，“地狱不空，誓不成佛”。','谛听':'地藏王座下神兽，能辨世间一切真假。',
'唐太宗':'大唐皇帝李世民，游地府还魂后办水陆大会，派玄奘往西天取经。',
'魏征':'唐朝丞相，梦中斩了泾河龙王。','泾河龙王':'与袁守诚赌雨，私改雨数触犯天条，被魏征梦中斩首。',
'袁守诚':'长安城里神机妙算的卖卦先生。','秦叔宝':'唐朝大将，夜守宫门，后成门神。','尉迟恭':'唐朝大将，夜守宫门，后成门神。',
'木吒':'李天王二太子，观音的大徒弟惠岸行者。','善财童子':'观音座前童子。后来红孩儿被收服，做的正是善财童子。','龙女':'观音座前捧珠龙女。',
'刘伯钦':'两界山的猎户，号镇山太保，送唐僧到五行山下。',
'小白龙':'西海龙王三太子，在鹰愁涧吞了唐僧的白马，后化作白龙马。',
'金顶大仙':'灵山脚下玉真观的仙人，接引取经人上灵山。','接引佛祖':'在凌云渡撑无底船，渡唐僧脱去凡胎。',
'燃灯古佛':'过去佛。暗中派白雄尊者夺回无字经，让唐僧换得有字真经。',
'九尾狐':'压龙洞的老狐狸，金角银角认的干娘，有一条幌金绳。',
'小钻风':'狮驼岭巡山的小妖，被悟空打死后冒名顶替。',
'七仙女':'王母娘娘的侍女，奉旨到蟠桃园摘桃，被大圣用定身法定住。',
'土地':'一方土地神，常被悟空唤出来问话。','千里眼':'天庭神将，能看千里之外。','顺风耳':'天庭神将，能听千里之声。',
'陈澄':'通天河陈家庄的庄主，独女一秤金要被献祭。','陈清':'陈澄之弟，独子陈关保要被献祭。',
'火焰山土地':'原是兜率宫看炉的道人，悟空蹬倒八卦炉落下火砖成了火焰山，他被罚在此做土地。',
'车迟国王':'车迟国国王，听信三个妖道，迫害僧人。','比丘国王':'被妖后迷惑、身染重病的比丘国国王。',
'美后':'国丈进献的美女，原形是一只白面狐狸。'};
