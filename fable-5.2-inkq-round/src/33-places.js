// ============ 三十二处（中下）：流沙河 → 金兜山 ============
const TEAM = (x, z, o = {}) => ({ ts: [SP.ts(), x, z, o.ts], wk: [SP.wk(), x - 2.1, z + 1.4, o.wk], bj: [SP.bj(), x + 1.9, z + 1.5, o.bj], ...(o.noss ? {} : { ss: [SP.ss(), x + 1.3, z - 1.5, o.ss] }), ...(o.nohs ? {} : { hs: [SP.horse(), x + 3.3, z - .5, Object.assign({ ry: -1.3 }, o.hs)] }) });
const teamTo = (x, z, d = {}, ks = ['ts', 'wk', 'bj', 'ss', 'hs']) => { const off = { ts: [0, 0], wk: [-2.1, 1.4], bj: [1.9, 1.5], ss: [1.3, -1.5], hs: [3.3, -.5] }; return Object.fromEntries(ks.map(k => [k, Object.assign({ to: [x + off[k][0], z + off[k][1]] }, d)])); };
const rainMesh = () => { const m = dyn(g => { for (let k = 0; k < 90; k++) g.b(.03, 1.1, .03, 0x8aa0b0, (hash2(k, 1) - .5) * 22, hash2(k, 2) * 12, (hash2(k, 3) - .5) * 16, { r: [0, 0, .12] }); }, 'glow'); m.castShadow = false; return m; };
const tickRain = (m, t, on) => { m.visible = on; m.position.y = -((t * 9) % 4); };
Object.assign(BIO, {
  '镇元大仙': '万寿山五庄观的地仙之祖，号“与世同君”。他的人参果树被悟空推倒，使“袖里乾坤”擒住师徒；树被观音救活后，与悟空结为兄弟。',
  '清风': '镇元大仙最小的两个徒弟之一，一千三百二十岁。奉师命打人参果招待唐僧。', '明月': '镇元大仙的小徒弟，一千二百岁。发现果子少了，把唐僧骂了个狗血淋头。',
  '白骨精': '白虎岭上的白骨夫人，本是一堆粉骷髅成精。她三次变化——村姑、老妇、老翁——来骗唐僧，三次被悟空识破打杀。',
  '村姑': '白骨精第一次变化：一个提着青砂罐、绿瓷瓶来送斋饭的年轻女子。', '老妇人': '白骨精第二次变化：一个拄着竹杖、来寻女儿的八旬老妇。', '老翁': '白骨精第三次变化：一个数着念珠、口诵佛经的白发老公公。',
  '金角大王': '平顶山莲花洞的大魔头，原是太上老君看金炉的童子，偷了葫芦、净瓶、七星剑、芭蕉扇、幌金绳五件宝贝下界。',
  '银角大王': '平顶山莲花洞的二魔头，原是太上老君看银炉的童子。会遣山压人，最后被悟空一声叫进了紫金红葫芦。',
  '金炉童子': '太上老君看金炉的童子，就是金角大王的本相。', '银炉童子': '太上老君看银炉的童子，就是银角大王的本相。',
  '精细鬼': '莲花洞的小妖，奉命拿葫芦去装孙行者，反被悟空用“装天”的假葫芦换走了真宝贝。', '伶俐虫': '莲花洞的小妖，与精细鬼搭伴，一样被悟空骗得团团转。',
  '红孩儿': '牛魔王与铁扇公主之子，号圣婴大王，在火焰山修炼三百年，炼成三昧真火。后被观音用莲台和五个金箍收服，做了善财童子。',
  '善财童子': '红孩儿被观音收服后的名号。头颈手脚套着五个金箍，一步一拜，拜到落伽山。',
  '虎力大仙': '车迟国的大国师，本相是一只黄毛虎。与悟空赌砍头，头被叼走长不出来，现形而死。',
  '鹿力大仙': '车迟国的二国师，本相是一只白毛角鹿。赌剖腹剜心时，五脏被饿鹰抓走。',
  '羊力大仙': '车迟国的三国师，本相是一只羚羊。靠一条冷龙护身下油锅，冷龙被龙王收走，烫死在锅里。',
  '车迟国王': '车迟国的国君，因三位“国师”求来过雨，便敬道灭僧，直到三怪现了原形才醒悟。',
  '和尚': '车迟国的僧人，被罚给道士做苦工，拉车运料，日晒风吹。',
  '灵感大王': '通天河里的妖怪，本是观音莲花池中听经修成的金鱼，手里的铜锤是一枝未开的菡萏。每年要吃陈家庄一对童男童女。',
  '金鱼': '灵感大王的原形——观音菩萨莲花池里养大的金鱼，被菩萨用紫竹篮收了回去，这便是“鱼篮观音”。',
  '陈澄': '通天河边陈家庄的老者。今年轮到他家献出独女一秤金，全家哭作一团，幸得悟空八戒替身。',
  '陈关保': '陈家庄的童男。这里端坐的其实是孙悟空变的。', '一秤金': '陈家庄的童女。这里端坐的其实是猪八戒变的，只是肚子大了些。',
  '老鼋': '通天河里的老癞头鼋，水府被金鱼精占了去。妖怪被收后，它驮着师徒过河，托唐僧到西天问问自己何时能得人身。',
  '兕大王': '金兜山金兜洞的独角兕大王，本是太上老君的坐骑青牛，偷了金刚琢下界。那圈子能套万物，连金箍棒也被套走。',
  '青牛': '太上老君的坐骑。当年老君骑它出函谷关；看牛童子打盹时，它偷了金刚琢下界，成了金兜山的兕大王。',
});
const stream = (P, w, l, x, z, col = 0xcdb98a) => { const m = new Mesh(new THREE.PlaneGeometry(w, l).rotateX(-R90), keepA(new THREE.MeshBasicMaterial({ color: col, opacity: .5 }))); m.position.set(x, -1.52, z); m.renderOrder = 7; P.group.add(m); return m; };

// 17 流沙河
RIVERS.push({ x: gp(6).x, z0: 6, z1: 170, w: 6, d: -3 });
place({
  id: 'lsh', name: '流沙河', ...gp(6), cam: [30, 21, 0], tint: 0xe8dcb0, ta: .8,
  build(B, P) {
    stream(P, 16, 60, 0, 10);
    B.box(1.6, 3, .5, 0xcfd3cc, 9.5, 0, -2, { k: 'rock' }); B.box(2, .5, 1, 0xcfd3cc, 9.5, 0, -2, { k: 'rock' });
    for (let k = 0; k < 10; k++) { const s = k % 2 ? 1 : -1; tree(B, s * (7.4 + (k % 3)), -6 + k * 1.9, .8, 0xc8c08a, 'bamboo'); } for (const [x, z] of [[12, 8], [-12, 6], [-9, -4], [13, -5]]) rock(B, x, z, 1, x + 5, 0xd9cfa8);
    peak(B, -13, -12, 14, 5, 111, { n: 2, base: 0xeee2bc, mid: 0xd4c8a0 }); peak(B, 12, -13, 12, 5, 112, { n: 1, base: 0xeee2bc, mid: 0xd4c8a0 });
    O(P, 'boat', dyn(g => { g.c(2.7, 2.3, 1.5, 0xe9e2cc, 0, -.76, 0, { seg: 12 }); for (let k = 0; k < 9; k++) { const a = k / 9 * TAU; g.s(.42, 0xf4f0e2, Math.sin(a) * 2.5, -.2, Math.cos(a) * 2.5); g.s(.1, INK, Math.sin(a) * 2.86, -.14, Math.cos(a) * 2.86); } g.s(.5, 0xc8502f, 0, .2, -1.4); g.s(.32, 0xc8502f, 0, .75, -1.4); }, 'plain'), 3.4, 0, 4);
  },
  cast: { ...TEAM(10.5, 4.6, { noss: 1 }), ss: [SP.ss({ n: '沙悟净' }), 0, 4, { vis: 0, y: -3.6 }], mz: [SP.hm({ acc: ['hair', 'bun', 'pads', 'cloud'], prop2: 'gourd' }), -10, -3, { vis: 0, y: 9 }] },
  beats: [
    [5, '流沙河八百里宽，“鹅毛飘不起，芦花定底沉”。师徒立在岸边发愁。', { ts: { face: -1.57 }, wk: { face: -1.57 } }],
    [6, '河里“哗”地钻出一个妖怪：蓬松红发，项下挂着九个骷髅，手持宝杖，直扑唐僧。', { ss: { vis: 1, y: -1.9, to: [3.4, 4.2], pose: 'fight', face: 'ts', mv: .5 }, ts: { to: [13, 3], mp: 'run', pose: 'cower' } }],
    [6, '八戒抡钯下水迎战，两个在水面上斗了二十回合；那怪一见悟空举棒，又钻回了河底。', { bj: { to: [4.6, 4.4], y: -1.9, mp: 'run', pose: 'fight', face: 'ss' }, ss: { to: [.4, 4.2], pose: 'fight', face: 'bj' }, wk: { to: [7.8, 5.6], pose: 'fight', face: 'ss' } }],
    [6, '悟空去南海求援。观音命惠岸带着红葫芦来到河上，高叫：“悟净！取经人在此久矣！”', { mz: { vis: 1, to: [-4.6, 2.4], y: 2.4, mp: 'fly', pose: 'talk', face: 'ss' }, bj: { to: [8.6, 6], y: 0 }, ss: { pose: 'idle', face: 'mz' }, wk: { pose: 'idle' } }],
    [6, '那怪原是卷帘大将，早受了菩萨劝化。他急忙上岸，拜唐僧为师，起名沙和尚。', { ss: { to: [10.4, 3.6], y: 0, pose: 'kneel', face: 'ts' }, ts: { pose: 'talk', face: 'ss' } }],
    [5, '悟净取下颈上九个骷髅，按九宫结成法船，把红葫芦安在当中。', { ts: { to: [3.4, 4], face: -1.57 }, wk: { to: [4.8, 5.3] }, bj: { to: [2, 5.3] }, ss: { to: [3.4, 2.6] }, hs: { to: [5.2, 3] } }],
    [6, '师徒登上法船，飘然稳渡，不多时过了八百里流沙河。', { ts: { to: [-3.4, 4], mp: 'idle', mv: .9 }, wk: { to: [-2, 5.3], mp: 'idle', mv: .9 }, bj: { to: [-4.8, 5.3], mp: 'idle', mv: .9 }, ss: { to: [-3.4, 2.6], mp: 'idle', mv: .9 }, hs: { to: [-1.6, 3], mp: 'idle', mv: .9 } }],
    [5, '惠岸收了葫芦，骷髅化作九股阴风散去。取经的师徒四众，至此凑齐。', { ...teamTo(-11, 4.6), mz: { to: [-10, -3], y: 10, mp: 'fly', sc: 0, mv: 1 } }],
  ],
  tick(P, bi, u) { const b = P.o.boat; b.visible = bi === 5 || bi === 6; b.scale.setScalar(bi === 5 ? ease(clamp(u * 2)) : 1); b.position.x = bi === 6 ? lerp(3.4, -3.4, ease(clamp(u / .9))) : 3.4; },
});

// 18 五庄观
place({
  id: 'wzg', name: '五庄观', ...gp(7), cam: [28, 18, 0],
  build(B, P) {
    hall(B, -3, -8, 11, 5, 4.6, { wall: 0xd8ccb0, roof: 0x5f7f6a, col: 0x7a5a3a, beam: 0x4f6a5a, tiers: 2 }); gate(B, -11, 5, 4, 4.2, { ry: .9, roof: 0x5f7f6a });
    peak(B, 12, -12, 19, 6, 121, { n: 2 }); peak(B, -14, -11, 15, 5, 122, { n: 1 }); pine(B, -10, 0, -3, 1.4, 41); pine(B, 12, 0, 6, 1.2, 42); pine(B, 14, 0, -3, 1.3, 43);
    B.cyl(2.6, 2.8, .4, 0xe6e1d4, 6, 0, -1, { k: 'stone', seg: 10 });
    O(P, 'tree', dyn(g => { g.add(uvScale(tub([[0, 0, 0], [.3, 2, .1], [-.2, 4, 0], [.1, 5.6, 0]], .5, 7), 3, 2), 0x9a8468); for (let k = 0; k < 6; k++) { const a = k * 1.05; g.add(tub([[0, 3.6 + (k % 3) * .6, 0], [Math.sin(a) * 1.6, 5 + (k % 2) * .5, Math.cos(a) * 1.6], [Math.sin(a) * 3, 5.3 + (k % 3) * .4, Math.cos(a) * 3]], .16, 5), 0x9a8468); } }, 'bark'), 6, .4, -1);
    P.o.tree.add(dyn(g => { for (let k = 0; k < 9; k++) { const a = k * .7; g.s(1.7 - (k % 3) * .25, k % 2 ? 0x7fb07a : 0x93c08a, Math.sin(a) * 2.2, 6 + (k % 3) * .7, Math.cos(a) * 2.2, { s: [1, .7, 1], w: 9, h: 6 }); } }, 'leaf'), dyn(g => { for (let k = 0; k < 12; k++) { const a = k * 1.9, r = 2 + (k % 3) * .7, y = 4.6 + (k % 4) * .35; g.s(.2, 0xf6d8c4, Math.sin(a) * r, y, Math.cos(a) * r); g.s(.15, 0xf6d8c4, Math.sin(a) * r, y + .26, Math.cos(a) * r); g.s(.05, 0x5a8a4a, Math.sin(a) * r, y + .44, Math.cos(a) * r); } }, 'plain'));
    B.box(1.6, .7, 1, 0xcfd3cc, -1, 0, 0, { k: 'rock' });
  },
  cast: {
    ...TEAM(-5, 3.6, { hs: { ry: 1.2 } }), qf: [SP.kid('清风', 0x9fc0c8, { acc: ['hair', 'topknot'], prop: 'tray' }), 0, -2.6], my: [SP.kid('明月', 0xc8c0a0, { acc: ['hair', 'topknot'], prop: 'tray' }), 1.6, -3.2],
    zy: [SP.dao('镇元大仙', 0x6f8f7f, { sc: 1.2, acc: ['hair', 'topknot', ['beard3']], face: F.daoA }), 14, 8, { vis: 0 }], gy: [SP.gy(), 13, -4, { vis: 0, y: 9 }],
  },
  beats: [
    [6, '万寿山五庄观有棵人参果树：三千年一开花，三千年一结果，果子模样就像初生的婴儿。', { ts: { face: 1.2 }, wk: { face: 1.2 } }],
    [6, '镇元大仙外出，留下清风、明月招待。两个童子敲了两个果子奉上，唐僧吓得连连摆手。', { qf: { to: [-2.6, 2.6], pose: 'give', face: 'ts' }, my: { to: [-1.8, 4.6], pose: 'give', face: 'ts' }, ts: { pose: 'cower', face: 'qf' } }],
    [6, '八戒听见嘴馋，撺掇悟空。悟空偷了金击子，上树敲下三个，兄弟三人一人一个分吃了。', { wk: { to: [4.2, 1.6], pose: 'fight', face: 1.2 }, bj: { to: [1.4, 4.6], pose: 'eat' }, ss: { to: [-.4, 6], pose: 'eat' }, qf: { to: [-9, -3] }, my: { to: [-8, -4.4] } }],
    [6, '童子查出少了果子，指着唐僧秃前秃后骂个不停。悟空恼了，一棒把人参果树连根推倒。', { qf: { to: [-3.4, 1.6], pose: 'point', face: 'ts' }, my: { to: [-2, .6], pose: 'point', face: 'ts' }, ts: { pose: 'cower' }, wk: { to: [3.4, 0], pose: 'fight', face: 1.57 }, bj: { pose: 'cower' } }],
    [6, '镇元大仙赶回，一招“袖里乾坤”，把师徒四众连人带马，一袖子笼了回来。', { zy: { vis: 1, to: [1.6, 5.6], pose: 'cast', face: 'ts' }, ts: { to: [.6, 4.6], sc: .2, y: 1.7, mp: 'tumble', mv: 1 }, wk: { to: [.6, 4.6], sc: .2, y: 1.7, mp: 'tumble', mv: 1 }, bj: { to: [.6, 4.6], sc: .2, y: 1.7, mp: 'tumble', mv: 1 }, ss: { to: [.6, 4.6], sc: .2, y: 1.7, mp: 'tumble', mv: 1 }, hs: { to: [.6, 4.6], sc: .2, y: 1.7, mv: 1 } }],
    [6, '悟空遍访蓬莱三岛求方，最后请来观音。菩萨用净瓶甘露一洒，果树立时复活，枝繁叶茂。', { ...teamTo(-5, 3.6, { sc: 1, y: 0 }), zy: { to: [-.6, 2], face: 1.2 }, gy: { vis: 1, to: [9.6, 3], y: 1.6, mp: 'fly', pose: 'cast', face: -.8 } }],
    [5, '镇元大仙大喜，与悟空结为兄弟，摆下“人参果会”，人人有份。', { zy: { pose: 'laugh', face: 'wk' }, wk: { pose: 'bow', face: 'zy' }, bj: { pose: 'eat' }, ss: { pose: 'eat' }, ts: { pose: 'eat' }, qf: { to: [-2.6, 1], pose: 'give' }, my: { to: [-7, 1], pose: 'give' } }],
  ],
  tick(P, bi, u) { const k = bi < 3 ? 0 : bi === 3 ? ease(clamp((u - .5) * 3)) : bi === 5 ? 1 - ease(clamp((u - .4) * 2.5)) : bi > 5 ? 0 : 1; P.o.tree.rotation.z = -k * 1.42; },
});

// 19 白虎岭
place({
  id: 'bhl', name: '白虎岭', ...gp(8), cam: [28, 18, 0], tint: 0xdedad0, ta: .85,
  build(B, P) {
    const o = { base: 0xecebe4, mid: 0xc4c6c4, top: 0x8f9694, pines: 0 };
    peak(B, -8, -12, 21, 6.5, 131, Object.assign({ n: 3 }, o)); peak(B, 9, -12, 17, 6, 132, Object.assign({ n: 2 }, o)); peak(B, 15, -2, 9, 4, 133, Object.assign({ n: 1 }, o));
    for (const [x, z, s] of [[-12, 2, 1.3], [-5, -5, 1.1], [12, 5, 1.2], [3, -7, 1], [-14, 8, 1]]) tree(B, x, z, s, 0, 'dead');
    B.box(2.6, 1.6, 2, 0xcfd3cc, -9.6, 0, -2.6, { k: 'rock' });
    for (let k = 0; k < 14; k++) { const x = Math.sin(k * 2.3) * 12, z = Math.cos(k * 1.7) * 6 + 3; if (Math.abs(x - 4) < 4 && Math.abs(z - 3.5) < 3) continue; B.sph(.22, 0xf4f0e2, x, .18, z); B.cyl(.05, .05, .8, 0xf4f0e2, x + .4, .05, z + .1, { r: [0, k, R90] }); }
    B.tor(2.3, .06, 0xe2b23a, 5, .06, 3, { r: [R90, 0, 0] });
    for (const k of [0, 1, 2]) O(P, 'bn' + k, dyn(g => { g.s(.3, 0xf4f0e2, 0, .3, 0); for (const s of [-1, 1]) g.s(.07, INK, s * .1, .34, .25); for (let j = 0; j < 5; j++) g.c(.05, .05, .9, 0xf4f0e2, Math.sin(j * 1.3) * .5, .08, Math.cos(j * 1.3) * .5, { r: [0, j, R90] }); for (let j = 0; j < 4; j++) g.t(.2, .035, 0xf4f0e2, -.5 + j * .1, .2, -.3 - j * .16, { arc: PI }); }, 'plain'), 0, 0, 0);
    O(P, 'peach', dyn(g => { for (let k = 0; k < 3; k++) g.s(.2, 0xf4a8a0, k * .3 - .3, .2, 0); }, 'plain'), 0, 0, 0);
  },
  cast: {
    ts: [SP.ts(), 5, 3, { pose: 'sit' }], bj: [SP.bj(), 7.4, 4.6], ss: [SP.ss(), 7, 1.4], hs: [SP.horse(), 10, 2, { ry: -1.2 }], wk: [SP.wk(), 2.6, 4.6],
    bg: [{ n: '白骨精', robe: 0xe6e2ee, skin: 0xf7f5ee, face: { eye: 'hollow', mouth: 'teeth', nose: 'hole' }, acc: ['skullHair', ['cape', 0x6a4a7a]], prop: 'sword', sc: 1.25, shoe: 0xf7f5ee }, -9.6, -2.6, { y: 1.6 }],
    c1: [SP.lady('村姑', 0x9fc8a0, { acc: [['scarf', 0x5f7fa8]], prop: 'basket' }), 0, 0, { vis: 0 }], c2: [SP.oldw('老妇人', 0x8a8a9a), -13, 6, { vis: 0 }], c3: [SP.old('老翁', 0xa89a7a, { acc: [['oldBun'], ['beardLong', 0xf2f0ea, .7], ['beads']] }), -13, 3, { vis: 0 }],
  },
  beats: [
    [6, '白虎岭上有个白骨夫人，听说吃唐僧一块肉便可长生。趁悟空去南山摘桃，她动了手。', { bg: { pose: 'laugh', face: .9 }, wk: { to: [15, 9], mp: 'run' }, ts: { pose: 'sit', face: 0 } }],
    [4, '她摇身一变，变作一个花容月貌的村姑，提着一罐“斋饭”。', { bg: { morph: 'c1', face: .9, y: 0 }, c1: { clip: 1 } }],
    [6, '八戒正要接饭，悟空摘桃回来，火眼金睛认得是妖精，举棒当头就打。', { c1: { to: [2, 3.4], pose: 'give', face: 'ts', mv: .5 }, bj: { to: [3.6, 5.2], pose: 'cheer', face: 'c1' }, wk: { to: [.4, 5.6], mp: 'run', pose: 'fight', face: 'c1', mv: .95 } }],
    [6, '妖精使个“解尸法”，留下一具假尸，真身化风逃了；转眼又变作个寻女儿的老妇人。', { c1: { pose: 'lie' }, c2: { vis: 1, to: [-3, 4.6], face: 'ts', mv: .9 }, wk: { pose: 'idle', face: 'c2' }, ts: { pose: 'talk', face: 'wk' } }],
    [6, '悟空认得还是她，又是一棒。妖精再次脱壳，第三回变作个念佛的白发老翁。', { wk: { to: [-1, 5.6], mp: 'run', pose: 'fight', face: 'c2', mv: .3 }, c2: { pose: 'lie' }, c3: { vis: 1, to: [-5.6, 2.4], face: 'ts', mv: .95 } }],
    [6, '悟空叫来山神土地半空作证，第三棒打下——妖精断绝灵光，现出一堆粉骷髅，脊梁上刻着“白骨夫人”。', { wk: { to: [-3.6, 3.6], mp: 'run', pose: 'fight', face: 'c3', mv: .3 }, c3: { morph: 'bg', face: 0 }, bg: { pose: 'lie' } }],
    [6, '唐僧肉眼凡胎，只道悟空连伤三命，念起紧箍咒，写下贬书，要赶他回花果山。', { bg: { vis: 0 }, ts: { to: [3, 4], pose: 'pray', face: 'wk' }, wk: { pose: 'hurt' }, bj: { pose: 'talk', face: 'ts' } }],
    [6, '悟空含泪拜别。后来师父在宝象国被黄袍怪变成老虎，八戒才上花果山把大师兄请回。', { wk: { to: [0, 5.6], pose: 'kneel', face: 'ts' }, ts: { face: 1.6, pose: 'idle' } }],
  ],
  tick(P, bi, u, t) { const a = P.a, o = P.o; o.bn0.visible = bi >= 6; o.bn0.position.set(a.c1.x, 0, a.c1.z); o.bn1.visible = bi >= 6; o.bn1.position.set(a.c2.x, 0, a.c2.z); o.bn2.visible = bi >= 6; o.bn2.position.set(a.c3.x, 0, a.c3.z); if (bi >= 6) { a.c1.root.visible = false; a.c2.root.visible = false; } o.peach.visible = bi >= 2; o.peach.position.set(6, 0, 5.6); },
});

// 20 平顶山
place({
  id: 'pds', name: '平顶山', ...gp(9), cam: [28, 18, 0],
  build(B, P) {
    peakOne(B, 0, -1, -13, 15, 10, 141, { k: 'peak' }); B.cyl(7, 8.6, 3, 0xb9c6c2, 0, 12, -13, { k: 'rock', seg: 11 }); B.cyl(6.8, 7, .5, 0x8fb08a, 0, 15, -13, { seg: 11, k: 'ground' }); pine(B, -3, 15.4, -12, 1.2, 51); pine(B, 3, 15.4, -14, 1, 52);
    peak(B, -14, -8, 15, 5, 142, { n: 2 }); peak(B, 14, -9, 13, 5, 143, { n: 2 }); cave(B, 0, -5.4, 1); for (const s of [-1, 1]) { B.cyl(.5, .6, .5, 0xf0a8b4, s * 3.6, 0, -4); for (let k = 0; k < 6; k++) B.sph(.4, 0xf6c4cc, s * 3.6 + Math.sin(k) * .5, .7, -4 + Math.cos(k) * .5, { s: [.6, 1, .6] }); }
    pine(B, 10, 0, 2, 1.3, 53); pine(B, -11, 0, 5, 1.2, 54);
    for (const k of [0, 1, 2]) O(P, 'mt' + k, dyn(g => { const m = con(1.6, 3, 7); g.add(m, [0xb9c6c2, 0xa9bdb2, 0xc4c8c0][k], 0, TR(0, 1.5, 0)); g.s(.5, 0x4f6a5c, .2, 2.6, .2, { s: [1, .4, 1] }); }, 'rock'), 0, 0, 0);
    O(P, 'gd', dyn(g => { PROPS.gourd(g, 0xb8423a); }, 'plain'), 0, 0, 0).scale.setScalar(2);
  },
  cast: {
    jj: [SP.dem('金角大王', 0xd9a43a, { skin: 0xf2d890, acc: [['horns', GOLD], 'helm'], prop: 'sword', prop2: 'fan' }), -2, -2.2], yj: [SP.dem('银角大王', 0xb9c4cf, { skin: 0xdfe6ee, acc: [['horns', 0xdfe6ee], ['helm', 0xc9ced4]], prop: 'sword' }), 1.8, -1.4],
    wk: [SP.wk(), 10, 6], bj: [SP.bj(), -5.6, -3, { pose: 'tied' }], ts: [SP.ts(), -7.4, -1.6, { pose: 'tied' }],
    i0: [SP.imp(0, { n: '精细鬼', prop: 'gourd' }), 5, -1.6], i1: [SP.imp(2, { n: '伶俐虫', prop: 'jar' }), 6.6, -.6],
    lj: [SP.lj(), 14, 0, { vis: 0, y: 9 }], t0: [SP.kid('金炉童子', 0xe2b23a), 0, 0, { vis: 0 }], t1: [SP.kid('银炉童子', 0xc8c8d8), 0, 0, { vis: 0 }],
  },
  beats: [
    [6, '平顶山莲花洞有金角、银角两个魔头，画影图形，专等着拿唐僧。巡山的八戒先被捉了去。', { jj: { pose: 'laugh' }, yj: { pose: 'talk', face: 'jj' } }],
    [6, '银角变作跌伤腿的老道骗悟空背他，念动咒语，遣来须弥、峨眉、泰山三座大山，压住了悟空。', { yj: { to: [4.4, 3.6], pose: 'cast', face: 'wk' }, wk: { to: [8.4, 4.4], pose: 'hurt', mv: .3, clip: 1 } }],
    [6, '山神土地放出悟空。他变作老道，谎称有个“装天”的葫芦，把两个小妖的紫金红葫芦和玉净瓶骗到了手。', { yj: { to: [1.8, -1.4], face: 0 }, wk: { to: [9.4, 7], pose: 'talk', face: 'i0' }, i0: { to: [6.8, 7.4], pose: 'give', face: 'wk' }, i1: { to: [6, 9], pose: 'give', face: 'wk' } }],
    [5, '洞前，悟空把葫芦底儿朝天：“银角大王，我叫你一声，你敢答应么？”', { wk: { to: [5.8, 3], pose: 'cast', face: 'yj' }, yj: { to: [.6, 3], pose: 'talk', face: 'wk' }, i0: { pose: 'cower' }, i1: { pose: 'cower' } }],
    [5, '银角刚应一声，“嗖”地被吸进葫芦，贴上“太上老君急急如律令”的帖儿，一时三刻化为脓水。', { yj: { to: [5.4, 3.1], y: 2.9, sc: .04, mp: 'tumble', mv: .7 } }],
    [6, '金角提着七星剑来报仇，斗不过悟空，也被装进了玉净瓶。', { yj: { vis: 0 }, jj: { to: [1.4, 3], mp: 'run', pose: 'fight', face: 'wk' }, wk: { pose: 'fight', face: 'jj' } }],
    [6, '太上老君赶来讨宝贝：两个魔头原是他看金炉、银炉的童子，是菩萨借来试取经人的。', { jj: { morph: 't0', face: 0 }, t0: { pose: 'kneel' }, t1: { vis: 1, at: [4.4, 4.2], sc0: .05, sc: 1, pose: 'kneel' }, lj: { vis: 1, to: [9, 2.6], y: 1.6, mp: 'fly', pose: 'talk', face: 'wk' }, wk: { pose: 'idle', face: 'lj' } }],
    [5, '老君带着童子和五件宝贝回了兜率宫。悟空打进莲花洞，救出师父和八戒。', { lj: { to: [14, -2], y: 10, mp: 'fly', sc: 0, mv: 1 }, t0: { to: [13, -1], y: 9, sc: 0, mv: 1 }, t1: { to: [13, -1], y: 9, sc: 0, mv: 1 }, ts: { to: [-2.4, 3.6], pose: 'idle' }, bj: { to: [-4.6, 4.6], pose: 'cheer' }, wk: { to: [.6, 4.6], pose: 'cheer' } }],
  ],
  tick(P, bi, u, t) { const w = P.a.wk; for (const k of [0, 1, 2]) { const m = P.o['mt' + k], f = bi === 1 ? clamp((u - .3 - k * .15) * 5) : 0; m.visible = f > 0; m.position.set(w.x + (k - 1) * 1.5, 14 * (1 - f * f) + (k === 1 ? 1.2 : 0), w.z - .4); } const g = P.o.gd; g.visible = bi === 3 || bi === 4; g.position.set(w.x - .5, 3.3, w.z + .2); g.rotation.z = PI + Math.sin(t * 5) * .1; if (w.propR) w.propR.visible = bi !== 3 && bi !== 4 && bi !== 1; },
});

// 21 火云洞
place({
  id: 'hyd', name: '火云洞', ...gp(10), cam: [28, 18, 0], tint: 0xe0c8a8, ta: .6,
  build(B, P) {
    const o = { base: 0xe6d6c0, mid: 0xc8a888, top: 0x9a6a4a };
    peak(B, 0, -13, 23, 8, 151, Object.assign({ n: 3 }, o)); peak(B, -14, -7, 14, 5, 152, Object.assign({ n: 2 }, o)); peak(B, 14, -9, 16, 5, 153, Object.assign({ n: 2 }, o));
    cave(B, 0, -5.6, 1, 0xc8a890); pine(B, 9, 0, 1.4, 1.7, 61); pine(B, -9, 0, 3, 1.3, 62); tree(B, -12, 7, 1.1, 0, 'dead'); tree(B, 13, 6, 1, 0, 'dead');
    P.carts = []; P.fl = []; for (let k = 0; k < 5; k++) { const x = -3 + k * 1.5, z = 2.4 - Math.abs(k - 2) * .5; const c = O(P, 'ct' + k, dyn(g => { g.b(1, .6, 1.2, 0x8a5a3a, 0, .6, 0); for (const s of [-1, 1]) g.c(.36, .36, .1, 0x5a3a2a, s * .56, .36, 0, { r: [0, 0, R90] }); }, 'plain'), x, 0, z); P.carts.push(c); P.fl.push(flame(P.group, x + .3, .9, z + .8, 1.2), flame(P.group, x + 1.2, .3, z + 2.2, 1.5), flame(P.group, x + 2.4, .2, z + 3.4, 1.2)); }
    O(P, 'rain', rainMesh(), 3, 0, 3);
    O(P, 'lotus', dyn(g => { const H = { base: g }; ACC.lotus(H); }, 'wash'), 2, 0, 2.6).scale.setScalar(1.5);
    O(P, 'kn', dyn(g => { for (let k = 0; k < 10; k++) { const a = k / 10 * TAU; g.k(.12, 1.3, 0xd4dade, Math.sin(a) * .9, .9, Math.cos(a) * .9, { seg: 4, r: [Math.cos(a) * .3, 0, -Math.sin(a) * .3] }); } }, 'plain'), 2, 0, 2.6);
    O(P, 'wind', mkSmoke(0xb8a890), 0, 0, 0);
  },
  cast: {
    hk: [SP.kid('红孩儿', 0xd8553a, { acc: ['buns2', 'bib'], bio: '树上吊着的“小孩”其实是红孩儿变的，专等唐僧来救。' }), 9, 2.2, { y: 2.6, pose: 'tied' }],
    hh: [{ n: '红孩儿', robe: 0xd8553a, face: F.kidA, acc: ['buns2', 'bib'], prop: 'fspear', sc: .82, pants: 0xd8553a, collar: 0 }, 0, 0, { vis: 0 }],
    sc: [{ n: '善财童子', robe: 0xd8553a, face: F.kid, acc: ['buns2', 'bib', 'hoop', ['beads', GOLD]], sc: .82, pants: 0xd8553a, collar: GOLD, belt: GOLD }, 0, 0, { vis: 0 }],
    ...TEAM(11.5, 6.6, { noss: 1, nohs: 1 }), gy: [SP.gy(), -13, 0, { vis: 0, y: 9 }], lw: [SP.lw(), 7, -1, { vis: 0, y: 7.5 }],
  },
  beats: [
    [6, '号山枯松涧，松树梢上吊着个赤条条的小孩儿，连喊“救人”。唐僧心软，叫悟空去解下来。', { ts: { pose: 'point', face: 'hk' }, wk: { pose: 'talk', face: 'ts' } }],
    [4, '那“小孩”现出本相——牛魔王的儿子，圣婴大王红孩儿。', { hk: { morph: 'hh', y: 0, face: 0 } }],
    [5, '他弄一阵旋风，飞沙走石，把唐僧摄进了火云洞。', { hh: { to: [0, -2.2], mp: 'run', face: 0 }, ts: { to: [-2.2, -3.6], mp: 'tumble', pose: 'tied', mv: .9 } }],
    [6, '悟空八戒打上门。红孩儿推出五辆小车，捶了鼻子两拳，口喷三昧真火，烧得悟空火气攻心。', { hh: { to: [0, .6], pose: 'cast', face: 'wk' }, wk: { to: [6.4, 4.6], mp: 'run', pose: 'hurt' }, bj: { to: [10, 7], pose: 'cower' } }],
    [5, '请来四海龙王降雨，哪知龙王私雨泼不灭真火，倒像火上浇油。', { lw: { vis: 1, pose: 'cast' }, wk: { pose: 'cower' } }],
    [6, '观音借来天罡刀化作千叶莲台。红孩儿学着菩萨盘腿坐上去，莲瓣化尽，全是尖刀。', { lw: { vis: 0 }, gy: { vis: 1, to: [-6, 3], y: 1.6, mp: 'fly', pose: 'cast', face: 'hh' }, hh: { to: [2, 2.6], y: 1.1, pose: 'sit', face: 0, mv: .5 }, wk: { pose: 'idle' } }],
    [6, '菩萨又抛出金箍儿，一变作五，套住他的头颈手脚。红孩儿这才皈依，做了善财童子。', { hh: { morph: 'sc', y: 0, face: 'gy' }, sc: { pose: 'pray' }, gy: { pose: 'cast' } }],
    [5, '善财童子一步一拜，随菩萨拜到落伽山去了；悟空救出了师父。', { sc: { to: [-9, 2], pose: 'bow' }, gy: { to: [-13, 0], y: 9, mp: 'fly', sc: 0, mv: 1 }, ts: { to: [3, 4.6], pose: 'idle' }, wk: { to: [5.6, 5.6], pose: 'cheer' }, bj: { to: [8, 6], pose: 'cheer' } }],
  ],
  tick(P, bi, u, t) { const on = bi === 3 || bi === 4; P.carts.forEach(c => c.visible = on); P.fl.forEach((m, i) => { m.visible = on; m.userData.k = bi === 4 ? 1.4 : clamp(u * 3); }); tickRain(P.o.rain, t, bi === 4); P.o.lotus.visible = bi === 5 && u < .75; P.o.kn.visible = (bi === 5 && u >= .6) || (bi === 6 && u < .4); const w = P.o.wind; w.visible = bi === 2 && u < .85; w.position.set(P.a.ts.x, 0, P.a.ts.z); w.rotation.y = t * 7; },
});

// 22 车迟国
place({
  id: 'ccg', name: '车迟国', ...gp(11), cam: [30, 19, 0],
  build(B, P) {
    hall(B, -6, -9, 10, 5, 4.6, { wall: 0xb8a078, roof: 0x4f6a7a, col: 0x7a4a3a, tiers: 2 }); pagoda(B, 9, -8, 1.9, 4, { wall: 0xd9c9a8 }); wallRun(B, -16, -12, 16, -12, 2.6);
    for (let k = 0; k < 4; k++) B.box(4.4 - k * .9, .8, 3.4 - k * .7, k % 2 ? 0xb8322a : 0x8a6a42, 1, k * .8, -2.6, { k: 'wash' }); for (const s of [-1, 1]) { B.cyl(.06, .06, 3, 0x6a4a36, 1 + s * 2.6, 0, -2.6); B.box(.8, .6, .03, 0xe6c46a, 1 + s * 2.6 + .4, 2.5, -2.6, { k: 'wash' }); }
    B.cyl(1.5, 1.1, 1.2, 0x3a3a40, 9, 0, 2.6, { seg: 12 }); B.cyl(1.36, 1.36, .1, 0xb8862a, 9, 1.14, 2.6, { seg: 12 }); P.fl = [flame(P.group, 9, 0, 3.9, .7), flame(P.group, 8, 0, 3.6, .5), flame(P.group, 10, 0, 3.6, .5)];
    O(P, 'cart', dyn(g => { g.b(2.2, .5, 1.4, 0x8a6a42, 0, .8, 0); for (const s of [-1, 1]) g.c(.6, .6, .12, 0x5a3a2a, 0, .6, s * .8, { r: [R90, 0, 0] }); for (let k = 0; k < 5; k++) g.b(.6, .4, .5, 0xb8704a, -.7 + (k % 3) * .7, 1.25 + (k / 3 | 0) * .4, 0); g.b(1.6, .08, .08, 0x6a4a36, 1.8, .8, .5); g.b(1.6, .08, .08, 0x6a4a36, 1.8, .8, -.5); }, 'plain'), -9, 0, 7);
    O(P, 'rain', rainMesh(), 0, 0, 2); tree(B, 14, 4, 1.2, 0xa8c49a); tree(B, -14, 2, 1.1, 0x9ab890, 'willow');
  },
  cast: {
    hl: [SP.dao('虎力大仙', 0xd9a43a, { face: F.daoA, sc: 1.1 }), -1.4, 1], ll: [SP.dao('鹿力大仙', 0xe6e2d8, { face: F.daoA, sc: 1.1 }), -3.4, 2], yl: [SP.dao('羊力大仙', 0x9a9aa0, { face: F.daoA, sc: 1.1 }), -5.2, 1],
    hB: [{ n: '黄毛虎', bio: '虎力大仙的原形。', kind: 'q', robe: 0xffffff, tile: TL.tiger, face: F.fur('#e6a63c', '#f6ecd0', { stripes: 1, wang: 1 }), acc: [['roundEars', 0xe6a63c], ['thinTail', 0xe6a63c]], legc: 0xe6a63c, sc: 1.1 }, 0, 0, { vis: 0 }],
    lB: [{ n: '白毛角鹿', bio: '鹿力大仙的原形。', kind: 'q', robe: 0xf0ece4, face: F.pet(), acc: ['antlers', ['roundEars', 0xf0ece4]], sc: 1 }, 0, 0, { vis: 0 }],
    yB: [{ n: '羚羊', bio: '羊力大仙的原形。', kind: 'q', robe: 0xb8b0a0, face: F.pet({ goatee: 1 }), acc: ['goatHorns', ['roundEars', 0xb8b0a0]], sc: .9 }, 0, 0, { vis: 0 }],
    gw: [SP.king('车迟国王', 0xc8402f), -9, 3], ...TEAM(8, 6, { nohs: 1 }), lw: [SP.lw(), 4, -2, { vis: 0, y: 8 }],
    m0: [SP.monk('和尚', 0x9a9088), -11, 7, { pose: 'push', ry: 1.57 }], m1: [SP.monk('和尚', 0xa89a88), -11.4, 8.4, { pose: 'push', ry: 1.57 }],
  },
  beats: [
    [6, '车迟国敬道灭僧。五百个和尚被罚给道士做苦工，拉车运料，日晒风吹。', { m0: { to: [-6.6, 7], mp: 'push', pose: 'push', mv: 1 }, m1: { to: [-7, 8.4], mp: 'push', pose: 'push', mv: 1 } }],
    [6, '只因当年大旱，虎力、鹿力、羊力三位“国师”求来了雨。悟空便在金殿上与他们赌斗。', { hl: { pose: 'talk', face: 'wk' }, wk: { to: [3.4, 4.4], pose: 'talk', face: 'hl' }, m0: { pose: 'idle' }, m1: { pose: 'idle' } }],
    [7, '登坛求雨：虎力大仙令牌连响，滴雨不下。悟空金箍棒一指，风云雷电齐来，四海龙王降下甘霖。', { hl: { to: [1, -2.6], y: 3.2, pose: 'cast', face: 0, mv: .4 }, wk: { pose: 'cast', face: 0 }, lw: { vis: 1, pose: 'cast' } }],
    [6, '云梯显圣、隔板猜枚，三位国师场场皆输，恼羞成怒，要赌砍头、剖腹、下油锅。', { lw: { vis: 0 }, hl: { to: [-.6, 2.6], y: 0, pose: 'point', face: 'wk' }, ll: { pose: 'point', face: 'wk' }, yl: { pose: 'point', face: 'wk' }, wk: { pose: 'laugh', face: 'hl' } }],
    [6, '虎力大仙砍下的头，被悟空毫毛变的黄狗叼走，再也长不出来，倒地现形——一只黄毛虎。', { hl: { morph: 'hB', face: 0 }, hB: { pose: 'lie' }, gw: { pose: 'cower' } }],
    [5, '鹿力大仙剖腹，被饿鹰抓走了五脏，现出一只白毛角鹿。', { ll: { morph: 'lB', face: 0 }, lB: { pose: 'lie' } }],
    [6, '羊力大仙下油锅，护身的冷龙被龙王收去，在滚油里现出一只羚羊。', { yl: { to: [7, 2.6], mv: .5, mp: 'run' } }],
    [4, '', { yl: { morph: 'yB', face: 0 }, yB: { pose: 'lie' } }],
    [5, '国王这才醒悟，放了五百僧人，倒换关文，送唐僧师徒西去。', { gw: { to: [2, 5], pose: 'bow', face: 'ts' }, m0: { pose: 'cheer' }, m1: { pose: 'cheer' }, wk: { pose: 'cheer' } }],
  ],
  tick(P, bi, u, t) { tickRain(P.o.rain, t, bi === 2 && u > .5); P.o.cart.position.x = bi === 0 ? lerp(-9, -4.6, ease(u)) : bi > 0 ? -4.6 : -9; P.fl.forEach(m => m.userData.k = bi >= 6 && bi <= 7 ? 1.6 : .8); },
});
PL.ccg.beats[7][1] = PL.ccg.beats[6][1];

// 23 通天河
RIVERS.push({ x: gp(12).x, z0: 6, z1: 170, w: 6.5, d: -3 });
place({
  id: 'tth', name: '通天河', ...gp(12), cam: [30, 21, 0],
  build(B, P) {
    hut(B, 12, -5, 1.1, -.3); hut(B, 14.5, 1, 1, -.7); hall(B, 9, -9, 5, 3.4, 3, { wall: 0xd8c8a8, roof: 0x6a767a, ry: -.2 });
    B.box(1.5, 2.8, .5, 0xcfd3cc, 16.5, 0, 2.5, { k: 'rock', r: [0, -.9, 0] });
    B.box(3.6, .9, 2, 0xb8322a, 7.2, 0, 2.2, { k: 'wash', floor: 1 }); for (const s of [-1, 1]) { B.cyl(.3, .22, .5, 0x8a7a4a, 7.2 + s * 2.4, 0, 3.6); }
    for (let k = 0; k < 8; k++) { const s = k % 2 ? 1 : -1; tree(B, s * (8 + (k % 3) * 1.4), -7 + k * 2.4 + (s > 0 ? 6 : 0), .8, 0x9ab07a, 'bamboo'); } peak(B, -13, -12, 16, 5, 161, { n: 2 }); tree(B, -11, 2, 1.2, 0x9ac08a, 'willow'); for (const [x, z] of [[-9, 7], [-12, -3], [13, 9]]) rock(B, x, z, 1, x + 31);
    const ice = new Mesh(new THREE.PlaneGeometry(15, 44).rotateX(-R90), mask(new THREE.MeshToonMaterial({ color: 0xe8f4f8, gradientMap: gradTex, map: T.wash }), 1)); ice.position.set(0, -1.45, 8); ice.receiveShadow = true; P.group.add(ice); P.o.ice = ice;
    O(P, 'bk', dyn(g => { g.c(.5, .36, .5, 0xb9955a, 0, .25, 0); g.t(.42, .03, 0x8a6a42, 0, .5, 0, { arc: PI }); }, 'plain'), 0, 0, 0);
  },
  cast: {
    lg: [SP.dem('灵感大王', 0xd9a43a, { skin: 0xe8866a, tile: TL.scale, acc: [['crest', 0xe2b23a], 'pads'], prop: 'hammer' }), 0, 3.6, { vis: 0, y: -4.5 }],
    fb: [{ n: '金鱼', kind: 'f', robe: 0xe8662a, fin: 0xf2c04a, sc: 1.1 }, 0, 0, { vis: 0 }],
    cl: [SP.old('陈澄', 0x8a8aa0), 10.4, 5.6], k0: [SP.kid('陈关保', 0x6a9ac8), 0, 0, { vis: 0 }], k1: [SP.kid('一秤金', 0xe890a0, { fat: 1.3, acc: ['buns2', 'flower'] }), 0, 0, { vis: 0 }],
    ...TEAM(11.5, 8.6, { hs: { ry: -1.3 } }), gy: [SP.gy({ prop: 'basket' }), -10, -3, { vis: 0, y: 9 }],
    yu: [{ n: '老鼋', kind: 'q', flat: 1, robe: 0x8aa87a, tile: TL.scale, shellc: 0x6a8a5a, face: F.old, hs: .85, sc: 2.3 }, 5.4, 4.5, { vis: 0, y: -2.2 }],
  },
  beats: [
    [6, '通天河“径过八百里，亘古少人行”。河边陈家庄年年要献一对童男童女，祭那灵感大王。', { cl: { pose: 'talk', face: 'ts' }, ts: { face: 'cl' } }],
    [5, '今年轮到陈澄家。悟空、八戒自告奋勇，走上祭台。', { wk: { to: [6.4, 2.2], mv: .7, face: 0 }, bj: { to: [8, 2.2], mv: .7, face: 0 } }],
    [4, '悟空变作童男陈关保，八戒变作童女一秤金，端坐在祭盘上。', { wk: { morph: 'k0', face: 0 }, bj: { morph: 'k1', face: 0 }, k0: { pose: 'sit' }, k1: { pose: 'sit' } }],
    [6, '妖怪乘风而来，刚要先吃童女，八戒现形一钯筑去，打落两片冰盘大的鱼鳞。', { lg: { vis: 1, to: [3.6, 3.9], y: 0, pose: 'fight', face: 'k1', mv: .5 }, k1: { morph: 'bj', y: 0, face: 'lg' }, k0: { morph: 'wk', y: 0, face: 'lg' }, bj: { pose: 'fight' }, wk: { pose: 'fight' } }],
    [7, '妖怪夜里作法降雪，把通天河冻成一条冰路。唐僧心急赶路，踏冰而行，一声响亮，落入水底。', { lg: { to: [0, 3.6], y: -4.5, mv: .3 }, bj: { to: [9, 7] }, wk: { to: [7.6, 7.4] }, ts: { to: [1, 5.6], y: -1.5, mv: .7 } }],
    [6, '悟空请来观音。菩萨未及梳妆，提着紫竹篮，念动真言：“死的去，活的住。”', { ts: { y: -4.5 }, gy: { vis: 1, to: [-4, 3], y: 1.2, mp: 'fly', pose: 'cast', face: 'lg' }, lg: { y: -1.2, to: [.4, 3.6], pose: 'hurt' } }],
    [5, '篮里亮灼灼一尾金鱼——它本是莲花池里听经成精的，那柄铜锤是一枝未开的菡萏。', { lg: { morph: 'fb', y: .6 }, ts: { y: 0, to: [9, 5], mv: 1 } }],
    [7, '水府旧主老鼋浮出水面，驮起师徒四众，稳稳渡过通天河，只托唐僧到西天问问它的归期。', { fb: { vis: 0 }, gy: { to: [-10, -3], y: 10, mp: 'fly', sc: 0, mv: .5 }, yu: { vis: 1, to: [-5.4, 4.5], mp: 'walk', mv: .9, ry: -1.57 }, ts: { at: [5.4, 4.5], y0: .2, to: [-5.4, 4.5], mp: 'idle', mv: .9 }, wk: { at: [6.6, 5.6], y0: .2, to: [-4.2, 5.6], mp: 'idle', mv: .9 }, bj: { at: [4.2, 5.6], y0: .2, to: [-6.6, 5.6], mp: 'idle', mv: .9 }, ss: { at: [5.4, 3.2], y0: .2, to: [-5.4, 3.2], mp: 'idle', mv: .9 }, hs: { at: [7, 3.6], y0: .2, to: [-3.8, 3.6], mp: 'idle', mv: .9 } }],
  ],
  tick(P, bi, u, t) { P.o.ice.visible = bi === 4 && u > .25; const b = P.o.bk, g = P.a.gy; b.visible = false; if (g.propR) g.propR.visible = bi >= 5; const f = P.a.fb; if (bi === 6 && f.vis) { f.x = lerp(f.x, g.x + .8, .05); f.y = lerp(f.y, g.y + 1.2, .05); } },
});

// 24 金兜山
place({
  id: 'jds', name: '金兜山', ...gp(13), cam: [28, 18, 0],
  build(B, P) {
    const o = { base: 0xe2e0d4, mid: 0xa8b8b8, top: 0x6f8f9a };
    peak(B, 0, -13, 25, 8, 171, Object.assign({ n: 3 }, o)); peak(B, -14, -8, 15, 5, 172, Object.assign({ n: 2 }, o)); peak(B, 14, -8, 17, 5, 173, Object.assign({ n: 2 }, o));
    cave(B, 0, -5.6, 1, 0xa8b4b4); pine(B, -6, 0, -3, 1.4, 71); pine(B, 11, 0, 1, 1.2, 72); for (const [x, z] of [[-10, 6], [3, 9], [13, 7]]) rock(B, x, z, .9, x + 9);
    B.tor(2.4, .07, 0xe2b23a, 8, .07, 5, { r: [R90, 0, 0] });
    O(P, 'ring', dyn(g => g.t(.7, .12, 0xf7f7f2, 0, 0, 0), 'plain'), 0, 0, 0); O(P, 'stf', dyn(g => PROPS.jgb(g), 'plain'), 0, 0, 0);
  },
  cast: {
    sd: [SP.dem('兕大王', 0x4a5a7a, { skin: 0x7a9ab8, acc: ['horn1', ['roundEars', 0x7a9ab8], 'pads'], prop: 'spear', propc: RED, sc: 1.45 }), 0, -2.4],
    qn: [{ n: '青牛', kind: 'q', robe: 0x6a8aa8, face: F.pet({ muzzle: '#d8d8d0' }), acc: ['horn1', ['roundEars', 0x6a8aa8], ['thinTail', 0x6a8aa8]], sc: 1.45 }, 0, 0, { vis: 0 }],
    ...TEAM(8, 5, { nohs: 1, ts: { pose: 'sit' } }), nz: [SP.nz(), 14, 4, { vis: 0, y: 8 }], tw: [SP.tw(), 15, 7, { vis: 0, y: 8 }], lj: [SP.lj({ prop: 'fan', propc: 0x8ab87a }), -13, 2, { vis: 0, y: 9 }],
  },
  beats: [
    [6, '金兜山前，悟空用金箍棒在地上画了个圈，叫师父坐在圈里，自己驾云去化斋。', { wk: { to: [14, 9], y: 6, mp: 'tumble', mv: .9 }, ts: { pose: 'sit', face: 0 } }],
    [6, '八戒嫌圈里冷，撺掇唐僧走了出来，闯进妖洞点化的楼阁，偷穿纳锦背心，被捆个结实。', { ts: { to: [-2.4, -3.2], pose: 'tied' }, bj: { to: [-4.4, -2.4], pose: 'tied' }, ss: { to: [-.6, -4], pose: 'tied' }, sd: { pose: 'laugh' } }],
    [7, '独角兕大王挺着点钢枪出洞。斗到酣处，他抛起一个白森森的圈子，喝声“着！”——金箍棒被套走了。', { sd: { to: [-.6, 3], pose: 'fight', face: 'wk' }, wk: { to: [5, 3], y: 0, mp: 'tumble', pose: 'fight', face: 'sd', mv: .4 } }],
    [6, '悟空上天搬兵。哪吒的六件兵器、火德星君的火、水德星君的水，统统被那圈子套了去。', { nz: { vis: 1, to: [4.6, 1.4], y: 2, mp: 'fly', pose: 'fight', face: 'sd' }, tw: { vis: 1, to: [8, 2], y: 2, mp: 'fly', pose: 'point', face: 'sd' }, wk: { to: [7, 5], pose: 'cower' }, sd: { pose: 'cast' } }],
    [6, '如来暗点来历。悟空直上兜率宫，才知是老君的青牛趁童子打盹，偷了金刚琢下界。', { lj: { vis: 1, to: [-6, 3], y: 1.6, mp: 'fly', pose: 'fan', face: 'sd' }, sd: { pose: 'hurt', face: 'lj' }, wk: { pose: 'idle' } }],
    [5, '老君念个咒语，芭蕉扇扇了两下，那怪力软筋麻，现出原形——一只青牛。', { sd: { morph: 'qn', face: 'lj' }, qn: { pose: 'lie' } }],
    [6, '老君把金刚琢穿了牛鼻，牵着青牛回天去了。各路神兵取回兵器，悟空救出师父。', { qn: { to: [-12, 0], y: 8, sc: 0, mp: 'walk', mv: 1 }, lj: { to: [-13, 1], y: 9, mp: 'fly', sc: 0, mv: 1 }, ts: { to: [1, 4], pose: 'idle' }, bj: { to: [-1.4, 5], pose: 'cheer' }, ss: { to: [3, 5.6], pose: 'idle' }, nz: { pose: 'cheer' }, wk: { pose: 'cheer' } }],
  ],
  tick(P, bi, u, t) { const r = P.o.ring, s = P.o.stf, a = P.a, k = bi === 2 ? clamp((u - .55) * 4) : bi === 3 ? clamp((u - .4) * 3) : 0; const tgt = bi === 3 ? a.nz : a.wk; r.visible = k > 0 && k < 1; const kk = Math.sin(k * PI); r.position.set(lerp(a.sd.x, tgt.x, kk), 2.4 + kk * 1.5 + (bi === 3 ? tgt.y : 0), lerp(a.sd.z, tgt.z, kk)); r.rotation.set(t * 9, t * 5, 0); r.scale.setScalar(1 + kk);
    if (a.wk.propR) a.wk.propR.visible = bi < 2 || (bi === 2 && k < .5) || bi === 6; if (a.nz.propR) a.nz.propR.visible = !(bi === 3 && k > .5) && bi !== 4 && bi !== 5; s.visible = bi === 2 && k >= .5 && k < 1; s.position.copy(r.position); s.rotation.z = t * 8; },
});
