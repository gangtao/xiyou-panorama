// ============ 圆形地图：重新布局各处（螺旋取经路，错落朝向） ============
const LAND_R = 172;
function coastR(a) { return LAND_R + 9 * Math.sin(a * 3 + .7) + 6 * Math.sin(a * 7 + 2) + 4 * Math.sin(a * 11); }
function L(P, lx, lz) { const c = Math.cos(P.rot || 0), s = Math.sin(P.rot || 0); return [P.x + lx * c + lz * s, P.z - lx * s + lz * c]; }
(function layout() {
  const jit = (i, k) => hash2(i * 13 + k, 77) - .5;
  const polar = (r, a) => [r * Math.cos(a), r * Math.sin(a)];
  const out = (P, a, j = 0) => { P.rot = PI / 2 - a + j; };   // 局部 +z 朝外
  // 海上和海底：东边的海
  const sea = { hgs: [212, -.08], dhlg: [214, .42], pts: [208, -.62] };
  for (const id in sea) { const P = PL[id], [r, a] = sea[id]; [P.x, P.z] = polar(r, a); out(P, a); }
  // 天上：云岛浮在大陆北面上空，高低错落
  const sky = [['tg', 120, -1.35, 54], ['lxbd', 92, -1.62, 64], ['pty', 128, -1.9, 57], ['dntg', 96, -1.15, 50], ['dsg', 70, -2.05, 68], ['ghg', 56, -1.25, 74]];
  for (const [id, r, a, y] of sky) { const P = PL[id]; [P.x, P.z] = polar(r, a); P.y = y; P.rot = 0; }
  // 地府：大陆东北角的深坑
  { const P = PL.df; [P.x, P.z] = polar(116, -.55); out(P, -.55, .3); }
  // 地上：从东岸长安起，逆时针盘向中心的灵山
  const ids = ['ca', 'wxs', 'ycj', 'hfs', 'glz', 'hfl', 'lsh', 'wzg', 'bhl', 'pds', 'hyd', 'ccg', 'tth', 'jds', 'neg', 'hys', 'xlys', 'psd', 'stl', 'bqg', 'wdd'];
  const N = ids.length, a0 = .62, turns = 1.62, r0 = 146, r1 = 44;
  ids.forEach((id, i) => {
    const t = i / (N - 1), a = a0 + t * turns * TAU, r = lerp(r0, r1, Math.pow(t, .85)) + jit(i, 1) * 10;
    const P = PL[id]; [P.x, P.z] = polar(r, a + jit(i, 2) * .06); out(P, a, jit(i, 3) * .9);
  });
  { const P = PL.ls; P.x = 6; P.z = -4; P.rot = .5; P.gy = 4.5; P.y = 4.5; }
  // 地府深坑、龙宫水洞
  SEAHOLE.c = [PL.dhlg.x, PL.dhlg.z]; SEAHOLE.a = [PL.dhlg.x, PL.dhlg.z];
  { const a = Math.atan2(PL.dhlg.z, PL.dhlg.x), r = coastR(a) + 4; SEAHOLE.b = [r * Math.cos(a), r * Math.sin(a)]; }
  SEAHOLE.c2 = [PL.df.x, PL.df.z];
  ISLES.length = 0; ISLES.push({ x: PL.hgs.x, z: PL.hgs.z, r: 27, h: 2 }, { x: PL.pts.x, z: PL.pts.z, r: 20, h: 2 });
  // 河：沿本处局部 +z（朝外）流出去，末端成湖
  RIVERS.length = 0;
  const riv = (P, lx, lz0, len, w, d) => { const a = L(P, lx, lz0), b = L(P, lx, lz0 + len); RIVERS.push({ a, b, w, d }); };
  riv(PL.ycj, 0, -6, 46, 3.4, -3); riv(PL.lsh, 0, -28, 72, 6, -3); riv(PL.tth, 0, -28, 72, 6.5, -3); riv(PL.ls, 22, -40, 34, 2.6, -2);
})();
