// ============ 界面与交互 ============
const $ = id => document.getElementById(id);
const elSub = $('sub'), elTip = $('tip'), elCard = $('card'), elStrip = $('strip');
// 地名条
const barItems = [];
function buildBar() {
  const mk = (label, P) => { const b = document.createElement('button'); b.className = 'it'; b.textContent = label; b.addEventListener('click', () => { if (stripDrag.moved) return; goPlace(P); setActiveBar(P, true); }); elStrip.appendChild(b); barItems.push({ b, P }); };
  mk('全景', null); for (const P of PLACES) mk(P.name, P);
}
function setActiveBar(P, scroll) { for (const it of barItems) { const on = it.P === P; it.b.classList.toggle('on', on); if (on && scroll) { const x = it.b.offsetLeft - elStrip.clientWidth / 2 + it.b.offsetWidth / 2; elStrip.scrollTo({ left: x, behavior: 'smooth' }); } } }
const stripDrag = { on: false, x: 0, s: 0, moved: false };
elStrip.addEventListener('pointerdown', e => { stripDrag.on = true; stripDrag.x = e.clientX; stripDrag.s = elStrip.scrollLeft; stripDrag.moved = false; });
addEventListener('pointermove', e => { if (!stripDrag.on) return; const dx = e.clientX - stripDrag.x; if (Math.abs(dx) > 5) stripDrag.moved = true; if (stripDrag.moved) elStrip.scrollLeft = stripDrag.s - dx; });
addEventListener('pointerup', () => { stripDrag.on = false; setTimeout(() => stripDrag.moved = false, 30); });
elStrip.addEventListener('wheel', e => { e.preventDefault(); e.stopPropagation(); elStrip.scrollLeft += Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY; }, { passive: false });
$('bl').addEventListener('click', () => elStrip.scrollBy({ left: -elStrip.clientWidth * .8, behavior: 'smooth' }));
$('br').addEventListener('click', () => elStrip.scrollBy({ left: elStrip.clientWidth * .8, behavior: 'smooth' }));
// 收起
$('introT').addEventListener('click', () => $('intro').classList.toggle('shut'));
$('viewT').addEventListener('click', () => $('view').classList.toggle('shut'));
$('cardX').addEventListener('click', () => elCard.classList.remove('show'));
if (MOBILE) { $('intro').classList.add('shut'); $('view').classList.add('shut'); }
// 滑杆
const sZ = $('sZ'), sP = $('sP'), sY = $('sY'); let sliding = false;
const z2d = v => Math.exp(lerp(Math.log(MIN_D), Math.log(PANO.dist), v / 1000)), d2z = d => (Math.log(d) - Math.log(MIN_D)) / (Math.log(PANO.dist) - Math.log(MIN_D)) * 1000;
for (const s of [sZ, sP, sY]) { s.addEventListener('pointerdown', () => sliding = true); s.addEventListener('input', () => { fly = null; userMoved = true; V.dist = z2d(1000 - +sZ.value); V.pitch = +sP.value * PI / 180; V.yaw = +sY.value * PI / 180; }); }
addEventListener('pointerup', () => sliding = false);
function syncSliders() { if (sliding) return; sZ.value = 1000 - d2z(V.dist); sP.value = V.pitch * 180 / PI; let y = ((V.yaw * 180 / PI + 180) % 360 + 360) % 360 - 180; sY.value = y; }
// 指针：左键平移，右键/Shift 旋转，滚轮缩放，双指缩放旋转
const ptrs = new Map(); let pinch = null, downAt = null, hoverXY = null;
canvas.addEventListener('contextmenu', e => e.preventDefault());
canvas.addEventListener('pointerdown', e => { canvas.setPointerCapture(e.pointerId); ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY, b: e.button, sh: e.shiftKey }); downAt = { x: e.clientX, y: e.clientY, t: performance.now(), moved: false }; pinch = null; elTip.classList.remove('show'); });
canvas.addEventListener('pointermove', e => {
  const p = ptrs.get(e.pointerId); if (!p) { if (e.pointerType === 'mouse') hoverXY = { x: e.clientX, y: e.clientY }; return; }
  const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY;
  if (downAt && Math.hypot(e.clientX - downAt.x, e.clientY - downAt.y) > 5) downAt.moved = true;
  if (!downAt || !downAt.moved) return; fly = null; userMoved = true;
  if (ptrs.size >= 2) {
    const [a, b] = [...ptrs.values()]; const d = Math.hypot(a.x - b.x, a.y - b.y), ang = Math.atan2(b.y - a.y, b.x - a.x), my = (a.y + b.y) / 2;
    if (pinch) { V.dist *= pinch.d / Math.max(20, d); V.yaw -= angDiff(ang, pinch.ang); V.pitch += (my - pinch.my) * .004; }
    pinch = { d, ang, my }; return;
  }
  if (p.b === 2 || p.sh || e.shiftKey) { V.yaw -= dx * .0055; V.pitch += dy * .0045; }
  else { const s = V.dist * 2 * Math.tan(cam.fov * PI / 360) / innerHeight, sy = s / Math.max(.3, Math.sin(V.pitch)); const cy = Math.cos(V.yaw), sn = Math.sin(V.yaw); V.tx -= cy * dx * s + sn * dy * sy; V.tz -= -sn * dx * s + cy * dy * sy; { const rr = Math.hypot(V.tx, V.tz), lim = 238; if (rr > lim) { V.tx *= lim / rr; V.tz *= lim / rr; } } V.ty = lerp(V.ty, surfY(V.tx, V.tz) + 2.6, .12); }
});
const endPtr = e => { const had = ptrs.delete(e.pointerId); pinch = null; if (had && downAt && !downAt.moved && performance.now() - downAt.t < 500 && ptrs.size === 0) clickAt(e.clientX, e.clientY, e.pointerType); };
canvas.addEventListener('pointerup', endPtr); canvas.addEventListener('pointercancel', e => { ptrs.delete(e.pointerId); pinch = null; });
canvas.addEventListener('pointerleave', () => { hoverXY = null; elTip.classList.remove('show'); });
canvas.addEventListener('wheel', e => { e.preventDefault(); fly = null; userMoved = true; V.dist *= Math.exp(e.deltaY * (e.ctrlKey ? .01 : .0013)); }, { passive: false });
const keys = new Set();
addEventListener('keydown', e => { if (e.key.startsWith('Arrow')) { keys.add(e.key); e.preventDefault(); } if (e.key === 'Escape') elCard.classList.remove('show'); });
addEventListener('keyup', e => keys.delete(e.key));
function stepKeys(dt) { if (!keys.size) return; fly = null; userMoved = true; if (keys.has('ArrowLeft')) V.yaw -= dt * 1.2; if (keys.has('ArrowRight')) V.yaw += dt * 1.2; if (keys.has('ArrowUp')) V.pitch += dt * .8; if (keys.has('ArrowDown')) V.pitch -= dt * .8; }
// 拾取
const ray = new THREE.Raycaster(), _nd = new V2(), _sp = new THREE.Sphere();
function pick(x, y) {
  _nd.set(x / innerWidth * 2 - 1, -(y / innerHeight) * 2 + 1); ray.setFromCamera(_nd, cam);
  const roots = []; let bestP = null, bestD = 1e9;
  for (const P of PLACES) { _sp.center.set(P.x, P.y + 3, P.z); _sp.radius = P.r + 5; if (!ray.ray.intersectsSphere(_sp)) continue; for (const a of P.list) if (a.root.visible) roots.push(a.root); _sp.radius = P.r * .85; _sp.center.y = P.y + 2; if (ray.ray.intersectsSphere(_sp)) { const d = cam.position.distanceTo(_sp.center); if (d < bestD) { bestD = d; bestP = P; } } }
  if (roots.length) { const hit = ray.intersectObjects(roots, true)[0]; if (hit) { let o = hit.object; while (o && !o.userData.actor) o = o.parent; if (o) return { a: o.userData.actor, P: o.userData.actor.P }; } }
  return bestP ? { P: bestP } : null;
}
function showTip(txt, x, y) { elTip.textContent = txt; elTip.style.left = Math.min(innerWidth - 120, x + 14) + 'px'; elTip.style.top = (y + 16) + 'px'; elTip.classList.add('show'); }
function clickAt(x, y, type) {
  const h = pick(x, y); if (!h) { elCard.classList.remove('show'); return; }
  if (h.a) { const n = h.a.sp.n; $('cardN').textContent = n; $('cardW').textContent = '在' + h.P.name; $('cardT').textContent = h.a.sp.bio || BIO[n] || (h.P.name + '故事里的' + n + '。'); elCard.classList.add('show'); }
  else { if (V.dist > 150) { goPlace(h.P); setActiveBar(h.P, true); } if (type !== 'mouse') { showTip(h.P.name, x, y); setTimeout(() => elTip.classList.remove('show'), 1600); } }
}
function stepHover() { if (!hoverXY || ptrs.size) return; const h = pick(hoverXY.x, hoverXY.y); if (h) { showTip(h.a ? h.a.sp.n : h.P.name, hoverXY.x, hoverXY.y); canvas.style.cursor = h.a ? 'pointer' : 'grab'; } else { elTip.classList.remove('show'); canvas.style.cursor = 'grab'; } hoverXY = null; }
// 字幕
let subTxt = '', subP = null;
function stepSub(e) {
  let P = null, bd = 1e9; if (V.dist < 170) for (const q of PLACES) { const d = Math.hypot(e.x - q.x, e.z - q.z) + Math.abs(e.y - q.y) * .6; if (d < q.r + 14 && d < bd) { bd = d; P = q; } }
  const txt = P ? P.beats[P.bi][1] : '';
  if (txt !== subTxt) { subTxt = txt; elSub.classList.remove('show'); clearTimeout(stepSub.tm); stepSub.tm = setTimeout(() => { elSub.textContent = subTxt; if (subTxt) elSub.classList.add('show'); }, 260); }
  if (!fly && userMoved) { const A = V.dist > PANO.dist * .7 ? null : P; if (A !== active && (A || V.dist > PANO.dist * .7)) { active = A; setActiveBar(A, true); } }
}
// ============ 主循环 ============
let lastT = 0, simT = 0; const dbg = { pause: false, frames: 0 };
function frame(now) {
  requestAnimationFrame(frame);
  const dt = Math.min(.05, (now - lastT) / 1000 || .016); lastT = now; if (!dbg.pause) simT += dt; uTime.value = simT;
  stepFly(dt); stepKeys(dt); const e = applyCam();
  if (!dbg.pause) for (const P of PLACES) updatePlace(P, dt, simT, cam.position);
  tickFlames(simT);
  const u = postMat.uniforms; u.ivp.value.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse).invert(); u.cam.value.copy(cam.position); u.near.value = cam.near; u.far.value = cam.far; u.cdist.value = V.dist; u.focus.value.set(e.x, e.y, e.z);
  renderer.setRenderTarget(RT); renderer.clear(); renderer.render(scene, cam); renderer.setRenderTarget(null); renderer.render(postScene, postCam);
  stepHover(); stepSub(e); syncSliders(); dbg.frames++;
}
function boot() {
  buildWorld(); buildBar(); resize(); addEventListener('resize', resize); setActiveBar(null, false);
  Object.assign(V, PANO); applyCam();
  $('load').classList.add('gone'); requestAnimationFrame(frame);
  window.__xyj = { V, PLACES, PL, dbg, audit, floorAt, goPlace, renderer, cam, PANO, flyTo, stopFly() { fly = null; }, seek(id, bi, u = .6) { const P = PL[id]; resetStory(P); let g = 0; while ((P.bi < bi || P.bt < P.beats[P.bi][0] * u) && g++ < 4000) { simT += .05; updatePlace(P, .05, simT, cam.position); if (P.bi > bi) break; } }, jump(id) { const P = PL[id]; goPlace(P, false); if (fly) { fly.t = fly.dur; stepFly(0); } } };
}
(document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(() => setTimeout(boot, 30));
