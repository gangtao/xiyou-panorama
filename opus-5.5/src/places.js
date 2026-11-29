/* ---------- 人物模板 ---------- */
function C(b,o){var r={},k;for(k in b)r[k]=b[k];if(o)for(k in o)r[k]=o[k];if(b.ex||o&&o.ex){r.ex={};if(b.ex)for(k in b.ex)r.ex[k]=b.ex[k];if(o&&o.ex)for(k in o.ex)r.ex[k]=o.ex[k];}return r;}
var WK={name:'孙悟空',desc:'齐天大圣，花果山水帘洞美猴王。火眼金睛，七十二变，一个筋斗十万八千里，保唐僧西天取经。',head:'monkey',type:'short',robe:0xd9a640,trim:0x8a3a1a,pants:0xd9a640,skin:0xe8b888,fur:0xc48736,hold:'staff',ex:{tail:true},ht:2.5};
var WKK=C(WK,{name:'美猴王',desc:'石猴出世后带群猴进了水帘洞，被拜为美猴王，后来自封齐天大圣。',type:'armor',armor:0xe8b430,robe:0xc42a1a,hat:'pheasant',hoop:false,ex:{tail:true,cape:0xc42a1a}});
var BJ={name:'猪八戒',desc:'原是天蓬元帅，醉戏嫦娥被贬下凡，错投猪胎。法号悟能，使九齿钉耙。',head:'pig',type:'robe',robe:0x34343e,trim:0x5a5a6a,belt:0x9a2a1a,belly:true,bellyC:0xf2b8ae,hold:'rake',s:1.08,ht:2.5};
var SS={name:'沙悟净',desc:'原是天宫卷帘大将，打碎琉璃盏被贬到流沙河。法号悟净，挑担牵马，使降妖宝杖。',head:'human',skin:0x9a7a62,hair:'ring',hairC:0xb3361e,beard:'wild',angry:1,type:'robe',robe:0xe2d6b6,trim:0x8a5a3a,belt:0x6a3a2a,hold:'spade',ex:{beads:1,skulls:1,beadsN:9},ht:2.5};
var TS={name:'唐僧',desc:'唐三藏，法名玄奘，金蝉子转世。奉唐太宗之命往西天拜佛求经，一路十四年，历经八十一难。',head:'human',skin:0xf6dcc0,hair:'bald',hat:'vairocana',type:'monk',robe:0xf0c860,kasaya:0xc0302a,hold:'khakkhara',ht:2.6};
var GY={name:'观音菩萨',desc:'南海普陀落伽山观世音菩萨，手持净瓶杨柳。替如来寻取经人，一路暗中护佑师徒。',head:'human',skin:0xf8e6d6,hat:'guanyin',type:'dress',robe:0xfaf8f2,trim:0xe8c050,apron:0xf0ecdc,holdL:'vase',boot:0xfaf8f2,ex:{halo:3,ribbon:0xe8c050},ht:3};
var SOLDIER={name:'天兵',desc:'托塔天王调来的十万天兵天将，布下天罗地网围捉齐天大圣。',head:'human',type:'armor',armor:0xa8acb8,robe:0x3a5a8a,hat:'helmet',hatC:0xa8acb8,hold:'spear',angry:1};
var MONK={name:'僧人',desc:'寺里的僧人。',head:'human',hair:'bald',type:'monk',robe:0xd8b870,kasaya:0x8a5a3a,act:'pray'};
var IMP={name:'小妖',desc:'山洞里巡山的小妖，敲锣喊号，见了唐僧就去报信。',head:'human',skin:0x6a8a6a,hair:'tuft',hairC:0x2a2a1a,angry:1,type:'short',skirt:0x8a6a3a,robe:0x6a4a2a,pants:0x6a4a2a,hold:'spear'};
var MK={name:'小猴',desc:'花果山的群猴，跟着美猴王在山里耍子。',head:'monkey',type:'fur',fur:0xb07a3a,faceC:0xf0c49a,skin:0xe0b080,hoop:false,s:.55,act:'jump',ex:{tail:true}};
function face(o,tx,tz){o.ry=atan2(tx-o.x,tz-o.z);return o;}
/* ---------- 地点 ---------- */
var PLACES=[],ZONE=null,REF={};
function place(id,name,x,z,o){var y=o.y!=null?o.y:H(x,z),P={id:id,name:name,x:x,z:z,y:y,desc:o.desc,dist:o.dist||46,el:o.el||.6,yaw:o.yaw||0,ty:o.ty!=null?o.ty:y+2};PLACES.push(P);ZONE=grp(scene,0,0,0);ZONE.userData.place=P;P.zone=ZONE;
 if(o.tagY!==-999)tag(name,x+(o.tx||0),(o.tagY!=null?o.tagY:y+(o.th||12)),z+(o.tz||0),{cls:'place',far:o.far||4000,gy:y,place:P});return P;}
function F(o,b){var r=b?C(b,o):o;r.place=PLACES[PLACES.length-1].name;return figure(ZONE,r);}
function Q(o){o.place=PLACES[PLACES.length-1].name;return quad(ZONE,o);}
function ring(n,cx,cz,r,fn){for(var i=0;i<n;i++){var a=i/n*PI*2;fn(cx+cos(a)*r,cz+sin(a)*r,a,i);}}
var waters=[],tornados=[],swimmers=[],birds=[],wobble=[];
