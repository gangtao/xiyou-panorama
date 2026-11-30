// ============ 三十二处（上）：花果山 → 兜率宫 ============
const gp = i => ({ x: 150 - 22 * i, z: i % 2 ? -34 : 34 });
function O(P, name, m, x = 0, y = 0, z = 0) { m.position.set(x, y, z); P.group.add(m); P.o[name] = m; return m; }
const all = (ks, d) => Object.fromEntries(ks.map(k => [k, d]));
const arc = (ks, cx, cz, r, d, a0 = -1.1, a1 = 1.1) => Object.fromEntries(ks.map((k, i) => { const a = lerp(a0, a1, ks.length > 1 ? i / (ks.length - 1) : .5); return [k, Object.assign({ to: [cx + Math.sin(a) * r, cz + Math.cos(a) * r] }, d)]; }));
const fallMat = new THREE.ShaderMaterial({ uniforms: { time: uTime }, side: THREE.DoubleSide, vertexShader: `varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`, fragmentShader: `varying vec2 vUv;uniform float time;${GLSL_NOISE}void main(){float n=fb(vec2(vUv.x*16.,vUv.y*4.+time*1.7));float s=smoothstep(.3,.62,n);vec3 c=mix(vec3(.50,.70,.78),vec3(1.),s);gl_FragColor=vec4(c,.25);}` });
function cave(B, x, z, s = 1, col = 0xbfc4bc, y = 0) { B.box(3.2 * s, 3.2 * s, .7, 0x1c1a1e, x, y, z); B.sph(1.6 * s, 0x1c1a1e, x, y + 3.2 * s, z, { s: [1, .7, .22] }); for (let k = 0; k <= 8; k++) { const a = k / 8 * PI; rock(B, x + Math.cos(a) * 2.4 * s, z + .25, (1.0 + (k % 3) * .25) * s, k + x * 3 | 0, col, y + Math.sin(a) * 3.6 * s - .2); } }
let coral = decorFn('coral', function (B, x, z, s, col) { for (let k = 0; k < 4; k++) { const a = k * 1.7 + x, l = (1.2 + k * .35) * s; B.tube([[x, 0, z], [x + Math.sin(a) * .4 * s, l * .5, z + Math.cos(a) * .4 * s], [x + Math.sin(a) * 1.0 * s, l, z + Math.cos(a) * .9 * s]], .16 * s, col); B.tube([[x + Math.sin(a) * .4 * s, l * .5, z + Math.cos(a) * .4 * s], [x - Math.cos(a) * .7 * s, l * .95, z + Math.sin(a) * .5 * s]], .11 * s, col); } });
function mkSmoke(col = 0x4a4a50) { return dyn(g => { for (let k = 0; k < 6; k++) g.s(.7 + k * .12, col, Math.sin(k * 2.1) * .8, k * .9, Math.cos(k * 1.7) * .6, { w: 7, h: 5 }); }, 'glow'); }
const MK = ['m0', 'm1', 'm2', 'm3', 'm4', 'm5'];

// 1 花果山
ISLES.push({ x: 252, z: 6, r: 27, h: 2 });
place({
  id: 'hgs', name: '花果山', x: 252, z: 6, gy: 2, sea: 1, r: 18, cam: [34, 19, 0],
  build(B, P) {
    peak(B, 0, -14, 38, 11, 11, { y: -1.5, top: 0x6f9a80, n: 4, pines: 7 }); peak(B, -15, -6, 17, 6, 12, { y: -1.5, n: 2 }); peak(B, 15, -8, 21, 6, 13, { y: -1.5, n: 2 });
    const wf = O(P, 'fall', new Mesh(new THREE.PlaneGeometry(4.4, 18), fallMat), 0, 8.6, -4.6); wf.rotation.x = -.16;
    B.box(4, 3.8, .5, 0x1c1a1e, 0, 0, -6.2); B.cyl(4.6, 5, .3, 0x9cc4c8, 0, -.12, -2.6, { seg: 16 });
    for (let k = 0; k < 9; k++) { const a = k / 9 * TAU; if (Math.cos(a) > -.3 || Math.abs(Math.sin(a)) > .8) rock(B, Math.sin(a) * 5, -2.6 + Math.cos(a) * 4.6, .9 + (k % 3) * .3, k + 3); }
    bridge(B, 0, -4.4, 5, 1.1, 0, { rise: .7, col: 0x8a8a90, y: .5 });
    B.box(2.4, .9, 1.7, 0xd4d8d0, 0, 0, 2.2, { k: 'rock' }); B.box(2.4, 1.5, .5, 0xd4d8d0, 0, .9, 1.5, { k: 'rock' });
    for (const [x, z, s] of [[-9, 2, 1.3], [-12, 7, 1.1], [11, 9, 1.2], [13, 1, 1.4], [-6, 11, 1], [6, 12, 1.1], [-14, -1, 1.2]]) tree(B, x, z, s, 0x9ac08a, 'peach');
    for (const [x, z] of [[-4, 9], [10, 5], [-11, 11], [3, 13]]) rock(B, x, z, .8, x + 9);
    for (const s of [0, 1]) O(P, 'st' + s, dyn(g => g.add(new THREE.SphereGeometry(1.5, 12, 9, s ? 0 : PI, PI), 0xd9dcd4, 0, TR(0, 0, 0, 1, 1.25, 1)), 'wash'), 8, 1.7, 4);
    O(P, 'glow', dyn(g => g.s(1, 0xf6e7a0, 0, 0, 0), 'glow'), 8, 1.7, 4).castShadow = false;
  },
  cast: { sh: [SP.wkE({ n: '石猴' }), 8, 4, { vis: 0 }], lao: [SP.monkey(9, { prop: 'cane', acc: ['mEars', 'mTail', ['beardLong', 0xf2f0ea, .4]] }), -6, 5], ...Object.fromEntries(MK.map((k, i) => [k, [SP.monkey(i), -8 + i * 2.6, 6 + (i % 2) * 2.5, { wander: 2.2 }]])) },
  beats: [
    [5, '东胜神洲花果山顶有一块仙石，受天真地秀、日精月华，内育仙胞。'],
    [5, '一日仙石迸裂，见风化出一个石猴，目运两道金光，拜了四方。', { sh: { vis: 1, pose: 'cheer', face: 0, clip: 1 } }],
    [6, '群猴在瀑布前打赌：谁有本事钻进去寻个源头，又不伤身体，就拜他为王。', { sh: { to: [2.5, 5.5] }, lao: { to: [-2.5, 5], pose: 'point', face: 'sh' }, ...arc(MK, 0, 1.5, 6.5, { pose: 'talk', face: 3.14 }) }],
    [5, '石猴瞑目蹲身，纵身一跃，径直跳进了瀑布泉中。', { sh: { to: [0, -5.2], y: 1.6, mp: 'tumble', mv: 1 }, ...all(MK, { pose: 'cheer' }) }],
    [6, '水帘后面是一架铁板桥、一座石房，石碣上写着：“花果山福地，水帘洞洞天。”', { sh: { vis: 0 }, lao: { pose: 'talk' } }],
    [5, '石猴跳出来报喜：“大造化！里面是个天造地设的家当！”', { sh: { vis: 1, to: [2.4, 2.8], y: 0, mp: 'tumble', pose: 'cheer' }, ...all(MK, { pose: 'cheer' }) }],
    [7, '群猴依约拜石猴为王。他高登王位，去了“石”字，从此称“美猴王”。', { sh: { to: [0, 2.3], y: .95, pose: 'sit', face: 0 }, lao: { to: [-4, 6], pose: 'bow', face: 'sh' }, ...arc(MK, 0, 2.3, 5.2, { pose: 'bow', face: 'sh' }) }],
  ],
  tick(P, bi, u, t) { const o = bi === 0 ? 0 : bi === 1 ? ease(clamp(u * 2)) : 1; P.o.st0.position.x = 8 - o * 1.6; P.o.st0.rotation.z = o * .7; P.o.st1.position.x = 8 + o * 1.6; P.o.st1.rotation.z = -o * .7; P.o.st0.position.y = P.o.st1.position.y = 1.7 - o * .6; P.o.glow.visible = bi === 0 || (bi === 1 && u < .4); P.o.glow.scale.setScalar(bi === 0 ? .4 + u * .9 + Math.sin(t * 9) * .08 : 1.6 + u * 3); },
});

// 2 东海龙宫
place({
  id: 'dhlg', name: '东海龙宫', x: 306, z: -42, gy: -16, y: -16, deep: 1, sea: 1, fr: 21, r: 17, cam: [25, 27, 0], ty: 3, tint: 0xb8d4cc, tr: 22,
  build(B, P) {
    hall(B, 0, -8, 12, 6, 5, { kw: 'crystal', kr: 'crystal', wall: 0xc4ecec, roof: 0x8fd4d4, col: 0x6fb8c0, beam: 0xe2b23a, tiers: 2, door: 0x4a8a94, ball: 0xf7f5f0 });
    for (const s of [-1, 1]) { pagoda(B, s * 11, -6, 1.5, 3, { wall: 0xc4ecec, roof: 0x8fd4d4 }); B.cyl(.35, .4, 5, 0xc4ecec, s * 5.5, 0, -2, { k: 'crystal' }); B.sph(.55, 0xf7f5f0, s * 5.5, 5.4, -2); }
    const cc = [0xe0604a, 0xf08a7a, 0xe8a04a, 0xd8507a, 0xf4b0a0];
    for (let k = 0; k < 16; k++) { const a = k / 16 * TAU + .2, r = 14 + (k % 3) * 2.2; if (Math.cos(a) > .75 && Math.abs(Math.sin(a)) < .5) continue; coral(B, Math.sin(a) * r, Math.cos(a) * r - 1, 1 + (k % 4) * .35, cc[k % 5]); }
    for (let k = 0; k < 12; k++) { const a = k * 2.4, r = 6 + (k * 7 % 11); rock(B, Math.sin(a) * r, Math.cos(a) * r, .5 + (k % 3) * .3, k, 0xb8c8c4); if (k % 3 === 0) { B.sph(.7, 0xf2ecd8, Math.sin(a) * r + 1.4, .3, Math.cos(a) * r + .5, { s: [1, .5, 1] }); B.sph(.3, 0xfaf8f0, Math.sin(a) * r + 1.4, .6, Math.cos(a) * r + .5); } }
    B.cyl(2.6, 3, .7, 0xcfe6e2, 8.5, 0, -1, { k: 'stone', seg: 8 });
    P.weeds = []; for (let k = 0; k < 22; k++) { const a = k * 1.93 + (k % 2 ? 0 : PI), r = 10 + (k * 5 % 9); if (Math.cos(a) * r > -1 && Math.abs(Math.sin(a) * r) < 12) continue; const w = dyn(g => { for (let j = 0; j < 3; j++) g.tb([[j * .3 - .3, 0, 0], [j * .3 - .1, 1.2, .1], [j * .3 - .5, 2.4 + j * .5, 0], [j * .3 - .2, 3.6 + j * .7, .1]], .09, j % 2 ? 0x5a9a6a : 0x7ab87a); }, 'plain'); w.position.set(Math.sin(a) * r, 0, Math.cos(a) * r); w.userData.ph = k; P.group.add(w); P.weeds.push(w); }
    O(P, 'needle', dyn(g => { g.c(.55, .55, 10, 0x55555f, 0, 5, 0, { seg: 12 }); for (const y of [.4, 5, 9.6]) g.c(.62, .62, .7, GOLD, 0, y, 0, { seg: 12 }); }, 'plain'), 8.5, .7, -1);
    O(P, 'ray', dyn(g => { for (let k = 0; k < 8; k++) g.b(.07, 12, .07, 0xf6e7a0, Math.sin(k * .785) * 1.1, 6, Math.cos(k * .785) * 1.1, { r: [Math.cos(k * .785) * .12, 0, -Math.sin(k * .785) * .12] }); }, 'glow'), 8.5, .7, -1).castShadow = false;
    P.bub = []; for (let k = 0; k < 34; k++) { const m = dyn(g => g.s(.07 + (k % 4) * .03, 0xf4fbfb, 0, 0, 0, { w: 7, h: 5 }), 'plain'); m.userData = { x: Math.sin(k * 2.7) * (3 + k % 14), z: Math.cos(k * 1.3) * (3 + k * 3 % 13), ph: k * .37, sp: .8 + (k % 5) * .2 }; m.castShadow = false; P.group.add(m); P.bub.push(m); }
    const caus = new Mesh(new THREE.CircleGeometry(21.5, 40).rotateX(-PI / 2), keepA(new THREE.ShaderMaterial({ uniforms: { time: uTime }, vertexShader: `varying vec2 p;void main(){p=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`, fragmentShader: `varying vec2 p;uniform float time;${GLSL_NOISE}void main(){vec2 q=p*.35;float a=abs(fb(q+vec2(time*.25,0.))-fb(q*1.3-vec2(0.,time*.2)+5.));float l=smoothstep(.07,.0,a)*smoothstep(21.5,15.,length(p));gl_FragColor=vec4(vec3(1.,1.,.94),l*.8);}` })));
    caus.position.y = .12; caus.renderOrder = 2; P.group.add(caus);
  },
  cast: {
    wk: [SP.wkE({ prop: 'jgb' }), -13, 12], wa: [SP.wkA(), 0, 0, { vis: 0 }], lw: [SP.lw(), 0, -1.5], gui: [SP.gui(), -3.2, -2.2], xia: [SP.xia(), 3.5, -2.6], xie: [SP.xie(), -7.4, -3.4],
    ln: [SP.fairy(1, { n: '龙女', acc: ['phoenix', ['ribbon', 0xc0e8e8], 'antlers'], sc: .9 }), 3, -1.5],
    ...Object.fromEntries([0, 1, 2, 3, 4, 5, 6].map(i => ['f' + i, [SP.fish(i), -8 + i * 3, -3 + (i % 3) * 3, { y: 4 + (i % 4) * 1.6, swim: [5 + i, (i % 2 ? 1 : -1) * (.35 + i * .04), .6] }]])),
  },
  beats: [
    [6, '美猴王嫌寻常刀枪不称手，使个闭水法，分开水路，直入东海龙宫。', { wk: { to: [-3.5, 3], mp: 'run', face: 'lw' }, lw: { face: 'wk' } }],
    [6, '“老邻居，借件兵器使使。”龙王叫虾兵蟹将抬出大刀、九股叉，悟空都嫌太轻。', { wk: { pose: 'talk', face: 'lw' }, lw: { pose: 'talk', face: 'wk' }, xia: { to: [-1, 1.2], pose: 'give', face: 'wk' }, xie: { to: [-6.5, 1.5], pose: 'give', face: 'wk' } }],
    [6, '龙王只好领他去海藏，看那块一万三千五百斤、镇海底的定海神针铁。', { lw: { to: [3.5, 1.5], pose: 'point', face: 1.3 }, wk: { to: [5.2, 3.2], face: 1.2 }, xia: { to: [3.5, -2.6] }, xie: { to: [-7.4, -3.4] } }],
    [6, '悟空抱住神针：“再短些，再细些！”神针金光万道，越缩越小。', { wk: { to: [7, 1.2], pose: 'cast', face: 1.57 }, lw: { pose: 'idle', face: 'wk' } }],
    [6, '定海神针化作一根如意金箍棒，被悟空掣在手里，舞得水晶宫摇摇晃晃。', { wk: { to: [2, 4], pose: 'spin', mv: .3, face: 0 }, ...all(['lw', 'gui', 'xia', 'xie', 'ln'], { pose: 'cower' }) }],
    [6, '他又讨了凤翅紫金冠、锁子黄金甲、藕丝步云履，披挂整齐。', { wk: { morph: 'wa', face: 0 }, wa: { pose: 'cheer' }, lw: { pose: 'bow', face: 'wk' } }],
    [5, '“聒噪，聒噪！”悟空一路舞着铁棒，打出水路回花果山去了。', { wa: { to: [-13, 12], mp: 'run', pose: 'spin' } }],
  ],
  tick(P, bi, u, t) {
    const n = P.o.needle, w = P.a.wk; n.visible = bi < 4; const s = bi === 3 ? 1 - ease(u) * .97 : 1; n.scale.set(lerp(.12, 1, s), s, lerp(.12, 1, s)); n.position.set(lerp(7.5, 8.5, s), lerp(1.6, .7, s), lerp(1.3, -1, s));
    P.o.ray.visible = bi === 3; P.o.ray.scale.set(1 + Math.sin(t * 12) * .15, s, 1 + Math.sin(t * 12) * .15); if (w.propR) w.propR.visible = bi >= 4;
    for (const m of P.weeds) { m.rotation.z = Math.sin(t * 1.3 + m.userData.ph) * .22; m.rotation.x = Math.cos(t * 1.1 + m.userData.ph) * .15; }
    for (const m of P.bub) { const d = m.userData, y = (t * d.sp + d.ph * 9) % 15; m.position.set(d.x + Math.sin(t + d.ph * 5) * .4, y + .5, d.z); m.scale.setScalar(.6 + y * .08); }
  },
});

// 3 地府
place({
  id: 'df', name: '地府', x: 160, z: -62, gy: -10, y: -10, deep: 1, fr: 15, r: 15, cam: [36, 36, 0], tint: 0x77757c, tr: 20, ta: .95,
  build(B, P) {
    const dk = { k: 'rock', base: 0x8a8890, mid: 0x5f5d66, top: 0x3d3b44, pines: 0, moss: 0 };
    for (let k = 0; k < 11; k++) { const a = (k / 10 - .5) * 4.2 + PI, r = 20 + (k % 2) * 3; peakOne(B, Math.sin(a) * r, 2, Math.cos(a) * r, 10 + (k * 7 % 9), 3.4, 40 + k, dk); }
    hall(B, 0, -8, 12, 5, 5, { wall: 0x54464e, roof: 0x34323a, col: 0x7a2a2a, beam: 0x2e2c34, door: 0x1c1a1e, ball: 0x8a3a3a, tiers: 2 });
    B.box(5, 1.3, 1.6, 0x6a3030, 0, 0, -2.8, { k: 'wash' }); B.box(1.6, 2.4, 1.2, 0x4a2a2a, 0, 0, -4.2);
    B.box(30, .12, 3, 0x7a2a2e, 0, .02, 7.5); bridge(B, 7, 7.5, 6, 1.6, PI / 2, { col: 0x8a8890, rise: 1.4 });
    for (let k = 0; k < 14; k++) B.cone(.22, 1.4 + (k % 3) * .5, 0xc9ced4, -10 + (k % 5) * .7, 0, 1 + (k / 5 | 0) * .7, { seg: 4 });
    B.cyl(1.2, .9, .9, 0x3a3a40, 11, 0, 1, { seg: 10 }); B.cyl(1.05, 1.05, .1, 0x7a5a2a, 11, .86, 1);
    for (const [x, z] of [[-6, -3], [6, -3], [-12, 5], [12, 4], [-3, 9.5], [9, -6], [-9, -6]]) { B.cyl(.12, .16, 1.6, 0x3a3a40, x, 0, z); flame(P.group, x, 1.6, z, .55, 0x6ac8a8); }
    flame(P.group, 11, .3, 1, .8, 0xe8662a);
    O(P, 'book', dyn(g => { g.b(1.5, .1, 1.1, 0xf2ecd8, 0, 0, 0); g.b(.06, .14, 1.12, 0x3a4a6a, 0, 0, 0); for (let k = 0; k < 5; k++) { g.b(.5, .03, .07, INK, -.4, .06, -.35 + k * .17); g.b(.5, .03, .07, INK, .4, .06, -.35 + k * .17); } }, 'plain'), 0, 3.2, 2.4).rotation.x = .9;
    O(P, 'strike', dyn(g => g.b(1.3, .04, .12, 0xc8301c, 0, 0, 0, { r: [0, .5, 0] }), 'glow'), 0, 3.3, 2.5).rotation.x = .9;
  },
  cast: {
    wk: [SP.wkA(), 10, 4, { pose: 'sleep' }], yan: [SP.yan(), 0, -1.6], pan: [SP.pan(), 3, -1.2], niu: [SP.niu(), -5.5, .5], ma: [SP.ma(), 5.5, .5], wb: [SP.wcB(), 13, 9], ww: [SP.wcW(), 14, 8],
    g0: [SP.imp(0, { n: '小鬼', prop: 'trident' }), -6.5, 6, { wander: 1.6 }], g1: [SP.imp(2, { n: '小鬼', prop: 'chain' }), 9, -3, { wander: 2 }], g2: [SP.imp(1, { n: '小鬼', prop: 0 }), -11, -2, { wander: 2 }],
  },
  beats: [
    [6, '美猴王宴罢醉卧松荫，被黑白无常拿着批文，套上绳索，把魂灵儿勾了去。', { wb: { to: [8.6, 4.6], face: 'wk' }, ww: { to: [11.4, 5], face: 'wk' } }],
    [5, '到了“幽冥界”城下，悟空酒醒大怒，耳中掣出金箍棒，一路打进森罗殿。', { wk: { to: [1.5, 3], mp: 'run', pose: 'fight', face: 'yan' }, wb: { pose: 'cower' }, ww: { pose: 'cower' }, niu: { to: [-3, 2.5], pose: 'fight', face: 'wk' }, ma: { pose: 'cower' } }],
    [6, '十代冥王慌忙整衣赔礼。悟空喝道：“快取生死簿子来！”', { yan: { pose: 'bow', face: 'wk' }, wk: { pose: 'talk', face: 'yan' }, pan: { to: [2.6, 1.6], pose: 'give', face: 'wk' }, niu: { pose: 'cower' } }],
    [7, '查到“魂字一千三百五十号”，悟空提笔蘸墨，把自己和猴属的名字一概勾销。', { wk: { pose: 'cast', face: 0 }, pan: { pose: 'cower' } }],
    [6, '“了账，了账！今番不伏你管了！”他摔下簿子，一路棒打出幽冥界。', { wk: { to: [13, 9], mp: 'run', pose: 'spin' }, yan: { pose: 'cower' }, wb: { to: [14, 3], mp: 'run' }, ww: { to: [15, 5], mp: 'run' } }],
  ],
  tick(P, bi, u, t) { P.o.book.visible = bi === 3; P.o.book.position.y = 3.2 + Math.sin(t * 2) * .1; P.o.strike.visible = bi === 3 && u > .45; P.o.strike.scale.x = clamp((u - .45) * 4); if (P.a.wk.propR) P.a.wk.propR.visible = bi !== 0 && bi !== 3; },
});

// 4 天宫（南天门）
place({
  id: 'tg', name: '天宫', x: 232, z: -82, y: 54, sky: 1, r: 16, cam: [36, 16, 0],
  build(B, P) {
    cloudDeck(B, 18);
    gate(B, 0, -5, 8, 9, { four: 1, col: 0xe9e6e0, roof: 0xe2b44a, beam: 0xd9c9a8, plaque: 0x3a4a8a });
    for (const s of [-1, 1]) { B.cyl(.5, .6, 7, 0xe9e6e0, s * 12, 0, -7); B.sph(.8, GOLD, s * 12, 7.6, -7); wallRun(B, s * 6.5, -5, s * 11.5, -7, 2.2, 0xf2efe6, .8); }
    for (let k = 0; k < 4; k++) B.box(9 - k * .0, .3, 1, 0xf2efe6, 0, k * .3, -1.2 - k * 1, { k: 'stone' });
    hall(B, -11, -1, 6, 4, 3.4, { wall: 0xe2c9a0, roof: 0x8a9ab0, ry: .5 }); for (let k = 0; k < 5; k++) B.box(.2, 1.1, .2, 0x8a6a42, -13 + k * 1.5, 0, 4.5); B.box(6.4, .15, .15, 0x8a6a42, -10, .9, 4.5); B.box(2.2, .6, 1, 0x8a6a42, -9, 0, 2.4); B.box(2, .2, .8, 0xd9c489, -9, .6, 2.4);
    cloudlet(B, -19, 3, 11, 1.4, 3); cloudlet(B, 15, 5, -2, 1.6, 4); cloudlet(B, 4, 11, -10, 1.8, 5);
  },
  cast: {
    wk: [SP.wkA(), 13, 9], tb: [SP.tbjx(), 11, 7], zz: [X(SP.tw(), { n: '增长天王', prop: 'sword', prop2: 0, robe: 0xb8423a }), 0, -1], t0: [SP.tb(0), -3.5, -1.5], t1: [SP.tb(1), 3.5, -1.5], t2: [SP.tb(0), -6, .5], t3: [SP.tb(1), 6, .5],
    h0: [SP.horse({ n: '天马', saddle: 0, robe: 0xf2efe6 }), -12, 3.2, { ry: 1.2 }], h1: [SP.horse({ n: '天马', saddle: 0, robe: 0xc9a27a, acc: [['horseHead', 0xc9a27a, 0x6a4a36]] }), -7.4, 2.6, { ry: -1 }], h2: [SP.horse({ n: '天马', saddle: 0, robe: 0x8a8a90, acc: [['horseHead', 0x8a8a90, 0x3a3a40]], sc: .9 }), -13.6, 4.8, { ry: 1.2 }],
  },
  beats: [
    [6, '玉帝依太白金星之计，降旨招安，宣花果山美猴王上界听封。', { tb: { to: [4.5, 4] }, wk: { to: [6.5, 5.5] } }],
    [6, '南天门外，增长天王领着一班天丁刀枪剑戟拦住去路，不放他进去。', { zz: { to: [1.5, 2], pose: 'fight', face: 'wk' }, ...all(['t0', 't1', 't2', 't3'], { pose: 'fight', face: 'wk' }), wk: { pose: 'talk', face: 'zz' } }],
    [5, '太白金星喝退天兵：“这是奉旨上界的，日后与你们同朝为官。”', { tb: { pose: 'talk', face: 'zz' }, zz: { pose: 'bow', face: 'tb' }, ...all(['t0', 't1', 't2', 't3'], { pose: 'idle' }) }],
    [7, '玉帝封他做御马监正堂“弼马温”。悟空昼夜不睡，把千匹天马养得肉膘肥满。', { wk: { to: [-9.2, 5.4], pose: 'give', face: 'h0' }, h0: { to: [-11, 3.6], pose: 'eat', face: 'wk' }, h1: { to: [-7.2, 3], pose: 'eat', face: 'wk' }, zz: { to: [0, -1], face: 0 }, tb: { to: [9, 2] } }],
    [6, '半月后才知这官儿“未入流”，是最低最小的。悟空大怒，推倒公案，打出南天门。', { wk: { to: [12, 9], mp: 'run', pose: 'spin' }, zz: { pose: 'cower' }, ...all(['t0', 't1', 't2', 't3'], { pose: 'cower' }), h0: { pose: 'fight' }, h1: { pose: 'fight' } }],
  ],
});

// 5 凌霄宝殿
place({
  id: 'lxbd', name: '凌霄宝殿', x: 192, z: -112, y: 62, sky: 1, r: 16, cam: [34, 17, 0],
  build(B, P) {
    cloudDeck(B, 18);
    hall(B, 0, -8, 17, 7, 6.5, { wall: 0xc8402f, roof: 0xe2b44a, col: 0xb8322a, beam: 0x3a6a9a, tiers: 2, door: 0x7a2a22 });
    for (let k = 0; k < 3; k++) B.box(6 - k, .4, 3.4 - k * .6, k % 2 ? 0xe2b44a : 0xf2efe6, 0, k * .4, -1.8, { k: 'stone' });
    B.box(2.2, 2.6, .5, 0xe2b44a, 0, 1.2, -3, { k: 'wash' }); B.box(2.6, .3, .7, 0xb8322a, 0, 3.8, -3);
    for (const s of [-1, 1]) { for (let k = 0; k < 3; k++) { B.cyl(.4, .45, 6, 0xb8322a, s * (5 + k * 2.6), 0, 1 - k * 1.5); B.tor(.47, .1, GOLD, s * (5 + k * 2.6), 3, 1 - k * 1.5, { r: [R90, 0, 0] }); } B.cyl(.6, .4, 1.1, 0x8a7a4a, s * 9.5, 0, 7); B.sph(.5, 0x8a7a4a, s * 9.5, 1.3, 7, { s: [1, .6, 1] }); P['sm' + s] = O(P, 'sm' + s, mkSmoke(0xdcdad4), s * 9.5, 1.8, 7); P['sm' + s].scale.setScalar(.35); }
    cloudlet(B, -15, 2, 7, 1.5, 6); cloudlet(B, 16, 4, 3, 1.4, 7);
  },
  cast: {
    yd: [SP.yd(), 0, -1.8, { y: 1.2, pose: 'sit' }], wm: [X(SP.fairy(0), { n: '王母娘娘', robe: 0xd8687a, sc: 1.15 }), 2.6, -2.2, { y: .8 }], tb: [SP.tbjx(), 3.5, 2.5], tw: [SP.tw(), -3.8, 2.5], x0: [SP.guan('仙官', 0xb8423a), 6.5, 4], x1: [SP.guan('仙官', 0x4a6a9a), -6.5, 4], x2: [SP.guan('仙官', 0x6a8a5a), 8.5, 2], n0: [SP.fairy(2, { prop: 'fan', propc: 0xe8c88a }), -2, -3.3, { y: .8 }], n1: [SP.fairy(4, { prop: 'fan', propc: 0xe8c88a }), 4.2, -3.5, { y: .8 }],
    wk: [SP.wkA(), 0, 13],
  },
  beats: [
    [6, '悟空二次上天，挺身径上凌霄宝殿，见了玉帝也不下拜，只唱个大喏。', { wk: { to: [0, 5.5], face: 'yd' } }],
    [5, '“老孙便是！”仙官们大惊失色：“这野猴，怎么不拜伏参见，该死了！”', { wk: { pose: 'laugh', face: 'yd' }, x0: { pose: 'point', face: 'wk' }, x1: { pose: 'cower', face: 'wk' }, x2: { pose: 'point', face: 'wk' }, tw: { pose: 'fight', face: 'wk' } }],
    [6, '太白金星再三保奏。玉帝便封他一个有官无禄的空衔——“齐天大圣”。', { tb: { to: [2, 4], pose: 'bow', face: 'yd' }, yd: { pose: 'talk' }, tw: { pose: 'idle' }, x0: { pose: 'idle' }, x1: { pose: 'idle' }, x2: { pose: 'idle' } }],
    [6, '悟空心满意足，谢恩受封，在蟠桃园右首起了一座齐天大圣府。', { wk: { pose: 'cheer' }, x0: { pose: 'bow', face: 'wk' }, x1: { pose: 'bow', face: 'wk' } }],
    [5, '只是他日日东游西荡。玉帝怕他闲中生事，叫他去代管蟠桃园。', { wk: { to: [11, 11] }, yd: { pose: 'point' }, tb: { to: [3.5, 2.5] } }],
  ],
  tick(P, bi, u, t) { for (const s of [-1, 1]) { const m = P.o['sm' + s]; m.rotation.y = t * .6 * s; m.scale.set(.35, .35 + Math.sin(t * 1.3 + s) * .05, .35); } },
});

// 6 蟠桃园
const FY = ['f0', 'f1', 'f2', 'f3', 'f4', 'f5', 'f6'];
place({
  id: 'pty', name: '蟠桃园', x: 150, z: -88, y: 56, sky: 1, r: 15, cam: [32, 18, 0],
  build(B, P) {
    cloudDeck(B, 17); B.cyl(15.5, 15.5, .12, 0xcfe0b8, 0, 0, 0, { seg: 26, k: 'ground' });
    tree(B, 0, -1.5, 2.3, 0x8fc08a, 'peach');
    for (let k = 0; k < 13; k++) { const a = k / 13 * TAU + .3, r = 9 + (k % 3) * 2.4; if (Math.cos(a) > .5) continue; tree(B, Math.sin(a) * r, Math.cos(a) * r - 1, 1.2 + (k % 3) * .25, k % 2 ? 0x9ac88a : 0x86b47a, 'peach'); }
    hall(B, 11, -8, 5, 4, 3, { wall: 0xe8c8a8, roof: 0x7fa890, ry: -.5 }); for (let k = 0; k < 12; k++) { const a = (k / 11 - .5) * 2.2; B.box(.18, 1, .18, 0xb8322a, Math.sin(a) * 14.5, 0, Math.cos(a) * 14.5); }
    cloudlet(B, -15, 3, 6, 1.4, 9);
  },
  cast: {
    wk: [SP.wkA(), 8, 9], td: [SP.old('土地', 0xa8885a, { sc: .7, acc: [['oldBun'], ['beardLong', 0xf2f0ea, .5], ['monkCap', 0x8a6a42]] }), 3.5, 4.5],
    ...Object.fromEntries(FY.map((k, i) => [k, [SP.fairy(i, { prop: 'basket' }), -14, 8 + i * .4, { vis: 0 }]])),
  },
  beats: [
    [6, '悟空走马上任。土地指点：三千六百株蟠桃，后面一千二百株九千年一熟，吃了与天地齐寿。', { td: { pose: 'talk', face: 'wk' }, wk: { to: [2, 3.5], face: 'td' } }],
    [7, '见老树枝头桃熟大半，悟空支开众人，脱了冠服爬上大树，拣熟透的大桃吃了个饱。', { td: { to: [12, 9] }, wk: { to: [0, -.6], y: 4.6, pose: 'eat', face: 0 } }],
    [5, '吃饱了，他变作二寸长的小人儿，在浓叶底下睡着了。', { wk: { sc: .3, pose: 'sit' } }],
    [7, '七衣仙女奉王母懿旨来摘桃开蟠桃盛会，寻不见大圣，只见花果稀疏。', { ...Object.fromEntries(FY.map((k, i) => [k, { vis: 1, to: [-6 + i * 2, 3.2 + (i % 2) * 1.6], pose: 'cast', face: i % 2 ? 1.9 : -1.9 }])) }],
    [6, '悟空现出本相喝问，才知蟠桃会请了各路神仙，偏偏没有他。他使个定身法，把仙女们定在树下。', { wk: { sc: 1, y: 0, to: [0, 1.6], pose: 'talk', face: 0 }, ...all(FY, { pose: 'freeze' }) }],
    [6, '他驾云闯进瑶池，偷吃了仙酒仙肴；醉后误入兜率宫，又把老君的金丹当炒豆吃了。', { wk: { to: [13, -3], y: 5, mp: 'tumble', sc: .6 } }],
  ],
  tick(P, bi) { if (P.a.wk.propR) P.a.wk.propR.visible = bi === 0 || bi >= 4; },
});

// 7 大闹天宫
const TB6 = ['t0', 't1', 't2', 't3', 't4', 't5'];
place({
  id: 'dntg', name: '大闹天宫', x: 205, z: -70, y: 52, sky: 1, r: 16, cam: [32, 17, 0],
  build(B, P) {
    cloudDeck(B, 18);
    for (const [x, z, h, rz] of [[-11, -6, 6, 0], [11, -7, 4, 0], [7, -9, 2.2, 0], [-6, -9, 5, .25]]) { B.cyl(.55, .6, h, 0xb8322a, x, 0, z, { r: [0, 0, rz] }); B.box(1.5, .4, 1.5, 0xe6e1d4, x, 0, z, { k: 'stone' }); }
    B.cyl(.55, .55, 5, 0xb8322a, 9.5, .5, -4, { r: [0, .4, R90] }); B.put(roofG(), 'tile', 0xe2b44a, 2, .2, -9, { s: [4, 2, 2.4], r: [.3, .2, .12] });
    B.cyl(1.1, 1.1, 1.3, 0xb8322a, -14, .2, -4.5, { r: [R90, 0, .3] }); for (const s of [-1, 1]) B.cyl(1.12, 1.12, .08, 0xf2ecd8, -14, .85, -4.5 + s * .66, { r: [R90, 0, .3] });
    for (const [x, z, c] of [[-14, -2, 0xb8322a], [14, -1, 0x3a6a9a], [-9, -10, 0xe2b44a]]) { B.cyl(.07, .07, 5, 0x6a4a36, x, 0, z); B.box(1.6, 1.1, .04, c, x + .85, 3.7, z, { k: 'wash' }); }
    O(P, 'temple', dyn(g => { g.b(2.6, 1.8, 2.2, 0xd8b890, 0, .9, 0); const r = roofG(); g.add(r, 0x76858e, 0, TR(0, 1.8, 0, 2, 1.2, 1.8)); g.b(.7, 1.1, .1, 0x4a3028, 0, .55, 1.12); for (const s of [-1, 1]) g.s(.22, 0xf7f5f0, s * .75, 1.2, 1.12, { s: [1, 1, .3] }); g.c(.06, .06, 4, 0xb3703a, 0, 2, -1.6); g.b(.9, .5, .03, 0xe8bc50, .5, 3.7, -1.6); }, 'plain'), 2.5, 0, 2);
    O(P, 'ring', dyn(g => g.t(.5, .1, 0xf7f7f2, 0, 0, 0), 'plain'), 0, 0, 0);
    O(P, 'star', dyn(g => { for (let k = 0; k < 5; k++) g.k(.12, .5, 0xf2c04a, Math.sin(k * 1.256) * .7, 0, Math.cos(k * 1.256) * .7, { r: [0, 0, 0], seg: 4 }); }, 'glow'), 0, 0, 0).castShadow = false;
    cloudlet(B, 16, 4, 4, 1.5, 11); cloudlet(B, -16, 6, -4, 1.6, 12); cloudlet(B, -7, -2.4, -4.6, 1.2, 13);
  },
  cast: {
    wk: [SP.wkA(), 2.5, 2], nz: [SP.nz(), -9, 5], el: [SP.el(), -11.2, 3.6], dog: [SP.dog(), -9.8, 7.2], tw: [SP.tw(), -10, -2], lj: [SP.lj(), -7, -4.5, { y: 4.4 }],
    ...Object.fromEntries(TB6.map((k, i) => [k, [SP.tb(i), i < 3 ? -13 - i : 13 + (i - 3), 2 + (i % 3) * 3]])),
  },
  beats: [
    [6, '悟空搅了蟠桃会，反下天宫。玉帝大怒，点十万天兵，布下十八架天罗地网。', { wk: { pose: 'spin', face: 0 }, ...Object.fromEntries(TB6.map((k, i) => [k, { to: [i < 3 ? -6.5 - (i % 2) * 1.5 : 7 + (i % 2) * 1.5, -1 + (i % 3) * 3.2], mp: 'run', pose: 'fight', face: 'wk' }])), tw: { pose: 'point', face: 'wk' } }],
    [6, '哪吒三太子抡着火尖枪、乾坤圈来战，与悟空斗了三十回合，败下阵去。', { nz: { to: [-2.2, 2.4], mp: 'run', pose: 'fight', face: 'wk' }, wk: { pose: 'fight', face: 'nz' }, ...all(TB6, { pose: 'cower' }) }],
    [7, '观音举荐灌江口二郎真君。两个斗了三百余合不分胜负，便赌起变化来。', { nz: { to: [-10, 6] }, el: { to: [-2.6, 2.2], pose: 'fight', face: 'wk', mp: 'run', mv: .35 }, dog: { to: [-5, 4.5], mp: 'run' }, wk: { pose: 'fight', face: 'el' } }],
    [7, '悟空变作一座土地庙，尾巴不好收拾，竖在后面变成旗杆——被二郎神一眼识破。', { wk: { sc: 0, pose: 'spin', mv: .22 }, el: { pose: 'laugh', face: 'wk' }, dog: { pose: 'fight' } }],
    [6, '悟空现出原身再战。太上老君在云端看得真切，抛下金刚琢，正打中他的天灵。', { wk: { sc: 1, pose: 'fight', face: 'el', mv: .2 }, el: { pose: 'fight', face: 'wk' }, lj: { pose: 'cast', face: 'wk' } }],
    [6, '悟空跌了一跤，被哮天犬赶上咬住腿肚子，众神一拥而上，按住捆了。', { wk: { pose: 'lie' }, dog: { to: [3.8, 3], mp: 'run', pose: 'fight', face: 'wk' }, el: { to: [.6, 3.6], pose: 'cheer' }, ...Object.fromEntries(TB6.map((k, i) => [k, { to: [i < 3 ? -1 - i * 1.6 : 5 + (i - 3) * 1.6, .2 + (i % 2)], mp: 'run', pose: 'cheer' }])) }],
  ],
  tick(P, bi, u, t) {
    const tm = P.o.temple; const s = bi === 3 ? sstep(.2, .42, u) * (1 - sstep(.9, 1, u)) : 0; tm.visible = s > .01; tm.scale.setScalar(s || .01);
    const r = P.o.ring, l = P.a.lj, w = P.a.wk; r.visible = bi === 4 && u > .3 && u < .86; const k = clamp((u - .3) / .5); r.position.set(lerp(l.x, w.x, k), lerp(l.y + 2.6, 2.6, k * k), lerp(l.z, w.z, k)); r.rotation.set(t * 12, t * 7, 0);
    P.o.star.visible = (bi === 4 && u > .8) || bi === 5; P.o.star.position.set(w.x - (bi === 5 ? 1.6 : 0), bi === 5 ? 1.3 : 2.9, w.z + .2); P.o.star.rotation.y = t * 5;
  },
});

// 8 兜率宫
place({
  id: 'dsg', name: '兜率宫', x: 118, z: -118, y: 66, sky: 1, r: 14, cam: [30, 18, 0],
  build(B, P) {
    cloudDeck(B, 16);
    hall(B, 0, -7, 11, 5, 5, { wall: 0xd8c8a8, roof: 0x7a6a9a, col: 0x8a4a3a, beam: 0x5a4a7a, tiers: 2 });
    for (const s of [-1, 1]) { B.box(2.6, 2.4, .8, 0x8a6a42, s * 8.5, 0, -3); for (let k = 0; k < 3; k++) for (let j = 0; j < 2; j++) { B.sph(.3, [0xc8502f, 0xe2b23a, 0x8a5a9a][k], s * 8.5 - .8 + k * .8, .5 + j * 1.2, -2.6); B.sph(.19, [0xc8502f, 0xe2b23a, 0x8a5a9a][k], s * 8.5 - .8 + k * .8, .9 + j * 1.2, -2.6); } }
    B.cyl(2.3, 2.5, .3, 0xe6e1d4, 0, 0, 1, { k: 'stone', seg: 8 });
    O(P, 'fur', dyn(g => { g.l([[0, 0], [.9, 0], [1.3, .5], [1.4, 1.3], [1.15, 2.1], [.8, 2.4], [.8, 2.6]], 0xb08a4a, 0, .8, 0, { seg: 12 }); for (let k = 0; k < 3; k++) g.c(.16, .2, .9, 0x8a6a36, Math.sin(k * 2.09) * 1.0, .4, Math.cos(k * 2.09) * 1.0); for (let k = 0; k < 8; k++) { const a = k / 8 * TAU; g.b(.5, .08, .06, INK, Math.sin(a) * 1.36, 2.0, Math.cos(a) * 1.36, { r: [0, a, 0] }); g.b(.5, .08, .06, INK, Math.sin(a) * 1.4, 1.8, Math.cos(a) * 1.4, { r: [0, a, 0] }); } g.b(.8, .7, .1, 0x2a1a14, 0, 1.2, 1.36); for (const s of [-1, 1]) g.t(.25, .06, 0x8a6a36, s * 1.4, 2.2, 0, { r: [0, R90, 0] }); }, 'wash'), 0, .3, 1);
    O(P, 'lid', dyn(g => { g.l([[.85, 0], [.6, .35], [.2, .5], [0, .52]], 0xb08a4a, 0, 0, 0, { seg: 12 }); g.s(.16, GOLD, 0, .62, 0); }, 'wash'), 0, 3.7, 1);
    P.fl = [flame(P.group, 0, .3, 2.5, .7), flame(P.group, -.7, .3, 2.3, .5), flame(P.group, .7, .3, 2.3, .5), flame(P.group, 0, 3.6, 1, .9, 0xf2c04a)];
    cloudlet(B, -14, 2, 5, 1.3, 15); cloudlet(B, 14, 5, -3, 1.5, 16);
  },
  cast: {
    lj: [SP.lj(), -4.5, 2.5], z0: [SP.kid('炼丹童子', 0xe2b23a, { prop: 'fan', propc: 0xc9a26a }), 3.2, 3.6], z1: [SP.kid('炼丹童子', 0xc8c8d8, { prop: 'fan', propc: 0xc9a26a }), -2.2, 4.2],
    wk: [SP.wkA(), 9, 6, { pose: 'tied' }], t0: [SP.tb(1), 7.6, 6.4], t1: [SP.tb(0), 10.6, 6.6],
    niu: [{ n: '青牛', kind: 'q', robe: 0x6a8aa8, face: F.pet({ muzzle: '#d8d8d0' }), acc: ['horn1', ['roundEars', 0x6a8aa8]], sc: 1.3 }, 8.5, -1.5, { pose: 'sleep', ry: -.8 }],
  },
  beats: [
    [6, '悟空被押上斩妖台，刀砍斧剁、雷打火烧，都伤不得他分毫。', { t0: { pose: 'fight', face: 'wk' }, t1: { pose: 'fight', face: 'wk' } }],
    [6, '老君奏道：他偷吃了仙丹，炼成金钢之躯。不如放进八卦炉，用文武火煅炼。', { lj: { pose: 'talk', face: 'wk' }, wk: { to: [0, 1.6], y: 1.3, sc: .45, mp: 'tumble', mv: 1 }, t0: { to: [13, 8] }, t1: { to: [14, 9] } }],
    [7, '炉火烧了七七四十九日。悟空钻在“巽宫”位下，有风无火，只被烟熏红了一双眼。', { wk: { vis: 0 }, z0: { pose: 'fan', face: -1.2 }, z1: { pose: 'fan', face: .9 }, lj: { pose: 'sit', face: 0 } }],
    [6, '开炉取丹那一刻，悟空将身一纵跳出丹炉，“唿喇”一声，一脚蹬倒八卦炉。', { wk: { vis: 1, sc: 1, y: 0, to: [3.6, 4], pose: 'spin', mp: 'tumble', mv: .4 }, lj: { pose: 'cower' }, z0: { to: [6, 7], mp: 'run', pose: 'cower' }, z1: { to: [-6, 6], mp: 'run', pose: 'cower' } }],
    [6, '炼就一双火眼金睛，他掣出金箍棒，不分好歹，一路又打到了凌霄殿外。', { wk: { to: [13, 9], mp: 'run', pose: 'spin' }, lj: { pose: 'lie' } }],
  ],
  tick(P, bi, u, t) {
    const f = P.o.fur, l = P.o.lid, k = bi === 3 ? ease(clamp(u * 2.5)) : bi > 3 ? 1 : 0; f.rotation.z = k * 1.35; f.position.x = -k * 1.2;
    l.position.set(k * -3.5, bi === 3 ? 3.7 + Math.sin(clamp(u * 2) * PI) * 4 - k * 3.4 : bi > 3 ? .3 : 3.7, 1 + k * 2); l.rotation.z = k * 2.2;
    const hot = bi === 2 ? 1.5 : bi < 2 ? .8 : .3; P.fl.forEach((m, i) => { m.userData.k = i === 3 ? (bi === 2 ? .8 : 0.01) : hot; m.visible = !(i === 3 && bi !== 2); });
  },
});
