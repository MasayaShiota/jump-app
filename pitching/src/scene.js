// 3Dシーン：レンダラー、カメラ、環境（マウンド・地面）、補助線・軌跡・残像・地面反力
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { moundY, FIELD, HOME_X } from './rig.js';
import { createBody } from './body.js';
import { D2R, R2D, clamp } from './math.js';

const V = THREE.Vector3;

export function textSprite(text, { color = '#07152E', bg = 'rgba(255,255,255,0.92)', size = 34, border = '#E8C66A' } = {}) {
  const c = document.createElement('canvas'), ctx = c.getContext('2d');
  ctx.font = `600 ${size}px Inter, "Noto Sans JP", sans-serif`;
  const w = Math.ceil(ctx.measureText(text).width) + 28, h = size + 22;
  c.width = w; c.height = h;
  ctx.font = `600 ${size}px Inter, "Noto Sans JP", sans-serif`;
  ctx.fillStyle = bg; ctx.strokeStyle = border; ctx.lineWidth = 4;
  const r = 12;
  ctx.beginPath(); ctx.roundRect(2, 2, w - 4, h - 4, r); ctx.fill(); ctx.stroke();
  ctx.fillStyle = color; ctx.textBaseline = 'middle'; ctx.fillText(text, 14, h / 2 + 1);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, depthTest: false, transparent: true, sizeAttenuation: false }));
  sp.renderOrder = 999;
  sp.userData.aspect = w / h;
  sp.scale.set(0.026 * w / h, 0.026, 1);
  return sp;
}

export class Stage {
  constructor(canvas) {
    this.canvas = canvas;
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: false });
    this.renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.NeutralToneMapping;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.scene = new THREE.Scene();
    this.bg = new THREE.Color(0xf1f3f6);
    this.scene.background = this.bg;
    this.persp = new THREE.PerspectiveCamera(35, 1, 0.05, 200);
    this.ortho = new THREE.OrthographicCamera(-2, 2, 2, -2, -50, 200);
    this.camera = this.persp;
    this.persp.position.set(1.2, 1.4, -6.2);
    this.controls = new OrbitControls(this.persp, canvas);
    this.controls.target.set(0.9, 0.85, 0);
    this.controls.enableDamping = true; this.controls.dampingFactor = 0.12;
    this.controls.screenSpacePanning = true;
    this.controls.update();
    this.setupLights();
    this.env = new THREE.Group(); this.scene.add(this.env);
    this.models = new THREE.Group(); this.scene.add(this.models);
  }
  setupLights() {
    const s = this.scene;
    s.add(new THREE.HemisphereLight(0xffffff, 0xaeb6c2, 1.25));
    const key = new THREE.DirectionalLight(0xffffff, 2.3);
    key.position.set(4, 7, -5); key.castShadow = true;
    key.shadow.mapSize.set(2048, 2048);
    Object.assign(key.shadow.camera, { left: -3.5, right: 4.5, top: 3.5, bottom: -3.5, near: 0.5, far: 25 });
    key.shadow.camera.updateProjectionMatrix();
    key.shadow.bias = -0.0004; key.shadow.normalBias = 0.02;
    key.target.position.set(0.9, 0, 0); s.add(key.target);
    s.add(key); this.key = key;
    const fill = new THREE.DirectionalLight(0xdfe7f5, 0.8); fill.position.set(-5, 3, 4); s.add(fill);
    const rim = new THREE.DirectionalLight(0xffffff, 0.9); rim.position.set(-3, 5, -6); s.add(rim);
  }
  buildEnv(env) {
    const g = this.env;
    while (g.children.length) { const c = g.children.pop(); c.traverse(o => { o.geometry?.dispose(); o.material?.dispose?.(); }); }
    const base = env === 'mound' ? FIELD : 0;
    this.envItems = {};
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.MeshStandardMaterial({ color: 0xe7eaee, roughness: 1 }));
    ground.rotation.x = -Math.PI / 2; ground.position.set(6, base - 0.001, 0); ground.receiveShadow = true;
    g.add(ground); this.envItems.ground = ground;
    const grid = new THREE.GridHelper(24, 48, 0xb7c2d0, 0xd3dae3);
    grid.position.set(6, base + 0.001, 0); g.add(grid); this.envItems.grid = grid;
    if (env === 'mound') {
      const R = 2.74, cx = 0.457, N = 120;
      const geo = new THREE.CircleGeometry(R, N, 0, Math.PI * 2);
      // 円盤を細分化して高さを与える
      const seg = new THREE.PlaneGeometry(2 * R, 2 * R, 140, 140);
      const pos = seg.attributes.position, keep = [];
      const verts = [];
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i) + cx, z = -pos.getY(i);
        const r = Math.hypot(x - cx, z);
        const y = r > R ? FIELD - 0.002 : moundY(x, z);
        pos.setXYZ(i, x, y + 0.0005, z);
      }
      seg.computeVertexNormals();
      const mound = new THREE.Mesh(seg, new THREE.MeshStandardMaterial({ color: 0xcdb99a, roughness: 1 }));
      mound.receiveShadow = true;
      mound.material.onBeforeCompile = sh => {};
      // 円の外側を透明化するためにアルファマップ代わりに頂点色
      const colors = [];
      for (let i = 0; i < pos.count; i++) { const x = pos.getX(i), z = pos.getZ(i); const r = Math.hypot(x - cx, z); const a = r > R ? 0 : 1; colors.push(a ? 0.80 : 0.906, a ? 0.725 : 0.918, a ? 0.6 : 0.933); }
      seg.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
      mound.material.vertexColors = true; mound.material.color.set(0xffffff);
      g.add(mound); this.envItems.mound = mound;
      geo.dispose();
    }
    // 投手板・本塁・投球方向線
    const rubberY = env === 'mound' ? 0 : 0;
    const rubber = new THREE.Mesh(new THREE.BoxGeometry(0.152, 0.03, 0.61), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.5 }));
    rubber.position.set(-0.076, rubberY - 0.012, 0); rubber.receiveShadow = true; g.add(rubber); this.envItems.rubber = rubber;
    const plate = new THREE.Shape(); const w = 0.216;
    plate.moveTo(0, 0); plate.lineTo(-w, 0.216); plate.lineTo(-0.432, 0.216); plate.lineTo(-0.432, -0.216); plate.lineTo(-w, -0.216); plate.lineTo(0, 0);
    const pm = new THREE.Mesh(new THREE.ShapeGeometry(plate), new THREE.MeshStandardMaterial({ color: 0xffffff }));
    pm.rotation.x = -Math.PI / 2; pm.position.set(HOME_X + 0.432, base + 0.004, 0); g.add(pm); this.envItems.plate = pm;
    const dirMat = new THREE.LineDashedMaterial({ color: 0x07152e, dashSize: 0.18, gapSize: 0.12, transparent: true, opacity: 0.55 });
    const dl = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new V(0, rubberY + 0.003, 0), new V(3.4, (env === 'mound' ? moundY(3.4, 0) : 0) + 0.003, 0), new V(HOME_X, base + 0.003, 0)]), dirMat);
    dl.computeLineDistances(); g.add(dl); this.envItems.pitchLine = dl;
    const arrow = new THREE.ArrowHelper(new V(1, 0, 0), new V(2.2, (env === 'mound' ? moundY(2.2, 0) : 0) + 0.01, -0.9), 0.7, 0x07152e, 0.16, 0.08);
    g.add(arrow); this.envItems.pitchArrow = arrow;
    const lab = textSprite('投球方向 → 本塁', { size: 28, border: '#CBD5E1' }); lab.position.set(2.55, (env === 'mound' ? moundY(2.5, 0) : 0) + 0.18, -0.9);  g.add(lab); this.envItems.pitchLabel = lab;
    // 捕手のミット目標
    const tgt = new THREE.Mesh(new THREE.RingGeometry(0.12, 0.16, 32), new THREE.MeshBasicMaterial({ color: 0xe8c66a, side: THREE.DoubleSide }));
    tgt.position.set(HOME_X, base + 0.75, 0); tgt.rotation.y = Math.PI / 2; g.add(tgt); this.envItems.target = tgt;
  }
  setProjection(ortho) {
    const from = this.camera, to = ortho ? this.ortho : this.persp;
    if (from === to) return;
    to.position.copy(from.position); to.quaternion.copy(from.quaternion);
    if (ortho) { const d = from.position.distanceTo(this.controls.target); this.ortho.zoom = 1; this.orthoH = d * Math.tan(this.persp.fov * D2R / 2); }
    this.camera = to; this.controls.object = to; this.resize(); this.controls.update();
  }
  resize(w, h) {
    if (w) { this.w = w; this.h = h; }
    w = this.w; h = this.h; if (!w) return;
    this.renderer.setSize(w, h, false);
    const a = w / h;
    this.persp.aspect = a; this.persp.updateProjectionMatrix();
    const H = this.orthoH || 2;
    Object.assign(this.ortho, { left: -H * a, right: H * a, top: H, bottom: -H }); this.ortho.updateProjectionMatrix();
  }
  view(name, hand) {
    const t = new V(0.85, 0.95, 0), s = hand === 'L' ? -1 : 1;
    const P = {
      '1b': [0.85, 1.1, -5.0], '3b': [0.85, 1.1, 5.0], catcher: [6.6, 1.25, 0], second: [-4.8, 1.4, 0], top: [0.9, 6.6, 0.001],
      arm: [0.85, 1.1, 5.0 * s], glove: [0.85, 1.1, -5.0 * s], frontObl: [4.4, 1.55, 3.3 * s], backObl: [-3.2, 1.8, 3.3 * s],
    }[name];
    if (!P) return;
    this.tween(new V(...P), t);
  }
  tween(pos, target, ms = 450) {
    const c = this.camera, p0 = c.position.clone(), t0 = this.controls.target.clone(), st = performance.now();
    const step = () => {
      const u = clamp((performance.now() - st) / ms, 0, 1), e = u * u * (3 - 2 * u);
      c.position.lerpVectors(p0, pos, e); this.controls.target.lerpVectors(t0, target, e); this.controls.update();
      if (this.camera.isOrthographicCamera) { const d = c.position.distanceTo(this.controls.target); this.orthoH = d * Math.tan(this.persp.fov * D2R / 2); this.resize(); }
      if (u < 1) requestAnimationFrame(step);
    };
    step();
  }
}

// 1体分の表示（人体・補助線・軌跡・残像）
const TRAILS = [
  ['com', '身体重心', 0x07152e], ['head', '頭部', 0x64748b], ['pelvis', '骨盤中心', 0x1e3a8a], ['shR', '投球側肩', 0x0ea5e9], ['shL', '非投球側肩', 0x14b8a6],
  ['elR', '肘', 0xf59e0b], ['wrR', '手関節', 0xef4444], ['ball', 'ボール', 0xc8102e], ['kneeL', '踏み込み脚膝', 0x8b5cf6], ['ankleL', '踏み込み脚足関節', 0x6366f1], ['ankleR', '軸脚足関節', 0x22c55e],
];
export { TRAILS };
const BONES = [['pelvis', 'L5'], ['L5', 'T12'], ['T12', 'C7'], ['C7', 'head'], ['hipR', 'hipL'], ['shR', 'shL'], ['shR', 'elR'], ['elR', 'wrR'], ['wrR', 'handR'], ['shL', 'elL'], ['elL', 'wrL'], ['wrL', 'handL'],
  ['hipR', 'kneeR'], ['kneeR', 'ankleR'], ['ankleR', 'heelR'], ['ankleR', 'mtpR'], ['mtpR', 'toeR'], ['hipL', 'kneeL'], ['kneeL', 'ankleL'], ['ankleL', 'heelL'], ['ankleL', 'mtpL'], ['mtpL', 'toeL']];
const JPTS = ['head', 'C7', 'T12', 'L5', 'pelvis', 'shR', 'shL', 'elR', 'elL', 'wrR', 'wrL', 'hipR', 'hipL', 'kneeR', 'kneeL', 'ankleR', 'ankleL', 'mtpR', 'mtpL'];

export class ModelView {
  constructor(stage, theme = 'A') {
    this.stage = stage; this.theme = theme;
    this.root = new THREE.Group(); stage.models.add(this.root);
    this.helpers = new THREE.Group(); this.root.add(this.helpers);
    this.ghostGroup = new THREE.Group(); this.root.add(this.ghostGroup);
    this.ghosts = [];
    this.trails = {};
    this.opts = {};
    this.labels = new THREE.Group(); this.root.add(this.labels);
    this.labelCache = new Map();
    this.buildHelpers();
  }
  setHand(h) { this.root.scale.z = h === 'L' ? -1 : 1; }
  setBody(A, opacity = 1) {
    if (this.body) { this.root.remove(this.body.root); this.body.dispose(); }
    this.A = A;
    this.body = createBody(A, this.theme, { opacity });
    this.root.add(this.body.root);
    this.clearGhosts();
  }
  clearGhosts() { for (const g of this.ghosts) { this.ghostGroup.remove(g.root); g.dispose(); } this.ghosts = []; }
  ensureGhosts(n, opacity) {
    if (this.ghosts.length !== n || this.ghostOpacity !== opacity) {
      this.clearGhosts();
      for (let i = 0; i < n; i++) { const g = createBody(this.A, this.theme, { ghost: true, opacity }); this.ghostGroup.add(g.root); this.ghosts.push(g); }
      this.ghostOpacity = opacity;
    }
  }
  buildHelpers() {
    const H = this.helpers;
    const lm = (c, o = 1) => new THREE.LineBasicMaterial({ color: c, transparent: o < 1, opacity: o, depthTest: false });
    this.skel = new THREE.LineSegments(new THREE.BufferGeometry(), lm(0x07152e, 0.9)); this.skel.renderOrder = 10;
    this.skel.geometry.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(BONES.length * 6), 3));
    H.add(this.skel);
    this.jpts = new THREE.InstancedMesh(new THREE.SphereGeometry(0.016, 12, 8), new THREE.MeshBasicMaterial({ color: 0xe8c66a, depthTest: false }), JPTS.length);
    this.jpts.renderOrder = 11; H.add(this.jpts);
    this.com = new THREE.Group();
    const cm = new THREE.Mesh(new THREE.SphereGeometry(0.035, 20, 14), new THREE.MeshBasicMaterial({ color: 0x07152e, depthTest: false }));
    const cm2 = new THREE.Mesh(new THREE.SphereGeometry(0.036, 20, 14, 0, Math.PI / 2, 0, Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xe8c66a, depthTest: false, side: THREE.DoubleSide }));
    cm.renderOrder = cm2.renderOrder = 12;
    this.com.add(cm, cm2);
    this.comLine = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new V(), new V()]), new THREE.LineDashedMaterial({ color: 0x07152e, dashSize: 0.04, gapSize: 0.03 }));
    H.add(this.com, this.comLine);
    const line2 = (c, o = 1) => { const l = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new V(), new V()]), lm(c, o)); l.renderOrder = 9; H.add(l); return l; };
    this.lines = { shoulder: line2(0x0ea5e9), pelvis: line2(0x1e3a8a), trunkAxis: line2(0xe8c66a), vertical: line2(0x64748b, 0.8), horizontal: line2(0x64748b, 0.8) };
    this.contacts = new THREE.Group(); H.add(this.contacts);
    this.axes = new THREE.Group(); H.add(this.axes);
    this.grf = new THREE.Group(); H.add(this.grf);
    this.grfArrows = {};
    const cols = { v: 0x2563eb, ap: 0x16a34a, ml: 0xd97706, res: 0x07152e };
    for (const foot of ['piv', 'str']) for (const [k, c] of Object.entries(cols)) {
      const a = new THREE.ArrowHelper(new V(0, 1, 0), new V(), 0.3, c, 0.07, 0.04);
      a.line.material.depthTest = false; a.cone.material.depthTest = false; a.renderOrder = 20; a.line.renderOrder = 20; a.cone.renderOrder = 20;
      if (k === 'res') { a.line.material.linewidth = 2; }
      this.grf.add(a); this.grfArrows[foot + k] = a;
    }
    for (const [key, , col] of TRAILS) {
      const l = new THREE.Line(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, depthTest: true }));
      l.frustumCulled = false; l.userData.color = col; H.add(l); this.trails[key] = l;
    }
  }
  setTrails(res) {
    this.res = res;
    const n = res.n;
    for (const [key, , col] of TRAILS) {
      const l = this.trails[key];
      const pos = new Float32Array(n * 3), colr = new Float32Array(n * 3);
      const c1 = new THREE.Color(0xdde3ea), c2 = new THREE.Color(col);
      for (let i = 0; i < n; i++) {
        const p = res.poses[i].j[key];
        pos.set([p.x, p.y, p.z], i * 3);
        const c = c1.clone().lerp(c2, Math.pow(i / (n - 1), 0.8));
        colr.set([c.r, c.g, c.b], i * 3);
      }
      l.geometry.dispose(); l.geometry = new THREE.BufferGeometry();
      l.geometry.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      l.geometry.setAttribute('color', new THREE.BufferAttribute(colr, 3));
    }
    // 接地位置
    const C = this.contacts; while (C.children.length) { const c = C.children.pop(); c.geometry.dispose(); c.material.dispose(); }
    const ring = (p, yaw, col) => {
      const shape = new THREE.Shape(); const L = this.A.footLen, w = 0.05;
      shape.absellipse(0, L * 0.32, w, L * 0.55, 0, Math.PI * 2);
      const m = new THREE.Mesh(new THREE.ShapeGeometry(shape, 32), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.35, side: THREE.DoubleSide, depthWrite: false }));
      m.rotation.order = 'YXZ'; m.rotation.y = yaw * D2R; m.rotation.x = Math.PI / 2;
      m.position.set(p.x, res.M.gfn(p.x, p.z) + 0.006, p.z); C.add(m);
    };
    const fc = res.poses[res.idx(0)], s0 = res.poses[res.idx(res.ev.mkh)];
    ring(s0.j.ankleR, res.M.C['piv.yaw'](res.ev.mkh), 0x22c55e);
    ring(fc.j.ankleL, res.M.C['str.yaw'](0), 0xe8c66a);
  }
  setVisible(o) {
    this.opts = o;
    this.skel.visible = o.skeleton; this.jpts.visible = o.joints; this.com.visible = o.com; this.comLine.visible = o.com;
    for (const [k, l] of Object.entries(this.lines)) l.visible = !!o[k + 'Line'];
    this.contacts.visible = o.contact; this.grf.visible = !!o.grf;
    for (const [key] of TRAILS) this.trails[key].visible = !!o['trail_' + key];
    if (this.body) this.body.root.visible = o.body !== false;
  }
  update(pose, i, trailMode = 'upto') {
    this.body.update(pose);
    const J = pose.j;
    const sp = this.skel.geometry.attributes.position;
    BONES.forEach(([a, b], k) => { sp.setXYZ(2 * k, J[a].x, J[a].y, J[a].z); sp.setXYZ(2 * k + 1, J[b].x, J[b].y, J[b].z); });
    sp.needsUpdate = true; this.skel.geometry.computeBoundingSphere();
    const m4 = new THREE.Matrix4();
    JPTS.forEach((n, k) => { m4.makeTranslation(J[n].x, J[n].y, J[n].z); this.jpts.setMatrixAt(k, m4); });
    this.jpts.instanceMatrix.needsUpdate = true;
    this.com.position.copy(J.com);
    const gy = this.res ? this.res.M.gfn(J.com.x, J.com.z) : 0;
    this.comLine.geometry.setFromPoints([J.com, new V(J.com.x, gy, J.com.z)]); this.comLine.computeLineDistances();
    const set = (l, a, b) => { l.geometry.setFromPoints([a, b]); };
    const ext = (a, b, f = 0.35) => { const d = b.clone().sub(a); return [a.clone().sub(d.clone().multiplyScalar(f)), b.clone().add(d.multiplyScalar(f))]; };
    set(this.lines.shoulder, ...ext(J.shR, J.shL)); set(this.lines.pelvis, ...ext(J.hipR, J.hipL, 0.8));
    const mh = J.hipR.clone().add(J.hipL).multiplyScalar(0.5), ms = J.shR.clone().add(J.shL).multiplyScalar(0.5);
    set(this.lines.trunkAxis, mh, ms.clone().add(ms.clone().sub(mh).multiplyScalar(0.35)));
    set(this.lines.vertical, new V(mh.x, gy, mh.z), new V(mh.x, mh.y + 1.1, mh.z));
    set(this.lines.horizontal, new V(mh.x - 0.8, mh.y, mh.z), new V(mh.x + 0.8, mh.y, mh.z));
    if (this.res && i != null) for (const [key] of TRAILS) this.trails[key].geometry.setDrawRange(0, trailMode === 'all' ? this.res.n : i + 1);
  }
  updateGRF(f, pose, scale) {
    for (const foot of ['piv', 'str']) {
      const side = foot === 'piv' ? 'R' : 'L';
      const F = f[foot];
      const o = pose.j['heel' + side].clone().lerp(pose.j['mtp' + side], 0.55);
      const comps = { v: new V(0, F.y, 0), ap: new V(F.x, 0, 0), ml: new V(0, 0, F.z), res: F.clone() };
      for (const [k, vec] of Object.entries(comps)) {
        const a = this.grfArrows[foot + k];
        const L = vec.length() * scale;
        a.visible = this.grf.visible && L > 0.01 && this.opts['grf_' + k] !== false;
        if (!a.visible) continue;
        a.position.copy(o); a.setDirection(vec.clone().normalize()); a.setLength(L, Math.min(0.08, L * 0.3), Math.min(0.045, L * 0.18));
      }
    }
  }
  label(key, text, pos, opt) {
    let sp = this.labelCache.get(key);
    if (!sp || sp.userData.text !== text) {
      if (sp) { this.labels.remove(sp); sp.material.map.dispose(); sp.material.dispose(); }
      sp = textSprite(text, opt); sp.userData.text = text; this.labelCache.set(key, sp); this.labels.add(sp);
    }
    sp.visible = true; sp.position.copy(pos);
    return sp;
  }
  hideLabels() { for (const sp of this.labelCache.values()) sp.visible = false; }
  clearAxes() { const g = this.axes; while (g.children.length) { const c = g.children.pop(); c.geometry?.dispose(); c.material?.dispose(); } }
  // 角度の円弧：center, 基準方向 v0, 現在方向 v1, 半径 r
  arc(center, v0, v1, r, color = 0xe8c66a, axisShow = true) {
    const a = v0.clone().normalize(), b = v1.clone().normalize();
    let n = new V().crossVectors(a, b); const ang = Math.acos(clamp(a.dot(b), -1, 1));
    if (n.lengthSq() < 1e-8) n = new V(0, 0, 1); n.normalize();
    const pts = [center.clone()];
    const N = 40;
    for (let i = 0; i <= N; i++) pts.push(center.clone().add(a.clone().applyAxisAngle(n, ang * i / N).multiplyScalar(r)));
    const idx = []; for (let i = 1; i <= N; i++) idx.push(0, i, i + 1);
    const g = new THREE.BufferGeometry().setFromPoints(pts); g.setIndex(idx);
    const fill = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.28, side: THREE.DoubleSide, depthTest: false, depthWrite: false }));
    fill.renderOrder = 30; this.axes.add(fill);
    const edge = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts.slice(1)), new THREE.LineBasicMaterial({ color, depthTest: false })); edge.renderOrder = 31; this.axes.add(edge);
    const ray = (v, c) => { const l = new THREE.Line(new THREE.BufferGeometry().setFromPoints([center, center.clone().add(v.clone().multiplyScalar(r * 1.6))]), new THREE.LineBasicMaterial({ color: c, depthTest: false, transparent: true, opacity: 0.9 })); l.renderOrder = 31; this.axes.add(l); };
    ray(a, 0x64748b); ray(b, color);
    if (axisShow) {
      const ax = new THREE.ArrowHelper(n, center.clone().sub(n.clone().multiplyScalar(r * 0.7)), r * 1.4, 0xd9534f, r * 0.25, r * 0.12);
      ax.line.material.depthTest = false; ax.cone.material.depthTest = false; ax.renderOrder = 32; this.axes.add(ax);
    }
    return { mid: center.clone().add(a.clone().applyAxisAngle(n, ang / 2).multiplyScalar(r * 1.25)), angle: ang * R2D };
  }
}
