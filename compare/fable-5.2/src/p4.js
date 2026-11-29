/* ================= places, part 4 ================= */
BUILD['通天河']=P=>{const s=P.s,c=P.c;
 waterPlane(P,64,16,0,-7,0x3a88b0,.25);P.ice=hid(P.prop((()=>{const m=new T3.Mesh(new T3.PlaneGeometry(64,16).rotateX(-PI/2),new T3.MeshPhongMaterial({color:0xe8f4ff,shininess:100}));m.position.set(0,.4,-7);return m;})()));
 stele(s,12,3,'通天河',3.6);for(let i=0;i<4;i++)house(s,[-18,-12,16,20][i],[10,16,12,18][i],5,4,2.8,i*.3);hall(s,-4,14,6,4,3.2,{wall:0x8a2a1a,roof:0x3a3a44});sign(s,'灵感大王庙',3.4,.7,-4,3.6,16.4,0);trees(s,6,18,25,'willow',1.3,.3,PI-.3);
 P.snow=mkSwirl(P,0xffffff,26,16,500,.5);
 team(P,-10,6,{wkf:[WK('xz'),H({robe:0x4a8ad0,hat:'tuft',s:.7,long:0})],bjf:[BJ(),H({fem:1,robe:0xe86a8a,hat:'buns2',s:.7})]});
 P.A('cc','陈澄',H({robe:0x6a4a6a,hair:0xd8d8d8,beard:0xd8d8d8,hat:'turban',wp:'cane',sleeve:1}),-16,8,{});P.A('cq','陈清',H({robe:0x4a5a6a,hair:0xb8b8b8,beard:0xb8b8b8,hat:'turban',sleeve:1}),-18,6,{});
 P.A('gb','陈关保',H({robe:0x4a8ad0,hat:'tuft',s:.7,long:0}),-15,5,{d:'陈清七岁的独子，今年轮到他做童男献祭。'});P.A('yj','一秤金',H({fem:1,robe:0xe86a8a,hat:'buns2',s:.7}),-13.6,6,{d:'陈澄八岁的独女，今年轮到她做童女献祭。'});
 P.A('lg','灵感大王',[DEM({hd:'fishh',robe:0xb8301a,armor:0xd8a020,wp:'hammer',s:1.65}),Fish({s:1.8})],0,-8,{y:-6});P.A('gp','斑衣鳜婆',H({hd:'fishh',fur:0x8a9a6a,fem:1,robe:0x6a7a4a,sleeve:1,wp:'cane'}),6,-9,{y:-6,d:'灵感大王手下的鳜鱼精，献了“降雪冻河”的计策。'});
 P.A('gy','观音菩萨',GY({hat:0,hair:0x1a1a1a,wp:'basket',halo:1}),26,-14,{vis:false,fl:1,y:10,d:'这一回菩萨未及梳妆，手提紫竹篮匆匆赶来——后世称“鱼篮观音”。'});P.A('yu','老鼋',Q({hd:'turtle',c:0x5a7a3a,shell:0x4a6a2a,s:3.2,leg:.25,r:.5,L:1.6,neck:.3,lr:.12}),-8,-12,{y:-6});
 for(let i=0;i<4;i++)P.A(null,'陈家庄村民',VILL(i),-22+i*2.4,12,{act:'bow',d:'通天河边陈家庄的村民。'});
 P.story=[
 [8,'通天河边陈家庄，年年要献一对童男童女给灵感大王。悟空变作陈关保，八戒变作一秤金，被抬进庙里',()=>{c.wk.morph(1,0xffd040).arm(false).to(-5,10,5);c.bj.morph(1,0xffb0c0).arm(false).to(-3,10,5);c.cc.set('cry');}],
 [8,'妖怪来享祭。八戒慌了，现出本相一钉耙，筑下两片冰盘大的鱼鳞，妖怪化狂风逃回河里',()=>{c.lg.up(0,6);c.lg.to(-3,7,6);},(c,u)=>{if(u>.5)once(P,'f',()=>{c.bj.morph(0,0x333333).arm(true).look(c.lg).set('fight');c.wk.morph(0,0xffd040).arm(true).set('fight');});if(u>.8)once(P,'r',()=>{c.lg.to(0,-8,9);c.lg.up(-6,6);});}],
 [8,'鳜婆献计：一夜大雪，把八百里通天河冻得结结实实。唐僧取经心切，踏冰过河',()=>{P.snow.visible=true;P.ice.visible=true;c.wk.set('idle');c.bj.set('idle');c.ts.to(0,-4,2.6);c.bm.to(2,-3,2.6);}],
 [7,'走到河心，冰下一声响亮，妖怪迸开冰冻，把唐僧拖下水府，盖在石匣里',()=>{P.snow.visible=false;P.ice.visible=false;puff(P.x,P.y+1,P.z-5,0xffffff,4,12);c.ts.up(-7,6);c.bm.to(-6,5,8);c.wk.to(-2,2,8).set('fight');}],
 [9,'悟空赶到南海。观音未及梳妆，在竹林里编了个紫竹篮，来到河边，把篮儿抛下水，念道：“死的去，活的住！”',()=>{c.gy.show().to(4,1,9,0);c.wk.look(c.gy).set('bow');},(c,u)=>{if(u>.55)once(P,'m',()=>{c.gy.fl=false;c.lg.up(.6,7);c.lg.at(3,-2).morph(1,0xffb040);});}],
 [7,'篮里亮灼灼一尾金鱼——原是菩萨莲花池里养大的，每日浮头听经，修成手段',()=>{c.lg.to(4.6,.4,3);c.gy.set('hold');each([c.cc,c.cq],a=>a.set('kowtow').look(c.gy));}],
 [9,'河里的老鼋浮出水面，驮着师徒连马渡过通天河，托唐僧到西天问佛祖：他几时才得脱本壳、修成人身',()=>{c.gy.fly().to(26,-14,9,12);c.lg.hide();c.ts.up(0,8);c.ts.at(-9,-2).set('idle');c.yu.up(-.9,5);},(c,u,P,dt)=>{if(u>.3){once(P,'b',()=>{each([c.ts,c.wk,c.bj,c.ss],(a,i)=>{a.at(-8+(i%2)*1.6-1,-12.6+(i>>1)*1.6,2.4).set('idle');});c.bm.hide();});const d=dt*1.6;each([c.yu,c.ts,c.wk,c.bj,c.ss],a=>a.z-=d);c.yu.mv=true;}}]];
};
BUILD['金兜山']=P=>{const s=P.s,c=P.c;
 cave(s,10,-10,8,0x6a7272,-.3,'金兜洞');mount(s,-10,-22,13,24,0x70787a,0xf4f6fa);mount(s,18,-22,10,20,0x6a7272,0xf4f6fa);trees(s,8,14,24,'pine',1.4);for(let i=0;i<10;i++)rock(s,R(-22,22),.5,R(-4,18),R(.8,2),R(.5,1.5),R(.8,2),0x8a8a88);
 P.circle=P.prop((()=>{const m=new T3.Mesh(GEO.tort,new T3.MeshBasicMaterial({color:0xffe060}));m.scale.setScalar(5);m.rotation.x=PI/2;m.position.set(-10,.3,8);return m;})());
 P.ringp=hid(P.prop((()=>{const m=new T3.Mesh(GEO.tor,new T3.MeshBasicMaterial({color:0xf8f8ff}));m.scale.setScalar(1);m.position.set(8,4,-2);return m;})()));
 P.sand=mkSwirl(P,0xffd040,10,8,300,.5);
 team(P,-10,8,{});P.A('sd','独角兕大王',[DEM({hd:'qox',robe:0x2a3a4a,armor:0x5a6a7a,wp:'spear',s:1.75}),OXQ('qox',0x3e5a6a)],8,-3,{});
 P.A('ltw','托塔李天王',LTW(),26,10,{vis:false});P.A('nz','哪吒',NZ(),28,12,{vis:false});P.A('hd','火德星君',H({skin:0xd85a3a,robe:0xc8201a,armor:GOLD,hat:'helmet',wp:'fspear',long:0,beard:0xb02a1a,s:1.15}),30,8,{vis:false,d:'南方三炁火德星君，带火龙火马来烧妖怪，火具全被圈子套去。'});P.A('sdx','水德星君',H({skin:0xb8c8e0,robe:0x2a4a8a,armor:0x8ab0d0,hat:'helmet',hatc:0x8ab0d0,wp:'vase',long:0,beard:1,s:1.15}),32,11,{vis:false,d:'北方水德星君，带黄河水伯来淹妖洞，水也灌不进去。'});
 const lh=[0,1].map(i=>P.A(null,['降龙罗汉','伏虎罗汉'][i],LUOHAN(i),-26,-10+i*3,{vis:false,fl:1,y:8,d:'如来差来助战的罗汉，带了十八粒金丹砂。'}));P.A('lj','太上老君',LJ({wp:'bfan',wps:.6}),26,-14,{vis:false,fl:1,y:10});
 const im=[0,1,2,3,4].map(i=>P.A(null,'小妖',IMP(i+2),12+i%3*3,0+(i/3|0)*3,{d:'金兜洞的小妖。'}));
 const takeAll=(c,u)=>{P.ringp.visible=u<.85;const k=sin(Math.min(1,u*1.2)*PI);P.ringp.position.set(lerp(8,-2,k),4+k*3,lerp(-2,5,k));P.ringp.rotation.y=u*30;P.ringp.scale.setScalar(1+k*2);};
 P.story=[
 [8,'悟空去化斋，用金箍棒在地上画了个圈，叫师父坐在当中。八戒撺掇出圈，三人闯进妖洞的空楼，偷穿了纳锦背心，被捆个结实',()=>{c.wk.fly().to(-28,22,10,8);},(c,u)=>{if(u>.4)once(P,'o',()=>{each([c.ts,c.bj,c.ss],(a,i)=>a.to(10+i*2,-6,6).set('tied'));c.bm.to(16,-4,6);});}],
 [8,'悟空回来叫战。妖王袖中取出一个亮灼灼白森森的圈子，往空抛起，叫声“着！”——呼喇一下，把金箍棒套了去',()=>{P.circle.visible=false;c.wk.fl=false;c.wk.at(-24,16,0).to(-1,5,9).look(c.sd).set('fight');c.sd.to(5,1,5).look(c.wk).set('fight');},(c,u)=>{if(u>.5){takeAll(c,(u-.5)*2);once(P,'t',()=>c.wk.arm(false).set('cower'));}}],
 [9,'悟空上天请兵：哪吒的六件兵器、火德星君的火龙火马、水德星君的河水，统统被那圈子套去',()=>{each([c.ltw,c.nz,c.hd,c.sdx],(a,i)=>a.show().to(-6+i*3,7+(i%2)*2,9).look(c.sd).set('fight'));},(c,u)=>{if(u>.45){takeAll(c,(u-.45)*1.8);once(P,'t',()=>each([c.ltw,c.nz,c.hd],a=>a.arm(false).set('cower')));}}],
 [8,'如来差降龙、伏虎二罗汉撒下十八粒金丹砂，也被圈子收了。罗汉这才说出如来的暗示：去离恨天兜率宫寻他的根脚',()=>{each(lh,(a,i)=>a.show().to(-4+i*4,-2,8));P.sand.visible=true;P.sand.position.set(6,0,0);},(c,u)=>{if(u>.5){takeAll(c,(u-.5)*2);P.sand.visible=false;}}],
 [9,'原来是老君的青牛趁童子瞌睡走了，偷了金刚琢下界。老君念个咒语，芭蕉扇一扇，那怪把圈子丢来；又一扇，妖王力软筋麻，现了本相——一只青牛',()=>{c.lj.show().to(2,-2,9,0);c.wk.set('point');},(c,u)=>{if(u>.4)once(P,'f',()=>{c.lj.fl=false;c.lj.look(c.sd).set('fan');});if(u>.6)once(P,'m',()=>c.sd.morph(1,0x3e5a6a).set('kneel'));}],
 [8,'老君把金刚琢吹口仙气，穿了牛鼻，解下勒袍带系上，牵牛驾云回天。众神各取兵器，救出唐僧',()=>{c.lj.look(null).fly().to(26,-14,6,10);c.sd.fl=true;c.sd.to(23,-12,6,10);c.wk.arm(true).set('cheer');each([c.ltw,c.nz,c.hd],a=>a.arm(true).set('cheer'));each(im,m=>m.set('cower'));each([c.ts,c.bj,c.ss],(a,i)=>a.set('idle').to(-8+i*2.4,10,6));}]];
};
BUILD['女儿国']=P=>{const s=P.s,c=P.c;
 hall(s,2,-13,18,8,6,{wall:0xd86a8a,roof:0xe8b923,col:0xb8301a,tier:1});sign(s,'西梁女国',4.6,1.2,2,6.2,-8.8,0);house(s,-16,-8,6,4.5,3,.3,0xf0d8d8,0x8a4a6a);sign(s,'迎阳驿',2.2,.8,-15.3,3.2,-5.6,.3);
 waterPlane(P,7,60,-23,0,0x4aa0d0,.2);stele(s,-18,12,'子母河',3.4);trees(s,8,16,24,['peach','willow'],1.3,-.5,1.4);cave(s,20,6,5,0x5a4a5a,-1.2,'琵琶洞');
 team(P,-14,10,{});P.A('qn','女儿国国王',LADY(0xe8402a,{hat:'phoenix',s:1.08,ribbon:0xf5d040}),2,-6,{y:1});P.A('ts2','女太师',H({fem:1,robe:0x6a2a6a,hat:'official',sleeve:1,wp:'tablet',rouge:1}),-2,-3,{d:'西梁女国的太师，奉命到驿馆说亲。'});P.A('yc','迎阳驿丞',H({fem:1,robe:0x2a6a5a,hat:'official',sleeve:1,rouge:1}),-12,-4,{d:'迎阳驿的女驿丞，接待远来的唐僧师徒。'});
 for(let i=0;i<4;i++)P.A(null,'女官',H({fem:1,robe:[0x8a2a4a,0x2a5a8a][i%2],hat:'official',sleeve:1,wp:'tablet',rouge:1}),-4+i*4,-2.4,{d:'西梁女国的女官。'});
 const gs=[0,1,2,3].map(i=>P.A(null,'女兵',SOLD(0xd86a8a,{fem:1,rouge:1,armor:0xe8c0c8,hatc:0xe8c0c8}),-7+i*6,3,{d:'西梁女国的女兵。'}));
 for(let i=0;i<5;i++)P.A(null,'女国百姓',LADY([0x5ab0a0,0xe8a040,0x8a6ad0][i%3],{hat:'bunhi'}),-8+i*4,14+(i%2)*2,{act:'cheer',d:'满街都是女子，围着看“人种来了”。'});
 P.A('ry','如意真仙',DAO(0x8a2a1a,{wp:'ruyi',s:1.1,ev:0xffe020}),-26,-16,{vis:false});P.A('xz','蝎子精',[LADY(0x8a2a8a,{wp:'fork',ev:0xff40a0,hat:'phoenix',s:1.1}),Scorpion({s:1.5})],22,8,{vis:false});
 P.A('mr','昴日星官',[OFFI(0xd8a020,{hat:'star',beard:0,wp:0,s:1.1}),Bird({c:0xf2efe6,c2:0x2a2a2a,tailc:0x1a3a2a,hd:'rooster',rooster:1,s:2.6,span:1.1})],26,-14,{vis:false,fl:1,y:10});
 P.story=[
 [8,'过子母河时，唐僧、八戒口渴吃了河水，腹痛成胎。悟空去解阳山破儿洞，打败如意真仙，取回落胎泉水',()=>{c.ts.set('belly');c.bj.set('belly');c.ry.show().to(-18,-10,6);c.wk.to(-16,-7,9).look(c.ry).set('fight');},(c,u)=>{if(u>.6)once(P,'b',()=>{c.ry.set('cower');c.wk.look(null).to(-12,10,9);c.ts.set('drink');c.bj.set('drink');});}],
 [8,'西梁女国自混沌开辟以来，不曾见个男子。女王见唐僧相貌堂堂，愿以一国之富招他为夫，自己情愿为后',()=>{each([c.ts,c.wk,c.bj,c.ss],(a,i)=>a.to(-3+i*2.2,2,5).set('idle'));c.qn.look(c.ts).set('point');c.ts2.set('bow');}],
 [8,'悟空定下“假亲脱网”之计：先应下亲事，倒换了关文。女王摆驾，亲自送三个徒弟出城西去',()=>{c.qn.to(0,6,3,0).set('idle');each([c.ts,c.wk,c.bj,c.ss],(a,i)=>a.to(-3+i*2.2,10,3));each(gs,g=>g.set('cheer'));}],
 [8,'城外，唐僧下辇拱手：“陛下请回，让贫僧取经去也。”女王大惊失色，含泪扯住',()=>{c.ts.look(c.qn).set('bow');c.qn.look(c.ts).to(-2,8.4,4).set('cry');}],
 [8,'路旁闪出一个女子，弄阵旋风摄走唐僧——毒敌山琵琶洞的蝎子精。她使倒马毒桩，把悟空头皮、八戒嘴唇都蜇了',()=>{c.xz.show().to(2,10,10);},(c,u)=>{if(u>.35)once(P,'g',()=>{c.ts.set('tied').to(20,7,9);c.xz.to(16,9,9);});if(u>.6)once(P,'m',()=>{c.ts.hide();c.xz.morph(1,0x8a2a8a).set('fight');c.wk.to(11,10,8).look(c.xz).set('pain');c.bj.to(12,13,8).look(c.xz).set('pain');});}],
 [9,'观音指点请来昴日星官。星官立在山坡上，现出本相——一只双冠子大公鸡，昂头叫了两声，蝎子精浑身酥软，死在坡前',()=>{c.mr.show().to(8,4,9,0);},(c,u)=>{if(u>.4)once(P,'m',()=>{c.mr.fl=false;c.mr.look(c.xz).morph(1,0xffe890).set('crow');});if(u>.7)once(P,'d',()=>{c.xz.set('dead');c.wk.set('cheer');c.bj.set('cheer');c.ts.show().at(20,7,0).set('idle').to(6,12,5);});}]];
};
BUILD['火焰山']=P=>{const s=P.s,c=P.c;P.cam={d:46,p:1.12,a:0,y:5};
 for(let i=0;i<7;i++)mount(s,-24+i*8,-18-R(4),R(6,9),R(12,22),[0xa03a1a,0xb8481a,0x8a2a12][i%3]);
 P.fs=[];for(let i=0;i<26;i++)P.fs.push(P.prop(flame(null,-26+i*2.1,R(0,8),-13+R(-3,3),R(2.5,5))));
 cave(s,-20,0,6,0x6a8a6a,1.1,'芭蕉洞');trees(s,5,22,27,'round',1.3,2.4,3.6);stele(s,16,8,'火焰山',3.4);
 P.rain=mkRain(P,28,28);
 team(P,2,10,{});P.A('ls','铁扇公主',LADY(0x3a8a5a,{wp:'bfan',wps:.75,hat:'phoenix',s:1.1,armor:0x8ac0a0}),-15,3,{});
 P.A('nm','牛魔王',[DEM({hd:'ox',robe:0x5a2a1a,armor:GOLD,wp:'club',s:1.8,hat:0}),BJ({wp:0}),OXQ('wox',0xeeeae0,{s:4.2})],22,-4,{vis:false});P.A('ym','玉面公主',[LADY(0xf0e0e8,{hat:'flower'})],26,-2,{vis:false});
 P.A('td','火焰山土地',TD(),10,4,{});P.A('ltw','托塔李天王',LTW(),28,12,{vis:false,fl:1,y:9});P.A('nz','哪吒',NZ(),26,14,{vis:false,fl:1,y:9});
 P.A('js','辟水金睛兽',Q({hd:'glion',c:0x3a8a9a,c2:0xd8c060,s:1.3,hornx:'one',tailk:'long',tuft:0xd8a020,claw:1}),24,0,{vis:false,d:'牛魔王的坐骑辟水金睛兽，被悟空偷去骑到芭蕉洞。'});
 for(let i=0;i<2;i++)P.A(null,'毛女童',H({fem:1,robe:0x6ab0a0,hat:'buns2',s:.75,wp:'sword'}),-17-i*2,5+i*2,{d:'芭蕉洞里铁扇公主的女童。'});for(let i=0;i<4;i++)P.A(null,['泼法金刚','胜至金刚','大力金刚','永住金刚'][i],SOLD(0x8a6a2a,{armor:GOLD,hatc:GOLD,s:1.4,wp:'jian'}),30+i*2,16,{vis:false,fl:1,y:9,d:'佛祖差来围困牛魔王的四大金刚之一。'});
 const fs=k=>each(P.fs,f=>{f.userData.s=f.userData.s0*k;f.visible=k>.05;});each(P.fs,f=>f.userData.s0=f.userData.s);P.onreset=()=>fs(1);
 P.story=[
 [8,'八百里火焰山，四周寸草不生。一调芭蕉扇：铁扇公主恨悟空害了红孩儿，取扇一扇，把他扇得飘飘荡荡，直飞出五万余里',()=>{c.wk.to(-10,5,8).look(c.ls).set('bow');c.ls.look(c.wk).set('fan');},(c,u)=>{if(u>.5)once(P,'f',()=>{c.wk.look(null).fly().set('roll').to(30,24,22,16);c.wk.mact='roll';});}],
 [8,'得了灵吉菩萨的定风丹再来，变小虫钻进她肚里，骗得一把假扇——越扇火越大',()=>{c.wk.mact=null;c.wk.fl=false;c.wk.at(-10,5,0).look(c.ls).set('laugh');c.ls.set('pain');},(c,u)=>{if(u>.5)once(P,'f',()=>{c.wk.look(null).to(0,-3,8).set('fan');fs(1.7);});}],
 [9,'二调：悟空偷了辟水金睛兽，变作牛魔王的模样，从罗刹女手里骗得真扇',()=>{fs(1);c.js.show().to(-8,6,8);c.wk.to(-11,5,8).set('idle');},(c,u)=>{if(u>.3)once(P,'m',()=>{c.wk.arm(false).look(c.ls);c.wk.puff(0x5a2a1a,2.4).size(1.7);c.ls.set('bow');});}],
 [9,'牛魔王从积雷山赶回，又变作八戒模样，把扇子骗了回去。两个现了本相，在半山中大战',()=>{c.wk.size(1).arm(true).look(null).to(4,2,8);c.nm.show().morph(1,0x333333).to(7,3,8);c.ym.show().to(22,2,4);},(c,u)=>{if(u>.5)once(P,'m',()=>{c.nm.morph(0,0x5a2a1a).look(c.wk).set('fight');c.wk.look(c.nm).set('fight');c.bj.to(2,5,6).set('fight');});}],
 [10,'三调：李天王、哪吒与四大金刚四面围困。牛魔王现出原身——一只大白牛，头如峻岭，眼若闪光，两只角似两座铁塔。哪吒把火轮儿挂在牛角上',()=>{c.nm.morph(2,0xeeeae0).set('fight');c.wk.size(2.2);c.ltw.show().to(14,6,9,0);c.nz.show().to(10,0,9,3);},(c,u)=>{if(u>.7)once(P,'k',()=>{c.nm.set('kneel');c.wk.size(1).set('laugh');c.ltw.set('point');});}],
 [10,'罗刹女献出芭蕉扇。悟空一扇熄火，二扇生风，三扇下雨；连扇四十九扇，断绝火根，师徒过山',()=>{c.ls.to(-4,6,5).set('kowtow');c.wk.to(-1,2,6).set('fan');},(c,u)=>{fs(Math.max(0,1-u*1.6));if(u>.45)P.rain.visible=true;}]];
};
BUILD['小雷音寺']=P=>{const s=P.s,c=P.c;
 hall(s,0,-12,18,8,6,{wall:0xd8a020,roof:0xe8c040,col:0xb8301a,tier:1,basec:0xf0e8c8});sign(s,'小雷音寺',4.4,1.1,0,6.2,-7.9,0);pagoda(s,-16,-10,5,2.2,{wall:0xe8d090,roof:0xd8a020});trees(s,8,16,24,['pine','round'],1.4,.3,PI-.3);
 for(let i=0;i<10;i++){sph(s,0x3a8a3a,.7,12+i%4*2.2,.5,6+(i/4|0)*2.2,.8);}
 P.cy=[1,-1].map(q=>hid(gprop(P,-2,9,5,g=>{M(g,GEO.hemi,GOLD,2.6,2.6,2.6,0,0,0,q>0?0:PI);})));P.bag=hid(gprop(P,4,6,2,g=>{sph(g,0xf0ece0,1.6,0,0,0,1.2);cyl(g,0xf0ece0,.4,.8,.8,0,1.9,0);}));
 team(P,-6,8,{});P.A('hm','黄眉大王',[RL({s:2,d:0}),DEM({hd:'demon',skin:0xd8b060,brow:0xffe020,hair:0xd8b020,hat:'wild',robe:0x8a6a1a,armor:0xd8a020,wp:'mace',s:1.65}),H({robe:0xd8a020,hat:'buns2',s:.75,brow:0xffe020,wp:'jian'})],0,-4,{y:1,act:'sit'});
 const fk=[0,1,2,3].map(i=>P.A(null,'假罗汉',[LUOHAN(i),IMP(i)],[-5,5,-8,8][i],[-3,-3,-1,-1][i],{d:'小妖假扮的罗汉、揭谛。'}));
 P.A('kj','亢金龙',H({hd:'dragon',fur:0xd8a020,robe:0x2a3a7a,armor:0xb8c0c8,hat:'star',wp:'spear',long:0,s:1.1}),26,10,{vis:false,fl:1,y:9,d:'二十八宿之亢金龙，把角尖钻进金铙缝里，救出悟空。'});P.A('zs','真武座下龟蛇二将',H({hd:'turtle',robe:0x2a2a3a,armor:0x4a5a4a,wp:'blade',long:0,s:1.2}),28,12,{vis:false,fl:1,y:9,d:'武当山荡魔天尊差来的龟蛇二将，也被人种袋装了去。'});P.A('xt','小张太子',SOLD(0xe8e8e8,{armor:0xd0d8e0,wp:'spear',hat:'buns2'}),30,9,{vis:false,fl:1,y:9,d:'盱眙山国师王菩萨的徒弟小张太子，带四大神将来助战。'});
 P.A('ml','弥勒佛',H({bald:1,skin:0xf0c890,robe:0xd8a020,fat:1.6,belly:1,bellyc:0xf0c890,chest:1,sleeve:1,halo:1,s:1.5,neck:'beads',lip:0xd04040}),-26,-12,{vis:false,fl:1,y:9,act:'laugh'});
 P.melon=hid(gprop(P,14,.6,10,g=>{sph(g,0x3a9a3a,.9,0,0,0,.85);}));
 P.story=[
 [8,'小西天一座寺院，祥光霭霭，山门上写着“小雷音寺”。唐僧见佛就拜，八戒沙僧也一步一拜',()=>{each([c.ts,c.bj,c.ss],a=>a.to(a.x+6,3,4).set('kowtow'));c.wk.to(3,6,4).set('point');}],
 [8,'莲台上一声喝：“孙悟空，见如来怎么不拜！”空中抛下一副金铙，叮当一声，把悟空连头带足合在里面。那“佛祖”现了原形，是个黄眉怪',()=>{each(P.cy,m=>m.visible=true);},(c,u)=>{const k=Math.min(1,u*2.2);each(P.cy,(m,i)=>m.position.set(c.wk.x,(i?-1:1)*(1-k)*8+2.6,c.wk.z));if(k>=1)once(P,'c',()=>{c.wk.hide();c.hm.morph(1,0xd8b020).set('laugh');c.hm.y=0;each(fk,f=>f.morph(1,0x333333));each([c.ts,c.bj,c.ss],a=>a.set('tied'));});}],
 [8,'二十八宿来救。亢金龙把角尖儿拱进铙缝，悟空在角尖上钻个孔藏身，被带了出来，一棒打碎金铙',()=>{c.kj.show().to(c.wk.x+2,c.wk.z+1,9,0);},(c,u)=>{if(u>.6)once(P,'b',()=>{each(P.cy,m=>m.visible=false);puff(P.x+c.wk.x,P.y+3,P.z+c.wk.z,0xffd040,4,12);c.wk.show().set('spin');c.kj.fl=false;});}],
 [9,'妖王解下一条旧白布搭包儿，往上一抛，滑的一声，把悟空请来的天兵神将装了个干净——那是弥勒佛的“人种袋”',()=>{c.zs.show().to(8,6,9,0);c.xt.show().to(10,9,9,0);c.hm.set('point');P.bag.visible=true;c.wk.set('fight').look(c.hm);},(c,u)=>{P.bag.position.y=6+sin(u*PI)*3;if(u>.45)once(P,'s',()=>each([c.kj,c.zs,c.xt],a=>a.size(.05).to(4,2,10).up(7,8)));if(u>.75){each([c.kj,c.zs,c.xt],a=>a.hide());once(P,'f',()=>c.wk.look(null).to(-14,12,9));}}],
 [10,'弥勒佛笑呵呵赶到，在山坡下变出一片瓜田，自己扮作瓜农；悟空变个熟瓜。妖王口渴，接过瓜张口便啃，悟空乘势滚入肚中',()=>{P.bag.visible=false;c.ml.show().to(11,9,9,0);c.wk.to(14,10,9);c.hm.to(11,12,5);},(c,u)=>{if(u>.45)once(P,'m',()=>{c.ml.fl=false;c.wk.puff(0x3a9a3a,1.5).hide();P.melon.visible=true;c.hm.set('eat');});if(u>.75)once(P,'r',()=>{P.melon.visible=false;c.hm.arm(false).set('roll');});}],
 [9,'妖王疼得满地打滚。弥勒现了本相：那怪原是他面前司磬的黄眉童子，偷了金铙和人种袋。佛祖把他装进袋里，带回极乐世界',()=>{c.ml.look(c.hm).set('laugh');c.hm.morph(2,0xffe890).set('kowtow').look(c.ml);c.wk.show().at(13,8,0).arm(true).set('cheer');each(fk,f=>f.set('cower'));each([c.ts,c.bj,c.ss],a=>a.set('idle'));}]];
};
BUILD['盘丝洞']=P=>{const s=P.s,c=P.c;
 cave(s,-12,-10,8,0x5a6258,.3,'盘丝洞');mount(s,10,-22,13,22,0x566a50);trees(s,9,15,24,['round','pine'],1.4,.2,PI-.2);
 waterPlane(P,11,8,8,2,0x7ad0e0,.2);for(let i=0;i<12;i++){const a=i/12*PI*2;rock(s,8+cos(a)*6,.3,2+sin(a)*4.6,1,.6,1,0x8a8a80);}stele(s,15,6,'濯垢泉',3.4);hall(s,20,-8,6,5,3.6,{wall:0x8a8a5a,roof:0x3a3a44,ry:-.5});sign(s,'黄花观',2.2,.8,18.4,3.8,-5.4,-.5);
 const wv=[];for(let i=0;i<14;i++){const a=i/14*PI*2;wv.push(8,7,2,8+cos(a)*8,0,2+sin(a)*6);const b=(i+1)/14*PI*2;for(let k=1;k<4;k++){const u=k/4;wv.push(8+cos(a)*8*u,7*(1-u),2+sin(a)*6*u,8+cos(b)*8*u,7*(1-u),2+sin(b)*6*u);}}const wg=new T3.BufferGeometry();wg.setAttribute('position',new T3.Float32BufferAttribute(wv,3));P.web=hid(P.prop(new T3.LineSegments(wg,new T3.LineBasicMaterial({color:0xffffff}))));
 for(let i=0;i<8;i++){const m=new T3.LineSegments(wg,new T3.LineBasicMaterial({color:0xe8e8e8,transparent:true,opacity:.5}));m.scale.setScalar(.35);m.position.set(-17+i*1.4,2+i%3,-8+i%2*2);P.dyn.add(m);}
 P.gold=hid(beam(P,0xffe040,7,12,18,0,0,.3));
 team(P,-22,14,{tso:{vis:true}});
 const col=[0xe8402a,0xe89a2a,0xe8d030,0x4aa850,0x3a8ad0,0x5a4ab0,0x9a4ab0],sp=col.map((k,i)=>P.A(null,'蜘蛛精·'+'大二三四五六七'[i]+(i?'妹':'姐'),[LADY(k,{ev:0xff40a0,hat:'bunhi'}),Spider({c2:k,s:1.25})],-16+i*2.2,-3+(i%2)*2,{act:'dance',d:'盘丝洞七个蜘蛛精之一，能从肚脐里冒出丝绳。原形是一只大花蜘蛛。'}));
 P.A('by','百眼魔君',[DAO(0x2a2a3a,{ev:0xffe020,s:1.2,hat:'daoguan'}),Centi({s:1.6})],19,-3,{});P.A('pl','毗蓝婆菩萨',H({fem:1,robe:0xe8dca0,hair:0xe8e8e8,hat:'veil',halo:1,sleeve:1,wp:'needle',s:1.1}),26,-14,{vis:false,fl:1,y:10});
 P.story=[
 [8,'唐僧要自家去化斋，误入盘丝洞。七个女子笑吟吟迎进去，转眼翻了脸，肚脐里冒出丝绳，把他吊在梁上',()=>{c.ts.to(-13,-1,6);},(c,u)=>{if(u>.6)once(P,'h',()=>{c.ts.set('hang');c.ts.up(3,4);each(sp,m=>m.set('laugh'));});}],
 [8,'七个女子到濯垢泉洗澡。悟空变作饿老鹰，把衣架上七套衣裳尽数叼走',()=>{each(sp,(m,i)=>m.to(8+cos(i*.9)*3.2,2+sin(i*.9)*2.4,6).set('swim'));c.wk.fly().to(8,2,10,9);}],
 [8,'八戒抖擞精神跑到泉边，变作一条鲇鱼精，在水里东边一钻、西边一钻',()=>{c.wk.to(-14,10,10,0);c.bj.to(8,3,8).set('swim');each(sp,m=>m.set('cower'));}],
 [8,'女妖恼了，跳出水来作法：肚脐里骨都都冒出丝绳，搭起大天篷，把八戒罩在当中，绊得他跌了几十个跟头',()=>{c.wk.fl=false;P.web.visible=true;c.bj.set('roll');each(sp,(m,i)=>m.to(8+cos(i*.9)*9,2+sin(i*.9)*7,7).set('point').look(c.bj));}],
 [9,'悟空拔一把毫毛变出七十个小行者，用叉棒搅断丝绳，拖出七个妖精——现了原形，是七只巴斗大的蜘蛛',()=>{P.web.visible=false;c.wk.to(4,8,9).set('spin');c.bj.set('idle');each(sp,m=>m.morph(1,0x2a1a2a));c.ts.up(0,4);c.ts.set('idle');}],
 [10,'她们的师兄、黄花观百眼魔君用毒茶药倒唐僧，脱了皂袍，两胁下一千只眼迸放金光，把悟空困住',()=>{each(sp,m=>m.set('dead'));c.by.to(14,2,5).look(c.wk).set('cheer');P.gold.visible=true;P.gold.position.x=10;P.gold.position.z=5;c.wk.set('pain');}],
 [9,'紫云山毗蓝婆菩萨取出一根绣花针（在她儿子昴日星官眼里炼成），望空抛去，破了金光。魔君现出原形：一条七尺长的大蜈蚣',()=>{c.pl.show().to(8,0,9,0);},(c,u)=>{if(u>.5)once(P,'m',()=>{P.gold.visible=false;flashAt(P.x+14,P.y+3,P.z+2,0xffffff,4);c.by.morph(1,0x6a2a12);c.wk.set('cheer');c.pl.fl=false;});}]];
};
BUILD['狮驼岭']=P=>{const s=P.s,c=P.c;P.cam={d:46,p:1.12,a:0,y:5};
 cave(s,10,-11,9,0x4a4648,-.2,'狮驼洞');mount(s,-12,-22,13,26,0x5a5658);mount(s,22,-20,9,20,0x4a4648);trees(s,8,16,25,'dead',1.6);
 for(let i=0;i<7;i++){const x=R(-22,22),z=R(-6,18);for(let k=0;k<6;k++)sph(s,0xeeeadc,.45,x+R(-1,1),.3+(k>3?.6:0),z+R(-1,1));}for(let i=0;i<5;i++){cyl(s,0x5a3a22,.08,.08,3,-20+i*4,1.5,-3);sph(s,0xeeeadc,.4,-20+i*4,3.2,-3);}
 P.steam=hid(gprop(P,-14,0,-2,g=>{for(let i=0;i<4;i++){cyl(g,0xb89858,2.4,2.4,1,0,1+i*1.1,0);tor(g,0x6a4a2a,2.4,0,1.5+i*1.1,0);}cyl(g,0x2a2a30,2.8,2,1,0,.5,0);}));
 team(P,-14,10,{bm:0});
 P.A('qs','青狮精',[DEM({hd:'lion',robe:0x2a4a4a,armor:0x5a7a7a,wp:'blade',s:1.8}),Q({hd:'lion',c:0x5d8a7a,s:2.4,tailk:'long',tuft:0x2f5a50,claw:1,ev:1,hs:1.5,neck:.15,r:.5})],6,-4,{});
 P.A('bx','白象精',[DEM({hd:'eleph',robe:0x6a6a8a,armor:0xb8b8c8,wp:'spear',s:1.85,fat:1.2}),Q({hd:'eleph',c:0xe8e6e0,s:2.8,r:.6,L:1.8,leg:.7,lr:.2,hs:1.4,neck:.1})],10,-3,{});
 P.A('dp','大鹏金翅雕',[DEM({hd:'bird',fur:0xd9a520,ev:0xff3010,robe:0x8a5a1a,armor:GOLD,wings:0xb8861a,wp:'halberd',s:1.7}),Bird({s:3.4,c:0xd9a520,c2:0x8a5a10,ev:1,span:2.2})],14,-4,{});
 P.A('zf','小钻风',IMP(1,{s:.85,wp:'drum'}),-2,6,{act:'walk'});const im=[0,1,2,3,4,5,6,7].map(i=>P.A(null,'小妖',IMP(i),R(0,22),R(0,10),{act:i%2?'dance':'idle',d:'狮驼岭的小妖——洞里有四万七八千。'}));
 P.A('tb','太白金星',[TB({robe:0x8a7a5a,wp:'cane',hat:'turban'})],-20,6,{d:'太白金星变作老者，来给师徒报信：狮驼岭三个魔头神通广大。'});
 P.A('rl','如来佛祖',RL({s:2.4}),-26,-14,{vis:false,fl:1,y:10,act:'sit'});P.A('ws','文殊菩萨',H({robe:0x4a8ab0,robe2:GOLD,hat:'phoenix',halo:1,sleeve:1,wp:'sword',s:1.2,skin:0xf8e2d2}),-22,-14,{vis:false,fl:1,y:10});P.A('px','普贤菩萨',H({robe:0xe8e8f0,robe2:GOLD,hat:'phoenix',halo:1,sleeve:1,wp:'ruyi',s:1.2,skin:0xf8e2d2}),-30,-14,{vis:false,fl:1,y:10});
 P.story=[
 [8,'太白金星变老者报信。悟空打死巡山的小钻风，变作他的模样混进狮驼洞，被三魔识破',()=>{c.tb.set('point');c.wk.to(-1,7,9).look(c.zf).set('fight');},(c,u)=>{if(u>.5)once(P,'k',()=>{c.zf.set('dead');c.wk.look(null).to(4,0,6);});}],
 [9,'大魔青狮张开大口，把悟空一口吞下。悟空在肚里竖蜻蜓、翻筋斗，又拴住他心肝，从鼻孔里钻出来扯着绳儿放风筝',()=>{c.qs.look(c.wk).set('eat');c.wk.size(.1).to(6,-3.4,5);},(c,u)=>{if(u>.3)once(P,'r',()=>{c.wk.hide();c.qs.arm(false).set('roll');});if(u>.8)once(P,'o',()=>{c.wk.size(1,1).at(2,2,0).show().set('laugh');c.qs.set('cower');});}],
 [8,'二魔白象伸出长鼻，把八戒拦腰卷住，拿回洞里',()=>{c.qs.arm(true).set('idle');c.bx.to(-8,8,7);},(c,u)=>{if(u>.5)once(P,'g',()=>{c.bj.set('tied').to(12,-6,7);c.bx.to(10,-3,7);});}],
 [9,'三魔大鹏现了本相——金翅鲲头，星睛豹眼，一翅九万里，两翅就赶过了筋斗云，一把抓住悟空',()=>{c.dp.morph(1,0xd9a520);c.wk.fly().to(-10,0,10,12);},(c,u)=>{if(u>.35)once(P,'c',()=>{c.dp.fl=true;c.dp.to(-10,0,16,13);});if(u>.7)once(P,'d',()=>{c.wk.set('tied').to(8,-2,9,3);c.dp.to(9,-3,9,5);});}],
 [8,'师徒四人都被拿进狮驼国，抬出四层大蒸笼要蒸了吃',()=>{P.steam.visible=true;c.dp.fl=false;c.dp.up(0,6);c.wk.fl=false;c.wk.up(0,6);each([c.ts,c.wk,c.bj,c.ss],(a,i)=>a.set('tied').to(-12+i*2.2,3,6));each(im,m=>m.set('cheer'));}],
 [11,'悟空上灵山哭诉。如来带文殊、普贤降临：青狮、白象现了原形，伏地让菩萨骑上；大鹏被佛祖一指，困在光焰顶上，做了护法',()=>{c.rl.show().to(-6,-4,9,3);c.ws.show().to(-1,-1,9,0);c.px.show().to(3,-1,9,0);},(c,u)=>{if(u>.4)once(P,'m',()=>{c.qs.morph(1,0x5d8a7a).set('kneel');c.bx.morph(1,0xe8e6e0).set('kneel');c.dp.fl=true;c.dp.to(-6,-4,6,11);each(im,m=>m.set('cower'));});if(u>.7)once(P,'f',()=>{each([c.ts,c.wk,c.bj,c.ss],a=>a.set('kowtow').look(c.rl));P.steam.visible=false;});}]];
};
BUILD['比丘国']=P=>{const s=P.s,c=P.c;
 hall(s,0,-13,16,8,6,{wall:0xb8301a,roof:0x3a6a5a,tier:1});sign(s,'比丘国',3.4,1.1,0,6.2,-8.8,0);P.cages=[];for(let i=0;i<6;i++){const x=[-18,-12,-18,14,20,14][i],z=[4,8,12,4,8,12][i];house(s,x,z-3,5,3.6,2.6,0);P.cages.push(gprop(P,x,0,z,g=>{for(let k=0;k<8;k++){const a=k/8*PI*2;cyl(g,0xb89858,.05,.05,1.6,cos(a)*.9,.8,sin(a)*.9);}cyl(g,0xb89858,.95,.95,.08,0,1.6,0);cone(g,0xd8402a,1.1,.5,0,1.9,0);}));}
 trees(s,6,20,26,'willow',1.3,PI,2*PI);cave(s,22,-10,5,0x5a6a5a,-.6,'清华洞');
 team(P,-8,10,{wkf:[WK('xz'),TS({wp:0})]});const kids=P.cages.map((g,i)=>P.A(null,'笼中小儿',H({robe:[0xd8402a,0x4a8ad0,0xe8c030][i%3],hat:'tuft',s:.55,long:0}),g.position.x,g.position.z,{act:'cry',d:'被关在鹅笼里的小儿。国丈要用一千一百一十一个小儿的心肝做药引。'}));
 P.A('kg','比丘国王',KING(0x8a7a5a,{skin:0xd8d0b8,sad:1}),0,-6,{y:1,act:'chair'});P.A('gz','比丘国国丈',[DAO(0x3a3a5a,{hair:0xf0f0f0,beard:0xf0f0f0,bl:.55,wp:'cane',hat:'daoguan',ev:0xffe020,s:1.15}),Q({hd:'deer',c:0xf0ece4,s:1.6,leg:.9,neck:.5})],-3,-5,{y:1});
 P.A('mh','美后',[LADY(0xf06a9a,{hat:'phoenix',ev:0xff40a0}),Q({hd:'fox',c:0xf0e8e8,s:1.2,tailk:'bush',ev:0xff40a0})],3,-6,{y:1});P.A('sx','寿星',H({bald:1,hs:1.25,robe:0xd8a020,beard:0xf0f0f0,bl:.6,brow:0xf0f0f0,wp:'cane',sleeve:1,s:1.05}),26,-14,{vis:false,fl:1,y:10});
 for(let i=0;i<3;i++)P.A(null,'朝臣',OFFI([0x8a2a1a,0x2a5a9a,0x2a6a4a][i]),-6+i*6,-1,{d:'比丘国的朝臣。'});for(let i=0;i<4;i++)P.A(null,'百姓',VILL(i),-10+i*6,16,{act:'cry',d:'比丘国的百姓，敢怒不敢言。'});
 P.hearts=hid(gprop(P,1,1,2,g=>{for(let i=0;i<9;i++)sph(g,[0xd8201a,0xf5d040,0xf0f0f0,0x2a8a5a][i%4],.3,R(-1,1),.3,R(-1,1));}));
 P.story=[
 [8,'比丘国街坊人家，门口都摆着一个鹅笼，里面关着小儿。国丈进了美后迷住国王，又要用一千一百一十一个小儿的心肝做药引',()=>{c.ts.set('cry');c.gz.set('point');c.kg.set('chair');}],
 [8,'悟空夜里念动真言，唤来城隍土地、六丁六甲，一阵阴风，把鹅笼连小儿摄出城外藏好',()=>{c.wk.set('point');},(c,u)=>{each(P.cages,(g,i)=>{g.position.y=u*u*30;kids[i].y=u*u*30;});if(u>.9)each(kids,k=>k.hide());}],
 [8,'国丈又说：唐僧十世修行，他的一颗黑心更是好药引。悟空与师父对换了模样，变作唐僧上殿',()=>{each(P.cages,g=>g.visible=false);c.wk.arm(false).morph(1,0xffd040).to(0,2,5);c.ts.to(-16,14,5);}],
 [9,'假唐僧接过刀，解开衣服，唿喇一声把腹皮剖开，骨都都滚出一堆心来：红心、白心、黄心、悭贪心、好胜心……唯独没有黑心',()=>{c.wk.set('pain');P.hearts.visible=true;puff(P.x+1,P.y+2,P.z+2,0xd8201a,2,8);c.kg.set('cower');}],
 [9,'悟空现了本相：“国丈才是个黑心！”国丈化道寒光逃回清华洞。悟空、八戒打进洞去，一钯筑死美后——原是一只白面狐狸',()=>{P.hearts.visible=false;c.wk.morph(0,0xffd040).arm(true).set('fight');c.gz.to(18,-6,10,0);c.mh.to(16,-3,9,0);},(c,u)=>{if(u>.4)once(P,'c',()=>{c.wk.to(13,-3,9);c.bj.to(13,0,9).set('fight');});if(u>.8)once(P,'m',()=>c.mh.morph(1,0xf0e8e8).set('dead'));}],
 [9,'寿星赶到：“大圣慢来！”那国丈是他的坐骑白鹿，偷了蟠龙拐下界。白鹿现了原形，驮着寿星回去；小儿都送还各家',()=>{c.sx.show().to(16,-8,9,0);},(c,u)=>{if(u>.4)once(P,'m',()=>{c.gz.morph(1,0xf0ece4).set('kneel');c.wk.set('laugh');});if(u>.7)once(P,'k',()=>{each(P.cages,g=>{g.visible=true;g.position.y=0;});each(kids,k=>{k.y=0;k.show().set('cheer');});});}]];
};
BUILD['无底洞']=P=>{const s=P.s,c=P.c;
 mount(s,8,-20,14,24,0x4a5a44);M(s,GEO.oct,0x0a0a0c,5,.3,5,8,.1,-4);for(let i=0;i<12;i++){const a=i/12*PI*2;rock(s,8+cos(a)*5.6,.6,-4+sin(a)*5.6,1.4,1.2,1.4,0x5a5a52);}stele(s,15,0,'陷空山无底洞');
 trees(s,14,14,24,'pine',1.6,PI*.6,PI*1.5);hall(s,-16,-10,8,6,4,{wall:0xc8a060,roof:0x4a4a52,ry:.4});sign(s,'镇海禅林寺',3.6,.8,-14.6,4.2,-6.6,.4);
 table(s,14,6,3,1.6,0xb8301a);for(const q of[-1,1])lantern(s,14+q*2.4,3,6);
 P.tab=hid(gprop(P,14,.9,6,g=>{box(g,GOLD,1,1.6,.2,0,.8,0);sign(g,'尊父李天王位',.8,1.5,0,.8,.12,0,'#a01a12','#f0c830',1);}));
 team(P,-8,10,{});P.A('ds','地涌夫人',[LADY(0xf0f0f0,{hat:'flower',ev:0xff40a0,wp:'sword',s:1.05}),Q({hd:'rat',c:0xe8e8ea,s:1.8,L:1.5,r:.36,leg:.35,tailk:'long',ev:1,neck:.15,claw:1,hs:1.3})],-18,2,{act:'tied',wp:false});
 const ms=[0,1,2].map(i=>P.A(null,'喇嘛僧',MONK({robe:0x8a2a2a,hat:'tall',hatc:0xe8c030}),-18+i*2.4,-5,{d:'镇海禅林寺的喇嘛僧。寺里三天被妖精吃了六个和尚。'}));
 P.A('ltw','托塔李天王',LTW(),26,-14,{vis:false,fl:1,y:10});P.A('nz','哪吒',NZ(),28,-12,{vis:false,fl:1,y:10});for(let i=0;i<3;i++)P.A(null,'小妖',IMP(i*2+1,{fem:1,s:.9}),11+i*2.4,9,{d:'无底洞里的小妖。'});
 P.story=[
 [8,'黑松林里，一个女子上半截绑在树上，下半截埋在土里，哭叫救命。悟空认得是妖，唐僧心软，执意救下，带到镇海禅林寺',()=>{c.ts.to(-15,3,5).look(c.ds).set('point');},(c,u)=>{if(u>.6)once(P,'f',()=>{c.ds.set('bow');});}],
 [8,'三天里寺里少了六个和尚。悟空变小和尚去拿她，妖精脱下一只绣花鞋化作替身，真身一阵风摄走了唐僧',()=>{each(ms,m=>m.set('cower'));c.wk.to(-13,3,8).look(c.ds).set('fight');c.ds.arm(true).set('fight').look(c.wk);},(c,u)=>{if(u>.5)once(P,'g',()=>{c.ds.look(null).to(11,5,10);c.ts.set('tied').to(13,4,10);});}],
 [8,'陷空山无底洞，周围三百余里。妖精摆下素筵，逼唐僧与她成亲',()=>{c.ds.look(c.ts).set('drink');c.ts.set('tied');c.wk.to(4,8,8);c.bj.to(2,10,6);c.ss.to(0,12,6);}],
 [9,'悟空在洞里搜出一座金字牌位：“尊父李天王之位”“尊兄哪吒三太子位”。他拿了牌位香炉，上天告御状',()=>{P.tab.visible=true;c.wk.to(12,7,8).set('point');},(c,u)=>{if(u>.5)once(P,'f',()=>c.wk.fly().to(28,-12,12,14));}],
 [9,'原来三百年前她偷吃如来的香花宝烛，被天王父子拿住饶了性命，因此拜父认兄。天王、哪吒领天兵下界',()=>{c.wk.at(24,-10,10).to(6,4,9,0);c.ltw.show().to(8,1,9,0);c.nz.show().to(11,2,9,0);c.ds.look(c.nz).set('fight');}],
 [9,'女妖走投无路，现了原形——一只金鼻白毛老鼠，被缚上天听候发落。唐僧得救',()=>{c.wk.fl=false;c.ltw.fl=false;c.nz.fl=false;c.ds.morph(1,0xf0f0f0).set('kneel');c.nz.set('point');c.ts.set('idle').to(-2,10,5);c.wk.set('cheer');}]];
};
BUILD['灵山']=P=>{const s=P.s,c=P.c;P.cam={d:56,p:1.1,a:0,y:6};
 box(s,0xe8dcb8,40,2,22,0,1,-14);for(let i=0;i<5;i++)box(s,0xd8ccac,14,.4,1,0,.2+i*.4,-2.4+i*-.2+1.6-i*.5);
 hall(s,0,-18,26,10,9,{wall:0xd8a020,roof:0xe8c040,col:0xb8301a,tier:1,y:2,base:1.2,basec:0xf4ecd0});sign(s,'大雄宝殿',6,1.5,0,13,-12.6,0,'#ffe890','#8a1a12');
 pagoda(s,-22,-16,7,2.4,{wall:0xe8d090,roof:0xd8a020,y:2});pagoda(s,22,-16,7,2.4,{wall:0xe8d090,roof:0xd8a020,y:2});hall(s,-24,2,7,5,4,{wall:0xd8ccb0,roof:0x3a6a5a,ry:.6});sign(s,'玉真观',2.2,.8,-22.4,4.2,4.2,.6);
 waterPlane(P,70,7,0,18,0x4aa0d0,.2);box(s,0x6a4a2a,.5,.3,7,-10,.5,18);stele(s,-14,14,'凌云渡',3.4);trees(s,10,24,32,['gui','pine'],1.5,PI*.1,PI*.9);
 cyl(s,0xf4f0e0,.8,.9,16,20,8,6);cyl(s,GOLD,1.2,1.2,.5,20,16.2,6);box(s,0xf4f0e0,3,.4,3,20,.2,6);waterPlane(P,6,5,14,7,0x7ad0e0,.25);stele(s,12,10.4,'化龙池',3.4);
 lotus(s,0,2.6,-9,3.4,0xf8c040);
 P.boat=gprop(P,6,.3,18,g=>{box(g,0x8a6a3a,7,.5,2.4,0,.2,0);for(const q of[-1,1])box(g,0x8a6a3a,7,.8,.2,0,.6,q*1.2);});P.body=hid(gprop(P,-6,.4,19,g=>{box(g,0xf0e6c8,.8,.4,2.4,0,0,0);sph(g,0xf6dcc4,.4,0,.1,1.5);}));
 P.sc=hid(gprop(P,-4,2.2,-3,g=>{for(let i=0;i<8;i++)cyl(g,i%2?0xf0e8c8:0xe8d8a0,.25,.25,1.2,(i%4)*.6-1,.3+(i>>2)*.5,0,PI/2);}));
 team(P,-18,24,{bmf:1});
 P.c.bm.forms.push(Dragon({c:0xe8c040,c2:0xfff0a0,s:1.2,fin:0xd85a1a}));P.c.bm.g.add(P.c.bm.forms[1].g);P.c.bm.forms[1].g.visible=false;P.c.bm.reset();
 P.A('rl','如来佛祖',RL({s:3.4}),0,-9,{y:3.6,act:'preach'});P.A('an','阿难',LUOHAN(1,{halo:1,skin:0xf0c8a0,beard:0}),-4.6,-4,{y:2});P.A('jy','迦叶',LUOHAN(2,{halo:1,brow:0xf0f0f0,beard:0xf0f0f0}),4.6,-4,{y:2});
 P.A('ws','文殊菩萨',H({robe:0x4a8ab0,robe2:GOLD,hat:'phoenix',halo:1,sleeve:1,wp:'sword',s:1.2,skin:0xf8e2d2}),-8,-7,{y:2,act:'pray'});P.A('px','普贤菩萨',H({robe:0xe8e8f0,robe2:GOLD,hat:'phoenix',halo:1,sleeve:1,wp:'ruyi',s:1.2,skin:0xf8e2d2}),8,-7,{y:2,act:'pray'});
 P.A('gy','观音菩萨',GY(),-11.6,-5,{y:2});P.A('ml','弥勒佛',H({bald:1,skin:0xf0c890,robe:0xd8a020,fat:1.6,belly:1,bellyc:0xf0c890,chest:1,sleeve:1,halo:1,s:1.3,neck:'beads'}),11.6,-5,{y:2,act:'laugh'});P.A('rd','燃灯古佛',RL({s:1.5,robe:0x8a6a2a,skin:0xe8c890}),15,-7,{y:2,act:'pray'});
 P.A('jd','金顶大仙',DAO(0xb8301a,{hat:'daoguan',s:1.1,beard:0}),-20,6,{});P.A('jy2','接引佛祖',H({bald:1,robe:0xd8a020,halo:1,wp:'club',sleeve:1,hat:'straw'}),8.6,18,{y:.6});
 const jg=['泼法金刚','胜至金刚','大力金刚','永住金刚'].map((n,i)=>P.A(null,n,SOLD(0x8a6a2a,{armor:GOLD,hatc:GOLD,s:1.6,wp:['jian','sword','mace','halberd'][i],skin:[0x5a8ad0,0xd85a4a,0xf0c8a0,0x4aa060][i]}),[-9,9,-13,13][i],1.5,{d:'把守灵山山门的八大金刚之一，'+n+'。'}));
 const ln=['降龙','伏虎','坐鹿','举钵','托塔','静坐','过江','骑象','笑狮','开心','探手','沉思','挖耳','布袋','芭蕉','长眉','看门','欢喜'];
 const lh=ln.map((n,i)=>P.A(null,n+'罗汉',LUOHAN(i,{wp:[0,'bowl','pagoda',0,'zhang',0,'fan','ruyi',0][i%9]}),(i%2?1:-1)*(16.5-(i>>1)%3*2.2),-12+(i>>1)*1.9-((i>>1)%3)*.3,{y:2,act:['pray','sit','idle'][i%3],r:(i%2?-1:1)*1.2,d:'十八罗汉之一，'+n+'罗汉。'}));
 P.onreset=()=>{};
 P.story=[
 [8,'十四年寒暑，十万八千里。金顶大仙在玉真观接着，引师徒上灵山。凌云渡上只有一根又细又滑的独木桥，唐僧不敢走',()=>{each([c.ts,c.wk,c.bj,c.ss],(a,i)=>a.to(-8+i*2,22+(i%2),5));c.bm.to(-2,24,5);c.jd.set('point');}],
 [9,'接引佛祖撑来一只无底船。上了船，上流头漂下一个死尸——“是你，是你！”那是唐僧脱下的凡胎',()=>{P.boat.position.x=-2;c.jy2.at(.6,18,.6);each([c.ts,c.wk,c.bj,c.ss],(a,i)=>a.to(-4+i*1.3,18,4,.6));c.bm.to(-5,22,4);},(c,u)=>{if(u>.5){P.body.visible=true;P.body.position.x=-22+(u-.5)*60;}}],
 [9,'师徒登上灵鹫高峰，在大雄宝殿前拜见如来。佛祖命阿难、迦叶引去珍楼用斋、宝阁取经',()=>{P.body.visible=false;each([c.ts,c.wk,c.bj,c.ss],(a,i)=>a.to(-3+i*2,2.6,6,.0).set('kowtow').look(c.rl));c.bm.to(8,8,6);c.rl.set('preach');}],
 [9,'阿难、迦叶索要“人事”，唐僧没有，传的竟是无字白纸。燃灯古佛差白雄尊者点破；师徒回来，献上紫金钵盂，换得有字真经五千零四十八卷',()=>{c.an.to(-3,-1,3).set('hold');c.jy.to(1,-1,3).set('hold');P.sc.visible=true;puff(P.x-4,P.y+3,P.z-3,0xffe890,2,6);c.bj.set('point');}],
 [10,'八大金刚驾云送经回长安，再返灵山受封：唐僧为旃檀功德佛，悟空为斗战胜佛，八戒为净坛使者，沙僧为金身罗汉',()=>{each([c.ts,c.wk,c.bj,c.ss],a=>a.set('pray'));each(lh,l=>l.set('pray'));},(c,u)=>{if(u>.3)once(P,'h',()=>each([c.ts,c.wk,c.bj,c.ss],(a,i)=>{flashAt(P.x+a.x,P.y+4,P.z+a.z,0xffe890,3);a.puff(0xffe890,2);}));}],
 [11,'白龙马被推入化龙池，须臾间退了毛皮，换了头角，浑身长起金鳞，化作八部天龙，盘绕在山门里的擎天华表柱上。悟空头上的金箍，自然也没了',()=>{c.bm.to(14,7,6);},(c,u)=>{if(u>.3)once(P,'m',()=>c.bm.morph(1,0xffe890));if(u>.5){c.bm.fl=true;const k=(u-.5)*2;c.bm.x=20+cos(k*9)*2.6;c.bm.z=6+sin(k*9)*2.6;c.bm.y=1+k*12;c.bm.r=-k*9;c.bm.tx=null;c.bm.mv=true;}}]];
};
