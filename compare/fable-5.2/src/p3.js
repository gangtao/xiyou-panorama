/* ================= places, part 3 ================= */
const TD=o=>H(Object.assign({robe:0x8a6a3a,hair:0xf0f0f0,beard:0xf0f0f0,hat:'turban',hatc:0x6a4a2a,wp:'cane',s:.85},o));
const MZ=()=>H({robe:0x2a6a8a,armor:0xb8c0c8,hat:'buns2',wp:'club',long:0});
const WHORSE=()=>HORSE(0xf4f4f0,{saddle:1,manec:0xe0e0e0,tailc:0xe0e0e0});
BUILD['鹰愁涧']=P=>{const s=P.s,c=P.c;
 waterPlane(P,60,9,0,-5,0x3a90b8,.3);for(let i=0;i<18;i++){rock(s,-26+i*3+R(1),1.5,-11+R(1),R(1.5,3),R(2,6),R(1.5,2.5),0x6a6a62);rock(s,-26+i*3+R(1),.6,.6,R(1,2),R(.8,1.6),R(1,1.6),0x72726a);}
 trees(s,10,14,22,['pine','round'],1.4,.2,PI-.2);stele(s,10,4,'鹰愁涧');mount(s,-6,-22,12,20,0x5a7a5a);
 team(P,-4,8,{bj:0,ss:0,bm:0});P.A('hm','白马',WHORSE(),-1,6,{d:'唐王御赐的凡马，被涧中白龙一口吞下。'});
 P.A('dr','小白龙',[Dragon({c:0xf4f4f0,c2:0xd8e8f0,hd:'wdragon',fin:0x8ac0e0,s:1.2}),BLM()],4,-5,{y:-6,d:0});P.A('gy','观音菩萨',GY(),-24,-10,{vis:false,fl:1,y:9});P.A('td','土地',TD(),-10,5,{vis:false,d:'鹰愁涧的土地，告诉悟空涧里的龙是观音安排在此等候取经人的。'});P.A('jd','金头揭谛',SOLD(0x8a6a2a,{armor:GOLD,hatc:GOLD}),8,8,{d:'暗中保护唐僧的金头揭谛，去南海请来了观音。'});
 P.story=[
 [6,'师徒行至蛇盘山鹰愁涧，涧水清澈。忽然水声响亮，钻出一条白龙',()=>{c.dr.up(1.5,5);c.ts.set('cower');}],
 [6,'白龙推波掀浪蹿上岸来，把那匹白马连鞍辔一口吞下肚去，伏水潜踪',()=>{c.dr.to(-1,3,9);},(c,u)=>{if(u>.5)once(P,'e',()=>{c.hm.puff(0xffffff,2).hide();c.dr.to(4,-5,9);});}],
 [7,'悟空在涧边叫骂。白龙跳出水来，与他战了几合，抵挡不住，又钻入水里',()=>{c.wk.to(2,1,7).look(c.dr).set('fight');c.dr.look(c.wk).set('fight');},(c,u)=>{if(u>.75)once(P,'d',()=>c.dr.up(-7,6));}],
 [7,'土地说这龙是观音安排在此的。金头揭谛去南海请来菩萨',()=>{c.wk.set('idle');c.td.show().puff(0xc8b890,1.5);c.gy.show().to(-6,-3,9,5);c.jd.set('bow');}],
 [8,'菩萨唤出小白龙——原是西海龙王三太子敖烈。摘了项下明珠，杨柳枝蘸甘露一拂，吹口仙气：“变！”龙化作了白马',()=>{c.dr.up(1,6);c.dr.to(0,2,4).look(c.gy).set('idle');c.wk.look(c.gy).set('bow');},(c,u)=>{if(u>.55)once(P,'m',()=>c.dr.morph(1,0xe8f8ff));}],
 [6,'唐僧骑上白龙马，继续西行',()=>{c.gy.to(-26,-12,8,12);c.dr.look(null).to(-6,7,4);c.ts.set('idle').look(c.dr);c.wk.look(null).set('cheer');}]];
};
BUILD['黑风山']=P=>{const s=P.s,c=P.c;
 hall(s,-12,-8,11,6,4.5,{wall:0xc8a060,roof:0x4a4a52});sign(s,'观音禅院',3.6,.9,-12,4.6,-4.7,0);cave(s,13,-10,8,0x3a4238,-.3,'黑风洞');mount(s,14,-22,12,22,0x3a5a3a);trees(s,12,14,23,'pine',1.5,.1,PI);
 P.fls=[];for(let i=0;i<5;i++)P.fls.push(hid(P.prop(flame(null,-16+i*2,5+i%2*2,-8+i%2,2.6))));
 P.ks=gprop(P,-9,1.2,2,g=>{box(g,0xc8201a,1.6,.3,1.1,0,0,0);for(let i=0;i<5;i++)box(g,GL(0xffe060),.06,.32,1.1,-.64+i*.32,.01,0);});
 team(P,-6,4,{bj:0,ss:0,bm:0});P.A('jc','金池长老',MONK({hair:0xf0f0f0,beard:0xf0f0f0,bl:.5,robe:0x8a2a6a,kasaya:GOLD,wp:'cane',hat:'pilu',s:.95}),-12,2,{});P.A('gz','广智',MONK({robe:0x7a6a4a}),-15,3,{d:'金池长老的徒孙，献计持刀杀人。'});P.A('gm','广谋',MONK({robe:0x6a7a5a}),-16,0,{d:'金池长老的徒孙，献计放火烧死唐僧师徒。'});
 P.A('bx','黑熊精',[BEAR(),DEM({hd:'bear',robe:0x18181c,armor:0x2a2a30,wp:'spear',s:1.6,cape:0x101014})],14,-3,{act:'idle'});
 P.A('lx','凌虚子',[DAO(0x4a5a6a,{hd:'wolf',ev:0xffe020}),Q({hd:'wolf',c:0x6a6a72,s:1.2,tailk:'bush',ev:0xffe020})],20,2,{vis:false,d:'黑熊精的朋友，苍狼成精的道人，被悟空一棒打死现了原形。'});P.A('by','白衣秀士',H({robe:0xf4f4f4,hat:'bun',sleeve:1,wp:'fan',ev:0xffe020,skin:0xd8e8d0}),22,5,{vis:false,d:'黑熊精的朋友，一条白花蛇成精。'});
 P.A('gy','观音菩萨',GY(),26,-14,{vis:false,fl:1,y:10});for(let i=0;i<3;i++)P.A(null,'僧人',MONK(),-18+i*2.4,6,{d:'观音禅院的和尚。'});
 P.story=[
 [6,'观音禅院里，二百七十岁的金池长老见了唐僧的锦襕袈裟，动了贪心，借去灯下细看',()=>{c.jc.to(-9.6,3.4,3).set('hold');c.ts.set('idle');}],
 [7,'夜里和尚们堆柴放火，要烧死师徒。悟空借来辟火罩护住师父，反吹一口风，把禅院烧了个通红',()=>{each(P.fls,f=>f.visible=true);c.wk.set('blow');c.gz.set('cower');c.gm.set('cower');c.jc.set('cry');}],
 [7,'黑风山的大黑熊望见火光，赶来“救火”，却见那袈裟霞光万道，趁火打劫抱了就走',()=>{c.bx.to(-8,3,9);},(c,u)=>{if(u>.5)once(P,'k',()=>{P.ks.visible=false;c.bx.to(14,-3,9);});}],
 [7,'回到洞前，黑熊摇身一变，化作一条黑汉，请凌虚子、白衣秀士来开“佛衣会”',()=>{each(P.fls,f=>f.visible=false);c.bx.morph(1,0x101014);c.lx.show().to(18,1,5);c.by.show().to(19,4,5);}],
 [8,'悟空打死凌虚子，与黑熊精斗了几场不分胜负，请来观音。悟空变作仙丹被他吞下，在肚里支着架子翻筋斗',()=>{c.lx.morph(1,0x555560).set('dead');c.by.to(28,10,8);c.wk.to(10,0,8).look(c.bx).set('fight');c.bx.look(c.wk).set('fight');c.gy.show().to(8,-5,8,2);},(c,u)=>{if(u>.55)once(P,'p',()=>{c.wk.size(.1).to(13,-2.6,6);c.bx.arm(false).set('roll');});if(u>.7)c.wk.hide();}],
 [7,'菩萨把禁箍丢在他头上，念起咒来。黑汉现了原形——还是那只大黑熊，伏地皈依，做了落伽山守山大神',()=>{c.wk.size(1,1).at(9,1).show().set('laugh');c.bx.morph(0,0x101014).look(c.gy).set('kneel');P.ks.position.set(8,1.2,2);P.ks.visible=true;}]];
};
BUILD['广寒宫']=P=>{const s=P.s,c=P.c;
 M(s,GEO.oct,GL(0xfff8d0),17,.6,17,0,13,-22,PI/2);hall(s,-4,-12,14,7,5.5,{wall:0xf0f4ff,roof:0xa8c0e8,col:0xd8e0f8,basec:0xf8f8ff,tier:1,beam:0xa8c0e8});sign(s,'广寒宫',3.6,1.2,-4,6.2,-8,0,'#ffffff','#3a4a8a');tree(s,14,-4,2.6,'gui');
 P.A('ce','嫦娥',FAIRY(0xf8f8ff,{robe2:0xa8c8f0,hat:'phoenix',ribbon:0xc8e0ff,s:1.05}),-2,2,{act:'dance'});P.A('yt','玉兔',Q({hd:'rabbit',c:0xfafafa,s:.8,L:.9,r:.3,leg:.3,neck:.1,hs:1.1}),9,2,{act:'idle'});
 P.A('wg','吴刚',H({robe:0x6a5a3a,long:0,bare:1,wp:'axe',beard:1,s:1.1,hat:'turban'}),11.4,-3,{act:'chop',lk:{x:14,z:-4}});P.A('ty','太阴星君',FAIRY(0xd8e0f8,{hat:'phoenix',halo:0xe8f0ff,wp:'ruyi',s:1.1}),-4,-5.4,{y:.8,d:'月宫之主太阴星君。'});
 for(let i=0;i<5;i++)P.A(null,'素娥',FAIRY([0xf0f0ff,0xd8e8ff,0xf8e8f8][i%3]),-10+i*4,-2-(i%2)*2,{act:'dance',d:'广寒宫里起舞的仙娥。'});
 P.A('tp','天蓬元帅',[H({robe:0x2a5a9a,armor:0xc8d0d8,hat:'helmet',hatc:0xc8d0d8,wp:'rake',long:0,s:1.15,cape:0x2a2a6a}),BJ()],-22,18,{d:0});P.A('lg','纠察灵官',H({skin:0xc8402a,robe:0x8a2a1a,armor:GOLD,hat:'helmet',wp:'jian',long:0,s:1.2}),22,14,{vis:false,d:'天庭的纠察灵官，把天蓬闯广寒的事奏知玉帝。'});
 const b=[0,1].map(i=>P.A(null,'天兵',SOLD(),24+i*3,17,{vis:false}));
 P.story=[
 [6,'蟠桃会上，掌管天河八万水兵的天蓬元帅喝得大醉，撞入广寒宫',()=>{c.tp.mact='stagger';c.tp.to(-6,8,3.5);}],
 [7,'见嫦娥容貌挟人魂，旧日凡心难得灭，上前扯住，要与她陪歇',()=>{c.tp.to(-3,3.4,3).set('hold');c.ce.look(c.tp).set('cower');},(c,u)=>{if(u>.4)once(P,'r',()=>{c.ce.look(null).set('dance').to(6,-6,7);c.tp.to(3,-3,4);});}],
 [7,'纠察灵官奏知玉帝，诸神四面围住，天蓬进退两难',()=>{c.lg.show().to(6,6,8).set('point');each(b,(m,i)=>m.show().to(-2+i*6,8,8).set('fight'));c.tp.mact=null;c.tp.to(1,2,3).set('cower');}],
 [7,'依律问成该处决，多亏太白金星说情：改打二千锤，贬下凡尘',()=>{c.lg.set('fight').look(c.tp);c.tp.set('pain');}],
 [8,'一灵真性径来夺舍投胎，不期错了道路，投在母猪胎里，变得这般猪头模样',()=>{c.tp.fl=true;c.tp.to(-10,24,5);},(c,u)=>{c.tp.y=-u*u*26;c.tp.r+=.2;if(u>.3)once(P,'m',()=>c.tp.morph(1,0xf0b0a0));}]];
};
BUILD['高老庄']=P=>{const s=P.s,c=P.c;
 hall(s,0,-12,14,7,5,{wall:0xe0d4b8,roof:0x55555c,col:0x6a3a1a,tier:1});sign(s,'高老庄',3.4,1.1,0,5.2,-7.9,0);house(s,-15,-6,6,5,3,.4);house(s,15,-6,6,5,3,-.4);for(let i=0;i<3;i++)hut(s,[-18,19,-20][i],[8,9,16][i],1.3,i);
 fence(s,-22,14,-6,14);fence(s,6,14,22,14);for(let i=0;i<24;i++)box(s,i%2?0x8ab040:0xb8c050,2.6,.2,2.6,-20+i%8*2.8+(i%8>3?18:0),.1,18+(i/8|0)*2.8);trees(s,7,22,26,['willow','round'],1.3,PI,PI*2);
 P.A('gt','高太公',H({robe:0x6a4a6a,hair:0xd8d8d8,beard:0xd8d8d8,hat:'turban',hatc:0x3a3a4a,wp:'cane',sleeve:1}),-4,2,{});P.A('gf','高夫人',H({fem:1,robe:0x7a5a4a,hair:0xb8b8b8,hat:'bun',sleeve:1,s:.95}),-6.5,1,{d:'高太公的夫人。'});
 P.A('cl','高翠兰',LADY(0x5ab0a0),2,-7,{act:'cry'});P.A('gc','高才',VILL(1,{wp:0}),-8,5,{d:'高太公的家仆，上街寻法师，撞见了唐僧师徒。'});
 team(P,-22,22,{bj:0,ss:0,wkf:[WK('xz'),LADY(0x5ab0a0)],tso:{vis:false},wko:{vis:false},bmo:{vis:false}});
 P.A('bj','猪刚鬣',[H({robe:0x26262e,robe2:0x3a5a9a,fat:1.3,long:0,skin:0x8a6a50,hair:0x1a1a1a,beard:1,s:1.1,belly:1}),BJ()],26,-22,{vis:false,fl:1,y:8,wp:false,d:'福陵山云栈洞的猪妖，原是天蓬元帅。在高老庄入赘做女婿，后拜唐僧为师，取名猪八戒。'});
 for(let i=0;i<5;i++)P.A(null,'庄客',VILL(i,{wp:'hoe'}),-18+i*8,19+(i%2)*3,{act:'chop',d:'高老庄种田的庄客。'});
 P.story=[
 [6,'高老庄高太公三年前招了个女婿，初来时是条黑胖汉，耕田耙地不用牛具，十分勤谨',()=>{c.bj.at(8,6,0).fly(false).show().set('chop');}],
 [7,'谁知后来嘴脸变了：长嘴大耳，脑后一溜鬃毛，食肠又大，还云来雾去，把翠兰锁在后宅半年',()=>{c.bj.morph(1,0x333333);c.gt.set('cower');c.gf.set('cry');},(c,u)=>{if(u>.6)once(P,'f',()=>c.bj.fly().to(26,-22,10,9));}],
 [7,'唐僧师徒前来借宿。悟空笑道：“老孙今夜管教拿住妖精，还你女儿。”',()=>{c.ts.show().to(-2,7,6);c.wk.show().to(1,6,6);c.bm.show().to(-5,10,6);c.gt.look(c.ts).set('bow');}],
 [7,'悟空救出翠兰，自己摇身变作她的模样，独坐房中等那妖精',()=>{c.cl.to(-6.5,-1,4);c.wk.to(4,-2,5);},(c,u)=>{if(u>.5)once(P,'m',()=>c.wk.morph(1,0x5ab0a0).arm(false));}],
 [7,'一阵狂风，妖精回来了，上前要搂“娘子”，被一把掼下床来。悟空现出本相，妖精化火光逃回云栈洞',()=>{c.bj.to(6.5,-1.6,10,0);},(c,u)=>{if(u>.5)once(P,'m',()=>{c.bj.fly(false).set('dead');c.wk.morph(0,0xffd040).arm(true).set('laugh');});}],
 [7,'洞口取出九齿钉耙大战一夜。听说是保唐僧西天取经，妖怪丢了钉耙，唱个大喏：“何不早说！”',()=>{c.bj.arm(true).set('fight').look(c.wk).to(8,3,5);c.wk.to(4,4,5).look(c.bj).set('fight');},(c,u)=>{if(u>.6)once(P,'b',()=>{c.bj.arm(false).set('bow');c.wk.set('laugh');});}],
 [7,'观音早已让他在此等候取经人。唐僧为他摩顶受戒，起个别名唤作“八戒”',()=>{c.bj.arm(true).to(-1,4.6,4).look(c.ts).set('kowtow');c.ts.look(c.bj).set('pray');c.gt.set('cheer');}]];
};
BUILD['黄风岭']=P=>{const s=P.s,c=P.c;
 cave(s,10,-10,8,0x8a7a4a,-.3,'黄风洞');mount(s,-10,-20,12,22,0x9a8a50);mount(s,16,-22,10,18,0x8a7a48);for(let i=0;i<12;i++)rock(s,R(-22,22),.6,R(-4,18),R(.8,2),R(.6,1.6),R(.8,2),0x9a8a5a);trees(s,6,16,23,'dead',1.4);
 P.wind=mkSwirl(P,0xe8c860,22,14,500,.7);
 team(P,-10,8,{ss:0});P.A('hf','黄风怪',[DEM({hd:'marten',robe:0x8a6a1a,armor:0xd8a020,wp:'fork',s:1.6,hat:'helmet',hatc:0xd8a020}),Q({hd:'marten',c:0xd9a23a,c2:0xf0d090,s:1.5,L:1.7,r:.3,leg:.35,tailk:'bush',ev:1,neck:.2,claw:1})],10,-4,{vis:false});
 P.A('hx','虎先锋',H({hd:'tiger',ev:0xffe020,robe:0xe09a2a,tiger:1,long:0,bare:1,wp:'blade',wpL:'blade',s:1.35}),8,-1,{});P.A('lj','灵吉菩萨',H({bald:1,robe:0xd8a020,kasaya:0xb8301a,hat:'pilu',halo:1,wp:'zhang',sleeve:1,s:1.2}),-26,-14,{vis:false,fl:1,y:10});
 P.A('hl','护法伽蓝',H({robe:0x7a6a4a,hair:0xf0f0f0,beard:0xf0f0f0,hat:'straw',wp:'cane'}),-18,12,{vis:false,d:'护教伽蓝变作老者，送来“三花九子膏”医好悟空的眼睛。'});
 const im=[0,1,2,3,4].map(i=>P.A(null,'小妖',IMP(i),13+i%3*3,-1+(i/3|0)*3,{d:'黄风洞的小妖。'}));
 P.story=[
 [7,'黄风岭上，虎先锋使个“金蝉脱壳”计，剥下虎皮盖在石上，真身化一阵狂风，摄走了唐僧',()=>{c.hx.to(-9,7,10);},(c,u)=>{if(u>.45)once(P,'g',()=>{c.ts.set('tied').to(10,-7,9);c.hx.to(12,-5,9);c.wk.set('fight');c.bj.set('fight');});}],
 [6,'八戒赶上，照头一钉耙，筑了九个窟窿，打死虎先锋',()=>{c.ts.hide();c.hx.to(2,4,6).look(c.bj).set('fight');c.bj.to(-1,5,7).look(c.hx).set('fight');},(c,u)=>{if(u>.7)once(P,'d',()=>c.hx.set('dead'));}],
 [7,'悟空洞前叫战。黄风怪披挂出洞，手持三股钢叉，战了三十回合',()=>{c.hf.show().to(5,2,6).look(c.wk).set('fight');c.wk.to(1,3,6).look(c.hf).set('fight');}],
 [8,'那怪望巽地上把口张了三张，呼的一口吹出“三昧神风”：冷冷飕飕天地变，无影无形黄沙旋。悟空被吹得火眼金睛酸痛流泪',()=>{P.wind.visible=true;c.hf.set('blow');c.wk.set('pain').to(-12,10,7);c.bj.set('cower');each(im,m=>m.set('cheer'));}],
 [8,'护法伽蓝变老者点了眼药。悟空请来小须弥山灵吉菩萨，菩萨丢下飞龙宝杖，化作八爪金龙抓住那怪',()=>{P.wind.visible=false;c.hl.show().to(-14,10,4);c.wk.set('idle');c.lj.show().to(-2,-2,9,5);},(c,u)=>{if(u>.6)once(P,'m',()=>{c.hf.arm(false).set('pain');flashAt(P.x+5,P.y+4,P.z+2,0xffe060,4);});}],
 [7,'黄风怪现了本相——原是灵山脚下得道的一只黄毛貂鼠，被菩萨拿去见如来。师父得救',()=>{c.hf.morph(1,0xd9a23a).set('kneel');each(im,m=>m.set('cower'));c.ts.show().at(10,-6,0).set('idle').to(-4,6,5);c.wk.set('cheer');c.bj.set('cheer');}]];
};
BUILD['流沙河']=P=>{const s=P.s,c=P.c;
 waterPlane(P,64,15,0,-6,0xb8a060,.25,.92);stele(s,12,5,'流沙河',3.6);for(let i=0;i<10;i++)rock(s,R(-24,24),.4,R(2,4),R(.6,1.4),R(.4,.9),R(.6,1.4),0x9a8a6a);trees(s,8,14,24,['willow','round'],1.3,.2,PI-.2);
 team(P,-4,10,{ss:0});P.A('ss','沙悟净',SS(),4,-6,{y:-5,d:'流沙河里的妖怪，原是卷帘大将。项下挂九个骷髅，后拜唐僧为师，取名沙和尚。'});P.A('mz','木吒',MZ(),-26,-12,{vis:false,fl:1,y:9,d:'惠岸行者木吒，奉观音之命带红葫芦来收沙悟净。'});
 P.raft=hid(gprop(P,2,.3,0,g=>{for(let i=0;i<9;i++)sph(g,0xf0f0e4,.7,(i%3-1)*1.5,0,((i/3|0)-1)*1.5);sph(g,0xb0301a,.9,0,.5,0);sph(g,0xb0301a,.6,0,1.5,0);box(g,0xb89858,5.4,.15,5.4,0,-.1,0);}));
 P.story=[
 [6,'八百流沙界，三千弱水深；鹅毛飘不起，芦花定底沉。河当中滑辣一声，钻出一个妖精',()=>{c.ss.up(0,5);c.ss.to(2,-1,5);c.ts.set('cower');}],
 [7,'八戒举钉耙迎上，两个在河岸斗了二十回合；悟空一棒打来，那怪急转身钻入河中',()=>{c.bj.to(0,2,7).look(c.ss).set('fight');c.ss.look(c.bj).set('fight');},(c,u)=>{if(u>.7)once(P,'d',()=>{c.ss.to(4,-6,7);c.ss.up(-5,5);c.wk.set('fight');});}],
 [7,'八戒三番下水引他不上岸。悟空去南海请观音，菩萨命惠岸带红葫芦同来',()=>{c.bj.set('idle');c.wk.set('idle');c.mz.show().to(0,-2,9,4);}],
 [7,'木吒在水面高叫：“悟净！取经人在此久矣，还不归顺！”那怪出水拜见，唐僧为他取名沙和尚',()=>{c.ss.up(0,5);c.ss.to(-2,6,5).look(c.ts).set('kowtow');c.ts.set('pray');}],
 [7,'悟净取下项下九个骷髅，按九宫结成法船，红葫芦安在当中',()=>{c.mz.to(2,2,5,0);P.raft.visible=true;puff(P.x+2,P.y+1,P.z,0xffffff,3,8);c.ss.set('idle');}],
 [8,'师徒登上法船，飘然稳渡，不多时过了流沙河',()=>{each([c.ts,c.wk,c.bj,c.ss],(a,i)=>a.to(2+(i%2?1.6:-1.6),(i>1?1.6:-1.6),5));c.bm.to(2,3.4,5);},(c,u,P,dt)=>{if(u>.4){const d=dt*3.2;P.raft.position.z-=d;each([c.ts,c.wk,c.bj,c.ss,c.bm],a=>{a.z-=d;a.tx=null;});}}]];
};
BUILD['五庄观']=P=>{const s=P.s,c=P.c;
 hall(s,-10,-12,14,7,5,{wall:0xd8ccb0,roof:0x3a6a5a,tier:1});sign(s,'五庄观',3.4,1.1,-10,5.2,-7.9,0);stele(s,-19,4,'万寿山福地');trees(s,10,16,24,['pine','round'],1.5,PI*.2,PI*.9);
 P.tree=gprop(P,10,0,-4,g=>{cyl(g,0x6a4a2a,1,1.5,9,0,4.5,0);for(let i=0;i<5;i++)cyl(g,0x6a4a2a,.3,.6,5,cos(i*1.3)*2,9,sin(i*1.3)*2,sin(i*1.3)*.6,0,-cos(i*1.3)*.6);for(let i=0;i<10;i++)sph(g,i%2?0x3a8a4a:0x4a9a54,R(2.6,3.6),R(-4,4),11+R(-1.5,2),R(-4,4));});
 P.fr=[];for(let i=0;i<10;i++){const a=i/10*PI*2;P.fr.push(gprop(P,10+cos(a)*4,8.6+i%3,-4+sin(a)*4,g=>{sph(g,0xf8e0c8,.4,0,0,0,1.3);sph(g,0xf8e0c8,.3,0,.6,0);for(const q of[-1,1]){sph(g,0xf8e0c8,.14,q*.4,.1,0,2);sph(g,0xf8e0c8,.14,q*.2,-.6,0,2);}}));}
 P.pot=hid(gprop(P,-2,0,6,g=>{cyl(g,0x2a2a30,2,1.4,1.6,0,1,0);}));
 team(P,-8,6,{});P.A('zy','镇元大仙',H({robe:0x4a2a6a,robe2:GOLD,hat:'daoguan',beard:1,bl:.55,sleeve:1,wp:'whisk',s:1.25}),-26,-10,{vis:false,fl:1,y:9});
 P.A('qf','清风',H({robe:0x5aa0b0,hat:'buns2',s:.8,wp:'whisk'}),-2,-2,{});P.A('my','明月',H({robe:0xd8d0a0,hat:'buns2',s:.8,wp:'peach'}),1,-2,{});P.A('gy','观音菩萨',GY(),26,-12,{vis:false,fl:1,y:10});
 for(let i=0;i<3;i++)P.A(null,'道童',H({robe:0x6a8a9a,hat:'bun',s:.8}),-16+i*3,-4,{d:'五庄观的小道童。'});
 P.onreset=()=>{};
 P.story=[
 [7,'万寿山五庄观有株人参果树，三千年开花、三千年结果、三千年才熟，果子形如三朝未满的小孩。清风、明月打了两个奉与唐僧，唐僧不敢吃',()=>{c.qf.to(-6,5,3).set('hold');c.my.to(-5,7,3).set('hold');c.ts.set('cower');}],
 [7,'八戒撺掇悟空，用金击子偷打了三个，兄弟三人一人一个。八戒囫囵吞下，没尝出滋味',()=>{c.qf.to(-2,-2,3);c.my.to(1,-2,3);c.wk.to(8,1,7).set('pick');},(c,u)=>{for(let i=0;i<3;i++)if(u>.4+i*.12)P.fr[i].visible=false;if(u>.75)once(P,'e',()=>{c.wk.to(-5,8,7).set('eat');c.bj.set('eat');c.ss.set('eat');});}],
 [7,'清风、明月发现少了果子，指着唐僧骂个不停。悟空恼了，使出神通，一棒把人参果树推倒',()=>{c.qf.to(-5,3,5).look(c.ts).set('point');c.my.to(-3,3,5).look(c.ts).set('point');c.wk.to(8,0,8).set('fight').look({x:10,z:-4});},(c,u)=>{if(u>.5){const k=Math.min(1,(u-.5)*3);P.tree.rotation.z=-k*1.4;each(P.fr,f=>f.visible=false);}}],
 [7,'镇元大仙赶回，云端里把袍袖迎风轻轻一展——“袖里乾坤”，把四僧连马一袖子笼住',()=>{c.wk.look(null).set('idle');c.zy.show().to(-2,2,9,6);},(c,u)=>{if(u>.5)once(P,'s',()=>{each([c.ts,c.wk,c.bj,c.ss,c.bm],a=>{a.size(.1).to(-2,2,10).up(6,6);});});if(u>.85)each([c.ts,c.wk,c.bj,c.ss,c.bm],a=>a.hide());}],
 [7,'大仙要下油锅炸他。悟空遍访蓬莱三岛求医树的方子，最后请来了观音菩萨',()=>{c.zy.up(0,6);c.zy.fl=false;P.pot.visible=true;each([c.ts,c.bj,c.ss],(a,i)=>a.size(1,1).show().at(-10+i*2.6,8,0).set('tied'));c.bm.size(1,1).show().at(-12,11,0);c.wk.size(1,1).show().at(24,10,8).fly().to(4,5,9,0);c.gy.show().to(6,2,9,3);}],
 [8,'菩萨用净瓶甘露顺树根浇下，念动经咒，果树重新挺立，青枝绿叶，果子一个不少。大仙与悟空结为兄弟，开了个人参果会',()=>{P.pot.visible=false;c.wk.fly(false).set('cheer');c.gy.set('fan');c.zy.set('bow');each([c.ts,c.bj,c.ss],a=>a.set('cheer'));each(P.fr,f=>f.visible=true);puff(P.x+10,P.y+9,P.z-4,0x80ff90,5,12);},(c,u)=>{P.tree.rotation.z=-1.4*(1-Math.min(1,u*2.5));}]];
};
BUILD['白虎岭']=P=>{const s=P.s,c=P.c;
 mount(s,-12,-20,12,24,0x8a8474);mount(s,12,-22,13,20,0x7a7468);cave(s,0,-12,6,0x6a665e,0,'白骨洞');trees(s,10,12,24,'dead',1.5);for(let i=0;i<14;i++)rock(s,R(-22,22),.5,R(-6,18),R(.8,2),R(.5,1.5),R(.8,2),0x8a8478);
 for(let i=0;i<5;i++){const x=R(-18,18),z=R(-4,14);sph(s,0xeeeadc,.4,x,.3,z);for(let k=0;k<3;k++)cyl(s,0xeeeadc,.06,.06,1,x+R(-.8,.8),.1,z+R(-.8,.8),PI/2,R(3),0);}
 P.bones=hid(gprop(P,6,0,6,g=>{sph(g,0xeeeadc,.5,0,.5,0);for(let k=0;k<8;k++)cyl(g,0xeeeadc,.08,.08,1.4,R(-1,1),.15,R(-1,1),PI/2,R(3),0);box(g,0xeeeadc,.5,.2,1.6,.4,.3,0);}));
 P.circle=hid(P.prop((()=>{const m=new T3.Mesh(GEO.tort,new T3.MeshBasicMaterial({color:0xffe060}));m.scale.setScalar(4.5);m.rotation.x=PI/2;m.position.set(-6,.3,6);return m;})()));
 team(P,-6,6,{});P.A('bg','白骨夫人',[H({hd:'skull',ev:1,robe:0xe8e4d8,robe2:0x6a6a6a,sleeve:1,s:1.35,hair:0xf0f0f0,hat:'wild',skin:0xeeeadc,hand:0xeeeadc,cape:0x3a3a40,long:1}),LADY(0x4aa870,{wp:'basket',hat:'bunhi'}),H({fem:1,robe:0x6a5a6a,hair:0xe8e8e8,hat:'bun',wp:'cane',sleeve:1,s:.9,skin:0xd8c0a8}),H({robe:0x7a7a6a,hair:0xf0f0f0,beard:0xf0f0f0,bl:.5,hat:'turban',wp:'cane',neck:'beads',s:.95,skin:0xd8c0a8})],10,-6,{});
 P.A('td','土地',TD(),14,10,{vis:false,d:'白虎岭的土地，被悟空唤来在半空作证。'});P.A('sn','山神',H({robe:0x4a6a4a,armor:0x8a8a6a,hat:'helmet',wp:'axe',long:0,beard:1}),16,7,{vis:false,d:'白虎岭的山神，被悟空唤来在半空作证。'});
 const hit=(k)=>(c,u)=>{if(u>.55)once(P,k,()=>{c.wk.look(c.bg).set('fight');});if(u>.8)once(P,k+'2',()=>{c.bg.set('dead');c.bg.puff(0xffffff,2);});};
 P.story=[
 [6,'白虎岭上，悟空去南山摘桃化斋。山中白骨夫人闻知唐僧肉吃了长生不老，在云端里踏着阴风，看见长老坐在地下',()=>{c.wk.fly().to(-26,20,10,8);c.ts.set('sit');c.bg.set('laugh');}],
 [8,'一变：摇身变作个月貌花容的女儿，左手提青砂罐，右手提绿瓷瓶，来“斋僧”。悟空回来认得是妖，劈脸一棒；妖精使“解尸法”，留下一具假尸首',()=>{c.bg.morph(1,0xe8e8e0).to(-1,6,4);c.bj.look(c.bg).set('cheer');c.wk.to(2,7,10,0);},hit('a')],
 [8,'二变：山坡下变作个八旬老妇，拄着竹杖一步一哭，来寻女儿。悟空认得，又是一棒打倒',()=>{c.wk.fl=false;c.bg.at(16,-2).set('idle').morph(2,0xe8e8e0).to(1,5,4);c.ts.set('pain');c.wk.set('idle');},hit('b')],
 [9,'三变：变作个老公公，白发如彭祖，手掐数珠，口诵南无经。悟空唤来土地山神在空中作证，抡起棒，一下断绝了妖魔灵光',()=>{c.bg.at(16,-2).set('idle').morph(3,0xe8e8e0).to(1,5,4);c.td.show().puff(0xc8b890,1);c.sn.show();c.wk.set('point');},hit('c')],
 [7,'那妖现了原形，却是一堆粉骷髅，脊梁上有一行字，叫作“白骨夫人”',()=>{c.bg.morph(0,0xffffff).set('dead');P.bones.visible=true;c.wk.set('point');},(c,u)=>{if(u>.5)c.bg.hide();}],
 [9,'八戒在旁唆嘴：“他怕你念咒，变个骷髅掩你眼目！”唐僧念起紧箍咒，写下一纸贬书。悟空含泪四面下拜，回花果山去了',()=>{c.ts.set('point').look(c.wk);c.wk.set('pain');},(c,u)=>{if(u>.4)once(P,'k',()=>c.wk.look(c.ts).set('kowtow'));if(u>.75)once(P,'g',()=>c.wk.look(null).fly().to(28,-6,10,14));}]];
};
BUILD['平顶山']=P=>{const s=P.s,c=P.c;
 cave(s,10,-10,8,0x6a7a62,-.3,'莲花洞');mount(s,-12,-22,13,22,0x6a8a5a);trees(s,10,14,24,['pine','round'],1.4,.2,PI);M(s,GEO.oct,0x6a7a62,7,3,7,-14,1.5,-12);
 P.m3=[0,1,2].map(i=>hid(gprop(P,-8,26,6,g=>{M(g,GEO.cone,[0x6a7a8a,0x7a8a6a,0x8a8478][i],3.4-i*.3,5,3.4-i*.3,0,2.5,0);sign(g,['须弥山','峨眉山','泰山'][i],2.2,.8,0,2,2.2,0);})));
 P.gd=wprop(P,'gourd',9,2.4,3,3.2);hid(P.gd);
 team(P,-10,8,{});
 P.A('yj','银角大王',[DEM({hd:'demon',skin:0xc8d0d8,robe:0x8a9aa8,armor:0xd0d8e0,hat:'helmet',hatc:0xd0d8e0,hornx:'demon',wp:'sword',s:1.55}),DAO(0x5a5a7a,{wp:'cane',hair:0xd8d8d8,beard:0xd8d8d8}),H({robe:0xd0d8e0,hat:'buns2',s:.75,wp:'fan'})],8,-3,{});
 P.A('jj','金角大王',[DEM({hd:'demon',skin:0xe8c050,robe:0xa87a1a,armor:GOLD,hat:'helmet',hornx:'demon',wp:'fan',s:1.6}),H({robe:0xd8a020,hat:'buns2',s:.75,wp:'fan'})],12,-4,{});
 P.A('jx','精细鬼',IMP(0,{s:.9,wp:'gourd'}),15,0,{d:'莲花洞的小妖，带着紫金红葫芦，被悟空用“装天”的假葫芦骗走了宝贝。'});P.A('ll','伶俐虫',IMP(3,{s:.9,wp:'vase'}),17,2,{d:'莲花洞的小妖，带着羊脂玉净瓶，被悟空骗走了宝贝。'});
 P.A('hu','九尾狐',[H({fem:1,robe:0x8a4a6a,hair:0xf0f0f0,hat:'phoenix',sleeve:1,ev:0xffe020,wp:'cane'}),Q({hd:'fox',c:0xe8e0d8,s:1.2,tailk:'bush',ev:0xffe020})],20,6,{});P.A('lj','太上老君',LJ(),26,-14,{vis:false,fl:1,y:10});
 for(let i=0;i<4;i++)P.A(null,['巴山虎','倚海龙','小妖','小妖'][i],IMP(i+4),14+i*2.4,-6,{d:'莲花洞的小妖。'});
 P.story=[
 [8,'平顶山莲花洞金角、银角二魔，带了老君五件宝贝。银角变作个跌伤腿的老道，哄悟空背他',()=>{c.yj.morph(1,0x8a9aa8).to(-3,6,5);},(c,u)=>{if(u>.7)once(P,'b',()=>{c.wk.to(-5,6,5).set('carry');});}],
 [8,'那怪在背上念动真言，使“移山倒海”之法，接连遣来须弥山、峨眉山、泰山，把悟空压在三座大山之下',()=>{c.yj.morph(0,0x8a9aa8).fly().to(-2,0,5).up(5,5);c.wk.to(-8,6,3).set('carry');each(P.m3,m=>m.visible=true);},(c,u)=>{each(P.m3,(m,i)=>{const k=clamp((u-.15-i*.22)*4,0,1);m.position.set(-8+(i-1)*2.6,26-k*k*26,6);if(k>=1)once(P,'m'+i,()=>{puff(P.x-8,P.y+1,P.z+6,0xc8b890,4,8);c.wk.set('trapped');});});}],
 [7,'银角伸手把唐僧、八戒、沙僧连马一把抓进莲花洞，吊在梁上',()=>{c.yj.fly(false).up(0,5);each([c.ts,c.bj,c.ss],(a,i)=>a.set('tied').to(12+i*2,-7,8));c.bm.to(18,-5,8);}],
 [8,'悟空请山神土地移开大山，变作老道哄骗精细鬼、伶俐虫：拿一个“能装天”的假葫芦，换走了紫金红葫芦和玉净瓶',()=>{each(P.m3,m=>{m.visible=false;});puff(P.x-8,P.y+3,P.z+6,0xc8b890,5,10);c.wk.set('idle').to(12,3,7);c.jx.look(c.wk).set('hold');c.ll.look(c.wk).set('hold');},(c,u)=>{if(u>.6)once(P,'g',()=>{c.jx.arm(false).set('cheer');c.ll.arm(false).set('cheer');P.gd.visible=true;});}],
 [8,'悟空反把葫芦底儿朝天，叫一声：“银角大王！”那怪应了一声，嗖的被吸了进去，一时三刻化为脓水',()=>{c.wk.to(6,3,7).look(c.yj).set('point');c.yj.to(9,-1,4).look(c.wk).set('fight');},(c,u)=>{P.gd.position.set(c.wk.x+1.4,3.6,c.wk.z);if(u>.5)once(P,'s',()=>{c.yj.size(.05).to(c.wk.x+1.4,c.wk.z,9).up(3.6,8);});if(u>.8)c.yj.hide();}],
 [9,'金角也被净瓶收了。太上老君赶来讨宝：二魔原是他看金炉、银炉的两个童子。倒出两股仙气，化回童子，随老君回兜率宫去了',()=>{c.jj.puff(0xffd040).morph(1,0xffd040);c.yj.size(1,1).at(10,1,0).show().morph(2,0xd0d8e0);c.lj.show().to(8,-2,9,0);c.wk.set('bow').look(c.lj);P.gd.visible=false;each([c.ts,c.bj,c.ss],(a,i)=>a.set('idle').to(-2+i*2.4,8,6));},(c,u)=>{if(u>.6)once(P,'u',()=>{c.lj.fly().to(26,-14,7,10);c.jj.fly().to(24,-12,7,10);c.yj.fly().to(28,-12,7,10);});}]];
};
BUILD['火云洞']=P=>{const s=P.s,c=P.c;
 cave(s,8,-10,8,0x7a5a4a,-.2,'火云洞');mount(s,-10,-22,12,22,0x7a6a4a);trees(s,9,14,24,['dead','pine','red'],1.5);tree(s,-12,4,2.2,'pine');waterPlane(P,8,26,-20,4,0x3a90b8,.2);stele(s,-15,12,'枯松涧');
 P.carts=[];for(let i=0;i<5;i++){const g=gprop(P,2+i*2.6,0,2-abs(i-2)*.8,g=>{box(g,0x8a2a1a,1.6,.8,1.2,0,.9,0);for(const q of[-1,1])M(g,GEO.oct,0x4a2a1a,.5,.15,.5,q*.9,.5,0,0,0,PI/2);});P.carts.push(g);}
 P.fire=[];for(let i=0;i<10;i++)P.fire.push(hid(P.prop(flame(null,-6+R(12),0,2+R(8),R(2,3.6)))));
 P.rain=mkRain(P,22,26);P.lot=hid(P.prop(bake(lotus(null,2,0,8,2.2))));
 team(P,-10,8,{});
 P.A('hh','红孩儿',H({robe:0xd8301a,robe2:GOLD,hat:'tuft',s:.9,skin:0xf8dcc8,long:0,bare:1,wp:'fspear',ev:0xffa020,claw:0,chest:1,skirt:0xe8402a,barefoot:1,ribbon:0xe8201a,collar:0}),-13,3.4,{y:5,act:'hang',wp:false,d:0});
 const jn=['云里雾','雾里云','急如火','快如风','兴烘掀','掀烘兴'],im=jn.map((n,i)=>P.A(null,n,IMP(i,{s:.85}),10+i%3*2.6,-4+(i/3|0)*2.6,{d:'火云洞六健将之一，'+n+'。'}));
 P.A('lw','四海龙王',DK(0x2f8f7a),-26,-12,{vis:false,fl:1,y:10,d:'悟空请来降雨的龙王。谁知雨水只能灭凡火，浇不灭三昧真火。'});P.A('gy','观音菩萨',GY(),26,-14,{vis:false,fl:1,y:10});P.A('mz','木吒',MZ(),28,-12,{vis:false,fl:1,y:10});
 P.story=[
 [7,'号山枯松涧，红孩儿把自己赤条条吊在松树梢头，假作被强盗打劫的孩童。唐僧心软，叫悟空驮他',()=>{c.ts.look(c.hh).set('point');c.wk.to(-11,5,5);}],
 [7,'那怪使个尸解法，弄一阵旋风，把唐僧摄进火云洞',()=>{c.hh.puff(0xff5020).at(-10,6,0).arm(true).set('laugh');c.ts.set('tied').to(8,-7,10);c.hh.to(6,3,10);},(c,u)=>{if(u>.8)c.ts.hide();}],
 [9,'洞前五辆小车按金木水火土排开。红孩儿捶自己鼻子两拳，口里喷火、鼻里冒烟，闸闸眼火焰齐生——三昧真火烧得悟空败阵',()=>{c.wk.to(-3,6,7).look(c.hh).set('fight');c.hh.look(c.wk).set('blow');c.bj.set('cower');},(c,u)=>{each(P.fire,(f,i)=>{if(u>.2+i*.05)f.visible=true;});if(u>.6)once(P,'p',()=>c.wk.set('pain'));}],
 [8,'悟空请四海龙王降雨。雨水只能泼灭凡火，浇这三昧真火如火上浇油。悟空被烟火逼得跳进涧水，冷水一激，火气攻心，险些丧命',()=>{c.lw.show().to(-4,-4,9,9);P.rain.visible=true;c.wk.look(null).to(-20,5,9);},(c,u)=>{if(u>.5)once(P,'d',()=>{c.wk.set('dead');c.bj.to(-17,5,6);c.ss.to(-17,8,6);});}],
 [8,'悟空请来观音。菩萨把借来的三十六把天罡刀化作一座千叶莲台；红孩儿赶来，学菩萨盘腿坐了上去',()=>{P.rain.visible=false;c.lw.hide();each(P.fire,f=>f.visible=false);c.wk.set('idle').at(-6,8,0);c.gy.show().to(-2,2,9,0);c.mz.show().to(-5,1,9,0);P.lot.visible=true;c.hh.look(null).to(2,8,6);},(c,u)=>{if(u>.7)once(P,'s',()=>{c.hh.arm(false).set('sit');c.hh.y=1.6;});}],
 [9,'莲台化去，原来坐在刀尖之上，穿通两腿。菩萨抛出金箍儿，一变作五，套住头顶与手脚。红孩儿一步一拜拜到落伽山，做了善财童子',()=>{P.lot.visible=false;c.gy.fl=false;c.hh.y=0;c.hh.set('pain');flashAt(P.x+2,P.y+3,P.z+8,0xffe060,3);each(im,m=>m.set('cower'));},(c,u)=>{if(u>.45)once(P,'k',()=>c.hh.look(c.gy).set('kowtow'));if(u>.7)once(P,'t',()=>{c.ts.show().at(8,-6,0).set('idle').to(-6,6,6);});}]];
};
BUILD['车迟国']=P=>{const s=P.s,c=P.c;
 hall(s,0,-13,18,8,6,{wall:0xb8301a,roof:0xd8a020,tier:1});sign(s,'车迟国',3.6,1.2,0,6.2,-8.8,0);hall(s,-17,-4,8,6,4,{wall:0x4a5a7a,roof:0x3a3a4a,ry:.5});sign(s,'三清观',2.6,.9,-15.4,4.2,-.9,.5);
 box(s,0xa89878,7,3.4,7,14,1.7,-2);box(s,0x8a7a5a,3,.4,1.2,14,.2,2.2);for(const q of[-1,1])banner(s,14+q*3,-4.6,7,0xe8b923);
 P.pot=gprop(P,-3,0,7,g=>{cyl(g,0x2a2a30,1.9,1.3,1.5,0,.9,0);cyl(g,0x8a5a1a,1.7,1.7,.1,0,1.6,0);});flame(P.dyn,-3,0,7,1.5);
 P.cart=gprop(P,-20,0,12,g=>{box(g,0x7a5a3a,3,1,2,0,1,0);for(const q of[-1,1])M(g,GEO.oct,0x4a3a2a,.8,.2,.8,0,.8,q*1.1,PI/2);box(g,0x8a8478,2.4,1,1.6,0,2,0);});
 P.rain=mkRain(P,24,26);
 team(P,-8,16,{bm:0});P.A('kg','车迟国王',KING(),0,-6,{y:1,act:'idle'});P.A('qn','王后',LADY(0xd8402a,{hat:'phoenix'}),3,-6.4,{y:1,d:'车迟国的王后。'});
 const mk3=(k,n,rc,beast,x)=>P.A(k,n,[DAO(rc,{hat:'daoguan',ev:0xffe020,s:1.15,beard:1}),beast],x,2,{});
 mk3('hl','虎力大仙',0xb8862a,TIG(),10);mk3('ll','鹿力大仙',0xe8e8e0,Q({hd:'deer',c:0xf0ece4,s:1.5,leg:.9,neck:.5,ev:0xffe020}),13);mk3('yl','羊力大仙',0x8a8a8a,Q({hd:'goat',c:0xd8d0c0,s:1.3,leg:.7,neck:.3,ev:0xffe020}),16);
 const ms=[0,1,2,3,4].map(i=>P.A(null,'和尚',MONK({robe:0x7a7468,neck:0}),-24+i*1.6,10+(i%2)*2,{act:'push',r:PI/2,d:'被罚做苦役的车迟国和尚。智渊寺五百僧人靠梦里神人指点，苦等孙大圣来救。'}));
 const ds=[0,1].map(i=>P.A(null,'监工道士',DAO(0x3a4a6a,{wp:'whip'}),-20+i*4,8,{act:'point',d:'监押和尚拉车的小道士，被悟空一棒打死。'}));
 for(let i=0;i<4;i++)P.A(null,'文武官员',OFFI([0x8a2a1a,0x2a5a9a][i%2]),-5+i*3.4,-3,{d:'车迟国的朝臣。'});
 P.story=[
 [8,'车迟国王独尊三个道士为国师，拿和尚做苦力，拽车运砖。悟空打杀监工，放走了五百僧人',()=>{c.wk.to(-17,11,8).set('fight');},(c,u)=>{if(u>.5)once(P,'k',()=>{each(ds,d=>d.set('dead'));each(ms,m=>m.set('kowtow').look(c.wk));});}],
 [9,'朝堂上赌赛求雨。虎力大仙登坛烧符打令牌，风云雷雨却都被悟空在半空喝住；悟空把金箍棒往上一指：一指风来，二指云起，三指雷鸣，四指雨至',()=>{each(ms,m=>m.to(-28,22,6));c.wk.to(14,-2,8,3.4).set('point');c.hl.set('dance');each([c.ts,c.bj,c.ss],(a,i)=>a.to(-4+i*3,9,5));},(c,u)=>{if(u>.55)P.rain.visible=true;}],
 [8,'又赌云梯显圣坐禅、隔板猜枚，三位国师连连输了。虎力不服，要赌砍头',()=>{P.rain.visible=false;c.wk.to(4,5,8,0).set('laugh');each([c.hl,c.ll,c.yl],a=>a.set('point'));}],
 [8,'悟空砍了头又长出一个。虎力的头被悟空拔毫毛变的黄犬叼走，登时倒在尘埃——原是一只无头的黄毛虎',()=>{c.hl.to(7,6,4).set('idle');},(c,u)=>{if(u>.4)once(P,'m',()=>c.hl.morph(1,0xe09a2a).set('dead'));}],
 [8,'鹿力赌剖腹剜心，被饿鹰抓走五脏，现出白毛角鹿的本相',()=>{c.ll.to(10,7,4);},(c,u)=>{if(u>.4)once(P,'m',()=>c.ll.morph(1,0xf0ece4).set('dead'));}],
 [9,'羊力赌下滚油锅洗澡，悟空叫龙王收了护锅的冷龙，他挣扎不得，化作一副羚羊骨。国王放声大哭，方知三个国师都是成精的山兽',()=>{c.yl.to(-1,7,5);},(c,u)=>{if(u>.4)once(P,'m',()=>{c.yl.morph(1,0xd8d0c0).set('dead');puff(P.x-3,P.y+3,P.z+7,0xffffff,3,10);c.kg.set('cry');});}]];
};
