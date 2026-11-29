/* ================= 灵山大雷音寺 ================= */
place('lingshan','灵山',-238,0,{dist:70,el:.45,yaw:PI/2,th:34,desc:'西天灵山大雷音寺，如来佛祖讲经说法之处。师徒四人历经十四年、八十一难到此，拜见佛祖，取得真经三十五部，各成正果。'});
(function(){var y=11;
 for(var i=0;i<16;i++){var sx=-215-i*1.05,sh=max(2.2+i*(8.8/15),H(sx,0)+.25);box(ZONE,0xece4d0,1.1,sh,8,sx,sh/2,0);box(ZONE,0xc4302a,1.05,.9,.3,sx,sh+.45,4.1);box(ZONE,0xc4302a,1.05,.9,.3,sx,sh+.45,-4.1);}
 paifang(ZONE,-213,2,0,PI/2,9,0xc4302a,'灵山',{h:6,roof:0xe8b430,bg:'#7a2a1a'});
 hall(ZONE,{x:-250,y:y,z:0,ry:PI/2,w:18,d:10,h:6,base:2,roof:0xe8b430,wall:0xc4302a,band:0x8a5a2a,band2:0xd9a53a,tiers:2,rail:1,plaque:'大雷音寺',plaqueBg:'#7a2a1a',pearl:0xf3d14a,owlC:0xd99a20});
 for(var s=-1;s<=1;s+=2){pagoda(ZONE,-236,y,s*14,9,1.6,{wall:0xf0e4c0,roof:0xc99a3a,top:0xf3d14a});hall(ZONE,{x:-246,y:y,z:s*13,ry:PI/2,w:7,d:5,h:3.4,base:1,roof:0xe8b430,wall:0xc4302a});}
 var lt=grp(ZONE,-240,y,0);for(var k=0;k<3;k++)for(var j=0;j<14;j++){var a=j/14*PI*2+k*.2,pt=sph(lt,[0xf3a0b8,0xf7c3d0,0xfbe0e8][k],1.5-k*.3,.45,.8-k*.1,cos(a)*(3.4-k*.8),.6+k*.5,sin(a)*(3.4-k*.8));pt.rotation.y=-a;pt.rotation.z=.6;}fru(lt,0xe88aa0,3.2,2.6,1,0,.5,0);
 glow(ZONE,-241.5,y+12,0,30,0xffe8a0);glow(ZONE,-241.5,y+12,0,16,0xfff6d0);})();
F({x:-240,z:0,y:12.6,ry:PI/2,name:'如来佛祖',desc:'西天释迦牟尼如来，与悟空打赌，悟空一个筋斗翻不出他的手掌心，被压在五行山下。取经功成，封悟空为斗战胜佛。',head:'buddha',skin:0xe8b84a,type:'monk',robe:0xe8a040,kasaya:0xd04a2a,act:'lotus',mudra:1,s:4.2,ht:2.3,boot:0xe8a040,pants:0xe8a040});
F({x:-236,z:-5,y:11,ry:PI/2,name:'阿傩尊者',desc:'如来座下弟子，传经时向唐僧索要“人事”，先给了无字经。',act:'pray',robe:0xe8c070,kasaya:0x8a5a3a},MONK);
F({x:-236,z:5,y:11,ry:PI/2,name:'伽叶尊者',desc:'如来座下弟子，和阿傩一起领唐僧去宝阁取经，最后收了唐僧的紫金钵盂。',act:'pray',beard:'long',robe:0xe8c070,kasaya:0x8a5a3a},MONK);
var LH=['降龙罗汉','伏虎罗汉','长眉罗汉','托塔罗汉','布袋罗汉','芭蕉罗汉','开心罗汉','笑狮罗汉','静坐罗汉','过江罗汉','骑象罗汉','举钵罗汉','看门罗汉','探手罗汉','沉思罗汉','挖耳罗汉','坐鹿罗汉','欢喜罗汉'];
LH.forEach(function(n,i){var side=i<9?-1:1,k=i%9,z=side*(8+k*.9),x=-238+k*1.4;F(face({x:x,z:z,y:H(x,z),name:n,desc:'灵山十八罗汉之一，排在佛祖两侧听经。',head:'human',hair:'bald',skin:pick([0xf0c9a0,0xd8a880,0xc89070,0xe8c0a0]),beard:k%3===0?'short':k%3===1?'long':null,beardC:k%2?0xe8e4da:0x2a1e16,type:'monk',robe:pick([0xd8b870,0xc8a060,0xe0c890]),kasaya:pick([0x8a5a3a,0xa8602a,0x7a3a2a,0x5a6a3a]),act:pick(['pray','idle','talk','pray','sit']),hold:pick([null,null,'khakkhara','whisk','book']),holdL:pick([null,'bowl',null])},-230,0));});
Q({x:-229,z:-19,y:H(-229,-19),kind:'lion',c:0x3d8a8e,mane:0x2a5e66,ry:PI/2,act:'idle',s:1.3,rider:{name:'文殊菩萨',desc:'文殊师利菩萨，骑青毛狮子，主智慧。',head:'human',hair:'high',hat:'tiara',type:'robe',robe:0xf0e8d8,trim:0xe8c050,hold:'sword',ex:{halo:2.2}},name:'青毛狮子',desc:'文殊菩萨的坐骑青毛狮子。'});
Q({x:-229,z:19,y:H(-229,19),kind:'elephant',c:0xf4f0e8,ry:PI/2,act:'idle',saddle:1,s:1.1,name:'六牙白象',desc:'普贤菩萨的坐骑白象。',rider:{name:'普贤菩萨',desc:'普贤菩萨，骑六牙白象，主大行。',head:'human',hair:'high',hat:'tiara',type:'robe',robe:0xf0e8d8,trim:0xe8c050,holdL:'vase',ex:{halo:2.2}}});
F(face({x:-224,z:16,y:H(-224,16),name:'孙悟空（真假美猴王）',desc:'六耳猕猴变作悟空的模样，打伤唐僧抢走行李。两个悟空从南海打到天宫、地府，最后到灵山，如来一口说破。',act:'fight'},-224,10),WK);
F(face({x:-224,z:10,y:H(-224,10),name:'六耳猕猴',desc:'混世四猴之一，善聆音，能察理，知前后，万物皆明。和悟空一模一样，被如来用金钵盂罩住，悟空一棒打死。',act:'fight',ears:6},-224,16),WK);
for(i=0;i<16;i++){var ax=-240+rr(-14,14),az=rr(-24,24);if(abs(az)<18&&ax>-248)continue;var t=bush(ZONE,ax,az,rr(1,1.4),pick([0x5a9a52,0x7aa85a]));}
for(i=0;i<14;i++){var s2=i%2?-1:1;pine(ZONE,-232+rr(-6,6),s2*rr(22,30),rr(1,1.4));}

/* ================= 普陀山 ================= */
place('putuoshan','普陀山',112,194,{dist:40,el:.4,th:20,desc:'南海普陀落伽山，观音菩萨的道场，紫竹林、潮音洞。红孩儿被收服后在这里做了善财童子，龙女捧着明珠侍立两旁。'});
(function(){var y=H(112,190);for(var i=0;i<3;i++){var lt=grp(ZONE,112,y+.2,190);}
 hall(ZONE,{x:113,y:4.5,z:184.5,w:6,d:4,h:2.8,base:.8,roof:0x3a6a8a,wall:0xe8e0d0,col:0xb2382b,plaque:'潮音洞'});
 for(i=0;i<9;i++){var bx=112+rr(-14,14),bz=186+rr(-8,3);if(abs(bx-114)<5)continue;if(H(bx,bz)>1)bamboo(ZONE,bx,bz,8);}tag('紫竹林',104,H(104,196)+9,196,{cls:'mini',near:80});})();
F({x:112,z:197,ry:0,name:'观音菩萨',act:'idle',ex:{lotus:1,halo:3},s:1.2},GY);
F({x:108,z:198,ry:.4,name:'善财童子',desc:'红孩儿被观音收服后，一步一拜拜到落伽山，做了善财童子。',head:'human',hair:'tuft',type:'short',skirt:0xd8281a,robe:0xd8281a,pants:0xd8281a,act:'pray',s:.75,ex:{ribbon:0xe8281a}});
F({x:116,z:198,ry:-.4,name:'龙女',desc:'观音身边的龙女，手捧明珠。',head:'human',hair:'twin',type:'dress',robe:0x8ac0d0,trim:0xe8c050,hold:'pearl',act:'idle',s:.8,ex:{ribbon:0x5aa0b0}});
F({x:104,z:200,ry:.6,name:'惠岸行者',desc:'托塔天王的二太子木吒，拜观音为师，法号惠岸。',head:'human',hair:'bun',type:'robe',robe:0xe8e0c8,trim:0x8a5a3a,hold:'staff',act:'idle'});
F({x:120,z:200,ry:-.6,name:'守山大神',desc:'黑风山的黑熊精被观音收服，在落伽山做了守山大神。',head:'bear',type:'armor',armor:0x2a2a30,robe:0x1a1a1e,hold:'spear',act:'idle',s:1.1});

/* ================= 取经路上：师徒四人一路西行 ================= */
var RL=[];(function(){var acc=0;RL.push(0);for(var i=1;i<ROAD.length;i++){var dx=ROAD[i][0]-ROAD[i-1][0],dz=ROAD[i][1]-ROAD[i-1][1];acc+=sqrt(dx*dx+dz*dz);RL.push(acc);}})();
var RLEN=RL[RL.length-1];
function roadAt(d,out){d=((d%RLEN)+RLEN)%RLEN;var lo=0,hi=RL.length-1;while(hi-lo>1){var m=(lo+hi)>>1;if(RL[m]<d)lo=m;else hi=m;}var t=(d-RL[lo])/((RL[hi]-RL[lo])||1);out.x=lerp(ROAD[lo][0],ROAD[hi][0],t);out.z=lerp(ROAD[lo][1],ROAD[hi][1],t);out.dx=ROAD[hi][0]-ROAD[lo][0];out.dz=ROAD[hi][1]-ROAD[lo][1];return out;}
place('qujing','取经路',0,0,{y:3,dist:60,el:.5,tagY:-999,desc:'唐僧骑白龙马，悟空在前开路，八戒牵马，沙僧挑担，从长安一路西行，走了十万八千里。'});
var PILG=[],PSTART=6;
PILG.push(F({x:0,z:0,name:'孙悟空（开路）',act:'walk',shoulder:1},WK));
PILG.push(Q({x:0,z:0,kind:'horse',c:0xf6f6f2,mane:0xe0e0dc,saddle:1,act:'walk',name:'白龙马',desc:'西海龙王三太子化成的白马，驮着唐僧走完十万八千里，取经后封八部天龙马。',rider:C(TS,{act:'ride',hold:null})}));
PILG.push(F({x:0,z:0,name:'猪八戒（牵马）',act:'walk'},BJ));
PILG.push(F({x:0,z:0,name:'沙僧（挑担）',act:'walk',ex:{pack:1}},SS));
PILG[0].shoulder=1;PILG[2].shoulder=1;
PILG.forEach(function(a,i){a.road=PSTART-i*3.2;a.walker=true;});
/* 天上：驾筋斗云的悟空、仙鹤、祥云 */
PLACES[PLACES.length-1].zone=ZONE;
var SKY=grp(scene,0,0,0);ZONE=SKY;
var JD=F({x:0,z:0,y:40,name:'孙悟空（筋斗云）',desc:'驾着筋斗云的孙悟空，一个筋斗十万八千里。',act:'fly',ex:{tail:true,cloud:1},s:1.2},WK);JD.sky=function(t,a){var u=t*.05;a.g.position.set(cos(u)*170-20,46+sin(u*3)*6,sin(u)*95);a.g.rotation.y=-u+PI;};
for(var ci=0;ci<14;ci++){var cr=grp(SKY,0,0,0),wh=0xffffff;sph(cr,wh,.35,.3,.8,0,0,0);stick(cr,wh,.07,[0,.1,.6],[0,.6,1.1]);sph(cr,0xd8281a,.1,.1,.12,0,.68,1.18);mk(GK,0x2a2a2a,cr,.04,.3,.04,0,.6,1.38).rotation.x=PI/2;stick(cr,0x2a2a2a,.03,[0,-.1,-.5],[0,-.15,-1.2]);
 var wl=dyn(grp(cr,-.2,.1,0)),wr=dyn(grp(cr,.2,.1,0));box(wl,wh,1.4,.04,.5,-.7,0,0);box(wl,0x2a2a2a,.4,.045,.5,-1.3,0,0);box(wr,wh,1.4,.04,.5,.7,0,0);box(wr,0x2a2a2a,.4,.045,.5,1.3,0,0);bakeTree(cr);
 birds.push({g:cr,wl:wl,wr:wr,cx:rr(-120,140),cz:rr(-250,-200),cy:HY+rr(4,20),r:rr(14,36),w:rr(.08,.16)*(ci%2?1:-1),ph:rnd()*6,s:rr(.9,1.3)});cr.scale.setScalar(birds[ci].s);}
for(ci=0;ci<26;ci++){cloud(SKY,rr(-260,260),rr(36,62),rr(-160,170),rr(4,8),{n:7,m:cloudM});}
/* ================= 山林：满地撒树，山上立石峰 ================= */
var FOREST=grp(scene,0,0,0);ZONE=FOREST;
(function(){var avoid=PLACES.filter(function(p){return p.id!=='qujing'&&p.id!=='tiangong'&&p.id!=='longgong';});
 var big={lingshan:32,changan:30,nvguo:24,chechiguo:22,wuzhuangguan:22,huaguoshan:30};
 function okAt(x,z,pad){var h=H(x,z);if(h<2.3||h>30)return false;if(lineD(x,z,ROADC)<5)return false;for(var i=0;i<RIV.length;i++)if(lineD(x,z,RIV[i].pts)<RIV[i].w+2)return false;for(i=0;i<avoid.length;i++){var p=avoid[i],dx=x-p.x,dz=z-p.z,pd=big[p.id]||pad;if(dx*dx+dz*dz<pd*pd)return false;}for(i=0;i<TINT.length;i++){var t=TINT[i];if((t.c===0xc8502a||t.c===0x3a3048||t.c===0x9d988a)&&(x-t.x)*(x-t.x)+(z-t.z)*(z-t.z)<t.r*t.r)return false;}return true;}
 var n=0,tries=0;while(n<760&&tries<9000){tries++;var cx=rr(-250,200),cz=rr(-165,160);if(!okAt(cx,cz,17))continue;var k=Math.round(rr(3,8));for(var j=0;j<k;j++){var x=cx+rr(-6,6),z=cz+rr(-6,6);if(!okAt(x,z,15))continue;var h=H(x,z);if(h>9||rnd()<.45)pine(FOREST,x,z,rr(.8,1.4));else bush(FOREST,x,z,rr(.9,1.4));n++;}}
 MTN.forEach(function(m,i){if(m.h<20||m.x>200)return;var c=Math.round(m.h/12);for(var j=0;j<c;j++){var a=rnd()*PI*2,rad=rr(.2,.7)*m.rx,x=m.x+cos(a)*rad,z=m.z+sin(a)*rad*m.rz/m.rx;if(lineD(x,z,ROADC)<8||!okAt(x,z,24)&&H(x,z)<30)continue;if(abs(x+240)<26&&abs(z)<22)continue;peak(FOREST,x,z,rr(8,16),rr(2,3.2));}});
 for(var q=0;q<10;q++){var a2=rnd()*PI*2,r2=rr(8,26);peak(FOREST,240+cos(a2)*r2,-50+sin(a2)*r2*.7,rr(10,22),rr(2,3.2));}
 peak(FOREST,230,-34,16,2.6);peak(FOREST,252,-32,18,2.8);
})();
bake(FOREST);
