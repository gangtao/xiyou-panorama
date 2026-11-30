// ============ 世界：地形、山、树、建筑零件 ============
const WORLD = { x0: -262, x1: 262, z0: -262, z1: 262 };
const PLACES = [], PL = {};
function place(def) { def.i = PLACES.length; def.gy = def.gy ?? 1.6; def.fr = def.fr ?? 15; def.r = def.r ?? 15; def.y = def.y ?? def.gy; PLACES.push(def); PL[def.id] = def; }
const RIVERS = []; // {x,z0,z1,w,d}
const ISLES = [];
const SEAHOLE = { c: [306, -42], r: 23, a: [306, -42], b: [270, -10], w: 3.2, c2: [160, -62], r2: 21 };
function coastX(z) { return 197 + 9 * Math.sin(z * .045) + 6 * Math.sin(z * .11 + 2); }
function gh(x, z) {
  const n = fbm(x * .018 + 5, z * .018 + 9, 4);
  let dm = 1e9; for (const P of PLACES) { if (P.sky || P.sea) continue; dm = Math.min(dm, Math.hypot(x - P.x, z - P.z) - (P.fr || 15)); }
  const rr = Math.hypot(x, z); let h = 1.1 + 2.0 * n + sstep(16, 46, dm) * sstep(LAND_R - 4, LAND_R - 40, rr) * (3 + 8 * fbm(x * .03, z * .03 + 3, 3));
  for (const P of PLACES) { if (P.sky || P.noflat || P.sea) continue; const d = Math.hypot(x - P.x, z - P.z); if (d < P.fr * 1.6) h = lerp(h, P.gy, sstep(P.fr * 1.6, P.fr, d)); }
  for (const R of RIVERS) { const ax = R.b[0] - R.a[0], az = R.b[1] - R.a[1], L2 = ax * ax + az * az, t0 = ((x - R.a[0]) * ax + (z - R.a[1]) * az) / L2; if (t0 < -.3 || t0 > 1.4) continue; const t = clamp(t0), L1 = Math.sqrt(L2), wob = Math.sin(t * L1 * .09 + R.a[0]) * R.w * .35; const d = Math.abs(((x - R.a[0]) * az - (z - R.a[1]) * ax) / L1 - wob) - (t0 > 1 ? 0 : 0); const pond = sstep(.8, 1, t0) * R.w * 1.6; const m = sstep(R.w * 1.9 + pond, R.w * .85 + pond, Math.hypot(d, Math.max(0, t0 - 1) * L1)) * sstep(-.12, 0, t0); h = lerp(h, R.d, m); }
  { const cr = coastR(Math.atan2(z, x)); h = lerp(-17 + 3 * n, h, sstep(cr + 10, cr - 12, Math.hypot(x, z))); }
  for (const I of ISLES) { const d = Math.hypot(x - I.x, z - I.z); if (d < I.r * 1.6) h = Math.max(h, lerp(-17, I.h, sstep(I.r * 1.5, I.r * .8, d))); }
  for (const P of PLACES) { if (!P.deep) continue; const d = Math.hypot(x - P.x, z - P.z); if (d < P.fr * 1.5) h = lerp(h, P.gy, sstep(P.fr * 1.35, P.fr, d)); }
  return h;
}
const _ca = new THREE.Color(), _cb = new THREE.Color();
function mixC(a, b, t) { return _ca.set(a).lerp(_cb.set(b), clamp(t)).getHex(); }
function groundColor(x, z, h, out) {
  const n = fbm(x * .03 + 20, z * .03 + 7, 3);
  out.set(0xe9e3c8).lerp(_cb.set(0xb7cfae), sstep(.3, .7, n));
  if (h > 4.5) out.lerp(_cb.set(0xa4bdb2), sstep(4.5, 11, h) * .8);
  if (h < 1.0) out.lerp(_cb.set(0xeee2c2), sstep(1.0, .2, h));
  if (h < -.3) out.lerp(_cb.set(0xa8c2bd), sstep(-.3, -9, h));
  for (const P of PLACES) { if (!P.tint) continue; const d = Math.hypot(x - P.x, z - P.z), tr = P.tr || P.fr * 1.5; if (d < tr * 1.5) out.lerp(_cb.set(P.tint), sstep(tr * 1.5, tr * .6, d) * (P.ta || .85)); }
}
function buildTerrain(parent) {
  const st = 2.5, nx = Math.round((WORLD.x1 - WORLD.x0) / st), nz = Math.round((WORLD.z1 - WORLD.z0) / st);
  const pos = new Float32Array((nx + 1) * (nz + 1) * 3), col = new Float32Array((nx + 1) * (nz + 1) * 3), uv = new Float32Array((nx + 1) * (nz + 1) * 2), idx = [];
  const c = new THREE.Color(); let k = 0;
  for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++, k++) { const x = WORLD.x0 + i * st, z = WORLD.z0 + j * st, h = gh(x, z); pos[3 * k] = x; pos[3 * k + 1] = h; pos[3 * k + 2] = z; groundColor(x, z, h, c); col[3 * k] = c.r; col[3 * k + 1] = c.g; col[3 * k + 2] = c.b; uv[2 * k] = x / 9; uv[2 * k + 1] = z / 9; }
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const a = j * (nx + 1) + i, b = a + 1, d = a + nx + 1, e = d + 1; if (Math.hypot(WORLD.x0 + (i + .5) * st, WORLD.z0 + (j + .5) * st) > 256) continue; idx.push(a, d, b, b, d, e); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
  const m = new Mesh(g, MAT.ground); m.receiveShadow = true; m.castShadow = true; parent.add(m); return m;
}
// ---- 水 ----
const GLSL_NOISE = `float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){return .5*vn(p)+.25*vn(p*2.1+3.)+.125*vn(p*4.3+7.);}`;
const GLSL_HOLE = `uniform vec4 hC;uniform vec4 hS;uniform vec3 hC2;uniform float hW;
float holeA(vec2 p){return length(p-hC.xy)-hC.z;}
float holeB(vec2 p){vec2 pa=p-hS.xy,ba=hS.zw-hS.xy;float h=clamp(dot(pa,ba)/dot(ba,ba),0.,1.);return length(pa-ba*h)-hW;}
float holeC(vec2 p){return length(p-hC2.xy)-hC2.z;}`;
const holeU = () => ({ hC: { value: new THREE.Vector4(SEAHOLE.c[0], SEAHOLE.c[1], SEAHOLE.r, 0) }, hS: { value: new THREE.Vector4(SEAHOLE.a[0], SEAHOLE.a[1], SEAHOLE.b[0], SEAHOLE.b[1]) }, hC2: { value: new V3(SEAHOLE.c2[0], SEAHOLE.c2[1], SEAHOLE.r2) }, hW: { value: SEAHOLE.w } });
const uTime = { value: 0 };
function buildWater(parent) {
  const mat = keepA(new THREE.ShaderMaterial({
    uniforms: Object.assign({ time: uTime }, holeU()),
    vertexShader: `varying vec3 wp;void main(){vec4 w=modelMatrix*vec4(position,1.);wp=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
    fragmentShader: `varying vec3 wp;uniform float time;${GLSL_NOISE}${GLSL_HOLE}
void main(){vec2 p=wp.xz;if(min(min(holeA(p),holeB(p)),holeC(p))<0.)discard;
float bd=258.-length(p)-fb(p*.07)*16.;if(bd<10.)discard;
float n=fb(p*.05+vec2(time*.02,0.));vec3 col=mix(vec3(.50,.68,.70),vec3(.30,.50,.58),n);
float w=sin(p.y*1.5+sin(p.x*.33+time*.7)*1.6+n*9.);float l=smoothstep(.93,1.,w)*smoothstep(.2,.6,fb(p*.13+time*.05));
float w2=sin(p.y*.55-time*.5+sin(p.x*.12)*2.+n*5.);l=max(l,smoothstep(.975,1.,w2)*.8);
col=mix(col,vec3(1.),l*.85);gl_FragColor=vec4(col,.74+l*.2);}`
  }));
  const m = new Mesh(new THREE.PlaneGeometry(WORLD.x1 - WORLD.x0, WORLD.z1 - WORLD.z0).rotateX(-PI / 2), mat); m.position.set((WORLD.x0 + WORLD.x1) / 2, 0, (WORLD.z0 + WORLD.z1) / 2); m.renderOrder = 5; parent.add(m);
  // 分开的水墙
  const wm = keepA(new THREE.ShaderMaterial({
    side: THREE.DoubleSide, uniforms: Object.assign({ time: uTime, which: { value: 0 } }, holeU()),
    vertexShader: `varying vec3 wp;void main(){vec4 w=modelMatrix*vec4(position,1.);wp=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
    fragmentShader: `varying vec3 wp;uniform float time,which;${GLSL_NOISE}${GLSL_HOLE}
void main(){vec2 p=wp.xz;if(which<.5&&holeB(p)<-.2)discard;if(which>.5&&holeA(p)<-.2)discard;
float n=fb(vec2(atan(p.x-hC.x,p.y-hC.y)*14.+p.x*.3,wp.y*.35+time*.8));vec3 col=mix(vec3(.42,.62,.68),vec3(.75,.88,.9),smoothstep(.45,.7,n));
float a=.30+.3*smoothstep(.5,.75,n)+.25*smoothstep(-1.5,0.,wp.y);gl_FragColor=vec4(col,a);}`
  }));
  const c1 = new Mesh(new THREE.CylinderGeometry(SEAHOLE.r, SEAHOLE.r, 19, 48, 1, true), wm); c1.position.set(SEAHOLE.c[0], -9.5, SEAHOLE.c[1]); c1.renderOrder = 6; parent.add(c1);
  const wm2 = wm.clone(); wm2.uniforms.time = uTime; wm2.uniforms.which.value = 1;
  const a = SEAHOLE.a, b = SEAHOLE.b, dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz), ang = Math.atan2(dx, dz);
  for (const s of [-1, 1]) { const pm = new Mesh(new THREE.PlaneGeometry(L, 19), wm2); pm.position.set((a[0] + b[0]) / 2 + Math.cos(ang) * s * SEAHOLE.w, -9.5, (a[1] + b[1]) / 2 - Math.sin(ang) * s * SEAHOLE.w); pm.rotation.y = ang - PI / 2; pm.renderOrder = 6; parent.add(pm); }
}
// ---- 景物搭建器 ----
const AUDIT = /audit/.test(location.search); let REC = null, CUR_P = null, GRP = null;
// 装饰物分组：一块石头、一棵树、一座散景山算一组；组被剔掉时组里所有零件都不画
function grpCut(g) { for (; g; g = g.parent) if (g.cut) return true; return false; }
function decorFn(kind, f) { return function (...a) { const g = { kind, parent: GRP, cut: false, P: CUR_P }; GRP = g; try { return f.apply(this, a); } finally { GRP = g.parent; } }; }
// 能站上去的台基、台阶（矮的石块）：记成本处局部坐标里的矩形，人物走到上面脚就抬高
function addFloor(P, base, w, h, d, x, y, z, o) {
  const s = o && o.s || [1, 1, 1], r = o && o.r || [0, 0, 0]; if (Math.abs(r[0]) > .05 || Math.abs(r[2]) > .05) return;
  const lm = P.invM.clone().multiply(base).multiply(TR(x, y + h / 2, z, s[0], s[1], s[2], 0, r[1], 0));
  const top = new V3(0, h / 2, 0).applyMatrix4(lm).y; (P.floors || (P.floors = [])).push({ inv: lm.clone().invert(), hw: w / 2, hd: d ? d / 2 : -1, top });
}
function floorAt(P, x, z) {
  let f = 0; if (P.floors) for (const F of P.floors) { _v.set(x, 0, z).applyMatrix4(F.inv); if ((F.hd < 0 ? Math.hypot(_v.x, _v.z) < F.hw + .22 : Math.abs(_v.x) < F.hw + .22 && Math.abs(_v.z) < F.hd + .22) && F.top > f) f = F.top; }
  if (!P.sky && !P.sea && !P.deep && !P.noSnap) { const c = Math.cos(P.rot || 0), s = Math.sin(P.rot || 0), g = gh(P.x + x * c + z * s, P.z - x * s + z * c) - P.y; if (g > f) f = g; }
  return f;
}
function Builder(batch, base) {
  const B = {
    batch, base,
    put(g, key, col, x = 0, y = 0, z = 0, o) { const s = o && o.s || [1, 1, 1], r = o && o.r || [0, 0, 0]; if (o && o.uv) uvScale(g, o.uv[0], o.uv[1]); const m = TR(x, y, z, s[0], s[1], s[2], r[0], r[1], r[2]).premultiply(base); if (REC) REC.push({ g: g.clone(), m: m.clone(), key, grp: GRP }); batch.items.push({ g, key, col, m, grp: GRP, P: CUR_P }); return B; },
    box(w, h, d, col, x = 0, y = 0, z = 0, o) { const k = o && o.k || 'plain'; if (CUR_P && (k === 'stone' || o && o.floor) && !(o && o.floor === 0) && h <= 1.05 && w >= 1.2 && d >= .5) addFloor(CUR_P, base, w, h, d, x, y, z, o); return B.put(box(w, h, d), k, col, x, y + h / 2, z, o); },
    cyl(rt, rb, h, col, x = 0, y = 0, z = 0, o) { if (CUR_P && o && (o.k === 'stone' || o.floor) && !o.r && h <= 1.05 && Math.min(rt, rb) >= 1) addFloor(CUR_P, base, Math.min(rt, rb) * 2, h, 0, x, y, z, { round: 1 }); return B.put(cyl(rt, rb, h, o && o.seg || 10), o && o.k || 'plain', col, x, y + h / 2, z, o); },
    sph(r, col, x = 0, y = 0, z = 0, o) { return B.put(sph(r, o && o.w || 10, o && o.h || 7), o && o.k || 'plain', col, x, y, z, o); },
    cone(r, h, col, x = 0, y = 0, z = 0, o) { return B.put(con(r, h, o && o.seg || 8), o && o.k || 'plain', col, x, y + h / 2, z, o); },
    tor(R, r, col, x = 0, y = 0, z = 0, o) { return B.put(tor(R, r, o && o.arc || TAU), o && o.k || 'plain', col, x, y, z, o); },
    tube(pts, r, col, o) { return B.put(tub(pts, r), o && o.k || 'plain', col, 0, 0, 0, o); },
    sub(x = 0, y = 0, z = 0, ry = 0) { return Builder(batch, base.clone().multiply(TR(x, y, z, 1, 1, 1, 0, ry, 0))); },
  };
  return B;
}
function roofG(up = .14) { const pts = [[.04, 1], [.2, .68], [.42, .4], [.68, .19], [.94, .05], [1.13, .04 + up]].map(p => [p[0] * Math.SQRT2, p[1]]); let g = lat(pts, 4); g.rotateY(PI / 4); g = g.toNonIndexed(); g.computeVertexNormals(); return uvScale(g, 8, 2.2); }
function hall(B, x, z, w, d, h, o = {}) {
  const wall = o.wall ?? 0xcf6a52, roof = o.roof ?? 0x76858e, S = B.sub(x, o.y || 0, z, o.ry || 0), y0 = o.base === 0 ? 0 : .7;
  if (y0) { S.box(w + 2.6, .7, d + 2.6, 0xe6e1d4, 0, 0, 0, { k: 'stone', uv: [Math.max(1, w / 3), .5] }); for (let k = 0; k < 3; k++) S.box(w * .36, .7 - k * .23, .55, 0xe6e1d4, 0, 0, d / 2 + 1.3 + .27 + k * .55, { k: 'stone', uv: [1, .34] }); }
  S.box(w, h, d, wall, 0, y0, 0, { k: o.kw || 'wash' });
  const nc = Math.max(2, Math.round(w / 2.6)); for (let i = 0; i <= nc; i++) S.cyl(.2, .23, h, o.col ?? 0xa83a2c, -w / 2 + i * w / nc, y0, d / 2 + .14);
  if (o.door !== 0) S.box(w * .22, h * .72, .12, o.door ?? 0x4a3028, 0, y0, d / 2 + .04);
  S.box(w + .4, .34, .34, o.beam ?? 0x4f7a8f, 0, y0 + h - .34, d / 2 + .16);
  const rh = h * .6 + .7; S.put(roofG(), o.kr || 'tile', roof, 0, y0 + h, 0, { s: [w / 2 * 1.28 + .7, rh, d / 2 * 1.28 + .7] }); S.sph(.32, o.ball ?? GOLD, 0, y0 + h + rh, 0);
  if (o.tiers === 2) { const h2 = h * .5, w2 = w * .64, d2 = d * .64, y2 = y0 + h + rh * .42; S.box(w2, h2, d2, wall, 0, y2, 0, { k: 'wash' }); const r2 = h2 * .8 + .7; S.put(roofG(), o.kr || 'tile', roof, 0, y2 + h2, 0, { s: [w2 / 2 * 1.28 + .7, r2, d2 / 2 * 1.28 + .7] }); S.sph(.32, o.ball ?? GOLD, 0, y2 + h2 + r2, 0); }
  return S;
}
function pagoda(B, x, z, r, n, o = {}) { let y = o.y || 0; const S = B.sub(x, 0, z, PI / 4 * (o.rot ?? 0)); S.box(r * 2.4, .5, r * 2.4, 0xe6e1d4, 0, y, 0, { k: 'stone' }); y += .5; for (let k = 0; k < n; k++) { const rr = r * (1 - k * .1), hh = r * 1.05; S.box(rr * 1.5, hh, rr * 1.5, o.wall ?? 0xd9c9a8, 0, y, 0, { k: 'wash' }); S.box(rr * .4, hh * .6, rr * 1.52, 0x4a3028, 0, y, 0); S.put(roofG(.18), 'tile', o.roof ?? 0x76858e, 0, y + hh, 0, { s: [rr * 1.25, hh * .5, rr * 1.25] }); y += hh + hh * .18; } S.cone(r * .16, r * 1.1, GOLD, 0, y + r * .2, 0); S.sph(r * .2, GOLD, 0, y + r * .3, 0); }
function gate(B, x, z, w, h, o = {}) { const S = B.sub(x, o.y || 0, z, o.ry || 0), c = o.col ?? 0xa83a2c; for (const s of [-1, 1]) { S.cyl(.3, .34, h, c, s * w / 2, 0, 0); S.box(.9, .4, .9, 0xe6e1d4, s * w / 2, 0, 0, { k: 'stone' }); if (o.four) S.cyl(.24, .28, h * .8, c, s * (w / 2 + w * .36), 0, 0); } S.box(w * (o.four ? 1.9 : 1.25), .4, .5, o.beam ?? 0x4f7a8f, 0, h * .8, 0); S.box(w * .5, .7, .16, o.plaque ?? 0x3a4a6a, 0, h * .84 + .3, .2); S.put(roofG(), 'tile', o.roof ?? 0x76858e, 0, h, 0, { s: [w * .75, h * .28, 1.3] }); if (o.four) for (const s of [-1, 1]) S.put(roofG(), 'tile', o.roof ?? 0x76858e, s * w * .8, h * .8, 0, { s: [w * .32, h * .2, 1.1] }); return S; }
function hut(B, x, z, s = 1, ry = 0, o = {}) { const S = B.sub(x, o.y || 0, z, ry); S.box(3.2 * s, 2 * s, 2.6 * s, o.wall ?? 0xeadfc8, 0, 0, 0, { k: 'wash' }); S.box(.8 * s, 1.4 * s, .1, 0x5a4030, .3 * s, 0, 1.3 * s + .03); S.box(.7 * s, .6 * s, .1, 0x5a4030, -.9 * s, .9 * s, 1.3 * s + .03); const g = con(1, 1, 4); g.rotateY(PI / 4); S.put(g, 'leaf', o.roof ?? 0xcdb47a, 0, 2 * s + .8 * s, 0, { s: [2.7 * s, 1.6 * s, 2.3 * s], uv: [3, 2] }); }
function wallRun(B, x1, z1, x2, z2, h, col = 0xc9c2b4, th = 1.2) { const dx = x2 - x1, dz = z2 - z1, L = Math.hypot(dx, dz), ry = Math.atan2(-dz, dx), S = B.sub((x1 + x2) / 2, 0, (z1 + z2) / 2, ry); S.box(L, h, th, col, 0, 0, 0, { k: 'stone', uv: [L / 4, h / 3] }); const n = Math.round(L / 1.4); for (let i = 0; i < n; i++) if (i % 2 === 0) S.box(.7, .5, th + .1, col, -L / 2 + (i + .5) * L / n, h, 0, { k: 'stone' }); }
function bridge(B, x, z, len, w, ry = 0, o = {}) { const S = B.sub(x, o.y || 0, z, ry), n = 9; for (let i = 0; i < n; i++) { const u = (i + .5) / n, a = (u - .5) * 1.5; S.box(len / n * 1.12, .35, w, o.col ?? 0xe0dbd0, (u - .5) * len, Math.cos(a) * (o.rise ?? 1.6) - (o.rise ?? 1.6) * .73, 0, { k: 'stone', r: [0, 0, -Math.sin(a) * .7] }); if (i % 2 === 0) for (const s of [-1, 1]) S.box(.18, .7, .18, 0xc9c2b4, (u - .5) * len, Math.cos(a) * (o.rise ?? 1.6) - (o.rise ?? 1.6) * .73 + .3, s * w / 2); } }
function pine(B, x, y, z, s = 1, seed = 1, lo = false) {
  const r = RNG(seed * 7919 + 13), bx = (r() - .5) * 1.6, bz = (r() - .5) * 1.2, h = 2.6 + r() * 1.4;
  const pts = [[0, -.3, 0], [bx * .25, h * .35, bz * .2], [bx * .9, h * .7, bz * .7], [bx * .6, h, bz * 1.1]];
  const S = B.sub(x, y, z); const g = tub(pts.map(p => [p[0] * s, p[1] * s, p[2] * s]), .16 * s, 5, 6); uvScale(g, 2, 1); S.put(g, 'bark', 0x8a6f58);
  const n = lo ? 3 : 5; for (let k = 0; k < n; k++) { const u = .55 + k / n * .5, px = lerp(bx * .5, bx * .6, u) + (r() - .5) * 2.2, pz = bz * u + (r() - .5) * 1.6, py = h * u + (r() - .2) * .5; S.put(lo ? new THREE.IcosahedronGeometry(1, 0) : sph(1, 8, 5), 'leaf', k % 2 ? 0x3d5a48 : 0x2f4a3c, px * s, py * s, pz * s, { s: [(1 + r() * .6) * s, .38 * s, (.8 + r() * .5) * s], r: [0, r() * 3, (r() - .5) * .3] }); if (!lo) S.put(tub([[lerp(bx * .25, bx * .6, u) * s, h * u * .9 * s, bz * u * s], [px * s, py * s, pz * s]], .05 * s, 4, 2), 'bark', 0x6a5444); }
}
function tree(B, x, z, s = 1, col = 0x8fb08a, type = 'round', y = 0) {
  const S = B.sub(x, y, z, x * 1.7 + z);
  if (type === 'bamboo') { for (let k = 0; k < 3; k++) { const dx = (k - 1) * .35 * s, h = (3.5 + k * .6) * s; S.cyl(.06 * s, .07 * s, h, 0x86a86a, dx, 0, k * .2 * s, { seg: 5, r: [0, 0, (k - 1) * .06] }); for (let j = 0; j < 4; j++) S.sph(.5 * s, j % 2 ? 0x7fa868 : 0x9aba7a, dx + (j % 2 - .5) * .7 * s, h * (.6 + j * .12), k * .2 * s, { s: [1, .22, .45], r: [0, j * 1.3, (j % 2 - .5) * .8], k: 'leaf', w: 6, h: 4 }); } return; }
  if (type === 'dead') { S.put(tub([[0, 0, 0], [.2 * s, 1.5 * s, 0], [-.3 * s, 2.6 * s, .2 * s], [.4 * s, 3.4 * s, 0]], .14 * s, 5), 'bark', 0x6a5a50); S.put(tub([[.1 * s, 1.6 * s, 0], [.9 * s, 2.2 * s, .1 * s], [1.3 * s, 2.9 * s, 0]], .07 * s, 4), 'bark', 0x6a5a50); S.put(tub([[-.2 * s, 2.3 * s, .1 * s], [-.9 * s, 2.7 * s, 0], [-1.1 * s, 3.3 * s, .2 * s]], .06 * s, 4), 'bark', 0x6a5a50); return; }
  const th = (type === 'willow' ? 2.2 : 1.6) * s; S.put(tub([[0, 0, 0], [.12 * s, th * .5, .05 * s], [-.05 * s, th, 0]], .16 * s, 5), 'bark', 0x8a6f58);
  if (type === 'willow') { S.sph(1.2 * s, col, 0, th + .5 * s, 0, { s: [1, .6, 1], k: 'leaf' }); for (let k = 0; k < 8; k++) { const a = k / 8 * TAU; S.cone(.28 * s, 2.0 * s, col, Math.sin(a) * 1.0 * s, th - 1.3 * s, Math.cos(a) * 1.0 * s, { r: [PI, 0, 0], k: 'leaf', seg: 5 }); } return; }
  if (type === 'banana') { for (let k = 0; k < 6; k++) { const a = k / 6 * TAU; S.sph(1 * s, col, Math.sin(a) * .9 * s, th + .4 * s, Math.cos(a) * .9 * s, { s: [.42, .1, 1.3], r: [-.5, a, 0], k: 'leaf', w: 6, h: 4 }); } return; }
  for (let k = 0; k < 4; k++) { const a = k * 2.1, rr = k ? .7 * s : 0; S.sph((1.0 - k * .1) * s, k % 2 ? col : mixC(col, 0x3d5a48, .25), Math.sin(a) * rr, th + (.5 + (k === 0 ? .5 : 0) + k * .08) * s, Math.cos(a) * rr, { s: [1, .78, 1], k: 'leaf', w: 8, h: 6 }); }
  if (type === 'peach') for (let k = 0; k < 6; k++) { const a = k * 1.1; S.sph(.2 * s, 0xf2a0a0, Math.sin(a) * 1.15 * s, th + (.5 + (k % 3) * .35) * s, Math.cos(a) * 1.15 * s, { w: 6, h: 5 }); }
}
function rock(B, x, z, s = 1, seed = 1, col = 0xcfd3cc, y = 0) { const r = RNG(seed * 31 + 5); const g = new THREE.IcosahedronGeometry(1, 1); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const n = .75 + .5 * hash2(Math.round(p.getX(i) * 50) + seed, Math.round(p.getY(i) * 50 + p.getZ(i) * 31)); p.setXYZ(i, p.getX(i) * n, p.getY(i) * n, p.getZ(i) * n); } g.computeVertexNormals(); B.put(g, 'rock', col, x, y + s * .45, z, { s: [s * (.8 + r() * .5), s * (.6 + r() * .6), s * (.8 + r() * .5)], r: [0, r() * 6, 0] }); }
// ---- 山峰：高耸，皴纹，苔点，松 ----
function peakOne(B, x, y, z, h, r, seed, o = {}) {
  const rs = 12, hs = 9, lean = [(hash2(seed, 3) - .5) * .25, (hash2(seed, 7) - .5) * .2];
  const rad = (a, v) => { const base = r * (Math.pow(1 - v, .62) * .8 + .2 * (1 - v) + .035); const n = fbm(Math.cos(a) * 1.4 + seed * 1.31, Math.sin(a) * 1.4 + v * 3.2 + seed * 1.7, 3); return base * (.6 + .8 * n) * (1 + .15 * Math.sin(v * 11 + seed * 3 + a * 2)); };
  const surf = (a, v) => { const R = rad(a, v); return [Math.sin(a) * R + lean[0] * v * v * h, v * h, Math.cos(a) * R + lean[1] * v * v * h]; };
  const pos = [], uv = [], col = [], idx = [], c = new THREE.Color(), cb = new THREE.Color(o.base ?? 0xece8dc), cm = new THREE.Color(o.mid ?? 0xb9c6c2), ct = new THREE.Color(o.top ?? 0x7fa391);
  for (let j = 0; j <= hs; j++) { const v = Math.pow(j / hs, .85); for (let i = 0; i <= rs; i++) { const a = i / rs * TAU, p = surf(a, v); pos.push(p[0], p[1], p[2]); uv.push(i / rs * Math.max(2, Math.round(r / 2.2)), v * h / 8); const nn = fbm(a * 2 + seed, v * 6, 2); if (v < .5) c.copy(cb).lerp(cm, v * 2 * (.6 + nn * .6)); else c.copy(cm).lerp(ct, (v - .5) * 2 * (.5 + nn)); col.push(c.r, c.g, c.b); } }
  const top = surf(0, 1); pos.push(lean[0] * h, h * 1.01, lean[1] * h); uv.push(.5, h / 8); col.push(ct.r, ct.g, ct.b); const ti = (hs + 1) * (rs + 1);
  for (let j = 0; j < hs; j++) for (let i = 0; i < rs; i++) { const a = j * (rs + 1) + i, b = a + 1, d = a + rs + 1, e = d + 1; idx.push(a, b, d, b, e, d); }
  for (let i = 0; i < rs; i++) idx.push(hs * (rs + 1) + i, hs * (rs + 1) + i + 1, ti);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx); g.computeVertexNormals();
  B.put(g, o.k || 'peak', 0xffffff, x, y, z);
  const rr = RNG(seed * 131 + 7);
  for (let k = 0; k < (o.moss ?? 9); k++) { const p = surf(rr() * TAU, .55 + rr() * .43); B.sph(.3 + rr() * .35 * Math.min(2, r / 4), rr() < .5 ? 0x3f5d4a : 0x2c4338, x + p[0], y + p[1], z + p[2], { s: [1, .45, 1], w: 5, h: 4 }); }
  const np = o.pines ?? Math.round(2 + r * .3); for (let k = 0; k < np; k++) { const a = rr() * TAU, v = .3 + rr() * .62, p = surf(a, v); pine(B, x + p[0] * .92, y + p[1] - .3, z + p[2] * .92, clamp(h * .03 + .35, .6, 1.5) * (.7 + rr() * .6), seed * 17 + k, o.lo); }
  return surf;
}
function peak(B, x, z, h, r, seed, o = {}) { const y = o.y ?? (gh(B.base.elements[12] + x, B.base.elements[14] + z) - B.base.elements[13] - 1.2); peakOne(B, x, y, z, h, r, seed, o); const n = o.n ?? 3, rr = RNG(seed * 53 + 1); for (let k = 0; k < n; k++) { const a = rr() * TAU, d = r * (.55 + rr() * .5); SATPEAK(B, x + Math.sin(a) * d, y, z + Math.cos(a) * d, h * (.35 + rr() * .4), r * (.45 + rr() * .3), seed * 7 + k + 1, Object.assign({}, o, { pines: 1, moss: 5 })); } }
function cloudDeck(B, r, o = {}) { B.cyl(r * .94, r * .8, 1.4, o.col ?? 0xfdfcf8, 0, -1.4, 0, { k: 'cloud', seg: 22 }); const n = Math.round(r * 1.5), rr = RNG(r * 91 | 0); for (let k = 0; k < n; k++) { const a = k / n * TAU, s = r * .17 + rr() * r * .1; B.sph(s, 0xffffff, Math.sin(a) * r * .95, -.7 - rr() * .5, Math.cos(a) * r * .95, { s: [1.25, .6, 1.25], k: 'cloud', w: 9, h: 6 }); } for (let k = 0; k < n * .6; k++) { const a = rr() * TAU, d = rr() * r * .75; B.sph(r * .28, 0xf4f3ee, Math.sin(a) * d, -2.2 - rr(), Math.cos(a) * d, { s: [1.3, .55, 1.3], k: 'cloud', w: 9, h: 6 }); } }
// 祥云小朵
function cloudlet(B, x, y, z, s = 1, seed = 1) { const rr = RNG(seed); for (let k = 0; k < 5; k++) B.sph(s * (.9 + rr() * .5), 0xffffff, x + (k - 2) * s * 1.1, y + rr() * s * .4, z + (rr() - .5) * s, { s: [1.3, .55, 1], k: 'cloud', w: 8, h: 5 }); }
// 动态小件
function dyn(fn, key = 'plain') { const g = new GB(true); fn(g); return g.mesh(key); }
// 火焰
const FLAMES = [];
function flame(parent, x, y, z, s = 1, col = 0xe8662a) { const m = dyn(g => { g.k(.5, 1.6, col, 0, .8, 0, { seg: 6 }); g.k(.3, 1.0, 0xf2c04a, .12, .55, .1, { seg: 5 }); g.k(.28, .9, 0xd8402c, -.3, .5, -.1, { seg: 5 }); }, 'glow'); m.castShadow = false; m.position.set(x, y, z); m.userData.s = s; m.userData.ph = x * 3.1 + z * 1.7; m.scale.setScalar(s); parent.add(m); FLAMES.push(m); return m; }
function tickFlames(t) { for (const m of FLAMES) { if (!m.visible) continue; const s = m.userData.s * (m.userData.k ?? 1), ph = m.userData.ph; m.scale.set(s * (1 + Math.sin(t * 9 + ph) * .12), s * (1 + Math.sin(t * 7 + ph * 1.3) * .28), s * (1 + Math.cos(t * 8 + ph) * .12)); m.rotation.y = t * 2 + ph; } }
const SATPEAK = decorFn('sat', (...a) => peakOne(...a));
{ rock = decorFn('rock', rock); cloudlet = decorFn('cloud', cloudlet); pine = decorFn('pine', pine); tree = decorFn('tree', tree); peak = decorFn('peak', peak); }
