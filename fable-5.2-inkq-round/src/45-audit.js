// ============ 穿模自查（只在网址带 ?audit 时可用） ============
// 逐处把情节从头演一遍，每 0.3 秒检查：人物身体里有没有景物（竖直射线）、脚有没有埋进地形、
// 人和人有没有叠在一起、默认镜头到人物胸口之间有没有景物挡着、人物有没有出画或贴边。
function audit(opt = {}) {
  const DS = new THREE.MeshBasicMaterial({ side: THREE.DoubleSide });
  const rc = new THREE.Raycaster(), up = new V3(0, 1, 0), tmp = new V3(), tmp2 = new V3(), sph0 = new THREE.Sphere();
  const SKIPK = new Set(['glow', 'cloud']);
  const mkProxy = (r, owner) => { if (grpCut(r.grp)) return null; const g = r.g; g.computeBoundingSphere(); sph0.copy(g.boundingSphere).applyMatrix4(r.m); if (sph0.radius < .12) return null; const m = new Mesh(g, DS); m.matrixAutoUpdate = false; m.matrix.copy(r.m); m.matrixWorld.copy(r.m); m.userData = { key: r.key, owner, c: sph0.center.clone(), r: sph0.radius }; return m; };
  const scat = []; for (const r of SCAT_REC) { const m = mkProxy(r, 'scatter'); if (m) scat.push(m); }
  const out = [], only = opt.ids ? new Set(opt.ids) : null, asp = opt.aspect || 16 / 9;
  for (const P of PLACES) {
    if (only && !only.has(P.id)) continue;
    const solids = [];
    for (const r of P.rec || []) { const m = mkProxy(r, P.id); if (m) solids.push(m); }
    for (const m of scat) if (Math.hypot(m.userData.c.x - P.x, m.userData.c.z - P.z) < P.r + 30 + m.userData.r) solids.push(m);
    // 本处会动的景物（O() 放的），按当前位置检查
    const dyns = []; const actorRoots = new Set(P.list.map(a => a.root)); const puffs = new Set(P.puffs);
    for (const k in P.o) { const o = P.o[k]; o.traverse(c => { if (c.isMesh) { const m = new Mesh(c.geometry, DS); m.matrixAutoUpdate = false; m.userData = { key: 'dyn', owner: P.id, name: k, src: c }; dyns.push(m); } }); }
    const syncDyn = () => { P.group.updateMatrixWorld(true); for (const m of dyns) { m.matrixWorld.copy(m.userData.src.matrixWorld); m.visible = isVis(m.userData.src); } };
    const isVis = o => { for (let q = o; q; q = q.parent) if (!q.visible) return false; return true; };
    // 默认镜头
    const tg = camTarget(P), cp = camOf(P, asp);
    const C = new THREE.PerspectiveCamera(38, asp, .4, 3000); C.position.copy(cp); C.lookAt(tg); C.updateMatrixWorld(); C.updateProjectionMatrix();
    resetStory(P); const total = P.beats.reduce((s, b) => s + b[0], 0); let t = 0, step = 0; const dt = .1;
    const agg = {}; const note = (type, a, extra, piece) => { const id = type + '|' + a.key + '|' + (piece ? piece.userData.owner + ':' + (piece.userData.name || piece.userData.key) + '@' + pieceLoc(P, piece) : ''); const e = agg[id] || (agg[id] = { type, actor: a.key, name: a.sp.n, beats: new Set(), n: 0, piece: piece ? { owner: piece.userData.owner, key: piece.userData.key, name: piece.userData.name, loc: pieceLoc(P, piece), r: +(piece.userData.r || 0).toFixed(1) } : null, ex: extra }); e.n++; e.beats.add(P.bi); };
    let samples = 0;
    while (t < total - .05) {
      updatePlace(P, dt, t, cp); t += dt; step++;
      if (step % 3) continue; samples++; syncDyn();
      const vis = P.list.filter(a => a.root.visible && a.root.scale.x > .3);
      for (const a of vis) {
        const sc = a.root.scale.x, wp = a.root.getWorldPosition(tmp.set(0, 0, 0)).clone(), feet = wp.y, rad = .26 * sc * (a.fat || 1), hgt = 1.55 * sc;
        // 剧本有意为之的不查：压在山下、泡在水里、掉进洞里（y 设成负数），或标了 clip
        const meant = a.opt.clip || (a.d && a.d.clip) || a.y < -.05;
        // 1 身体里的景物
        let hit = null;
        for (const [ox, oz] of [[0, 0], [rad, 0], [-rad, 0], [0, rad], [0, -rad]]) {
          rc.set(tmp2.set(wp.x + ox, feet + .3 * sc, wp.z + oz), up); rc.near = 0; rc.far = hgt;
          const hs = rc.intersectObjects(solids, false).filter(h => !SKIPK.has(h.object.userData.key));
          const hd = rc.intersectObjects(dyns.filter(m => m.visible), false);
          const h = hs[0] || hd[0]; if (h) { hit = h; break; }
        }
        if (hit && !meant) note('穿景', a, { at: [+a.x.toFixed(1), +a.z.toFixed(1)], y: +a.y.toFixed(1) }, hit.object);
        // 2 脚埋进地形
        if (!meant && !P.sky && !P.sea && !P.deep) { const g = gh(wp.x, wp.z); if (g > feet + .3 * sc) note('入地', a, { at: [+a.x.toFixed(1), +a.z.toFixed(1)], depth: +(g - feet).toFixed(2) }); }
        // 3 镜头遮挡
        const chest = new V3(wp.x, feet + 1.1 * sc, wp.z), dir = chest.clone().sub(cp), L0 = dir.length(); dir.normalize();
        rc.set(cp, dir); rc.near = 0; rc.far = L0 - .6 * sc;
        const occ = rc.intersectObjects(solids, false).filter(h => h.object.userData.key !== 'glow')[0] || rc.intersectObjects(dyns.filter(m => m.visible), false)[0];
        if (occ) note('遮挡', a, { at: [+a.x.toFixed(1), +a.z.toFixed(1)] }, occ.object);
        // 4 出画或贴边
        const nd = chest.clone().project(C); if (Math.abs(nd.x) > .9 || Math.abs(nd.y) > .88 || nd.z > 1) note('出画', a, { ndc: [+nd.x.toFixed(2), +nd.y.toFixed(2)] });
      }
      // 5 人叠人
      for (let i = 0; i < vis.length; i++) for (let j = i + 1; j < vis.length; j++) {
        const A = vis[i], Bq = vis[j]; if (A.opt.swim || Bq.opt.swim) continue; const sa = A.root.scale.x, sb = Bq.root.scale.x;
        const d = Math.hypot(A.root.position.x - Bq.root.position.x, A.root.position.z - Bq.root.position.z), dy = Math.abs(A.root.position.y - Bq.root.position.y);
        if (d < .32 * (sa * (A.fat || 1) + sb * (Bq.fat || 1)) && dy < 1.2 * Math.min(sa, sb)) note('人叠人', A, { with: Bq.key, d: +d.toFixed(2) });
      }
    }
    const items = Object.values(agg).map(e => Object.assign(e, { beats: [...e.beats], frac: +(e.n / samples).toFixed(2) })).sort((a, b) => b.n - a.n);
    out.push({ id: P.id, name: P.name, samples, items });
    resetStory(P);
  }
  return out;
}
function pieceLoc(P, m) { const c = m.userData.c ? m.userData.c.clone() : new V3().setFromMatrixPosition(m.matrixWorld); P.group.worldToLocal(c); return [+c.x.toFixed(1), +c.y.toFixed(1), +c.z.toFixed(1)]; }
