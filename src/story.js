/* ================= 情节小戏：每处一段循环的短剧，主要人物按原著情节走位、换动作、换道具 ================= */
var STORIES=[],ENV={dark:1,flash:0},SUNI=.62,PBY={};PLACES.forEach(function(p){PBY[p.id]=p;});
function AN(n){for(var i=0;i<actors.length;i++)if(actors[i].name===n)return actors[i];throw new Error('没有这个人物：'+n);}
function ANS(n,pl){return actors.filter(function(a){return a.name===n&&(!pl||a.place===pl);});}
function SC(a){if(a.scripted)return a;a.scripted=true;a.circle=null;a.path=null;a.g.rotation.order='YXZ';a.bx=a.x;a.bz=a.z;a.by=a.y0;a.bry=a.g.rotation.y;a.ry=a.bry;a.bact=a.act;a.sc=1;return a;}
function home(a){a.x=a.bx;a.z=a.bz;a.y0=a.by;a.ry=a.bry;a.act=a.bact;a.hide=false;a.sc=1;a.lie=0;a.spin=0;a.freeze=false;}
function ss(u,a,b){var t=clamp((u-a)/(b-a),0,1);return t*t*(3-2*t);}
function lin(u,a,b){return clamp((u-a)/(b-a),0,1);}
function inn(u,a,b){return u>=a&&u<b;}
function at(a,x,z,y){a.x=x;a.z=z;a.y0=y!=null?y:H(x,z);}
function look(a,x,z){a.ry=atan2(x-a.x,z-a.z);}
function lookA(a,b){look(a,b.x,b.z);}
/* 在 t0..t1 之间从 p 走到 q（y 缺省贴地，act 缺省走路）；返回是否正在走 */
function walk(a,u,t0,t1,p,q,act,yf){if(u<t0||u>=t1)return false;var t=ss(u,t0,t1);a.x=lerp(p[0],q[0],t);a.z=lerp(p[1],q[1],t);a.y0=p.length>2?lerp(p[2],q[2],t):(yf?yf(a.x,a.z):H(a.x,a.z));a.ry=atan2(q[0]-p[0],q[1]-p[1]);a.act=act||'walk';return true;}
/* 抛物线跳：从 p 跳到 q，最高 h */
function leap(a,u,t0,t1,p,q,h){if(u<t0||u>=t1)return false;var t=lin(u,t0,t1);a.x=lerp(p[0],q[0],t);a.z=lerp(p[1],q[1],t);a.y0=lerp(p[2],q[2],t)+sin(t*PI)*h;a.ry=atan2(q[0]-p[0],q[1]-p[1]);a.act=t<.15||t>.85?'jump':'fly';return true;}
function NF(id,o,b){var P=PBY[id],r=b?C(b,o):o;r.place=P.name;return SC(figure(P.zone,r));}
function NQ(id,o){var P=PBY[id];o.place=P.name;return SC(quad(P.zone,o));}
/* 道具：story 里另挂到手上的，可显可隐 */
function prop(a,k,side,rot){var h=(side==='L'?a.aL:a.aR).userData.hand,g=grp(h,0,0,0);PROPS[k](g);if(rot)g.rotation.set(rot[0],rot[1],rot[2]);bakeC(g);g.visible=false;return g;}
/* 金箍棒：外层绕手臂转（舞棒），内层横过来 */
function staffP(a){var h=a.aR.userData.hand,o=grp(h,0,0,0),i=grp(o,0,0,0);PROPS.staff(i);bakeC(i);o.visible=false;return {o:o,i:i,show:function(v,tw,t){o.visible=v;if(tw){i.rotation.x=PI/2;o.rotation.y=t*14;}else{i.rotation.x=0;o.rotation.y=0;}}};}
function obj(S,fn,x,y,z){var g=grp(S.g,x||0,y||0,z||0);fn(g);bakeC(g);return g;}
function SM(c,o,add){var p={color:c,transparent:true,depthWrite:false,opacity:o==null?1:o};if(add)p.blending=T.AdditiveBlending;return new T.SpriteMaterial(p);}
function spr(S,map,c,add){var m=SM(c,1,add);m.map=TX[map];var s=new T.Sprite(m);s.visible=false;S.g.add(s);return s;}
/* 一团烟：k 从 0 到 1 由小变大、由浓变淡 */
function puff(s,x,y,z,k,size){if(k<=0||k>=1){s.visible=false;return;}s.visible=true;s.position.set(x,y+k*size*.25,z);s.scale.setScalar(size*(.35+k*.9));s.material.opacity=(1-k)*.95;}
function puffs(S,n,c){var r=[];for(var i=0;i<(n||1);i++)r.push(spr(S,'cloudb',c==null?0xffffff:c));return r;}
function poof(ps,u,t0,x,y,z,size){ps.forEach(function(s,i){var k=(u-t0)/1.1;var a=i*2.4;puff(s,x+cos(a)*size*.25*k,y+sin(i)*size*.15,z+sin(a)*size*.25*k,k,size*(1-i*.12));});}
/* 光柱、火柱、风柱：一根加色发光的锥体，从 a 指向 b */
function ray(S,c,r0,r1,o){var m=new T.Mesh(new T.CylinderGeometry(r1,r0,1,10,1,true),new T.MeshBasicMaterial({color:c,transparent:true,opacity:o||.6,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,fog:false}));m.visible=false;S.g.add(m);return m;}
var _ya=new T.Vector3(0,1,0),_d=new T.Vector3();
function aim(m,a,b,op){if(!a){m.visible=false;return;}m.visible=true;_d.set(b[0]-a[0],b[1]-a[1],b[2]-a[2]);var L=_d.length();m.position.set((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2);m.scale.set(1,L,1);m.quaternion.setFromUnitVectors(_ya,_d.normalize());if(op!=null)m.material.opacity=op;}
function headW(a,out){a.g.updateMatrixWorld(true);var v=new T.Vector3(0,(a.ht||2.4)/a.s*.78,0);a.g.localToWorld(v);return out?(out.copy(v),out):[v.x,v.y,v.z];}
/* 一阵雨：竖线段在一块地方往下落 */
function rain(S,cx,cz,r,y0,y1,n,c){var P=[],D=[];for(var i=0;i<n;i++){var x=cx+rr(-r,r),z=cz+rr(-r,r);P.push(x,0,z,x,-1.4,z);D.push(rnd());}var g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));var l=new T.LineSegments(g,new T.LineBasicMaterial({color:c||0xcfe4f4,transparent:true,opacity:.7,depthWrite:false}));l.visible=false;S.g.add(l);
 return {l:l,set:function(on,t){l.visible=on;if(!on)return;var p=g.attributes.position;for(var i=0;i<n;i++){var y=y1-((D[i]+t*1.6)%1)*(y1-y0);p.setY(i*2,y);p.setY(i*2+1,y-1.4);}p.needsUpdate=true;}};}
/* 一件东西在两点间飞，带弧度 */
function fly(g,u,t0,t1,p,q,h,spin){if(u<t0||u>=t1)return false;var t=ss(u,t0,t1);g.visible=true;g.position.set(lerp(p[0],q[0],t),lerp(p[1],q[1],t)+sin(t*PI)*(h||0),lerp(p[2],q[2],t));if(spin)g.rotation.y=t*spin;return true;}
function story(id,T_,beats,fn){var P=PBY[id],S={P:P,T:T_,beats:beats,fn:fn,u:0,off:0,g:dyn(grp(P.zone,0,0,0))};P.story=S;STORIES.push(S);return S;}
function near(a){return a.g.visible;}
function NB(id,o){var P=PBY[id];o.place=P.name;var f=o.kind==='roc'?roc:o.kind==='spider'?bigSpider:o.kind==='fish'?bigFish:beast;return SC(f(P.zone,o));}
/* 变化：一团旋转的妖雾，中间一闪，前一个身形旋转缩小消失，后一个身形旋转长大出现 */
function morphFx(S,c,c2){var ps=[];for(var i=0;i<10;i++)ps.push(spr(S,'cloudb',c==null?0x4a3a4a:c));var gl=spr(S,'halo',c2||0xffe0a0,true),cn=ray(S,c2||0xffd890,.2,2.2,.4);
 return {set:function(k,x,y,z,sz){if(k<=0||k>=1){ps.forEach(function(p){p.visible=false;});gl.visible=false;cn.visible=false;return;}var sk=sin(k*PI);
  ps.forEach(function(p,i){var a=i/10*PI*2+k*10,rd=sz*(.3+.4*sk);p.visible=true;p.position.set(x+cos(a)*rd,y+(i%5)/5*sz*1.3+k*sz*.4,z+sin(a)*rd);p.scale.setScalar(sz*(.45+.6*sk));p.material.opacity=.9*sk;});
  var fk=1-abs(k-.45)/.22;gl.visible=fk>0;if(fk>0){gl.position.set(x,y+sz*.6,z);gl.scale.setScalar(sz*3.2*fk);gl.material.opacity=fk;}aim(cn,[x,y,z],[x,y+sz*4,z],.35*sk);}};}
function morph(fx,A,B,u,t0,x,y,z,sz,d){d=d||1.6;var k=(u-t0)/d;fx.set(k,x,y,z,sz);if(k<0)return -1;if(k>=1){if(k<1.5){B.sc=1;A.sc=1;}return 1;}
 if(k<.45){var q=k/.45;A.hide=false;B.hide=true;A.sc=1-q*.85;A.ry+=q*q*12;}else{var q2=(k-.45)/.55;A.hide=true;B.hide=false;B.sc=.15+.85*ss(q2,0,1);B.ry+=(1-q2)*(1-q2)*12;}return 0;}

/* ================= 东海龙宫：取定海神针 ================= */
(function(){var WKa=SC(AN('孙悟空（借宝）')),LW=SC(AN('东海龙王')),pil=REF.pillar,pg=pil.children.filter(function(c){return c.isSprite;})[0];bakeC(pil);
 var sw=prop(WKa,'sword'),st=staffP(WKa),crew=ANS('虾兵','东海龙宫').concat(ANS('蟹将'),ANS('鳜都司')).map(SC),Y=-15,fish=swimmers.filter(function(s){return abs(s.cx-238)<14&&abs(s.cz-72)<14;});fish.forEach(function(f){f.r0=f.r;f.w0=f.w;});
 var S=story('longgong',34,[[0,'孙悟空分开水路，来到东海龙宫，向老龙王讨一件称手的兵器'],[3,'龙王抬出大刀、九股叉、方天画戟，悟空掂了掂，件件都嫌太轻'],[8,'龙婆说：海藏里那块大禹治水的定海神针，这几天霞光艳艳，莫非该是他的？'],[11,'悟空抱住铁柱说：再短细些更好！神针果然一节一节缩了下去'],[15.5,'缩到碗口粗细、丈二长短，两头金箍，上刻“如意金箍棒，重一万三千五百斤”'],[17,'大圣在水晶宫里舞起金箍棒，吓得龟鳖鼋鼍皆缩颈，鱼虾鳌蟹尽藏头'],[24,'他又讨了一身披挂，使个闭水法，打出东海回花果山去了'],[29,'老龙王只好上天庭告状，奏请玉帝降妖']],function(u,dt,S){
  var P0=[229,79],P1=[235.4,77.2],P2=[227.6,79.5],P3=[236,77.6],k;
  home(WKa);home(LW);crew.forEach(home);st.show(false);sw.visible=false;pil.visible=true;pil.scale.set(1,1,1);pil.rotation.z=0;
  if(u<3){walk(WKa,u,0,3,P0,P1,'walk',function(){return Y;});}
  else if(u<8){at(WKa,P1[0],P1[1],Y);lookA(WKa,LW);if(u<6.5){sw.visible=true;WKa.act='fight';}else WKa.act='shake';}
  else if(u<11){walk(WKa,u,8,11,P1,P2,'walk',function(){return Y;});}
  else if(u<15.5){at(WKa,P2[0],P2[1],Y);look(WKa,226,80);WKa.act='hug';}
  else if(u<17){at(WKa,P2[0],P2[1],Y);look(WKa,236,76);WKa.act='lift';st.show(true);}
  else if(u<24){var t=ss(u,17,19.5);at(WKa,lerp(P2[0],P3[0],t),lerp(P2[1],P3[1],t),Y);look(WKa,LW.x,LW.z);WKa.ry+=u*2.2;WKa.act='twirl';st.show(true,1,u);}
  else if(u<29){k=ss(u,24,29);at(WKa,P3[0],P3[1],lerp(Y,9,k));WKa.act='fly';st.show(true);WKa.ry=PI;}
  else WKa.hide=true;
  /* 神针：发光、缩小、不见 */
  k=ss(u,11.5,15.3);pil.scale.set(lerp(1,.045,k),lerp(1,.23,k),lerp(1,.045,k));if(inn(u,11,15.5))pil.rotation.z=sin(u*40)*.012;pil.visible=u<15.5||u>=29;if(u>=29)pil.scale.set(ss(u,29,31),ss(u,29,31),ss(u,29,31));
  pg.material.opacity=inn(u,8,15.5)?.7+.3*sin(u*8):.75;pg.scale.setScalar(inn(u,8,15.5)?12+3*sin(u*6):10);
  /* 龙王与水族 */
  if(u<17||u>=29){look(LW,WKa.x,WKa.z);LW.act=u<11?'talk':u<15.5?'point':'idle';if(u>=29)LW.act='talk';}
  else{LW.act='kneel';look(LW,WKa.x,WKa.z);crew.forEach(function(c){c.act='kneel';look(c,WKa.x,WKa.z);});}
  var sc=inn(u,17,25)?1.9:1;fish.forEach(function(f){f.r+=(f.r0*sc-f.r)*Math.min(1,dt*2);f.w=f.w0*(sc>1?2.2:1);});
 });
 /* 海底的光：水面透下来的光纹、光柱、气泡、水墙边的白浪 */
 var cv=document.createElement('canvas');cv.width=cv.height=256;var c=cv.getContext('2d');c.fillStyle='#000';c.fillRect(0,0,256,256);c.strokeStyle='rgba(150,230,255,.9)';c.lineCap='round';
 for(var i=0;i<70;i++){var x=rnd()*256,y=rnd()*256;c.lineWidth=rr(1,2.4);c.beginPath();c.moveTo(x,y);for(var j=0;j<3;j++){x+=rr(-30,30);y+=rr(-30,30);c.quadraticCurveTo(x+rr(-14,14),y+rr(-14,14),x,y);}c.stroke();}
 var ct=new T.CanvasTexture(cv);ct.wrapS=ct.wrapT=T.RepeatWrapping;ct.repeat.set(3,3);var ct2=ct.clone();ct2.needsUpdate=true;ct2.repeat.set(2.2,2.2);
 var cm=function(t,o){return new T.MeshBasicMaterial({map:t,transparent:true,opacity:o,blending:T.AdditiveBlending,depthWrite:false,color:0x9adcf0});};
 var g=S.g,cs1=new T.Mesh(new T.CircleGeometry(20.6,40),cm(ct,.55)),cs2=new T.Mesh(new T.CircleGeometry(20.6,40),cm(ct2,.4));cs1.material.opacity=.2;cs2.material.opacity=.14;[cs1,cs2].forEach(function(m,i){m.rotation.x=-PI/2;m.position.set(238,-14.85+i*.02,72);m.renderOrder=1;g.add(m);});
 var shafts=[];for(i=0;i<6;i++){var sh=new T.Mesh(new T.CylinderGeometry(1.2,3.4,15,10,1,true),new T.MeshBasicMaterial({color:0xbff0ff,transparent:true,opacity:.09,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide}));var a0=i/6*PI*2+.4,r0=rr(5,14);sh.position.set(238+cos(a0)*r0,-7.5,72+sin(a0)*r0);sh.rotation.z=rr(-.15,.15);g.add(sh);shafts.push(sh);}
 var NB=90,bp=[],bd=[];for(i=0;i<NB;i++){var bx=238+rr(-18,18),bz=72+rr(-18,18);if((bx-238)*(bx-238)+(bz-72)*(bz-72)>19*19){i--;continue;}bp.push(bx,-15,bz);bd.push([bx,bz,rnd(),rr(.5,1.2)]);}
 var bg=new T.BufferGeometry();bg.setAttribute('position',new T.Float32BufferAttribute(bp,3));var bub=new T.Points(bg,new T.PointsMaterial({map:TX.cloudb,size:.55,color:0xe8fbff,transparent:true,opacity:.85,depthWrite:false,sizeAttenuation:true}));g.add(bub);
 var foam=new T.Mesh(new T.TorusGeometry(21,.45,6,64),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.7,depthWrite:false}));foam.rotation.x=PI/2;foam.position.set(238,.1,72);g.add(foam);
 var ft=TX.fall.clone();ft.needsUpdate=true;ft.repeat.set(14,2);var fallW=new T.Mesh(new T.CylinderGeometry(20.7,20.7,15.5,48,1,true),new T.MeshBasicMaterial({map:ft,transparent:true,opacity:.28,depthWrite:false,side:T.DoubleSide,color:0xdff6ff}));fallW.position.set(238,-7.6,72);fallW.renderOrder=4;g.add(fallW);
 /* 更多水草、珊瑚、海星和蚌 */
 for(i=0;i<26;i++){var wx=238+rr(-19,19),wz=72+rr(-19,19);if((wx-238)*(wx-238)+(wz-72)*(wz-72)>18.5*18.5||abs(wx-238)<9&&wz<74&&wz>60)continue;var sw2=dyn(grp(S.g,wx,-15,wz));var hh=rr(2,4.5);for(var k=0;k<5;k++)stick(sw2,pick([0x3a8a4a,0x2a7a52,0x5a9a3a]),.07,[0,k*hh/5,0],[(k%2?-1:1)*.25,(k+1)*hh/5,0]);bakeC(sw2);wobble.push({g:sw2,ph:rnd()*6});}
 for(i=0;i<10;i++){var sx=238+rr(-16,16),sz=72+rr(-16,16);if(abs(sx-238)<9&&sz<74&&sz>60)continue;obj(S,function(q){if(i%2){for(var k=0;k<5;k++){var a=k/5*PI*2;var m=sph(q,0xf08a4a,.08,.05,.35,cos(a)*.3,0,sin(a)*.3);m.rotation.y=-a+PI/2;}}else{sph(q,0xd8c8b0,.5,.18,.4,0,.1,0);sph(q,0xfffbe8,.12,.12,.12,0,.25,.05);}},sx,-14.9,sz);}
 S.tick=function(dt){ct.offset.x+=dt*.03;ct.offset.y+=dt*.017;ct2.offset.x-=dt*.022;ct2.offset.y+=dt*.028;ft.offset.y+=dt*.5;foam.material.opacity=.55+.2*sin(time*2);foam.scale.setScalar(1+.01*sin(time*1.7));
  shafts.forEach(function(s,i){s.material.opacity=.06+.05*sin(time*.7+i*1.3);s.rotation.z=sin(time*.3+i)*.12;});
  var p=bg.attributes.position;for(var i=0;i<NB;i++){var d=bd[i],t=(d[2]+time*.06*d[3])%1;p.setXYZ(i,d[0]+sin(time*2+i)*.25,-15+t*15,d[1]+cos(time*1.7+i)*.25);}p.needsUpdate=true;};
})();

/* ================= 花果山：石猴出世、水帘洞、美猴王 ================= */
(function(){var KW=SC(AN('美猴王')),stn=REF.stone,top=H(226,-24)+.6,sg=stn.children.filter(function(c){return c.isSprite;})[0];bakeC(stn);stn.position.set(226,top-1,-24);tags.forEach(function(t){if(t.e.textContent==='仙石'){t.p.set(226,top+6,-24);t.gp.set(226,top,-24);}});
 var SMk=NF('huaguoshan',{name:'石猴',desc:'仙石迸裂生出的石猴，目运两道金光，射冲斗府，后来做了美猴王。',x:226,z:-24,y:top+.5,s:.85,act:'idle'},C(MK,{s:.85,fur:0xc48736}));
 var gens=['马元帅','流元帅','崩将军','芭将军'].map(function(n){return SC(AN(n));}),mks=ANS('小猴','花果山');mks.forEach(function(m){m.bact=m.act;});
 var S=story('huaguoshan',34,[[0,'花果山顶有一块仙石，受天真地秀、日精月华，内育仙胞'],[4,'一日仙石迸裂，蹦出一只石猴，两眼运出金光，射冲斗府，惊动了玉帝'],[8.5,'石猴在山中跳涧爬山，和群猴一处玩耍'],[11,'群猴说：哪个有本事钻进瀑布去，又不伤身体，我们就拜他为王'],[12.5,'石猴应声高叫：我进去！我进去！闭眼蹲身，将身一纵，跳入瀑布'],[13.6,'瀑布后面竟是一座天造地设的石洞：花果山福地，水帘洞洞天'],[17,'石猴跳出来喊：里面好去处！大家都进去住，免得受老天之气'],[20.5,'群猴拜石猴为千岁大王，他从此称作美猴王']],function(u,dt,S){
  var fy0=H(240,-24)+.3,F0=[226,-24,top+.5],F1=[240,-17.6,H(240,-17.6)],F2=[240,-25.4,fy0+.6],k;
  home(SMk);home(KW);gens.forEach(home);mks.forEach(function(m){m.act=m.bact;});
  stn.scale.set(1,1,1);stn.visible=true;sg.scale.setScalar(8);sg.material.opacity=.8;aim(S.b1,null);aim(S.b2,null);
  if(u<4){SMk.hide=true;k=.5+.5*sin(u*5);stn.scale.setScalar(1+.04*k*u/4);sg.scale.setScalar(8+u*2+k*3);}
  else{k=ss(u,4,4.6);stn.scale.set(1+.15*k,lerp(1,.35,k),1+.15*k);sg.scale.setScalar(lerp(16,7,ss(u,4,6)));}
  poof(S.ps,u,4,226,top+2,-24,7);
  if(u>=4&&u<8.5){at(SMk,F0[0],F0[1],F0[2]);SMk.ry=PI;SMk.act=u<5?'jump':'idle';var h=headW(SMk),o=inn(u,4.6,8.3)?.55+.25*sin(u*20):0;if(o){aim(S.b1,[h[0]-.12,h[1],h[2]],[h[0]-6,h[1]+90,h[2]-160],o);aim(S.b2,[h[0]+.12,h[1],h[2]],[h[0]+6,h[1]+90,h[2]-160],o);}}
  else if(u<11){leap(SMk,u,8.5,11,F0,F1,6);}
  else if(u<12.5){at(SMk,F1[0],F1[1],F1[2]);SMk.ry=PI;SMk.act='wave';}
  else if(u<13.6){leap(SMk,u,12.5,13.6,F1,F2,3);}
  else if(u<17){SMk.hide=true;}
  else if(u<18.2){leap(SMk,u,17,18.2,F2,F1,3);}
  else if(u<20.5){walk(SMk,u,18.2,20.5,F1,[240,-15.6]);}
  else SMk.hide=true;
  KW.hide=u<20.5;poof(S.ps2,u,20.4,240,KW.by+1.5,-14.2,4);
  if(inn(u,11,17))mks.forEach(function(m){m.act=m.bact==='idle'?'wave':m.bact;});
  if(u>=21){gens.forEach(function(g){g.act='kneel';});mks.forEach(function(m,i){m.act=u<31?(i%3?'kneel':'jump'):m.bact;});}
 });S.ps=puffs(S,4,0xfff4d8);S.ps2=puffs(S,3,0xfff4d8);S.b1=ray(S,0xffe070,.1,.9,.6);S.b2=ray(S,0xffe070,.1,.9,.6);
})();

/* ================= 大闹天宫：巨灵神、哪吒、二郎神、金刚琢 ================= */
(function(){var WKa=SC(AN('齐天大圣')),JL=SC(AN('巨灵神')),NZ=SC(AN('哪吒三太子')),EL=SC(AN('二郎神')),DG=SC(AN('哮天犬')),Y=HY;
 var S=story('nantianmen',30,[[0,'玉帝派托塔天王领十万天兵下界。巨灵神打头阵，被大圣一棒打折了宣花斧'],[7.5,'哪吒现出三头六臂，大圣也变作三头六臂，两下斗得天昏地暗'],[15,'观音举荐二郎神。二郎真君带着哮天犬赶来，与大圣斗了三百余合'],[21,'太上老君在南天门上丢下金刚琢，正打中大圣的天灵盖'],[23,'大圣跌了一跤，哮天犬赶上来一口咬住腿肚子，天兵一拥而上把他捆了']],function(u,dt,S){
  home(WKa);home(JL);home(NZ);home(EL);home(DG);ring_.visible=false;
  if(u<7.5){lookA(WKa,JL);lookA(JL,WKa);if(u>5.6){JL.act='kneel';var t=ss(u,6,7.5);at(JL,lerp(74,79,t),lerp(-218,-223,t),Y);}}
  else if(u<15){var t2=ss(u,7.5,9);at(NZ,lerp(65,67.3,t2),lerp(-217,-215.6,t2),NZ.by);lookA(WKa,NZ);lookA(NZ,WKa);at(JL,79,-223,Y);JL.act='idle';WKa.act='fight';}
  else if(u<22.4){at(JL,79,-223,Y);at(NZ,62,-216,NZ.by);NZ.act='idle';var t3=ss(u,15,16.5);at(EL,70,lerp(-208,-211.4,t3),Y);lookA(WKa,EL);lookA(EL,WKa);}
  else{at(JL,79,-223,Y);JL.act='idle';at(NZ,62,-216,NZ.by);NZ.act='idle';at(EL,70,-211.4,Y);EL.act='point';WKa.act='idle';WKa.lie=ss(u,22.4,23.2);WKa.ry=PI;
   walk(DG,u,22.6,23.8,[67,-208],[70.3,-212.6],'run',function(){return Y;})||(at(DG,70.3,-212.6,Y),DG.act='run',DG.ry=PI*.9);}
  fly(ring_,u,20.8,22.4,[78,Y+22,-232],[70,Y+2.6,-214],2,30);
 });var ring_=obj(S,function(g){var r=tor(g,0xf4f2ea,.7,0,0,0);r.scale.set(.7,.7,1.6);},0,0,0);ring_.visible=false;
})();

/* ================= 凌霄宝殿：招安、弼马温 ================= */
(function(){var TB=SC(AN('太白金星')),YD=SC(AN('玉皇大帝')),Y=HY;
 var WKa=NF('lingxiao',{name:'孙悟空（受招安）',desc:'太白金星招安上天的孙悟空，见了玉帝不拜，被封作弼马温。',x:6,z:-226,y:Y,act:'idle'},WK);
 var S=story('lingxiao',26,[[0,'太白金星奏道：不如降一道招安圣旨，把那妖猴宣上天来，授他一个官职'],[5.5,'玉帝准奏，金星驾云到花果山宣旨'],[9.5,'悟空随金星上了天，见了玉帝不拜，只唱个大喏：老孙便是'],[14,'玉帝封他做御马监的弼马温，替天庭看守天马'],[18,'后来他听说弼马温是个未入流的小官，心头火起，推倒公案，打出南天门回花果山去了']],function(u,dt,S){
  home(TB);home(WKa);home(YD);var A0=[4,-238],A1=[1.6,-240.2],G=[7,-225],W1=[-.4,-239.6];
  if(u<3){walk(TB,u,0,3,A0,A1,'walk',function(){return Y;});}else if(u<5.5){at(TB,A1[0],A1[1],Y);TB.ry=PI;TB.act='kowtow';}
  else if(u<9.5){walk(TB,u,5.5,8,A1,G,'walk',function(){return Y;})||(at(TB,G[0],G[1],Y),TB.act='talk',TB.ry=0);}
  else if(u<14){walk(TB,u,9.5,12.5,G,A1,'walk',function(){return Y;})||(at(TB,A1[0],A1[1],Y),TB.ry=PI,TB.act='bow');}
  else{at(TB,A1[0],A1[1],Y);TB.ry=PI;TB.act=u<18?'bow':'shake';}
  WKa.hide=u<8||u>=24;if(u<9.5){at(WKa,G[0]-1,G[1]-.6,Y);WKa.ry=-PI*.7;}
  else if(u<18){walk(WKa,u,9.5,12.5,[G[0]-1,G[1]-.6],W1,'walk',function(){return Y;})||(at(WKa,W1[0],W1[1],Y),WKa.ry=PI,WKa.act=u<14?'talk':'scratch');}
  else{walk(WKa,u,19.5,24,W1,[8,-224],'run',function(){return Y;})||(at(WKa,W1[0],W1[1],Y),WKa.ry=PI,WKa.act='shake');}
  YD.act=inn(u,5,6.5)||inn(u,14,17)?'point':'throne';if(YD.act==='point'){YD.act='throne';}
  poof(S.ps,u,7.9,G[0]-1,Y+1.2,G[1]-.6,3);
 });S.ps=puffs(S,3);
})();

/* ================= 蟠桃园：偷桃、定身法 ================= */
(function(){var WKa=SC(AN('孙悟空（偷桃）')),FS=XN.map(function(n){return SC(AN(n[0]));}),TD=SC(AN('蟠桃园土地')),Y=HY;
 var S=story('pantaoyuan',28,[[0,'玉帝派齐天大圣看管蟠桃园。他支开土地，爬上树拣熟透的大桃吃个饱'],[7,'吃饱了，他变作二寸长的小人儿，在浓叶底下睡着了'],[9,'王母要开蟠桃盛会，七衣仙女提着花篮来园里摘桃'],[14,'仙女扯下一枝桃，惊醒了大圣。他现出本相，掣出金箍棒喝问'],[16.5,'问明蟠桃会没请他，他使个定身法，把七个仙女定在桃树下'],[21,'他自己驾云往瑶池去，偷喝仙酒，吃了满桌仙肴，搅乱了蟠桃大会']],function(u,dt,S){
  home(WKa);home(TD);FS.forEach(home);var tx_=-60,tz_=-234;
  if(u<7){WKa.act='eat';TD.hide=true;}
  else if(u<14){WKa.act='sit';WKa.sc=lerp(1,.3,ss(u,7,8));TD.hide=true;}
  else if(u<16.5){WKa.sc=lerp(.3,1,ss(u,14,14.6));WKa.act='talk';lookA(WKa,FS[0]);}
  else if(u<21){WKa.act=u<18?'point':'talk';lookA(WKa,FS[0]);}
  else{var t=ss(u,21,26);at(WKa,lerp(tx_,-48,t),lerp(tz_,-238,t),lerp(WKa.by,Y+12,t));WKa.act='fly';WKa.ry=PI/2;WKa.hide=u>26;}
  poof(S.ps,u,7,tx_,WKa.by+1,tz_,2.5);poof(S.ps2,u,14,tx_,WKa.by+1,tz_,2.5);
  FS.forEach(function(f,i){var a=i/7*PI*2-.4,gx_=tx_+cos(a)*2.6,gz_=tz_+sin(a)*2.6+.6;
   if(u<9)return;if(u<14){walk(f,u,9,13,[f.bx,f.bz],[gx_,gz_],'walk',function(){return Y;})||(at(f,gx_,gz_,Y),look(f,tx_,tz_),f.act=i===0?'lift':'idle');}
   else{at(f,gx_,gz_,Y);look(f,tx_,tz_);f.act=i===0?'lift':'idle';if(u>=16.5)f.freeze=true;}});
  if(u>=26)FS.forEach(function(f){f.hide=u<27.4;});
 });S.ps=puffs(S,3);S.ps2=puffs(S,3);
})();

/* ================= 兜率宫：八卦炉 ================= */
(function(){var LJ=SC(AN('太上老君')),T1=SC(AN('金炉童子')),T2=SC(AN('银炉童子')),fur=REF.furnace,Y=HY+10,ffl=flames.filter(function(f){return f.s.parent===fur;});
 var WKa=NF('doushuaigong',{name:'齐天大圣（八卦炉）',desc:'被擒的大圣放进八卦炉里炼了四十九天，反炼成火眼金睛。',x:-112,z:-240,y:Y,act:'walk'},WKK);
 var S=story('doushuaigong',28,[[0,'大圣被擒，刀砍斧剁都伤不了他。老君把他推进八卦炉，用文武火锻炼'],[4.5,'七七四十九天，大圣躲在巽宫位下，没被烧着，却被烟熏得两眼通红——炼成了火眼金睛'],[15,'老君开炉取丹，大圣猛地跳出来，蹬倒八卦炉，几块炉砖带火落到人间，后来就成了火焰山'],[17.5,'老君上前扯他，被他一推，跌了个倒栽葱。大圣掣出金箍棒，一路打到通明殿外']],function(u,dt,S){
  home(LJ);home(T1);home(T2);home(WKa);fur.rotation.set(0,0,0);ffl.forEach(function(f){f.m=1;});aim(S.br,null);
  if(u<3.2){walk(WKa,u,0,3.2,[-112,-239],[-112,-243.4],'walk',function(){return Y;});}
  else if(u<4.2){at(WKa,-112,-243.6,Y);WKa.ry=PI;WKa.sc=lerp(1,.15,ss(u,3.2,4.2));WKa.act='jump';}
  else if(u<15){WKa.hide=true;var k=ss(u,5,13);ffl.forEach(function(f){f.m=1+k*.9+.2*sin(u*7);});fur.rotation.z=sin(u*23)*.015*k;T1.act=T2.act='fan';}
  else if(u<16.6){leap(WKa,u,15,16.6,[-112,-244.4,Y+1],[-112,-239.6,Y],3);}
  else if(u<24){at(WKa,-112,-239.6,Y);WKa.act='fight';WKa.ry=u<19?PI*.8:0;}
  else{walk(WKa,u,24,27.5,[-112,-239.6],[-99,-238],'run',function(){return Y;});WKa.hide=u>27.5;}
  if(u>=15&&u<26){var t=ss(u,15,15.7);fur.rotation.z=-1.1*t;ffl.forEach(function(f){f.m=1.6;});}else if(u>=26)fur.rotation.z=-1.1*(1-ss(u,26,27.5));
  if(inn(u,15.2,17))aim(S.br,[-112,Y+4,-249],[-140,Y-60,-200],.7*(1-lin(u,15.2,17)));
  if(u>=17.2&&u<26){look(LJ,WKa.x,WKa.z);LJ.lie=ss(u,17.4,18);LJ.act='idle';T1.act=T2.act='kowtow';}
  poof(S.ps,u,15,-112,Y+3,-246,5);
 });S.ps=puffs(S,4,0xd8d0c8);S.br=ray(S,0xff8a30,.3,1.6,.6);
})();

/* ================= 广寒宫：天蓬元帅醉戏嫦娥 ================= */
(function(){var CE=SC(AN('嫦娥')),Y=HY+20;
 var TP=NF('guanghangong',{name:'天蓬元帅',desc:'天河的天蓬元帅，蟠桃会上喝醉了闯进广寒宫，戏弄嫦娥，被玉帝打了二千锤贬下凡，错投猪胎成了猪八戒。',x:134,z:-252,y:Y,head:'human',beard:'short',hat:'helmet',hatC:0xe8b430,type:'armor',armor:0x3a4a6a,robe:0x2a2a3a,hold:'rake',act:'walk'});
 var S=story('guanghangong',26,[[0,'蟠桃会上天蓬元帅喝醉了酒，东倒西歪，一头闯进广寒宫'],[6,'他拉住嫦娥要她陪着耍子，嫦娥再三不从，东躲西藏'],[12,'纠察灵官把他拿到玉帝面前，打了二千锤，贬下凡间'],[16,'他投胎时走错了门，钻进了母猪胎里，变成猪头人身——就是后来的猪八戒'],[20,'嫦娥回到桂树下，吴刚还在砍那棵随砍随合的桂树']],function(u,dt,S){
  home(CE);home(TP);var Tq=[129.6,-256.2];
  if(u<6){walk(TP,u,0,6,[134,-251],Tq,'walk',function(){return Y;});TP.spin=sin(u*3)*.18;}
  else if(u<12){at(TP,lerp(Tq[0],126.8,ss(u,9,12)),lerp(Tq[1],-259.4,ss(u,9,12)),Y);lookA(TP,CE);TP.act=u<9?'talk':'walk';TP.spin=sin(u*3)*.12;}
  else if(u<16){at(TP,126.8,-259.4,Y);TP.act='kneel';TP.ry=0;}
  else if(u<19.5){var t=lin(u,16,19.5);at(TP,126.8+t*8,-259.4+t*14,Y-t*t*50);TP.act='fly';TP.spin=t*8;TP.hide=u>19.3;}
  else TP.hide=true;
  if(inn(u,6,9))lookA(CE,TP);
  if(inn(u,9,20)){var t2=ss(u,9,11);at(CE,lerp(128,124.4,t2),lerp(-258,-262.4,t2),Y);CE.act=u<11?'walk':'idle';CE.ry=-2.4;}
  else if(u>=20){walk(CE,u,20,22.5,[124.4,-262.4],[128,-258],'walk',function(){return Y;});}
 });
})();

/* ================= 地府：勾生死簿 ================= */
(function(){var WKa=SC(AN('孙悟空（勾簿）')),NT=SC(AN('牛头')),MM=SC(AN('马面')),YL=SC(AN('阎罗王')),CP=SC(AN('崔判官')),Y=1.4,st=staffP(WKa),bk=prop(WKa,'book','L'),br=prop(WKa,'brush');
 var S=story('difu',26,[[0,'悟空在花果山醉卧，梦里被两个勾死人套了魂，一路拖到幽冥界'],[4,'到了森罗殿前他忽然醒悟，掣出金箍棒，打得鬼使抱头鼠窜'],[7.5,'十代阎王慌忙整衣出来，躬身问：上仙留名？'],[11,'悟空叫崔判官拿生死簿来，查到“孙悟空，天产石猴，该寿三百四十二岁”'],[13.5,'他拿起笔，把自己和猴属有名的都一笔勾了'],[18,'把簿子一掷：了账！了账！今番不伏你管了'],[21,'一路棒打出幽冥。十王只得上表，告到天庭']],function(u,dt,S){
  [WKa,NT,MM,YL,CP].forEach(home);st.show(false);bk.visible=br.visible=false;S.bk.visible=false;var G=[160,-99],F_=[160,-108],D=[160,-113.4];
  if(u<4){walk(WKa,u,0,4,G,F_,'walk');walk(NT,u,0,4,[158.4,-99.6],[158.4,-108.6],'walk');walk(MM,u,0,4,[161.6,-99.6],[161.6,-108.6],'walk');}
  else if(u<7.5){at(WKa,F_[0],F_[1],Y);WKa.act='twirl';st.show(true,1,u);WKa.ry=u*3;at(NT,lerp(158.4,153,ss(u,4.5,6.5)),lerp(-108.6,-106,ss(u,4.5,6.5)),Y);at(MM,lerp(161.6,167,ss(u,4.5,6.5)),lerp(-108.6,-106,ss(u,4.5,6.5)),Y);NT.act=MM.act='run';NT.ry=-1.2;MM.ry=1.2;if(u>6.5)NT.act=MM.act='kneel';}
  else if(u<11){walk(WKa,u,7.5,9.5,F_,D,'walk')||(at(WKa,D[0],D[1],Y),WKa.ry=PI,WKa.act='talk');st.show(true);YL.act='bow';}
  else if(u<18){at(WKa,D[0],D[1],Y);WKa.ry=PI;bk.visible=true;br.visible=u>=13.5;WKa.act=u<13.5?'talk':'write';walk(CP,u,11,12.5,[156,-113],[158.6,-113.4],'walk')||(at(CP,158.6,-113.4,Y),lookA(CP,WKa),CP.act='bow');YL.act='bow';}
  else if(u<21){at(WKa,D[0],D[1],Y);WKa.ry=PI;WKa.act=u<19?'point':'talk';st.show(true);at(CP,158.6,-113.4,Y);CP.act='kowtow';lookA(CP,WKa);fly(S.bk,u,18,19.2,[159.6,Y+1.4,-113.8],[156.5,Y+.15,-116],1.2,9)||(u>=19.2&&(S.bk.visible=true,S.bk.position.set(156.5,Y+.15,-116)));}
  else{walk(WKa,u,21,25,D,[160,-98],'walk');WKa.act='twirl';st.show(true,1,u);WKa.hide=u>=25;YL.act='kowtow';CP.act='kowtow';S.bk.visible=true;S.bk.position.set(156.5,Y+.15,-116);}
 });S.bk=obj(S,function(g){box(g,0x3a2a1a,.7,.14,.5,0,0,0);box(g,0xe8dcc0,.62,.15,.44,.03,.01,0);},0,0,0);S.bk.visible=false;
})();

/* ================= 长安：太宗送别 ================= */
(function(){var TZ=SC(AN('唐太宗')),XZ=SC(AN('玄奘法师')),Y=2,bw=prop(TZ,'bowl'),bw2=prop(XZ,'bowl');
 var S=story('changan',28,[[0,'贞观十三年九月，玄奘法师奉旨往西天取经，唐太宗带着文武百官送到关外'],[4.5,'太宗捧起一杯御酒，问明了他的志向，赐他法号“三藏”，结为兄弟'],[8.5,'又拈一撮尘土弹入酒中：宁恋本乡一捻土，莫爱他乡万两金'],[12,'三藏领会了，把御酒一饮而尽，叩谢君恩'],[16.5,'三藏辞别出关，一路往西去了，从此十四年历经八十一难']],function(u,dt,S){
  home(TZ);home(XZ);bw.visible=bw2.visible=false;S.dust.visible=false;
  if(u<4.5){TZ.act='talk';}
  else if(u<12){walk(TZ,u,4.5,6,[172,52],[172,54.3])||(at(TZ,172,54.3,Y),TZ.ry=0,TZ.act=u<8.5?'point':u<10?'bow':'point');bw.visible=true;if(inn(u,8.6,10)){var t=lin(u,8.6,10);S.dust.visible=true;S.dust.position.set(172.15,Y+2.4-t*.6,55);S.dust.material.opacity=1-t;S.dust.scale.setScalar(.6+t*.4);}}
  else if(u<16.5){at(TZ,172,54.3,Y);TZ.ry=0;TZ.act='talk';bw2.visible=u<14.5;XZ.act=u<14.5?'eat':'kowtow';XZ.ry=PI;}
  else{at(TZ,172,54.3,Y);TZ.ry=0;TZ.act='wave';var R1=[172,56],R2=[172,61],R3=[160,53];walk(XZ,u,16.5,19.5,R1,R2)||walk(XZ,u,19.5,26.5,R2,R3);XZ.hide=u>=26.5;}
 });S.dust=spr(S,'cloudb',0xb89a6a);
})();

/* ================= 五行山：揭帖救悟空 ================= */
(function(){var WKa=SC(AN('孙悟空（压在山下）')),TD=SC(AN('五行山土地')),SS_=SC(AN('山神')),tie=REF.tie,ty=H(143,-77),tie0=tie.position.clone(),Yt=WKa.by;
 var TS2=NF('wuxingshan',{name:'唐三藏（揭帖）',desc:'唐僧路过五行山，爬上山顶揭了如来的金字压帖，救出孙悟空，收他做了大徒弟。',x:151,z:-49,act:'walk'},TS);
 var S=story('wuxingshan',30,[[0,'孙悟空被如来压在五行山下五百年，饥餐铁丸，渴饮铜汁'],[3,'唐僧路过山下，那猴子大叫：师父，你怎么此时才来？我保你上西天去！'],[6.5,'山顶有如来的六字真言压帖。唐僧攀藤附葛，爬到了山顶'],[11.5,'唐僧对着金字压帖祷告，轻轻一揭，帖子化作一阵香风，飞上天去了'],[15.5,'悟空叫师父走远些。只听一声响亮，山崩地裂，他跳了出来'],[20,'悟空跪下拜师。唐僧给他取个混名，叫作孙行者'],[25,'师徒二人收拾行李，一同往西去了']],function(u,dt,S){
  home(WKa);home(TD);home(SS_);home(TS2);tie.position.copy(tie0);tie.rotation.set(0,0,0);tie.visible=true;tie.material.opacity=1;tie.material.transparent=true;
  var B=[146.2,-53.6],Tp=[143,-73.6];
  if(u<3)walk(TS2,u,0,3,[151,-49],B);
  else if(u<6.5){at(TS2,B[0],B[1]);lookA(TS2,WKa);TS2.act='talk';WKa.act='trapped';}
  else if(u<11.5)walk(TS2,u,6.5,11.5,B,Tp);
  else if(u<15.5){at(TS2,Tp[0],Tp[1]);TS2.ry=PI;TS2.act=u<13.5?'pray':'pointUp';}
  else if(u<20)walk(TS2,u,15.5,19.5,Tp,[147.6,-51])||(at(TS2,147.6,-51),lookA(TS2,WKa),TS2.act='idle');
  else if(u<25){at(TS2,147.6,-51);TS2.act='talk';lookA(TS2,WKa);}
  else walk(TS2,u,25,30,[147.6,-51],[136,-48]);
  if(u>=13.5&&u<20){var t=ss(u,13.5,17);tie.position.set(tie0.x+t*2,tie0.y+t*14,tie0.z+t*3);tie.rotation.set(t*6,t*9,0);tie.material.opacity=1-t;tie.visible=t<1;}else if(u>=20&&u<29.4)tie.visible=false;
  if(u<18.6){WKa.act=u<6.5?'trapped':'trapped';}
  else if(u<20)leap(WKa,u,18.6,20,[143,-57.5,Yt],[145.6,-52.2,H(145.6,-52.2)],4);
  else if(u<25){at(WKa,145.6,-52.2);lookA(WKa,TS2);WKa.act='kowtow';}
  else{walk(WKa,u,25,30,[145.6,-52.2],[134.4,-49.4]);}
  poof(S.ps,u,18.4,143,Yt+1,-57.6,7);if(u>=18.6){TD.act=SS_.act='bow';}
 });S.ps=puffs(S,4,0xc8b8a0);
})();

/* ================= 鹰愁涧：小白龙 ================= */
(function(){var D=dragons.filter(function(d){return d.name==='小白龙';})[0],f0=D.f;
 var HR=NQ('yingchoujian',{name:'唐僧的白马',desc:'唐太宗赐给唐僧的白马，在鹰愁涧被小白龙一口吞了。',kind:'horse',c:0xf0ece4,saddle:1,x:122,z:54,act:'walk'});
 var LM=NQ('yingchoujian',{name:'白龙马',desc:'西海龙王三太子玉龙被观音点化，化作白龙马，驮唐僧西天取经，后来封为八部天龙。',kind:'horse',c:0xfaf8f2,saddle:1,mane:0xe8dcc0,x:116,z:56,act:'idle'});
 var TS3=NF('yingchoujian',{name:'唐僧（鹰愁涧）',desc:'唐僧在鹰愁涧丢了白马，坐在涧边发愁。',x:123,z:56,act:'walk'},TS),WK3=NF('yingchoujian',{name:'孙悟空（鹰愁涧）',x:121,z:57,act:'walk'},WK);
 var GY3=NF('yingchoujian',{name:'观音菩萨（鹰愁涧）',desc:'观音赶到鹰愁涧，叫出玉龙，摘了他项下明珠，把他变作白马。',x:114,z:52,y:14,act:'idle',ex:{halo:3,ribbon:0xe8c050,cloud:1}},GY);
 var dv=0,dvT=[0,0,0];
 D.f=function(u,v){f0(u,v);if(dv>0){v.x=lerp(v.x,dvT[0],dv);v.y=lerp(v.y,dvT[1],dv);v.z=lerp(v.z,dvT[2],dv);}};
 var S=story('yingchoujian',28,[[0,'唐僧师徒来到蛇盘山鹰愁陡涧'],[4,'涧里钻出一条玉龙，张开大口，把唐僧的白马连鞍辔一口吞了下去'],[8,'悟空和他斗了几回，那龙钻进涧底再不出来。悟空只好请来观音菩萨'],[12.5,'原来他是西海龙王三太子，因纵火烧了殿上明珠被贬，在此等候取经人'],[15,'菩萨摘了他项下明珠，杨柳枝蘸甘露一拂，玉龙变作一匹白马'],[19,'白龙马驮着唐僧，师徒继续往西去了']],function(u,dt,S){
  home(HR);home(LM);home(TS3);home(WK3);home(GY3);D.g.visible=true;dv=0;
  var HP=[118.5,53];
  if(u<4){walk(HR,u,0,4,[124,54.5],HP);walk(TS3,u,0,4,[126,56],[121,55.4]);walk(WK3,u,0,4,[127,57.5],[122.2,57]);}
  else{at(TS3,121,55.4);TS3.act=u<8?'shake':'pray';lookA(TS3,HR);at(WK3,122.2,57);}
  if(u>=4&&u<5.6){at(HR,HP[0],HP[1]);HR.act='idle';dv=ss(u,4,5)*(1-ss(u,5.2,5.8));dvT=[HP[0],H(HP[0],HP[1])+1,HP[1]];}
  if(u>=5.2&&u<19)HR.hide=true;if(u>=19)HR.hide=true;
  poof(S.ps,u,5.1,HP[0],H(HP[0],HP[1])+1,HP[1],4);
  if(inn(u,6,9)){var t=lin(u,6,9);at(WK3,lerp(122.2,116,t),lerp(57,50,t),H(122,57)+sin(t*PI)*6);WK3.act='fly';WK3.ry=-2.4;}
  else if(u>=9)lookA(WK3,GY3);
  GY3.hide=u<9;if(u>=9)at(GY3,114,51,lerp(20,H(114,51)+9,ss(u,9,11)));GY3.act=u>=14&&u<16?'point':'idle';
  if(u>=15.4)D.g.visible=false;poof(S.ps2,u,15.2,114,8,46,9);
  LM.hide=u<15.6;if(u>=15.6){if(u<19){at(LM,116,52.5);look(LM,TS3.x,TS3.z);LM.act='idle';}else{walk(LM,u,19,25,[116,52.5],[102,44]);walk(TS3,u,19,25,[121,55.4],[103,45.5]);walk(WK3,u,19,25,[122.2,57],[104.5,47]);if(u<25){TS3.act='walk';}LM.hide=u>=25.4;TS3.hide=WK3.hide=u>=25.4;}}
 });S.ps=puffs(S,4,0xe8f4ff);S.ps2=puffs(S,4,0xfff8e0);
})();

/* ================= 黑风山：袈裟 ================= */
(function(){var BR,mf,JC=SC(AN('金池长老')),HX=SC(AN('黑熊精')),y=3.5,ffl=flames.filter(function(f){return abs(f.s.position.x-100)<7&&abs(f.s.position.z+76)<4;}),cl=prop(HX,'cloth','L');
 var S=story('heifengshan',28,[[0,'观音禅院的金池长老，见了唐僧的锦斓袈裟，起了贪心，要留下来看一夜'],[5,'徒孙广智出主意：半夜放火，烧死他们师徒，袈裟就是我们的了'],[8.5,'悟空借来广目天王的辟火罩罩住唐僧，又使神通把风一吹，火反烧了观音禅院'],[10.5,'黑风洞里的大黑熊望见火光，摇身一变，化作一条黑汉'],[12.2,'黑熊精借口救火，瞧见袈裟霞光万道，顺手偷回了黑风洞'],[20,'他要开个“佛衣会”，请来凌虚子、白衣秀士庆贺'],[24.3,'观音变作凌虚子，骗他吞下一粒仙丹。黑熊精疼得现了原形，跪地求饶，后来做了落伽山的守山大神']],function(u,dt,S){
  home(JC);home(HX);cl.visible=false;S.ks.visible=false;var K=[98.4,y+1.2,-73];
  ffl.forEach(function(f){f.m=u<6?0:ss(u,6,10)*(u<20?1:1-ss(u,22,26))*1.3;});
  if(u<12){S.ks.visible=true;S.ks.position.set(K[0],K[1]+.15*sin(u*2),K[2]);look(JC,K[0],K[2]);JC.act=u<5?'talk':u<8.5?'point':'shake';}
  else{JC.act='kowtow';}
  home(BR);BR.hide=true;
  if(u<12.1){HX.hide=true;at(HX,90,-89);HX.ry=0;HX.act='idle';BR.hide=false;if(u<7.5){var ba=u*.8;at(BR,90+sin(ba)*3,-90+cos(ba)*1.5);BR.ry=ba+PI/2;BR.act='prowl';}else{at(BR,90,-89);BR.ry=.4;BR.act='roar';}morph(mf,BR,HX,u,10.5,90,H(90,-89),-89,3);}
  else if(u<15)walk(HX,u,12.1,15,[90,-89],[97,-74.6]);
  else if(u<17){at(HX,97,-74.6);look(HX,K[0],K[2]);HX.act='lift';cl.visible=u>=16;S.ks.visible=u<16;S.ks.position.set(K[0],K[1],K[2]);}
  else if(u<20){walk(HX,u,17,20,[97,-74.6],[90,-90.5]);cl.visible=true;}
  else{at(HX,90,-90.5);HX.ry=0;HX.act=u<24.3?'dance':'writhe';cl.visible=u<24.3;at(BR,90,-90.5);BR.ry=0;BR.act='kneel';BR.hide=u<25.1;if(u>=24.3){if(u>=25.9)HX.hide=true;morph(mf,HX,BR,u,24.3,90,H(90,-90.5),-90.5,3);}}
 });BR=NB('heifengshan',{kind:'bear',name:'黑熊精（原形）',desc:'黑熊精的原形，一头大黑熊，后来被观音收去做了守山大神。',x:90,z:-89,s:1.5,act:'prowl'});mf=morphFx(S);S.ks=obj(S,function(g){box(g,0xc0302a,1.1,1.3,.06,0,0,0);box(g,0xf3cf55,1.12,.08,.08,0,.35,0);box(g,0xf3cf55,.08,1.32,.08,0,0,0);box(g,0xf3cf55,1.12,.08,.08,0,-.3,0);},0,0,0);
 var gl=glow(S.ks,0,0,-.1,3.2,0xfff0b0);
})();

/* ================= 高老庄：悟空变翠兰 ================= */
(function(){var BJa=SC(AN('猪刚鬣')),WKa=SC(AN('孙悟空（降八戒）')),CL=SC(AN('高翠兰')),GT=SC(AN('高太公')),Y=2;
 var FK=NF('gaolaozhuang',{name:'假翠兰',desc:'悟空变作高翠兰的模样，坐在房里等猪八戒回来。',x:64,z:13,y:Y,head:'human',hair:'high',type:'dress',robe:0xe88aa0,trim:0xc44a6a,act:'idle'});
 var S=story('gaolaozhuang',30,[[0,'高太公诉苦：三年前招了个女婿，长嘴大耳，饭量奇大，还把三女儿翠兰锁在后宅'],[5,'悟空让翠兰躲开，自己摇身一变，变作翠兰的模样坐在房里'],[8.5,'天黑了，一阵狂风，那妖怪回来了，搂着“翠兰”就要亲嘴'],[14,'悟空现了本相，喝一声：认得我老孙么？八戒吓得化作狂风往云栈洞逃去'],[20.5,'两人一路打到云栈洞。八戒听说是保唐僧取经的，丢了钉耙就拜，做了二师弟']],function(u,dt,S){
  [BJa,WKa,CL,GT,FK].forEach(home);var R=[64,13],B0=[52,24],B1=[64.4,14.1],RUN=[56,26.5];
  CL.hide=u>=6.4;FK.hide=u<6.2||u>=14.2;WKa.hide=u>=5.8&&u<14.2;
  if(u<5.8){at(WKa,71,15.4,Y);lookA(WKa,GT);WKa.act='talk';at(GT,68,14.6,Y);lookA(GT,WKa);GT.act='talk';}
  else{GT.hide=u<26;}
  if(inn(u,4.6,6.4))walk(CL,u,4.6,6.4,[64,13],[60.2,15.4]);
  poof(S.ps,u,6,64,Y+1,13,3);poof(S.ps2,u,14,64,Y+1,13,3);
  if(u<8.5)BJa.hide=true;else if(u<12.5){walk(BJa,u,8.5,12.5,B0,B1);BJa.spin=0;}
  else if(u<14){at(BJa,B1[0],B1[1],Y);lookA(BJa,FK);BJa.act='hug';}
  else if(u<16.5){walk(BJa,u,14,16.5,B1,RUN,'run');}
  else if(u<20.5){at(BJa,RUN[0],RUN[1],Y);lookA(BJa,WKa);BJa.act='fight';}
  else{at(BJa,RUN[0],RUN[1],Y);lookA(BJa,WKa);BJa.act='kowtow';}
  look(FK,B1[0],B1[1]);FK.act='idle';
  if(u>=14.2){if(u<16.5)walk(WKa,u,14.2,16.5,[64,13],[58,24.4],'run')||0;else{at(WKa,58,24.4,Y);lookA(WKa,BJa);WKa.act=u<20.5?'fight':'talk';}if(u<15){at(WKa,64,13,Y);WKa.act='fight';lookA(WKa,BJa);}}
 });S.ps=puffs(S,3);S.ps2=puffs(S,3);
})();

/* ================= 黄风岭：三昧神风 ================= */
(function(){var HF=SC(AN('黄风怪')),tor_=tornados.filter(function(t){return t.cx===42;})[0],Y=H(50,-60);tor_.ctl=true;
 var WK4=NF('huangfengling',{name:'孙悟空（黄风岭）',desc:'悟空被黄风怪一口神风吹得眼珠酸痛，冷泪常流。',x:50,z:-55,act:'walk'},WK);
 var LJ4=NF('huangfengling',{name:'灵吉菩萨',desc:'小须弥山的灵吉菩萨，如来赐他定风丹和飞龙宝杖，专降黄风怪。',x:52,z:-66,y:20,head:'human',hair:'bald',type:'monk',robe:0xe8c860,kasaya:0xc0302a,hold:'staff',act:'idle',ex:{halo:2.4,cloud:1}});
 var MS=NB('huangfengling',{name:'黄毛貂鼠',desc:'黄风怪的原形，灵山脚下得道的黄毛貂鼠，偷了琉璃盏里的清油。',kind:'marten',x:50,z:-67,s:1.2,act:'idle'}),mf;
 var S=story('huangfengling',28,[[0,'黄风怪手下的虎先锋使个金蝉脱壳，把唐僧抓进了黄风洞。悟空打上门来'],[5,'黄风怪张口一吹，三昧神风飞沙走石，吹得悟空在半空打转'],[10.5,'他眼珠酸痛，冷泪常流。护法伽蓝送来眼药，又指点他去请灵吉菩萨'],[15,'灵吉菩萨在半空丢下飞龙宝杖，变作一条八爪金龙'],[18.5,'金龙两爪抓住妖精，往石崖上一摔，现了原形——原来是一只黄毛貂鼠']],function(u,dt,S){
  home(HF);home(WK4);home(LJ4);home(MS);S.gd.visible=false;var W0=[50,-55],W1=[50,-61.2];
  if(u<5){walk(WK4,u,0,2.5,W0,W1)||(at(WK4,W1[0],W1[1]),lookA(WK4,HF),WK4.act='fight');lookA(HF,WK4);HF.act='cast';}
  else if(u<10.5){HF.act='blow';lookA(HF,WK4);var t=ss(u,5.5,9.5);at(WK4,W1[0]+sin(t*PI*3)*2,lerp(W1[1],-50,t),H(50,-58)+sin(t*PI)*8);WK4.spin=t*14;WK4.act='fly';}
  else{at(WK4,50,-50);WK4.act=u<15?'scratch':'point';WK4.ry=PI;HF.act=u<18.5?'cast':'idle';}
  var tk=u<5?0:u<10.5?ss(u,5,6):1-ss(u,10.5,12);tor_.g.visible=tk>.02;tor_.g.scale.setScalar(.6+tk*.8);var tt=ss(u,5,9.5);tor_.g.position.set(lerp(50,50,tt)+sin(u*2)*1.5,H(50,-60),lerp(-65,-53,tt));
  LJ4.hide=u<14.5;if(u>=14.5)at(LJ4,52,-66,lerp(Y+18,Y+11,ss(u,14.5,16)));LJ4.act=inn(u,15.5,17)?'point':'idle';look(LJ4,50,-67);
  if(inn(u,16,18.6)){var t2=ss(u,16,18.4);S.gd.visible=true;S.gd.position.set(52-t2*2,Y+10-t2*8,-66-t2);S.gd.rotation.set(0,u*6,t2*1.5);}
  HF.hide=u>=19.2;MS.hide=u<19.2;at(MS,50,-67);MS.ry=0;MS.act=u<22?'roar':'kneel';morph(mf,HF,MS,u,18.4,50,H(50,-68),-68,3.5);
 });mf=morphFx(S,0x8a6a2a);S.gd=obj(S,function(g){for(var i=0;i<12;i++)sph(g,0xe8b430,.4-i*.025,.35-i*.02,.5,sin(i*.9)*.6,0,i*.45-2.5);sph(g,0xf0c040,.45,.38,.6,0,.1,2.6);for(var k=-1;k<=1;k+=2)stick(g,0xe8b430,.06,[k*.3,0,1],[k*.9,-.6,1.4]);},0,0,0);S.gd.visible=false;S.ps=puffs(S,4,0xd8b870);
})();

/* ================= 流沙河：收沙僧、骷髅法船 ================= */
(function(){var SH=SC(AN('沙悟净（流沙河）')),BJa=SC(AN('猪八戒（战流沙）')),MZ=SC(AN('木吒')),WK5=SC(AN('孙悟空（观战）')),raft=REF.raft;bakeC(raft);var r0=raft.position.clone();
 var TS5=NF('liushahe',{name:'唐僧（渡流沙）',desc:'唐僧坐着骷髅法船渡过八百里流沙河。',x:22,z:6,y:.5,act:'pray'},TS);
 var S=story('liushahe',30,[[0,'八百里流沙河，鹅毛飘不起，芦花定底沉。沙悟净从水里钻出来，与八戒大战'],[8,'悟空请来观音，菩萨派木吒提着红葫芦，驾云来到河边'],[11,'木吒高叫：悟净！取经人在此多时，还不归顺！'],[12.5,'沙悟净一听是取经人，赶紧上岸下拜，从此拜唐僧为师'],[16,'他把颈下九个骷髅用索子结成九宫，木吒把葫芦放在当中，化作一只法船'],[20,'唐僧坐上法船，稳似轻舟，不一时就渡过了弱水'],[27,'上岸以后，法船化作九股阴风，寂然不见']],function(u,dt,S){
  [SH,BJa,MZ,WK5,TS5].forEach(home);raft.visible=true;raft.position.copy(r0);raft.scale.set(1,1,1);
  if(u<8){lookA(SH,BJa);lookA(BJa,SH);var dv_=inn(u,3.5,5.5)?ss(u,3.5,4)-ss(u,5,5.5):0;SH.y0=SH.by-dv_*2.2;SH.act='fight';}
  else if(u<12.5){SH.act='idle';lookA(SH,MZ);BJa.act='idle';at(MZ,lerp(24,27.6,ss(u,8,11)),lerp(32,21,ss(u,8,11)),lerp(6,H(27.6,21)+.2,ss(u,8,11)));MZ.act=u<11?'idle':'point';lookA(MZ,SH);}
  else{at(MZ,27.6,21,H(27.6,21)+.2);lookA(MZ,SH);MZ.act='idle';BJa.act='idle';lookA(BJa,SH);at(SH,26.6,18.4,H(26.6,18.4));lookA(SH,MZ);SH.act=u<16?'kowtow':u<18?'lift':'idle';}
  var rk=u<16.5?0:ss(u,16.5,18.5);if(u>=27)rk=1-ss(u,27,28.5);raft.visible=rk>.02;raft.scale.setScalar(Math.max(.02,rk));
  TS5.hide=u<19||u>=28;if(u>=19){var t=ss(u,20,27);raft.position.set(r0.x+t*1,r0.y+sin(u*1.4)*.12,r0.z+t*13);at(TS5,raft.position.x,raft.position.z,raft.position.y+.4);TS5.ry=0;}
  poof(S.ps,u,17,22,.6,6,6);poof(S.ps2,u,27,raft.position.x,.6,raft.position.z,6);
  if(u>=12.5){at(WK5,lerp(30,29,ss(u,12.5,14)),22,lerp(10,H(29,22)+.1,ss(u,12.5,14)));WK5.act=u<14?'fly':'idle';}
 });S.ps=puffs(S,4,0xf4f0e0);S.ps2=puffs(S,4,0x8a8a9a);
})();

/* ================= 五庄观：人参果 ================= */
(function(){var ZY=SC(AN('镇元大仙')),QF=SC(AN('清风')),MY=SC(AN('明月')),WKa=SC(AN('孙悟空（偷果）')),BJa=SC(AN('猪八戒（嘴馋）')),tree=REF.tree,Y=2.6,f1=prop(QF,'peach'),f2=prop(MY,'peach'),f3=prop(BJa,'peach','L');bakeC(tree);
 var S=story('wuzhuangguan',32,[[0,'镇元大仙去赴元始天尊的讲会，嘱咐清风、明月摘两个人参果招待唐僧'],[4,'唐僧见那果子像三朝未满的孩童，吓得不敢吃，两个童子就躲进房里分着吃了'],[9,'八戒嘴馋，撺掇悟空去偷。悟空拿金击子去敲，一个果子落地就钻进土里不见了'],[14,'他用衣襟兜了三个。八戒一口吞下，连滋味也没尝出来'],[19.5,'清风、明月发现果子少了，指着悟空骂个不停'],[23,'悟空大怒，使个法，把人参果树连根推倒'],[27,'镇元大仙回来，袖里乾坤一抖，就把师徒四人连马带担子都装了进去']],function(u,dt,S){
  [ZY,QF,MY,WKa,BJa].forEach(home);tree.rotation.set(0,0,0);f1.visible=f2.visible=f3.visible=false;S.fr.visible=false;
  if(u<4){walk(ZY,u,0,3,[4,-34],[4,-22.5])||(ZY.hide=true);if(u>=2.4){ZY.y0=lerp(Y,Y+8,ss(u,2.4,4));ZY.act='fly';}}else if(u<27)ZY.hide=true;
  else{at(ZY,4,-24.5,Y);ZY.ry=PI;ZY.act=u<29?'point':'talk';}
  if(u<9){QF.act=MY.act=u<4?'talk':'eat';f1.visible=f2.visible=u>=2;look(QF,MY.x,MY.z);look(MY,QF.x,QF.z);}
  else if(u<19.5){QF.act=MY.act='idle';}
  else if(u<23){QF.act=MY.act='point';lookA(QF,WKa);lookA(MY,WKa);}
  else{QF.act=MY.act=u<27?'kowtow':'kneel';lookA(QF,WKa);lookA(MY,WKa);}
  if(u<9){WKa.hide=u<6;WKa.act='jump';}
  else if(u<12){WKa.act='fight';fly(S.fr,u,10,11.2,[-2.4,Y+6.2,-30.4],[-2.2,Y+.1,-29.4],0);if(u>=11.2&&u<11.8){S.fr.visible=true;S.fr.position.set(-2.2,Y+.1-(u-11.2)*.5,-29.4);}}
  else if(u<14)leap(WKa,u,12,14,[-3,-31,WKa.by],[6.4,-26.4,Y],3);
  else if(u<23){at(WKa,6.4,-26.4,Y);lookA(WKa,BJa);WKa.act=u<19.5?'talk':'shake';}
  else if(u<25){walk(WKa,u,23,24.6,[6.4,-26.4],[-.6,-28.4])||(at(WKa,-.6,-28.4,Y),look(WKa,-3,-30),WKa.act='hug');}
  else{at(WKa,-.6,-28.4,Y);look(WKa,-3,-30);WKa.act=u<27?'lift':'idle';}
  if(u>=14&&u<19.5){f3.visible=u<16;BJa.act='eat';lookA(BJa,WKa);}
  if(u>=24.4)tree.rotation.z=ss(u,24.4,26)*1.35+sin(u*3)*.0;
  if(u>=29.5)[WKa,BJa].forEach(function(a){a.sc=1-ss(u,29.5,30.4);});
 });S.fr=obj(S,function(g){sph(g,0xf6e0b0,.18,.18,.18,0,.22,0);sph(g,0xf0d4a0,.14,.2,.14,0,0,0);},0,0,0);S.fr.visible=false;
})();

/* ================= 白虎岭：三打白骨精 ================= */
(function(){var V=SC(AN('白骨精（村姑）')),O=SC(AN('白骨精（老妇）')),M_=SC(AN('白骨精（老翁）')),G=SC(AN('白骨夫人')),WKa=SC(AN('孙悟空（三打白骨精）'));
 var TS6=NF('baihuling',{name:'唐僧（白虎岭）',desc:'唐僧肉眼凡胎，看不出妖精，怪悟空接连打死三个好人。',x:-23.5,z:69,act:'idle'},TS);
 var S=story('baihuling',33,[[0,'白骨夫人在阴风里一晃，摇身变作美貌村姑，提着一罐香米饭，说是来斋僧'],[3.2,'悟空火眼金睛认出是妖精，当头一棒。妖精使个解尸法逃了，丢下一具假尸首'],[6,'唐僧怪他无故伤人，念起紧箍咒，疼得悟空抱头打滚'],[9.5,'白骨精又在半空里一转，变作八十岁的老妇人，拄着竹杖哭着来寻女儿'],[12.2,'悟空又是一棒，妖精又化作一阵风逃走。唐僧又念了二十遍紧箍咒'],[18,'第三次她变作白发老公公，念着经来寻妻女'],[21,'悟空叫来山神土地在半空作证，一棒打死了妖精，地上只剩一堆白骨，脊梁上刻着“白骨夫人”'],[26,'唐僧仍听信八戒挑唆，写下贬书。悟空含泪拜别师父，回了花果山']],function(u,dt,S){
  [V,O,M_,G,WKa,TS6].forEach(home);var Tg=[-21.4,73.6],W=[-20,70.4];S.bones.visible=u>=23.2;
  function come(a,t0,t1,from,die){if(u<t0){a.hide=true;return;}if(u<t1){walk(a,u,t0,t1,from,Tg);return;}at(a,Tg[0],Tg[1]);lookA(a,TS6);a.act='idle';if(u>=die){a.lie=ss(u,die,die+.5);a.act='idle';}if(u>=die+2.6)a.hide=true;}
  come(V,1.2,2.9,[-24.5,79],3.6);if(u<2.9&&u>=1.2)V.act='walk';
  come(O,10.7,12.2,[-17,81],12.8);come(M_,19.2,20.8,[-15,82],22.4);
  at(WKa,W[0],W[1]);lookA(WKa,TS6);WKa.act='idle';
  function strike(t0){if(inn(u,t0-.6,t0+.6)){var t=ss(u,t0-.6,t0);at(WKa,lerp(W[0],-20.6,t),lerp(W[1],72.4,t));look(WKa,Tg[0],Tg[1]);WKa.act='fight';return true;}return false;}
  strike(3.6);strike(12.8);strike(22.4);
  if(inn(u,6,9.5)||inn(u,14,18)){WKa.act=u<7.5||inn(u,14,15.5)?'scratch':'writhe';TS6.act='talk';lookA(TS6,WKa);}
  else if(inn(u,24,26))WKa.act='point';
  else if(u>=26){TS6.act='shake';lookA(TS6,WKa);if(u<29){WKa.act='kowtow';lookA(WKa,TS6);}else{var t2=ss(u,29,32);at(WKa,lerp(W[0],-10,t2),lerp(W[1],60,t2),H(-20,70)+t2*14);WKa.act='fly';WKa.ry=2.4;WKa.hide=u>=32;}}
  /* 白骨夫人：每回从假尸首里化风逃走，第三回被打出原形 */
  G.hide=true;[[3.7,6.2],[12.9,15.2],[22.5,23.2]].forEach(function(w,i){if(inn(u,w[0],w[1])){var t=lin(u,w[0],w[1]);G.hide=false;at(G,Tg[0]+t*(i===2?0:4),Tg[1]+t*(i===2?1:8),H(Tg[0],Tg[1])+.5+t*(i===2?3:9));G.act='fly';G.sc=i===2?1-t*.6:1;G.spin=i===2?t*6:0;}});
  [[V,0,[-24.5,79]],[O,9.5,[-17,81]],[M_,18,[-15,82]]].forEach(function(m,i){if(inn(u,m[1],m[1]+1.2)){at(m[0],m[2][0],m[2][1]);lookA(m[0],TS6);at(G,m[2][0],m[2][1],H(m[2][0],m[2][1])+.2);G.act='fly';G.sc=1;G.spin=0;morph(S.mf,G,m[0],u,m[1],m[2][0],H(m[2][0],m[2][1]),m[2][1],2.4,1.2);}});
  poof(S.ps,u,3.6,Tg[0],H(Tg[0],Tg[1])+1,Tg[1],3.5);poof(S.ps2,u,12.8,Tg[0],H(Tg[0],Tg[1])+1,Tg[1],3.5);poof(S.ps3,u,22.4,Tg[0],H(Tg[0],Tg[1])+1,Tg[1],4);
 });S.ps=puffs(S,3,0xe0e0e8);S.ps2=puffs(S,3,0xe0e0e8);S.ps3=puffs(S,3,0xe0e0e8);S.mf=morphFx(S,0xc8c8d8,0xd0f0ff);
 S.bones=obj(S,function(g){sph(g,0xf1ede2,.3,.28,.32,0,.25,-.9);for(var i=0;i<7;i++)box(g,0xf1ede2,.12,.1,.24,0,.1,-.5+i*.24);for(var k=0;k<4;k++){stick(g,0xf1ede2,.05,[-.1,.1,-.3+k*.22],[-.5,.1,-.4+k*.22]);stick(g,0xf1ede2,.05,[.1,.1,-.3+k*.22],[.5,.1,-.4+k*.22]);}stick(g,0xf1ede2,.06,[0,.1,1.2],[-.4,.08,2.2]);stick(g,0xf1ede2,.06,[0,.1,1.2],[.4,.08,2.2]);},-21.4,H(-21.4,73.6),73.6);
})();

/* ================= 平顶山：假葫芦换真宝贝、叫一声就装进去 ================= */
(function(){var JX=SC(AN('精细鬼')),LL=SC(AN('伶俐虫')),YJ=SC(AN('银角大王')),WKa=SC(AN('孙悟空（变道士）')),gd1=prop(JX,'gourd','L'),gd2=prop(WKa,'gourd'),gd3=prop(WKa,'gourd','L');
 var WK7=NF('pingdingshan',{name:'孙悟空（应声）',desc:'银角大王叫一声“孙行者”，悟空应了，就被吸进了紫金红葫芦。',x:-39,z:-87,act:'idle'},WK);
 var S=story('pingdingshan',30,[[0,'精细鬼、伶俐虫拿着紫金红葫芦去装孙行者。悟空变作一个老道士拦住他们'],[4,'他拿出一个假葫芦说：你们那个只能装人，我这个连天都装得下'],[6.5,'哪吒借来真武的皂雕旗，把南天门一遮，天一下黑了——小妖以为天真被装了'],[10,'两个小妖拿真葫芦换了假葫芦，那假的原是一根毫毛变的，一会儿就不见了'],[15,'银角大王另拿一个葫芦，叫一声“孙行者”，悟空应了一声，嗖的就被吸了进去'],[21,'悟空在葫芦里变作一只小虫，趁银角揭开盖子，嗡的一声飞了出来']],function(u,dt,S){
  [JX,LL,YJ,WKa,WK7].forEach(home);gd1.visible=gd2.visible=gd3.visible=false;S.gs.visible=false;
  if(u<15){WK7.hide=true;lookA(JX,WKa);lookA(LL,WKa);JX.act=LL.act='talk';gd1.visible=u<10;
   if(u<4)WKa.act='talk';else if(u<10){WKa.act='lift';gd2.visible=true;JX.act=LL.act=u>6.5?'kneel':'talk';}
   else{WKa.act='talk';gd3.visible=true;JX.act='point';JX.hide=false;if(u>=12){JX.act=LL.act='shake';}if(u>=12.8)WKa.hide=true;}
   if(inn(u,6.5,10))ENV.dark=Math.min(ENV.dark,S.focus?.45+.55*(ss(u,9.4,10)+1-ss(u,6.5,7.2)):1);}
  else{WKa.hide=true;JX.act=LL.act='idle';YJ.act=u<21?'cast':'shake';if(u<17.2){at(WK7,-40,-87.4);lookA(WK7,YJ);WK7.act=u<16.4?'talk':'idle';}else if(u<18.4){var t=ss(u,17.2,18.4);at(WK7,lerp(-40,-38.4,t),lerp(-87.4,-91,t),H(-40,-87)+t*1.4);WK7.sc=1-t*.94;WK7.spin=t*10;}else if(u<21)WK7.hide=true;else{var t2=lin(u,21,25);at(WK7,-38.4+t2*3,-91+t2*5,H(-38,-91)+2+t2*10);WK7.sc=.15+t2*.85;WK7.act='fly';WK7.hide=u>=25;}lookA(YJ,WK7);}
  poof(S.ps,u,12.8,-42,H(-42,-84)+1,-84,2.6);
 });S.ps=puffs(S,3);S.gs=obj(S,function(){},0,0,0);
})();

/* ================= 火云洞：三昧真火 ================= */
(function(){var HH=SC(AN('红孩儿')),WKa=SC(AN('孙悟空（被火烧）')),LW=SC(AN('东海龙王（降雨）')),ffl=flames.filter(function(f){var p=f.s.position;return abs(p.x+62)<11&&abs(p.z-48)<11;}),rn=null;
 var S=story('huoyundong',28,[[0,'号山火云洞的红孩儿，手挺火尖枪，与悟空斗了二十回合'],[5.5,'他拿拳头在鼻子上捶两下，口里喷火，鼻子冒烟，五辆小车上烧起三昧真火'],[10,'悟空请来四海龙王下雨，可凡间雨水浇不灭三昧真火，就像火上浇油'],[15.5,'悟空被烟火熏得受不住，钻进山涧冷水一激，火气攻心，昏死过去'],[20,'八戒给他按摩，悟空才醒过来。后来请观音用天罡刀莲台收了红孩儿，做了善财童子']],function(u,dt,S){
  home(HH);home(WKa);home(LW);aim(S.f1,null);aim(S.f2,null);
  lookA(HH,WKa);lookA(WKa,HH);
  var fm=u<5.5?1:u<15.5?1+ss(u,5.5,8)*.9+ss(u,10,14)*.5:u<24?2.4-ss(u,20,24)*1.4:1;ffl.forEach(function(f){f.m=fm;});
  if(u<5.5){HH.act='fight';WKa.act='fight';}
  else if(u<15.5){HH.act='blow';WKa.act='fight';var t=ss(u,5.5,7);at(WKa,lerp(-55,-53,t),lerp(46,44.8,t));var h=headW(HH),o=.55+.25*sin(u*30);aim(S.f1,[h[0],h[1]-.1,h[2]],[WKa.x,WKa.y0+1.4,WKa.z],o);aim(S.f2,[h[0],h[1]-.1,h[2]],[WKa.x+sin(u*7),WKa.y0+.6,WKa.z+cos(u*5)],o*.6);}
  else if(u<20){HH.act='cast';var t2=ss(u,15.5,16.6);at(WKa,lerp(-53,-50.6,t2),lerp(44.8,43.6,t2));WKa.lie=t2;WKa.act='idle';}
  else{at(WKa,-50.6,43.6);WKa.lie=1-ss(u,23,25);WKa.act=u<25?'idle':'scratch';}
  LW.hide=u<9.4||u>=21;at(LW,-58,40,lerp(LW.by+8,LW.by,ss(u,9.4,11)));
  rn.set(inn(u,10.4,20),u);
 });S.f1=ray(S,0xff7a20,.2,1.4,.7);S.f2=ray(S,0xffc040,.15,1,.5);rn=rain(S,-60,46,12,H(-60,46)-1,H(-60,46)+18,260);
})();

/* ================= 车迟国：求雨、砍头 ================= */
(function(){var HL=SC(AN('虎力大仙')),KG=SC(AN('车迟国王')),Y=2,rn=null,TY=5.6;
 var WK8=NF('chechiguo',{name:'孙悟空（斗法）',desc:'悟空在车迟国和三个妖道斗法：求雨、坐禅、隔板猜枚、砍头、剖腹、下油锅。',x:-74,z:-27,act:'idle'},WK),st=staffP(WK8);
 var TG=NB('chechiguo',{name:'黄毛虎',desc:'虎力大仙的原形，一只黄毛虎。',kind:'tiger',x:-77,z:-24.5,s:1.2,act:'roar'});
 var S=story('chechiguo',32,[[0,'车迟国的虎力大仙登坛求雨，令牌一拍，风婆雷公都来了'],[3.5,'悟空在半空把金箍棒一指，叫风婆雷公都别动，虎力大仙一滴雨也求不下来'],[8.5,'轮到唐僧。悟空把棒往上一指，顿时电闪雷鸣，大雨倾盆'],[15,'国王大喜。三个妖道不服，又要比砍头'],[17,'刽子手一刀砍下悟空的头，滚出三四十步。他叫一声“头来”，腔子里又长出一个头'],[23.5,'轮到虎力大仙。悟空拔根毫毛变条黄犬，叼走了他的头，妖道倒地现了原形——一只无头的黄毛虎']],function(u,dt,S){
  home(HL);home(KG);home(WK8);home(TG);st.show(false);WK8.head.visible=true;WK8.head.position.set(0,.8,0);WK8.head.scale.setScalar(1);S.hd.visible=false;
  if(u<8.5){HL.act='cast';WK8.hide=u<3.2;at(WK8,-74,-21,TY+12);WK8.act='pointUp';st.show(true);WK8.ry=0;}
  else if(u<15){if(u<10)walk(HL,u,8.5,10,[-74,-20,HL.by],[-77,-24.5,Y]);else{at(HL,-77,-24.5,Y);HL.act='idle';lookA(HL,WK8);}var t=ss(u,8.5,9.6);at(WK8,-74,lerp(-21,-20,t),lerp(TY+12,TY,t));WK8.act='pointUp';st.show(true);}
  else if(u<23.5){at(HL,-77,-24.5,Y);HL.act='talk';lookA(HL,WK8);walk(WK8,u,15,16.6,[-74,-20,TY],[-74,-26.4,Y])||(at(WK8,-74,-26.4,Y),WK8.ry=PI,WK8.act='kneel');
   if(u>=17.2){var hk=ss(u,17.2,18.2);WK8.head.visible=u<17.25;if(u<20){S.hd.visible=true;S.hd.position.set(-74-hk*3,Y+1.6-hk*1.3+sin(hk*PI)*1.5,-26.6-hk*5);S.hd.rotation.x=hk*9;}if(u>=20.5){WK8.head.visible=true;WK8.head.scale.setScalar(ss(u,20.5,21.5));}}}
  else{at(WK8,-74,-26.4,Y);WK8.ry=-1.2;WK8.act=u<25?'point':'talk';at(HL,-77,-24.5,Y);HL.lie=ss(u,25,25.6);HL.hide=u>=26.4;}
  TG.hide=u<26.4;at(TG,-77,-24.5,Y);TG.ry=.8;TG.act=u<29?'roar':'kneel';HL.hide=u>=26.4;morph(S.mf,HL,TG,u,25.6,-77,Y,-24.5,3.2);
  rn.set(inn(u,9.6,15),u);ENV.flash=S.focus&&inn(u,9.6,14)&&sin(u*13)>.93?.8:0;if(S.focus&&inn(u,9.6,15))ENV.dark=Math.min(ENV.dark,.7);
 });rn=rain(S,-80,-26,16,Y-1,Y+24,320);S.ps=puffs(S,3);S.mf=morphFx(S,0x6a4a2a);
 S.hd=obj(S,function(g){HEADS.monkey(g,WK);},0,0,0);S.hd.visible=false;
})();

/* ================= 通天河：童男童女、鱼篮收金鱼 ================= */
(function(){var LG=SC(AN('灵感大王')),YL=SC(AN('鱼篮观音')),K1=SC(AN('一秤金')),K2=SC(AN('陈关保')),CC=SC(AN('陈澄'));
 var GF=NB('tongtianhe',{kind:'fish',name:'金鱼（原形）',desc:'灵感大王的原形，观音莲花池里养大的金鱼。',x:-96,z:16,y:-1,s:1}),mf;
 var BJ9=NF('tongtianhe',{name:'猪八戒（变一秤金）',x:-95,z:28,act:'fight'},BJ),WK9=NF('tongtianhe',{name:'孙悟空（变陈关保）',x:-93,z:28,act:'fight'},WK);
 var S=story('tongtianhe',30,[[0,'通天河边陈家庄，今年轮到一秤金和陈关保，要送给灵感大王吃'],[4,'悟空八戒变作两个孩子的模样，坐在供桌上，被抬进了灵感大王庙'],[9,'灵感大王从河里出来吃童男童女，八戒现了原身，一钯打掉他两片鱼鳞'],[13.5,'妖怪逃回河底，后来又把唐僧摄进了水府'],[16,'观音来不及梳妆，提着竹篮到河边，念一声：死的去，活的住！'],[17.6,'灵感大王从河底翻滚上来，现出原形——原来是菩萨莲花池里养大的一尾金鱼，一跃进了竹篮'],[22,'通天河的老鼋感恩，驮着师徒四众渡过了八百里通天河']],function(u,dt,S){
  [LG,YL,K1,K2,CC,BJ9,WK9].forEach(home);S.fish.visible=false;var Sh=[-94.6,26.4];
  if(u<4){CC.act='shake';K1.act=K2.act='kneel';}
  else if(u<9.6){walk(K1,u,4,8.5,[-88,40],[Sh[0]-.8,Sh[1]])||(at(K1,Sh[0]-.8,Sh[1]),K1.act='idle',K1.ry=PI*.9);walk(K2,u,4,8.5,[-90,40],[Sh[0]+.8,Sh[1]])||(at(K2,Sh[0]+.8,Sh[1]),K2.act='idle',K2.ry=PI*.9);}
  else{K1.hide=K2.hide=true;}
  BJ9.hide=WK9.hide=u<9.6||u>=14;if(u>=9.6){at(BJ9,Sh[0]-.8,Sh[1]);at(WK9,Sh[0]+.8,Sh[1]);lookA(BJ9,LG);lookA(WK9,LG);}
  poof(S.ps,u,9.5,Sh[0],H(Sh[0],Sh[1])+1,Sh[1],4);
  if(u<8)LG.hide=true;else if(u<13.5){var t=ss(u,8,10);at(LG,lerp(-99,-96,t),lerp(12,22.6,t),lerp(-3,H(-96,22.6),t));lookA(LG,BJ9);LG.act=u<10?'swim':'fight';}
  else if(u<15){var t2=ss(u,13.5,15);at(LG,lerp(-96,-99,t2),lerp(22.6,14,t2),lerp(H(-96,22.6),-4,t2));LG.act='swim';LG.hide=u>14.8;}
  else LG.hide=true;
  YL.act=inn(u,16,19.5)?'point':'idle';if(u>=16)look(YL,-96,16);
  home(GF);GF.hide=true;
  if(inn(u,17.4,19.2)){LG.hide=false;at(LG,-96,16,lerp(-3,-.2,ss(u,17.4,18)));LG.act='writhe';look(LG,YL.x,YL.z);morph(mf,LG,GF,u,17.6,-96,-.5,16,3.4);if(!GF.hide){at(GF,-96,16,.6);GF.ry=-.8;}}
  else if(inn(u,19.2,21.6)){var t3=lin(u,19.2,21.6);GF.hide=false;at(GF,lerp(-96,-92.4,t3),lerp(16,19.8,t3),lerp(.6,H(-92,20)+1.6,t3)+sin(t3*PI)*3);GF.ry=-.8;GF.sc=lerp(1,.25,t3);GF.g.rotation.z=sin(u*20)*.3;}
 });S.ps=puffs(S,4);mf=morphFx(S,0x3a6a8a,0xbfefff);S.fish=obj(S,function(g){sph(g,0xf0a030,.35,.3,.6,0,0,0);var t=mk(GK,0xf06020,g,.35,.6,.12,0,0,-.75);t.rotation.x=-PI/2;},0,0,0);S.fish.visible=false;
})();

/* ================= 金兜山：金刚琢 ================= */
(function(){var SD=SC(AN('独角兕大王')),Y=H(-122,-92),rg=prop(SD,'ring','L');
 var WK10=NF('jindoushan',{name:'孙悟空（金兜山）',desc:'悟空的金箍棒被金刚琢套了去，只得四处请救兵。',x:-122,z:-87,act:'fight'},WK),st=staffP(WK10);
 var LJ10=NF('jindoushan',{name:'太上老君（收青牛）',desc:'太上老君驾云赶来，用芭蕉扇一扇，青牛精就现了原形。',x:-118,z:-94,y:Y+12,head:'human',beard:'long',hair:'bun',hairC:0xf4f4f0,hat:'daoist',type:'robe',robe:0x7a90a8,trim:0xe8e4d8,hold:'fan',act:'fan',ex:{cloud:1}});
 var NG=NB('jindoushan',{name:'青牛（金兜山）',desc:'老君的坐骑青牛，偷了金刚琢下界作怪。',kind:'ox',x:-122,z:-93,s:1.25,act:'kneel'}),mf;
 var S=story('jindoushan',28,[[0,'金兜洞的独角兕大王挺枪出洞，与悟空大战'],[5.5,'他把一个白森森的圈子往空中一抛，叫声“着！”，金箍棒就被套了去'],[9.5,'悟空赤手空拳，翻个筋斗逃了'],[12,'他请来的哪吒六件兵器、火德星君的火、水伯的水，也全被这圈子套走'],[17.5,'悟空查到底细，请来太上老君。老君用芭蕉扇一扇，妖怪就现了原形——原来是他走失的青牛']],function(u,dt,S){
  home(SD);home(WK10);home(LJ10);home(NG);st.show(false);rg.visible=false;S.rg.visible=false;S.ws.forEach(function(w){w.visible=false;});
  var W=[-122,-89],Sp=[-122,-93];at(SD,Sp[0],Sp[1]);lookA(SD,{x:W[0],z:W[1]});
  if(u<5.5){at(WK10,W[0],W[1]);lookA(WK10,SD);WK10.act='fight';st.show(true);SD.act='fight';rg.visible=true;}
  else if(u<9.5){at(WK10,W[0],W[1]);lookA(WK10,SD);SD.act=u<6.5?'pointUp':'idle';var P1=[-122,Y+8,-91];if(u<6.8)fly(S.rg,u,5.5,6.8,[-122.6,Y+2.4,-92.6],P1,0,6);else if(u<8.4){S.rg.visible=true;S.rg.position.set(P1[0],P1[1],P1[2]);S.rg.rotation.y=u*6;}else fly(S.rg,u,8.4,9.5,P1,[-122.6,Y+2.2,-92.6],0,6);WK10.act=u<7.6?'fight':'shake';st.show(u<7.6);if(inn(u,7.6,8.4)){S.ws[0].visible=true;S.ws[0].position.set(-122,lerp(Y+2.4,Y+7.6,ss(u,7.6,8.4)),lerp(-89.4,-91,ss(u,7.6,8.4)));}}
  else if(u<12){var t=ss(u,9.5,11.5);at(WK10,W[0],W[1],Y+t*14);WK10.act='fly';WK10.ry=0;WK10.hide=u>11.4;rg.visible=true;SD.act='talk';}
  else if(u<17.5){WK10.hide=true;rg.visible=true;SD.act='pointUp';S.ws.forEach(function(w,i){var t0=12.4+i*1.4;if(inn(u,t0,t0+1.2)){var t2=ss(u,t0,t0+1.2);w.visible=true;w.position.set(-122+(i-1)*8*(1-t2),Y+12-t2*9.6,-86+(1-t2)*6-t2*7);w.rotation.z=t2*12;}});}
  else{WK10.hide=u<18;at(WK10,W[0]+2,W[1]);lookA(WK10,SD);WK10.act='point';SD.act='kneel';}
  LJ10.hide=u<17.5;if(u>=17.5)at(LJ10,-118,-94,lerp(Y+16,Y+6,ss(u,17.5,19)));look(LJ10,Sp[0],Sp[1]);
  SD.hide=u>=21;NG.hide=u<21;at(NG,Sp[0],Sp[1]);NG.ry=.6;NG.act=u<23?'roar':'kneel';if(u<21)SD.act='writhe';morph(mf,SD,NG,u,20.2,Sp[0],Y,Sp[1],4);
 });mf=morphFx(S,0x3a4a5a);S.ps=puffs(S,4);S.rg=obj(S,function(g){var r=tor(g,0xf4f2ea,.8,0,0,0);r.scale.set(.8,.8,1.8);r.rotation.x=PI/2;},0,0,0);S.rg.visible=false;glow(S.rg,0,0,0,4,0xfff8e0);
 S.ws=[obj(S,function(g){PROPS.staff(g);},0,0,0),obj(S,function(g){PROPS.firespear(g);},0,0,0),obj(S,function(g){flame(g,0,0,0,2.4);},0,0,0),obj(S,function(g){sph(g,0x5ab0e0,.6,.9,.6,0,0,0);},0,0,0)];
})();

/* ================= 女儿国：御弟哥哥 ================= */
(function(){var Q_=SC(AN('女儿国国王')),TSa=SC(AN('唐僧（女儿国）')),Y=2;
 var S=story('nvguo',28,[[0,'西梁女王愿以一国之富招唐僧为王：御弟哥哥，我和你耍风月儿去来'],[5.5,'唐僧低头合掌，只是念经，不敢抬头'],[9.5,'悟空让师父假意答应，先倒换了通关文牒，再出城送行时脱身'],[14,'到了城外，唐僧说：贫僧要往西天取经去了'],[17.5,'忽然一阵旋风，毒敌山琵琶洞的蝎子精把唐僧摄走了'],[20.5,'女王羞得满面通红，望着御弟哥哥远去']],function(u,dt,S){
  home(Q_);home(TSa);S.tw.visible=false;var Gt=[-139,33.6];
  if(u<5.5){walk(Q_,u,0,3,[-139,22],[-137.3,23.3])||(at(Q_,-137.3,23.3,Y),lookA(Q_,TSa),Q_.act='talk');lookA(TSa,Q_);}
  else if(u<14){at(Q_,-137.3,23.3,Y);lookA(Q_,TSa);Q_.act=u<9.5?'talk':'wave';TSa.act=u<9.5?'pray':'talk';look(TSa,-140,22);if(u<9.5)TSa.ry=Q_.ry+PI+.9;}
  else{walk(Q_,u,14,17,[-137.3,23.3],[-139.4,31.4])||(at(Q_,-139.4,31.4,Y),look(Q_,Gt[0],Gt[1]+4),Q_.act=u<20.5?'idle':'shake');
   if(u<17.5){walk(TSa,u,14,17,[-136,24],Gt)||(at(TSa,Gt[0],Gt[1],Y),TSa.act='pray',TSa.ry=PI);}
   else{var t=lin(u,17.5,20);at(TSa,Gt[0]+sin(t*9)*.6,Gt[1]+t*2,Y+t*t*10);TSa.spin=sin(u*12)*.3;TSa.act='trapped';TSa.ry=u*7;TSa.hide=u>=20;S.tw.visible=u<20.6;S.tw.position.set(Gt[0],Y,Gt[1]+t*2);S.tw.rotation.y=u*6;S.tw.scale.setScalar(.5+ss(u,17.5,18.4));}}
 });S.tw=grp(S.g,0,0,0);(function(){var m=new T.MeshLambertMaterial({color:0xb8a890,transparent:true,opacity:.45,depthWrite:false});for(var i=0;i<9;i++){var t=new T.Mesh(GTor,m);t.scale.set(.5+i*.3,.5+i*.3,1.4);t.rotation.x=PI/2;t.position.y=.6+i*1.1;S.tw.add(t);}})();S.tw.visible=false;
})();

/* ================= 火焰山：三调芭蕉扇 ================= */
(function(){var BUL,mf,TF=SC(AN('铁扇公主')),NM=SC(AN('牛魔王')),WKa=SC(AN('孙悟空（三调芭蕉扇）')),ffl=flames.filter(function(f){var p=f.s.position;return abs(p.x+164)<36&&p.z<-66&&p.z>-94;}),fn=prop(WKa,'fan','L'),rn=null,Y=H(-150,-56);
 var S=story('huoyanshan',34,[[0,'八百里火焰山挡住了去路，悟空到芭蕉洞找铁扇公主借扇'],[2.6,'铁扇公主把扇子一扇，悟空飘飘荡荡，一直飞到五万多里外的小须弥山'],[6,'灵吉菩萨送他一粒定风丹。悟空回来再挨一扇，这回纹丝不动'],[9.5,'他变作一只小虫，钻进铁扇公主肚里拳打脚踢，疼得她只好借扇'],[14.5,'悟空拿扇子去扇火，谁知火越扇越旺——是把假扇子'],[19.5,'他又变作牛魔王骗来真扇，又被牛魔王变作八戒骗了回去，两人大战'],[22.4,'牛魔王现出原形：一头大白牛，头如峻岭，眼若闪光，两只角似两座铁塔，直撞过来'],[26,'哪吒和托塔天王助阵降伏了牛魔王。悟空连扇四十九扇，火焰山的火彻底熄灭，下起了大雨']],function(u,dt,S){
  home(TF);home(NM);home(WKa);fn.visible=false;var A=[-147.6,-56],B=[-160,-62];
  BUL.hide=u<23.1;
  var fm=u<14.5?1:u<19.5?1+ss(u,15,18)*.8:u<26?1.8:1.8*(1-ss(u,26.5,31));ffl.forEach(function(f){f.m=fm;});
  if(u<2.6){walk(WKa,u,0,2.6,[-158,-56],A);lookA(TF,WKa);TF.act='idle';}
  else if(u<6){var t=lin(u,2.6,5.6);at(WKa,A[0]-t*30,A[1]-t*8,Y+t*26);WKa.act='fly';WKa.spin=t*20;WKa.hide=u>=5.6;TF.act='fan';lookA(TF,{x:A[0],z:A[1]});}
  else if(u<9.5){var t2=ss(u,6,7);at(WKa,lerp(-180,A[0],t2),lerp(-66,A[1],t2),lerp(Y+20,Y,t2));WKa.act=u<7?'fly':'idle';lookA(WKa,TF);TF.act='fan';lookA(TF,WKa);}
  else if(u<14.5){at(WKa,A[0],A[1]);WKa.sc=u<10.4?lerp(1,.08,ss(u,9.5,10.4)):u<13.6?.08:lerp(.08,1,ss(u,13.6,14.2));WKa.hide=inn(u,10.4,13.6);TF.act=u<10.4?'fan':u<13.6?'writhe':'kowtow';lookA(TF,WKa);lookA(WKa,TF);fn.visible=u>=13.9;}
  else{fn.visible=true;if(u<19.5){walk(WKa,u,14.5,16.4,A,B)||(at(WKa,B[0],B[1]),WKa.ry=PI,WKa.act='fan');}
   else if(u<26){at(WKa,B[0],B[1]);walk(NM,u,19.5,21,[-166,-56],[-162.2,-58.8])||(at(NM,-162.2,-58.8),lookA(NM,WKa),NM.act='fight');lookA(WKa,NM);WKa.act='fight';}
   else{at(WKa,B[0],B[1]);WKa.ry=PI;WKa.act='fan';at(NM,-162.2,-58.8);NM.act='kneel';lookA(NM,WKa);}
   NM.hide=u>=23.1;at(BUL,-164,-58.5);BUL.ry=.9;BUL.act=u<26?(u<24?'roar':'fight'):'kneel';BUL.hide=u<23.1;if(u>=22.4)morph(mf,NM,BUL,u,22.4,-163,H(-163,-58.8),-58.8,6);if(u>=22.4&&u<26){WKa.act='fight';look(WKa,-164,-58.5);}
   TF.act='idle';}
  rn.set(u>=28.5,u);
 });rn=rain(S,-164,-70,30,H(-164,-70)-2,H(-164,-70)+26,520);BUL=NB('huoyanshan',{kind:'ox',c:0xf4f0e6,c2:0xe8e0d0,name:'大白牛（牛魔王原形）',desc:'牛魔王现出的原形，一头大白牛，头如峻岭，眼若闪光，两只角似两座铁塔。',x:-164,z:-58.5,s:2.6,act:'roar'});mf=morphFx(S,0x5a4a3a);
})();

/* ================= 盘丝洞：濯垢泉 ================= */
(function(){var SP=ANS('蜘蛛精','盘丝洞').map(SC),BJa=SC(AN('猪八戒（鲇鱼精）')),DM=SC(AN('多目怪')),py=H(-158,82),silk=[];
 var S=story('pansidong',28,[[0,'七个蜘蛛精在濯垢泉里洗澡。八戒变作一条鲇鱼精，在她们腿裆里钻来钻去'],[7.5,'蜘蛛精跳出水来，肚脐里冒出丝绳，搭起一座丝篷，把八戒罩在里面'],[12,'八戒被丝绳绊得跌跌撞撞，一跤一跤爬不起来'],[17.5,'七个蜘蛛精逃到黄花观，找师兄多目怪替她们报仇'],[21,'悟空赶到观前，一棒一个，七个女子都现了原形——七只斗大的花蜘蛛'],[25,'多目怪脱了衣服，两胁下一千只眼睛迸放金光，罩得谁也走不出去']],function(u,dt,S){
  SP.forEach(home);home(BJa);home(DM);silk.forEach(function(s){aim(s,null);});aim(S.gold,null);S.web.visible=false;
  if(u<7.5){var a=u*.9;at(BJa,-158+cos(a)*2,82+sin(a*1.3)*2,py);BJa.ry=-a;BJa.act='swim';}
  SP.forEach(function(s,i){var a=i/7*PI*2,e=[-158+cos(a)*6.6,82+sin(a)*6.6];
   if(u<7.5){s.act='swim';}
   else if(u<17.5){var t=ss(u,7.5,8.5);at(s,lerp(s.bx,e[0],t),lerp(s.bz,e[1],t),H(e[0],e[1])+sin(t*PI)*2);look(s,-158,82);s.act=u<8.5?'jump':'cast';
    if(u>=8.6){var bp=[s.x,s.y0+1.2,s.z],tp=[BJa.x+sin(u*3+i)*.5,BJa.y0+1+sin(i)*.5,BJa.z];aim(silk[i],bp,tp,.55);}}
   else{var e2=[-176+cos(a)*3,88+sin(a)*2.4];walk(s,u,17.5,21,e,e2)||(at(s,e2[0],e2[1]),s.act='shake',lookA(s,DM));var bs=BS[i];home(bs);at(bs,e2[0],e2[1]);bs.ry=a;bs.act=u<24?'walk':'idle';bs.hide=u<21.8;s.hide=u>=21.8;if(u>=21)morph(S.mfs[i],s,bs,u,21+i*.12,e2[0],H(e2[0],e2[1]),e2[1],2);}});
  if(u<17.5)BS.forEach(function(b){b.hide=true;});
  if(u>=7.5&&u<17.5){at(BJa,-158,82,py);BJa.act=u<12?'shake':'idle';BJa.lie=u<12?0:.6+.35*sin(u*3);BJa.spin=sin(u*4)*.3;var wk=ss(u,9,12);S.web.visible=true;S.web.scale.set(wk,wk,wk);}
  else if(u>=17.5){at(BJa,-158,82,py);BJa.lie=1;BJa.act='idle';S.web.visible=u<24;S.web.scale.setScalar(1);}
  DM.act=u<25?'cast':'lift';if(u>=25){var h=headW(DM);[0,1,2].forEach(function(k){});if(S.focus)aim(S.gold,[h[0],h[1]-.6,h[2]],[h[0],h[1]+12,h[2]],.4+.2*sin(u*20));}
 });for(var i=0;i<7;i++)silk.push(ray(S,0xffffff,.03,.03,.5));S.gold=ray(S,0xffe070,1,5,.5);var BS=SP.map(function(s,i){return NB('pansidong',{kind:'spider',name:'蜘蛛精（原形）',desc:'盘丝洞七个蜘蛛精的原形，斗大的花蜘蛛。',x:s.bx,z:s.bz,s:1.1,c:[0x2a2228,0x3a2a1a,0x2a2a3a,0x4a3a2a,0x2a3a2a,0x3a1a2a,0x1a1a1a][i]});});S.mfs=SP.map(function(){return morphFx(S,0x5a5a4a);});
 S.web=new T.Mesh(new T.SphereGeometry(6.4,18,10,0,PI*2,0,PI/2),new T.MeshBasicMaterial({map:TX.web,transparent:true,opacity:.75,side:T.DoubleSide,depthWrite:false}));S.web.position.set(-158,py,82);S.g.add(S.web);S.web.visible=false;
})();

/* ================= 狮驼岭：钻进老妖肚里 ================= */
(function(){var QS=SC(AN('青狮精')),BX=SC(AN('白象精')),DP=SC(AN('大鹏金翅雕')),Y=H(-198,-27),RC,LB,EB,mf,mf2,mf3;
 var WK11=NF('shituoling',{name:'孙悟空（狮驼岭）',desc:'悟空被青狮精吞下肚，在肚里翻跟头、竖蜻蜓，逼得老妖求饶。',x:-198,z:-28.6,act:'fight'},WK);
 var S=story('shituoling',30,[[0,'狮驼洞大大王青毛狮子精，张开血盆大口，要一口吞了悟空'],[6,'悟空不躲不闪，被他一口吞进肚里'],[8,'悟空在他肚里翻跟头、竖蜻蜓、打秋千，疼得老妖满地打滚'],[14.5,'老妖只得求饶，答应抬轿送唐僧过山。悟空从他嘴里跳了出来'],[19.5,'三大王大鹏金翅雕现出本相，一翅九万里，比筋斗云还快，一把就抓住了悟空'],[25,'悟空上灵山请来如来、文殊、普贤。青狮、白象现了原形，被菩萨收回坐骑']],function(u,dt,S){
  home(QS);home(BX);home(WK11);home(DP);var Q=[-200,-24],W=[-199,-28.4];
  if(u<6){at(WK11,W[0],W[1]);lookA(WK11,QS);WK11.act='fight';lookA(QS,WK11);QS.act=u<4?'fight':'blow';}
  else if(u<7.2){var t=ss(u,6,7.2);var h=headW(QS);at(WK11,lerp(W[0],h[0],t),lerp(W[1],h[2],t),lerp(Y,h[1]-.6,t));WK11.sc=1-t*.95;WK11.spin=t*8;QS.act='blow';}
  else if(u<14.5){WK11.hide=true;QS.act=u<12?'writhe':'jump';QS.spin=sin(u*5)*.25;lookA(QS,{x:W[0],z:W[1]});}
  else if(u<19.5){QS.act='kowtow';lookA(QS,{x:W[0],z:W[1]});var h2=headW(QS);if(u<16){leap(WK11,u,14.5,16,[h2[0],h2[2],h2[1]-.6],[W[0],W[1],Y],3);WK11.sc=ss(u,14.5,15.2);}else{at(WK11,W[0],W[1]);lookA(WK11,QS);WK11.act='talk';}}
  else{QS.act='idle';home(RC);RC.hide=u<20.3||u>=27;DP.hide=u>=20.3;morph(mf,DP,RC,u,19.5,DP.bx,DP.by-2,DP.bz,8);
   if(u<21.5){at(RC,DP.bx,DP.bz,DP.by);RC.ry=-.6;RC.act='fly';at(WK11,W[0],W[1]);WK11.act='fight';look(WK11,RC.x,RC.z);}
   else if(u<23){var t2=ss(u,21.5,23);at(RC,lerp(DP.bx,W[0],t2),lerp(DP.bz,W[1]-1,t2),lerp(DP.by,Y+4.6,t2));look(RC,W[0],W[1]);RC.act='swoop';at(WK11,W[0],W[1]);WK11.act='fight';look(WK11,RC.x,RC.z);}
   else{var t3=ss(u,23,27);at(RC,lerp(W[0],W[0]+22,t3),lerp(W[1]-1,W[1]-12,t3),lerp(Y+4.6,Y+34,t3));RC.ry=2;RC.act='fly';at(WK11,RC.x,RC.z+.4,RC.y0-2.6);WK11.act='trapped';WK11.ry=RC.ry;WK11.hide=u>=27;}
   if(u>=27)DP.hide=u<28.6;}
  home(LB);home(EB);LB.hide=u<25.8;EB.hide=u<25.8;at(LB,Q[0],Q[1]);LB.ry=.3;at(EB,-192,-24);EB.ry=-.3;LB.act=EB.act=u<27.5?'roar':'kneel';if(u>=25){QS.act=BX.act='writhe';morph(mf2,QS,LB,u,25,Q[0],H(Q[0],Q[1]),Q[1],4.5);morph(mf3,BX,EB,u,25.2,-192,H(-192,-24),-24,5);if(u>=26.6){QS.hide=BX.hide=true;}}
 });RC=NB('shituoling',{kind:'roc',name:'大鹏（原形）',desc:'大鹏金翅雕的原形，一只遮天的金翅大鹏。',x:DP.bx,z:DP.bz,y:DP.by,s:2.2});
 LB=NB('shituoling',{kind:'lion',name:'青毛狮子（原形）',desc:'青狮精的原形，文殊菩萨的坐骑。',x:-200,z:-24,s:1.6});
 EB=NB('shituoling',{kind:'elephant',name:'黄牙白象（原形）',desc:'白象精的原形，普贤菩萨的坐骑。',x:-192,z:-24,s:1.3});
 mf=morphFx(S,0x8a6a2a);mf2=morphFx(S,0x4a6a5a);mf3=morphFx(S,0xd8d0c0);
})();

/* ================= 比丘国：寿星收白鹿 ================= */
(function(){var GZ=SC(AN('国丈（白鹿精）')),NJ=SC(AN('南极仙翁')),BL=SC(AN('白鹿')),Y=2.2;
 var WK12=NF('biqiuguo',{name:'孙悟空（比丘国）',x:-189,z:70.6,y:Y,act:'fight'},WK);
 var S=story('biqiuguo',26,[[0,'比丘国国丈要拿一千一百一十一个小儿的心肝做药引，小儿都关在鹅笼里'],[4.5,'悟空先把鹅笼里的小儿都摄走藏好，又打上殿来，国丈抵挡不住'],[10,'南极仙翁赶来喝一声：孽畜！'],[12.6,'国丈在一团白气里打了个滚，现了原形——原来是寿星的坐骑白鹿'],[17,'寿星把白鹿牵回去，满城的小儿都送还了父母']],function(u,dt,S){
  home(GZ);home(NJ);home(BL);home(WK12);
  if(u<4.5){GZ.act='talk';WK12.hide=true;look(GZ,-188,70);}
  else{WK12.hide=false;at(WK12,-188.4,69.8,Y);lookA(WK12,GZ);WK12.act=u<13?'fight':'talk';lookA(GZ,WK12);GZ.act='fight';}
  if(u<10){at(NJ,-178,60,Y);NJ.hide=u<9;}
  else walk(NJ,u,10,12,[-178,60],[-185,65.4],'walk',function(){return Y;})||(at(NJ,-185,65.4,Y),lookA(NJ,GZ),NJ.act=u<13?'point':'talk');
  GZ.hide=u>=13.4;morph(S.mf,GZ,BL,u,12.6,-188,Y,66,3);
  BL.hide=u<13.4;if(u>=13){if(u<17){at(BL,-188,66,Y);look(BL,NJ.x,NJ.z);BL.act='idle';}else{walk(BL,u,17,22,[-188,66],[-178,58],'walk',function(){return Y;});walk(NJ,u,17,22,[-185,65.4],[-176,57.6],'walk',function(){return Y;});BL.hide=NJ.hide=u>=22.2;}}
 });S.ps=puffs(S,3);S.mf=morphFx(S,0xe8e8f0);
})();

/* ================= 无底洞：变桃子 ================= */
(function(){var DY=SC(AN('地涌夫人')),TT=SC(AN('托塔天王（收鼠精）')),Y=DY.by;
 var TS13=NF('wudidong',{name:'唐僧（无底洞）',x:-207.8,z:88.4,y:Y,act:'pray'},TS),pc=prop(TS13,'peach');
 var MS=NB('wudidong',{name:'金鼻白毛老鼠',desc:'地涌夫人的原形，偷吃了如来的香花宝烛。',kind:'mouse',x:-206,z:90,y:Y,s:1.3,act:'idle'});
 var S=story('wudidong',28,[[0,'地涌夫人把唐僧摄进无底洞，摆下筵席要和他成亲'],[5,'悟空变作一个红桃，唐僧把桃递给妖精，妖精张口就吞了下去'],[8,'悟空在她肚里拳打脚踢，疼得她满地打滚，只好送唐僧出洞'],[13,'悟空在洞里搜出托塔天王父子的牌位，告到玉帝面前'],[16.5,'李天王只得带兵来收义女'],[19.6,'天王拿缚妖索一捆，地涌夫人现了原形——一只金鼻白毛老鼠精']],function(u,dt,S){
  home(DY);home(TT);home(TS13);home(MS);pc.visible=false;
  lookA(TS13,DY);
  if(u<5){DY.act='dance';TS13.act='pray';}
  else if(u<8){TS13.act='point';pc.visible=u<6.4;lookA(DY,TS13);DY.act=u<6.4?'idle':'eat';}
  else if(u<13){DY.act='writhe';DY.spin=sin(u*4)*.2;TS13.act='pray';}
  else{DY.act='kneel';TS13.act='pray';}
  TT.hide=u<15;if(u>=15){walk(TT,u,15,17,[-198,82,Y+8],[-203,87,Y],'walk')||(at(TT,-203,87,Y),lookA(TT,DY),TT.act=u<20?'idle':'point');}
  DY.hide=u>=20.5;MS.hide=u<20.5;MS.act=u<23?'roar':'kneel';if(inn(u,19,20.5))DY.act='writhe';morph(S.mf,DY,MS,u,19.6,-206,Y,90,3);
 });S.ps=puffs(S,3);S.mf=morphFx(S,0xd8d0e0);
})();

/* ================= 小雷音寺：金铙、弥勒瓜田 ================= */
(function(){var HM=SC(AN('黄眉大王')),ML=SC(AN('弥勒佛')),Y=3;
 var TS14=NF('xiaoleiyin',{name:'唐僧（小雷音寺）',x:-205,z:-86.6,y:Y,act:'kowtow'},TS),WK14=NF('xiaoleiyin',{name:'孙悟空（小雷音寺）',x:-202,z:-87,y:Y,act:'shake'},WK);
 var S=story('xiaoleiyin',30,[[0,'黄眉怪变出一座假雷音寺。悟空说有妖气，唐僧不听，进门就拜'],[4.5,'黄眉大王把一副金铙往下一合，把悟空扣在里面'],[7.5,'悟空在里面怎么也打不破。亢金龙把角钻进去，悟空在角尖上钻个孔，才被带了出来'],[13,'弥勒佛变作瓜农，种下一片西瓜，让悟空变成一个熟瓜'],[17.5,'黄眉怪吃下瓜，悟空在他肚里折腾，疼得他满地打滚'],[22,'弥勒佛收了这个敲磬的黄眉童子，收回了金铙和人种袋']],function(u,dt,S){
  home(HM);home(ML);home(TS14);home(WK14);S.cy.visible=false;lookA(TS14,HM);var Cp=[-202,-87];
  WK14.hide=inn(u,6.4,12)||inn(u,15.6,22);
  if(u<6.4){at(WK14,Cp[0],Cp[1],Y);lookA(WK14,TS14);WK14.act='shake';HM.act=u<4.5?'idle':'cast';}
  else if(u<12){S.cy.visible=true;S.cy.position.set(Cp[0],Y,Cp[1]);S.cy.rotation.z=sin(u*30)*.03*ss(u,7.5,8.5);HM.act='cast';}
  else if(u<15.6){var t=ss(u,12,13);at(WK14,lerp(Cp[0],-210.4,ss(u,13,15)),lerp(Cp[1],-87.4,ss(u,13,15)),Y);WK14.sc=lerp(.3,1,t);WK14.act='walk';if(u>=15)WK14.sc=1-ss(u,15,15.6)*.9;S.cy.visible=u<12.2;S.cy.position.set(Cp[0],Y,Cp[1]);ML.act='talk';lookA(ML,WK14);}
  else if(u<22){HM.act=u<17.5?'eat':'writhe';HM.spin=u<17.5?0:sin(u*5)*.25;walk(ML,u,16,18,[-210,-90],[-207.4,-91])||(at(ML,-207.4,-91,Y),lookA(ML,HM),ML.act='talk');}
  else{at(WK14,-203.6,-90.4,Y);lookA(WK14,HM);WK14.act='talk';at(ML,-207.4,-91,Y);lookA(ML,HM);ML.act='point';HM.act='kowtow';lookA(HM,ML);}
  if(u<5)S.cy.visible=false;if(inn(u,5,6.4)){S.cy.visible=true;var t2=ss(u,5,6.4);S.cy.position.set(Cp[0],Y+10-t2*10,Cp[1]);}
  TS14.act=u<4.5?'kowtow':'kneel';
 });S.cy=obj(S,function(g){var a=sph(g,0xe8b430,1.4,.9,1.4,0,.05,0);sph(g,0xd8a020,1.45,.12,1.45,0,.02,0);sph(g,0xf0c850,.25,.2,.25,0,.95,0);},0,0,0);S.cy.visible=false;
})();

/* ================= 灵山：真假美猴王、取得真经 ================= */
(function(){var W1=SC(AN('孙悟空（真假美猴王）')),W2=SC(AN('六耳猕猴')),RL=SC(AN('如来佛祖')),AN1=SC(AN('阿傩尊者')),JY=SC(AN('伽叶尊者')),bk1=prop(AN1,'book','L'),bk2=prop(JY,'book','L');
 var S=story('lingshan',32,[[0,'两个一模一样的孙悟空一路打到灵山，天上地下谁也分辨不出真假'],[7.5,'如来说：此乃六耳猕猴，善聆音，能察理，知前后，万物皆明'],[11,'六耳猕猴拔腿要逃，被如来抛出金钵盂罩住，现了原形，被悟空一棒打死'],[17,'悟空拜谢佛祖，从此一心保唐僧西去'],[21.5,'十四年后，师徒四众到了雷音寺。阿傩、伽叶传了经卷，取经功德圆满']],function(u,dt,S){
  [W1,W2,RL,AN1,JY].forEach(home);S.bowl.visible=false;bk1.visible=bk2.visible=false;
  var cx=-226,cz=13,Y=W1.by;
  if(u<7.5){var a=u*1.1;at(W1,cx+cos(a)*2.2,cz+sin(a)*2.2,Y);at(W2,cx-cos(a)*2.2,cz-sin(a)*2.2,Y);lookA(W1,W2);lookA(W2,W1);W1.act=W2.act='fight';}
  else{at(W1,-226,15.4,Y);at(W2,-226.6,10.6,Y);look(W1,-240,0);look(W2,-240,0);W1.act=W2.act='idle';
   if(u>=11&&u<13){walk(W2,u,11,12.4,[-226.6,10.6],[-222.4,8.4],'run',function(){return Y;})||(at(W2,-222.4,8.4,Y));}
   if(u>=12.4){at(W2,-222.4,8.4,Y);W2.hide=u>=13.2;}
   if(u>=13.4&&u<17){W1.act='fight';lookA(W1,{x:-222.4,z:8.4});}
   if(u>=17&&u<21.5){W1.act='kowtow';}
   if(u>=21.5){W1.act='pray';AN1.act=JY.act='point';bk1.visible=bk2.visible=true;}}
  if(inn(u,11.4,13.2)){var t=ss(u,11.4,13.2);S.bowl.visible=true;S.bowl.position.set(lerp(-238,-222.4,t),lerp(RL.by+5,Y,t)+sin(t*PI)*5,lerp(0,8.4,t));S.bowl.scale.setScalar(lerp(.4,1,t));}
  else if(u>=13.2&&u<21.5){S.bowl.visible=true;S.bowl.position.set(-222.4,Y,8.4);S.bowl.scale.setScalar(1);}
 });S.bowl=obj(S,function(g){sph(g,0xe8b430,1.5,1.3,1.5,0,0,0);sph(g,0xd8a020,1.55,.12,1.55,0,0,0);},0,0,0);S.bowl.visible=false;
})();

/* ================= 普陀山：甘露救活人参果树 ================= */
(function(){var GYa=SC(AN('观音菩萨')),SC_=SC(AN('善财童子')),LN=SC(AN('龙女'));var y=GYa.by;
 var S=story('putuoshan',24,[[0,'南海普陀落伽山，观音菩萨的道场，紫竹林里潮音洞'],[4,'红孩儿被菩萨用天罡刀莲台降伏，一步一拜，拜到落伽山，做了善财童子'],[10,'悟空推倒了人参果树，来求菩萨。菩萨说：我这净瓶底的甘露水，善治得仙树灵苗'],[15,'菩萨用杨柳枝蘸出瓶中甘露，洒在树下，人参果树又青枝绿叶，结满了果子']],function(u,dt,S){
  home(GYa);home(SC_);home(LN);S.dr.visible=false;
  if(inn(u,4,10)){walk(SC_,u,4,6,[108,203],[110,199.6])||(at(SC_,110,199.6),lookA(SC_,GYa),SC_.act='kowtow');}
  GYa.act=inn(u,10,15)?'talk':inn(u,15,21)?'point':'idle';LN.act=inn(u,15,21)?'pray':'idle';
  if(inn(u,15,21)){S.dr.visible=true;var p=S.dr.geometry.attributes.position;for(var i=0;i<40;i++){var t=(i/40+u*.7)%1;p.setXYZ(i,112+sin(i*7.3)*1.2*t+0,y+2.6-t*2.4+sin(t*PI)*.6,198.4+cos(i*3.1)*1.2*t+t*1.4);}p.needsUpdate=true;}
 });var dg=new T.BufferGeometry();dg.setAttribute('position',new T.Float32BufferAttribute(new Array(120).fill(0),3));S.dr=new T.Points(dg,new T.PointsMaterial({map:TX.cloudb,color:0xcfefff,size:.35,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));S.g.add(S.dr);S.dr.visible=false;
})();

/* 每帧额外的特效 */
STORIES.forEach(function(S){if(S.tick){var f=S.fn;S.fn=function(u,dt,S2){f(u,dt,S2);S2.tick(dt);};}});
