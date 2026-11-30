import * as THREE from 'three';
// ============ 基础工具 ============
const V3 = THREE.Vector3, V2 = THREE.Vector2, M4 = THREE.Matrix4, Group = THREE.Group, Mesh = THREE.Mesh;
const PI = Math.PI, TAU = PI * 2;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a, b, t) => a + (b - a) * t;
const sstep = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const ease = t => t * t * (3 - 2 * t);
function RNG(s) { return () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function hash2(x, y) { let h = Math.imul(x, 374761393) + Math.imul(y, 668265263); h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296; }
function vnoise(x, y) { const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi; const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf); return lerp(lerp(hash2(xi, yi), hash2(xi + 1, yi), u), lerp(hash2(xi, yi + 1), hash2(xi + 1, yi + 1), u), v); }
function fbm(x, y, o = 4) { let a = .5, s = 0, n = 0; for (let i = 0; i < o; i++) { s += a * vnoise(x, y); n += a; x *= 2.03; y *= 2.03; a *= .5; } return s / n; }
const _e = new THREE.Euler(), _q = new THREE.Quaternion(), _v = new V3(), _s = new V3(), _c = new THREE.Color();
function TR(x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1, rx = 0, ry = 0, rz = 0) { return new M4().compose(_v.set(x, y, z), _q.setFromEuler(_e.set(rx, ry, rz)), _s.set(sx, sy, sz)); }

// ============ 手绘贴图 ============
function cv(w, h, fn) { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); fn(g, w, h); return c; }
function mkTex(c, rep = true) { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4; return t; }
// 在 S×S 方块里画，可拼接：每笔画九份
function wrap9(g, S, fn) { for (let ox = -1; ox <= 1; ox++) for (let oy = -1; oy <= 1; oy++) { g.save(); g.translate(ox * S, oy * S); fn(); g.restore(); } }
function inkStroke(g, S, pts, w, style) { g.strokeStyle = style; g.lineWidth = w; g.lineCap = 'round'; g.lineJoin = 'round'; wrap9(g, S, () => { g.beginPath(); g.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) g.lineTo(pts[i][0], pts[i][1]); g.stroke(); }); }
function mottle(g, S, seed, amt, rgb = '60,52,44') { const im = g.getImageData(0, 0, S, S), d = im.data; const c = rgb.split(',').map(Number); for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const u = x / S * TAU, v = y / S * TAU; const n = fbm(Math.cos(u) * 1.3 + seed + Math.sin(v) * 1.1, Math.sin(u) * 1.3 + Math.cos(v) * 1.1 + seed * 2, 4); const a = clamp((n - .38) * 2.2) * amt; const i = (y * S + x) * 4; d[i] = lerp(d[i], c[0], a); d[i + 1] = lerp(d[i + 1], c[1], a); d[i + 2] = lerp(d[i + 2], c[2], a); } g.putImageData(im, 0, 0); }
const PAINT = {
  white(g, S) { g.fillStyle = '#fff'; g.fillRect(0, 0, S, S); },
  // 淡彩晕染：斑驳，下摆积色
  wash(g, S) { const gr = g.createLinearGradient(0, 0, 0, S); gr.addColorStop(0, '#ffffff'); gr.addColorStop(.55, '#f1efec'); gr.addColorStop(1, '#cfcac6'); g.fillStyle = gr; g.fillRect(0, 0, S, S); mottle(g, S, 3, .30, '120,112,110'); const r = RNG(5); for (let i = 0; i < 26; i++) { const x = r() * S, y = r() * S; inkStroke(g, S, [[x, y], [x + (r() - .5) * 30, y + 20 + r() * 40]], 2 + r() * 5, `rgba(255,255,255,${.10 + r() * .16})`); } },
  // 披麻皴山石
  rock(g, S) { g.fillStyle = '#f5f2ec'; g.fillRect(0, 0, S, S); mottle(g, S, 11, .32, '110,104,96'); const r = RNG(7); for (let i = 0; i < 230; i++) { let x = r() * S, y = r() * S; const len = 18 + r() * 64, pts = [[x, y]]; for (let k = 0; k < 4; k++) { x += (r() - .5) * 9; y += len / 4; pts.push([x, y]); } inkStroke(g, S, pts, .5 + r() * r() * 3.2, `rgba(38,36,34,${.06 + r() * .24})`); } for (let i = 0; i < 90; i++) { const x = r() * S, y = r() * S; g.fillStyle = `rgba(30,34,30,${.12 + r() * .3})`; g.beginPath(); g.ellipse(x, y, 1 + r() * 2.5, .8 + r() * 1.6, r() * 3, 0, TAU); g.fill(); } },
  // 筒瓦
  tile(g, S) { g.fillStyle = '#ecebe8'; g.fillRect(0, 0, S, S); const n = 8, w = S / n; for (let i = 0; i < n; i++) { const gr = g.createLinearGradient(i * w, 0, i * w + w, 0); gr.addColorStop(0, 'rgba(30,30,34,.55)'); gr.addColorStop(.22, 'rgba(255,255,255,0)'); gr.addColorStop(.7, 'rgba(60,60,64,.10)'); gr.addColorStop(1, 'rgba(30,30,34,.5)'); g.fillStyle = gr; g.fillRect(i * w, 0, w, S); } const r = RNG(3); for (let j = 0; j < 4; j++) for (let i = 0; i < n; i++) { g.strokeStyle = `rgba(30,28,30,${.35 + r() * .3})`; g.lineWidth = 1.2 + r(); g.beginPath(); g.arc(i * w + w / 2, j * S / 4 + 4, w * .42, .15, PI - .15); g.stroke(); } mottle(g, S, 21, .16); },
  // 石阶/砖
  stone(g, S) { g.fillStyle = '#eeebe4'; g.fillRect(0, 0, S, S); mottle(g, S, 31, .26, '120,115,108'); const r = RNG(9), rows = 4; for (let j = 0; j < rows; j++) { const y = j * S / rows; inkStroke(g, S, [[0, y + r() * 2], [S * .5, y + r() * 2 - 1], [S, y + r() * 2]], 1.4 + r(), 'rgba(40,38,36,.55)'); for (let i = 0; i < 3; i++) { const x = (i + (j % 2) * .5) * S / 3 + r() * 4; inkStroke(g, S, [[x, y], [x + r() * 2 - 1, y + S / rows]], 1 + r(), 'rgba(40,38,36,.4)'); } } for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(50,48,44,${r() * .25})`; g.fillRect(r() * S, r() * S, 1 + r() * 2, 1 + r() * 2); } },
  // 树皮
  bark(g, S) { g.fillStyle = '#e4dbd0'; g.fillRect(0, 0, S, S); const r = RNG(13); for (let i = 0; i < 120; i++) { let x = r() * S, y = r() * S; const pts = [[x, y]]; for (let k = 0; k < 5; k++) { x += (r() - .5) * 7; y += 8 + r() * 14; pts.push([x, y]); } inkStroke(g, S, pts, .8 + r() * 2.6, `rgba(34,26,20,${.15 + r() * .4})`); } for (let i = 0; i < 9; i++) { const x = r() * S, y = r() * S; g.strokeStyle = 'rgba(30,22,18,.5)'; g.lineWidth = 1.5; g.beginPath(); g.ellipse(x, y, 4 + r() * 5, 6 + r() * 7, 0, 0, TAU); g.stroke(); } },
  // 地面：淡斑驳加草点
  ground(g, S) { g.fillStyle = '#f6f3ea'; g.fillRect(0, 0, S, S); mottle(g, S, 41, .30, '128,128,104'); const r = RNG(17); for (let i = 0; i < 150; i++) { const x = r() * S, y = r() * S; inkStroke(g, S, [[x, y], [x + (r() - .5) * 4, y - 3 - r() * 5]], .7 + r(), `rgba(50,62,44,${.12 + r() * .25})`); } },
  // 毛
  fur(g, S) { g.fillStyle = '#f4efe8'; g.fillRect(0, 0, S, S); const r = RNG(19); for (let i = 0; i < 420; i++) { const x = r() * S, y = r() * S, l = 5 + r() * 12; inkStroke(g, S, [[x, y], [x + (r() - .5) * 5, y + l]], .6 + r() * 1.3, `rgba(40,28,18,${.10 + r() * .28})`); } },
  // 锦斓袈裟：红底金线
  kasaya(g, S) { g.fillStyle = '#c63a2c'; g.fillRect(0, 0, S, S); mottle(g, S, 51, .35, '140,30,28'); const n = 4, w = S / n; g.lineCap = 'butt'; for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const x = (i + (j % 2) * .5) * w, y = j * w; for (const [lw, st] of [[5.5, '#8a5a12'], [3.2, '#f2c94a'], [1, '#fff3b0']]) { g.strokeStyle = st; g.lineWidth = lw * S / 256; wrap9(g, S, () => { g.strokeRect(x + 3, y + 3, w - 6, w - 6); }); } g.fillStyle = '#f2c94a'; wrap9(g, S, () => { g.beginPath(); g.arc(x + w / 2, y + w / 2, 3.2 * S / 256, 0, TAU); g.fill(); }); } },
  // 虎皮
  tiger(g, S) { g.fillStyle = '#e6a63c'; g.fillRect(0, 0, S, S); mottle(g, S, 61, .3, '190,110,30'); const r = RNG(23); for (let i = 0; i < 26; i++) { let x = r() * S, y = r() * S; const pts = [[x, y]]; for (let k = 0; k < 4; k++) { x += 9 + r() * 12; y += (r() - .5) * 14; pts.push([x, y]); } inkStroke(g, S, pts, 3 + r() * 5, 'rgba(28,20,14,.9)'); } },
  // 鳞
  scale(g, S) { g.fillStyle = '#f4f2ee'; g.fillRect(0, 0, S, S); const n = 7, w = S / n; for (let j = 0; j <= n * 2; j++) for (let i = -1; i <= n; i++) { g.strokeStyle = 'rgba(30,40,46,.5)'; g.lineWidth = 1.6; g.beginPath(); g.arc((i + (j % 2) * .5) * w + w / 2, j * w / 2, w * .5, .1, PI - .1); g.stroke(); } },
  // 甲片
  armor(g, S) { g.fillStyle = '#f3f0e6'; g.fillRect(0, 0, S, S); const n = 6, w = S / n; for (let j = 0; j < n; j++) for (let i = -1; i <= n; i++) { const x = (i + (j % 2) * .5) * w, y = j * w; g.strokeStyle = 'rgba(40,34,24,.6)'; g.lineWidth = 1.6; g.strokeRect(x + 2, y + 2, w - 4, w - 3); g.fillStyle = 'rgba(40,34,24,.35)'; g.beginPath(); g.arc(x + w / 2, y + w * .3, 2.2, 0, TAU); g.fill(); } mottle(g, S, 71, .15); },
  // 羽
  feather(g, S) { g.fillStyle = '#f6f4f0'; g.fillRect(0, 0, S, S); const r = RNG(29); for (let j = 0; j < 7; j++) for (let i = 0; i < 6; i++) { const x = (i + (j % 2) * .5) * S / 6, y = j * S / 7; g.strokeStyle = 'rgba(40,36,30,.45)'; g.lineWidth = 1.4; wrap9(g, S, () => { g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + S / 12, y + S / 5, x + S / 6, y); g.stroke(); g.beginPath(); g.moveTo(x + S / 12, y); g.lineTo(x + S / 12, y + S / 9); g.stroke(); }); } },
};
const T = {};
for (const k of ['rock', 'tile', 'stone', 'bark', 'ground', 'wash', 'fur', 'scale']) T[k] = mkTex(cv(256, 256, g => PAINT[k](g, 256)));

// ============ 图集（人物用一张贴图）============
const AT = 2048, TN = 10, TS = AT / TN;
const atlasCv = cv(AT, AT, g => { g.fillStyle = '#fff'; g.fillRect(0, 0, AT, AT); });
const atlasG = atlasCv.getContext('2d');
let atlasN = 0; const atlasKey = {};
function atlasTile(key, fn) { if (key in atlasKey) return atlasKey[key]; const i = atlasN++; const c = cv(256, 256, g => fn(g, 256)); atlasG.drawImage(c, (i % TN) * TS, (i / TN | 0) * TS, TS, TS); atlasKey[key] = i; if (i >= TN * TN) console.error('atlas full'); return i; }
const TL = {}; for (const k of ['white', 'wash', 'fur', 'kasaya', 'tiger', 'scale', 'armor', 'feather']) TL[k] = atlasTile(k, PAINT[k]);
const atlasTex = mkTex(atlasCv, false);

// ============ 材质 ============
const gradTex = (() => { const t = new THREE.DataTexture(new Uint8Array([96, 150, 208, 255]), 4, 1, THREE.RedFormat); t.minFilter = t.magFilter = THREE.NearestFilter; t.needsUpdate = true; return t; })();
// alpha 通道写入类别：1 景物 .75 山峰 .5 人物 .25 光焰水
function mask(mat, m) { mat.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace('#include <dithering_fragment>', '#include <dithering_fragment>\n gl_FragColor.a=' + m.toFixed(2) + ';'); }; mat.customProgramCacheKey = () => 'mask' + m; return mat; }
function keepA(mat) { mat.transparent = true; mat.depthWrite = false; mat.blending = THREE.CustomBlending; mat.blendSrc = THREE.SrcAlphaFactor; mat.blendDst = THREE.OneMinusSrcAlphaFactor; mat.blendSrcAlpha = THREE.ZeroFactor; mat.blendDstAlpha = THREE.OneFactor; return mat; }
const MAT = {};
const STYLE = (location.search.match(/style=(\w+)/) || [])[1] || 'ink';
function toon(key, map, m, extra = {}) {
  if (STYLE === 'clay') { const keepMap = key === 'char' ? map : null; MAT[key] = mask(new THREE.MeshStandardMaterial(Object.assign({ vertexColors: true, map: keepMap, roughness: .58, metalness: 0 }, extra)), m); return; }
  if (STYLE === 'paper') { const keepMap = key === 'char' ? map : null; MAT[key] = mask(new THREE.MeshToonMaterial(Object.assign({ vertexColors: true, map: keepMap, gradientMap: gradTex }, extra)), m); return; }
  MAT[key] = mask(new THREE.MeshToonMaterial(Object.assign({ vertexColors: true, map, gradientMap: gradTex }, extra)), m); }
toon('plain', null, 1); toon('plain2', null, 1, { side: THREE.DoubleSide });
toon('wash', T.wash, 1, { side: THREE.DoubleSide }); toon('rock', T.rock, 1); toon('peak', T.rock, .75);
toon('tile', T.tile, 1, { side: THREE.DoubleSide }); toon('stone', T.stone, 1); toon('bark', T.bark, 1); toon('ground', T.ground, 1);
toon('leaf', T.fur, 1); toon('scale', T.scale, 1);
toon('cloud', null, 1, { emissive: 0x9a9a98 });
toon('char', atlasTex, .5, { side: THREE.DoubleSide });
MAT.glow = mask(new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide }), .25);
MAT.crystal = mask(new THREE.MeshToonMaterial({ vertexColors: true, gradientMap: gradTex, emissive: 0x4a6a70, map: T.wash }), 1);

// ============ 几何 ============
const sph = (r, w = 12, h = 9) => new THREE.SphereGeometry(r, w, h);
const capG = (r, ang, w = 14) => new THREE.SphereGeometry(r, w, 6, 0, TAU, 0, ang);
const cyl = (rt, rb, h, s = 10, open = false) => new THREE.CylinderGeometry(rt, rb, h, s, 1, open);
const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
const tor = (R, r, arc = TAU, s = 16) => new THREE.TorusGeometry(R, r, 6, s, arc);
const con = (r, h, s = 8) => new THREE.ConeGeometry(r, h, s);
const lat = (pts, s = 14, p0 = 0, pl = TAU) => new THREE.LatheGeometry(pts.map(p => new V2(p[0], p[1])), s, p0, pl);
const tub = (pts, r, s = 5, n = 0) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => new V3(p[0], p[1], p[2]))), n || pts.length * 4, r, s, false);
function uvScale(g, su, sv) { const u = g.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) * su, u.getY(i) * sv); return g; }

// 合并几何：带顶点色；raw=true 保留重复 UV，否则映射进图集格子
class GB {
  constructor(raw = false) { this.raw = raw; this.vp = []; this.vn = []; this.vu = []; this.vc = []; }
  add(g, col = 0xffffff, tile = 0, m = null) {
    if (g.index) g = g.toNonIndexed(); if (m) g.applyMatrix4(m);
    const P = g.attributes.position.array, N = g.attributes.normal.array, U = g.attributes.uv ? g.attributes.uv.array : null, C = g.attributes.color ? g.attributes.color.array : null;
    _c.set(col); const n = P.length / 3, tx = tile % TN, ty = tile / TN | 0, pad = .07;
    for (let i = 0; i < n; i++) {
      this.vp.push(P[3 * i], P[3 * i + 1], P[3 * i + 2]); this.vn.push(N[3 * i], N[3 * i + 1], N[3 * i + 2]);
      let x = U ? U[2 * i] : .5, y = U ? U[2 * i + 1] : .5;
      if (this.raw) this.vu.push(x, y); else { x = clamp(x); y = clamp(y); this.vu.push((tx + pad + x * (1 - 2 * pad)) / TN, 1 - (ty + pad + (1 - y) * (1 - 2 * pad)) / TN); }
      if (C) this.vc.push(C[3 * i] * _c.r, C[3 * i + 1] * _c.g, C[3 * i + 2] * _c.b); else this.vc.push(_c.r, _c.g, _c.b);
    }
    g.dispose(); return this;
  }
  _m(x, y, z, o) { const s = o && o.s || [1, 1, 1], r = o && o.r || [0, 0, 0]; return TR(x, y, z, s[0], s[1], s[2], r[0], r[1], r[2]); }
  s(r, col, x = 0, y = 0, z = 0, o) { return this.add(sph(r, o && o.w || 12, o && o.h || 9), col, o && o.t || 0, this._m(x, y, z, o)); }
  c(rt, rb, h, col, x = 0, y = 0, z = 0, o) { return this.add(cyl(rt, rb, h, o && o.seg || 10), col, o && o.t || 0, this._m(x, y, z, o)); }
  b(w, h, d, col, x = 0, y = 0, z = 0, o) { return this.add(box(w, h, d), col, o && o.t || 0, this._m(x, y, z, o)); }
  k(r, h, col, x = 0, y = 0, z = 0, o) { return this.add(con(r, h, o && o.seg || 8), col, o && o.t || 0, this._m(x, y, z, o)); }
  t(R, r, col, x = 0, y = 0, z = 0, o) { return this.add(tor(R, r, o && o.arc || TAU), col, o && o.t || 0, this._m(x, y, z, o)); }
  l(pts, col, x = 0, y = 0, z = 0, o) { return this.add(lat(pts, o && o.seg || 14, o && o.p0 || 0, o && o.pl || TAU), col, o && o.t || 0, this._m(x, y, z, o)); }
  tb(pts, r, col, o) { return this.add(tub(pts, r), col, o && o.t || 0, o && (o.s || o.r) ? this._m(0, 0, 0, o) : null); }
  get empty() { return this.vp.length === 0; }
  geo() { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(this.vp, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(this.vn, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(this.vu, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(this.vc, 3)); this.vp = this.vn = this.vu = this.vc = null; return g; }
  mesh(key = 'char', shadow = true) { const m = new Mesh(this.geo(), MAT[key]); m.castShadow = shadow; m.receiveShadow = true; return m; }
}
// 静态景物批：按材质分桶
class Batch {
  constructor() { this.b = {}; this.items = []; }
  get(key) { return this.b[key] || (this.b[key] = new GB(true)); }
  // 景物先记下来，等情节走位算过以后再合并：挡路、挡镜头的装饰（石头、树、散景山）在 build 前被剔掉
  build(parent) { for (const it of this.items) if (!grpCut(it.grp)) this.get(it.key).add(it.g, it.col, 0, it.m); this.items = []; for (const k in this.b) { if (this.b[k].empty) continue; const m = this.b[k].mesh(k); if (k === 'glow' || k === 'cloud') m.castShadow = false; parent.add(m); } this.b = {}; }
}
