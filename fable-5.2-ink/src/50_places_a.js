// ============ 地点框架 ============
const PLACES=[];
function place(name,desc,fn,o={}){const s=SP[name],p={name,desc,x:s.x,y:s.y,z:s.z,g:new THREE.Group(),st:G('st'),ag:new THREE.Group(),actors:[],story:[],ticks:[],cam:o.cam||[0,7.5,21],look:o.look||[0,2.4,.5],si:-1,tt:0,puffs:[]};
 p.g.position.set(s.x,s.y,s.z);p.dg=new THREE.Group();p.g.add(p.st,p.ag,p.dg);
 for(let i=0;i<3;i++){const f=G('');const m=M(WHITE,'cloud');for(let k=0;k<6;k++)f.add(S(m,.5,Math.cos(k*1.1)*.5,Math.sin(k*2.3)*.3,Math.sin(k*1.1)*.5));bake(f);f.visible=false;p.ag.add(f);p.puffs.push(f)}
 p.A=(nm,key,x,z,ry=0,ov,init)=>{const a=spawn(key,ov);a.name=nm;a.place=p;a.init={x,y:0,z,ry,s:1,v:true,act:a.rest,wp:true,...(init||{})};p.ag.add(a.g);p.actors.push(a);return a};
 p.add=(o3,x=0,y=0,z=0,ry=0)=>{o3.position.set(x,y,z);o3.rotation.y=ry;p.st.add(o3);return o3};
 p.dyn=(o3,x=0,y=0,z=0,ry=0)=>{o3.position.set(x,y,z);o3.rotation.y=ry;p.dg.add(o3);return o3};
 p.reset=()=>{for(const a of p.actors){const i=a.init;a.g.position.set(i.x,i.y,i.z);a.g.rotation.set(0,i.ry,0);a.g.scale.setScalar(i.s);a.g.visible=i.v;a.act=i.act;a.rest=i.act;a.coil=0;if(a.J.wp)a.J.wp.visible=i.wp;if(a.J.itL)a.J.itL.visible=true}p.puffs.forEach(f=>f.visible=false);p.onReset&&p.onReset()};
 if(s.y>20)p.st.add(cloudPad(36));
 fn(p);bake(p.st);
 const hit=new THREE.Mesh(geo('phit',()=>new THREE.CylinderGeometry(30,30,16,12)),HITM);hit.position.y=6;hit.userData.place=p;p.g.add(hit);p.hit=hit;
 p.reset();scene.add(p.g);PLACES.push(p);return p}
const snap=p=>p.actors.forEach(a=>{const P=a.g.position;a.s0={x:P.x,y:P.y,z:P.z}});
function runPlace(p,t,dt){if(!p.story.length)return;if(p.si<0){p.reset();p.si=0;p.tt=0;snap(p)}const s=p.story[p.si];p.tt+=dt;const u=Math.min(1,p.tt/s[0]);try{if(s[2])s[2](u,p.tt)}catch(e){if(!p._err){p._err=1;console.error(p.name,p.si,e)}}
 if(p.tt>=s[0]+.3){try{if(s[2])s[2](1,s[0])}catch(e){}p.si++;p.tt=0;if(p.si>=p.story.length)p.si=-1;else snap(p)}
 for(const f of p.ticks)f(t,dt);for(const a of p.actors)if(a.g.visible)animate(a,t,dt)}
function party(p,x,z,o={}){const d=o.dir??-1,ry=d<0?-PI/2:PI/2,r={};if(o.W!==0)r.W=p.A('孙悟空',o.wk||'悟空',x,z+1.2,ry);r.T=p.A('唐僧','唐僧',x-d*2.2,z-.4,ry);if(o.M!==0)r.M=p.A('白龙马','白龙马',x-d*4.6,z-2.4,ry);
 if(o.B!==0)r.B=p.A('猪八戒','八戒',x-d*4.4,z+1.4,ry);if(o.S!==0)r.S=p.A('沙僧','沙僧',x-d*6.6,z+.2,ry);return r}
const mats=(c,o)=>new THREE.MeshToonMaterial({color:c,gradientMap:GRAD,...o});
function scroller(k,rx,ry){const t=tex(k).clone();t.repeat.set(rx,ry);t.needsUpdate=true;return t}
function river(p,len,w,x=0,z=0,ry=0,c=0xb5d2d2,sp=.15){const t=scroller('water',w/6,len/6),m=new THREE.Mesh(new THREE.PlaneGeometry(w,len),mats(c,{map:t}));m.rotation.x=-PI/2;const g=new THREE.Group();g.add(m);g.position.set(x,.18,z);g.rotation.y=ry;m.receiveShadow=true;p.g.add(g);p.ticks.push((tt,dt)=>t.offset.y+=dt*sp);
 for(const s of[-1,1])for(let i=0;i<Math.min(14,len/8);i++)p.add(peak(R(.8,1.8),R(.5,1.3),R(99)),x+Math.cos(ry)*s*(w/2+R(.2,1))+Math.sin(ry)*R(-len/2,len/2)*.5,0,z-Math.sin(ry)*s*(w/2+R(.2,1))+Math.cos(ry)*R(-len/2,len/2)*.5);return g}
const blueFlame=(n,r,h)=>{const f=flame(n,r,h);f.traverse(m=>{if(m.isMesh)m.material=MB(m.material.color.r>.9&&m.material.color.g>.4?0x9ae8ff:0x3a8ad0)});return f};
const tickFlames=p=>{if(p._tf)return;p._tf=1;let fl=null;p.ticks.push((t)=>{if(!fl){fl=[];p.dg.traverse(o=>{if(o.userData.b)fl.push(o)})}for(const o of fl){o.scale.y=Math.max(.001,o.userData.b[0]*(.75+.35*Math.sin(t*9+o.userData.b[1]))*(o.parent.userData.k??1));o.position.y=o.scale.y/2}})};

// ============ 1 花果山 ============
place('花果山','东胜神洲傲来国花果山，山顶仙石孕育出石猴；瀑布之后便是水帘洞洞天。',p=>{
 p.add(peak(24,52,3.3),-4,0,-36);p.add(peak(15,34,5.1),21,0,-28);p.add(peak(13,27,7.7),-27,0,-20);
 p.add(B(M(0xe6e4d6,'rock@2x1'),13,17,4),0,8.5,-14);p.add(sc(S(M(0x0f0d0c),3,0,0,0),1,1.3,.3),0,3,-11.9);p.add(plaque('水帘洞',3.6,0,0,0,'#2a2320','#d8d4c6'),0,9,-11.5);
 const ft=scroller('fall',2,1);p.dyn(PL(mats(0xe6f3f5,{map:ft,transparent:true,opacity:.88}),6,7),0,3.5,-11.5);p.ticks.push((t,dt)=>ft.offset.y+=dt*.9);
 p.add(C(M(0xb5d2d2,'water@2'),5.5,5.5,.2,0,0,0,0,0,0,20),0,.12,-9);p.add(rockPile(1.6,5),-5.5,0,-8);p.add(rockPile(1.6,5),5.5,0,-8);
 for(const [x,z] of[[-14,-8],[12,-10],[16,2],[-17,3]])p.add(tree(5,0x8fae7a,{fruit:0xf4a9a0}),x,0,z);p.add(pine(8),10,0,-14);p.add(pine(7),-11,0,-13);
 p.add(B(M(0xcfccc0,'stone'),2.4,1,1.8),7,.5,-3);p.add(B(M(0xcfccc0,'stone'),2.6,2.2,.5),7,1.6,-3.9);
 p.add(peak(3,2.2,9),-9,0,1);const eggL=p.dyn(S(M(0xe9e6da,'rock'),1.5,0,0,0,.5,1.25,1),-9.4,3.4,1),eggR=p.dyn(S(M(0xe9e6da,'rock'),1.5,0,0,0,.5,1.25,1),-8.6,3.4,1);
 const K=p.A('石猴','石猴',-9,1,0,null,{y:2.2,s:.01,v:false}),old=p.A('老猴','老猴',4,5,-2.4),ms=[];for(let i=0;i<7;i++)ms.push(p.A('小猴','猴',-2+i*1.9+R(-.5,.5),5+R(-2,3),R(-1,1)*2));
 p.onReset=()=>{eggL.position.set(-9.4,3.4,1);eggR.position.set(-8.6,3.4,1);eggL.rotation.z=eggR.rotation.z=0};
 p.story=[[4.5,'花果山顶有一块仙石，自开天辟地以来，受天真地秀、日精月华',u=>{const s=1+.04*Math.sin(u*40);eggL.scale.set(.75*s,1.9*s,1.5*s);eggR.scale.copy(eggL.scale);act(ms,'idle')}],
  [4,'一日仙石迸裂，产下一个石卵，见风化作一个石猴',u=>{eggL.position.x=-9.4-u*2.2;eggR.position.x=-8.6+u*2.2;eggL.rotation.z=u*1.1;eggR.rotation.z=-u*1.1;eggL.position.y=eggR.position.y=3.4-u*2.4;vis(K,true);size(K,.01,1,u);puff(p,pos(K),Math.sin(PI*u),1);K.act='cheer';ms.forEach(m=>look(m,K))}],
  [4.5,'石猴目运两道金光，跳下山来，与群猴一同嬉戏',u=>{hop(K,-3,3,u,3,0);act(ms,'cheer')}],
  [5,'众猴来到瀑布前："哪个敢钻进去寻个源头，我等拜他为王！"',u=>{go(K,-1,-3,u);ms.forEach((m,i)=>go(m,-5+i*1.7,1+(i%2)*1.6,u));go(old,5,-1,u);if(u>=1){ms.forEach(m=>look(m,{x:0,z:-11}));old.act='point';look(old,{x:0,z:-11})}}],
  [3.5,'石猴应声高叫："我进去！我进去！"瞑目蹲身，纵身跳入瀑布',u=>{hop(K,0,-12.6,u,4,2);if(u>=1)vis(K,false);act(ms,'fear')}],
  [4,'瀑布后面原来是一座铁板桥，桥边石碣上刻着"花果山福地，水帘洞洞天"',u=>{act(ms,'idle');ms.forEach(m=>look(m,{x:0,z:-11}))}],
  [3.5,'石猴跳出水外，打了两个呵呵："大造化！里面是个天造地设的家当！"',u=>{vis(K,true);hop(K,0,-5,u,3,0);if(u>=1){K.act='laugh';turn(K,0)}}],
  [6,'群猴拜石猴为王，从此称"美猴王"，在花果山称王称圣',u=>{go(K,7,-3,seg(u,0,.4));if(u>.4){turn(K,0);pos(K).y=1;K.act='chair'}ms.forEach((m,i)=>{go(m,2+i*1.6,1.5+(i%2)*1.8,seg(u,0,.5));if(u>.5){look(m,K);m.act='kneel'}});if(u>.5){look(old,K);old.act='bow'}}]];
});
// ============ 2 东海龙宫 ============
place('东海龙宫','东海海底的水晶宫。海水向两边分开，露出一条水路直通龙宫；海藏里立着大禹治水留下的定海神针。',p=>{
 p.add(hall(15,8,5.5,{wall:0xc8ecf0,roof:0x5ab0b8,col:0x8fd8e0,beam:0x3a8a9a,door:0x2a6a7a,tiers:2,name:'水晶宫',nameC:'#e8f8ff',nameB:'#1f5a6a',base:1.2}),0,0,-15);
 for(const s of[-1,1]){p.add(pagoda(3,1.5,1.8,{wall:0xc8ecf0,roof:0x5ab0b8}),s*14,0,-12);p.add(C(M(0x8fd8e0),.45,.5,7,0,0,0,0,0,0,8),s*5,3.5,-7);p.add(S(MB(0xf4ffff),.7),s*5,7.5,-7)}
 const cor=(x,z,c,h)=>{const g=G('');for(let i=0;i<7;i++){const a=i*.9,l=h*R(.5,1);g.add(TB(M(c),[[0,0,0],[Math.cos(a)*l*.2,l*.5,Math.sin(a)*l*.2],[Math.cos(a)*l*.5,l,Math.sin(a)*l*.5]],h*.07,5,5,.6));g.add(TB(M(c),[[Math.cos(a)*l*.2,l*.5,Math.sin(a)*l*.2],[Math.cos(a+1)*l*.5,l*.85,Math.sin(a+1)*l*.5]],h*.045,3,5,.6))}p.add(g,x,0,z)};
 [[-11,2,0xd8503a,3],[-15,-5,0xf08a8a,4],[13,3,0xe8704a,3.2],[17,-4,0xd8503a,4.5],[-18,6,0xf0a060,2.5],[6,9,0xf08a8a,2],[-7,10,0xd8503a,2.2],[19,8,0xf0a0b0,3]].forEach(c=>cor(...c));
 const weeds=[];for(let i=0;i<16;i++){const a=i/16*PI*2,r=R(15,26),g=G('weed');for(let k=0;k<3;k++)g.add(TB(M(0x4a8a5a),[[k*.3,0,0],[k*.3+.4,2,.2],[k*.3-.3,4,0],[k*.3+.3,R(5,7),.1]],.12,8,4,.7));g.userData.keep=true;p.dyn(g,Math.cos(a)*r,0,Math.sin(a)*r);weeds.push(g)}
 p.add(rockPile(2.5,5),-20,0,-12);p.add(rockPile(2.5,5),21,0,-10);for(let i=0;i<10;i++)p.add(sc(S(M(i%2?0xf4e6d0:0xe8b0a0,'scale'),.5,0,0,0),1,.5,1),R(-18,18),.2,R(2,12));
 const ct=scroller('water',5,5),ca=new THREE.Mesh(new THREE.CircleGeometry(29,32),new THREE.MeshBasicMaterial({map:ct,color:0x9ff0ff,transparent:true,opacity:.35,blending:THREE.AdditiveBlending,depthWrite:false}));ca.rotation.x=-PI/2;p.dyn(ca,0,.25,0);
 const shafts=[];for(let i=0;i<5;i++){const m=new THREE.Mesh(geo('shaft',()=>new THREE.CylinderGeometry(1,3.5,30,10,1,true)),new THREE.MeshBasicMaterial({color:0xdffaff,transparent:true,opacity:.07,depthWrite:false,side:THREE.DoubleSide}));p.dyn(m,R(-16,16),15,R(-10,8));m.rotation.z=.25;shafts.push(m)}
 const bub=[];for(let i=0;i<40;i++){const b=new THREE.Mesh(sphG,MB(0xf4ffff,{transparent:true,opacity:.7}));b.scale.setScalar(R(.08,.22));b.userData.q=[R(-20,20),R(28),R(-14,12),R(.8,2)];p.dyn(b);bub.push(b)}
 const fs=[];for(let i=0;i<14;i++){const f=p.A('游鱼','鱼',0,0,0,{c:[0xe0703a,0xf0c040,0x5a9ac0,0xd85a6a][i%4],h:R(.8,1.8)});f.fq=[R(8,24),R(3,12),R(.15,.4)*(i%2?1:-1),R(7)];fs.push(f)}
 p.ticks.push((t,dt)=>{ct.offset.x+=dt*.03;ct.offset.y+=dt*.02;bub.forEach(b=>{const q=b.userData.q;q[1]=(q[1]+dt*q[3])%29;b.position.set(q[0]+Math.sin(t*2+q[1])*.3,q[1],q[2])});weeds.forEach((w,i)=>w.rotation.z=.12*Math.sin(t*1.2+i));shafts.forEach((s,i)=>s.material.opacity=.05+.04*Math.sin(t*.8+i));
  fs.forEach(f=>{const q=f.fq,a=t*q[2]+q[3];f.g.position.set(Math.cos(a)*q[0],q[1]+Math.sin(t+q[3]),Math.sin(a)*q[0]-2);f.g.rotation.y=-a+(q[2]>0?PI:0)+PI/2})});
 const pil=G('pillar');pil.add(C(M(0x2a2a30),.7,.7,15,0,7.5,0,0,0,0,12));for(const y of[.6,14.4])pil.add(C(M(GOLD),.85,.85,1.2,0,y,0,0,0,0,12));pil.add(TR(MB(0xffe890),.9,.06,0,7.5,0,PI/2));bake(pil);p.dyn(pil,10,0,-3);
 p.add(C(M(0xe8e4d8,'stone'),1.6,1.9,.5,0,0,0,0,0,0,10),10,.25,-3);
 const W=p.A('孙悟空','悟空早',-13,15,2.4,null,{wp:false}),D=p.A('东海龙王','龙王',0,-6,0),G1=p.A('龟丞相','龟丞相',-3,-5,.3),X1=p.A('虾兵','虾兵',-6,-3,.4),X2=p.A('虾兵','虾兵',5,-6,-.3),XJ=p.A('蟹将','蟹将',3,-3,-.3),YA=p.A('夜叉','小鬼',-8,-6,.5,{skin:0x4a7a9a,top:0x4a7a9a,robe:0x4a7a9a,weapon:'fork',h:1.4}),LN=p.A('龙女','龙女',-2,-8,.2);
 const blade=p.dyn(sc(weapon('blade'),2.2),-4,1.4,2);blade.rotation.z=PI/2;const all=[D,G1,X1,X2,XJ,YA,LN];
 p.onReset=()=>{pil.scale.set(1,1,1);pil.visible=true;pil.position.set(10,0,-3);pil.rotation.set(0,0,0);blade.visible=false};
 p.story=[[5,'悟空使个闭水法，分开水路，径直来到东海海底的水晶宫',u=>{go(W,-4,3,u);all.forEach(a=>look(a,W))}],
  [4.5,'"老邻居，俺老孙缺件称手的兵器，特来告求一件。"',u=>{W.act='point';look(W,D);D.act='idle';G1.act='bow'}],
  [5,'龙王命人抬出大捍刀、九股叉、方天戟，悟空掂一掂："轻！轻！轻！"',u=>{blade.visible=u<.8;go(X1,-5,2,seg(u,0,.4));go(XJ,-3,2.6,seg(u,0,.4));W.act=u>.5?'laugh':'idle';if(u>.8){blade.visible=false}}],
  [5,'龙婆献计："海藏中那块天河定底的神珍铁，这几日霞光艳艳。"龙王领悟空去看',u=>{go(D,6,-1,u);go(W,6,2,u);if(u>=1){look(W,{x:10,z:-3});look(D,{x:10,z:-3});D.act='point'}pil.children[0]&&(pil.rotation.y=u*2)}],
  [5,'这便是定海神针——如意金箍棒，重一万三千五百斤。悟空道："再细些更妙！"',u=>{W.act='cast';const s=lerp(1,.1,ez(u));pil.scale.set(s,lerp(1,.16,ez(u)),s)}],
  [3,'神针果然应声变小，飞到悟空手中；海藏里原处已空空如也',u=>{pil.position.set(lerp(10,pos(W).x,u),lerp(0,2,u),lerp(-3,pos(W).z,u));pil.rotation.z=u*1.5;if(u>=1){pil.visible=false;wp(W,true)}W.act='cast'}],
  [6,'悟空把金箍棒丢开解数，一路舞回水晶宫，唬得老龙王胆战心惊，虾兵蟹将缩颈藏头',u=>{wp(W,true);go(W,0,3,seg(u,0,.3),'spin');W.act=u<.3?'spin':(u%.2<.1?'spin':'fight');act(all,'fear')}],
  [4,'悟空又讨了一身披挂：凤翅紫金冠、锁子黄金甲、藕丝步云履，分水而去',u=>{fly(W,-14,10,16,u,'fly');act(all,'bow');all.forEach(a=>look(a,W))}]];
},{cam:[0,10,25],look:[1,3,-1]});
// ============ 3 地府 ============
place('地府','幽冥界森罗殿。勾死人把悟空的魂魄勾来，悟空大怒，打入森罗殿，强销生死簿。',p=>{
 p.add(hall(14,8,5,{wall:0x5a4a4a,roof:0x3a3a40,col:0x3a2a2a,beam:0x2a2a30,door:0x1a1414,name:'森罗殿',nameC:'#c8f0e0',nameB:'#1a1414'}),0,0,-14);p.add(gate(7,6,'幽冥界',{col:0x3a2a2a,roof:0x3a3a40,fg:'#c8f0e0',bg:'#1a1414'}),-14,0,4,PI/2);
 p.add(peak(14,30,1.2,0,0,0,M(0xb0b0b8,'rock')),-20,0,-24);p.add(peak(16,36,2.4,0,0,0,M(0xb0b0b8,'rock')),18,0,-26);p.add(peak(9,18,3.9,0,0,0,M(0xb0b0b8,'rock')),26,0,-6);
 for(const [x,z] of[[-8,-7],[8,-7],[-11,8],[11,8],[-16,-3],[17,2]]){p.add(C(M(0x3a3a40,'stone'),.25,.35,2.4),x,1.2,z);p.dyn(blueFlame(3,.5,1.3),x,2.4,z)}tickFlames(p);
 p.add(skullPile(9),-6,0,9);p.add(skullPile(7),13,0,-3);p.add(tableSet(2.6,0x3a2020),0,1,-7.5);const book=p.dyn(weapon('book'),0,2.05,-7.5);book.rotation.x=-PI/2;book.scale.setScalar(2.2);
 const W=p.A('孙悟空','悟空早',-12,5,PI/2,null,{act:'lie',x:-18}),HW=p.A('黑无常','黑无常',-16,4,PI/2),BW=p.A('白无常','白无常',-16,6,PI/2),Y=p.A('阎罗王','阎王',0,-10,0),PG=p.A('判官','判官',2.6,-8.5,-.3),NT=p.A('牛头','牛头',-5,-5,.4),MM=p.A('马面','马面',5,-5,-.4),gs=[p.A('小鬼','小鬼',-8,0,1),p.A('小鬼','小鬼',8,1,-1),p.A('小鬼','小鬼',10,6,-2)];
 p.story=[[5,'悟空醉卧松荫，梦中被两个勾死人套上绳索，踉踉跄跄拖到"幽冥界"',u=>{W.act='lie';pos(W).x=lerp(-18,-10,u);pos(HW).x=lerp(-16,-8,u);pos(BW).x=lerp(-16,-8,u);HW.act=BW.act='walk'}],
  [4,'悟空猛然醒来："幽冥界乃阎王所居，俺老孙超出三界外，怎敢来勾我！"',u=>{W.act='cheer';HW.act=BW.act='fear';look(HW,W);look(BW,W)}],
  [4.5,'掣出金箍棒，把两个勾死人打为肉酱，一路打入森罗殿',u=>{W.act='fight';go(HW,-17,10,u,'run');go(BW,-18,0,u,'run');go(W,-2,0,seg(u,.3,1),'fight');act(gs,'fear');NT.act=MM.act='fight'}],
  [4,'牛头马面东躲西藏，十代冥王忙来迎接："上仙留名！"',u=>{W.act='spin';go(NT,-9,-9,u,'run');go(MM,9,-9,u,'run');Y.act='bow';PG.act='fear'}],
  [5,'"取生死簿来！"判官捧出簿子，魂字一千三百五十号上，正是孙悟空，寿三百四十二岁',u=>{go(W,0,-4.5,seg(u,0,.4));if(u>.4){turn(W,PI);W.act='point'}PG.act='give';look(PG,W);Y.act='idle'}],
  [5,'悟空拿过笔来，把猴属之类但有名者，一概勾之，摔下簿子："了帐！了帐！今番不伏你管了！"',u=>{W.act=u<.7?'eat':'laugh';book.rotation.z=u>.7?(u-.7)*8:0;book.position.y=2.05+(u>.7?Math.sin((u-.7)/.3*PI)*1.2:0);act([Y,PG],'fear')}],
  [4,'一路棒打出幽冥界。十王只得上表玉帝，告这妖猴大闹地府',u=>{go(W,-17,5,u,'fight');act(gs,'fear');Y.act='bow'}]];
 p.onReset=()=>{book.rotation.z=0;book.position.y=2.05};
});
// ============ 4 天宫 ============
place('天宫','南天门内的御马监。玉帝招安悟空，只封他做个养马的弼马温。',p=>{
 p.add(gate(9,8,'南天门',{side:true,col:0xb8402a,roof:0xd8b040,fg:'#f7e2a0',bg:'#7a1f18'}),14,0,2,-PI/2);
 p.add(hall(12,6,4,{roof:0xd8b040,wall:0xf4e8d0,name:'御马监'}),-6,0,-15);for(let i=0;i<6;i++)p.add(fence(5),-14+i*5.2,0,-8);p.add(B(M(0x8a6a4a,'wood'),6,.6,1.2),-12,.5,-5);
 for(const s of[-1,1]){p.add(C(M(0xf4f0e6),.5,.6,7,0,0,0,0,0,0,10),14,3.5,2+s*8);p.add(S(M(GOLD),.7),14,7.4,2+s*8)}
 const W=p.A('孙悟空','悟空早',24,2,-PI/2),TB1=p.A('太白金星','太白金星',22,3.5,-PI/2),TW=p.A('增长天王','天王',11,7,PI/2),sol=[p.A('天兵','天兵',11,-3,PI/2),p.A('天兵','天兵',16,-4,PI/2),p.A('天兵','天兵',16,8,PI/2)],hs=[p.A('天马','天马',-12,-3,.6),p.A('天马','天马',-6,-4,-.3,{c:0xf4f2ea,maneC:0xd8d8d0}),p.A('天马','天马',-1,-2,.9,{c:0x3a3030}),p.A('天马','天马',-9,2,1.4,{c:0xc9a060})],JC=p.A('监丞','仙官',-3,3,1.2,{robe:0x4a8a6a});
 p.story=[[5,'太白金星奉旨招安，领着悟空驾云来到南天门外',u=>{go(TB1,17,3.5,u);go(W,19,2,u);TW.act='point';act(sol,'idle')}],
  [4,'增长天王领着众天丁，枪刀剑戟挡住天门，不肯放进。金星喝道："这是下界仙人，奉玉帝圣旨宣来！"',u=>{act(sol,'fight');W.act='laugh';TB1.act='point'}],
  [5,'玉帝传旨：除授他做个"弼马温"。悟空欢欢喜喜，到御马监上任',u=>{act(sol,'idle');TW.act='idle';go(W,-3,0,u);go(TB1,6,3,u);look(JC,W);JC.act='bow'}],
  [6,'弼马温昼夜不睡，滋养马匹，把千匹天马养得肉肥膘满',u=>{W.act='give';hs.forEach((h,i)=>{h.act='eat';look(h,W)});go(W,-7,-1,u)}],
  [5,'一日饮酒，悟空问："我这弼马温是个什么官衔？"众答："没有品从，未入流，只可与他看马。"',u=>{W.act='idle';look(W,JC);JC.act='point';look(JC,W);act(hs,'idle')}],
  [5,'悟空心头火起："老孙在花果山称王称祖，怎么哄我来替他养马！"推倒公案，取出金箍棒',u=>{W.act=u<.5?'cheer':'spin';JC.act='fear';hs.forEach((h,i)=>go(h,-16+i*3,-5+i*2,u,'run'))}],
  [4.5,'一路打出南天门，回花果山竖起"齐天大圣"的大旗',u=>{go(W,26,2,u,'fight');act(sol,'fear');TW.act='fear'}]];
});
// ============ 5 凌霄宝殿 ============
place('凌霄宝殿','玉皇大帝的金阙云宫。悟空自封齐天大圣，玉帝两番招安。',p=>{
 p.add(hall(20,10,7,{roof:0xe0b83a,wall:0xf4e0c0,col:0xb8281f,tiers:2,name:'凌霄宝殿',nameC:'#f7e2a0',nameB:'#7a1f18',base:2}),0,0,-16);p.add(throne(),0,2,-9.5);p.add(B(M(0xb8281f,'brocade@3x1'),5,.1,14),0,.06,0);
 for(const s of[-1,1])for(let i=0;i<3;i++){p.add(C(M(0xb8281f),.5,.55,8,0,0,0,0,0,0,10),s*8,4,-6+i*6);p.add(TB(M(GOLD,'scale'),[[0,0,.5],[.5,2,0],[0,4,-.5],[-.5,6,0],[0,7.6,.5]],.16,20,5),s*8,.2,-6+i*6);p.add(sc(S(M(0x8a6a2a),.9,0,0,0),1,.6,1),s*5,1.4,6);p.add(C(M(0x8a6a2a),.3,.6,1.4),s*5,.7,6)}
 const YD=p.A('玉皇大帝','玉帝',0,-9.5,0,null,{y:2.9,act:'chair'}),WM=p.A('王母娘娘','王母',3.2,-9,-.2,null,{y:2}),TB1=p.A('太白金星','太白金星',-4,-3,.9),LT=p.A('托塔李天王','托塔天王',5,-2,-.9),NZ=p.A('哪吒','哪吒',6.5,0,-1),gs=[];for(let i=0;i<6;i++)gs.push(p.A('仙卿','仙官',(i%2?1:-1)*(6+((i/2)|0)*0),(-4+((i/2)|0)*3.4),(i%2?-1:1)*PI/2,{robe:[0x8a5a9a,0xb8402a,0x4a8a6a][i%3]}));
 const W=p.A('孙悟空','悟空天',0,16,PI),fl=p.dyn(banner('齐天大圣',0xb8281f,6),-12,0,7);
 p.onReset=()=>{fl.visible=false};
 p.story=[[5,'悟空反下天宫，在花果山竖起大旗，自封"齐天大圣"',u=>{fl.visible=true;fl.scale.setScalar(ez(u));W.act='laugh';pos(W).set(-10,0,8);turn(W,.5)}],
  [5,'玉帝大怒，命托塔李天王、哪吒三太子领兵擒拿，却都败下阵来',u=>{YD.act='chair';LT.act='bow';NZ.act='bow';look(LT,YD);look(NZ,YD);W.act='spin'}],
  [5,'太白金星又奏："不若降一道招安圣旨，就教他做个齐天大圣，只是有官无禄。"',u=>{go(TB1,0,-4,seg(u,0,.4));if(u>.4){turn(TB1,PI);TB1.act='bow'}}],
  [5,'悟空二上天宫，来到凌霄宝殿前，也不拜伏，只唱个大喏',u=>{go(W,0,1,u);if(u>=1){W.act='laugh'}gs.forEach(g=>g.act='idle')}],
  [5,'玉帝道："今宣你做个齐天大圣，官品极矣，但切不可胡为。"',u=>{YD.act='point';W.act=u>.5?'bow':'idle';turn(W,PI)}],
  [5,'又在蟠桃园右首起一座齐天大圣府。大圣无事牵萦，自由自在，玉帝便教他代管蟠桃园',u=>{W.act='cheer';act(gs,'bow');TB1.act='laugh'}]];
},{cam:[0,11,30],look:[0,3.4,-2]});
// ============ 6 蟠桃园 ============
place('蟠桃园','王母娘娘的蟠桃园，三千六百株桃树。大圣监守自盗，又定住了来摘桃的七仙女。',p=>{
 p.add(gate(6,5,'蟠桃园',{roof:0xd8b040,fg:'#f7e2a0',bg:'#7a1f18'}),19,0,2,-PI/2);const ts=[[-12,-6],[-6,-10],[0,-7],[7,-10],[13,-5],[-15,3],[15,4],[-9,-1],[9,0],[-3,-14],[4,-15]];ts.forEach(([x,z],i)=>p.add(tree(6+i%3,0x7fa868,{fruit:0xf4a0a0,n:7}),x,0,z));
 for(let i=0;i<5;i++)p.add(fence(6),-14+i*7,0,-19);p.add(hut(5,4,3,{roof:0xd8b040,tile:true,wall:0xf4e0c0}),-18,0,-10,.5);
 const W=p.A('孙悟空','悟空天',-14,6,PI/2,null,{wp:false}),TD2=p.A('土地','土地',-10,8,-PI/2),tiny=p.A('孙悟空','悟空天',0,-7,0,{h:.35},{y:5.2,v:false,act:'lie',wp:false});
 const cols=[0xd8402a,0x3a8a5a,0x4a6ab8,0xe8c040,0x8a5ab0,0xf0a8b8,0xf4f4f0],nm=['红','青','素','皂','紫','黄','绿'],fa=cols.map((c,i)=>p.A(nm[i]+'衣仙女','仙女',-6+i*2,22,PI,{robe:c}));
 const pe=p.dyn(sc(weapon('peach'),3),0,0,0);
 p.onReset=()=>{pe.visible=false};
 p.story=[[5,'齐天大圣到蟠桃园上任，土地指点：前面的三千年一熟，中间的六千年，后面的九千年一熟，吃了与天地齐寿',u=>{go(W,-6,2,u);go(TD2,-8,4,u);if(u>=1)TD2.act='point'}],
  [5,'见老树枝头桃熟大半，大圣支开土地，脱了冠服，爬上大树，拣那熟透的大桃吃了一饱',u=>{go(TD2,-20,10,u);hop(W,0,-6,seg(u,.2,.7),3,4.6);if(u>.7){W.act='eat';pe.visible=true;pe.position.set(.5,7.2,-5.6)}}],
  [4,'吃饱了，变作二寸长的小人儿，在浓叶之下睡着了',u=>{pe.visible=false;morph(p,W,tiny,u);if(u>=1){tiny.act='lie';pos(tiny).y=5.2}}],
  [5,'七衣仙女奉王母懿旨，各顶花篮来摘仙桃，开蟠桃胜会',u=>{fa.forEach((f,i)=>go(f,-9+i*3,2+(i%2)*2.5,u))}],
  [4.5,'仙女攀枝摘桃，正扯着大圣睡的那一枝——大圣惊醒，现了本相',u=>{fa.forEach((f,i)=>{f.act='cast'});morph(p,tiny,W,seg(u,.4,1));if(u>=1)W.act='fight'}],
  [4.5,'"你等是哪方怪物，敢偷我桃！"仙女说蟠桃会并未请他',u=>{pos(W).y=lerp(pos(W).y,0,.1);go(W,0,-2,u);wp(W,true);W.act='point';fa.forEach(f=>{f.act='fear';look(f,W)})}],
  [5,'大圣念声咒语："住！住！住！"七仙女一个个睁睁白眼，都被定身法定在桃树之下',u=>{W.act=u<.4?'cast':'laugh';fa.forEach(f=>f.act='freeze')}],
  [4.5,'大圣纵起祥云，直奔瑶池，偷吃了仙肴仙酒，又撞进兜率宫',u=>{fly(W,-22,9,-12,u);fa.forEach(f=>f.act='freeze')}]];
});
// ============ 7 大闹天宫 ============
place('大闹天宫','十万天兵布下天罗地网。悟空大战哪吒、托塔天王，与二郎神赌斗变化。',p=>{
 p.add(gate(9,8,'通明殿',{side:true,col:0xb8402a,roof:0xd8b040,fg:'#f7e2a0',bg:'#7a1f18'}),0,0,-14);for(const s of[-1,1])for(let i=0;i<3;i++){p.add(C(M(0xf4f0e6),.5,.6,6,0,0,0,0,0,0,10),s*(12+i*5),3,-10+i*5);p.add(S(M(GOLD),.7),s*(12+i*5),6.4,-10+i*5)}
 p.add(sc(C(M(0xf4f0e6,'stone'),1,1,1,0,0,0,0,0,0,10),2,2.4,2),17,1.2,6);
 const W=p.A('孙悟空','悟空天',0,2,0),NZ=p.A('哪吒','哪吒',-9,3,PI/2),LT=p.A('托塔李天王','托塔天王',-13,-2,PI/2),EL=p.A('二郎神','二郎神',16,14,-2.4),DG=p.A('哮天犬','哮天犬',18,15,-2.4),LJ=p.A('太上老君','太上老君',14,-6,-1,{base:'cloud'},{y:7}),GY=p.A('观音菩萨','观音',17,-8,-1,null,{y:7});
 const sol=[];for(let i=0;i<8;i++)sol.push(p.A(i%4?'天兵':'巨灵神','天兵',Math.cos(i*.8)*13,Math.sin(i*.8)*10-1,0,i%4?null:{h:2.4,weapon:'axe',armor:0x8a5a2a}));
 const tm=G('');tm.add(hut(3,2.4,2,{roof:0x7c8794,tile:true,wall:0xd8a890}));tm.add(C(M(0x8a6a4a),.06,.07,4,0,2,-2.2));tm.add(PL(M2(0xb8281f),.9,.6,.5,3.6,-2.2));bake(tm);p.dyn(tm,6,0,3);
 const ring=p.dyn(TR(MB(0xf4f4ff),.5,.09),0,0,0);
 p.onReset=()=>{tm.visible=false;ring.visible=false};
 p.story=[[5,'悟空偷桃、偷酒、偷丹，搅乱蟠桃会。玉帝大恼，差十万天兵，布十八架天罗地网',u=>{sol.forEach((s,i)=>{look(s,W);s.act='fight'});W.act='spin';LT.act='point'}],
  [5,'哪吒三太子奋怒，变作三头六臂；大圣也变三头六臂，金箍棒变作三条，战了三十回合',u=>{go(NZ,-2.5,2,seg(u,0,.3),'run');NZ.act=u>.3?'fight':NZ.act;W.act='fight';look(W,NZ);pos(W).y=Math.abs(Math.sin(u*9))*1}],
  [4.5,'哪吒负痛败走，天王众将俱不能近身。观音举荐显圣二郎真君',u=>{pos(W).y=0;go(NZ,-12,5,u,'run');W.act='laugh';sol.forEach((s,i)=>go(s,Math.cos(i*.8)*17,Math.sin(i*.8)*13-1,u,'run'));GY.act='point'}],
  [5,'二郎神领梅山六兄弟、哮天犬赶来，与大圣斗了三百余合，不分胜负',u=>{go(EL,3,3,seg(u,0,.35),'run');go(DG,5,6,seg(u,0,.35),'run');if(u>.35){EL.act='fight';W.act='fight';look(W,EL);look(EL,W)}}],
  [5,'大圣摇身一变，变作一座土地庙：口作庙门，牙作门扇，尾巴不好收拾，竖在后面变作一根旗竿',u=>{const k=seg(u,0,.6);tm.visible=k>.5;tm.position.copy(pos(W));tm.scale.setScalar(Math.max(.01,ez(k*2-1)*1.3));vis(W,k<.5);size(W,1,.1,k*2);puff(p,pos(W),Math.sin(PI*k),1.5);EL.act='idle';look(EL,tm.position)}],
  [4.5,'二郎笑道："我也曾见庙宇，更不曾见一个旗竿竖在后面的——定是这猢狲！"',u=>{EL.act=u<.6?'laugh':'fight';DG.act='run';if(u>.7){tm.visible=false;vis(W,true);size(W,.1,1,(u-.7)/.3);puff(p,pos(W),Math.sin(PI*(u-.7)/.3),1.5)}}],
  [5,'两个又斗在一处。太上老君在南天门上看得真切，捋起衣袖，丢下一个金刚琢',u=>{W.act='fight';EL.act='fight';LJ.act='cast';ring.visible=u>.4;const k=seg(u,.4,1);ring.position.set(lerp(14,pos(W).x,k),lerp(9,2.6,k*k),lerp(-6,pos(W).z,k));ring.rotation.x=u*20}],
  [5,'正打中天灵，大圣立不稳脚跌了一跤；哮天犬赶上咬住腿肚子，被众神一拥按住，绳捆索绑',u=>{ring.visible=u<.2;W.act=u<.25?'hurt':'lie';go(DG,pos(W).x+1,pos(W).z+.6,seg(u,0,.4),'run');go(EL,pos(W).x+2,pos(W).z-1,seg(u,.1,.5));sol.forEach((s,i)=>go(s,Math.cos(i*.8)*4+pos(W).x,Math.sin(i*.8)*3.4+pos(W).z,seg(u,.3,1),'run'));if(u>=1)sol.forEach(s=>{look(s,W);s.act='point'})}]];
},{cam:[5,8.5,24],look:[5,2.6,2]});
// ============ 8 兜率宫 ============
place('兜率宫','三十三天之上太上老君的丹房。八卦炉炼了七七四十九日，反炼出悟空一双火眼金睛。',p=>{
 p.add(hall(14,8,5,{roof:0x5a6a8a,wall:0xf0e6d6,col:0x4a5a8a,name:'兜率宫',tiers:2}),-4,0,-15);
 const fz=G('');fz.add(LA(M(0x8a6a3a,'bagua@2x1'),[[.001,0],[1.2,0],[2,.8],[2.2,2],[1.8,3.2],[1,3.8],[.8,4.4],[1.1,4.7]],16));for(let i=0;i<3;i++){const a=i*2.1;fz.add(C(M(0x5a4a2a),.22,.3,1.2,Math.cos(a)*1.6,-.5,Math.sin(a)*1.6))}fz.add(TR(M(GOLD),2.15,.1,0,2,0,PI/2));fz.add(sc(S(M(0x1a1410),.6,0,1.6,1.9),1,1,.4));
 const lid=G('lid');lid.add(LA(M(0x8a6a3a),[[.001,.9],[.5,.8],[1.1,.3],[1.2,0]],14),S(M(GOLD),.25,0,1.05,0));const fzw=G('furn');fzw.add(fz);fzw.userData.keep=true;bake(fz);p.dyn(fzw,5,1.1,-2);p.dyn(lid,5,5.8,-2);
 const fl=p.dyn(flame(6,1.4,2.2),5,0,-2),fl2=p.dyn(flame(4,.6,2),5,5.8,-2);tickFlames(p);
 for(const [x,z] of[[-12,-6],[-9,-6],[-6,-6]]){p.add(tableSet(1.8),x,0,z);p.add(sc(weapon('gourd'),4),x,1.2,z)}p.add(pine(8),-17,0,-4);p.add(pine(7),16,0,-12);
 const LJ=p.A('太上老君','太上老君',-2,2,1.2),T1=p.A('看炉童子','童子',2,-.5,1.3),T2=p.A('扇火童子','童子',8,1,-1.3),W=p.A('孙悟空','悟空天',5,-2,0,null,{v:false,wp:false}),RL=p.A('如来佛祖','如来',-10,30,.4,{h:7},{v:false});
 const hand=G('');hand.add(S(M(0xe9bb4c),3,0,0,0,1.2,.35,1.5));for(let i=0;i<5;i++)hand.add(sc(S(M(0xe9bb4c),.75,-2.4+i*1.2,0,3.6+(i===0?-1.5:0)),1,.7,2.2));bake(hand);p.dyn(hand,0,0,0);
 p.onReset=()=>{fzw.rotation.set(0,0,0);fzw.position.set(5,1.1,-2);lid.position.set(5,5.8,-2);lid.rotation.set(0,0,0);fl.userData.k=1;fl2.userData.k=0;hand.visible=false};
 p.story=[[5,'刀砍斧剁、雷打火烧，都伤不得悟空分毫。老君奏道："待我放在八卦炉中，以文武火煅炼。"',u=>{LJ.act='point';T1.act='fan';T2.act='fan';look(T1,{x:5,z:-2});look(T2,{x:5,z:-2})}],
  [6,'悟空钻在"巽宫"位下——巽乃风也，有风则无火，只是烟熏红了眼，炼成一双火眼金睛',u=>{fl.userData.k=1+u*.8;fzw.position.x=5+.05*Math.sin(u*90);LJ.act='cast'}],
  [4,'七七四十九日，火候俱全。老君开炉取丹——',u=>{go(LJ,3,1,u);lid.position.y=5.8+u*1.5;lid.rotation.z=u*.6;fl2.userData.k=u}],
  [4,'只听炉里一声响亮，悟空将身一纵，跳出丹炉',u=>{vis(W,true);wp(W,true);pos(W).set(5,lerp(4,0,u)+Math.sin(PI*u)*6,lerp(-2,4,u));W.act='cheer';lid.position.set(5+u*6,5.8+Math.sin(PI*u)*4-u*5.4,-2-u*3);lid.rotation.z=u*5;act([T1,T2],'fear')}],
  [4.5,'呼喇一脚蹬倒八卦炉，把老君推了个倒栽葱。几块炉砖落到下界，就成了火焰山',u=>{W.act='fight';fzw.rotation.z=-ez(u)*1.45;fzw.position.y=1.1-ez(u)*.2;fzw.position.x=5+ez(u)*1.5;LJ.act=u>.4?'lie':'hurt';fl.userData.k=1-u*.6;fl2.userData.k=1-u}],
  [5,'好大圣，掣出如意棒，不分上下，直打到通明殿里、灵霄殿外',u=>{W.act='spin';go(W,-4,6,u,'fight');go(T1,-10,-3,u,'run');go(T2,14,-4,u,'run')}],
  [6,'玉帝请来西天如来佛祖。佛祖道："你若一筋斗打得出我这右手掌，便把天宫让你。"',u=>{vis(RL,true);pos(RL).set(-13,lerp(26,3,ez(u)),-4);RL.act='sit';hand.visible=u>.5;hand.position.set(-4,2.2,3);hand.scale.setScalar(.6*ez(seg(u,.5,1)));W.act='laugh';look(W,RL)}],
  [6,'悟空一路云光，见五根肉红柱子，写下"齐天大圣到此一游"——却不曾离了佛掌',u=>{pos(W).set(-4+Math.sin(u*14)*1.6,2.7+Math.abs(Math.sin(u*14))*.8,3+Math.cos(u*14)*1.2);turn(W,u*14+1.5);W.act='run'}],
  [5,'佛祖翻掌一扑，将五指化作金木水火土五座联山，唤名"五行山"，把悟空压在山下',u=>{hand.rotation.x=ez(u)*PI;hand.position.y=2.2+Math.sin(PI*u)*5-u*1.2;W.act='prone';pos(W).set(-4,lerp(2.7,0,u),3);if(u>.8)vis(W,false)}]];
 const or=p.onReset;p.onReset=()=>{or();hand.rotation.x=0};
},{cam:[0,11,29],look:[0,3.2,0]});
// ============ 9 普陀山 ============
place('普陀山','南海落伽山紫竹林，观音菩萨的道场。菩萨领如来法旨，前往东土寻访取经人。',p=>{
 p.add(peak(16,34,11.3),-10,0,-24);p.add(peak(10,22,12.7),12,0,-22);p.add(peak(8,15,14.1),22,0,-8);for(const [x,z] of[[-12,-6],[-7,-10],[9,-9],[14,-3],[-16,2],[4,-13],[-2,-11]])p.add(bamboo(8,7),x,0,z);
 p.add(C(M(0xb5d2d2,'water@2'),7,7,.2,0,0,0,0,0,0,24),0,.14,6);for(let i=0;i<7;i++){const a=i*.9;p.add(sc(lotusBase(.9),1,.6,1),Math.cos(a)*4.5,.2,6+Math.sin(a)*3.6)}
 p.add(C(M(0xe8e4d8,'stone'),3,3.4,1,0,0,0,0,0,0,12),0,.5,-4);p.add(gate(5,5,'潮音洞',{roof:0x6a8a7a}),0,0,-9);
 const GY=p.A('观音菩萨','观音',0,-4,0,null,{y:1}),HA=p.A('惠岸行者','惠岸',-6,1,.8),LN=p.A('龙女','龙女',3.5,-2.5,-.3),SC=p.A('善财童子','善财',-3.5,-2.5,.3),BX=p.A('守山大神','黑熊精',12,4,-1,{h:1.9}),YW=p.A('白鹦鹉','鹰',5,-8,0,{c:0xf8f8f0,c2:0xe8e8e0,h:.8},{y:6});
 const tr=p.dyn(G('tr',0,0,0,sc(weapon('xizhang'),1.6),at(B(M(0xffffff,'kasaya'),1.1,.3,.8),0,.6,.6)),-6,1.4,2.2);
 p.story=[[5,'如来在灵山造下三藏真经，要寻一个善信，教他苦历千山，到西天求取。观音菩萨上前领旨',u=>{GY.act='pray';HA.act='pray';SC.act='pray';YW.act='fly';pos(YW).x=5+Math.sin(u*6)*5;pos(YW).z=-8+Math.cos(u*6)*3;turn(YW,u*6+PI/2)}],
  [5,'佛祖赐下锦襕袈裟一领、九环锡杖一根，又有金、紧、禁三个箍儿',u=>{HA.act='carry';go(HA,-3,0,u,'walk');tr.position.set(pos(HA).x,1.6,pos(HA).z+.6);GY.act='idle'}],
  [5,'菩萨吩咐守山大神看守紫竹林，带了惠岸行者，脚踏祥云，离了南海',u=>{BX.act='bow';look(BX,GY);fly(GY,-3,5,4,u,'idle');go(HA,-5,6,u);tr.position.set(pos(HA).x,1.6,pos(HA).z+.6);act([LN,SC],'bow')}],
  [6,'一路东来：流沙河劝化卷帘大将，福陵山收了天蓬元帅，鹰愁涧救下小白龙，五行山下探望悟空',u=>{fly(GY,-20,12,10,u,'idle');go(HA,-18,12,u);tr.position.set(pos(HA).x,1.6,pos(HA).z+.6);YW.act='fly';pos(YW).x=Math.sin(u*5)*8}],
  [4,'四人都愿皈依正果，只等那东土的取经人到来',u=>{act([LN,SC],'pray');BX.act='idle'}]];
});
// ============ 10 长安 ============
place('长安','大唐国都长安城。太宗皇帝大办水陆大会，观音显圣，玄奘法师奉旨西行。',p=>{
 p.add(wallRun(44,5,0,-20));p.add(wallRun(30,5,-22,-5,PI/2));p.add(wallRun(30,5,22,-5,PI/2));p.add(hall(9,4,3,{roof:0x6c7a80,wall:0xb9b2a4,name:'长安',base:5.2}),0,0,-20);p.add(B(M(0x1a1410),3.4,4,1.4),0,2,-20);
 p.add(hall(13,7,5,{roof:0xe0b83a,wall:0xf4e0c0,tiers:2,name:'化生寺'}),-8,0,-10);p.add(pagoda(7,2.2,2),12,0,-10);for(const [x,z,r] of[[15,3,0],[17,9,.4],[-17,6,-.3]])p.add(hut(5,4,3,{roof:0x6c7a80,tile:true}),x,0,z,r);p.add(willow(6),-14,0,10);p.add(willow(5),9,0,10);
 p.add(banner('水陆大会',0xb8281f,6),-1.5,0,-5);p.add(tableSet(3),-8,0,-3.6);
 const TZ=p.A('唐太宗','唐太宗',-4,-2,.6),T0=p.A('玄奘法师','唐僧素',-8,-1.6,0,null,{act:'pray'}),T=p.A('唐僧','唐僧',0,0,0,null,{v:false}),OM=p.A('疥癞老僧','老者',14,12,-2.2,{robe:0x8a8a7a,hat:'monk',item:()=>at(B(M(0xffffff,'kasaya'),.5,.14,.4),0,.1,.1)}),GY=p.A('观音菩萨','观音',0,0,0,null,{v:false}),HA=p.A('惠岸行者','惠岸',16,13,-2.2),M0=p.A('白马','凡马',6,7,-PI/2);
 const os=[p.A('魏征','官员',-2,1,.2),p.A('萧瑀','官员',-1,-3,.4,{robe:0x6a4a8a}),p.A('尉迟恭','天兵',-6,2.4,.5,{armor:0x3a3a44,skin:0x6a5a4a,beard:'curly'})],mk=[p.A('僧人','僧人',-11,0,.3),p.A('僧人','僧人',-10,2,.4),p.A('僧人','僧人',-12,2.4,.5)],bx=[p.A('百姓','百姓',4,10,-2.6),p.A('百姓','妇人',7,12,-2.8),p.A('百姓','百姓',-3,12,PI,{robe:0x9a7a5a}),p.A('从者','百姓',9,6,-PI/2,{robe:0x6a7a5a})];
 p.story=[[5,'贞观十三年，唐太宗在长安化生寺大办水陆大会，选得玄奘法师做坛主',u=>{T0.act='pray';act(mk,'pray');TZ.act='idle';act(bx,'idle')}],
  [5,'观音菩萨变作一个疥癞老僧，捧着锦襕袈裟、九环锡杖，沿街叫卖',u=>{go(OM,3,5,u);go(HA,5,6.5,u);bx.forEach(b=>look(b,OM))}],
  [5,'"袈裟五千两，锡杖二千两——若有缘的，情愿送他。"太宗大喜，转赐玄奘',u=>{go(OM,-3,1,u);if(u>=1){OM.act='give';look(OM,TZ)}look(TZ,OM);TZ.act='point'}],
  [4.5,'玄奘穿了袈裟，持了宝杖，威仪济济，好似罗汉下凡',u=>{morph(p,T0,T,u,1);if(u>=1){T.act='idle';turn(T,.3)}act(os,'bow')}],
  [5,'老僧上台高叫："你只会谈小乘教法，可会谈大乘么？"——霎时现出救苦原身，托着净瓶杨柳',u=>{morph(p,OM,GY,seg(u,.3,.8));if(u>.8)pos(GY).y=lerp(0,4,(u-.8)/.2);[TZ,T,...os,...mk,...bx].forEach(a=>{a.act='bow';look(a,GY)})}],
  [5,'半空落下一张简帖："西方有妙文，程途十万八千里。"玄奘上前："贫僧愿效犬马之劳，求取真经！"',u=>{fly(GY,-6,16,-6,u,'idle');T.act='bow';look(T,TZ);TZ.act='cheer'}],
  [6,'太宗御赐"御弟圣僧"，送出关外。唐僧别了长安，带着两个从者，骑白马西行',u=>{go(T,6,5,seg(u,0,.4));if(u>.4){go(T,-2,8,seg(u,.4,1));pos(M0).set(pos(T).x-1.4,0,pos(T).z+.2);M0.act='walk';turn(M0,-PI/2)}[TZ,...os].forEach(a=>{a.act='idle';look(a,T)});act(bx,'cheer')}]];
});
// ============ 11 五行山 ============
place('五行山','如来五指所化的五行山，又名两界山。悟空被压五百年，直到唐僧揭去山顶的六字真言帖。',p=>{
 const hs=[[-9,14,10],[-4.5,18,11],[0,22,12],[4.5,17,11],[9,12,9]],pk=hs.map((h,i)=>p.dyn(peak(h[2]*.55,h[1],40+i*1.7),h[0],0,-8));p.add(peak(12,10,46),0,0,-9);
 p.add(B(M(0xe8e4d8,'stone'),2.6,1.4,.5),0,.7,-2.4);const seal=p.dyn(plaque('唵嘛呢叭咪吽',5,0,0,0,'#b8281f','#f0d890'),0,22.6,-7.6);p.add(pine(6),13,0,-2);p.add(pine(7),-14,0,-3);p.add(hut(4,3,2.4),17,0,5,-.6);
 const W=p.A('孙悟空','悟空早',0,-2.6,0,null,{act:'prone',wp:false}),W2=p.A('孙悟空','悟空',0,0,0,null,{v:false}),T=p.A('唐僧','唐僧',20,5,-PI/2),M0=p.A('白马','凡马',22.5,3,-PI/2),LB=p.A('刘伯钦','猎户',18,6.5,-PI/2),TD2=p.A('土地','土地',-6,3,1);
 p.onReset=()=>{pk.forEach((m,i)=>{m.position.set(hs[i][0],0,-8);m.rotation.set(0,0,0);m.visible=true});seal.position.set(0,22.6,-7.6);seal.visible=true};
 p.story=[[5,'五百年前，如来翻掌化作五行山压住悟空，山顶贴着一张"唵嘛呢叭咪吽"六字金帖',u=>{W.act='prone';TD2.act='give';look(TD2,W)}],
  [4.5,'渴饮溶铜，饥餐铁丸。悟空只露出头和手，眼巴巴等那取经人',u=>{W.act='prone'}],
  [5,'这日猎户刘伯钦送唐僧到两界山，忽听山脚下喊声如雷："我师父来也！我师父来也！"',u=>{go(T,8,4,u);go(M0,11,2.5,u);go(LB,7,6,u);if(u>=1){look(T,W);LB.act='point'}}],
  [5,'"师父，我是五百年前大闹天宫的齐天大圣。你上山揭了如来的金字压帖，我就出来了。"',u=>{go(T,2,1,u);if(u>=1)look(T,W);W.act='prone'}],
  [5,'唐僧攀藤附葛爬上山顶，对金字拜了几拜。一阵香风，把压帖刮在空中',u=>{vis(T,u<.2||u>.9);T.act='pray';if(u>.5){seal.position.y=22.6+(u-.5)*30;seal.position.x=(u-.5)*20}}],
  [4,'"师父走远些！"只听一声响亮，真个是地裂山崩',u=>{go(T,10,6,u,'run');go(LB,13,8,u,'run');go(M0,14,3,u,'run');pk.forEach((m,i)=>{m.position.x=hs[i][0]+.3*Math.sin(u*80+i)})}],
  [4,'五座山峰向两边崩开，悟空赤条条跳将出来',u=>{pk.forEach((m,i)=>{const d=(i-2);m.position.x=hs[i][0]+d*ez(u)*5+(i===2?ez(u)*0:0);m.rotation.z=-d*ez(u)*.35;if(i===2)m.position.z=-8-ez(u)*9});morph(p,W,W2,u);if(u>.5){pos(W2).z=lerp(-2.6,3,(u-.5)*2);W2.act='cheer';wp(W2,false)}}],
  [5,'对唐僧拜了四拜："师父，我出来也！"唐僧给他起了个混名，叫"孙行者"',u=>{go(W2,7,5,seg(u,0,.4));if(u>.4){look(W2,T);W2.act='kneel'}look(T,W2);T.act='idle'}],
  [5,'后来观音传下紧箍咒，哄悟空戴上了金箍。师徒二人，自此西行',u=>{wp(W2,true);W2.act='idle';go(W2,-6,6,seg(u,.2,1));go(T,-3,6,seg(u,.3,1));go(M0,0,5,seg(u,.3,1));LB.act='bow'}]];
});
// ============ 12 鹰愁涧 ============
place('鹰愁涧','蛇盘山鹰愁涧。涧中小白龙一口吞了唐僧的白马，后经观音点化，变作白龙马。',p=>{
 river(p,90,9,-3,0,0,0xa8cdd0,.5);p.add(peak(13,30,21),-16,0,-18);p.add(peak(12,26,22.7),10,0,-20);p.add(peak(8,18,23),-20,0,6);p.add(pine(7),-11,0,-6);p.add(pine(6),5,0,-10);
 p.add(stoneTablet('鹰愁涧',3),8,0,-3);
 const T=p.A('唐僧','唐僧',22,3,-PI/2),W=p.A('孙悟空','悟空',20,5,-PI/2),M0=p.A('白马','凡马',24,1.5,-PI/2),DR=p.A('小白龙','小白龙',-3,-6,0,null,{y:-5,v:false}),GY=p.A('观音菩萨','观音',-8,-30,0,null,{y:14,v:false}),MA=p.A('白龙马','白龙马',0,0,0,null,{v:false}),TD2=p.A('土地','土地',12,8,-1,null,{v:false});
 p.story=[[5,'师徒行到蛇盘山鹰愁涧，只见涧水澄清，连鸦鹊都不敢飞过',u=>{go(W,9,5,u);go(T,11,3,u);go(M0,5,1.5,u);if(u>=1)M0.act='eat'}],
  [4.5,'忽然涧中一声响亮，钻出一条白龙，推波掀浪，撺上崖来',u=>{vis(DR,true);pos(DR).set(-3,lerp(-5,3,ez(u)),lerp(-6,0,u));turn(DR,PI/2);W.act='fight';look(W,DR)}],
  [4,'悟空慌忙抱起师父就走。那龙赶不上，把白马连鞍辔一口吞下肚去，潜入涧中',u=>{go(T,16,6,u,'run');go(W,14,6,u,'run');pos(DR).set(lerp(-3,4,Math.sin(PI*u)),3-u*2,1.5*Math.sin(PI*u));size(M0,1,.01,seg(u,.4,.6));if(u>.6){vis(M0,false);pos(DR).y=lerp(1,-5,(u-.6)/.4)}}],
  [5,'"还我马来！"悟空使出翻江搅海的神通，把鹰愁涧搅得似九曲黄河泛涨',u=>{vis(DR,u>.3);go(W,3,2,seg(u,0,.3),'run');W.act='spin';pos(DR).set(-3+Math.sin(u*9)*2,lerp(-4,2.5,seg(u,.3,.6)),-1);turn(DR,PI/2);T.act='pray'}],
  [5,'小龙斗不过，变作水蛇钻入草中。悟空唤出土地，才知要请观音菩萨',u=>{pos(DR).y=lerp(2.5,-5,u);vis(TD2,true);puff(p,pos(TD2),Math.sin(PI*seg(u,0,.3)),1,1);look(W,TD2);W.act='point';TD2.act='bow'}],
  [5,'菩萨驾云而来："这是西海敖闰之子，我亲奏玉帝，讨他来给取经人做个脚力。"',u=>{vis(GY,true);pos(GY).set(-8,lerp(14,3,ez(u)),lerp(-20,-3,ez(u)));vis(DR,true);pos(DR).set(-3,lerp(-5,1.6,u),1);turn(DR,-.5);W.act='idle';T.act='bow';look(T,GY)}],
  [5,'菩萨摘了小龙项下明珠，用杨柳枝蘸甘露一拂，吹口仙气，喝声"变！"——那龙即变作白马',u=>{GY.act='cast';pos(MA).set(-1,0,3);turn(MA,PI/2);const k=seg(u,.3,1);vis(DR,k<.5);size(DR,1,.2,k*2);vis(MA,k>=.5);size(MA,.1,1,k*2-1);puff(p,{x:-1,y:0,z:3},Math.sin(PI*k),1.6)}],
  [5,'从此白龙马驮着唐僧，万水千山，直到西天',u=>{vis(TD2,false);fly(GY,-10,16,-20,u,'idle');go(MA,6,3,u);go(T,8,3.4,u);go(W,4,5,u);if(u>=1){T.act='bow';look(T,GY)}}]];
});
// ============ 13 黑风山 ============
place('黑风山','观音禅院背后的黑风山黑风洞。黑熊精趁火盗走锦襕袈裟，悟空请来观音，才将他收服。',p=>{
 p.add(cave(5.5,'黑风洞',{m:M(0xbfc0bc,'rock'),seed:31}),-9,0,-12);p.add(peak(12,26,33,0,0,0,M(0xbfc0bc,'rock')),-22,0,-14);p.add(hall(9,6,4,{roof:0x6c7a80,name:'观音禅院'}),13,0,-12);p.add(pine(8),-17,0,-2);p.add(pine(7),2,0,-13);p.add(pine(6),-3,0,-16);
 const fl=p.dyn(flame(7,3.4,6),13,2,-12);tickFlames(p);const ks=p.dyn(B(M(0xffffff,'kasaya'),1.2,.25,.9),0,0,0);
 const W=p.A('孙悟空','悟空',16,5,-PI/2),T=p.A('唐僧','唐僧',19,4,-PI/2),JC=p.A('金池长老','金池长老',10,-5,0),BM=p.A('黑熊精','黑熊精',-9,-8,.3,null,{v:false}),BR=p.A('黑熊精（原形）','大黑熊',-14,3,PI/2),GY=p.A('观音菩萨','观音',-2,-30,0,null,{y:14,v:false}),xs=[p.A('小妖','狼妖',-13,-6,.5),p.A('小妖','小妖',-5,-7,-.2),p.A('苍狼精凌虚子','狼妖',-12,8,1.2,{robe:0x6a8a9a,skirt:'long',hat:'dao',weapon:'whisk',h:1.6})];
 p.onReset=()=>{fl.userData.k=.01;ks.visible=false};
 p.story=[[5,'观音禅院的金池长老见了唐僧的锦襕袈裟，起了贪心，夜里放火要烧死师徒',u=>{JC.act='point';fl.userData.k=u;go(T,22,6,u);W.act='laugh'}],
  [5,'火光惊动了黑风山的妖怪。一只大黑熊趁哄打劫，直入方丈，把袈裟一卷而去',u=>{fl.userData.k=1;go(BR,9,-6,seg(u,0,.5),'run');if(u>.5){ks.visible=true;go(BR,-9,-5,seg(u,.5,1),'run');ks.position.set(pos(BR).x,2.3,pos(BR).z)}JC.act='fear'}],
  [4.5,'回到黑风洞前，黑熊摇身一变，现出人形：铁盔乌金甲，皂罗袍，手提黑缨枪',u=>{fl.userData.k=1-u;ks.visible=false;morph(p,BR,BM,u);if(u>=1){turn(BM,.6);BM.act='laugh'}}],
  [5,'悟空寻上门来："还我袈裟！"与黑熊精在洞口斗到红日当午，不分胜负',u=>{go(W,-5,-3,seg(u,0,.35),'run');if(u>.35){W.act='fight';BM.act='fight';look(W,BM);look(BM,W)}act(xs,'cheer')}],
  [5,'悟空请来观音。菩萨变作妖怪的朋友凌虚子，悟空变作一粒仙丹，哄妖怪吞下肚去',u=>{vis(GY,true);pos(GY).set(-2,lerp(14,0,ez(u)),lerp(-20,-2,ez(u)));BM.act='idle';size(W,1,.05,seg(u,.5,.9));if(u>.9)vis(W,false);puff(p,pos(W),Math.sin(PI*seg(u,.5,.9)),1,1);go(xs[2],-20,12,u,'run')}],
  [5,'悟空在他肚里现了本相，理起四平。妖怪痛倒在地，菩萨把一个禁箍丢在他头上',u=>{BM.act=u<.5?'hurt':'lie';GY.act='cast';if(u>.6){vis(W,true);size(W,.05,1,(u-.6)/.4);pos(W).set(-6,0,-3)}}],
  [5,'妖怪头痛难禁，现出原形——仍是那只大黑熊，伏地告饶："情愿皈依！"',u=>{morph(p,BM,BR,u);if(u>=1){BR.act='lie';look(BR,GY)}W.act='laugh'}],
  [5,'菩萨带他回落伽山，做了守山大神。悟空取回袈裟，师徒继续西行',u=>{BR.act='walk';fly(GY,-16,14,-22,u,'idle');go(BR,-18,-12,u);ks.visible=true;ks.position.set(pos(W).x,2.6,pos(W).z);go(W,14,5,u);look(T,W)}]];
});
// ============ 14 广寒宫 ============
place('广寒宫','月宫广寒宫。天蓬元帅在蟠桃会上吃醉了酒，闯进广寒宫调戏嫦娥，被贬下凡。',p=>{
 p.add(hall(12,7,5,{roof:0xa8c0d8,wall:0xf4f6ff,col:0xc8d8e8,beam:0x8aa0c0,tiers:2,name:'广寒宫',nameC:'#f4f6ff',nameB:'#3a4a6a'}),-5,0,-14);
 const moon=new THREE.Mesh(new THREE.CircleGeometry(16,40),MB(0xfbf6e0));p.dyn(moon,6,16,-30);const ring2=new THREE.Mesh(new THREE.RingGeometry(16,16.5,40),MB(0xd8c890));p.dyn(ring2,6,16,-29.9);
 const gui=tree(9,0xb8c890,{n:9,fruit:0xe8c040});p.add(gui,12,0,-6);p.add(B(M(0xe8e4d8,'stone'),1.2,.7,1.2),5,.35,3);p.add(C(M(0xd8dce0),.5,.3,.6),5,1,3);
 const TP=p.A('天蓬元帅','天蓬',-22,5,PI/2),CE=p.A('嫦娥','嫦娥',-4,-3,0,null,{act:'dance'}),YT=p.A('玉兔','玉兔',5,4.2,-PI/2),WG=p.A('吴刚','吴刚',10,-4,PI/2,null,{act:'chop'}),fs=[p.A('素娥','仙女',-8,-5,.3,{robe:0xd8e4f4},{act:'dance'}),p.A('素娥','仙女',0,-6,-.3,{robe:0xe8e0f4},{act:'dance'})],lg=[p.A('纠察灵官','天兵',22,8,-PI/2,{armor:0xb8402a}),p.A('纠察灵官','天兵',24,6,-PI/2,{armor:0xb8402a})],PG=p.A('猪刚鬣','八戒',0,0,0,null,{v:false});
 p.story=[[5,'月里广寒宫，嫦娥与素娥翩翩起舞，玉兔捣药，吴刚伐桂',u=>{CE.act='dance';act(fs,'dance');WG.act='chop';turn(CE,u*3)}],
  [5,'蟠桃会上，掌管天河八万水军的天蓬元帅吃得大醉，东倒西歪撞进广寒宫',u=>{go(TP,-9,1,u);pos(TP).z=1+Math.sin(u*12)*1.2;CE.act='dance'}],
  [5,'见嫦娥容貌挟人魂，旧日凡心难得灭，扯住嫦娥要陪歇',u=>{go(TP,-5.2,-2,seg(u,0,.4));TP.act=u>.4?'give':TP.act;CE.act='fear';look(TP,CE);act(fs,'fear');fs.forEach((f,i)=>go(f,-12+i*14,-9,u,'run'))}],
  [5,'嫦娥再三再四不依从，东躲西藏。纠察灵官奏知玉帝，把广寒宫围得水泄不通',u=>{go(CE,3,-6,u,'run');go(TP,0,-4,u,'run');lg.forEach((l,i)=>go(l,3+i*2,1+i*2,u,'run'))}],
  [5,'玉帝大怒，依律该处决。多亏太白金星说情，改打二千锤，贬下凡尘',u=>{TP.act='kneel';lg.forEach(l=>{l.act='fight';look(l,TP)});look(CE,TP);CE.act='idle'}],
  [5,'一灵真性径来夺舍投胎，不期错了道路，投在母猪胎里',u=>{fly(TP,-6,-9,10,u,'hurt');size(TP,1,.3,u);puff(p,pos(TP),u,1)}],
  [5,'——从此变得猪头人身，在福陵山云栈洞自号"猪刚鬣"，后来入赘高老庄',u=>{pos(PG).set(-6,0,8);vis(TP,false);vis(PG,true);size(PG,.1,1,seg(u,0,.5));puff(p,pos(PG),Math.sin(PI*seg(u,0,.5)),1.5);PG.act=u>.5?'laugh':'idle';turn(PG,.2);CE.act='dance';act(lg,'idle')}]];
},{cam:[0,10,28]});
// ============ 15 高老庄 ============
place('高老庄','乌斯藏国高老庄。高太公招了个女婿，谁知是个猪精，把女儿翠兰锁在后院。',p=>{
 p.add(hut(8,5,3.4,{roof:0x6c7a80,tile:true}),-6,0,-13);p.add(hut(5,4,2.8),5,0,-14,-.2);p.add(hut(5,4,2.8),-17,0,-8,.5);p.add(hut(4.4,3.6,2.6),14,0,-9,-.5);p.add(gate(5,4.4,'高老庄',{roof:0x6c7a80,col:0x6a4a3a}),18,0,4,-PI/2);
 for(let i=0;i<4;i++)p.add(fence(6),-12+i*6.2,0,-6.5);p.add(willow(6),-13,0,3);p.add(tree(5,0x8fae7a),9,0,-4);for(let i=0;i<5;i++)p.add(sc(C(M(0xd8c070,'thatch'),.3,1,1.6),1),-3+i*1.4+R(.4),.8,9+R(1.5));
 const {W,T,M:MA}=party(p,24,5,{B:0,S:0}),GT=p.A('高太公','高太公',14,4,PI/2),CL=p.A('高翠兰','高翠兰',-6,-9,0),FK=p.A('孙悟空（变作翠兰）','高翠兰',0,0,0,null,{v:false}),BJ=p.A('猪八戒','八戒',-24,-2,PI/2,null,{wp:false}),jd=[p.A('家丁高才','家丁',12,6,PI/2),p.A('家丁','家丁',10,2,PI/2)];
 p.story=[[5,'师徒来到高老庄。高太公诉苦：三年前招了个女婿，初时勤谨，后来变成个长嘴大耳的呆子',u=>{go(W,17,5,u);go(T,19.5,4,u);go(MA,22,2,u);GT.act='bow';look(GT,T)}],
  [5,'"他云来雾去，飞沙走石，把我女儿翠兰关在后宅，半年不得见面。"悟空笑道："我替你拿他！"',u=>{GT.act='point';W.act='laugh';go(CL,-10,-9,u)}],
  [4.5,'悟空救出翠兰，自己摇身一变，变得与翠兰一般模样，独自坐在房里等那妖精',u=>{go(W,-4,-3,seg(u,0,.5),'run');go(CL,10,0,u,'run');morph(p,W,FK,seg(u,.5,1));if(u>=1)turn(FK,-PI/2)}],
  [5,'一阵狂风，半空里来了个妖精：黑脸短毛，长喙大耳。走进房，一把搂住就要亲嘴',u=>{fly(BJ,-6.5,0,-3,u,'walk');pos(BJ).y=Math.sin(PI*u)*5;if(u>=1){BJ.act='give';look(BJ,FK)}}],
  [4,'悟空使个拿法，托着长嘴一掼，漏出风声："我请个法师来拿你。"——抹了抹脸，现出原身',u=>{BJ.act=u<.4?'hurt':'fear';morph(p,FK,W,seg(u,.3,.9));if(u>=1)W.act='laugh'}],
  [5,'"你看看我是谁！"那怪化万道火光逃回云栈洞，取出九齿钉耙来战',u=>{wp(BJ,true);W.act='fight';BJ.act='fight';go(BJ,-10,3,seg(u,0,.4),'run');go(W,-7,3,seg(u,.1,.5),'run');if(u>.5){look(W,BJ);look(BJ,W)}}],
  [5,'听说是保唐僧取经的，那怪丢了钉耙："我受观音菩萨劝善，在此等候取经人多时了！"',u=>{BJ.act='kneel';look(BJ,W);W.act='laugh'}],
  [6,'唐僧给他起个别名叫"八戒"。猪八戒辞了丈人，挑着行李，跟师父西去',u=>{go(BJ,13,5.5,seg(u,0,.5));go(W,15,7,seg(u,0,.5));if(u>.5){BJ.act='bow';look(BJ,T);T.act='idle';look(T,BJ)}GT.act='cheer';act(jd,'cheer');look(CL,BJ)}]];
});
// ============ 16 黄风岭 ============
place('黄风岭','八百里黄风岭。黄风怪口吹三昧神风，吹得悟空眼珠酸痛，请来灵吉菩萨才降住。',p=>{
 p.add(cave(5.5,'黄风洞',{m:M(0xe8dcb0,'rock'),seed:51}),-10,0,-12);p.add(peak(13,28,52,0,0,0,M(0xe8dcb0,'rock')),10,0,-20);p.add(peak(9,20,53,0,0,0,M(0xe8dcb0,'rock')),20,0,-8);p.add(pine(7),4,0,-10);p.add(rockPile(2,5),14,0,6);
 const wind=[];for(let i=0;i<26;i++){const m=new THREE.Mesh(geo('wind',()=>new THREE.TorusGeometry(1,.05,4,20,PI*1.2)),MB(0xd8c070,{transparent:true,opacity:.8}));m.userData.q=[R(7),R(.5,3.5),R(.5,7)];p.dyn(m);wind.push(m)}let wk=0;
 p.ticks.push((t)=>wind.forEach(m=>{const q=m.userData.q;m.visible=wk>.02;m.position.set(-4+Math.cos(t*3+q[0])*q[1]*1.5,q[2],-2+Math.sin(t*3+q[0])*q[1]);m.rotation.set(PI/2,0,t*5+q[0]);m.scale.setScalar(q[1]*wk)}));
 const {W,T,M:MA,B:BJ}=party(p,22,4,{S:0}),HX=p.A('虎先锋','虎先锋',-14,6,PI/2),HF=p.A('黄风怪','黄风怪',-10,-7,.3),DS=p.A('黄毛貂鼠','貂鼠',0,0,0,null,{v:false}),LJ=p.A('灵吉菩萨','灵吉菩萨',6,-30,0,null,{y:14,v:false}),xs=[p.A('小妖','小妖',-14,-5,.5),p.A('小妖','小妖红',-6,-8,0),p.A('小妖','狼妖',-16,-1,.8)];
 const dg=p.A('飞龙宝杖','青龙',0,0,0,{h:.9},{v:false});
 p.onReset=()=>{wk=0};
 p.story=[[5,'师徒三人行至黄风岭，一阵旋风过处，跳出一只斑斓猛虎——黄风怪的虎先锋',u=>{go(W,12,5,u);go(T,14.5,3.6,u);go(BJ,16.8,5.4,u);go(MA,17,1.6,u);go(HX,0,5,u,'run')}],
  [5,'虎先锋使个"金蝉脱壳"计，脱下虎皮盖在石上，真身化一阵狂风，把唐僧摄进洞去',u=>{W.act='fight';BJ.act='fight';look(W,HX);go(HX,13,3.6,seg(u,0,.5),'run');if(u>.5){go(HX,-10,-9,seg(u,.5,1),'run');pos(T).set(pos(HX).x+.8,1.2,pos(HX).z);T.act='hang'}}],
  [5,'悟空打上门去。黄风怪披挂出洞，拈一杆三股钢叉，与悟空战了三十回合',u=>{pos(T).set(-10,0,-14);vis(T,false);vis(HX,false);go(W,-5,-2,seg(u,0,.4),'run');go(HF,-8,-4,seg(u,0,.3));if(u>.4){W.act='fight';HF.act='fight';look(W,HF);look(HF,W)}act(xs,'cheer')}],
  [6,'那怪朝巽地上把口张了三张，呼的一口气吹将出去——好一阵三昧神风，冷飕飕天地变，黄沙旋穿林折岭',u=>{HF.act='cast';wk=ez(seg(u,0,.3));W.act='hurt';go(W,6,4,seg(u,.2,1),'hurt');turn(W,-PI/2+u*20);go(BJ,19,7,u,'fear')}],
  [5,'悟空被吹得眼珠酸痛，冷泪常流。多亏护法伽蓝点化，才去小须弥山请灵吉菩萨',u=>{wk=1-u;W.act='fear';HF.act='laugh';act(xs,'cheer')}],
  [5,'灵吉菩萨带了定风丹，手持飞龙宝杖赶来。黄风怪刚要张口吹风——',u=>{vis(LJ,true);pos(LJ).set(4,lerp(14,3,ez(u)),lerp(-20,0,ez(u)));W.act='fight';go(W,-3,-1,u,'run');HF.act=u>.6?'cast':'fight';wk=seg(u,.7,1)*.5}],
  [5,'菩萨将飞龙宝杖丢下，化作一条八爪金龙，一爪抓住妖精，摔在山石崖边',u=>{wk=.5*(1-u);LJ.act='cast';vis(dg,true);pos(dg).set(lerp(4,pos(HF).x,u),lerp(4,2.5,u),lerp(0,pos(HF).z,u));turn(dg,-2);HF.act=u>.6?'hurt':'cast'}],
  [5,'妖精现了本相，原来是一只黄毛貂鼠。菩萨拿他去见如来。悟空八戒打进洞中，救出师父',u=>{vis(dg,u<.5);morph(p,HF,DS,seg(u,0,.5));if(u>.5){DS.act='run';pos(DS).set(lerp(pos(HF).x,4,(u-.5)*2),lerp(0,3,(u-.5)*2),lerp(pos(HF).z,0,(u-.5)*2))}vis(T,u>.6);if(u>.6){T.act='idle';pos(T).set(-10,0,lerp(-10,-5,(u-.6)/.4))}act(xs,'fear');W.act='laugh'}]];
});
