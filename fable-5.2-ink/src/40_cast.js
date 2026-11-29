// ============ 角色表 ============
const WK={head:'monkey',skin:0xf3b9a0,handC:0xb0763a,top:0xe2b040,sleeve:'narrow',slv:0xe2b040,skirt:'short',skirtC:0xffffff,skirtTx:'tiger@2x1',legs:0xb8281f,boot:0x1f1c1c,tail:0xb0763a,scarf:0xb8281f,belt:0x2a2a2a,h:1.5,collarC:0xb8281f,bracer:0x2a2a2a,weapon:'jingu'};
const FUR={head:'monkey',skin:0xf3b9a0,handC:0xb0763a,top:0xb0763a,topTx:'fur',sleeve:'narrow',slv:0xb0763a,slvTx:'fur',legs:0xb0763a,legsTx:'fur',barefoot:true,boot:undefined,collar:false,skirt:'short',skirtC:0x7a9a5a,skirtTx:'leaf',tail:0xb0763a,belt:0x6a8a4a};
const DEMON={horn:'demon',fang:true,angry:.42,glow:true,iris:0xffe030,hairT:'wild',sleeve:'bare',skirt:'short',skirtC:0xffffff,skirtTx:'leopard',barefoot:true,collar:false,h:1.3,hs:1.1};
const RULAI={skin:0xe9bb4c,robe:0xd8702a,bare:true,hat:'curls',longEar:true,halo:.62,base:'lotus',fat:1.15,lip:0xc86a3a,collar:false,rest:'sit',sleeve:'wide',slv:0xd8702a};
const TIGER={head:'beast',c:0xe6a033,tx:'tiger',king:true,cheek:true,cheekC:0xfbf8ee,whisk:true,muzzleC:0xfbf8ee};
const CH={
 石猴:['h',{...FUR,h:1.4}],猴:['h',{...FUR,h:1.0,hs:1.15}],老猴:['h',{...FUR,fur:0xcfc8b8,top:0xcfc8b8,slv:0xcfc8b8,legs:0xcfc8b8,tail:0xcfc8b8,handC:0xcfc8b8,h:1.05,hs:1.15,weapon:'cane'}],
 悟空:['h',{...WK,hat:'band'}],悟空早:['h',{...WK}],悟空天:['h',{...WK,armor:0xd9b040,hat:'phoenix',cape:0xb8281f,slv:0xb8281f}],
 唐僧:['h',{skin:0xf6dcc0,robe:0xeadba8,kasaya:true,hat:'pilu',weapon:'xizhang',h:1.62,boot:0x3a2a20,blush:true,longEar:true}],唐僧素:['h',{skin:0xf6dcc0,robe:0x9a988a,h:1.62,blush:true,rest:'pray'}],
 八戒:['h',{head:'pig',skin:0xe9b5a6,robe:0x2a2a30,fat:1.5,bare:true,skirt:'mid',legs:0x3a3a48,weapon:'rake',h:1.62,hs:1.12,belt:0x8a6a3a,beltKnot:0x8a6a3a,collar:false,sleeve:'narrow'}],
 沙僧:['h',{skin:0xa9907a,robe:0x8a6a3a,hairT:'wild',hair:0x8a2a1a,beard:'curly',beardC:0x8a2a1a,hat:'sha',skulls:true,weapon:'spade',h:1.75,angry:.2,sleeve:'narrow',slv:0x6a8a9a,w:1.08}],
 白龙马:['q',{horse:true,c:0xf8f6ee,maneC:0xe4e6e0,saddle:0xb8281f,bridle:0xb8281f,ht:1.5,len:1.9,wd:.36,dp:.42,neck:.8,legR:.07,tailT:'horse',h:1.25,hs:1.7}],
 凡马:['q',{horse:true,c:0xf0ece0,maneC:0xd8d4c8,saddle:0x4a6a8a,bridle:0x3a2a20,ht:1.5,len:1.9,wd:.36,dp:.42,neck:.8,legR:.07,tailT:'horse',h:1.2,hs:1.7}],
 天马:['q',{horse:true,c:0x9a6a4a,maneC:0x2a2420,ht:1.5,len:1.9,wd:.36,dp:.42,neck:.8,legR:.07,tailT:'horse',h:1.25,hs:1.7}],
 观音:['h',{skin:0xf8e6d4,robe:0xfbf8ee,hat:'guanyin',halo:true,base:'lotuscloud',item:'vase',weapon:'willow',necklace:GOLD,h:1.8,lip:0xc0483a,collarC:0xe8d9a8,w:.92,slvR:.19,rest:'idle'}],
 如来:['h',{...RULAI,h:4.6}],
 黑熊精:['h',{head:'beast',c:0x3a3436,muzzleC:0x9a8468,snout:.6,ear:'round',hs:1.15,hat:'helmet',hatC:0x6a6e78,plume:0x111111,armor:0x34343c,beastBelt:0xe2b23c,robe:0x26262c,cape:0x26262c,skin:0x3a3436,skinTx:'fur',claws:true,weapon:'spear',h:2.25,fat:1.15,w:1.1}],
 大黑熊:['q',{c:0x3a3436,ht:1.3,len:1.9,wd:.62,dp:.62,neck:.35,neckA:1.1,headA:.2,legR:.15,hs:2.3,headO:{c:0x3a3436,muzzleC:0x9a8468,snout:.6},claws:true,tailT:'puff',h:1.5}],
 龙王:['h',{head:'dragon',c:0x3a8a7a,skin:0x3a8a7a,robe:0xb8281f,robeTx:'brocade',hat:'king',h:1.9,cape:0x2a5a8a,item:'tablet',claws:true}],
 龟丞相:['h',{head:'beast',c:0x7a9a6a,tx:'scale@2',snout:.3,ear:'none',shut:true,glow:false,angry:-.1,skin:0x7a9a6a,robe:0x4a6a8a,hat:'gauze',back:()=>S(M(0x4a6a3a,'scale@3'),.26,0,0,0,1,1.2,.6),h:1.3,item:'tablet'}],
 虾兵:['h',{head:'beast',c:0xd9705a,tx:'scale@2',snout:.9,ear:'none',shut:true,whisk:true,skin:0xd9705a,armor:0xd9705a,robe:0xb85a4a,skirt:'mid',weapon:'spear',tassel:0xb8281f,h:1.4}],
 蟹将:['h',{head:'beast',c:0xb8402a,snout:.1,ear:'none',w:1.3,fat:1.3,skin:0xb8402a,armor:0xb8402a,robe:0x8a2a1a,skirt:'mid',weapon:'hammer',h:1.4,shut:true}],
 鱼:['f',{}],金鱼:['f',{h:2.2,c:0xe8502a,fin:0xf4c060}],
 阎王:['h',{skin:0xb0705a,robe:0x6a1f2a,robeTx:'brocade',hat:'mian',beard:'long',angry:.3,h:1.9,fat:1.15,item:'tablet'}],判官:['h',{skin:0xc87a6a,robe:0xb8281f,hat:'gauze',beard:'curly',weapon:'brush',item:'book',h:1.7,angry:.2}],
 黑无常:['h',{skin:0x5a5a5a,robe:0x1f1c1c,hat:'tall',hatC:0x1f1c1c,weapon:'chain',h:1.75,lip:0x8a1f18,angry:.2}],白无常:['h',{skin:0xf8f6ee,robe:0xfbf8ee,hat:'tall',weapon:'chain',h:1.85,lip:0xb8281f,angry:.2}],
 牛头:['h',{head:'beast',c:0x6a4a3a,horn:'bull',snout:.7,ear:'side',ring:true,armor:0x4a4a55,robe:0x3a3a44,skirt:'mid',weapon:'fork',h:2,sleeve:'bare',skin:0x6a4a3a,skinTx:'fur'}],
 马面:['h',{head:'beast',c:0x8a7a6a,snout:1.4,ear:'point',shut:true,armor:0x4a4a55,robe:0x3a3a44,skirt:'mid',weapon:'blade',h:2,sleeve:'bare',skin:0x8a7a6a,skinTx:'fur'}],
 小鬼:['h',{...DEMON,skin:0x6a9a8a,top:0x6a9a8a,robe:0x6a9a8a,hair:0xb8281f,skirtTx:'tiger',weapon:'club',h:1.15}],
 玉帝:['h',{robe:0xe2b23c,robeTx:'brocade',hat:'mian',beard:'three',h:1.9,item:'tablet',rest:'sit'}],王母:['h',{robe:0xc8502a,robeTx:'brocade',hat:'queen',h:1.75,w:.92,blush:true}],
 太白金星:['h',{robe:0xfbf8ee,hairT:'bun',hair:0xf4f4f4,beard:'long',weapon:'whisk',hat:'dao',h:1.6,wrinkle:true}],
 太上老君:['h',{robe:0xd8c06a,hairT:'bun',hair:0xf4f4f4,beard:'long',hat:'dao',weapon:'whisk',h:1.7,wrinkle:true,apron:0xffffff,apronTx:'bagua'}],
 托塔天王:['h',{armor:0xc9a040,robe:0x3a5a8a,hat:'helmet',hatC:0xc9a040,beard:'three',item:'pagoda',weapon:'sword',cape:0xb8281f,h:2.05,angry:.15}],
 哪吒:['h',{skin:0xf8dcc8,hairT:'kid',top:0xb8281f,sleeve:'bare',skirt:'short',skirtC:0x5a9a6a,skirtTx:'leaf',legs:0xb8281f,weapon:'firespear',item:'ring',scarf:0xb8281f,h:1.3,hs:1.15,angry:.15,collar:false,
   extra:(r)=>{const z=r.getObjectByName('sz');for(const s of[-1,1]){z.add(TR(MB(0xff8a20),.12,.03,s*.1,.05,0,PI/2));z.add(TR(M(GOLD),.12,.015,s*.1,.07,0,PI/2))}r.getObjectByName('body').position.y+=.1}}],
 二郎神:['h',{armor:0xcfd4d8,robe:0x4a8a6a,hat:'crown',hairT:'short',third:true,weapon:'trident',cape:0x2a5a4a,h:1.95,angry:.1}],
 哮天犬:['q',{c:0x2e2a2c,ht:.75,len:1,wd:.2,dp:.24,neck:.3,hs:1,headO:{c:0x2e2a2c,ear:'point',snout:1},legR:.04,h:1.5}],
 天兵:['h',{armor:0xb9a25a,robe:0x4a6a9a,hat:'soldier',skirt:'mid',weapon:'spear',tassel:0xb8281f,h:1.6}],
 天王:['h',{armor:0x3a8a6a,skin:0x7aa0c8,robe:0x2a5a4a,hat:'helmet',hatC:0x3a8a6a,weapon:'sword',beard:'curly',h:2.4,angry:.3,cape:0x8a1f18}],
 仙女:['h',{robe:0xf0a8b8,hat:'flower',item:'basket',h:1.5,w:.9,slvR:.2,blush:true,scarf:0xf8e0a0}],仙官:['h',{robe:0x8a5a9a,hat:'gauze',item:'tablet',beard:'three',h:1.65}],
 嫦娥:['h',{robe:0xf4f6ff,hairT:'long',hat:'flower',h:1.62,w:.88,slvR:.24,blush:true,scarf:0xa8c8e8,cape:0xc8e0f0}],吴刚:['h',{sleeve:'bare',top:0x8a6a4a,robe:0x8a6a4a,skirt:'short',weapon:'axe',hairT:'bun',h:1.75,beard:'short',collar:false,bare:true}],
 玉兔:['q',{c:0xf8f8f4,ht:.35,len:.5,wd:.2,dp:.22,neck:.12,hs:.95,headO:{c:0xf8f8f4,ear:'long',snout:.2,shut:true,glow:false,iris:0xd03030,angry:-.1,noseC:0xe08a8a},tailT:'puff',legR:.045,h:1.7}],
 天蓬:['h',{armor:0xcfd4d8,robe:0x3a4a8a,hat:'helmet',hatC:0xcfd4d8,weapon:'rake',h:1.9,cape:0x8a1f18,fat:1.1}],
 土地:['h',{robe:0xb89a5a,hairT:'bun',hair:0xf4f4f4,beard:'long',hat:'hood',weapon:'cane',h:1.1,hs:1.2,wrinkle:true}],
 惠岸:['h',{robe:0xd9b860,hairT:'bun',weapon:'rod',h:1.68,skirt:'mid',armor:0xcfd4d8}],龙女:['h',{robe:0xf0b0b0,hat:'flower',item:'bowl',h:1.3,w:.9,blush:true}],
 善财:['h',{hairT:'kid',top:0xb8281f,robe:0xb8281f,sleeve:'bare',skirt:'short',legs:0xb8281f,h:1.15,hs:1.18,rest:'pray',necklace:GOLD}],
 灵吉菩萨:['h',{robe:0xd9b860,hat:'queen',halo:true,base:'cloud',weapon:'cane',h:1.85,longEar:true}],
 镇元大仙:['h',{robe:0x4a6a5a,robeTx:'brocade',hat:'dao',beard:'three',weapon:'whisk',slvR:.3,h:1.95}],
 清风:['h',{hairT:'kid',robe:0x6a9ac0,h:1.15,hs:1.14}],明月:['h',{hairT:'kid',robe:0x8ab08a,h:1.15,hs:1.14}],童子:['h',{hairT:'kid',robe:0xd8c06a,h:1.1,hs:1.14,weapon:'fan'}],
 弥勒佛:['h',{skin:0xf6d9b0,fat:1.75,bare:true,robe:0xd8a030,longEar:true,lip:0xc8402a,lid:.2,angry:-.3,h:2.1,collar:false,item:()=>S(M(0xcfc0a0,'cloth'),.14,0,-.05,0,1,1.3,1)}],
 文殊:['h',{robe:0x6a9ac0,hat:'queen',halo:true,base:'lotus',weapon:'sword',h:1.9,longEar:true}],普贤:['h',{robe:0xf0e0b0,hat:'queen',halo:true,base:'lotus',weapon:'willow',h:1.9,longEar:true}],
 毗蓝婆:['h',{robe:0x8a5a9a,hat:'hood',hatC:0x8a5a9a,halo:true,weapon:'needle',wrinkle:true,h:1.6,w:.9,base:'cloud'}],
 昴日星官:['h',{robe:0xb8281f,robeTx:'brocade',hat:'crown',h:1.85,beard:'three',item:'tablet'}],大公鸡:['b',{comb:true,c:0xb8402a,c2:0x2a4a3a,tailC:0x1f3a2a,breast:0xd98a2a,h:3.2,ht:.9}],
 寿星:['h',{robe:0xe8c060,hairT:null,beard:'long',beardC:0xf4f4f4,browC:0xf4f4f4,weapon:'cane',item:'peach',h:1.5,hs:1.1,wrinkle:true,extra:(r,c,hd)=>hd.add(S(M(0xf0d0aa),.13,0,.16,.02,1,1.3,1))}],
 阿难:['h',{robe:0xd8a030,item:'book',h:1.65,longEar:true}],迦叶:['h',{robe:0xc88a30,item:'book',h:1.6,wrinkle:true,longEar:true,browC:0xf4f4f4}],
 罗汉:['h',{robe:0xc88a30,slv:0xc88a30,h:1.75,rest:'pray',longEar:true,necklace:0x5a3a2a}],接引佛祖:['h',{skin:0xe9bb4c,robe:0xd8702a,hat:'curls',longEar:true,weapon:'cane',h:1.9}],
 唐太宗:['h',{robe:0xe2b23c,robeTx:'brocade',hat:'king',beard:'three',h:1.8,fat:1.1}],官员:['h',{robe:0xb8402a,hat:'gauze',item:'tablet',beard:'short',h:1.6}],
 僧人:['h',{robe:0x9a8a6a,h:1.55,rest:'pray'}],百姓:['h',{robe:0x7a8a9a,hairT:'bun',skirt:'mid',sleeve:'narrow',h:1.5}],妇人:['h',{robe:0xb88a9a,hairT:'bun',h:1.45,w:.9}],
 猎户:['h',{top:0x7a5a3a,robe:0x7a5a3a,skirt:'short',skirtC:0xffffff,skirtTx:'leopard',weapon:'fork',hairT:'bun',beard:'short',h:1.8,cape:0xd9b56a,sleeve:'narrow'}],
 高太公:['h',{robe:0x6a5a7a,hat:'hood',hatC:0x4a4a5a,beard:'long',beardC:0xcfcfcf,weapon:'cane',h:1.5,wrinkle:true}],高翠兰:['h',{robe:0x8ac0a0,hairT:'long',hat:'flower',blush:true,h:1.5,w:.88}],
 家丁:['h',{robe:0x5a6a7a,hairT:'bun',skirt:'mid',sleeve:'narrow',weapon:'club',h:1.55}],
 金池长老:['h',{robe:0x8a2a2a,robeTx:'brocade',wrinkle:true,beard:'long',beardC:0xf4f4f4,browC:0xf4f4f4,hat:'monk',hatC:0x8a2a2a,weapon:'cane',h:1.45}],
 国王:['h',{robe:0xc8402a,robeTx:'brocade',hat:'king',beard:'short',h:1.7}],女王:['h',{robe:0xe2b23c,robeTx:'brocade',hat:'queen',blush:true,h:1.65,w:.9,slvR:.2}],
 女官:['h',{robe:0x9a5a8a,hat:'gauze',h:1.5,w:.9,blush:true,item:'tablet'}],女兵:['h',{armor:0xb8402a,robe:0xb8402a,hat:'soldier',hatC:0xb8402a,weapon:'spear',skirt:'mid',h:1.5,w:.9,blush:true}],
 老者:['h',{robe:0x8a8a7a,beard:'long',beardC:0xf4f4f4,browC:0xf4f4f4,hat:'hood',weapon:'cane',h:1.4,wrinkle:true}],
 童男:['h',{hairT:'kid',robe:0xb8402a,h:.9,hs:1.3}],童女:['h',{hairT:'kid',robe:0xe890a8,h:.9,hs:1.3,blush:true}],
 老妇:['h',{robe:0x7a7a8a,hairT:'bun',hair:0xe8e8e8,browC:0xe8e8e8,wrinkle:true,weapon:'cane',h:1.35,w:.9}],村姑:['h',{top:0x7ab08a,robe:0xe8a0a8,hairT:'bun',hat:'flower',item:'basket',blush:true,h:1.5,w:.88}],
 虎先锋:['h',{...TIGER,armor:0x8a5a2a,skirt:'mid',skirtC:0xffffff,skirtTx:'tiger',weapon:'dswords',claws:true,skin:0xffffff,skinTx:'tiger',tail:0xe6a033,h:2.1,sleeve:'bare',robe:0x8a5a2a}],
 黄风怪:['h',{head:'beast',c:0xc9a040,ear:'round',snout:.7,whisk:true,armor:0xc9a040,robe:0x8a6a2a,hat:'helmet',hatC:0xc9a040,weapon:'fork',h:2.2,cape:0xb89a40,skin:0xc9a040,skinTx:'fur',claws:true}],
 貂鼠:['q',{c:0xc9a040,ht:.4,len:.9,wd:.16,dp:.18,neck:.15,hs:.9,headO:{c:0xc9a040,snout:.8,ear:'round',whisk:true},tailT:'bush',legR:.04,h:1.8}],
 白骨精:['h',{skin:0xf4f4f0,robe:0xfbf8ee,hairT:'long',hair:0x1f1c1c,lip:0x6a1f5a,angry:.25,glow:true,iris:0xa0f0c0,weapon:'dswords',h:1.75,necklace:0xf4efdd,claws:true,w:.9,cape:0xd8d8e0}],
 骷髅:['h',{head:'skull',skin:0xf4efdd,skinTx:'bone',top:0xf4efdd,topTx:'bone',sleeve:'bare',skirt:'short',skirtC:0x8a8a8a,legs:0xf4efdd,legsTx:'bone',barefoot:true,w:.7,collar:false,h:1.7,boot:undefined}],
 金角:['h',{skin:0xe2b23c,horn:'demon',hornC:0xf4d060,hairT:'wild',hair:0xc94a1a,fang:true,angry:.4,glow:true,armor:0xe2b23c,robe:0xb8281f,weapon:'sword',item:'gourd',h:2.3,beard:'curly',beardC:0xc94a1a}],
 银角:['h',{skin:0xd8dce0,horn:'demon',hornC:0xffffff,hairT:'wild',hair:0x4a6a9a,fang:true,angry:.4,glow:true,armor:0xd8dce0,robe:0x3a5a8a,weapon:'sword',item:'gourd',h:2.3,beard:'curly',beardC:0x4a6a9a}],
 小妖:['h',{...DEMON,skin:0x7a9a6a,top:0x7a9a6a,robe:0x7a9a6a,hair:0x3a2a20,weapon:'blade'}],小妖红:['h',{...DEMON,skin:0xc86a4a,top:0xc86a4a,robe:0xc86a4a,hair:0x1f1c1c,weapon:'club'}],
 狼妖:['h',{head:'beast',c:0x6a6a74,ear:'point',snout:1,skin:0x6a6a74,skinTx:'fur',sleeve:'bare',top:0x4a4a55,robe:0x4a4a55,skirt:'short',weapon:'blade',h:1.5,claws:true,collar:false}],
 小钻风:['h',{...DEMON,skin:0x7a9a6a,top:0x7a9a6a,robe:0x7a9a6a,hair:0x3a2a20,weapon:'flag',c:0xe2b23c}],
 红孩儿:['h',{skin:0xf8d8c8,hairT:'kid',top:0xf8d8c8,robe:0xf8d8c8,bare:true,sleeve:'bare',skirt:'short',skirtC:0xb8281f,skirtTx:'brocade',legs:0xf8d8c8,barefoot:true,boot:undefined,scarf:0xb8281f,weapon:'firespear',angry:.35,glow:true,iris:0xff9020,h:1.25,hs:1.2,collar:false,
   extra:(r,c)=>{c.add(rot(B(M(0xb8281f,'brocade'),.26,.26,.02,0,.25,.16),0,0,PI/4))}}],
 虎力大仙:['h',{...TIGER,robe:0xc8a040,hat:'dao',weapon:'sword',h:1.95,skin:0xe6a033,skinTx:'fur'}],鹿力大仙:['h',{head:'beast',c:0xb88a5a,horn:'deer',hornC:0x8a6a4a,snout:.9,ear:'side',shut:true,robe:0x6a8a9a,weapon:'whisk',h:1.95,skin:0xb88a5a,beard:'short'}],
 羊力大仙:['h',{head:'beast',c:0xf0ece0,horn:'goat',snout:.8,ear:'side',shut:true,beard:'long',beardC:0xf0ece0,robe:0x8a6a8a,weapon:'whisk',h:1.9,skin:0xf0ece0}],
 虎:['q',{c:0xffffff,tx:'tiger',ht:1,len:1.7,wd:.4,dp:.42,neck:.3,neckA:1.1,hs:1.9,headO:TIGER,claws:true,h:1.35,tuft:0x1f1c1c}],
 鹿:['q',{c:0xb88a5a,belly:0xf4ece0,ht:1.2,len:1.3,wd:.26,dp:.32,neck:.6,hs:1.25,headO:{c:0xb88a5a,horn:'deer',hornC:0x8a6a4a,snout:.9,ear:'side',shut:true,glow:false,angry:0},legR:.05,tailT:'puff',h:1.3}],
 白鹿:['q',{c:0xf8f6f0,ht:1.2,len:1.3,wd:.26,dp:.32,neck:.6,hs:1.25,headO:{c:0xf8f6f0,horn:'deer',hornC:0xb89a6a,snout:.9,ear:'side',shut:true,glow:false,angry:0},legR:.05,tailT:'puff',h:1.4}],
 羊:['q',{c:0xf0ece0,ht:.9,len:1.1,wd:.3,dp:.34,neck:.35,hs:1.2,headO:{c:0xf0ece0,horn:'goat',snout:.8,ear:'side',shut:true,glow:false,beard:'short'},legR:.05,tailT:'puff',h:1.3}],
 灵感大王:['h',{head:'beast',c:0xe0703a,tx:'scale@2',snout:.4,ear:'none',es:1.5,skin:0xe0703a,armor:0xe2b23c,robe:0xb8402a,weapon:'hammer',cape:0xf0b060,h:2.3,claws:true}],
 老鼋:['q',{c:0x6a7a5a,tx:'scale@2',shell:0x4a5a3a,ht:.75,len:3,wd:1.6,dp:.5,neck:.8,neckA:1.3,hs:2.4,headO:{c:0x6a7a5a,tx:'scale@2',snout:.6,ear:'none',shut:true,glow:false,angry:-.1},legR:.24,h:1.6}],
 兕大王:['h',{head:'beast',c:0x4a5a6a,horn:'rhino',hornC:0xd8d0b8,snout:.8,ear:'side',ring:true,armor:0x3a4a5a,robe:0x2a3a4a,weapon:'spear',h:2.6,fat:1.2,skin:0x4a5a6a,skinTx:'fur',claws:true}],
 青牛:['q',{c:0x4a5a6a,ht:1.3,len:2,wd:.55,dp:.6,neck:.4,neckA:1.1,hs:2.2,headO:{c:0x4a5a6a,horn:'bull',hornC:0xd8d0b8,snout:.9,ear:'side',ring:true,shut:true},legR:.12,h:1.45}],
 大白牛:['q',{c:0xf4f2ea,ht:1.3,len:2,wd:.6,dp:.65,neck:.4,neckA:1.1,hs:2.3,headO:{c:0xf4f2ea,horn:'bull',hornC:0xe2b23c,snout:.9,ear:'side',ring:true,iris:0xff4020},legR:.13,h:3.4,hump:true}],
 牛魔王:['h',{head:'beast',c:0x3a3038,horn:'bull',hornC:0xd8c9a0,snout:.8,ear:'side',ring:true,armor:0x8a6a2a,robe:0x4a1f1f,cape:0x8a1f18,weapon:'rod',h:2.75,fat:1.2,skin:0x3a3038,skinTx:'fur',claws:true,beard:'short'}],
 铁扇公主:['h',{robe:0x3a7a5a,robeTx:'brocade',hat:'queen',weapon:'fan',angry:.2,h:1.7,cape:0x8a2a5a,w:.9}],玉面狐狸:['h',{robe:0xe0a0b0,hairT:'long',hat:'flower',blush:true,h:1.5,w:.88,tail:0xf0e0d0}],
 蝎子精:['h',{robe:0x5a2a6a,robeTx:'brocade',hairT:'long',hat:'queen',weapon:'trident',angry:.25,lip:0x5a1f4a,h:1.7,w:.9,glow:true,iris:0xd070ff}],蝎子:['s',{scorpion:true,c:0x3a2a4a,c2:0x8a3a8a,h:1.8}],
 黄眉怪:['h',{skin:0x8a9a5a,browC:0xe8c83c,browW:3.2,hairT:'wild',hair:0xe8c83c,fang:true,angry:.4,glow:true,horn:'demon',armor:0x6a5a2a,robe:0x5a4a2a,weapon:'club',h:2.4,item:()=>S(M(0xcfc0a0,'cloth'),.14,0,-.05,0,1,1.3,1)}],
 假佛:['h',{...RULAI,h:3,browC:0xe8c83c,browW:3.2,glow:true,iris:0xffe030,angry:.2}],
 蜘蛛精:['h',{robe:0xd86a8a,hairT:'long',hat:'flower',blush:true,h:1.55,w:.88,slvR:.2,lip:0xb8281f}],蜘蛛:['s',{h:1.3}],
 百眼魔君:['h',{robe:0x2a2a3a,hat:'dao',beard:'three',skin:0xa9987a,angry:.3,weapon:'sword',h:1.95,extra:(r,c)=>{for(let i=0;i<14;i++){c.add(S(M(WHITE),.03,(i%5-2)*.07,.14+Math.floor(i/5)*.13,.125,1,.7,.5));c.add(S(MB(0xffd020),.014,(i%5-2)*.07,.14+Math.floor(i/5)*.13,.14))}}}],
 青狮精:['h',{head:'beast',c:0x4a7a8a,mane:0x2a5a6a,snout:.5,armor:0x3a6a7a,robe:0x2a4a5a,weapon:'blade',h:2.6,skin:0x4a7a8a,skinTx:'fur',claws:true,fat:1.15}],
 白象精:['h',{head:'beast',c:0xe8e8e0,trunk:true,ear:'flap',snout:.3,shut:true,armor:0xcfd4d8,robe:0x8a8a9a,weapon:'spear',h:2.8,fat:1.35,skin:0xe8e8e0}],
 大鹏:['h',{head:'bird',c:0xc9a23a,wings:0xb8902a,armor:0xb88a2a,robe:0x5a3a1a,weapon:'trident',claws:true,h:2.6,skin:0xc9a23a,skinTx:'fur'}],
 青狮:['q',{c:0x4a7a8a,ht:1.2,len:1.8,wd:.5,dp:.55,neck:.3,neckA:1.1,hs:2.2,headO:{c:0x4a7a8a,mane:0x2a5a6a,snout:.5},claws:true,h:1.7,tuft:0x2a5a6a}],
 白象:['q',{c:0xe8e8e0,ht:1.6,len:2.2,wd:.8,dp:.85,neck:.3,neckA:1.2,hs:3,headO:{c:0xe8e8e0,trunk:true,ear:'flap',snout:.3,shut:true,glow:false,angry:0},legR:.24,h:1.6}],
 国丈:['h',{robe:0x6a6a8a,robeTx:'brocade',hat:'dao',hair:0xf4f4f4,beard:'long',beardC:0xf4f4f4,browC:0xf4f4f4,weapon:'cane',h:1.7,wrinkle:true,angry:.2}],美后:['h',{robe:0xe0a0b0,robeTx:'brocade',hat:'queen',blush:true,h:1.55,w:.88}],
 老鼠精:['h',{robe:0xf4f0f0,hairT:'long',hat:'flower',weapon:'dswords',lip:0xb8281f,h:1.6,w:.88,angry:.15,cape:0xe8c0c8}],
 白鼠:['q',{c:0xf4f0f0,ht:.5,len:1,wd:.25,dp:.28,neck:.15,hs:1.3,headO:{c:0xf4f0f0,snout:.9,ear:'round',whisk:true,noseC:GOLD},tuft:0xe0a0a0,legR:.05,h:2}],
 小白龙:['d',{h:1.5}],青龙:['d',{c:0x5a9a8a,maneC:0xe8d9a0,h:1.5}],
 鹰:['b',{c:0x6a4a2a,c2:0x3a2a1a,h:1.4}],
};
const BIO={
 孙悟空:'花果山仙石所生的石猴，拜菩提祖师学得七十二变与筋斗云，自号齐天大圣。大闹天宫后被如来压在五行山下五百年，后保唐僧西天取经，一路降妖除魔，终成斗战胜佛。',
 石猴:'东胜神洲傲来国花果山顶仙石迸裂所生。他第一个跳进瀑布，发现水帘洞，被群猴拜为美猴王。这便是后来的孙悟空。',
 唐僧:'法名玄奘，本是如来座下二弟子金蝉子转世。奉唐太宗之命西行取经，头戴毗卢帽、身披锦襕袈裟、手持九环锡杖，历九九八十一难，终成旃檀功德佛。',
 猪八戒:'原是掌管天河的天蓬元帅，因醉酒戏弄嫦娥被贬下凡，错投猪胎。在高老庄被悟空收服，使九齿钉耙，好吃懒做却也憨厚可爱，终封净坛使者。',
 沙僧:'原是玉帝驾前卷帘大将，因失手打碎琉璃盏被贬流沙河为妖。项挂九个骷髅，手持降妖宝杖，拜唐僧为师后任劳任怨，终成金身罗汉。',
 白龙马:'西海龙王三太子，因纵火烧了殿上明珠获罪，得观音搭救。在鹰愁涧吞了唐僧的白马，遂化作白马驮唐僧西行，终封八部天龙。',
 观音菩萨:'南海普陀落伽山大慈大悲救苦救难观世音菩萨。奉如来法旨到东土寻取经人，一路上屡次搭救唐僧师徒，手持净瓶杨柳，立于莲台之上。',
 如来佛祖:'西天灵山大雷音寺的释迦牟尼佛。悟空大闹天宫时，他翻掌化作五行山把悟空压住；又设下取经之事，最后为师徒五众授封。',
 玉皇大帝:'天宫之主，居凌霄宝殿。先封悟空弼马温，再封有名无实的齐天大圣，终被悟空闹得天宫大乱，只得请如来救驾。',
 太白金星:'天庭的和事佬，两次下界招安悟空。取经路上也常化作老者给师徒指点迷津。',
 太上老君:'居三十三天兜率宫，炼丹的道祖。他的金刚琢打倒过悟空，八卦炉反炼出悟空的火眼金睛；金角银角、青牛怪都出自他门下。',
 托塔李天王:'手托玲珑宝塔的天庭元帅，哪吒之父。曾率十万天兵征讨花果山，后来也多次助悟空降妖。',
 哪吒:'李天王第三子，脚踏风火轮，手持火尖枪，臂套乾坤圈。与悟空不打不相识。',
 二郎神:'灌江口显圣二郎真君杨戬，额生天眼，使三尖两刃刀，带哮天犬。与悟空斗七十二变不分胜负，是唯一能与悟空单打独斗抗衡的神将。',
 东海龙王:'东海龙王敖广。悟空来借兵器，诸般都嫌轻，最后取走了镇海的定海神针——如意金箍棒，重一万三千五百斤。',
 阎罗王:'幽冥地府十殿阎君。悟空魂魄被勾到地府，一怒之下打入森罗殿，逼阎王取出生死簿，把猴属名字一笔勾销。',
 黑熊精:'黑风山黑风洞的熊罴怪，戴铁盔、穿乌金甲、披皂罗袍、使黑缨枪。趁观音禅院失火盗走锦襕袈裟，后被观音用禁箍收服，做了落伽山守山大神。',
 嫦娥:'月宫广寒宫的仙子。天蓬元帅在蟠桃会上醉酒闯入广寒宫调戏她，被贬下界，成了猪八戒。',
 高翠兰:'高老庄高太公的三女儿，被猪八戒招为妻后关在后院。悟空变作她的模样，引八戒现出原形。',
 黄风怪:'黄风岭黄风洞的妖王，本是灵山脚下得道的黄毛貂鼠，偷吃了琉璃盏内清油。他口吹三昧神风，吹伤悟空的火眼金睛，后被灵吉菩萨收服。',
 镇元大仙:'万寿山五庄观的地仙之祖，观中有天地灵根人参果树。悟空推倒果树后，被他用"袖里乾坤"连人带马拿回，后经观音救活仙树，与悟空结为兄弟。',
 白骨精:'白虎岭上的白骨夫人，一堆白骨成精。三次变化——村姑、老妇、老翁——来骗唐僧，都被悟空识破打死，唐僧却误会悟空滥杀，把他赶回花果山。',
 金角大王:'平顶山莲花洞妖王，本是太上老君看金炉的童子。有紫金红葫芦、羊脂玉净瓶、七星剑、芭蕉扇、幌金绳五件宝贝。',
 银角大王:'金角大王之弟，本是老君看银炉的童子。拿着紫金红葫芦叫人名字，应声者便被吸入化为脓水。',
 红孩儿:'牛魔王与铁扇公主之子，号圣婴大王，在火焰山修炼三百年炼成三昧真火。被观音以天罡刀莲台和五个金箍收服，做了善财童子。',
 灵感大王:'通天河里的金鱼精，本是观音莲花池里听经的金鱼。每年要陈家庄献童男童女，又冻结通天河捉拿唐僧，被观音用竹篮收回。',
 独角兕大王:'金兜山金兜洞妖王，太上老君的坐骑青牛。偷了金刚琢，把悟空的金箍棒和众神的兵器统统套去。',
 女儿国国王:'西梁女国的国王，一见唐僧便愿以一国之富招他为夫。',
 蝎子精:'毒敌山琵琶洞的女妖，尾上倒马毒桩连如来也被她蜇过。昴日星官现出大公鸡本相，一声啼叫，她便现形而死。',
 铁扇公主:'翠云山芭蕉洞的罗刹女，牛魔王之妻、红孩儿之母。她的芭蕉扇能灭火焰山之火，悟空三调芭蕉扇才借到手。',
 牛魔王:'悟空当年的结义大哥平天大圣。与悟空斗变化，最后现出原形——一只大白牛，头如峻岭，眼若闪光，被天兵和哪吒降服。',
 黄眉怪:'弥勒佛面前司磬的黄眉童子，偷了金铙和人种袋，在小西天假设雷音寺，变作佛祖模样诓骗唐僧。',
 蜘蛛精:'盘丝洞的七个蜘蛛精，在濯垢泉洗澡，肚脐吐丝把唐僧捆住。',
 百眼魔君:'黄花观的蜈蚣精，蜘蛛精的师兄，两胁下有千只眼，放出金光困住悟空，被毗蓝婆菩萨用绣花针破了。',
 青狮精:'狮驼岭大魔王，文殊菩萨的坐骑青毛狮子，曾一口吞下十万天兵。',
 白象精:'狮驼岭二魔王，普贤菩萨的坐骑六牙白象，长鼻卷人。',
 大鹏金翅雕:'狮驼岭三魔王，云程万里鹏，与如来有亲。一翅九万里，连悟空的筋斗云也逃不脱，最后被如来收在光焰之上做护法。',
 国丈:'比丘国的国丈，本是南极寿星的坐骑白鹿。他献美后迷惑国王，又要用一千一百一十一个小儿的心肝做药引。',
 老鼠精:'陷空山无底洞的金鼻白毛老鼠精，自号地涌夫人。因偷食如来香花宝烛被李天王父子拿住，拜天王为父、哪吒为兄。',
 弥勒佛:'笑口常开的东来佛祖。黄眉怪是他的童子，他变作种瓜叟，让悟空变成熟瓜钻进妖怪肚里，才收了妖怪。',
 小白龙:'西海龙王敖闰之子，在鹰愁涧等候取经人，误吞白马后化为白龙马。',
 天蓬元帅:'掌管天河八万水军的元帅，蟠桃会上醉酒调戏嫦娥，被玉帝打了二千锤贬下凡尘，错投猪胎，便是猪八戒。',
 唐太宗:'大唐皇帝李世民。游地府还魂后大办水陆大会，选玄奘为坛主，又御赐通关文牒，遣他往西天取经。',
 接引佛祖:'在灵山脚下凌云渡撑无底船，接引唐僧师徒脱去凡胎。',
};
const ROLE=[[/猴/,'花果山的猴子猴孙，跟随美猴王在水帘洞中享乐，称王称圣。'],[/天兵|天将|天王/,'天庭的神将，奉玉帝之命把守天门、征讨妖猴。'],[/仙女/,'王母娘娘驾下的七衣仙女，奉旨到蟠桃园摘桃，被悟空用定身法定住。'],[/小妖|小钻风|鬼|精细|伶俐|健将/,'妖王手下的小喽啰，巡山、把门、摇旗呐喊。'],[/僧|罗汉|和尚/,'出家人，诵经礼佛。'],[/土地/,'一方土地神，悟空每到一处常把他拘出来问话。']];
const bioOf=n=>BIO[n]||(ROLE.find(r=>r[0].test(n))||[0,'《西游记》中的人物，正在此处随剧情登场。'])[1];

// ============ 生成与动作 ============
const MK={h:human,q:quad,s:spider,b:bird,d:dragon,f:fish},PROTO={};
function spawn(key,ov){const k=key+(ov?JSON.stringify(ov,(a,b)=>typeof b==='function'?'fn':b):'');let p=PROTO[k];if(!p){const d=CH[key];if(!d)throw new Error('无此角色 '+key);const o={...d[1],...(ov||{})};p=PROTO[k]={g:MK[d[0]](o),o}}
 const g=p.g.clone(true),J={};g.traverse(n=>{if(n.name)J[n.name]=n});
 const a={g,J,key,o:p.o,kind:g.userData.kind,hold:g.userData.hold,long:g.userData.long,act:p.o.rest||'idle',rest:p.o.rest||'idle',seed:R(100),q:{},tg:{},wsp:0,lift:g.userData.lift||0};
 if(a.kind==='human'){a.by0=J.body.position.y;const h=new THREE.Mesh(geo('hit',()=>new THREE.CylinderGeometry(.34,.34,1.9,6)),HITM);h.position.y=.95;h.userData.actor=a;J.sz.add(h);a.hit=h}
 else{const h=new THREE.Mesh(sphG,HITM);const s=a.kind==='fish'?.3:a.kind==='dragon'?1:1.1;h.scale.setScalar(s);h.position.y=a.kind==='fish'?0:a.kind==='dragon'?0:.9;h.userData.actor=a;(a.kind==='dragon'?J.d0:J.sz).add(h);a.hit=h}
 return a}
const HITM=new THREE.MeshBasicMaterial({visible:false});
const PK=['shLx','shLz','elL','shRx','shRz','elR','hipLx','hipLz','knL','hipRx','hipRz','knR','chX','chY','chZ','hdX','hdY','by','brx','brz','skY'];
function animate(a,t,dt){const J=a.J,p=t+a.seed,kf=1-Math.exp(-dt*9);
 if(a.kind==='human'){const T=a.tg,q=a.q;for(const k of PK)T[k]=0;T.shLz=.12;T.shRz=-.12;T.skY=1;
  const staff=a.hold==='staff'&&J.wp&&J.wp.visible;const br=Math.sin(p*1.6);
  const holdR=()=>{if(staff){T.shRx=-.38;T.elR=-1.19;T.shRz=-.2}};
  switch(a.act){
  case'walk':case'run':{const f=a.act==='run'?12:7.5,A=(a.long?.3:.6)*(a.act==='run'?1.3:1),s=Math.sin(p*f);T.hipLx=s*A;T.hipRx=-s*A;T.knL=Math.max(0,Math.cos(p*f))*A*1.3;T.knR=Math.max(0,-Math.cos(p*f))*A*1.3;T.shLx=-s*A*.8;T.shRx=s*A*.8;T.elL=-.3;T.elR=-.3;T.by=Math.abs(Math.cos(p*f))*.03;T.brx=a.act==='run'?.2:.05;holdR();break}
  case'fight':{const s=Math.sin(p*8);T.shRx=-1.7+1.1*s;T.shRz=-.35;T.elR=-.5-.4*Math.cos(p*8);T.shLx=-.7;T.shLz=.5;T.elL=-1;T.chY=.45*s;T.chX=.12;T.hipLx=-.5;T.hipRx=.35;T.knL=.5;T.knR=.3;T.hipLz=.15;T.hipRz=-.15;T.by=-.08+Math.max(0,Math.sin(p*4))*.25;T.hdX=-.1;break}
  case'spin':{T.shRx=-1.5;T.shRz=-.2;T.elR=-.4;T.shLx=-.4;T.shLz=.5;T.hipLz=.2;T.hipRz=-.2;T.by=Math.abs(Math.sin(p*5))*.1;T.chY=.2*Math.sin(p*5);break}
  case'cast':{T.shLx=T.shRx=-1.9+.15*br;T.shLz=.25;T.shRz=-.25;T.elL=T.elR=-.3;T.chX=-.08;T.hdX=-.15;break}
  case'pray':{T.shLx=T.shRx=-.85;T.shLz=-.42;T.shRz=.42;T.elL=T.elR=-1.75;T.hdX=.12+.03*br;break}
  case'bow':{const b=.5+.5*Math.sin(p*3);T.shLx=T.shRx=-.85;T.shLz=-.42;T.shRz=.42;T.elL=T.elR=-1.75;T.chX=.25+.55*b;T.hdX=.2;break}
  case'kneel':{const b=.5+.5*Math.sin(p*2.5);T.hipLx=T.hipRx=-.15;T.knL=T.knR=1.65;T.by=-.44;T.shLx=T.shRx=-.85;T.shLz=-.42;T.shRz=.42;T.elL=T.elR=-1.75;T.chX=.2+.5*b;T.skY=.6;break}
  case'sit':{T.hipLx=T.hipRx=-1.5;T.hipLz=.55;T.hipRz=-.55;T.knL=T.knR=2.1;T.by=-.5;T.shLx=-.55;T.shRx=-.75;T.elL=-.9;T.elR=-1.5;T.shRz=-.25;T.skY=.42;T.hdY=.1*Math.sin(p*.5);break}
  case'chair':{T.hipLx=T.hipRx=-1.5;T.knL=T.knR=1.5;T.by=-.3;T.shLx=T.shRx=-.5;T.elL=T.elR=-.9;T.skY=.75;T.hdY=.15*Math.sin(p*.5);break}
  case'ride':{T.hipLx=T.hipRx=-1.1;T.hipLz=.6;T.hipRz=-.6;T.knL=T.knR=1.1;T.shLx=-.6;T.elL=-.8;T.shRx=-.5;T.elR=-.9;T.by=Math.sin(p*6)*.02;T.skY=.6;holdR();break}
  case'lie':{T.brx=-PI/2;T.by=-.72;T.shLz=.5;T.shRz=-.5;T.hdX=.1;break}
  case'prone':{T.brx=PI/2*.96;T.by=-.7;T.shLx=T.shRx=-2.7+.2*Math.sin(p*3);T.hdX=-1.1;T.hdY=.3*Math.sin(p*1.2);break}
  case'cheer':{const s=Math.sin(p*9);T.shLx=-2.7+.3*s;T.shRx=-2.7-.3*s;T.shLz=.35;T.shRz=-.35;T.by=Math.abs(Math.sin(p*6))*.22;T.knL=T.knR=.2;T.hipLx=T.hipRx=-.1;break}
  case'fly':{T.brx=.75;T.hipLx=.5;T.hipRx=.25;T.knL=.3;T.knR=.6;T.shRx=-2.6;T.shLx=.5;T.hdX=-.6;T.by=Math.sin(p*3)*.08;break}
  case'point':{T.shRx=-1.5+.06*br;T.elR=-.05;T.shLx=-.3;T.elL=-.8;T.chX=.05;break}
  case'give':{T.shLx=T.shRx=-1.2;T.elL=T.elR=-.5;T.shLz=-.1;T.shRz=.1;T.chX=.15;break}
  case'eat':{T.shLx=-.9;T.elL=-2.1+.3*Math.sin(p*9);T.shLz=-.3;T.hdX=.15;holdR();break}
  case'fear':{T.hipLx=T.hipRx=-.7;T.knL=T.knR=1.3;T.by=-.25;T.shLx=T.shRx=-2.4;T.elL=T.elR=-1.9;T.chX=.4;T.hdX=.3;T.chZ=.06*Math.sin(p*30);break}
  case'laugh':{T.hdX=-.35+.08*Math.sin(p*14);T.chX=-.18;T.shLz=.6;T.shRz=-.6;T.elL=T.elR=-1.4;T.by=Math.abs(Math.sin(p*14))*.02;break}
  case'hurt':{T.chX=-.35;T.hdX=-.3;T.shLx=-2;T.shRx=-1.4;T.shLz=.8;T.shRz=-.8;T.hipLx=-.3;T.knL=.6;T.chZ=.1*Math.sin(p*18);T.by=-.05;break}
  case'dance':{const s=Math.sin(p*3);T.shLx=-1.6+s;T.shRx=-1.6-s;T.shLz=.9;T.shRz=-.9;T.elL=-.6;T.elR=-.6;T.chZ=.15*s;T.chY=.4*s;T.by=Math.abs(s)*.06;break}
  case'chop':{const s=Math.sin(p*5);T.shRx=-1.8+1.2*Math.max(0,s);T.elR=-.6;T.shLx=-1.2+.8*Math.max(0,s);T.elL=-.9;T.chX=.1+.25*Math.max(0,s);break}
  case'fan':{const s=Math.sin(p*6);T.shRx=-1.2+.5*s;T.elR=-.7;T.shRz=-.3;T.chY=.2*s;break}
  case'hang':{T.shLx=T.shRx=-3.05;T.shLz=.1;T.shRz=-.1;T.hipLx=.1*Math.sin(p*3);T.hipRx=-.1*Math.sin(p*3);T.chZ=.06*Math.sin(p*2);break}
  case'carry':{T.shLx=T.shRx=-1.3;T.elL=T.elR=-.4;break}
  case'freeze':{T.shLx=-2.2;T.shRx=-1;T.elL=-.8;T.elR=-1.2;T.hipLx=-.4;T.knL=.5;for(const k of PK)q[k]=q[k]??T[k];break}
  default:{T.shLx=.05*br;T.shRx=-.05*br;T.elL=-.12;T.elR=-.12;T.chX=.015*br;T.hdY=.25*Math.sin(p*.45);T.hdX=.05*Math.sin(p*.7);if(a.o.item&&a.o.item!=='tablet'){T.shLx=-.5;T.elL=-1.1}if(a.o.item==='tablet'){T.shLx=-.8;T.elL=-1.5;T.shLz=-.3}
    if(staff)holdR();else if(a.o.weapon==='whisk'||a.o.weapon==='willow'||a.o.weapon==='fan'||a.o.weapon==='sword'||a.o.weapon==='needle'){T.shRx=-.6;T.elR=-1.3;T.shRz=.1}}}
  const k2=a.act==='freeze'?0:kf;for(const k of PK)q[k]=q[k]===undefined?T[k]:q[k]+(T[k]-q[k])*k2;
  J.shL.rotation.set(q.shLx,0,q.shLz);J.shR.rotation.set(q.shRx,0,q.shRz);J.elL.rotation.x=q.elL;J.elR.rotation.x=q.elR;
  J.hipL.rotation.set(q.hipLx,0,q.hipLz);J.hipR.rotation.set(q.hipRx,0,q.hipRz);J.knL.rotation.x=q.knL;J.knR.rotation.x=q.knR;
  J.chest.rotation.set(q.chX,q.chY,q.chZ);J.head.rotation.set(q.hdX,q.hdY,0);J.body.position.y=a.by0+q.by;J.body.rotation.set(q.brx,0,q.brz);
  if(J.skirt){J.skirt.scale.set(1+(1-q.skY)*.7,q.skY,1+(1-q.skY)*1.1);J.skirt.rotation.x=(q.hipLx+q.hipRx)*.25}
  if(J.tail)J.tail.rotation.set(.15*Math.sin(p*2.2),.4*Math.sin(p*1.7),0);
  if(J.wp){if(a.act==='spin'){a.wsp+=dt*16;J.wp.rotation.x=PI/2+a.wsp}else{a.wsp=0;J.wp.rotation.x+=(PI/2+(a.act==='fight'?.5*Math.sin(p*8):0)-J.wp.rotation.x)*kf}}
  if(J.wL){const f=a.act==='fly'||a.act==='fight'?.7*Math.sin(p*9):.12*Math.sin(p*2);J.wL.rotation.z=f;J.wR.rotation.z=-f}
 }else if(a.kind==='quad'){const mv=a.act==='walk'||a.act==='run',f=a.act==='run'?11:6,A=mv?(a.act==='run'?.7:.4):0;const lie=a.act==='lie';
  for(let i=0;i<4;i++){const s=Math.sin(p*f+(i===0||i===3?0:PI));const tg=lie?(i<2?-1.4:1.3):s*A;J['q'+i].rotation.x+=(tg-J['q'+i].rotation.x)*kf;const kt=lie?(i<2?2.2:-2.2):Math.max(0,-Math.cos(p*f+(i===0||i===3?0:PI)))*A*1.2+(a.act==='rear'&&i<2?1:0);J['k'+i].rotation.x+=(kt-J['k'+i].rotation.x)*kf}
  const by=(a.o.ht??1)+(lie?-((a.o.ht??1)-(a.o.dp??.4)*.6):mv?Math.abs(Math.sin(p*f))*.04:0);J.body.position.y+=(by-J.body.position.y)*kf;
  const rr=a.act==='rear'||a.act==='roar'?-.5-.08*Math.sin(p*9):0;J.body.rotation.x+=(rr-J.body.rotation.x)*kf;
  J.neck.rotation.x=(a.o.neckA??.7)+.06*Math.sin(p*1.3)+(a.act==='eat'?.9+.1*Math.sin(p*5):0);J.head.rotation.y=.25*Math.sin(p*.6);J.tail.rotation.y=.5*Math.sin(p*2.4);
 }else if(a.kind==='spider'){const mv=a.act==='walk'||a.act==='fight';for(let i=0;i<8;i++){const j=i%4,s=i<4?-1:1,b=-s*(j-1.5)*.5;J['l'+i].rotation.y=b+(mv?.3:.06)*Math.sin(p*(mv?10:2)+i*1.7);J['l'+i].rotation.z=(mv?.15:.04)*Math.sin(p*(mv?10:2)+i*1.7+1)}
  J.body.position.y=.75+.05*Math.sin(p*3)+(a.act==='fight'?.2*Math.abs(Math.sin(p*5)):0);if(J.tail)J.tail.rotation.x=.2*Math.sin(p*3)+(a.act==='fight'?.5*Math.sin(p*7):0);if(J.clL){J.clL.rotation.y=.3*Math.sin(p*4);J.clR.rotation.y=-.3*Math.sin(p*4)}
 }else if(a.kind==='bird'){const fl=a.act==='fly'||a.act==='fight';const f=fl?.9*Math.sin(p*10):.08*Math.sin(p*2);J.wL.rotation.z=f;J.wR.rotation.z=-f;J.head.rotation.x=a.act==='crow'?-.9+.1*Math.sin(p*20):.15*Math.sin(p*3);J.body.rotation.x=a.act==='crow'?-.3:fl?.2:0;J.tail.rotation.x=.1*Math.sin(p*2);
  J.hipL.rotation.x=a.act==='walk'?.5*Math.sin(p*8):0;J.hipR.rotation.x=a.act==='walk'?-.5*Math.sin(p*8):0
 }else if(a.kind==='dragon'){const n=a.g.userData.n,amp=a.amp??1;let px=0,py=0,pz=0;for(let i=0;i<n;i++){const s=J['d'+i],ph=p*2.2-i*.55;const x=Math.sin(ph)*.7*amp*Math.min(1,i/3),y=Math.sin(ph*.7+1)*.45*amp*Math.min(1,i/3)+(a.coil?i*a.coil:0),z=-i*.55;
   if(a.coil){const an=i*.75+p*.6,r=1.1;s.position.set(Math.cos(an)*r,(n-i)*.42,Math.sin(an)*r);s.rotation.set(-.3,-an,0)}else{s.position.set(x,y,z);if(i>0){s.rotation.y=Math.atan2(px-x,pz-z);s.rotation.x=-Math.atan2(py-y,.55)}}px=x;py=y;pz=z}
 }else if(a.kind==='fish'){J.tail.rotation.y=.6*Math.sin(p*9);J.body.rotation.y=.12*Math.sin(p*9+1)}}

// ============ 剧情辅助 ============
const pos=a=>a.g.position;
function go(a,x,z,u,act='walk'){const s=a.s0,e=ez(u),P=a.g.position;P.x=lerp(s.x,x,e);P.z=lerp(s.z,z,e);if(u<1){if(Math.abs(x-s.x)+Math.abs(z-s.z)>.05)a.g.rotation.y=Math.atan2(x-s.x,z-s.z);a.act=act}else a.act=a.rest}
function fly(a,x,y,z,u,act='fly'){go(a,x,z,u,act);a.g.position.y=lerp(a.s0.y,y,ez(u))}
function hop(a,x,z,u,h=3,y1){go(a,x,z,u,'cheer');a.g.position.y=lerp(a.s0.y,y1??a.s0.y,ez(u))+Math.sin(PI*clamp(u))*h}
function look(a,b){const p=b.g?b.g.position:b,q=a.g.position;a.g.rotation.y=Math.atan2(p.x-q.x,p.z-q.z)}
const turn=(a,ry)=>{a.g.rotation.y=ry};
const size=(a,s0,s1,u)=>a.g.scale.setScalar(Math.max(.001,lerp(s0,s1,ez(u))));
const vis=(a,v)=>{a.g.visible=v};
const act=(as,name)=>{(Array.isArray(as)?as:[as]).forEach(a=>a.act=name)};
function puff(p,P,k,h=2,i=0){const f=p.puffs[i];f.visible=k>.03;f.position.set(P.x,P.y+h,P.z);f.scale.setScalar(.01+k*2.6);f.rotation.y+=.07}
function morph(p,a,b,u,i=0){if(u<=0)return;b.g.position.copy(a.g.position);b.g.rotation.y=a.g.rotation.y;a.g.visible=u<.5;b.g.visible=u>=.5;a.g.scale.setScalar(Math.max(.01,1-ez(u*2)*.9));b.g.scale.setScalar(Math.max(.01,ez(u*2-1)));puff(p,a.g.position,Math.sin(PI*clamp(u)),1.6,i)}
const wp=(a,v)=>{a.J.wp.visible=v};
