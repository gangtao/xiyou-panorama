// ============ 三十二处（中上）：普陀山 → 黄风岭 ============
Object.assign(SP, {
  hm: o => X({ n: '惠岸行者', robe: 0x9fb4c8, tile: TL.armor, face: F.sold, acc: ['hair', 'bun', 'pads'], prop: 'rod', belt: RED }, o),
  hx: () => ({ n: '黑熊精', robe: 0x3f3f4a, tile: TL.armor, face: F.fur('#2e2a2a', '#8a6b55', { dark: 1 }), furc: 0x2e2a2a, acc: ['bearEars', 'ironHelm', ['cape', 0x5a2a2a]], prop: 'spear', sc: 1.35, belt: 0x8a3a2a, shoe: 0x1c1a1e, pants: 0x2e2a2a }),
  hxB: () => ({ n: '大黑熊', bio: '黑风山黑风洞的黑熊精现出的原形。他趁观音禅院失火偷走锦斓袈裟，后被观音用禁箍收服，带回落伽山做了守山大神。', robe: 0x2e2a2a, tile: TL.fur, fat: 1.35, collar: 0, face: F.fur('#2e2a2a', '#8a6b55', { dark: 1 }), furc: 0x2e2a2a, sleeve: 0x2e2a2a, pants: 0x2e2a2a, shoe: 0x1c1a1e, acc: ['bearEars', ['belly', 0x4a4040]], sc: 1.8 }),
  ljps: () => SP.pusa('灵吉菩萨', 0xe6c46a, { prop: 'cane' }),
});
Object.assign(BIO, {
  '惠岸行者': '托塔李天王二太子木吒，观音菩萨的大徒弟。流沙河边，是他拿着红葫芦唤出沙悟净，结成法船渡唐僧过河。',
  '龙女': '观音菩萨座前的捧珠龙女，常在紫竹林中侍立。',
  '唐太宗': '大唐天子李世民。游地府还魂后开水陆大会超度亡魂，选中玄奘登坛；又与他结拜兄弟，赐号“唐僧”，送他西行。',
  '游方老僧': '观音菩萨变化的疥癞和尚，捧着锦斓袈裟和九环锡杖在长安街头叫卖，专等有缘的取经人。',
  '官员': '大唐的朝臣，随太宗到化生寺听经。',
  '百姓': '长安城里的善男信女，都来看水陆大会的热闹。',
  '刘伯钦': '两界山的猎户，绰号“镇山太保”。唐僧出长安后遇虎，是他打虎相救，一直送到五行山下。',
  '小白龙': '西海龙王敖闰的三太子，因烧了殿上明珠被告忤逆，观音讨他下来等候取经人。在鹰愁涧误吞了唐僧的白马，后化作白龙马。',
  '黑熊精': '黑风山黑风洞的妖怪，头戴铁盔，手执黑缨枪，本相是一只大黑熊。趁观音禅院失火偷走锦斓袈裟，要开“佛衣会”；最后被观音用禁箍收服，做了落伽山守山大神。',
  '金池长老': '观音禅院二百七十岁的老院主，贪爱袈裟，见了唐僧的锦斓袈裟便起歹心，放火不成反烧了自家禅院。',
  '小妖': '洞里的小妖，摇旗呐喊、巡山报信。',
  '嫦娥': '广寒宫的太阴仙子。蟠桃会上，天蓬元帅酒醉闯进月宫调戏于她，因此被贬下凡。',
  '玉兔': '广寒宫里捣玄霜仙药的玉兔。后来它私逃下界，在天竺国假扮公主，要招唐僧做驸马。',
  '吴刚': '月宫里伐桂的人。那桂树随砍随合，永远也砍不倒。',
  '天蓬元帅': '掌管天河八万水兵的天蓬元帅，猪八戒的前身。只因蟠桃会上酒醉戏弄嫦娥，被打二千锤贬下凡间。',
  '小猪': '天蓬元帅被贬下凡，一灵真性错投了母猪胎，生成这副猪头猪脑的模样——后来的猪刚鬣。',
  '高太公': '乌斯藏国高老庄的庄主，招了个能干的上门女婿，谁知是个会飞沙走石的猪精，只好四处请法师来降。',
  '高翠兰': '高太公的三女儿，被猪刚鬣关在后宅半年不得见人，幸得悟空救出。',
  '庄丁': '高老庄的家丁高才，奉命出门寻访法师，正撞见唐僧师徒。',
  '黄风怪': '黄风岭黄风洞的妖王，本是灵山脚下得道的黄毛貂鼠，偷吃了琉璃盏里的清油。他的“三昧神风”能吹得天昏地暗，连悟空的火眼金睛也被吹伤。',
  '黄毛貂鼠': '黄风怪的原形。被灵吉菩萨的飞龙宝杖拿住后现了本相，带回灵山去见如来。',
  '虎先锋': '黄风怪手下的前路先锋，一只成精的猛虎。用“金蝉脱壳”计摄走唐僧，后被八戒一钯筑死。',
  '灵吉菩萨': '小须弥山的菩萨，如来赐他定风丹和飞龙宝杖，专治黄风怪。后来火焰山前，悟空也向他借过定风丹。',
});
const BX = ['p0', 'p1', 'p2', 'p3', 'p4'];

// 9 普陀山
ISLES.push({ x: 236, z: 92, r: 20, h: 2 });
place({
  id: 'pts', name: '普陀山', x: 236, z: 92, gy: 2, sea: 1, r: 14, cam: [27, 19, 0],
  build(B, P) {
    peak(B, -6, -11, 24, 7, 21, { y: -1.5, n: 3, top: 0x6f9a8a }); peak(B, 9, -9, 15, 5, 22, { y: -1.5, n: 2 });
    cave(B, 4.5, -5.2, .9, 0xbfc8c0);
    for (let k = 0; k < 16; k++) { const a = (k / 15 - .5) * 3.4 + PI, r = 8 + (k % 3) * 2; tree(B, Math.sin(a) * r, Math.cos(a) * r + 1, 1 + (k % 3) * .2, 0x8a6aa8, 'bamboo'); }
    B.cyl(3.4, 3.6, .25, 0x9cc4c8, -7, -.1, 5, { seg: 14 }); for (let k = 0; k < 7; k++) { const a = k * .9; B.cyl(.6, .6, .05, 0x7fb07a, -7 + Math.sin(a) * 2, .16, 5 + Math.cos(a) * 2, { seg: 8 }); if (k % 2) { B.sph(.25, 0xf0a0b4, -7 + Math.sin(a) * 2.3, .45, 5 + Math.cos(a) * 1.6, { s: [1, 1.3, 1] }); } }
    B.cyl(1.7, 2, 1, 0xd4d8d0, 0, 0, -1, { k: 'rock', seg: 9 });
    O(P, 'gift', dyn(g => { g.b(.9, .35, .7, 0xc63a2c, -1.2, 0, 0); g.b(.94, .08, .74, GOLD, -1.2, 0, 0); g.c(.04, .04, 2.2, 0xc79a3a, 0, .3, 0, { r: [0, 0, .4] }); g.t(.16, .03, GOLD, -.42, 1.34, 0); for (let k = 0; k < 3; k++) g.t(.2, .035, GOLD, 1 + k * .12, k * .3 - .2, 0, { r: [1.2, 0, 0] }); }, 'plain'), 0, 5.2, 1.5);
  },
  cast: {
    gy: [SP.gy({ acc: ['veil', 'halo', 'lotus', ['beads', GOLD]] }), 0, -1, { y: 1 }], hm: [SP.hm(), -3.6, 2], ln: [SP.fairy(1, { n: '龙女', sc: .82, prop: 'jar', propc: 0xf2e8c0 }), 3.6, 2],
    wk: [SP.wk(), 14, 10, { vis: 0, y: 9 }], g2: [SP.gy(), 0, -1, { vis: 0 }],
  },
  beats: [
    [6, '南海普陀落伽山，紫竹林中，观音菩萨正对惠岸行者和龙女讲经。', { gy: { pose: 'talk', face: 0 }, hm: { pose: 'pray', face: 'gy' }, ln: { pose: 'pray', face: 'gy' } }],
    [6, '如来要寻一个取经人。观音领了锦斓袈裟、九环锡杖和三个箍儿，亲往东土走一遭。', { gy: { pose: 'cast' }, hm: { pose: 'bow', face: 'gy' } }],
    [6, '后来取经路上，悟空每逢降不住的妖魔，便一个筋斗云翻到南海来求援。', { wk: { vis: 1, to: [4.5, 5], y: 0, mp: 'tumble', pose: 'bow', face: 'gy' }, gy: { pose: 'idle' } }],
    [6, '“你这猴子，不保唐僧，又来见我何干？”菩萨问明缘由，托起净瓶杨柳。', { gy: { pose: 'talk', face: 'wk' }, wk: { pose: 'talk', face: 'gy' } }],
    [6, '菩萨驾起祥云，同悟空降妖去了；惠岸与龙女守在潮音洞前。', { gy: { morph: 'g2' }, g2: { pose: 'fly' }, wk: { pose: 'cheer' } }],
    [5, '——红孩儿、黑熊精、通天河的金鱼，都是这样被菩萨收去的。', { g2: { to: [12, 6], y: 9, mp: 'fly', pose: 'fly' }, wk: { to: [14, 9], y: 9, mp: 'tumble' }, hm: { pose: 'bow' }, ln: { pose: 'bow' } }],
  ],
  tick(P, bi, u, t) { const g = P.o.gift; g.visible = bi === 1; g.position.y = 5.4 + Math.sin(t * 2) * .2; g.rotation.y = Math.sin(t) * .4; },
});

// 10 长安
place({
  id: 'ca', name: '长安', ...gp(0), fr: 20, r: 18, cam: [32, 20, 0], tint: 0xe6dcc0, ta: .6,
  build(B, P) {
    wallRun(B, -17, -11, 17, -11, 3.6, 0xc9c2b4, 1.6); wallRun(B, 17, -11, 17, 2, 3.6, 0xc9c2b4, 1.6); wallRun(B, -17, -11, -17, 1, 3.6, 0xc9c2b4, 1.6);
    hall(B, 0, -11, 9, 3, 3.4, { y: 3.6, base: 0, wall: 0xb8423a, roof: 0x6f7f8a, tiers: 2 }); B.box(3, 3, 1.8, 0x3a2a24, 0, 0, -11);
    hall(B, 8, -5, 9, 5, 4.4, { wall: 0xc8553e, roof: 0x5f7f7a, tiers: 2 }); pagoda(B, -10, -5, 2.3, 5, { wall: 0xd9c9a8, roof: 0x76858e });
    hut(B, -15, 5, 1, .4, { roof: 0x8a9098, wall: 0xe6dcc8 }); hut(B, 14, 3, 1, -.3, { roof: 0x8a9098, wall: 0xe6dcc8 }); hut(B, 15.5, 8, .9, -.5, { roof: 0x8a9098 });
    B.cyl(2, 2.2, .7, 0xe6e1d4, 0, 0, 0, { k: 'stone', seg: 8 }); for (const [x, z] of [[-1.6, -1.6], [1.6, -1.6], [-1.6, 1.6], [1.6, 1.6]]) B.cyl(.08, .08, 3.4, 0xb8322a, x, .7, z); B.put(roofG(), 'wash', 0xe6c46a, 0, 4.1, 0, { s: [2.6, .9, 2.6] });
    for (const s of [-1, 1]) { B.cyl(.07, .07, 5, 0x6a4a36, s * 4.6, 0, -1.5); B.box(.9, 2.2, .04, s > 0 ? 0xe6c46a : 0xc8402f, s * 4.6, 2.6, -1.5, { k: 'wash' }); B.cyl(.5, .35, .9, 0x8a7a4a, s * 3, 0, 2.6); }
    gate(B, -15, 8.5, 4, 4.4, { ry: R90 * .55 }); tree(B, 12, -1, 1.3, 0x9ac08a, 'willow'); tree(B, -5, -8, 1.2, 0x9ac08a, 'willow'); tree(B, 16, 12, 1.1, 0xa8c49a);
    P.sm = [O(P, 's0', mkSmoke(0xdcdad4), 3, .9, 2.6), O(P, 's1', mkSmoke(0xdcdad4), -3, .9, 2.6)]; P.sm.forEach(m => m.scale.setScalar(.3));
  },
  cast: {
    ts: [SP.ts(), 0, 0, { y: .7, pose: 'sit' }], tz: [SP.king('唐太宗', 0xe8c04a, { tile: TL.kasaya }), 3.6, 3.6], g0: [SP.guan('官员', 0xb8423a), 6, 4.6], g1: [SP.guan('官员', 0x4a6a9a), 7.6, 3],
    p0: [SP.man('百姓', 0x8fa8c8), -3.4, 5.2], p1: [SP.lady('百姓', 0xe8a8b0), -5.4, 4], p2: [SP.old('百姓', 0xa89a7a), -1.2, 6.4], p3: [SP.kid('百姓', 0xd8553a), 1.4, 6.2], p4: [SP.man('百姓', 0x9ab890, { acc: ['strawHat'] }), -7, 6],
    ls: [SP.monk('游方老僧', 0x8a7a6a, { face: F.old, prop: 'tray', acc: [['beads'], ['monkCap', 0x6a5a4a]] }), -14, 10], gy: [SP.gy(), 0, 0, { vis: 0 }], hs: [SP.horse({ n: '白马', bio: '唐太宗赐给唐僧的白马。走到鹰愁涧，被小白龙一口吞了。' }), -11, 9.5, { vis: 0, ry: -1.4 }],
  },
  beats: [
    [6, '唐太宗在长安化生寺开水陆大会，选得玄奘法师登坛，讲经说法。', { ts: { pose: 'talk', face: 0 }, tz: { pose: 'pray', face: 'ts' }, g0: { pose: 'pray', face: 'ts' }, g1: { pose: 'pray', face: 'ts' }, ...all(BX, { pose: 'pray', face: 'ts' }) }],
    [6, '观音化作疥癞游僧，捧着锦斓袈裟、九环锡杖沿街叫卖，要价七千两。', { ls: { to: [-6.5, 8], pose: 'give', face: 'tz' }, p4: { pose: 'point', face: 'ls' }, p1: { pose: 'laugh', face: 'ls' } }],
    [5, '“有缘的，分文不取。”袈裟、锡杖都送给了玄奘。', { ls: { to: [-2.6, 4.6], pose: 'give', face: 'ts' }, tz: { pose: 'talk', face: 'ls' } }],
    [6, '老僧摇身现出观音真身，踏云而起，留下一张颂子：西方有妙文，程途十万八千里。', { ls: { morph: 'gy' }, gy: { pose: 'cast', y: 3 }, ...all(BX, { pose: 'bow', face: 'ls' }), tz: { pose: 'bow', face: 'ls' } }],
    [6, '玄奘愿往西天拜佛求经。太宗与他结为兄弟，赐号“唐僧”，亲自把盏相送。', { gy: { to: [-10, -4], y: 12, mp: 'fly', sc: 0, mv: 1 }, ts: { to: [-2.4, 5], y: 0, face: 'tz' }, tz: { to: [.4, 5.6], pose: 'give', face: 'ts' } }],
    [7, '唐僧牵了白马，出长安西门，踏上十万八千里取经路。', { ts: { to: [-10.5, 8.2] }, hs: { vis: 1, to: [-13.5, 9.6], mv: 1 }, tz: { pose: 'point', face: 'ts' }, ...all(BX, { pose: 'cheer', face: 'ts' }), g0: { pose: 'bow', face: 'ts' } }],
  ],
  tick(P, bi, u, t) { P.sm.forEach((m, i) => { m.rotation.y = t * .5 + i; }); },
});

// 11 五行山
place({
  id: 'wxs', name: '五行山', ...gp(1), cam: [28, 18, 0],
  build(B, P) {
    const o = { k: 'rock', base: 0xe2ddd0, mid: 0xb0bcb8, top: 0x7a9a8a, pines: 1, moss: 6 };
    [[-8.4, 13, 2.9], [-4.3, 18, 3.2], [0, 22, 3.6], [4.3, 17, 3.2], [8.4, 11, 2.9]].forEach(([x, h, r], i) => peakOne(B, x, -.5, -7.5 - Math.abs(x) * .12, h, r, 60 + i, o));
    peakOne(B, 0, -.5, -3.4, 6.4, 3.4, 71, Object.assign({}, o, { pines: 0 })); peak(B, -14, -9, 16, 5, 72, { n: 2 }); peak(B, 14, -10, 14, 5, 73, { n: 2 });
    for (const s of [0, 1]) O(P, 'rk' + s, dyn(g => g.add(new THREE.SphereGeometry(2.1, 12, 8, s ? -R90 : R90, PI), 0xc9cdc4, 0, TR(0, 0, 0, 1, .85, 1)), 'wash'), 0, .2, 1.6);
    O(P, 'seal', dyn(g => { g.b(.7, 1.5, .05, 0xf2c94a, 0, 0, 0); for (let k = 0; k < 6; k++) g.b(.3, .1, .06, 0xb8322a, 0, .55 - k * .22, 0); }, 'glow'), 0, 6.9, -2.2);
    for (const [x, z] of [[-6, 4], [7, 7], [-10, 8], [11, 2]]) rock(B, x, z, .9, x + 20); pine(B, -11, 0, 3, 1.3, 5); pine(B, 12, 0, 6, 1.1, 6); tree(B, -8, 9, 1, 0xa8c49a);
  },
  cast: {
    wk: [SP.wkE({ n: '孙悟空', robe: 0xb3703a, belt: 0, face: F.wk }), 0, 3.5, { y: -.75, pose: 'tied' }], w2: [SP.wk(), 0, 0, { vis: 0 }],
    ts: [SP.ts(), 13, 8], hs: [SP.horse({ n: '白马', bio: '唐太宗赐给唐僧的白马。' }), 15, 9.5, { ry: -1.4 }], lb: [SP.man('刘伯钦', 0x8a6a4a, { acc: ['hair', 'bun', ['skirt']], prop: 'trident', face: X(F.man, { mustache: 1 }) }), 11.5, 10],
  },
  beats: [
    [6, '悟空大闹天宫，被如来翻掌压在五行山下，饥餐铁丸，渴饮铜汁，一压五百年。'],
    [6, '唐僧西行路过，忽听山脚下有人喊声如雷：“师父，你怎么此时才来！”', { ts: { to: [4, 5], face: 'wk' }, hs: { to: [7.5, 7.5] }, lb: { to: [6, 8.4], face: 'wk' }, wk: { pose: 'point', face: 'ts' } }],
    [6, '唐僧攀上山顶，朝西拜了几拜，揭下如来那张六字真言的金字压帖。', { ts: { to: [0, -3], y: 5.9, pose: 'pray', face: 3.14, mv: .7 }, wk: { pose: 'cheer' } }],
    [6, '师徒退开六七里，只听一声巨响，真个是地裂山崩——悟空赤条条跳了出来。', { ts: { to: [7, 5.6], y: 0, mv: .45, pose: 'cower' }, lb: { pose: 'cower' }, wk: { y: 0, to: [1.5, 4.5], pose: 'cheer', mp: 'tumble', mv: .9 } }],
    [6, '他朝唐僧拜了四拜，认作师父，取名“孙行者”，牵马挑担，随师西去。', { wk: { to: [4.6, 5], pose: 'kneel', face: 'ts' }, ts: { pose: 'talk', face: 'wk' }, lb: { pose: 'bow', face: 'ts' } }],
    [6, '不久观音传下紧箍咒：悟空戴上一顶嵌金花帽，从此头上多了一道金箍。', { wk: { morph: 'w2', face: 0 }, w2: { pose: 'hurt' }, ts: { pose: 'pray', face: 'wk' } }],
    [4, '金箍在顶，心猿归正。师徒二人这才真正上路。', { w2: { pose: 'bow', face: 'ts' }, ts: { pose: 'talk' } }],
  ],
  tick(P, bi, u, t) { const k = bi < 3 ? 0 : bi === 3 ? ease(clamp(u * 2.2)) : 1; P.o.rk0.position.set(-k * 3.4, .2 - k * .5, 1.6 - k); P.o.rk1.position.set(k * 3.4 - .0, .2 - k * .5, 1.6 - k * 1.5); P.o.rk0.rotation.z = k * .9; P.o.rk1.rotation.z = -k * .9; const s = P.o.seal; const f = bi === 2 ? clamp((u - .7) / .3) : bi > 2 ? 1 : 0; s.visible = f < 1; s.position.y = 6.9 + f * 14; s.rotation.y = f * 9 + Math.sin(t * 3) * .1; },
});

// 12 鹰愁涧
RIVERS.push({ x: gp(2).x, z0: gp(2).z - 6, z1: 170, w: 3.4, d: -3 });
place({
  id: 'ycj', name: '鹰愁涧', ...gp(2), cam: [28, 20, 0],
  build(B, P) {
    peak(B, -9, -12, 24, 6.5, 81, { n: 3 }); peak(B, 8, -13, 19, 6, 82, { n: 2 });
    const wf = O(P, 'fall', new Mesh(new THREE.PlaneGeometry(3, 9), fallMat), -.5, 3.4, -7.6); wf.rotation.x = -.3;
    for (let k = 0; k < 12; k++) { const s = k % 2 ? 1 : -1; rock(B, s * (4.6 + (k % 3) * .5), -5 + k * 1.3, 1 + (k % 3) * .35, k + 40, 0xc4c8c0); }
    pine(B, -7, 0, 2, 1.4, 21); pine(B, 12, 0, -3, 1.2, 22); pine(B, -12, 0, 7, 1.1, 23);
    hall(B, 12.5, -6, 3.4, 2.6, 2.4, { wall: 0xd8c8a8, roof: 0x76858e, ry: -.4 });
  },
  cast: {
    ts: [SP.ts(), 9, 3.4], wk: [SP.wk(), 6.6, 4.6], hs: [SP.horse({ n: '白马', bio: '唐太宗赐给唐僧的白马，在鹰愁涧被小白龙一口吞了。' }), 10.5, 6, { ry: -1.2 }],
    xb: [{ n: '小白龙', kind: 'd', robe: 0xf7f8f6, fin: 0x8ac0c8, face: { eye: 'dot', brow: 'angry', mouth: 'fang', blush: 1 }, acc: [['dragonHead', 0xf7f8f6]], sc: 1.15 }, 0, 4, { vis: 0, y: -4 }],
    bm: [SP.horse(), 0, 0, { vis: 0 }], gy: [SP.gy(), -9, -3, { vis: 0, y: 10 }],
  },
  beats: [
    [5, '蛇盘山鹰愁涧，涧水清得连鹰飞过都愁照见自己的影子。师徒正在涧边观看。', { ts: { face: -1.5 }, wk: { face: -1.5 } }],
    [5, '“哗喇”一声，涧里钻出一条白龙，推波掀浪，一口把白马连鞍辔吞了下去。', { xb: { vis: 1, y: .4, to: [7.5, 5.6], mp: 'fight', pose: 'fight', mv: .7 }, hs: { sc: 0, mv: 1 }, ts: { to: [12.5, 2], mp: 'run', pose: 'cower' }, wk: { to: [9.6, 2.6], mp: 'run' } }],
    [6, '悟空大怒，在涧上与白龙斗了几个回合；那龙力怯，钻回水底，再不出头。', { wk: { to: [5.6, 4.4], pose: 'fight', face: 'xb' }, xb: { to: [.5, 4.4], pose: 'fight', face: 'wk', ry: 1.57 }, hs: { vis: 0 } }],
    [6, '观音赶到：这是西海龙王的三太子，正是菩萨特意留在这里，给取经人做个脚力的。', { gy: { vis: 1, to: [-5, 2.4], y: 2.4, mp: 'fly', pose: 'talk', face: 'xb' }, xb: { to: [3.4, 6.4], pose: 'bow', y: 0 }, wk: { pose: 'idle', face: 'gy' } }],
    [6, '菩萨摘了他项下明珠，杨柳枝蘸甘露一拂，吹口仙气——小白龙变作一匹白马。', { gy: { pose: 'cast' }, xb: { morph: 'bm' } }],
    [6, '悟空牵过白龙马，请师父上马。师徒二人别了菩萨，继续西行。', { bm: { to: [8, 5.6] }, ts: { to: [10.4, 4.4], face: 'bm' }, gy: { to: [-10, -3], y: 11, mp: 'fly', sc: 0, mv: 1 }, wk: { to: [5.6, 6.6], pose: 'cheer' } }],
  ],
});

// 13 黑风山
place({
  id: 'hfs', name: '黑风山', ...gp(3), cam: [28, 18, 0], tint: 0xc4c8bc, ta: .5,
  build(B, P) {
    const o = { base: 0xd0d2ca, mid: 0x8f9c98, top: 0x4f6a5c };
    peak(B, 1, -13, 27, 9, 91, Object.assign({ n: 3, pines: 6 }, o)); peak(B, -13, -8, 15, 5, 92, Object.assign({ n: 2 }, o)); peak(B, 13, -10, 17, 5, 93, Object.assign({ n: 2 }, o));
    cave(B, 1, -5.6, 1, 0x9aa09a); pine(B, -5, 0, -3, 1.5, 31); pine(B, 7, 0, -4, 1.3, 32); pine(B, 12, 0, 4, 1.2, 33);
    hall(B, -11, 2, 4.4, 3.4, 3, { wall: 0xd8b890, roof: 0x5f6f6a, ry: .7 }); P.fl = [flame(P.group, -11, 4.5, 2, 1.6), flame(P.group, -9.6, 2.4, 3.4, 1.1), flame(P.group, -12.4, 3, 1, 1.2)];
    O(P, 'ks', dyn(g => { g.b(.9, .4, .7, 0xc63a2c, 0, 0, 0); g.b(.94, .1, .74, GOLD, 0, 0, 0); }, 'plain'), 0, 0, 0);
    for (const [x, z] of [[-4, 6], [5, 8], [9, -1]]) rock(B, x, z, .8, x + 60, 0xb8bcb4);
  },
  cast: {
    hb: [SP.hxB(), 1, -2.2], hx: [SP.hx(), 0, 0, { vis: 0 }], wk: [SP.wk(), 13, 9], jc: [SP.monk('金池长老', 0x8a5a3a, { face: F.old, acc: [['beads'], ['monkCap', 0xb8862a], ['beardLong', 0xf2f0ea, .6]], prop: 'cane' }), -7, 5],
    gy: [SP.gy(), 13, 0, { vis: 0, y: 9 }], i0: [SP.imp(0), 5, -2.4, { wander: 1.6 }], i1: [SP.imp(1), -3.4, -2, { wander: 1.6 }],
  },
  beats: [
    [6, '观音禅院的金池长老贪图锦斓袈裟，夜里放火要烧死唐僧，反把自家禅院烧成白地。', { jc: { pose: 'cower', face: 0 } }],
    [5, '火光惊动了黑风山的大黑熊。他赶来趁火打劫，把袈裟卷了就跑。', { hb: { to: [-8, 4.4], mp: 'run', pose: 'cheer', face: 0 }, jc: { to: [-5, 8], mp: 'run', pose: 'cower' } }],
    [5, '回到黑风洞前，大黑熊抱着袈裟哈哈大笑。', { hb: { to: [-.6, 1], mp: 'run', pose: 'laugh', face: 0 } }],
    [5, '他摇身一变，化作一条黑汉：头戴铁盔，身穿乌金甲，手执黑缨枪——这便是黑熊精。', { hb: { morph: 'hx', face: 0 }, hx: { pose: 'laugh' } }],
    [7, '悟空寻上门来讨袈裟。两个在洞前从清早杀到红日当午，不分胜负。', { wk: { to: [3.8, 3], mp: 'run', pose: 'fight', face: 'hx' }, hx: { to: [-2, 3], pose: 'fight', face: 'wk' } }],
    [6, '观音来助：菩萨变作妖道凌虚子，悟空变成一粒仙丹，哄黑熊精一口吞下。', { gy: { vis: 1, to: [1.4, 3.6], y: 0, mp: 'fly', pose: 'give', face: 'hx' }, wk: { sc: .12, to: [.2, 3.3], y: 1.6, mv: .6 }, hx: { pose: 'eat', face: 'gy' } }],
    [6, '悟空在肚里现了本相，乱打乱踢；菩萨趁势把禁箍抛在他头上，念起咒来。', { wk: { vis: 0 }, hx: { pose: 'hurt' }, gy: { pose: 'cast' } }],
    [6, '黑熊精痛得满地打滚，现了原形——仍是一只大黑熊。他伏地皈依，随菩萨去做了守山大神。', { hx: { morph: 'hb', face: 'gy' }, hb: { pose: 'kneel' }, wk: { vis: 1, sc: 1, y0: 0, at: [5.4, 4.6], pose: 'cheer' } }],
  ],
  tick(P, bi, u, t) { P.fl.forEach(m => { m.visible = bi <= 1; m.userData.k = bi === 0 ? 1 : 1 - u * .6; }); const k = P.o.ks, a = P.a.hb; k.visible = bi >= 1 && bi <= 2 && (bi > 1 || u > .7); k.position.set(a.x, 3.3 + Math.abs(Math.sin(t * 6)) * .3, a.z + .9); const h = P.a.hx; if (h.propR) h.propR.visible = bi < 6; },
});

// 14 广寒宫
place({
  id: 'ghg', name: '广寒宫', x: 62, z: -102, y: 72, sky: 1, r: 13, cam: [27, 14, 0],
  build(B, P) {
    cloudDeck(B, 15, { col: 0xf4f6f8 });
    const moon = O(P, 'moon', dyn(g => { g.c(15, 15, .3, 0xfbf3cf, 0, 0, 0, { r: [R90, 0, 0], seg: 40 }); g.c(13.6, 13.6, .34, 0xfdf8e0, 0, 0, 0, { r: [R90, 0, 0], seg: 40 }); for (const [x, y, r] of [[-4, 3, 2.2], [3, -2, 3], [5, 5, 1.4], [-6, -5, 1.8]]) g.c(r, r, .38, 0xf3e8bc, x, y, 0, { r: [R90, 0, 0], seg: 16 }); }, 'glow'), 0, 9, -17); moon.castShadow = false;
    hall(B, -1, -7, 10, 5, 4.6, { wall: 0xeaf0f4, roof: 0x8fa8c8, col: 0x9ab0c8, beam: 0xc8d4e0, tiers: 2, door: 0x6a8aa8, ball: 0xf7f5f0 });
    B.put(tub([[8, 0, -1], [8.4, 2, -1.2], [7.8, 4, -.8], [8.3, 5.4, -1]], .45, 6), 'bark', 0x9a8468); for (let k = 0; k < 7; k++) { const a = k * .9; B.sph(2 - (k % 3) * .3, k % 2 ? 0xc8c88a : 0xb4bc7a, 8 + Math.sin(a) * 2, 6.2 + (k % 3) * .8, -1 + Math.cos(a) * 1.6, { k: 'leaf', s: [1, .75, 1] }); } for (let k = 0; k < 12; k++) B.sph(.16, 0xf2c94a, 8 + Math.sin(k * 2.4) * 3, 5.6 + (k % 4) * .8, .4 + Math.cos(k * 1.3) * 1.2, { w: 5, h: 4 });
    B.cyl(.6, .45, .7, 0xdfe6ea, -6, 0, 3, { k: 'stone' });
    cloudlet(B, -13, 3, 5, 1.2, 21); cloudlet(B, 13, 6, -5, 1.4, 22);
  },
  cast: {
    ce: [SP.fairy(2, { n: '嫦娥', robe: 0xf2f4f8, acc: ['phoenix', ['ribbon', 0xb8d4e8]] }), 0, 2.6, { pose: 'dance' }],
    yt: [{ n: '玉兔', robe: 0xf7f5f0, skin: 0xf7f5f0, tile: TL.fur, collar: 0, face: F.pet({ eye: 'dot' }), acc: ['rabbitEars', ['bushTail', 0xf7f5f0]], prop: 'pestle', sc: .62 }, -5.2, 3.4, { pose: 'chop', ry: .5 }],
    wg: [SP.man('吴刚', 0x8a9a7a, { prop: 'axe', face: X(F.man, { mustache: 1 }) }), 6, 1, { pose: 'chop', ry: 1.2 }],
    tp: [{ n: '天蓬元帅', robe: 0x6f8fb8, tile: TL.armor, face: X(F.man, { blush: 1, mouth: 'grin' }), acc: ['helm', 'pads', ['cape', 0xb8423a]], prop: 'rake', sc: 1.15, belt: GOLD }, 13, 9],
    t0: [SP.tb(0, { n: '纠察灵官' }), 14, 7, { vis: 0 }], t1: [SP.tb(1, { n: '纠察灵官' }), 14, 10, { vis: 0 }],
    pig: [{ n: '小猪', kind: 'q', robe: 0xf2c0b4, tile: TL.wash, face: { eye: 'dot', mouth: 'smile', blush: 1, my: .76 }, acc: [['pigEars', 0xf0b0a4], ['pigTail', 0xf2c0b4]], sc: .7, hoof: 0x6a4a42 }, 0, 0, { vis: 0 }],
  },
  beats: [
    [6, '月宫清冷。嫦娥舒袖起舞，玉兔捣着玄霜仙药，吴刚伐着那棵随砍随合的桂树。'],
    [6, '蟠桃会上，掌管天河的天蓬元帅喝得大醉，撞进广寒宫，扯住嫦娥要她陪歇。', { tp: { to: [2.6, 3.2], pose: 'dance', face: 'ce' }, ce: { to: [-1.6, 2.2], pose: 'cower', face: 'tp' } }],
    [6, '纠察灵官赶来拿住，奏上玉帝。依律该处斩，亏太白金星说情，改打二千锤。', { t0: { vis: 1, to: [4.6, 4.6], mp: 'run', pose: 'fight', face: 'tp' }, t1: { vis: 1, to: [2.2, 5.6], mp: 'run', pose: 'fight', face: 'tp' }, tp: { pose: 'kneel', face: 0 }, ce: { to: [-3.4, 1.4] } }],
    [6, '天蓬被贬下凡尘，一灵真性错投了母猪胎，生成一副猪头猪脑的模样。', { tp: { morph: 'pig', face: 0 }, pig: { pose: 'hurt' }, t0: { pose: 'laugh' }, t1: { pose: 'laugh' } }],
    [6, '这便是后来福陵山云栈洞的猪刚鬣——高老庄上的猪八戒。', { pig: { to: [12, 10], y: -5, sc: .3, mp: 'run', mv: 1 }, t0: { to: [11, 6] }, t1: { to: [12, 8] }, ce: { to: [0, 2.6], pose: 'dance' } }],
  ],
  tick(P, bi) { const a = P.a.tp; if (a.propR) a.propR.visible = bi !== 1; },
});

// 15 高老庄
place({
  id: 'glz', name: '高老庄', ...gp(4), cam: [28, 19, 0],
  build(B, P) {
    hall(B, -2, -8, 9, 4.4, 3.8, { wall: 0xeadfc8, roof: 0x6a767a, col: 0x8a5a3a, beam: 0x6a5a4a }); hall(B, 8, -5, 4.6, 3.6, 3.2, { wall: 0xeadfc8, roof: 0x6a767a, col: 0x8a5a3a, tiers: 2, ry: -.35 });
    hut(B, -11, -3, 1.1, .5); hut(B, 13, 4, 1, -.6);
    for (let k = 0; k < 9; k++) { B.box(.14, 1.2, .14, 0x8a6a42, -14 + k * 1.2, 0, 10.5); } B.box(10, .1, .1, 0x8a6a42, -9.2, .9, 10.5); B.box(10, .1, .1, 0x8a6a42, -9.2, .5, 10.5);
    B.cone(1.5, 2.4, 0xd9c489, -13, 0, 4, { k: 'leaf' }); B.cone(1.2, 2, 0xd9c489, -11, 0, 6.5, { k: 'leaf' });
    tree(B, 4, -9, 1.4, 0x9ac08a, 'willow'); tree(B, -7, -9, 1.2, 0xa8c49a); tree(B, 14, -3, 1.2, 0xf0b4b8, 'peach'); tree(B, -15, 0, 1.1, 0xa8c49a);
    B.cyl(.8, .8, .7, 0xc9c2b4, 11, 0, 9, { k: 'stone' }); B.box(.1, 1.4, .1, 0x6a4a36, 10.3, 0, 9); B.box(.1, 1.4, .1, 0x6a4a36, 11.7, 0, 9); B.box(1.6, .1, .1, 0x6a4a36, 11, 1.4, 9);
    O(P, 'wind', mkSmoke(0x8a8a86), 12, 0, 8);
  },
  cast: {
    gt: [SP.old('高太公', 0x8a6a9a, { acc: [['oldBun'], ['beardLong', 0xf2f0ea, .6], ['monkCap', 0x5a4a6a]] }), -3, 4], cl: [SP.lady('高翠兰', 0xe89aa8), 8, -1.6, { pose: 'hurt' }], cf: [SP.lady('高翠兰', 0xe89aa8, { bio: '这是孙悟空变的假翠兰，专等猪刚鬣上钩。' }), 0, 0, { vis: 0 }],
    zd: [SP.man('庄丁', 0x8fa8c8, { acc: ['strawHat'] }), -6, 6.4], wk: [SP.wk(), -12, 8], ts: [SP.ts(), -14, 9], hs: [SP.horse(), -12.8, 10.8, { ry: 1.3 }],
    bj: [SP.bj(), 15, 9, { vis: 0 }],
  },
  beats: [
    [6, '高老庄的高太公三年前招了个上门女婿，起初勤快能干，后来却变成个长嘴大耳的呆子。', { gt: { pose: 'talk', face: 'ts' }, ts: { to: [-7.4, 4.6], face: 'gt' }, wk: { to: [-5.4, 6.6], face: 'gt' }, hs: { to: [-11, 9] }, zd: { to: [-9.6, 7.6] } }],
    [5, '那妖怪云来雾去，把翠兰小姐关在后宅半年不得见人。悟空笑道：“这妖怪我拿定了！”', { wk: { pose: 'laugh' }, gt: { pose: 'bow', face: 'wk' } }],
    [5, '悟空打开后宅救出小姐，自己留在房里。', { cl: { to: [-4.6, 2.4], mp: 'run', pose: 'idle', face: 'gt' }, wk: { to: [6.4, 1.4], mv: .7, face: 0 } }],
    [4, '他摇身一变，变得与翠兰一般模样，坐等那妖精。', { wk: { morph: 'cf', face: 0 }, cf: { pose: 'sit' } }],
    [6, '一阵狂风，飞沙走石——猪刚鬣回来了，进门就要搂“娘子”。', { bj: { vis: 1, to: [9, 2], face: 'cf' }, cf: { pose: 'idle', face: 'bj' } }],
    [6, '“娘子”现出原身，正是孙悟空！那怪慌忙取出九齿钉耙，两个从二更直斗到天明。', { cf: { morph: 'wk', face: 'bj' }, wk: { pose: 'fight', face: 'bj' }, bj: { to: [10.4, 3.4], pose: 'fight', face: 'wk' } }],
    [6, '听说是保唐僧西天取经的，那怪丢了钉耙就拜：“我受观音菩萨劝善，在此等候师父多时了！”', { bj: { pose: 'kneel', face: 'wk' }, wk: { pose: 'laugh', face: 'bj' } }],
    [6, '唐僧给他起个别名叫“八戒”。高太公欢天喜地，送师徒三人上路。', { bj: { to: [-4, 6.6], pose: 'bow', face: 'ts' }, wk: { to: [-2, 8] }, ts: { pose: 'talk', face: 'bj' }, gt: { pose: 'cheer' }, cl: { pose: 'cheer' } }],
  ],
  tick(P, bi, u, t) { const w = P.o.wind; w.visible = bi === 4 && u < .8; w.position.set(P.a.bj.x + 1, 0, P.a.bj.z + .5); w.rotation.y = t * 7; w.scale.setScalar(.8); const b = P.a.bj; if (b.propR) b.propR.visible = bi >= 5 && bi < 7; },
});

// 16 黄风岭
place({
  id: 'hfl', name: '黄风岭', ...gp(5), cam: [28, 18, 0], tint: 0xe8d8a4, ta: .8,
  build(B, P) {
    const o = { base: 0xeee2bc, mid: 0xd4c08a, top: 0xa89a62 };
    peak(B, -6, -12, 22, 7, 101, Object.assign({ n: 3 }, o)); peak(B, 8, -11, 17, 6, 102, Object.assign({ n: 2 }, o)); peak(B, 15, -3, 11, 4, 103, Object.assign({ n: 1 }, o));
    cave(B, 0, -5.6, 1, 0xd4c8a0); tree(B, -9, 2, 1.2, 0, 'dead'); tree(B, 11, 5, 1, 0, 'dead'); tree(B, 6, -4, .9, 0, 'dead');
    for (const [x, z] of [[-5, 5], [4, 8], [-11, 8], [9, 0], [-13, -2]]) rock(B, x, z, .9, x + 80, 0xd9cfa8);
    const w = O(P, 'wind', dyn(g => { for (let k = 0; k < 16; k++) { const a = k / 16 * TAU, r = 2 + (k % 4) * 1.6, y = .6 + (k % 5) * 1.1; g.b(2.6, .12, .3, k % 2 ? 0xe8d28a : 0xd4b45a, Math.sin(a) * r, y, Math.cos(a) * r, { r: [0, a + R90, .15] }); } }, 'glow'), 2, 0, 3); w.castShadow = false;
  },
  cast: {
    hf: [{ n: '黄风怪', robe: 0xb8862a, tile: TL.armor, face: F.fur('#d4ac50', '#f2e2b0'), furc: 0xd4ac50, acc: [['ratEars', 0xd4ac50], ['ironHelm', 0x8a6a2a], ['bushTail', 0xd4ac50, 0x6a4a2a]], prop: 'trident', sc: 1.3 }, 0, -2.6],
    hb: [{ n: '黄毛貂鼠', kind: 'q', robe: 0xd4ac50, face: F.pet({ mouth: 'fang' }), acc: [['ratEars', 0xd4ac50], ['bushTail', 0xd4ac50, 0x6a4a2a]], sc: .75, hs: .8 }, 0, 0, { vis: 0 }],
    hu: [{ n: '虎先锋', robe: 0xffffff, tile: TL.tiger, face: F.fur('#e6a63c', '#f6ecd0', { stripes: 1, wang: 1 }), furc: 0xe6a63c, acc: [['roundEars', 0xe6a63c], ['thinTail', 0xe6a63c]], prop: 'dao', prop2: 'dao', sc: 1.2 }, -3.6, -.6],
    wk: [SP.wk(), 9, 6], bj: [SP.bj(), 11.4, 7], ts: [SP.ts(), 12.4, 9.4], hs: [SP.horse(), 13.4, 10.6, { ry: -1.3 }], lj: [SP.ljps(), 14, 2, { vis: 0, y: 9 }], i0: [SP.imp(2), 4, -3, { wander: 1.5 }],
  },
  beats: [
    [5, '黄风岭上狂风骤起，乱石丛中跳出一只斑斓猛虎——黄风怪手下的虎先锋。', { hu: { to: [8, 7.4], mp: 'run', pose: 'fight', face: 'ts' }, ts: { pose: 'cower' } }],
    [5, '他使个“金蝉脱壳”计，趁悟空八戒扑空，化阵狂风把唐僧摄进了黄风洞。', { hu: { to: [-3.6, -.6], mp: 'run' }, ts: { to: [-1.6, -3.4], mp: 'tumble', pose: 'tied', mv: .9 }, wk: { to: [8, 6.6], pose: 'fight' }, bj: { to: [10, 8], pose: 'fight' } }],
    [6, '八戒一钯筑死了虎先锋；黄风怪提着三股钢叉出洞，与悟空斗了三十回合。', { bj: { to: [-5.6, 3], mp: 'run', pose: 'fight', face: 'hu' }, hu: { to: [-7.6, 2.4], pose: 'lie', mv: .6 }, hf: { to: [-.6, 3], pose: 'fight', face: 'wk' }, wk: { to: [4.4, 3], mp: 'run', pose: 'fight', face: 'hf' } }],
    [6, '那怪朝巽地上张口呼地一吹，一阵“三昧神风”刮得天昏地暗，悟空火眼金睛酸痛难睁。', { hf: { pose: 'cast' }, wk: { pose: 'cower' }, bj: { pose: 'cower' } }],
    [6, '悟空请来小须弥山灵吉菩萨。菩萨把飞龙宝杖一丢，化作八爪金龙抓住了妖怪。', { lj: { vis: 1, to: [5.6, 1], y: 2.6, mp: 'fly', pose: 'cast', face: 'hf' }, hf: { pose: 'hurt' }, wk: { pose: 'idle', face: 'hf' }, bj: { pose: 'idle' } }],
    [6, '黄风怪现出原形——原来是灵山脚下偷吃琉璃盏清油的黄毛貂鼠。', { hf: { morph: 'hb', face: 0 }, hb: { pose: 'hurt' } }],
    [5, '菩萨带貂鼠去见如来。悟空八戒打进洞里，救出了师父。', { lj: { to: [14, -2], y: 10, mp: 'fly', sc: 0, mv: 1 }, hb: { to: [13, -1], y: 9, sc: 0, mv: 1 }, ts: { to: [2.6, 4.4], pose: 'idle' }, wk: { to: [5, 5], pose: 'cheer' }, bj: { to: [0, 5.6], pose: 'cheer' } }],
  ],
  tick(P, bi, u, t) { const w = P.o.wind; w.visible = bi === 3 || (bi === 1 && u < .8); w.rotation.y = -t * 5; w.scale.setScalar(bi === 3 ? 1.5 : .8); if (bi === 1) w.position.set(P.a.ts.x, 0, P.a.ts.z); else w.position.set(2.4, 0, 3); },
});
