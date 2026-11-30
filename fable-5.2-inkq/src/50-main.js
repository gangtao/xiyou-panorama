// ============ 组装世界 ============
const scene = new THREE.Scene(), worldG = new Group(); scene.add(worldG);
scene.add(new THREE.HemisphereLight(0xffffff, 0xe6dccb, 1.55));
const sun = new THREE.DirectionalLight(0xfff3df, 1.95); scene.add(sun, sun.target);
const SUN_DIR = new V3(-.42, 1, .58).normalize();
let PATH_PTS = [];
function nearPlace(x, z, m) { for (const P of PLACES) { if (P.sky) continue; if (Math.hypot(x - P.x, z - P.z) < P.r + m) return true; } return false; }
function pathDist(x, z) { let d = 1e9; for (let i = 0; i < PATH_PTS.length; i += 3) { const p = PATH_PTS[i]; d = Math.min(d, Math.hypot(x - p.x, z - p.z)); } return d; }
function buildPath(batch) {
  const cps = []; for (const P of PLACES) { if (P.sky || P.sea || P.deep) continue; const s = P.id === 'ls' ? 0 : 1; cps.push(new V3(P.x + 13, 0, P.z + 7)); cps.push(new V3(P.x, 0, P.z + 7.6)); if (s) cps.push(new V3(P.x - 13, 0, P.z + 7)); }
  if (cps.length < 4) return;
  const cv3 = new THREE.CatmullRomCurve3(cps, false, 'catmullrom', .5); PATH_PTS = cv3.getSpacedPoints(1700);
  const g = new GB(true); let prev = null;
  for (let i = 0; i < PATH_PTS.length; i++) {
    const p = PATH_PTS[i], q = PATH_PTS[Math.min(i + 1, PATH_PTS.length - 1)], o = PATH_PTS[Math.max(i - 1, 0)]; const tx = q.x - o.x, tz = q.z - o.z, l = Math.hypot(tx, tz) || 1, nx = -tz / l, nz = tx / l, w = .85 + .25 * Math.sin(i * .21);
    const a = [p.x + nx * w, 0, p.z + nz * w], b = [p.x - nx * w, 0, p.z - nz * w]; a[1] = gh(a[0], a[2]) + .16; b[1] = gh(b[0], b[2]) + .16; const cur = (a[1] > .5 && b[1] > .5) ? [a, b] : null;
    if (cur && prev) { const [pa, pb] = prev; for (const v of [pa, a, pb, pb, a, b]) { g.vp.push(v[0], v[1], v[2]); g.vn.push(0, 1, 0); g.vu.push(v[0] / 6, v[2] / 6); const sh = .9 + .1 * Math.sin(i * .9); g.vc.push(.76 * sh, .60 * sh, .36 * sh); } }
    prev = cur;
  }
  const m = g.mesh('ground', false); m.material = MAT.path; worldG.add(m);
}
MAT.path = mask(new THREE.MeshToonMaterial({ vertexColors: true, map: T.ground, gradientMap: gradTex, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), 1);
function scatter(batch) {
  const B = Builder(batch, new M4()), r = RNG(2024);
  const skyZone = (x, z) => x > 20 && x < 260 && z < -50;
  for (let x = -376; x <= 196; x += 12 + r() * 9) { const z = -72 - r() * 30; if (nearPlace(x, z, 14)) continue; const h = (24 + r() * 30) * (skyZone(x, z) ? .7 : 1); peak(B, x, z, h, 6 + r() * 4.5, (x * 3 | 0) + 700, { lo: 1, n: 2 + (r() * 3 | 0) }); }
  for (let x = -376; x <= 190; x += 15 + r() * 12) { const z = -112 - r() * 34; if (nearPlace(x, z, 12)) continue; const h = (38 + r() * 34) * (skyZone(x, z) ? .58 : 1); peak(B, x, z, h, 8 + r() * 5, (x * 5 | 0) + 900, { lo: 1, n: 3, mid: 0xb4c2c6, top: 0x7896a0 }); }
  for (let x = -372; x <= 190; x += 15 + r() * 12) { const z = 92 + r() * 46; if (nearPlace(x, z, 12)) continue; peak(B, x, z, 8 + r() * 12, 5 + r() * 4, (x * 7 | 0) + 300, { lo: 1, n: 2 }); }
  for (const P of PLACES) { if (P.sky || P.sea || P.deep) continue; for (const s of [-1, 1]) { const x = P.x + s * 22 + (r() - .5) * 3, z = P.z + (P.z > 0 ? 1 : -1) * (5 + r() * 9); if (nearPlace(x, z, 4.5) || pathDist(x, z) < 6.5 || x > 185) continue; peak(B, x, z, 11 + r() * 10, 4 + r() * 2, (x * 11 | 0) + 100, { lo: 1, n: 1 + (r() * 2 | 0) }); } }
  for (const [x, z, h, rr] of [[318, 48, 16, 6], [338, -108, 22, 7], [296, 122, 14, 6], [352, 20, 10, 5], [228, 44, 9, 4], [276, -112, 12, 5], [342, 96, 18, 6]]) peak(B, x, z, h + 16, rr, x + z | 0, { lo: 1, y: -17, n: 2 });
  let n = 0; for (let k = 0; k < 2600 && n < 620; k++) { const x = WORLD.x0 + 8 + r() * (WORLD.x1 - WORLD.x0 - 16), z = WORLD.z0 + 8 + r() * (WORLD.z1 - WORLD.z0 - 16), h = gh(x, z); if (h < 1 || nearPlace(x, z, 2) || pathDist(x, z) < 2.6) continue; if (Math.hypot(x - 160, z + 62) < 26) continue; const q = r(); n++; if (q < .4) pine(B, x, h, z, .7 + r() * .7, k, true); else if (q < .82) tree(B, x, z, .7 + r() * .7, [0x9ab890, 0xa8c49a, 0x8aae8a, 0xc0c890, 0xd8b890][k % 5], 'round', h); else rock(B, x, z, .6 + r() * 1.2, k, 0xcfd3cc, h); }
  for (let k = 0; k < 16; k++) cloudlet(B, 30 + r() * 230, 34 + r() * 30, -60 - r() * 70, 1.6 + r() * 2, k + 50);
}
function buildWorld() {
  const batch = new Batch();
  for (const P of PLACES) initPlace(P, worldG, batch);
  buildTerrain(worldG); buildWater(worldG); buildPath(batch); scatter(batch); batch.build(worldG);
  atlasTex.needsUpdate = true;
}

// ============ 渲染：分阶着色 + 后期水墨 ============
const canvas = document.getElementById('c');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
const MOBILE = matchMedia('(pointer:coarse)').matches || innerWidth < 720;
renderer.setPixelRatio(Math.min(devicePixelRatio || 1, MOBILE ? 1.5 : 2));
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap; renderer.setClearColor(0xffffff, 0);
sun.castShadow = true; sun.shadow.mapSize.set(MOBILE ? 1024 : 2048, MOBILE ? 1024 : 2048); sun.shadow.bias = -.0005; sun.shadow.normalBias = .06;
const cam = new THREE.PerspectiveCamera(38, 1, 1, 3000);
let RT = null;
const paperTex = (() => { const S = 512, c = cv(S, S, g => { const im = g.createImageData(S, S), d = im.data; for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const i = (y * S + x) * 4; const fine = .5 + (hash2(x, y) - .5) * .5 + (fbm(x * .35, y * .09, 2) - .5) * .5 + (fbm(x * .05 + 9, y * .3, 2) - .5) * .3; d[i] = clamp(fine) * 255; d[i + 1] = clamp(fbm(x / S * 7 + 3, y / S * 7 + 1, 5) * 1.25 - .12) * 255; d[i + 2] = clamp(fbm(x * .16 + 40, y * .012 + 7, 4) * .7 + fbm(x * .5, y * .04 + 3, 2) * .4) * 255; d[i + 3] = 255; } g.putImageData(im, 0, 0); }); const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.MirroredRepeatWrapping; t.colorSpace = THREE.NoColorSpace; return t; })();
const postMat = new THREE.ShaderMaterial({
  depthTest: false, depthWrite: false,
  uniforms: { tC: { value: null }, tD: { value: null }, tP: { value: paperTex }, ivp: { value: new M4() }, cam: { value: new V3() }, res: { value: new V2(1, 1) }, near: { value: 1 }, far: { value: 3000 }, time: uTime, cdist: { value: 600 }, pxs: { value: 1 }, focus: { value: new V3() }, bnd: { value: new THREE.Vector4(WORLD.x0, WORLD.x1, WORLD.z0, WORLD.z1) } },
  vertexShader: `varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`,
  fragmentShader: `precision highp float;
uniform sampler2D tC,tD,tP;uniform mat4 ivp;uniform vec3 cam,focus;uniform vec2 res;uniform float near,far,time,cdist,pxs;uniform vec4 bnd;varying vec2 vUv;
float W(float d){return (far-d*(far-near))/(near*far);}
vec3 wpos(vec2 uv,float d){vec4 p=ivp*vec4(uv*2.-1.,d*2.-1.,1.);return p.xyz/p.w;}
vec3 tri(vec3 p,vec3 n,float s){vec3 w=abs(n);w=w*w;w/=(w.x+w.y+w.z+1e-5);return texture2D(tP,p.zy*s).rgb*w.x+texture2D(tP,p.xz*s).rgb*w.y+texture2D(tP,p.xy*s).rgb*w.z;}
float isCh(float a){return step(.37,a)*step(a,.62);}
void main(){
 vec2 px=1./res;vec4 c0=texture2D(tC,vUv);float d0=texture2D(tD,vUv).x;float w0=W(d0);
 bool sky=d0>.9999995;vec3 P=wpos(vUv,d0);vec3 N=normalize(cross(dFdx(P),dFdy(P)));
 vec3 pS=texture2D(tP,gl_FragCoord.xy/512.).rgb;vec3 nz,nl;
 if(sky){nz=pS;nl=texture2D(tP,gl_FragCoord.xy/1900.).rgb;}else{nz=tri(P,N,.11);nl=tri(P,N,.017);}
 float m0=c0.a;float isC=isCh(m0);float nearC=isC;float wr=w0;
 for(int i=0;i<4;i++){vec2 o=(i==0?vec2(1.5,0.):i==1?vec2(-1.5,0.):i==2?vec2(0.,1.5):vec2(0.,-1.5))*px*pxs;nearC=max(nearC,isCh(texture2D(tC,vUv+o).a));wr=max(wr,W(texture2D(tD,vUv+o).x));}
 float zr=1./wr;
 float rad=nearC>.5?1.0*pxs:mix(.75,2.5,smoothstep(.3,.72,nl.g))*pxs*clamp(60./zr,.5,1.35);
 float lap=0.,wm=w0,cmax=0.,amax=0.,nol=0.;vec2 ob=vec2(0.);float db=d0;vec3 g0=sqrt(max(c0.rgb,0.));
 for(int i=0;i<8;i++){float a=float(i)*.7853982+.3;vec2 o=vec2(cos(a),sin(a))*px*rad*(mod(float(i),2.)<.5?1.:.72);
  vec4 c=texture2D(tC,vUv+o);float w=W(texture2D(tD,vUv+o).x);lap+=w;if(w>wm){wm=w;ob=o;db=texture2D(tD,vUv+o).x;}cmax=max(cmax,length(sqrt(max(c.rgb,0.))-g0));amax=max(amax,abs(c.a-m0));if(c.a>.1&&c.a<.37)nol=1.;}
 if(m0>.1&&m0<.37)nol=1.;
 float e=smoothstep(.07,.22,abs(lap-8.*w0)/wm);
 e=max(e,smoothstep(.15,.33,cmax)*(nearC>.5?1.:.75));
 e=max(e,step(.2,amax));e*=1.-nol*.9;
 vec3 PAPER=vec3(.953,.921,.845);
 vec3 col;float fog=0.,mist=0.,bf=0.;
 if(sky){col=vec3(1.)*(.965+.07*pS.r)-vec3(.02,.025,.04)*smoothstep(.55,.85,nl.g);
  if(db<.9999995){vec3 Q=wpos(vUv+ob,db);fog=smoothstep(cdist*1.15+40.,cdist*2.3+250.,length(Q-cam))*.94;float bd=min(min(Q.x-bnd.x,bnd.y-Q.x),min(Q.z-bnd.z,bnd.w-Q.z))-texture2D(tP,Q.xz*.004).g*22.;bf=1.-smoothstep(2.,34.,bd);}}
 else{
  col=pow(clamp(c0.rgb,0.,1.),vec3(1./2.2));float l=dot(col,vec3(.3,.59,.11));
  col=mix(vec3(.15,.14,.15)+col*.3,col,smoothstep(.04,.40,l));
  col=mix(col,vec3(l),.10);
  col*=mix(1.,.80+.40*nz.r,isC>.5?.45:1.);
  col*=1.-.24*smoothstep(.48,.85,nl.g)*(isC>.5?.35:1.);
  float fb=smoothstep(.60,.88,nz.b)*(isC>.5?.16:.5)*(1.-l*.45);
  if(nol>.5&&m0<.37)fb=0.;
  col=mix(col,vec3(1.),fb);
  float dist=length(P-cam);
  fog=smoothstep(cdist*1.15+40.,cdist*2.3+250.,dist)*.94;
  float bd=min(min(P.x-bnd.x,bnd.y-P.x),min(P.z-bnd.z,bnd.w-P.z))-texture2D(tP,P.xz*.004).g*22.;bf=1.-smoothstep(2.,34.,bd);
  if(m0>.62&&m0<.87){float mn=texture2D(tP,P.xz*.0061+vec2(time*.003,0.)).g;float band=smoothstep(.40,.60,mn+.2*sin(P.y*.17+P.x*.031));
   mist=band*smoothstep(1.,8.,P.y)*(1.-smoothstep(13.,32.,P.y))+.55*(1.-smoothstep(0.,7.,P.y));
   mist=clamp(mist,0.,1.)*.93*smoothstep(12.,38.,distance(P.xz,focus.xz));}
  float wsh=max(max(fog,mist),bf);
  col=mix(col,vec3(1.),wsh);
 }
 col*=PAPER;
 float la=e*(nearC>.5?.93:mix(.30,1.,smoothstep(.18,.5,nz.b))*mix(.72,1.,nl.r));
 la*=(1.-fog)*(1.-mist)*(1.-bf);if(nearC<.5)la*=mix(1.,.5,smoothstep(120.,480.,zr));
 vec3 ink=nearC>.5?vec3(.10,.09,.09):mix(vec3(.10,.10,.10),vec3(.24,.23,.22),nl.r*.7);
 col=mix(col,ink,clamp(la,0.,1.));
 vec2 q=vUv-.5;col*=1.-.16*pow(length(q)*1.35,3.);
 gl_FragColor=vec4(col,1.);
}`
});
const postScene = new THREE.Scene(), postCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
postScene.add(new Mesh(new THREE.PlaneGeometry(2, 2), postMat));
function resize() {
  const w = innerWidth, h = innerHeight; renderer.setSize(w, h, false); const pr = renderer.getPixelRatio(), W = Math.round(w * pr), H = Math.round(h * pr);
  if (RT) { RT.depthTexture.dispose(); RT.dispose(); }
  RT = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, depthTexture: new THREE.DepthTexture(W, H, THREE.UnsignedIntType) });
  postMat.uniforms.tC.value = RT.texture; postMat.uniforms.tD.value = RT.depthTexture; postMat.uniforms.res.value.set(W, H); postMat.uniforms.pxs.value = Math.max(.8, H / 850);
  cam.aspect = w / h; PANO.dist = clamp(640 * Math.max(1, 1.55 / cam.aspect), 640, 1500);
}

// ============ 镜头 ============
const PANO = { tx: -4, ty: 6, tz: -8, dist: 640, pitch: .60, yaw: 0 };
const V = { tx: -4, ty: 6, tz: -8, dist: 640, pitch: .60, yaw: 0 };
let fly = null, active = null, userMoved = false;
const MIN_D = 7;
function eff() { const k = sstep(PANO.dist * .45, PANO.dist, V.dist); return { x: lerp(V.tx, PANO.tx, k), y: lerp(V.ty, PANO.ty, k), z: lerp(V.tz, PANO.tz, k) }; }
function applyCam() {
  V.pitch = clamp(V.pitch, .06, 1.5); V.dist = clamp(V.dist, MIN_D, PANO.dist);
  const e = eff(), cp = Math.cos(V.pitch); cam.position.set(e.x + V.dist * Math.sin(V.yaw) * cp, e.y + V.dist * Math.sin(V.pitch), e.z + V.dist * Math.cos(V.yaw) * cp); cam.lookAt(e.x, e.y, e.z);
  cam.near = Math.max(.4, V.dist * .03); cam.far = V.dist + 1700; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
  const S = clamp(V.dist * .8, 34, 470); sun.target.position.set(e.x, e.y, e.z); sun.position.copy(SUN_DIR).multiplyScalar(700).add(sun.target.position);
  const sc = sun.shadow.camera; sc.left = -S; sc.right = S; sc.top = S; sc.bottom = -S; sc.near = 50; sc.far = 1500; sc.updateProjectionMatrix();
  return e;
}
function surfY(x, z) { for (const P of PLACES) if (P.sky && Math.hypot(x - P.x, z - P.z) < P.r + 3) return P.y; return Math.max(gh(x, z), Math.hypot(x - SEAHOLE.c[0], z - SEAHOLE.c[1]) < SEAHOLE.r ? -20 : 0); }
function flyTo(o, dur = 2.6) { fly = { t: 0, dur, from: Object.assign({}, V), to: o }; }
function goPlace(P, restart = true) {
  active = P; userMoved = false;
  if (!P) { flyTo(Object.assign({}, PANO)); return; }
  const k = Math.max(1, 1.35 / cam.aspect);
  flyTo({ tx: P.x, ty: P.y + (P.ty ?? 2.6), tz: P.z, dist: (P.cam ? P.cam[0] : 30) * k * (P.ck ?? .88), pitch: (P.cam ? P.cam[1] : 18) * PI / 180, yaw: (P.cam ? P.cam[2] : 0) * PI / 180 });
  if (restart) resetStory(P);
}
function stepFly(dt) {
  if (!fly) return; fly.t += dt; const u = ease(clamp(fly.t / fly.dur)), a = fly.from, b = fly.to;
  V.tx = lerp(a.tx, b.tx, u); V.ty = lerp(a.ty, b.ty, u); V.tz = lerp(a.tz, b.tz, u); V.pitch = lerp(a.pitch, b.pitch, u); V.yaw = a.yaw + angDiff(b.yaw, a.yaw) * u;
  const tr = Math.hypot(b.tx - a.tx, b.tz - a.tz, b.ty - a.ty); V.dist = Math.exp(lerp(Math.log(a.dist), Math.log(b.dist), u)) + Math.sin(u * PI) * Math.min(170, tr * .45);
  if (fly.t >= fly.dur) fly = null;
}
