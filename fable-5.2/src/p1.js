/* ================= places, part 1 ================= */
const BUILD={};
const once=(P,k,f)=>{if(!P.fl[k]){P.fl[k]=1;f();}};
const hid=o=>{o.visible=false;o.userData.h.v=false;return o;};
const each=(a,f)=>a.forEach(f);
const ring=(n,r,f,a0)=>{for(let i=0;i<n;i++){const a=(a0||0)+i/n*PI*2;f(cos(a)*r,sin(a)*r,i,a);}};
function wprop(P,k,x,y,z,s,rz){const g=grp(null,x,y,z);WPN[k](g);g.scale.setScalar(s||1);g.rotation.z=rz||0;return P.prop(g,1);}
function gprop(P,x,y,z,f){const g=grp(null,x,y,z);f(g);return P.prop(g,1);}
BUILD['花果山']=P=>{const s=P.s,c=P.c;P.cam={d:41,p:1.15,a:.12,y:5};
 mount(s,0,-24,20,36,0x5a8a4a);mount(s,-18,-17,10,20,0x4a7a44);mount(s,19,-18,11,24,0x4a7a44);box(s,0x5f7a55,11,15,4,0,7.5,-11.2);
 for(let i=0;i<12;i++)rock(s,R(-8,8),R(0,15),-9.6,R(1,2),R(1,2.4),1,0x62625a);box(s,0x101014,5,6.5,.4,0,3.2,-9.3);
 const fall=new T3.Mesh(new T3.PlaneGeometry(6,15.5),new T3.MeshBasicMaterial({map:TEXFALL,transparent:true,opacity:.82}));fall.position.set(0,7.8,-8.9);P.dyn.add(fall);
 waterPlane(P,10,7,0,-5.4,0x4aa0d0,.15);waterPlane(P,2.6,30,-11,12,0x4aa0d0,.12).rotation.y=.5;
 stele(s,5.4,-7.2,'花果山福地');stele(s,-5.4,-7.2,'水帘洞洞天');box(s,0x55555a,5,.25,1.4,0,.3,-2.2);
 trees(s,20,15,28,['peach','round','peach','pine'],1.3,-.6,PI+.6);trees(s,6,20,27,['peach','round'],1.2,PI+.8,PI*2-.8);
 rock(s,-15,1.8,4,3.6,2.6,3.2,0x7a7a70);rock(s,9,.6,-2.8,1.7,1,1.3,0x8a8a80);
 P.stone=P.prop(sph(P.dyn,0xa0a094,1.6,-15,5.2,4,1.15));P.glow=hid(beam(P,0xfff0a0,.7,46,-15,5,4,.3));
 P.eb=[hid(beam(P,0xffe040,.09,50,-15.2,7.4,4.3,.8)),hid(beam(P,0xffe040,.09,50,-14.8,7.4,4.3,.8))];
 P.A('wk','孙悟空',[WK('stone'),WK('stone',{hat:'king',cape:0xc0201a})],-15,4.6,{y:5,vis:false,d:'此时还是刚出世的石猴：仙石迸裂所生，后来第一个跳进水帘洞，被群猴拜为“美猴王”。'});
 const nm=['通背猿猴','赤尻马猴','马元帅','流元帅','崩将军','芭将军'],ms=[];
 for(let i=0;i<18;i++)ms.push(P.A(null,nm[i]||'小猴',MKY(i,i<6?{s:.8}:{}),R(-9,13),R(3,16),{act:['idle','dance','eat','cheer'][i%4],d:nm[i]?'花果山猴群中的头领，'+nm[i]+'。':'花果山水帘洞的小猴子。'}));
 P.story=[
 [5,'东胜神洲傲来国花果山顶有一块仙石，受天真地秀、日精月华，内育仙胎',()=>{P.glow.visible=true;},(c,u)=>{P.stone.scale.setScalar(1.6*(1+sin(u*50)*.05*u));}],
 [4,'一日仙石迸裂，产一石卵，见风化作一个石猴',()=>{P.stone.visible=false;P.glow.visible=false;puff(P.x-15,P.y+6,P.z+4,0xcfcfc0,3,12);c.wk.show().set('cheer');}],
 [4,'石猴目运两道金光，射冲斗府，惊动了天上的玉皇大帝',()=>{each(P.eb,b=>b.visible=true);c.wk.set('idle');each(ms,m=>m.look(c.wk).set('point'));}],
 [6,'石猴下山与群猴为伴，食草木、饮涧泉、采山花、觅树果',()=>{each(P.eb,b=>b.visible=false);c.wk.to(2,9,7,0).set('dance');each(ms,(m,i)=>m.look(null).set(i%2?'dance':'cheer'));}],
 [6,'群猴顺涧寻到源头，见一股瀑布飞泉：“哪个有本事钻进去不伤身体，就拜他为王！”',()=>{c.wk.to(1,5,5);each(ms,(m,i)=>m.to(-8+i%6*3.2,3+(i/6|0)*2.4,5).look({x:0,z:-9}).set('point'));}],
 [4,'石猴高叫“我进去！”瞑目蹲身，纵身跳入瀑布泉中',()=>{c.wk.to(0,-8.6,3.6);},(c,u)=>{c.wk.y=sin(Math.min(1,u*1.15)*PI)*4.5;if(u>.88)c.wk.hide();}],
 [5,'瀑布后面是一座铁板桥，石碣上刻着“花果山福地，水帘洞洞天”',()=>{c.wk.hide();each(ms,m=>m.set('cheer'));}],
 [4,'石猴跳出水外：“大造化！里面是个天造地设的家当！”',()=>{c.wk.at(0,-8.6,0).show().to(1,-1,6).set('cheer');puff(P.x,P.y+3,P.z-8.5,0xffffff,2,8);}],
 [8,'群猴拜石猴为王，从此高登王位，称“美猴王”',()=>{c.wk.to(9,-1.4,6).morph(1,GOLD).set('chair').look({x:2,z:8});each(ms,(m,i)=>m.to(2+i%6*2.6,3+(i/6|0)*2.2,5).look(c.wk).set('kowtow'));},(c,u)=>{if(u>.3&&!c.wk.mv)c.wk.y=1.1;}]];
};
function coral(p,x,z,s,c){const g=grp(p,x,0,z);g.scale.setScalar(s);for(let i=0;i<6;i++){const a=R(6.28),l=R(.8,1.8);cyl(g,c,.08,.16,l,cos(a)*.3,l/2,sin(a)*.3,R(-.5,.5),0,R(-.5,.5));sph(g,c,.16,cos(a)*.5,l,sin(a)*.5);}return g;}
BUILD['东海龙宫']=P=>{const s=P.s,c=P.c;P.cam={d:51,p:.98,a:0,y:5,z:2};
 hall(s,0,-14,20,9,6.5,{wall:0xa8e4ec,roof:0x2a9ab0,col:0xf0fcff,beam:0x3ac0d0,basec:0xd8f4f8,tier:1,orn:0xfff0a0,door:0x2a7a8a,win:0xe8ffff});
 hall(s,-17,-9,7,6,4,{wall:0xa8e4ec,roof:0x2a9ab0,col:0xf0fcff,basec:0xd8f4f8,ry:.5});hall(s,17,-9,7,6,4,{wall:0xa8e4ec,roof:0x2a9ab0,col:0xf0fcff,basec:0xd8f4f8,ry:-.5});
 gate(s,0,16,8,6,{c:0xe8fcff,beam:0x3ac0d0,roof:0x2a9ab0,t:'水晶宫',bg:'#0a5a6a',fg:'#e8ffff'});
 const tm=TR(0xbff4ff,.45,{emissive:0x226677});for(let i=0;i<9;i++){const m=new T3.Mesh(GEO.cone,tm);const q=R(.6,1.2);m.scale.set(q,R(4,9),q);m.position.set(R(-24,24),3,R(-22,-4));P.dyn.add(m);}
 for(let i=0;i<22;i++){const a=R(6.28),q=R(8,29);coral(s,cos(a)*q,sin(a)*q,R(.6,1.3),[0xf05a6a,0xf58ab0,0xf0a03a,0xd83a5a,0xf4f0e8][i%5]);}
 for(let i=0;i<14;i++){const a=R(6.28),q=R(6,28);rock(s,cos(a)*q,.3,sin(a)*q,R(.6,1.6),R(.4,1),R(.6,1.6),0x5a7a7a);}
 for(let i=0;i<8;i++){const a=R(6.28),q=R(6,26);M(s,GEO.hemi,0xf8e8f0,.7,.35,.7,cos(a)*q,0,sin(a)*q);sph(s,GL(0xffffff),.2,cos(a)*q,.3,sin(a)*q);}
 for(let i=0;i<6;i++){const a=R(6.28),q=R(6,26);for(let k=0;k<5;k++)cone(s,0xf0a040,.25,.9,cos(a)*q+cos(k*1.26)*.6,.12,sin(a)*q+sin(k*1.26)*.6,PI/2,0,-k*1.26+PI/2);}
 sph(s,GL(0xfff8c0),.8,0,13.6,-14);
 P.weed=[];for(let i=0;i<26;i++){const a=R(6.28),q=R(7,30),h=R(2.5,6);const m=cone(P.dyn,[0x2f8a4a,0x3aa05a,0x4a8a2a][i%3],.3,h,cos(a)*q,h/2,sin(a)*q);m.userData.ph=R(6);m.userData.h=h;P.weed.push(m);}
 const cm=new T3.Mesh(new T3.CircleGeometry(34,40).rotateX(-PI/2),new T3.MeshBasicMaterial({map:TEXCAU,blending:T3.AdditiveBlending,transparent:true,opacity:.55,depthWrite:false}));TEXCAU.repeat.set(5,5);cm.position.y=.2;P.dyn.add(cm);
 for(let i=0;i<7;i++){const m=new T3.Mesh(GEO.cone,new T3.MeshBasicMaterial({color:0xdffaff,transparent:true,opacity:.07,depthWrite:false,blending:T3.AdditiveBlending}));m.scale.set(R(2,4),34,R(2,4));m.position.set(R(-22,22),15,R(-20,16));m.rotation.z=R(-.2,.2);P.dyn.add(m);}
 const bv=[];for(let i=0;i<260;i++)bv.push(R(-28,28),R(0,30),R(-28,28));const bg=new T3.BufferGeometry();bg.setAttribute('position',new T3.Float32BufferAttribute(bv,3));P.bub=new T3.Points(bg,new T3.PointsMaterial({color:0xeaffff,size:.45,transparent:true,opacity:.8}));P.dyn.add(P.bub);const b2=P.bub.clone();b2.position.y=-30;P.bub.add(b2);
 P.pin=gprop(P,-13,0,3,g=>{cyl(g,0x22222a,1.1,1.1,24,0,12,0);for(const y of[.4,3,21,23.6])cyl(g,GOLD,1.2,1.2,.8,0,y,0);sph(g,GL(0xfff0a0),.7,0,24.6,0);box(g,0x4a6a6a,5,.6,5,0,.3,0);});
 P.aura=beam(P,0xffe890,1.7,25,-13,0,3,.22);
 P.wps=[wprop(P,'blade',4,1.2,5,2.2,.3),wprop(P,'fork',6,1.2,5,2.2,.2),wprop(P,'halberd',8,1.2,5,2.4,.1)];each(P.wps,hid);
 P.A('wk','孙悟空',[WK('xz',{hat:0}),WK('armor')],0,27,{wp:false,r:PI});
 P.A('lw','东海龙王',DK(0x2f8f7a),0,1,{});P.A('lp','龙婆',H({hd:'dragon',fur:0x3a9f8a,robe:0x8a3a8a,sleeve:1,fem:1,hat:'phoenix'}),-3,-3,{d:'东海龙王的夫人，献计说海藏里有一块天河定底神珍铁。'});
 P.A('ln','龙女',FAIRY(0x5ac0d0,{hat:'phoenix'}),3.5,-3.5,{d:'东海龙王之女，与龙婆一同提起那块神珍铁。'});
 P.A('k2','南海龙王敖钦',DK(0xc0402a,{robe:0x2a6a4a}),26,-2,{vis:false,d:'南海龙王敖钦，献出凤翅紫金冠。'});P.A('k3','西海龙王敖闰',DK(0xe8e8e0,{robe:0x2a4a9a}),28,1,{vis:false,d:'西海龙王敖闰，献出锁子黄金甲。小白龙是他的三太子。'});P.A('k4','北海龙王敖顺',DK(0x2a2a3a,{robe:0x6a2a6a}),27,4,{vis:false,d:'北海龙王敖顺，献出藕丝步云履。'});
 P.A('gui','龟丞相',H({hd:'turtle',robe:0x3a6a3a,hat:'official',wp:'tablet',sleeve:1,extra(b){M(b,GEO.hemi,0x3a5a2a,.42,.3,.5,0,.25,-.3,-PI/2);}}),5,0,{d:'龙宫的龟丞相。'});
 P.A('ys','巡海夜叉',H({hd:'demon',skin:0x3a6aa0,ev:0xffe020,hat:'wild',hair:0xb02a1a,robe:0x2a4a5a,long:0,bare:1,wp:'fork',s:1.25}),-3,13,{d:'巡海夜叉，见悟空分水而来，急忙入宫通报。'});
 const sn=['鳜都司','鲌太尉','鳝力士','鲤总兵'],sol=[];
 for(let i=0;i<4;i++)sol.push(P.A(null,sn[i],H({hd:'fishh',fur:[0xe85a2a,0x8ab0c0,0xa09040,0xe8402a][i],robe:0x2a5a6a,armor:0x8ad0d8,long:0,wp:['blade','fork','mace','spear'][i]}),4+i*2.2,7.5,{d:'龙宫水族将官'+sn[i]+'，奉命抬出兵器给悟空挑选。'}));
 for(let i=0;i<5;i++)sol.push(P.A(null,'虾兵',H({hd:'shrimp',robe:0xe86a5a,long:0,wp:'spear',bare:1,s:.95,extra(b){for(let k=0;k<4;k++)tor(b,0xd85a4a,.3,0,.1+k*.14,0);}}),-8+i*1.6,-6-(i%2),{d:'龙宫的虾兵。'}));
 for(let i=0;i<4;i++)sol.push(P.A(null,'蟹将',H({hd:'crab',robe:0xc8402a,fat:1.3,long:0,wp:'axe',wpL:'axe',s:.95}),6+i*1.8,-6-(i%2),{d:'龙宫的蟹将。'}));
 P.fish=[];for(let i=0;i<12;i++)P.fish.push(P.A(null,'游鱼',Fish({c:[0xe85a2a,0xf8d040,0x4a9ae0,0xf0f0f0][i%4],c2:[0xf8d040,0xe85a2a,0xbfe0ff,0xe84a3a][i%4],s:R(.5,1.1)}),0,0,{fl:1,d:'东海里的游鱼。'}));
 P.tick=(t)=>{each(P.weed,m=>{m.rotation.z=sin(t*1.4+m.userData.ph)*.25;m.rotation.x=cos(t*1.1+m.userData.ph)*.15;});P.bub.position.y=(t*3.2)%30;
  each(P.fish,(f,i)=>{const sp=P.scare?2.6:.5,r=(P.scare?24:10+i%4*4),a=t*sp*(i%2?1:-1)*.5+i*1.9;f.x=cos(a)*r;f.z=sin(a)*r*.8-2;f.y=5+i%5*2.4+sin(t+i)*1;f.r=-a+(i%2?0:PI);});};
 P.onreset=()=>{P.scare=0;};
 P.story=[
 [7,'美猴王嫌兵器不趁手，使个闭水法，分开水路，直入东海龙宫',()=>{c.wk.to(0,7,6);c.ys.to(-3,4,7);}],
 [5,'龙王敖广出迎。悟空道：“闻知贤邻享乐瑶宫贝阙，必有多余神器，特来告求一件。”',()=>{c.wk.look(c.lw).set('bow');c.lw.look(c.wk).set('bow');}],
 [8,'鳜都司取大捍刀，鲌太尉抬九股叉，又抬出七千二百斤的方天戟——悟空掂了掂：“轻！轻！轻！”',()=>{each(P.wps,w=>w.visible=true);c.wk.to(5,7,4).set('point');},(c,u)=>{each(P.wps,(w,i)=>{const k=(u-.3-i*.2)/.2;if(k>0&&k<1){w.position.x=4+i*2+k*22;w.position.y=1.2+sin(k*PI)*8;w.rotation.z=k*9;}if(k>=1)w.visible=false;});}],
 [7,'龙婆、龙女献计：海藏中那块天河定底的神珍铁，这几日霞光艳艳。龙王引悟空去看',()=>{c.lp.to(-2,0,3);c.ln.to(2,-1,3);c.lw.to(-9,7,3.5);c.wk.to(-11,6.5,3.5).set('idle');}],
 [8,'悟空撩衣上前，两手抱住：“再短细些更好！”——定海神针应声缩短变细',()=>{c.wk.at(-12.6,4.7).look({x:-13,z:3}).set('hold');c.lw.look(c.wk);},(c,u)=>{const k=1-u*.93;P.pin.scale.set(Math.max(.05,k*k),k,Math.max(.05,k*k));P.aura.scale.y=25*k;P.aura.position.y=12.5*k;}],
 [8,'原处的神针不见了：它化作两头金箍、中间乌铁的“如意金箍棒”，重一万三千五百斤。悟空舞将起来，水晶宫摇动，龙王胆战，虾兵蟹将缩颈藏头',()=>{P.pin.visible=false;P.aura.visible=false;puff(P.x-13,P.y+2,P.z+3,0xffe890,3,10);c.wk.arm(true).to(-5,7,5).set('spin');c.lw.set('cower');each(sol,m=>m.set('cower'));c.gui.set('cower');c.ys.set('cower');c.lp.set('cower');c.ln.set('cower');P.scare=1;}],
 [8,'悟空又要披挂。南海敖钦、西海敖闰、北海敖顺赶来，献上凤翅紫金冠、锁子黄金甲、藕丝步云履',()=>{c.wk.set('idle').look(c.k2);c.k2.show().to(3,4,7).set('hold');c.k3.show().to(5,6,7).set('hold');c.k4.show().to(4,8.5,7).set('hold');c.lw.set('bow');},(c,u)=>{if(u>.55)once(P,'m',()=>c.wk.morph(1,0xffd040));}],
 [6,'悟空穿戴齐整，使动如意棒，一路打出水路：“聒噪，聒噪！”',()=>{c.wk.look(null).set('spin').fly().to(0,30,8,6);P.scare=0;each(sol,m=>m.set('bow'));},(c,u)=>{if(u>.4)c.wk.up(34,10);}]];
};
BUILD['地府']=P=>{const s=P.s,c=P.c;P.cam={d:45,p:1.02,a:0,y:4};
 hall(s,0,-13,18,8,6,{wall:0x3a2a3a,roof:0x1a1a22,col:0x6a1a1a,beam:0x5a1a4a,basec:0x4a4a52,tier:1,orn:0x8aff9a,door:0x100808,win:0x8aff9a});sign(s,'森罗殿',5,1.7,0,6,-8.2,0,'#9affa0','#1a0a1a');
 gate(s,0,19,7,6,{c:0x2a2a32,beam:0x5a1a4a,roof:0x1a1a22,t:'幽冥界',bg:'#1a0a1a',fg:'#9affa0'});
 waterPlane(P,60,5,0,13,0x7a1a1a,.1,.85);bridge(s,0,13,8,3,PI/2,0x5a5a62);stele(s,5,16.5,'奈何桥');
 for(let i=0;i<16;i++){const a=R(6.28),q=R(16,27);rock(s,cos(a)*q,1,sin(a)*q,R(1,2.4),R(2,6),R(1,2.4),0x2a2228);}
 for(let i=0;i<8;i++)tree(s,R(-24,24),R(-22,22),R(1,1.6),'dead');
 table(s,0,-4,5,1.6,0x3a1a1a);P.book=gprop(P,0,.9,-4,g=>{box(g,0xf0e8d0,1.6,.12,1.1,0,.06,0);box(g,0x2a2a5a,1.7,.04,1.2,0,.14,0);});
 gprop(P,-12,0,2,g=>{cyl(g,0x2a2a30,1.8,1.2,1.4,0,.9,0);cyl(g,0x8a5a1a,1.6,1.6,.1,0,1.55,0);});flame(P.dyn,-12,0,2,1.8);flame(P.dyn,-13,0,2.6,1.2);
 for(let i=0;i<10;i++)flame(P.dyn,R(-24,24),R(0,1),R(-20,20),R(.6,1.2),new T3.MeshBasicMaterial({color:0x40ffa0,transparent:true,opacity:.7,depthWrite:false}),new T3.MeshBasicMaterial({color:0xd0ffe0,transparent:true,opacity:.8,depthWrite:false}));
 for(let i=0;i<4;i++)lantern(s,-9+i*6,4,-8);
 P.A('wk','孙悟空',WK('armor'),-2,24,{act:'sleep',wp:false});
 const g1=P.A('g1','勾死人',GHOST(0,{wp:'whip'}),-4,24,{d:'拿着批文来勾悟空魂魄的勾死人。'}),g2=P.A('g2','勾死人',GHOST(1,{wp:'whip'}),0,24,{d:'拿着批文来勾悟空魂魄的勾死人。'});
 const kn=['秦广王','楚江王','宋帝王','五官王','阎罗王','卞城王','泰山王','都市王','平等王','转轮王'],ks=[];
 for(let i=0;i<10;i++)ks.push(P.A('k'+i,kn[i],H({robe:[0x6a1a1a,0x2a2a5a,0x1a4a3a,0x5a2a5a,0x8a1a1a][i%5],robe2:GOLD,hat:'emperor',beard:1,bl:.45,sleeve:1,skin:[0xe8b890,0xb0b8c0,0xc89070,0xd8d0c0][i%4],s:1.12,wp:'tablet'}),-9.9+i*2.2,-7.4,{d:kn[i]=='阎罗王'?0:'十殿阎王之一：'+kn[i]+'。悟空打入森罗殿，十王慌忙出迎。'}));
 P.A('pg','判官崔珏',H({robe:0xa01a1a,robe2:0x1a1a1a,hat:'official',beard:1,bl:.5,skin:0xd8a080,wp:'brush',wpL:'book',sleeve:1,s:1.1}),4,-4.6,{});
 P.A('nt','牛头',H({hd:'cow',ev:0xffe020,robe:0x3a2a2a,long:0,bare:1,wp:'fork',s:1.4}),-6,2,{});P.A('mm','马面',H({hd:'mface',ev:0xffe020,robe:0x2a2a3a,long:0,bare:1,wp:'halberd',s:1.4}),6,2,{});
 P.A('hw','黑无常',H({robe:0x18181c,robe2:0x555555,hat:'tall',hatc:0x18181c,skin:0x8a8a90,wp:'whip',sleeve:1}),-9,8,{d:'勾魂的黑无常，高帽上写着“天下太平”。'});P.A('bw','白无常',H({robe:0xf0f0f0,robe2:0xb0b0b0,hat:'tall',hatc:0xf0f0f0,skin:0xe8e8f0,wp:'fan',sleeve:1,lip:0xd02020}),9,8,{d:'勾魂的白无常，高帽上写着“一见生财”。'});
 P.A('mp','孟婆',H({fem:1,robe:0x5a4a6a,hair:0xd8d8d8,hat:'bun',skin:0xd8c0a8,wp:'cup',sleeve:1,s:.92}),-4,17,{act:'hold'});
 P.A('dz','地藏王菩萨',H({bald:1,robe:0xd8a020,kasaya:0xb8301a,hat:'pilu',halo:1,wp:'zhang',sleeve:1,s:1.3}),15,-6,{act:'pray'});P.A('dt','谛听',Q({hd:'glion',c:0xe8e0c0,hornx:'one',s:1.2,tailk:'long',tuft:0xd8a020,claw:1,leg:.55}),18,-4,{act:'lie'});
 const gs=[];for(let i=0;i<8;i++)gs.push(P.A(null,'小鬼',GHOST(i,{s:.85}),R(-18,18),R(0,10),{act:i%2?'idle':'dance',d:'地府里当差的小鬼。'}));
 P.story=[
 [6,'美猴王醉卧松阴，梦里两个勾死人拿着批文，把他的魂灵索到“幽冥界”',()=>{g1.to(-3,16,4);g2.to(1,16,4);c.wk.set('tied').to(-1,17.5,4);}],
 [5,'悟空大怒：“老孙超出三界之外，不在五行之中！”耳中掣出金箍棒，把两个勾死人打为肉酱',()=>{c.wk.arm(true).set('fight');g1.set('cower');g2.set('cower');},(c,u)=>{if(u>.6)once(P,'k',()=>{g1.puff(0x40ffa0).hide();g2.puff(0x40ffa0).hide();});}],
 [6,'一路棒打进城，牛头马面东躲西藏，众鬼卒奔上森罗殿',()=>{c.wk.to(0,2,6).set('spin');c.nt.to(-16,4,7).set('cower');c.mm.to(16,4,7).set('cower');each(gs,m=>m.to(R(-22,22),R(-6,-2),7).set('cower'));c.hw.set('cower');c.bw.set('cower');}],
 [6,'十代冥王急整衣出迎：“上仙留名！”悟空喝令取生死簿来查',()=>{c.wk.set('point');each(ks,k=>k.set('bow'));}],
 [6,'判官捧出文簿。猴属之类单有一簿，“魂字一千三百五十号”正是孙悟空，该寿三百四十二岁',()=>{c.pg.to(1.6,-2.6,3).set('hold');c.wk.to(0,-2.2,4).set('idle');}],
 [7,'悟空拿过笔，蘸饱浓墨，把猴属名字一概勾销：“了账！今番不伏你管了！”',()=>{c.wk.arm(false).set('write');},(c,u)=>{if(u>.5)once(P,'i',()=>puff(P.x,P.y+1.6,P.z-4,0x101010,1.2,8));}],
 [7,'一路棒打出幽冥界。十王只得上天庭向玉帝告状',()=>{c.wk.arm(true).set('spin').to(0,24,7);each(ks,k=>k.set('cry'));c.dz.set('pray');}]];
};
BUILD['天宫']=P=>{const s=P.s,c=P.c;P.cam={d:47,p:1.08,a:0,y:4};
 gate(s,0,14,9,9,{c:0xf0f0f8,beam:0xe8b923,roof:0xe8b923,t:'南天门',bg:'#1a3a8a',fg:'#ffe890'});for(const q of[-1,1]){cyl(s,0xf4f4fa,.8,.9,10,q*8,5,14);sph(s,GOLD,1,q*8,10.6,14);cyl(s,0xf4f4fa,.8,.9,10,q*12,5,13);sph(s,GOLD,1,q*12,10.6,13);}
 hall(s,-8,-12,14,7,5,{wall:0xc8402a,roof:0xe0b020,col:0x9a1e16,basec:0xf0f0f4});sign(s,'御马监',3.6,1.2,-8,5.2,-7.9,0,'#ffe890','#1a3a8a');
 for(let i=0;i<5;i++){fence(s,4,-14+i*3,16,-14+i*3,0x9a6a3a);}fence(s,4,-14,4,-2,0x9a6a3a);fence(s,16,-14,16,-2,0x9a6a3a);box(s,0x7a5a3a,6,.5,1,10,.5,-1);box(s,0xd8c060,5.6,.2,.8,10,.75,-1);
 P.desk=gprop(P,-8,0,-4,g=>{table(g,0,0,3,1.4,0x7a2a1a);cyl(g,GOLD,.15,.1,.3,-.8,1,0);cyl(g,GOLD,.15,.1,.3,.8,1,0);sph(g,0xf59ab0,.25,0,1.1,0);});
 P.A('wk','孙悟空',[WK('xz',{hat:0}),WK('bmw')],3,22,{wp:false});P.A('tb','太白金星',TB(),0,22,{});
 const kk=[['增长天王',0x5a8ad0,'sword',0xd0d8e0],['广目天王',0xd85a4a,'snake',0xc04030],['持国天王',0xf0f0e8,'pipa',0x4a9a5a],['多闻天王',0x4aa060,'umbrella',0xd8b020]];
 kk.forEach((k,i)=>P.A('t'+i,k[0],H({skin:k[1],robe:0x8a2a1a,armor:k[3],hat:'helmet',hatc:k[3],wp:k[2],long:0,s:1.7,beard:1,cape:0x2a4a2a,pants:0x2a2a3a}),[-6,6,-10,10][i],[11,11,10,10][i],{d:'镇守南天门的四大天王之一，'+k[0]+'。'}));
 P.A('qy','千里眼',H({skin:0x4a8a6a,robe:0x8a5a2a,armor:0xb89a40,long:0,s:1.2,ev:0xffe020,hat:'helmet'}),-14,6,{act:'point'});P.A('sf','顺风耳',H({skin:0xc8704a,robe:0x4a6a8a,armor:0xb89a40,long:0,s:1.2,hat:'helmet',extra(b){for(const q of[-1,1])sph(b,0xc8704a,.2,q*.34,.95,0,1.6,.3);}}),14,6,{act:'idle'});
 P.A('jc','监丞',OFFI(0x2a6a4a),-11,-4,{d:'御马监的监丞，悟空问他“弼马温”是几品官。'});P.A('jf','监副',OFFI(0x4a4a8a),-5,-4,{d:'御马监的监副。'});P.A('dl','典簿',OFFI(0x6a4a2a),-13,-2,{d:'御马监的典簿。'});
 const hs=[];for(let i=0;i<9;i++)hs.push(P.A(null,'天马',HORSE([0x7a4a2a,0xf0f0ec,0x2a2a2a,0xb8803a,0xd8d0c0][i%5],{s:1.05,wings:i%3==0?0xf8f8ff:0}),6+i%3*4,-12+(i/3|0)*3.4,{act:i%2?'eat':'idle',r:PI/2,d:'御马监里的天马，被弼马温养得肉肥膘满。'}));
 const ls=[];for(let i=0;i<4;i++)ls.push(P.A(null,'力士',SOLD(0x8a2a1a,{hatc:GOLD,armor:GOLD}),[-3,3,-3,3][i],[16,16,18,18][i],{d:'把守天门的金甲力士。'}));
 P.tick=t=>{if(P.run)each(hs,(h,i)=>{const a=t*.7+i*.7;h.x=10+cos(a)*5.5;h.z=-8+sin(a)*5;h.r=-a;h.mv=true;});};
 P.onreset=()=>{P.run=0;};
 P.story=[
 [6,'太白金星奉旨招安，引悟空来到南天门外。增长天王领众天丁拦住去路，金星喝退',()=>{c.tb.to(0,6,4);c.wk.to(2.5,8,4);c.t0.set('point');}],
 [6,'玉帝道御马监缺个正堂管事，封他做“弼马温”。悟空欢欢喜喜上任去了',()=>{c.tb.to(0,2,3);c.wk.to(-6,-1,5);},(c,u)=>{if(u>.5)once(P,'m',()=>c.wk.morph(1,0xc02020));}],
 [7,'弼马温昼夜不睡，滋养马匹。不上半月，千匹天马养得肉肥膘满',()=>{c.wk.to(9,-1.5,5).set('cheer');P.run=1;}],
 [7,'一日同僚安排酒席。悟空停杯问：“我这弼马温是个甚么官衔？”——“没有品从，未入流，只可与他看马。”',()=>{P.run=0;each(hs,h=>h.set('eat'));c.wk.to(-8,-2,5).set('drink');c.jc.to(-10,-2.6,3).set('bow');c.jf.to(-6,-2.6,3).set('bow');}],
 [6,'悟空心头火起，咬牙大怒：“这般藐视老孙！”哗啦一声推倒公案',()=>{c.wk.set('push');c.jc.set('cower');c.jf.set('cower');c.dl.set('cower');},(c,u)=>{P.desk.rotation.x=-Math.min(1,u*2)*1.5;P.desk.position.z=-4-Math.min(1,u*2)*2;if(u>.4)once(P,'m',()=>c.wk.morph(0,0xffd040).arm(true));}],
 [7,'耳中取出金箍棒，一路打出南天门，回花果山竖起“齐天大圣”的旗号',()=>{c.wk.set('spin').to(0,12,8);each(ls,l=>l.set('cower'));for(let i=0;i<4;i++)c['t'+i].set('fight');},(c,u)=>{if(u>.55)once(P,'f',()=>c.wk.fly().to(30,40,14,-10));}]];
};
BUILD['凌霄宝殿']=P=>{const s=P.s,c=P.c;P.cam={d:43,p:1.12,a:0,y:5};
 hall(s,0,-14,24,10,8,{wall:0xc8402a,roof:0xe8b923,col:0x9a1e16,beam:0x2a5a9a,basec:0xf4f4fa,tier:1,base:1.6});sign(s,'凌霄宝殿',6.4,1.6,0,10.6,-8.8,0,'#ffe890','#1a3a8a');
 box(s,0xf4f4fa,10,1,7,0,.5,-5);box(s,0xb8201a,3,.06,22,0,.04,8);P.th=throne(s,0,-6,GOLD,1);
 for(let i=0;i<6;i++)for(const q of[-1,1]){cyl(s,0x9a1e16,.5,.5,9,q*(7+0),4.5,-2+i*4.4);tor(s,GOLD,.55,q*7,2+i%2,-2+i*4.4);sph(s,GOLD,.6,q*7,9.3,-2+i*4.4);}
 for(const q of[-1,1]){gprop(P,q*4,0,0,g=>{cyl(g,0xb89040,.5,.7,1.2,0,.6,0);sph(g,0xb89040,.6,0,1.5,0,.6);});}
 P.flag=hid(P.prop(banner(grp(null,5,0,4),0,0,7,0xc0201a,'齐天大圣')));
 P.A('yd','玉皇大帝',YD(),0,-6,{y:1.6,act:'chair'});P.A('wm','王母娘娘',WM(),3.2,-6.4,{y:1,act:'idle'});P.A('tb','太白金星',TB(),-4,2,{});
 const cn=[['文曲星君',0x2a5a9a,'tablet'],['武曲星君',0x8a2a1a,'sword'],['张道陵天师',0x4a2a6a,'whisk'],['许旌阳真人',0x2a6a5a,'whisk'],['邱弘济真人',0x6a5a2a,'whisk'],['葛仙翁',0x5a5a8a,'whisk'],['赤脚大仙',0x8a6a3a,'fan'],['福星',0xb8301a,'ruyi'],['禄星',0x2a7a4a,'scroll'],['南极寿星',0xd8a020,'cane']],cs=[];
 cn.forEach((k,i)=>cs.push(P.A(null,k[0],H({robe:k[1],robe2:GOLD,hat:i<2?'official':i<6?'daoguan':i==9?0:'bun',bald:i==9,hs:i==9?1.2:1,beard:i%2?0xf0f0f0:1,bl:.45,wp:k[2],sleeve:1,s:1.05}),(i%2?1:-1)*4.2,-1+(i>>1)*3,{r:(i%2?-1:1)*PI/2,d:'凌霄殿上侍立的仙卿：'+k[0]+'。'})));
 P.A('jl','卷帘大将',H({robe:0x6a4a2a,armor:0xb89a40,hat:'helmet',beard:1,wp:'spade',long:0,s:1.15}),-2.4,-4.6,{y:1});P.A('tp','天蓬元帅',H({robe:0x2a5a9a,armor:0xc8d0d8,hat:'helmet',hatc:0xc8d0d8,wp:'rake',long:0,s:1.15,cape:0x2a2a6a}),-9.5,2,{r:PI/2});
 for(let i=0;i<4;i++)P.A(null,'仙娥',FAIRY([0xf5a8c0,0xa8d8f0,0xf5e0a0,0xc0a8f0][i],{wp:i%2?'fan':'peach'}),[-3.4,5,-5,6.4][i],[-7,-7.6,-7,-7][i],{y:1,act:'fan',d:'侍立御座两旁的仙娥。'});
 for(let i=0;i<6;i++)P.A(null,'镇殿将军',SOLD(0x8a2a1a,{armor:GOLD,hatc:GOLD,wp:'halberd',s:1.2}),(i%2?1:-1)*9.6,6+(i>>1)*4,{r:(i%2?-1:1)*PI/2,d:'凌霄殿前的金甲镇殿将军。'});
 P.A('lw','东海龙王',DK(0x2f8f7a),-1.2,26,{vis:false,d:'东海龙王敖广上天告状：悟空强取了定海神针。'});P.A('qg','秦广王',H({robe:0x6a1a1a,robe2:GOLD,hat:'emperor',beard:1,sleeve:1,s:1.1,wp:'tablet'}),1.2,26,{vis:false,d:'冥司秦广王上天告状：悟空大闹森罗殿，强销生死簿。'});
 P.A('wk','孙悟空',WK('armor'),0,28,{vis:false});
 P.story=[
 [7,'东海龙王敖广、冥司秦广王先后上殿进表，告那花果山妖猴强取神针、大闹森罗、强销死籍',()=>{c.lw.show().to(-1.2,7,5).set('kneel');c.qg.show().to(1.2,7,5).set('kneel');}],
 [7,'玉帝欲遣神将擒拿。班中闪出太白长庚星：“不如降一道招安圣旨，宣上界来，授他一个官职。”',()=>{c.tb.to(0,3.4,3).set('bow');c.lw.to(-12,24,5);c.qg.to(12,24,5);}],
 [7,'悟空上殿，也不拜伏，挺身在旁，只唱个大喏：“老孙便是！”仙卿大惊失色',()=>{c.tb.to(-2,5,3);c.wk.show().to(0,6,6).set('laugh');each(cs,m=>m.set('point'));}],
 [7,'嫌弼马温官小，反下天宫，打败巨灵神与哪吒。金星二次招安：“就教他做个齐天大圣，有官无禄便了。”',()=>{c.wk.set('spin');c.tb.set('bow');c.yd.set('point');each(cs,m=>m.set('idle'));}],
 [8,'玉帝准奏。“齐天大圣”旗号立起，又赐御酒二瓶、金花十朵；蟠桃园右首起一座齐天大圣府',()=>{P.flag.visible=true;puff(P.x+5,P.y+5,P.z+4,0xffd040,3,8);c.wk.set('bow').arm(false);each(cs,m=>m.set('bow'));}],
 [5,'大圣谢恩，欢欢喜喜到齐天府去了',()=>{c.wk.arm(true).set('cheer').to(0,26,6);}]];
};
