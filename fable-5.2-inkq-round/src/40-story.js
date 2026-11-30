// ============ 情节引擎 ============
let SIMQ = false; // 预演走位时不摆姿势，省时间
const angDiff = (a, b) => { let d = (a - b) % TAU; if (d > PI) d -= TAU; if (d < -PI) d += TAU; return d; };
const FIGHTY = new Set(['fight', 'spin', 'fan', 'cast', 'chop']);
function mkPuff() { const m = dyn(g => { for (let k = 0; k < 7; k++) { const a = k / 7 * TAU; g.s(.55, k % 2 ? 0xf4f2ec : 0xdcdad4, Math.sin(a) * .7, .9 + (k % 3) * .5, Math.cos(a) * .7, { w: 8, h: 6 }); } g.s(.8, 0xf4f2ec, 0, 1.2, 0, { w: 8, h: 6 }); }, 'glow'); m.castShadow = false; m.visible = false; return m; }
function initPlace(P, parent, batch) {
  P.group = new Group(); P.group.position.set(P.x, P.y, P.z); P.group.rotation.y = P.rot || 0; parent.add(P.group); P.group.updateMatrixWorld();
  P.o = {}; P.a = {}; P.list = [];
  const PM = new M4().makeTranslation(P.x, P.y, P.z).multiply(new M4().makeRotationY(P.rot || 0)); P.invM = PM.clone().invert();
  const B = Builder(batch, PM);
  if (P.build) P.build(B, P);
  let n = 0;
  for (const k in P.cast) {
    const [sp, x, z, o = {}] = P.cast[k]; const a = buildActor(sp); a.key = k; a.P = P; a.opt = o;
    a.init = { x, z, y: o.y || 0, ry: o.ry || 0, vis: o.vis !== 0, pose: o.pose || 'idle' }; a.bs = (sp.sc || 1) * (o.sc || 1); a.ph = hash2(P.i * 7 + n++, 3) * 6;
    P.group.add(a.root); P.a[k] = a; P.list.push(a);
  }
  P.puffs = [mkPuff(), mkPuff(), mkPuff()]; P.puffs.forEach(p => P.group.add(p));
  resetStory(P);
}
function resetStory(P) {
  for (const a of P.list) { const i = a.init; a.x = i.x; a.z = i.z; a.y = i.y; a.yaw = i.ry; a.k = 1; a.vis = i.vis; a.pose = i.pose; a.face = null; a.d = null; a.spin = 0; }
  P.bi = -1; nextBeat(P);
}
function nextBeat(P) {
  for (const a of P.list) { const d = a.d; if (!d) continue; if (d.to) { a.x = d.to[0]; a.z = d.to[1]; a.pose = d.pose || 'idle'; } else if (d.pose) a.pose = d.pose; if (d.face !== undefined) a.face = d.face; if (d.y !== undefined) a.y = d.y; if (d.sc !== undefined) a.k = d.sc; if (d.morph) { a.vis = false; a.k = 1; a.spin = 0; const o = P.a[d.morph]; o.vis = true; o.k = 1; o.x = a.x; o.z = a.z; o.y = a.y; if (d.face !== undefined) o.face = d.face; } a.d = null; }
  P.bi++; if (P.bi >= P.beats.length) { resetStory(P); return; }
  P.bt = 0; const b = P.beats[P.bi], D = b[2] || {};
  for (const a of P.list) { const d = D[a.key] || null; a.d = d; if (d) { if (d.at) { a.x = d.at[0]; a.z = d.at[1]; } if (d.vis !== undefined) a.vis = !!d.vis; if (d.y0 !== undefined) a.y = d.y0; if (d.sc0 !== undefined) a.k = d.sc0; if (d.ry !== undefined) a.yaw = d.ry; } a.fx = a.x; a.fz = a.z; a.fy = a.y; a.fk = a.k; }
}
function wpt(a, k, r) { return [a.init.x + (hash2(k, a.ph * 100 | 0) - .5) * 2 * r, a.init.z + (hash2(k + 31, a.ph * 77 | 0) - .5) * 2 * r]; }
const _lcv = new V3();
function updatePlace(P, dt, t, cam) {
  P.bt += dt; let b = P.beats[P.bi]; if (P.bt >= b[0]) { nextBeat(P); b = P.beats[P.bi]; }
  const u = clamp(P.bt / b[0]); let pi = 0; for (const p of P.puffs) p.visible = false;
  for (const a of P.list) {
    const d = a.d; let pose = a.pose, tyaw = null, moving = false, face = d && d.face !== undefined ? d.face : a.face;
    if (d) {
      const m = clamp(u / (d.mv || .8)), e = ease(m);
      if (d.to) { a.x = lerp(a.fx, d.to[0], e); a.z = lerp(a.fz, d.to[1], e); const dx = d.to[0] - a.fx, dz = d.to[1] - a.fz; if (m < 1 && Math.abs(dx) + Math.abs(dz) > .05) { moving = true; pose = d.mp || 'walk'; tyaw = Math.atan2(dx, dz); } else pose = d.pose || 'idle'; }
      else if (d.pose) pose = d.pose;
      if (d.y !== undefined) a.y = lerp(a.fy, d.y, e);
      if (d.sc !== undefined) a.k = lerp(a.fk, d.sc, e);
      if (d.morph) { const mm = clamp(P.bt / 1.6), o = P.a[d.morph]; a.k = a.fk * (1 - sstep(0, .5, mm)); a.spin = mm * 14; o.x = a.x; o.z = a.z; o.y = a.y; o.vis = mm > .45; o.k = sstep(.45, 1, mm); o.yaw = a.yaw; if (mm >= 1) a.vis = false; if (mm < 1 && pi < 3) { const p = P.puffs[pi++]; p.visible = true; p.position.set(a.x, a.y, a.z); p.scale.setScalar(Math.sin(mm * PI) * 1.7 * Math.max(a.bs, o.bs) + .01); p.rotation.y = t * 3; } }
    } else if (a.opt.wander) { const T = t * .22 + a.ph, k = Math.floor(T), f = T - k, p0 = wpt(a, k - 1, a.opt.wander), p1 = wpt(a, k, a.opt.wander), m = clamp(f * 2); a.x = lerp(p0[0], p1[0], ease(m)); a.z = lerp(p0[1], p1[1], ease(m)); if (m < 1) { moving = true; pose = a.opt.wp || 'walk'; tyaw = Math.atan2(p1[0] - p0[0], p1[1] - p0[1]); } }
    else if (a.opt.swim) { const s = a.opt.swim, ang = t * s[1] + a.ph; a.x = a.init.x + Math.sin(ang) * s[0]; a.z = a.init.z + Math.cos(ang) * s[0] * .6; a.y = a.init.y + Math.sin(t * .8 + a.ph) * (s[2] || .5); tyaw = ang + PI / 2 * Math.sign(s[1]); moving = true; }
    if (!moving && face != null) {
      if (typeof face === 'string') { const o = P.a[face]; tyaw = Math.atan2(o.x - a.x, o.z - a.z); const lc = P.group.worldToLocal(_lcv.set(cam.x, cam.y, cam.z)), cy = Math.atan2(lc.x - a.x, lc.z - a.z); tyaw += angDiff(cy, tyaw) * (FIGHTY.has(pose) ? .5 : .32); }
      else tyaw = face;
    }
    if (tyaw != null) a.yaw += angDiff(tyaw, a.yaw) * Math.min(1, dt * 9);
    const sc = a.bs * a.k, vis = a.vis && sc > .02; a.root.visible = vis;
    if (vis) { const fl = a.opt.clip ? 0 : floorAt(P, a.x, a.z); a.fl = a.fl === undefined || dt > .5 ? fl : a.fl + (fl - a.fl) * Math.min(1, dt * 12); a.root.position.set(a.x, a.y + a.fl, a.z); a.root.rotation.y = a.yaw + a.spin; a.root.scale.setScalar(sc); if (!SIMQ) poseActor(a, pose, t); }
  }
  if (P.tick) P.tick(P, P.bi, u, t, P.bt);
}
