/* ================= places, part 2 ================= */
const BEAR=o=>Q(Object.assign({hd:'bear',c:0x1d1a1a,s:2,r:.55,L:1.7,leg:.6,lr:.14,claw:1,ev:1,neck:.15,hs:1.5},o));
const OXQ=(hd,c,o)=>Q(Object.assign({hd,c,s:2.2,r:.55,L:1.9,leg:.75,lr:.13,tailk:'long',tuft:0x2a2a2a,ev:1,hs:1.5,neck:.2},o));
const TIG=o=>Q(Object.assign({hd:'tiger',c:0xe09a2a,c2:0xf5ead0,stripe:1,s:1.6,tailk:'long',claw:1,ev:0xffe020,leg:.6,hs:1.3,neck:.15},o));
const DOG=o=>Q(Object.assign({hd:'dog',c:0x30302e,s:.9,L:1.2,r:.26,leg:.6,tailk:'long',neck:.3,ev:0xffe020,claw:1},o));
BUILD['蟠桃园']=P=>{const s=P.s,c=P.c;
 ring(14,21,(x,z,i)=>{if(z<12)tree(s,x,z,1.8,'peach');});ring(8,13,(x,z,i)=>{if(z<6)tree(s,x,z,1.6,'peach');},.3);
 hall(s,-15,-14,7,5,3.5,{wall:0xf0e0c8,roof:0x3a8a5a});gate(s,0,20,7,5.5,{t:'蟠桃园',roof:0x3a8a5a});
 cyl(s,0x5a3a22,.7,1,6,0,3,-5);for(let i=0;i<8;i++)sph(s,i%2?0x5aa850:0x6ab85a,R(2.4,3.2),R(-3.4,3.4),7+R(-1,1.6),-5+R(-3,3));
 P.pe=[];for(let i=0;i<12;i++){const a=i/12*PI*2;P.pe.push(P.prop(sph(P.dyn,0xf5708a,.55,cos(a)*3.8,5.6+i%3*.9,-5+sin(a)*3.4)));}
 P.A('wk','孙悟空',WK('armor'),-3,16,{wp:false});P.A('td','土地',H({robe:0x8a6a3a,hair:0xf0f0f0,beard:0xf0f0f0,bl:.4,hat:'turban',hatc:0x6a4a2a,wp:'cane',s:.85}),2,12,{});
 const ln=['锄树力士','运水力士','修桃力士'];const ls=ln.map((n,i)=>P.A(null,n,VILL(i,{wp:'hoe',hat:'turban'}),-8+i*5,6,{act:'chop',d:'蟠桃园里的'+n+'。'}));
 const fc=[['红衣仙女',0xe8402a],['青衣仙女',0x3a8ad0],['素衣仙女',0xf4f4f0],['皂衣仙女',0x3a3a44],['紫衣仙女',0x8a4ab0],['黄衣仙女',0xe8c030],['绿衣仙女',0x4aa850]];
 const fs=fc.map((f,i)=>P.A(null,f[0],FAIRY(f[1],{wp:'basket'}),-9+i*3,26,{vis:false,d:'七仙女之一，'+f[0]+'，奉王母之命来摘蟠桃。'}));
 P.story=[
 [6,'齐天大圣有官无禄，玉帝怕他闲中生事，命他代管蟠桃园。土地引他查看三千六百株桃树',()=>{c.wk.to(-2,6,4);c.td.to(2,5,3).set('point');}],
 [7,'后面一千二百株，九千年一熟，人吃了与天地齐寿。大圣支开众人，脱了冠服，爬上大树偷桃',()=>{each(ls,(l,i)=>l.to(-22+i*3,-16,6));c.td.to(22,14,5);c.wk.to(0,-1.6,5);},(c,u)=>{if(u>.55)once(P,'j',()=>c.wk.at(0,-4.2,6.5).set('eat'));}],
 [7,'拣那熟透的大桃，摘了许多，就在树枝上自在受用',()=>{c.wk.set('eat');},(c,u)=>{each(P.pe,(p,i)=>{if(u>i/12&&p.visible){p.visible=false;}});}],
 [6,'吃饱了，变作二寸长的小人儿，在浓叶之下睡着了',()=>{c.wk.size(.25).set('sleep');c.wk.puff(0xffd040,1.5);}],
 [7,'王母设蟠桃盛会，七衣仙女各顶花篮进园摘桃，寻不见大圣',()=>{each(fs,(f,i)=>f.show().to(-7.5+i*2.5,1.5+(i%2)*2,5).set('pick'));}],
 [7,'惊醒大圣。听说蟠桃会没请他，大圣念声咒语：“住！住！住！”使个定身法，把七仙女定在桃树下',()=>{c.wk.size(1).at(0,4,0).set('point');c.wk.puff(0xffd040,2);each(fs,f=>{f.set('freeze');f.puff(0xfff0a0,1.2);});}],
 [6,'大圣纵祥云奔瑶池，偷吃了仙肴仙酒，又醉闯兜率宫',()=>{c.wk.fly().set('fly').to(-30,-20,9,14);}]];
};
BUILD['大闹天宫']=P=>{const s=P.s,c=P.c;P.cam={d:45,p:1.12,a:0,y:5};
 for(let i=0;i<8;i++){const a=PI+.3+i*.36,x=cos(a)*22,z=sin(a)*20;cyl(s,0xf0f0f8,.8,.9,i%3==1?4:9,x,i%3==1?2:4.5,z);if(i%3!=1)sph(s,GOLD,1,x,9.6,z);else cyl(s,0xf0f0f8,.8,.8,4,x+3,.8,z+1,0,0,PI/2);}
 gate(s,0,-20,10,9,{c:0xf0f0f8,beam:GOLD,roof:GOLD,t:'通明殿',bg:'#1a3a8a',fg:'#ffe890'});for(let i=0;i<6;i++)banner(s,-24+i*9.6,-16,6,[0xc0201a,0x2a5a9a,0xe8b923][i%3]);
 P.cl=gprop(P,-14,13,-8,g=>cloud(g,0,0,0,4));
 P.ringp=hid(P.prop((()=>{const m=new T3.Mesh(GEO.tor,new T3.MeshBasicMaterial({color:0xf8f8ff}));m.scale.setScalar(.9);m.position.set(-13,15,-8);return m;})()));
 P.A('wk','孙悟空',WK('armor'),0,4,{act:'spin'});P.A('ltw','托塔李天王',LTW(),10,-12,{});P.A('nz','哪吒',NZ(),14,-6,{});
 P.A('jl','巨灵神',H({skin:0xc87a50,robe:0x6a2a1a,armor:0x8a6a2a,hat:'helmet',hatc:0x8a6a2a,wp:'axe',wpL:'axe',long:0,s:2.3,beard:0x8a2a1a,ev:0xffe020,claw:0}),-16,2,{});
 P.A('erl','二郎神',ERL(),20,6,{vis:false});P.A('dog','哮天犬',DOG(),22,8,{vis:false});
 const mn=['康太尉','张太尉','姚太尉','李太尉','郭申将军','直健将军'],mb=mn.map((n,i)=>P.A(null,n,SOLD([0x2a6a4a,0x6a2a6a][i%2],{wp:['blade','fork','spear'][i%3],armor:0x8a9aa8,s:1.05}),24+i%3*3,10+(i/3|0)*3,{vis:false,d:'梅山六兄弟之一，'+n+'，随二郎神擒拿大圣。'}));
 P.A('lj','太上老君',LJ(),-15,-8,{y:13.6,fl:1});P.A('gy','观音菩萨',GY(),-11,-8,{y:13.6,fl:1});P.A('mz','木吒',H({robe:0x2a6a8a,armor:0xb8c0c8,hat:'buns2',wp:'club',long:0}),-18,-7,{y:13.6,fl:1,d:'惠岸行者木吒，先下界打探，与大圣战了五六十合。'});
 P.A('lg','雷公',H({hd:'bird',fur:0x4a6ab0,robe:0x8a2a1a,wings:0x3a4a8a,wp:'hammer',wpL:'drum',long:0,bare:1}),-8,-13,{y:6,fl:1,act:'fight',d:'雷部正神，擂鼓打雷助战。'});P.A('dm','电母',FAIRY(0x8a4ab0,{wp:'mirror'}),-4,-14,{y:6,fl:1,act:'dance',d:'电母手执双镜，放出闪电。'});
 P.A('wl','王灵官',H({skin:0xc8402a,robe:0x8a2a1a,armor:GOLD,hat:'helmet',wp:'jian',eye3:1,long:0,s:1.3,beard:0xb02a1a}),4,-15,{d:'佑圣真君的佐使王灵官，在通明殿外挡住大圣。'});
 const xn=['角木蛟','亢金龙','奎木狼','井木犴'],xh=['dragon','dragon','wolf','rhino'];xn.forEach((n,i)=>P.A(null,n,H({hd:xh[i],fur:[0x3a8a5a,0xd8a020,0x6a6a7a,0x4a6a5a][i],robe:0x2a3a7a,armor:0xb8c0c8,hat:'star',wp:['spear','blade','fork','sword'][i],long:0,s:1.1}),-22+i*3.4,-11,{act:'fight',d:'二十八宿之一，'+n+'。'}));
 const sd=[];for(let i=0;i<12;i++)sd.push(P.A(null,'天兵',SOLD([0x3a5a9a,0x8a2a1a][i%2]),-20+i%6*8,12+(i/6|0)*4,{act:'fight',r:PI,d:'李天王麾下的天兵。'}));
 P.story=[
 [6,'大圣偷桃、偷酒、偷丹，反下天宫。玉帝大恼，差李天王领十万天兵，布下十八架天罗地网',()=>{each(sd,m=>m.look(c.wk));c.ltw.set('point');}],
 [7,'先锋巨灵神抡宣花斧出阵。大圣举棒劈头一下，把斧柄打作两截，巨灵神败阵而逃',()=>{c.jl.to(-4,4,6).look(c.wk).set('fight');c.wk.look(c.jl).set('fight');},(c,u)=>{if(u>.65)once(P,'f',()=>{c.jl.arm(false).puff(0xffffff,2).look(null).to(-26,-4,9);});}],
 [7,'哪吒变作三头六臂，六般兵器丫丫叉叉扑来。大圣也变三头六臂，一棒打中哪吒左臂',()=>{c.nz.to(4,4,7).look(c.wk).set('fight');c.wk.look(c.nz).set('fight');},(c,u)=>{if(u>.7)once(P,'f',()=>{c.nz.puff(0xffa020,1.5).look(null).to(24,-10,9);});}],
 [9,'观音举荐显圣二郎真君。二郎领梅山六兄弟与哮天犬赶到，二人各显“法天象地”，身高万丈，斗了三百余合',()=>{c.erl.show().to(6,5,8).look(c.wk).set('fight');c.dog.show().to(10,9,8);each(mb,(m,i)=>m.show().to(12+i%3*3,10+(i/3|0)*3,8));c.wk.look(c.erl).set('fight');},(c,u)=>{if(u>.35)once(P,'g',()=>{c.wk.size(2.6);c.erl.size(2.6);c.wk.to(-4,4,3);});}],
 [6,'太上老君在天门上捋起衣袖，取下金刚琢，望空丢将下来，正打中大圣天灵',()=>{c.wk.size(1);c.erl.size(1);c.lj.set('point');P.ringp.visible=true;},(c,u)=>{const k=Math.min(1,u*1.6);P.ringp.position.set(lerp(-14,c.wk.x,k),lerp(15,3.4,k*k),lerp(-8,c.wk.z,k));P.ringp.rotation.x=u*20;if(k>=1)once(P,'h',()=>{c.wk.set('dead').arm(false);flashAt(P.x+c.wk.x,P.y+3,P.z+c.wk.z,0xffffff,3);});}],
 [8,'大圣立不稳脚，跌了一跤，被哮天犬照腿肚子咬了一口。梅山兄弟一拥按住，勾刀穿了琵琶骨',()=>{P.ringp.visible=false;c.dog.to(c.wk.x+1.6,c.wk.z+1,10).look(c.wk).set('fight');each(mb,(m,i)=>m.to(c.wk.x+cos(i)*4,c.wk.z+sin(i)*4,8).look(c.wk).set('point'));c.erl.set('laugh');each(sd,m=>m.set('cheer'));}]];
};
BUILD['兜率宫']=P=>{const s=P.s,c=P.c;P.cam={d:39,p:1.1,a:0,y:4};
 hall(s,0,-13,16,8,6,{wall:0xe8dcc0,roof:0x6a4a9a,col:0x9a1e16,basec:0xf0f0f4,tier:1});sign(s,'兜率宫',4,1.3,0,6.6,-8.4,0,'#ffe890','#3a1a6a');
 tree(s,-16,-4,2,'pine');tree(s,17,-6,2.2,'pine');
 P.fur=gprop(P,0,0,3,g=>{cyl(g,0x8a6a3a,2.2,2.6,3.6,0,3,0);cyl(g,0x6a4a2a,2.7,2.7,.4,0,1.2,0);for(let i=0;i<3;i++)cyl(g,0x6a4a2a,.35,.25,1.4,cos(i*2.1)*2,.7,sin(i*2.1)*2);for(let i=0;i<8;i++){const a=i/8*PI*2;box(g,GOLD,.8,.12,.1,sin(a)*2.42,3.2,cos(a)*2.42,0,a,0);box(g,GOLD,.8,.12,.1,sin(a)*2.46,2.8,cos(a)*2.46,0,a,0);box(g,GOLD,.3,.12,.1,sin(a+.1)*2.36,3.6,cos(a+.1)*2.36,0,a,0);}box(g,0x1a1010,1.4,1.1,.2,0,2,2.5);});
 P.lid=gprop(P,0,4.8,3,g=>{M(g,GEO.hemi,0x8a6a3a,2.3,1.6,2.3,0,0,0);sph(g,GOLD,.5,0,1.7,0);});
 P.ff=[flame(P.dyn,-1,0,3,1.2),flame(P.dyn,1,0,3.4,1.2),flame(P.dyn,0,0,2,1.4)];P.sm=beam(P,0xffb040,1.3,0.1,0,6,3,.5);hid(P.sm);
 table(s,12,-2,5,1.5,0x6a2a1a);P.gd=[];for(let i=0;i<5;i++)P.gd.push(wprop(P,'gourd',10+i,.95,-2,2.2));
 P.A('wk','孙悟空',[WK('armor',{hat:0}),WK('fire')],-24,10,{wp:false});P.A('lj','太上老君',LJ(),0,-13,{y:9,act:'preach',d:0});
 P.A('t1','金炉童子',H({robe:0xd8a020,hat:'buns2',s:.75,wp:'fan'}),-5,5,{act:'fan',lk:{x:0,z:3},d:'看金炉的童子。后来私下凡间，成了平顶山金角大王。'});P.A('t2','银炉童子',H({robe:0xd0d8e0,hat:'buns2',s:.75,wp:'fan'}),5,5,{act:'fan',lk:{x:0,z:3},d:'看银炉的童子。后来私下凡间，成了平顶山银角大王。'});
 P.A('hd','架火道人',DAO(0x5a3a2a,{wp:'fan'}),-3.6,8,{act:'fan',lk:{x:0,z:3},d:'给八卦炉架火的道人。炉倒后落下几块火砖，化作火焰山，他被罚做了火焰山土地。'});
 P.A('ox','青牛',OXQ('qox',0x3e5a6a,{s:1.6,ev:0}),-13,-3,{act:'lie',r:.6,d:'太上老君的坐骑青牛。后来偷了金刚琢下界，成了金兜山独角兕大王。'});
 const b1=P.A(null,'天兵',SOLD(),-26,12,{vis:false}),b2=P.A(null,'天兵',SOLD(0x8a2a1a),-22,12,{vis:false});
 P.story=[
 [6,'大圣在瑶池喝得酩酊大醉，不回齐天府，一路信步走错，来到三十三天之上的兜率宫',()=>{c.wk.mact='stagger';c.wk.to(8,2,4);}],
 [7,'老君正在三层高阁朱陵丹台上与燃灯古佛讲道。丹房里五个葫芦盛满金丹，大圣倾出来，如吃炒豆一般吃了个干净',()=>{c.wk.to(11,1,3).set('eat');},(c,u)=>{each(P.gd,(g,i)=>{if(u>.3+i*.13&&g.visible){g.visible=false;puff(P.x+10+i,P.y+2,P.z-2,0xffd040,.8,3);}});}],
 [7,'后来大圣被擒，刀砍斧剁、雷打火烧，俱不能伤。老君道：“放在八卦炉中，以文武火锻炼，炼出我的丹来。”',()=>{c.wk.at(-22,12).mact=null;c.wk.set('tied').to(-5,1,5);b1.show().to(-7,2,5);b2.show().to(-3,-1,5);c.lj.at(4,-1,0).fly(false).set('point');},(c,u)=>{if(u>.8)once(P,'i',()=>{c.wk.puff(0xffa020).hide();});}],
 [8,'童子、道人架火扇风，整整炼了七七四十九日。大圣躲在“巽宫”位下，有风无火，只是被烟熏红了眼',()=>{c.wk.hide();P.sm.visible=true;each(P.ff,f=>f.userData.s=2.6);b1.to(-24,12,6);b2.to(-22,14,6);},(c,u)=>{P.sm.scale.y=1+u*14;P.sm.position.y=6+u*7;}],
 [7,'老君开炉取丹。忽喇一声，大圣蹦将出来——炼就了一双“火眼金睛”',()=>{P.sm.visible=false;c.wk.morph(1,0xff8020);c.wk.at(0,3,9).show().arm(true).to(0,9,7,0).set('spin');puff(P.x,P.y+7,P.z+3,0xff8020,4,12);each(P.ff,f=>f.userData.s=1.2);},(c,u)=>{P.lid.position.set(u*14,4.8+sin(Math.min(1,u*1.4)*PI)*9,3-u*6);P.lid.rotation.z=u*7;}],
 [8,'大圣一脚蹬倒八卦炉，老君上前来扯，被摔了个倒栽葱。几块火砖落下凡间，后来化作了八百里火焰山',()=>{c.wk.set('fight').look(c.lj);c.lj.to(3,6,5);c.t1.set('cower');c.t2.set('cower');c.hd.set('cower');},(c,u)=>{const k=Math.min(1,u*2.5);P.fur.rotation.z=k*1.45;P.fur.position.x=-k*2;if(u>.5)once(P,'l',()=>{c.lj.set('dead');c.wk.look(null).fly().to(26,30,12,-12);});}]];
 P.onreset=()=>{each(P.ff,f=>f.userData.s=1.2);};
};
BUILD['普陀山']=P=>{const s=P.s,c=P.c;P.cam={d:39,p:1.1,a:0,y:4};
 mount(s,-4,-18,13,20,0x5a9a5a);trees(s,26,9,23,'bamboo',1.5,PI*.9,PI*2.1);trees(s,6,17,23,'bamboo',1.4,.3,2.4);
 waterPlane(P,13,9,7,4,0x5ab8d8,.15);for(let i=0;i<9;i++){const x=7+R(-5,5),z=4+R(-3.4,3.4);M(s,GEO.oct,0x4a9a4a,.8,.06,.8,x,.2,z);if(i%2)lotus(s,x,.2,z,.5);}
 lotus(s,0,0,-4,2.6);cave(s,-14,-9,6,0x6a7a6a,.5,'潮音洞');stele(s,12,-8,'紫竹林');
 P.gifts=[hid(wprop(P,'zhang',-2.5,1.4,3,2)),hid(gprop(P,0,1,3,g=>{box(g,0xc8201a,2,.3,1.4,0,.15,0);for(let i=0;i<5;i++)box(g,GOLD,.05,.32,1.4,-.8+i*.4,.16,0);})),hid(gprop(P,2.5,1,3,g=>{for(let i=0;i<3;i++)tor(g,GOLD,.45,0,.1+i*.25,0);}))];
 P.gl=hid(beam(P,0xffe890,3,50,-22,0,-4,.25));
 P.A('gy','观音菩萨',GY(),0,-4,{y:1.5,act:'sit'});P.A('mz','木吒',H({robe:0x2a6a8a,armor:0xb8c0c8,hat:'buns2',wp:'club',long:0}),-5,0,{});P.A('sc','善财童子',H({robe:0xd8301a,robe2:GOLD,hat:'tuft',s:.72,skin:0xf8dcc8,long:0}),4,-1,{act:'pray',lk:{x:0,z:-4}});P.A('ln','龙女',FAIRY(0x5ac0d0,{wp:'lotus'}),-4,-4,{});
 P.A('yg','白鹦哥',Bird({c:0xf8f8f8,c2:0xe8e8f0,s:.5,hd:'rooster',fur:0xf8f8f8,span:1.1}),5,-7,{y:4,fl:1,d:'观音座前的白鹦哥。'});P.A('jy','金鱼',Fish({s:.8}),8,5,{y:-.9,d:'莲花池里日日浮头听经的金鱼。后来趁海潮泛涨走到通天河，成了灵感大王。'});
 P.A('bx','守山大神',BEAR({ev:0,s:1.5}),-12,4,{act:'idle',d:'落伽山的守山大神——正是在黑风山被菩萨收服的黑熊精。'});
 for(let i=0;i<4;i++)P.A(null,'诸天护法',SOLD(0x8a6a2a,{armor:GOLD,hatc:GOLD,wp:['halberd','sword','jian','spear'][i]}),[-9,9,-11,11][i],[8,8,12,12][i],{d:'二十四路诸天，护持普陀道场。'});
 P.A('wk','孙悟空',WK('xz'),26,24,{vis:false,fl:1,y:10});
 P.tick=t=>{const a=c.yg,k=t*.6;if(a.g.visible){a.x=cos(k)*9;a.z=-3+sin(k)*7;a.r=-k;a.mv=true;}const f=c.jy;if(f.fi==0){f.x=7+cos(t*.8)*4;f.z=4+sin(t*.8)*2.6;f.r=-t*.8;}};
 P.story=[
 [7,'如来在灵山造成三藏真经，欲传东土，要一位有法力的去寻取经人。观音菩萨上前领旨',()=>{P.gl.visible=true;c.gy.set('pray');}],
 [7,'如来赐下锦襕袈裟一领、九环锡杖一根，又有“金、紧、禁”三个箍儿',()=>{P.gl.visible=false;each(P.gifts,g=>{g.visible=true;puff(P.x+g.position.x,P.y+2,P.z+3,0xffd040,1,4);});c.gy.at(0,-1,0).set('idle');c.mz.look(c.gy).set('bow');}],
 [8,'菩萨带了惠岸行者木吒，半云半雾离了南海，一路上度化沙悟净、猪悟能、小白龙、孙悟空，往长安去寻取经人',()=>{each(P.gifts,g=>g.visible=false);c.gy.fly().set('fly').to(-26,-16,6,16);c.mz.fly().set('fly').to(-28,-13,6,15);c.sc.set('bow');c.ln.set('bow');}],
 [7,'取经路上，悟空每逢降不住的妖魔，就一个筋斗云翻到南海来求菩萨',()=>{c.gy.at(0,-1,0).fly(false).set('idle');c.mz.at(-5,0,0).fly(false);c.wk.show().to(4,5,12,0);},(c,u)=>{if(u>.7)once(P,'b',()=>c.wk.fly(false).look(c.gy).set('kowtow'));}],
 [7,'菩萨手托净瓶杨柳，随他驾云而去：收黑熊、救人参果树、降红孩儿、擒金鱼，都是从这里动身',()=>{c.wk.look(null).fly().set('fly').to(-26,-14,7,16);c.gy.fly().set('fly').to(-24,-16,7,16);}]];
};
BUILD['长安']=P=>{const s=P.s,c=P.c;P.cam={d:45,p:1.05,a:0,y:4};
 wallc(s,-24,-20,24,-20,5,0x8a8478,1.6);wallc(s,-24,-20,-24,16,5,0x8a8478,1.6);wallc(s,24,-20,24,16,5,0x8a8478,1.6);wallc(s,-24,16,-5,16,5,0x8a8478,1.6);wallc(s,5,16,24,16,5,0x8a8478,1.6);
 hall(s,0,16,9,3,3,{wall:0x9a2a1a,roof:0x4a4a52,base:5.2,basec:0x8a8478});sign(s,'长安',2.6,1.3,0,4.2,16.9,0);
 hall(s,0,-12,20,8,7,{wall:0xb8301a,roof:0xd8a020,tier:1,base:1.4});sign(s,'太极殿',4,1.3,0,9.2,-7.8,0);
 pagoda(s,-16,-10,7,2.6);sign(s,'大雁塔',.9,2.6,-16,3,-7.3,0,0,0,1);for(let i=0;i<6;i++)house(s,[14,18,13,19,-18,-13][i],[-12,-5,3,9,3,9][i],4.5,3.5,2.6,i*.2);
 box(s,0xc8c0a8,9,1,6,9,.5,2);for(const q of[-1,1])banner(s,9+q*5,2,5,0xe8b923);
 table(s,-9,3,2,2,0x6a3a1a);P.dh=hid(gprop(P,-9,7,5,g=>{const h=grp(g);h.scale.setScalar(3);ahead(h,'dragon',{ev:1});}));
 P.gh=hid(P.prop(beam(P,0x80ffb0,1,5,0,6,-4,.4)));
 P.A('tz','唐太宗',YD({robe:0xe0b020}),0,-5,{y:1.4});P.A('wz','魏征',OFFI(0x6a2a6a,{beard:1,bl:.45}),-9,4.6,{act:'sleep',r:PI/2});P.A('ys','袁守诚',DAO(0x3a5a7a,{wp:'fan',hair:0xd8d8d8,beard:0xd8d8d8}),-14,6,{});
 P.A('lw','泾河龙王',[H({robe:0xf0f0f0,hat:'bun',sleeve:1,wp:'fan'}),DK(0x5a7ab0)],-17,8,{d:0});P.A('qs','秦叔宝',SOLD(0xd8a020,{armor:0xd8a020,hatc:0xd8a020,wp:'jian',s:1.25,beard:1}),-3,-1,{});P.A('yc','尉迟恭',SOLD(0x2a2a2a,{armor:0x3a3a44,hatc:0x3a3a44,wp:'whip',s:1.25,beard:1,skin:0x6a4a3a}),3,-1,{});
 P.A('ts','唐僧',TS({wp:0}),9,2,{y:1,act:'pray',d:'此时还是长安洪福寺的高僧玄奘，被选为水陆大会的坛主。'});P.A('gy','观音菩萨',[MONK({skin:0xb89a70,robe:0x6a6a5a,s:.95,wp:'zhang',ev:0}),GY()],-2,22,{vis:false});P.A('mz','木吒',[MONK({robe:0x7a6a4a,s:.9}),H({robe:0x2a6a8a,armor:0xb8c0c8,hat:'buns2',wp:'club',long:0})],1,23,{vis:false});
 P.A('bm','白马',HORSE(0xf4f4f0,{saddle:1,manec:0xe0e0e0,tailc:0xe0e0e0}),6,10,{vis:false,d:'唐王御赐的白马。后来在鹰愁涧被小白龙吞了。'});
 const ms=[];for(let i=0;i<6;i++)ms.push(P.A(null,'僧人',MONK(),5+i%3*4,5+(i/3|0)*2.4,{act:'pray',lk:{x:9,z:2},d:'化生寺水陆大会上的僧人。'}));
 for(let i=0;i<4;i++)P.A(null,['房玄龄','杜如晦','徐茂公','萧瑀'][i],OFFI([0x8a2a1a,0x2a5a9a,0x4a2a6a,0x2a6a4a][i]),-6+i*4,-2.6+abs(i-1.5)*.4,{y:.0,d:'大唐朝臣。'});
 for(let i=0;i<8;i++)P.A(null,'长安百姓',VILL(i,i%3==0?{fem:1,hat:'bunhi',long:1,robe:0xc86a8a}:{}),R(-20,20),R(8,13),{act:['idle','point','idle','cheer'][i%4],d:'长安城里的百姓。'});
 P.story=[
 [7,'泾河龙王化作白衣秀士，与卖卦的袁守诚赌雨。他私改了降雨的时辰点数，犯了天条',()=>{c.lw.look(c.ys).set('point');c.ys.look(c.lw).set('fan');}],
 [8,'该由人曹官魏征处斩。魏征与太宗对弈时伏案一梦，梦中斩了泾河龙王，一颗龙头从云端落下',()=>{c.lw.morph(1,0x5a7ab0);P.dh.visible=true;},(c,u)=>{P.dh.position.y=7-Math.min(1,u*1.5)*6.2;P.dh.rotation.z=u*5;if(u>.5)once(P,'d',()=>c.lw.set('dead'));}],
 [7,'龙王鬼魂夜夜到宫门索命。秦叔宝、尉迟恭披挂持械守住宫门——这便是后世的门神',()=>{P.dh.visible=false;c.lw.hide();P.gh.visible=true;c.qs.to(-3,3,4).set('idle');c.yc.to(3,3,4).set('idle');},(c,u)=>{P.gh.position.x=sin(u*9)*8;P.gh.position.z=8+cos(u*7)*2;}],
 [7,'太宗游地府还魂，建水陆大会超度亡魂，选得高僧玄奘做坛主',()=>{P.gh.visible=false;c.tz.set('point');each(ms,m=>m.set('kowtow'));}],
 [8,'观音与木吒化作疥癞游僧，捧着锦襕袈裟、九环锡杖来到长安，献与玄奘',()=>{c.gy.show().to(6,5,4);c.mz.show().to(4,6.5,4);},(c,u)=>{if(u>.8)once(P,'z',()=>c.ts.arm(true));}],
 [8,'菩萨现出真身，脚踏祥云直上九霄，留下颂子：西方有妙文，程途十万八千里',()=>{c.gy.morph(1,0xffe890);c.mz.morph(1,0xffe890);c.ts.arm(true).set('kowtow');each(ms,m=>m.look(c.gy).set('kowtow'));},(c,u)=>{if(u>.3){c.gy.fl=true;c.gy.y=Math.min(9,(u-.3)*16);c.mz.fl=true;c.mz.y=Math.min(8,(u-.3)*14);}}],
 [8,'太宗赐号“三藏”，与他结为御弟，赐白马一匹。玄奘出长安西行',()=>{c.gy.hide();c.mz.hide();c.bm.show().to(-1,24,4);c.ts.to(1,24,4,0).set('idle');c.tz.to(0,6,4,0).set('bow');}]];
};
BUILD['五行山']=P=>{const s=P.s,c=P.c;P.cam={d:41,p:1.12,a:0,y:5};
 P.mt=gprop(P,0,0,-6,g=>{const hs=[13,17,20,16,12];for(let i=0;i<5;i++){M(g,GEO.cone,0x6a7a5a,4.2,hs[i],4.2,-8+i*4,hs[i]/2,0);rock(g,-8+i*4,2,2,3,3,2,0x62725a);}box(g,0x5a6a52,22,5,5,0,2.5,0);M(g,GEO.hemi,0x0c0c0e,1.5,1.3,.6,0,0,2.6);});
 P.seal=gprop(P,0,20.2,-6,g=>{box(g,GOLD,1.2,1.8,.1,0,0,.6);sign(g,'唵嘛呢叭咪吽',1,1.7,0,0,.66,0,'#a01a12','#f0c830',1);});
 P.hand=hid(gprop(P,0,34,-6,g=>{box(g,0xf0c050,9,2.4,8,0,0,0);for(let i=0;i<5;i++)cyl(g,0xf0c050,1,.9,7,-8+i*4,-1.4,1,.25);}));
 trees(s,12,15,23,['pine','round'],1.4);hut(s,-16,6,1.2,.6);
 P.A('wk','孙悟空',[WK('stone',{skirt:0x6a5a3a}),WK('xz',{hat:0})],0,-2.6,{act:'trapped',d:'被如来压在五行山下五百年，只露出头和手，饥餐铁丸，渴饮铜汁，等候取经人。'});
 P.A('ts','唐僧',TS(),-26,14,{vis:false});P.A('bm','白马',HORSE(0xf4f4f0,{saddle:1,manec:0xe0e0e0,tailc:0xe0e0e0}),-28,16,{vis:false,d:'唐王御赐的白马。'});
 P.A('lb','刘伯钦',H({robe:0x6a5a3a,long:0,hat:'turban',hatc:0x8a5a2a,wp:'fork2',beard:1,s:1.1,tiger:1}),-24,16,{vis:false});
 P.A('td','土地',H({robe:0x8a6a3a,hair:0xf0f0f0,beard:0xf0f0f0,hat:'turban',hatc:0x6a4a2a,wp:'cane',s:.85}),6,2,{d:'五行山的土地，奉如来之命监押大圣，喂他铁丸铜汁。'});P.A('jd','五方揭谛',SOLD(0x8a6a2a,{armor:GOLD,hatc:GOLD}),-7,2,{d:'奉命看守大圣的五方揭谛。'});
 P.A('tg','猛虎',TIG(),22,16,{vis:false,d:'拦路的斑斓猛虎，被悟空一棒打死，剥皮做了虎皮裙。'});
 P.story=[
 [7,'大圣一筋斗翻不出如来掌心。佛祖翻掌一扑，五指化作金、木、水、火、土五座联山，把他压在山下',()=>{P.hand.visible=true;P.mt.visible=false;P.seal.visible=false;c.wk.set('fight');c.td.hide();c.jd.hide();},(c,u)=>{const k=Math.min(1,u*1.5);P.hand.position.y=34-k*24;if(k>=1)once(P,'m',()=>{P.hand.visible=false;P.mt.visible=true;puff(P.x,P.y+6,P.z-4,0xc8b890,6,14);c.wk.set('trapped');});}],
 [7,'山顶贴上“唵嘛呢叭咪吽”六字金帖。土地、揭谛监押，饥餐铁丸，渴饮铜汁——一压五百年',()=>{P.seal.visible=true;c.td.show().set('hold');c.jd.show();}],
 [7,'五百年后，猎户刘伯钦送唐僧到两界山。山脚下喊声如雷：“我师父来也！”',()=>{c.ts.show().to(-6,6,5);c.bm.show().to(-9,9,5);c.lb.show().to(-10,5,5).set('point');c.wk.set('trapped');}],
 [8,'唐僧攀藤附葛登上山顶，望金字拜了几拜，轻轻揭下压帖',()=>{c.ts.to(-1.5,-5,4,19.5);},(c,u)=>{if(u>.8){once(P,'s',()=>c.ts.set('pray'));P.seal.position.y=20.2+(u-.8)*60;P.seal.position.x=(u-.8)*40;}}],
 [7,'“师父，你请走开些，我好出来！”一声响亮，真个是地裂山崩，悟空赤条条跳到马前',()=>{c.ts.at(-8,10,0).set('cower');c.lb.set('cower');},(c,u)=>{P.mt.position.x=sin(u*90)*.25*(1-u);if(u>.45)once(P,'x',()=>{puff(P.x,P.y+4,P.z-3,0xc8b890,6,16);c.wk.at(0,2,0).set('cheer').to(-4,8,7);});}],
 [8,'悟空拜唐僧为师，取名“孙行者”。前面跳出一只猛虎，他从耳中取出金箍棒，一棒打死，剥皮做了虎皮裙',()=>{c.ts.set('idle');c.wk.set('kowtow').look(c.ts);c.tg.show().to(4,10,9);},(c,u)=>{if(u>.5)once(P,'t',()=>{c.wk.morph(1,0xffd040).look(c.tg).set('fight');});if(u>.72)once(P,'d',()=>{c.tg.set('dead').puff(0xffffff,2);c.wk.set('laugh');});}]];
};
