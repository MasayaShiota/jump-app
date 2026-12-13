import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { Line2 } from 'three/examples/jsm/lines/Line2.js';
import { LineGeometry } from 'three/examples/jsm/lines/LineGeometry.js';
import { LineMaterial } from 'three/examples/jsm/lines/LineMaterial.js';
import { LineSegments2 } from 'three/examples/jsm/lines/LineSegments2.js';
import { LineSegmentsGeometry } from 'three/examples/jsm/lines/LineSegmentsGeometry.js';
import { CHANNELS, CH, EVENT_DEFS, MODES, REFERENCES, PROVENANCE, VALIDATION, SEG } from './data.js';
import { buildRig, createMaterials, applyPose, wpos, setRigMaterials } from './rig.js';
import { Motion } from './motion.js';

const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const R2D = 180 / Math.PI;
const mod = (x, m = 100) => ((x % m) + m) % m;
const fmt = (v, d = 1) => (Math.round(v * 10 ** d) / 10 ** d).toFixed(d);

// ================= 状態 =================
const S = {
  phase: 0, playing: false, loop: true, duration: 2, step: 0.5,
  side: 'R', editSide: 'R', sel: 'knee',
  show: { model: true, joints: true, lines: false, angles: true, trajAnkle: true, trajKnee: false, trajPelvis: false, com: true, vline: true, hline: false, ground: true, grid: true },
};
const TOGGLES = [
  ['model', '人体モデル', 'Mannequin', null],
  ['joints', '関節中心点', 'Joint centers', '#1f3a68'],
  ['lines', 'セグメント線', 'Stick figure', '#1f3a68'],
  ['angles', '関節角度', 'Joint angles', '#c9a227'],
  ['trajAnkle', '足関節の軌跡', 'Ankle path', '#c9a227'],
  ['trajKnee', '膝関節の軌跡', 'Knee path', '#2d5fa8'],
  ['trajPelvis', '骨盤の軌跡', 'Pelvis path', '#7b8798'],
  ['com', '身体重心（推定）', 'Center of mass', '#14284b'],
  ['vline', '鉛直線', 'Vertical line', '#b0412e'],
  ['hline', '水平線', 'Horizontal line', '#b0412e'],
  ['ground', '地面', 'Ground', null],
  ['grid', 'グリッド', 'Grid', null],
];

// ================= three.js 基本 =================
const canvas = $('#c3d');
const viewer = $('#viewer');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: false });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.0;
renderer.outputColorSpace = THREE.SRGBColorSpace;

const scene = new THREE.Scene();
const BG = new THREE.Color(0xf3f5f8);
scene.background = BG;
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = 0.55;

const camera = new THREE.PerspectiveCamera(30, 1, 0.05, 100);
const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true;
controls.dampingFactor = 0.08;
controls.minDistance = 1.2;
controls.maxDistance = 12;
controls.target.set(0, 0.92, 0);
controls.autoRotateSpeed = 2.0;

scene.add(new THREE.HemisphereLight(0xffffff, 0xd9dee6, 0.75));
const sun = new THREE.DirectionalLight(0xffffff, 2.3);
sun.position.set(2.0, 6.0, 3.2);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.camera.left = -2.4; sun.shadow.camera.right = 2.4;
sun.shadow.camera.top = 2.4; sun.shadow.camera.bottom = -2.4;
sun.shadow.camera.near = 1; sun.shadow.camera.far = 14;
sun.shadow.bias = -0.0004;
sun.shadow.normalBias = 0.02;
sun.shadow.radius = 4;
scene.add(sun, sun.target);
const fill = new THREE.DirectionalLight(0xe8eefc, 0.6);
fill.position.set(-3, 2.5, -2);
scene.add(fill);

// 地面
const groundMat = new THREE.MeshStandardMaterial({ color: 0xe9edf2, roughness: 0.95, metalness: 0 });
const ground = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), groundMat);
ground.rotation.x = -Math.PI / 2;
ground.receiveShadow = true;
scene.add(ground);
const shadowMat = new THREE.ShadowMaterial({ opacity: 0.22 });
const shadowPlane = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), shadowMat);
shadowPlane.rotation.x = -Math.PI / 2;
shadowPlane.position.y = 0.0005;
shadowPlane.receiveShadow = true;
scene.add(shadowPlane);
const grid = new THREE.GridHelper(24, 48, 0xb4bfcd, 0xd3dae3);
grid.position.y = 0.001;
grid.material.transparent = true;
grid.material.opacity = 0.9;
scene.add(grid);
// レーンライン（進行方向の把握用）
const laneGroup = new THREE.Group();
for (const z of [-0.61, 0.61]) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(24, 0.05), new THREE.MeshBasicMaterial({ color: 0xffffff }));
  m.rotation.x = -Math.PI / 2; m.position.set(0, 0.0015, z);
  laneGroup.add(m);
}
scene.add(laneGroup);

// ================= モデル =================
// モデルA（標準配色）とモデルB（比較用：青灰色系、重ね合わせ時は半透明）
const mats = createMaterials();
const matsBsolid = createMaterials({ palette: 'B' });
const matsBghost = createMaterials({ palette: 'B', opacity: 0.4 });
const rig = buildRig(true, mats);
rig.mats = mats;
scene.add(rig.root);
const motion = new Motion();
const rigB = buildRig(true, matsBsolid);
rigB.mats = matsBsolid;
rigB.root.visible = false;
scene.add(rigB.root);
const motionB = new Motion();

// 比較モードの状態
const C = { on: false, layout: 'split', sync: true, phaseB: 0, playingB: false, durB: 2, target: 'A', srcB: 'maxv' };

// ================= オーバーレイ =================
const lineMats = [];
function lineMat(color, width, dashed = false) {
  const m = new LineMaterial({ color, linewidth: width, worldUnits: false, dashed, dashSize: 0.04, gapSize: 0.03, depthTest: false, transparent: true });
  m.userData.baseWidth = width;
  lineMats.push(m);
  return m;
}
const JOINT_PTS = ['pelvis', 'hipR', 'hipL', 'kneeR', 'kneeL', 'ankleR', 'ankleL', 'mtpR', 'mtpL', 'toeTipR', 'toeTipL', 'heelR', 'heelL',
  'L5', 'T12', 'C7', 'C1', 'shoulderR', 'shoulderL', 'elbowR', 'elbowL', 'wristR', 'wristL'];
const SEG_PAIRS = [['pelvis', 'L5'], ['L5', 'T12'], ['T12', 'C7'], ['C7', 'C1'], ['C1', 'headTop'], ['hipR', 'hipL'], ['shoulderR', 'shoulderL']];
for (const s of ['R', 'L']) SEG_PAIRS.push(['hip' + s, 'knee' + s], ['knee' + s, 'ankle' + s], ['ankle' + s, 'heel' + s], ['heel' + s, 'mtp' + s], ['ankle' + s, 'mtp' + s], ['mtp' + s, 'toeTip' + s],
  ['shoulder' + s, 'elbow' + s], ['elbow' + s, 'wrist' + s], ['wrist' + s, 'handEnd' + s]);

// 身体重心マーカー（白黒の四分円）
function comTexture(col) {
  const c = document.createElement('canvas'); c.width = 128; c.height = 64;
  const g = c.getContext('2d');
  g.fillStyle = '#ffffff'; g.fillRect(0, 0, 128, 64);
  g.fillStyle = col; g.fillRect(0, 0, 32, 32); g.fillRect(64, 0, 32, 32); g.fillRect(32, 32, 32, 32); g.fillRect(96, 32, 32, 32);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

// 補助表示一式（モデルごとに1セット）
const PAL_A = { obs: 0xc9a227, other: 0x8aa0c4, mid: 0x1f3a68, ankle: 0xc9a227, knee: 0x2d5fa8, pelvis: 0x7b8798, com: 0x14284b, comCss: '#14284b', vline: 0xb0412e, contact: 0xc9a227 };
const PAL_B = { obs: 0x1c8a8a, other: 0x9cc7c7, mid: 0x2f6f8f, ankle: 0x1c8a8a, knee: 0x5b8fd0, pelvis: 0x6f9fb0, com: 0x2f6f8f, comCss: '#2f6f8f', vline: 0x2f6f8f, contact: 0x1c8a8a };
function createOverlay(pal) {
  const O = { pal, group: new THREE.Group() };
  O.group.renderOrder = 10;
  scene.add(O.group);
  O.cObs = new THREE.Color(pal.obs); O.cOther = new THREE.Color(pal.other); O.cMid = new THREE.Color(pal.mid);
  O.jointDots = new THREE.InstancedMesh(new THREE.SphereGeometry(0.016, 12, 10),
    new THREE.MeshBasicMaterial({ depthTest: false, transparent: true }), JOINT_PTS.length);
  O.jointDots.renderOrder = 12;
  O.group.add(O.jointDots);
  O.stickGeo = new LineSegmentsGeometry();
  O.stickGeo.setPositions(new Float32Array(SEG_PAIRS.length * 6));
  O.stickGeo.setColors(new Float32Array(SEG_PAIRS.length * 6));
  const stickMat = lineMat(0xffffff, 3);
  stickMat.vertexColors = true;
  O.stick = new LineSegments2(O.stickGeo, stickMat);
  O.stick.renderOrder = 11;
  O.group.add(O.stick);
  const makeTraj = (color, width = 2.5) => {
    const g = new LineGeometry();
    g.setPositions(new Float32Array(6));
    const l = new Line2(g, lineMat(color, width));
    l.renderOrder = 11;
    O.group.add(l);
    return l;
  };
  O.trajAnkle = makeTraj(pal.ankle, 3);
  O.trajKnee = makeTraj(pal.knee, 2.5);
  O.trajPelvis = makeTraj(pal.pelvis, 2.5);
  O.trajCom = makeTraj(pal.com, 1.5);
  O.comMarker = new THREE.Mesh(new THREE.SphereGeometry(0.034, 32, 16), new THREE.MeshBasicMaterial({ map: comTexture(pal.comCss), depthTest: false, transparent: true }));
  O.comMarker.renderOrder = 13;
  O.group.add(O.comMarker);
  O.comGround = new THREE.Mesh(new THREE.RingGeometry(0.02, 0.032, 32), new THREE.MeshBasicMaterial({ color: pal.vline, depthTest: false, transparent: true, side: THREE.DoubleSide }));
  O.comGround.rotation.x = -Math.PI / 2; O.comGround.renderOrder = 12;
  O.group.add(O.comGround);
  O.contactMarker = new THREE.Mesh(new THREE.CircleGeometry(0.022, 24), new THREE.MeshBasicMaterial({ color: pal.contact, depthTest: false, transparent: true, side: THREE.DoubleSide }));
  O.contactMarker.rotation.x = -Math.PI / 2; O.contactMarker.renderOrder = 12;
  O.group.add(O.contactMarker);
  const makeSeg = (color, width, dashed) => {
    const g = new LineGeometry(); g.setPositions([0, 0, 0, 0, 1, 0]);
    const l = new Line2(g, lineMat(color, width, dashed)); l.renderOrder = 11; O.group.add(l); return l;
  };
  O.vline = makeSeg(pal.vline, 2, true);
  O.hline = makeSeg(pal.vline, 1.5, true);
  O.cdLine = makeSeg(pal.contact, 3, false); // 重心-接地点の水平距離
  return O;
}
const ovA = createOverlay(PAL_A);
const ovB = createOverlay(PAL_B);
ovB.group.visible = false;
const overlay = ovA.group;
const MA = { id: 'A', rig, motion, ov: ovA };
const MB = { id: 'B', rig: rigB, motion: motionB, ov: ovB };
const isSplit = () => C.on && C.layout === 'split';
const phaseB = () => (C.sync ? S.phase : C.phaseB);
// 編集対象（比較モードでモデルBを選択しているときはB）
const EM = () => (C.on && C.target === 'B' ? MB : MA);
const editPhase = () => (EM() === MB ? phaseB() : S.phase);

// ================= サイズ =================
function resize() {
  const w = viewer.clientWidth, h = viewer.clientHeight;
  renderer.setSize(w, h, false);
  camera.aspect = isSplit() ? w / 2 / h : w / h;
  camera.updateProjectionMatrix();
  setLineRes(w, h, 1);
}
function setLineRes(w, h, scale) {
  const vw = isSplit() ? w / 2 : w;
  for (const m of lineMats) { m.resolution.set(vw, h); m.linewidth = m.userData.baseWidth * scale; }
}
new ResizeObserver(resize).observe(viewer);

// ================= 視点 =================
const VIEWS = {
  right: [0, 0.98, 1], left: [0, 0.98, -1], front: [1, 0.98, 0], back: [-1, 0.98, 0],
  rfront: [0.72, 1.25, 0.72], lfront: [0.72, 1.25, -0.72], top: [0.0001, 4.2, 0.002],
};
let camAnim = null;
function setView(name, dist) {
  if (name === 'reset') { $('#autoRotate').checked = false; controls.autoRotate = false; name = S.side === 'R' ? 'right' : 'left'; dist = 4.2; }
  const d = dist || camera.position.distanceTo(controls.target) || 4.2;
  const v = VIEWS[name];
  const tgt = new THREE.Vector3(0, 0.92, 0);
  let pos;
  if (name === 'top') pos = new THREE.Vector3(0, 0.92 + d, 0.012);
  else { const dir = new THREE.Vector3(v[0], 0, v[2]).normalize(); pos = tgt.clone().addScaledVector(dir, d); pos.y = v[1] === 0.98 ? 1.0 : 0.92 + d * 0.33; }
  camAnim = { t0: performance.now(), fromP: camera.position.clone(), fromT: controls.target.clone(), toP: pos, toT: tgt };
  $$('#views button').forEach(b => b.classList.toggle('on', b.dataset.view === name));
}
camera.position.set(0, 1.0, 4.2);
camera.lookAt(controls.target);

// ================= 評価・描画 =================
let cur = null; // 現在の評価結果（モデルA）
let curB = null; // モデルB
const tmpM = new THREE.Matrix4();

function poseModel(M, p) {
  const r = M.motion.evaluate(p);
  applyPose(M.rig, r.a, r.root);
  return r;
}
function pose(p) {
  const r = poseModel(MA, p);
  placeGround(MA, p);
  return r;
}
// 地面・グリッドのスクロール（トレッドミル座標系）
function placeGround(M, p) {
  const off = -(M.motion.L * p / 100);
  grid.position.x = mod(off, 0.5) - 0.25;
  laneGroup.position.x = grid.position.x;
}

function sideOfJoint(name) { return name.endsWith('R') ? 'R' : name.endsWith('L') ? 'L' : null; }

function updateHighlight() {
  const obs = S.side;
  const selJ = CH[S.sel]?.joint;
  for (const M of [MA, MB]) {
    const mt = M.rig.mats;
    const editing = EM() === M;
    for (const [name, mesh] of Object.entries(M.rig.jointMeshes)) {
      const sd = sideOfJoint(name);
      const base = name.replace(/[RL]$/, '');
      let gold = sd === obs && ['hip', 'knee', 'ankle', 'mtp'].includes(base);
      if (selJ && editing) {
        if (selJ === 'thorax' && (base === 'T12' || base === 'C7')) gold = true;
        else if (selJ === 'pelvis' && base === 'L5') gold = true;
        else if (base === selJ && (CH[S.sel].shared || sd === S.editSide)) gold = true;
      }
      mesh.material = gold ? mt.gold : mt.joint;
    }
  }
}

// 比較モードの表示切替（材質・影・可視性）
function applyCompareLayout() {
  const ghost = C.on && C.layout === 'overlay';
  rigB.mats = ghost ? matsBghost : matsBsolid;
  setRigMaterials(rigB, rigB.mats);
  for (const m of rigB.meshes) m.castShadow = !ghost;
  updateHighlight();
  resize();
  $('#viewer').classList.toggle('cmp-split', isSplit());
  $('#viewer').classList.toggle('cmp-overlay', C.on && !isSplit());
  dirty = true;
}

function updateOverlays(r, M = MA) {
  const O = M.ov, P = n => wpos(M.rig, n);
  // 関節点
  O.jointDots.visible = S.show.joints;
  if (S.show.joints) {
    JOINT_PTS.forEach((n, i) => {
      tmpM.makeTranslation(P(n));
      O.jointDots.setMatrixAt(i, tmpM);
      const sd = sideOfJoint(n);
      O.jointDots.setColorAt(i, sd === S.side ? O.cObs : sd ? O.cOther : O.cMid);
    });
    O.jointDots.instanceMatrix.needsUpdate = true;
    O.jointDots.instanceColor.needsUpdate = true;
  }
  // スティック図
  O.stick.visible = S.show.lines;
  if (S.show.lines) {
    const pos = O.stickGeo.attributes.instanceStart.data.array;
    const col = O.stickGeo.attributes.instanceColorStart.data.array;
    SEG_PAIRS.forEach(([a, b], i) => {
      const A = P(a), B = P(b);
      pos.set([A.x, A.y, A.z, B.x, B.y, B.z], i * 6);
      const sd = sideOfJoint(a) || sideOfJoint(b);
      const c = sd === S.side ? O.cObs : sd ? O.cOther : O.cMid;
      col.set([c.r, c.g, c.b, c.r, c.g, c.b], i * 6);
    });
    O.stickGeo.attributes.instanceStart.data.needsUpdate = true;
    O.stickGeo.attributes.instanceColorStart.data.needsUpdate = true;
    O.stickGeo.computeBoundingSphere();
  }
  // 下腿傾斜角（矢状面：膝が足関節より前方で正）
  { const kp = P('knee' + S.side), ap = P('ankle' + S.side); r.shankIncl = Math.atan2(kp.x - ap.x, kp.y - ap.y) * R2D; }
  // 重心
  const com = M.motion.com(M.rig);
  r.com = com;
  O.comMarker.visible = O.comGround.visible = S.show.com;
  O.comMarker.position.copy(com);
  O.comGround.position.set(com.x, 0.002, com.z);
  O.vline.visible = S.show.vline;
  if (S.show.vline) { O.vline.geometry.setPositions([com.x, 0.0, com.z, com.x, com.y + 0.9, com.z]); O.vline.computeLineDistances(); }
  O.hline.visible = S.show.hline;
  if (S.show.hline) { O.hline.geometry.setPositions([com.x - 1.3, com.y, com.z, com.x + 1.3, com.y, com.z]); O.hline.computeLineDistances(); }
  // 接地点
  const sup = r.stance.R ? 'R' : r.stance.L ? 'L' : null;
  r.sup = sup;
  if (sup) {
    const c = P('mtpSole' + sup);
    r.contact = c;
    O.contactMarker.visible = true; O.contactMarker.position.set(c.x, 0.003, c.z);
    O.cdLine.visible = S.show.com;
    O.cdLine.geometry.setPositions([com.x, 0.004, c.z, c.x, 0.004, c.z]);
  } else { O.contactMarker.visible = false; O.cdLine.visible = false; r.contact = null; }
  // 軌跡
  O.trajAnkle.visible = S.show.trajAnkle;
  O.trajKnee.visible = S.show.trajKnee;
  O.trajPelvis.visible = S.show.trajPelvis;
  O.trajCom.visible = S.show.com && S.show.trajPelvis;
  M.rig.root.visible = S.show.model;
  if (M === MA) {
    // 地面
    ground.visible = S.show.ground;
    shadowPlane.visible = !S.show.ground;
    grid.visible = S.show.grid;
    laneGroup.visible = S.show.ground;
  }
}

function updateTrajectories() {
  const flat = arr => arr.flatMap(v => [v.x, v.y, v.z]);
  const set = (line, arr) => { line.geometry.dispose(); line.geometry = new LineGeometry(); line.geometry.setPositions(flat(arr)); line.computeLineDistances(); };
  for (const M of [MA, MB]) {
    const t = M.motion.traj, O = M.ov;
    set(O.trajAnkle, t['ankle' + S.side]);
    set(O.trajKnee, t['knee' + S.side]);
    set(O.trajPelvis, t.pelvis);
    set(O.trajCom, t.com);
  }
}

// 1枚の描画（比較モードの左右並列では、同一カメラでビューポートを2分割）
function renderView(w, h, cam) {
  const split = isSplit();
  const both = C.on && !split;
  const show = (M, v) => { M.rig.root.visible = v && S.show.model; M.ov.group.visible = v; };
  const follow = r => { if (!r) return; sun.target.position.set(r.root.x, 0.5, 0); sun.position.set(r.root.x + 2.0, 6.0, 3.2); };
  if (!split) {
    cam.aspect = w / h; cam.updateProjectionMatrix();
    show(MA, true); show(MB, both);
    placeGround(MA, S.phase); follow(cur);
    renderer.setScissorTest(false);
    renderer.setViewport(0, 0, w, h);
    renderer.render(scene, cam);
    return;
  }
  cam.aspect = w / 2 / h; cam.updateProjectionMatrix();
  renderer.setScissorTest(true);
  const hw = Math.floor(w / 2);
  for (const [i, M, r, ph] of [[0, MA, cur, S.phase], [1, MB, curB, phaseB()]]) {
    show(MA, M === MA); show(MB, M === MB);
    placeGround(M, ph); follow(r);
    renderer.setViewport(i * hw, 0, hw, h);
    renderer.setScissor(i * hw, 0, hw, h);
    renderer.render(scene, cam);
  }
  renderer.setScissorTest(false);
  renderer.setViewport(0, 0, w, h);
}

// 角度ラベル
function angleLabels(r, M = MA, onlyMain = false) {
  if (!r) return [];
  const s = S.side, a = r.a[s], P = n => wpos(M.rig, n);
  const knee = P('knee' + s), ankle = P('ankle' + s);
  const shank = Math.atan2(knee.x - ankle.x, knee.y - ankle.y) * R2D;
  const mid = (u, v, k = 0.5) => u.clone().lerp(v, k);
  let out = [
    { p: P('hip' + s), t: '股', v: a.hipFlex, g: true, dx: -46, dy: -6 },
    { p: knee, t: '膝', v: a.knee, g: true, dx: 34, dy: 0 },
    { p: ankle, t: '足', v: a.ankle, g: true, dx: -40, dy: 6 },
    { p: mid(knee, ankle, 0.5), t: '下腿傾斜', v: shank, g: false, dx: 52, dy: 0 },
    { p: P('shoulder' + s), t: '肩', v: a.shoulder, g: false, dx: 0, dy: -22 },
    { p: P('elbow' + s), t: '肘', v: a.elbow, g: false, dx: 34, dy: 0 },
    { p: P('C7'), t: '体幹前傾', v: r.a.trunkLean, g: false, dx: -70, dy: -26 },
    { p: P('L5'), t: '骨盤前傾', v: r.a.pelvisTilt, g: false, dx: -78, dy: 8 },
  ];
  if (onlyMain) out = out.filter(o => o.g);
  if (M === MB) out = out.map(o => ({ ...o, b: true, t: (C.on && !isSplit() ? 'B ' : '') + o.t, dx: C.on && !isSplit() ? -o.dx : o.dx }));
  return out;
}
// 現在の表示に対応するラベル一式（画面・PNG出力で共用）
function labelSets(cam, w, h, scale = 1) {
  if (!S.show.angles) return [];
  if (!C.on) return layoutLabels(angleLabels(cur, MA), cam, w, h, scale);
  if (isSplit()) {
    const hw = w / 2;
    return [...layoutLabels(angleLabels(cur, MA), cam, hw, h, scale),
      ...layoutLabels(angleLabels(curB, MB), cam, hw, h, scale).map(o => ({ ...o, x: o.x + hw }))];
  }
  return layoutLabels([...angleLabels(cur, MA), ...angleLabels(curB, MB, true)], cam, w, h, scale);
}
const labelEls = [];
// 画面座標を求め、重なりを簡易的に解消
function layoutLabels(list, cam, w, h, scale = 1) {
  const out = [];
  for (const it of list) {
    const v = it.p.clone().project(cam);
    if (v.z > 1) continue;
    const tw = (it.t.length * 11 + 34) * scale, th = 20 * scale;
    out.push({ ...it, x: (v.x + 1) / 2 * w + it.dx * scale, y: (1 - v.y) / 2 * h + it.dy * scale, w: tw, h: th });
  }
  for (let iter = 0; iter < 12; iter++) {
    let moved = false;
    for (let i = 0; i < out.length; i++) for (let j = i + 1; j < out.length; j++) {
      const A = out[i], B = out[j];
      const ox = (A.w + B.w) / 2 - Math.abs(A.x - B.x), oy = (A.h + B.h) / 2 + 2 * scale - Math.abs(A.y - B.y);
      if (ox > 0 && oy > 0) { const d = oy / 2 + 0.5, sgn = A.y <= B.y ? -1 : 1; A.y += sgn * d; B.y -= sgn * d; moved = true; }
    }
    if (!moved) break;
  }
  return out;
}
function renderLabels() {
  const box = $('#labels');
  const w = viewer.clientWidth, h = viewer.clientHeight;
  const L = labelSets(camera, w, h);
  while (labelEls.length < L.length) { const d = document.createElement('div'); d.className = 'lbl'; box.appendChild(d); labelEls.push(d); }
  labelEls.forEach((el, i) => {
    const it = L[i];
    if (!it) { el.style.display = 'none'; return; }
    el.style.display = '';
    el.className = 'lbl' + (it.g ? ' g' : '') + (it.b ? ' b' : '');
    el.innerHTML = `<small>${it.t}</small>${fmt(it.v, 0)}°`;
    el.style.left = it.x + 'px';
    el.style.top = it.y + 'px';
  });
}

// ================= 局面テキスト =================
function legPhase(q) {
  const e = motion.events;
  if (q <= e.FS) return ['支持期前半（TD〜FS）', 'Early stance：接地からフルサポートまで。接地点と重心の位置関係が減速（ブレーキ）の大きさに影響する。'];
  if (q <= e.TO) return ['支持期後半（FS〜TO）', 'Late stance：股関節伸展と足関節底屈で地面を後方へ押し、推進する区間。'];
  if (q <= e.MHE) return ['遊脚期初期（TO〜MHE）', 'Early swing：離地後も股関節伸展が続き、最大伸展後に屈曲へ切り替わる。'];
  if (q <= e.MHF) return ['遊脚期中期（MHE〜MHF）', 'Mid swing：膝を屈曲して脚を「たたみ」、大腿を前方へ引き上げる回収動作。'];
  return ['遊脚期後期（MHF〜TD）', 'Late swing：大腿を振り下ろし、膝を伸展させながら次の接地に備える。'];
}

// ================= パネル更新 =================
function updatePanel(r) {
  const s = S.side, q = mod(S.phase - (s === 'R' ? 0 : 50));
  const [nm, desc] = legPhase(q);
  const body = r.stance.R ? '右脚 支持期' : r.stance.L ? '左脚 支持期' : '滞空期';
  $('#phaseName').textContent = `${s === 'R' ? '右脚' : '左脚'}：${nm}`;
  $('#phaseDesc').textContent = desc;
  $('#hudPct').textContent = fmt(S.phase);
  $('#pctBig').textContent = fmt(S.phase);
  $('#hudMode').textContent = MODES[motion.mode].jp + ' / ' + MODES[motion.mode].en;
  $('#hudSub').textContent = `全身：${body}　｜　観察脚の位相 ${fmt(q)}%`;
  // 指標
  const T = motion.strideTime, TO = motion.events.TO;
  let cd = '—', cdLbl = '接地点−重心 水平距離';
  if (r.contact && r.com) {
    const d = (r.contact.x - r.com.x) * 100;
    cd = `${d >= 0 ? '前方' : '後方'} ${fmt(Math.abs(d), 1)} cm`;
    cdLbl = `接地点は重心の${d >= 0 ? '前方' : '後方'}（${r.sup === 'R' ? '右' : '左'}足）`;
  }
  const td = tdDist[s];
  const items = [
    [cd, cdLbl],
    [`${td >= 0 ? '前方' : '後方'} ${fmt(Math.abs(td), 1)} cm`, 'TD時：重心に対する接地点'],
    [`${fmt(r.com.y, 3)} m`, '身体重心高'],
    [`${fmt(motion.L, 2)} m`, 'ストライド長（2歩）※'],
    [`${fmt(motion.L / T, 1)} m/s`, '推定速度 ※'],
    [`${fmt(TO / 100 * T * 1000, 0)} / ${fmt((50 - TO) / 100 * T * 1000, 0)} ms`, '接地時間 / 滞空時間 ※'],
  ];
  $('#metrics').innerHTML = items.map(([b, t]) => `<div class="metric"><b>${b}</b><span>${t}</span></div>`).join('') +
    `<div class="note" style="grid-column:1/-1">※ 1サイクル実時間 ${T.toFixed(2)} s（教育用仮定）と関節運動から算出したモデル値。接地期比率 ${fmt(TO)}%（片脚）。</div>`;
  // 角度表（最終姿勢・IK補正後）
  const a = r.a[s];
  const rows = [
    ['体幹前傾 Trunk lean', r.a.trunkLean, 'trunkLean'], ['骨盤前傾 Pelvic tilt', r.a.pelvisTilt, 'pelvisTilt'],
    ['胸郭回旋 Thorax rot.', r.a.thoraxRot, 'thoraxRot'], ['骨盤回旋 Pelvic rot.', r.a.pelvisRot, 'pelvisRot'],
    ['股関節 屈曲/伸展 Hip', a.hipFlex, 'hipFlex'], ['膝関節 屈曲 Knee', a.knee, 'knee'],
    ['足関節 背屈/底屈 Ankle', a.ankle, 'ankle'], ['下腿傾斜 Shank incl.', r.shankIncl ?? 0, null],
    ['肩関節 屈曲/伸展 Shoulder', a.shoulder, 'shoulder'], ['肘関節 屈曲 Elbow', a.elbow, 'elbow'],
  ];
  $('#angleTable').innerHTML = `<tr><td colspan="2" style="color:var(--mute);font-size:11px">${s === 'R' ? '右' : '左'}側の関節角度（表示中の最終姿勢）</td></tr>` +
    rows.map(([n, v, id]) => `<tr class="${id === S.sel ? 'hl' : ''}"><td>${n}</td><td>${fmt(v, 0)}°</td></tr>`).join('');
}

// ================= スライダー =================
function buildSliders() {
  const box = $('#sliders');
  box.innerHTML = '';
  for (const c of CHANNELS) {
    const row = document.createElement('div');
    row.className = 'sl'; row.dataset.ch = c.id;
    row.innerHTML = `<div class="nm">${c.jp}<span class="kd" title="この局面にキーフレームあり"></span><small>${c.en}${c.shared ? '（左右共通）' : ''}</small></div>
      <input type="range" min="${c.min}" max="${c.max}" step="1" aria-label="${c.jp}">
      <input type="number" min="${c.min}" max="${c.max}" step="1" aria-label="${c.jp} 数値">`;
    const rng = row.querySelector('input[type=range]'), num = row.querySelector('input[type=number]');
    const commit = v => {
      if (!isFinite(v)) return;
      S.sel = c.id;
      pause(); C.playingB = false;
      EM().motion.setKey(S.editSide, c.id, editPhase(), v);
      afterMotionChange();
    };
    rng.addEventListener('input', () => { num.value = rng.value; commit(+rng.value); });
    num.addEventListener('change', () => commit(+num.value));
    row.addEventListener('pointerdown', () => { if (S.sel !== c.id) { S.sel = c.id; selChanged(); } });
    box.appendChild(row);
  }
}
function refreshSliders() {
  const s = S.editSide, mo = EM().motion, ph = editPhase();
  for (const row of $$('#sliders .sl')) {
    const id = row.dataset.ch;
    const v = Math.round(mo.value(s, id, ph));
    const rng = row.querySelector('input[type=range]'), num = row.querySelector('input[type=number]');
    if (document.activeElement !== rng) rng.value = v;
    if (document.activeElement !== num) num.value = v;
    row.classList.toggle('sel', id === S.sel);
    row.classList.toggle('haskey', mo.hasKeyNear(s, id, ph));
  }
}
function selChanged() { updateHighlight(); refreshSliders(); renderKeyTicks(); dirty = true; }

// ================= イベント =================
function sideEvents(side) {
  const e = motion.events, off = side === 'R' ? 0 : 50;
  return EVENT_DEFS.map(d => ({ ...d, p: mod(e[d.id] + off) }));
}
function buildEventTable() {
  const mo = EM().motion;
  const e = mo.events, calc = mo.calcEvents[S.side];
  const rows = EVENT_DEFS.map(d => {
    const cv = d.id === 'TD' ? 0 : d.id === 'TO' ? e.TO : calc[d.id];
    return `<tr><td><b>${d.id}</b><br><span style="font-size:11px;color:var(--mute)">${d.jp} / ${d.en}</span></td>
      <td><input type="number" step="0.1" min="0" max="99.9" data-ev="${d.id}" value="${e[d.id].toFixed(1)}" ${d.fixed ? 'disabled' : ''}></td>
      <td class="calc">${cv == null ? '—' : fmt(cv) + '%'}</td>
      <td><span class="tag">${d.chain ? 'アンカー' : '参照'}</span></td></tr>`;
  }).join('');
  $('#eventTable').innerHTML = `<tr><th>イベント</th><th>設定値 %</th><th>モデル値</th><th>種別</th></tr>${rows}`;
  $$('#eventTable input[data-ev]').forEach(inp => inp.addEventListener('change', () => {
    mo.setEvent(inp.dataset.ev, +inp.value);
    afterMotionChange(true);
  }));
}

// ================= タイムライン =================
function renderTimeline() {
  const TO = motion.events.TO;
  $('#tlTrack').innerHTML = `<i class="r" style="left:0;width:${TO}%"></i><i class="l" style="left:50%;width:${TO}%"></i>`;
  const evs = sideEvents(S.side).sort((a, b) => a.p - b.p);
  const other = S.side === 'R' ? 'L' : 'R';
  const extra = [{ id: other + '-TD', p: S.side === 'R' ? 50 : 0, alt: true }, { id: other + '-TO', p: mod(TO + (S.side === 'R' ? 50 : 0)), alt: true }];
  let last = -99, html = '';
  for (const ev of evs) {
    const alt = ev.p - last < 4.5;
    html += `<i class="${alt ? 'alt' : ''}" style="left:${ev.p}%" data-p="${ev.p}" title="${ev.jp} ${ev.en}">${ev.id}</i>`;
    last = alt ? last : ev.p;
  }
  for (const ev of extra) html += `<i class="alt" style="left:${ev.p}%;color:#7d95bd" data-p="${ev.p}">${ev.id}</i>`;
  $('#tlEvents').innerHTML = html;
  $$('#tlEvents i').forEach(el => el.addEventListener('click', () => { pause(); setPhase(+el.dataset.p); }));
  renderKeyTicks();
}
function renderKeyTicks() {
  const mo = EM().motion;
  const keys = mo.keysOf(S.editSide, S.sel);
  // キーはキーフレーム時間で保持されるため、表示時間（支持期の時間ワープ後）に変換
  $('#tlKeys').innerHTML = keys.map(k => `<i class="${EM() === MB ? 'kb' : ''}" style="left:${mo.displayTime(S.editSide, S.sel, k[0])}%" title="${C.on ? 'モデル' + EM().id + '：' : ''}${CH[S.sel].jp} ${k[1]}° @ ${k[0]}%"></i>`).join('');
}

// ================= サムネイル =================
const thumbCam = new THREE.PerspectiveCamera(30, 400 / 220, 0.05, 50);
let thumbTimer = null;
function scheduleThumbs() { clearTimeout(thumbTimer); thumbTimer = setTimeout(renderThumbs, 250); }
function withOffscreen(w, h, cam, fn) {
  const size = renderer.getSize(new THREE.Vector2()), pr = renderer.getPixelRatio();
  renderer.setPixelRatio(1);
  renderer.setSize(w, h, false);
  const res = fn();
  renderer.setPixelRatio(pr);
  renderer.setSize(size.x, size.y, false);
  return res;
}
function renderThumbs() {
  const evs = sideEvents(S.side);
  const vis = { o: overlay.visible, l: $('#labels').style.display };
  overlay.visible = false;
  rigB.root.visible = false; ovB.group.visible = false;
  renderer.setScissorTest(false);
  const zSign = S.side === 'R' ? 1 : -1;
  thumbCam.position.set(0.05, 0.95, zSign * 3.7);
  thumbCam.lookAt(0.05, 0.9, 0);
  const box = $('#thumbs');
  const imgs = withOffscreen(400, 220, thumbCam, () => evs.map(ev => {
    const r = pose(ev.p);
    updateOverlays(r);
    overlay.visible = false;
    thumbCam.aspect = 400 / 220; thumbCam.updateProjectionMatrix();
    renderer.setViewport(0, 0, 400, 220);
    renderer.render(scene, thumbCam);
    return canvas.toDataURL('image/png');
  }));
  overlay.visible = vis.o;
  box.innerHTML = evs.map((ev, i) => `<div class="th" data-p="${ev.p}" title="${ev.jp}（${ev.en}）へ移動"><img src="${imgs[i]}" alt="${ev.id}"><div class="cap"><b>${ev.id}</b><span>${ev.jp} ${fmt(ev.p)}%</span></div></div>`).join('');
  $$('#thumbs .th').forEach(el => el.addEventListener('click', () => { pause(); setPhase(+el.dataset.p); }));
  cur = pose(S.phase);
  dirty = true;
  markThumb();
}
function markThumb() {
  $$('#thumbs .th').forEach(el => el.classList.toggle('on', Math.abs(+el.dataset.p - S.phase) < 0.05));
}

// ================= 再生 =================
let dirty = true, lastT = performance.now(), panelT = 0;
function setPhase(p) {
  S.phase = Math.round(mod(p) * 1000) / 1000;
  if (p >= 100 && !S.loop) S.phase = 100;
  dirty = true;
}
function play() {
  if (!S.loop && S.phase >= 99.95) S.phase = 0;
  S.playing = true; $('#btnPlay').innerHTML = '❚❚<span>一時停止</span>';
}
function pause() { S.playing = false; $('#btnPlay').innerHTML = '▶<span>再生</span>'; dirty = true; }
function stepBy(d) { pause(); setPhase(Math.round((S.phase + d) / S.step) * S.step); }
function jumpEvent(dir) {
  pause();
  const ps = [...new Set(sideEvents(S.side).map(e => Math.round(e.p * 10) / 10))].sort((a, b) => a - b);
  const c = Math.round(S.phase * 10) / 10;
  let t;
  if (dir > 0) t = ps.find(p => p > c + 0.01) ?? ps[0];
  else t = [...ps].reverse().find(p => p < c - 0.01) ?? ps[ps.length - 1];
  setPhase(t);
}

let tdDist = { R: 0, L: 0 };
// TD 時の接地点−重心 水平距離 [cm]（計算用リグで評価）
function tdDistOf(mo) {
  const out = {};
  for (const s of ['R', 'L']) {
    mo.evaluate(s === 'R' ? 0 : 50);
    out[s] = (wpos(mo.rig, 'mtpSole' + s).x - mo.com().x) * 100;
  }
  return out;
}
function computeTdDist() { tdDist = tdDistOf(motion); }

function afterMotionChange(events = false) {
  computeTdDist();
  updateTrajectories();
  if (events) { buildEventTable(); renderTimeline(); }
  else { const cells = $$('#eventTable .calc'); if (cells.length) buildEventTable(); renderKeyTicks(); }
  scheduleThumbs();
  dirty = true;
}

function frame(now) {
  requestAnimationFrame(frame);
  const dt = Math.min(0.1, (now - lastT) / 1000); lastT = now;
  if (S.playing) {
    let p = S.phase + dt / S.duration * 100;
    if (p >= 100) { if (S.loop) p -= 100; else { p = 100; pause(); } }
    S.phase = p; dirty = true;
  }
  if (camAnim) {
    const k = Math.min(1, (now - camAnim.t0) / 450), e = k * k * (3 - 2 * k);
    camera.position.lerpVectors(camAnim.fromP, camAnim.toP, e);
    controls.target.lerpVectors(camAnim.fromT, camAnim.toT, e);
    if (k >= 1) camAnim = null;
  }
  controls.update();
  if (C.on && !C.sync && C.playingB) {
    C.phaseB = mod(C.phaseB + dt / C.durB * 100); dirty = true;
  }
  if (dirty) {
    cur = pose(S.phase >= 100 ? 0 : S.phase);
    updateOverlays(cur);
    if (C.on) { curB = poseModel(MB, mod(phaseB())); updateOverlays(curB, MB); }
    $('#tlHead').style.left = `calc(14px + (100% - 28px) * ${S.phase / 100})`;
    $('#tlRange').value = S.phase;
    if ((!S.playing && !C.playingB) || now - panelT > 90) { updatePanel(cur); refreshSliders(); markThumb(); if (C.on) updateCompare(); panelT = now; }
    dirty = false;
  }
  renderView(viewer.clientWidth, viewer.clientHeight, camera);
  renderLabels();
  const zd = camera.position.distanceTo(controls.target);
  if (document.activeElement !== $('#zoom')) $('#zoom').value = zd;
}

// ================= 画像出力 =================
function exportPNG() {
  const bg = $('#exBg').value, res = $('#exRes').value;
  const cw = viewer.clientWidth, ch = viewer.clientHeight;
  let w, h, aspect = cw / ch;
  if (res === '4k') { w = 3840; h = 2160; aspect = w / h; }
  else if (res === 'fhd') { w = 1920; h = 1080; aspect = w / h; }
  else { const k = +res; w = Math.round(cw * k); h = Math.round(ch * k); }
  const maxDim = renderer.capabilities.maxTextureSize || 4096;
  if (Math.max(w, h) > maxDim) { const k = maxDim / Math.max(w, h); w = Math.floor(w * k); h = Math.floor(h * k); }
  const showAngles = $('#exAngles').checked, aux = $('#exAux').checked, shadow = $('#exShadow').checked, cap = $('#exCaption').checked;
  // 状態を保存
  const saved = { bg: scene.background, ov: overlay.visible, ground: ground.visible, sp: shadowPlane.visible, grid: grid.visible, lane: laneGroup.visible, aspect: camera.aspect };
  if (bg === 'transparent') { scene.background = null; ground.visible = false; laneGroup.visible = false; grid.visible = false; shadowPlane.visible = shadow; }
  else if (bg === 'white') { scene.background = new THREE.Color(0xffffff); if (!shadow) { ground.visible = false; shadowPlane.visible = false; } else if (ground.visible) { ground.visible = false; shadowPlane.visible = true; } laneGroup.visible = false; }
  else { if (!shadow) shadowPlane.visible = false; }
  if (!aux) { overlay.visible = false; grid.visible = bg === 'screen' ? grid.visible : false; }
  camera.aspect = aspect; camera.updateProjectionMatrix();
  const scale = h / ch;
  setLineRes(w, h, scale);
  const prevShadow = sun.shadow.mapSize.x;
  let dataURL;
  withOffscreen(w, h, camera, () => {
    renderView(w, h, camera);
    dataURL = canvas.toDataURL('image/png');
  });
  // 復元
  scene.background = saved.bg; overlay.visible = saved.ov; ground.visible = saved.ground; shadowPlane.visible = saved.sp; grid.visible = saved.grid; laneGroup.visible = saved.lane;
  void prevShadow;
  resize();
  // 2D 合成（角度ラベル・キャプション）
  const img = new Image();
  img.onload = () => {
    const c2 = document.createElement('canvas'); c2.width = w; c2.height = h;
    const g = c2.getContext('2d');
    g.drawImage(img, 0, 0);
    const camE = camera.clone(); camE.aspect = isSplit() ? aspect / 2 : aspect; camE.updateProjectionMatrix();
    const fs = Math.max(12, Math.round(12.5 * scale));
    const font = n => `${n}px "Noto Sans JP","Hiragino Sans","Yu Gothic",sans-serif`;
    if (showAngles) {
      for (const it of labelSets(camE, w, h, scale)) {
        const x = it.x, y = it.y;
        g.font = `500 ${font(Math.round(fs * 0.85))}`;
        const t1 = it.t, t2 = `${fmt(it.v, 0)}°`;
        const w1 = g.measureText(t1).width; g.font = `700 ${font(fs)}`; const w2 = g.measureText(t2).width;
        const pad = 6 * scale, bw = w1 + w2 + pad * 2 + 3 * scale, bh = fs * 1.55;
        const bx = x - bw / 2, by = y - bh / 2;
        g.fillStyle = it.b ? 'rgba(236,247,247,0.95)' : it.g ? 'rgba(255,250,232,0.95)' : 'rgba(255,255,255,0.92)';
        g.strokeStyle = it.b ? (it.g ? '#1c8a8a' : 'rgba(28,138,138,0.45)') : it.g ? '#c9a227' : 'rgba(20,40,75,0.25)';
        g.lineWidth = Math.max(1, scale);
        roundRect(g, bx, by, bw, bh, 6 * scale); g.fill(); g.stroke();
        g.textBaseline = 'middle';
        g.font = `500 ${font(Math.round(fs * 0.85))}`; g.fillStyle = '#5d6b80'; g.fillText(t1, bx + pad, y + 0.5);
        g.font = `700 ${font(fs)}`; g.fillStyle = it.b ? '#11615f' : it.g ? '#7a5d00' : '#14284b'; g.fillText(t2, bx + pad + w1 + 3 * scale, y + 0.5);
      }
    }
    if (C.on) {
      // 比較モード：モデル名の表示
      g.textBaseline = 'top';
      const tagF = Math.round(fs * 1.15);
      const ty = cap ? 20 * scale + fs * 4.2 : 20 * scale;
      const tags = isSplit()
        ? [[`モデルA：${MODES[motion.mode].jp}　${fmt(S.phase)}%`, 24 * scale, '#14284b'], [`モデルB：${MODES[motionB.mode].jp}　${fmt(phaseB())}%`, w / 2 + 24 * scale, '#11615f']]
        : [[`モデルA（不透明）：${MODES[motion.mode].jp}　／　モデルB（半透明）：${MODES[motionB.mode].jp}`, 24 * scale, '#14284b']];
      for (const [t, x, col] of tags) { g.font = `700 ${font(tagF)}`; g.fillStyle = col; g.fillText(t, x, ty); }
      if (isSplit()) { g.strokeStyle = 'rgba(20,40,75,0.18)'; g.lineWidth = Math.max(1, scale); g.beginPath(); g.moveTo(w / 2, 0); g.lineTo(w / 2, h); g.stroke(); }
    }
    if (cap) {
      const s = S.side, q = mod(S.phase - (s === 'R' ? 0 : 50));
      const lines = [`${MODES[motion.mode].jp}（${MODES[motion.mode].en}）`, `${fmt(S.phase)}%　${s === 'R' ? '右脚' : '左脚'}：${legPhase(q)[0]}`];
      g.textBaseline = 'top';
      g.font = `700 ${font(Math.round(fs * 1.5))}`; g.fillStyle = '#14284b'; g.fillText(lines[0], 24 * scale, 20 * scale);
      g.font = `500 ${font(Math.round(fs * 1.2))}`; g.fillStyle = '#3b4a63'; g.fillText(lines[1], 24 * scale, 20 * scale + fs * 2.1);
    }
    c2.toBlob(blob => {
      const url = URL.createObjectURL(blob);
      const name = `sprint_${C.on ? 'compare_' : ''}${motion.mode}_${fmt(S.phase)}pct_${w}x${h}.png`;
      // プレビューを表示（ダウンロードが制限される環境では画像の長押し／右クリックで保存）
      $('#modalBody').innerHTML = `<h2>PNG 出力</h2><p class="note">${w} × ${h} px ・ ${(blob.size / 1048576).toFixed(1)} MB ・ ${bg === 'transparent' ? '背景透過' : bg === 'white' ? '白背景' : '画面と同じ背景'}</p>
        <div class="expv ${bg === 'transparent' ? 'chk' : ''}"><img src="${url}" alt="出力画像"></div>
        <div class="row btns"><a class="btnlink primary" id="dlLink" href="${url}" download="${name}">PNG を保存</a>
        <span class="note">保存できない場合は、画像を右クリック（iPad は長押し）して保存してください。</span></div>`;
      $('#modal').hidden = false;
      const saveFile = () => {
        if (hostDownloads) {
          hostDownloads.save({ filename: name, data: blob }).then(() => toast('PNG を保存しました'))
            .catch(err => { if (err && err.code !== 'declined') toast('この表示環境では保存できません。画像を右クリック／長押しで保存してください'); });
        } else {
          const a = document.createElement('a'); a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
        }
      };
      $('#dlLink').addEventListener('click', e => { if (hostDownloads) { e.preventDefault(); saveFile(); } });
      saveFile();
    }, 'image/png');
  };
  img.src = dataURL;
  dirty = true;
}
function roundRect(g, x, y, w, h, r) {
  g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
}

// ================= 比較モード =================
// 同一局面（モデルAの位相）で両モデルを評価し、関節角度の差（B − A）を表示
function snapshot(mo, p) {
  const r = mo.evaluate(p);
  const s = S.side, P = n => wpos(mo.rig, n);
  const k = P('knee' + s), an = P('ankle' + s);
  const com = mo.com();
  return { a: r.a, shank: Math.atan2(k.x - an.x, k.y - an.y) * R2D, comY: com.y, stance: r.stance };
}
function updateCompare() {
  const p = S.phase >= 100 ? 0 : S.phase, s = S.side;
  const A = snapshot(motion, p), B = snapshot(motionB, p);
  const rows = [
    ['体幹前傾', 'Trunk lean', A.a.trunkLean, B.a.trunkLean],
    ['胸郭回旋', 'Thorax rot.', A.a.thoraxRot, B.a.thoraxRot],
    ['骨盤前後傾', 'Pelvic tilt', A.a.pelvisTilt, B.a.pelvisTilt],
    ['骨盤回旋', 'Pelvic rot.', A.a.pelvisRot, B.a.pelvisRot],
    ['股関節 屈曲/伸展', 'Hip flex/ext', A.a[s].hipFlex, B.a[s].hipFlex],
    ['股関節 内外転', 'Hip abd/add', A.a[s].hipAbd, B.a[s].hipAbd],
    ['股関節 内外旋', 'Hip rotation', A.a[s].hipRot, B.a[s].hipRot],
    ['膝関節 屈曲', 'Knee flex', A.a[s].knee, B.a[s].knee],
    ['足関節 背屈/底屈', 'Ankle', A.a[s].ankle, B.a[s].ankle],
    ['下腿傾斜', 'Shank incl.', A.shank, B.shank],
    ['肩関節 屈曲/伸展', 'Shoulder', A.a[s].shoulder, B.a[s].shoulder],
    ['肘関節 屈曲', 'Elbow flex', A.a[s].elbow, B.a[s].elbow],
  ];
  const d = (x, y) => { const v = Math.round(y) - Math.round(x); return `<td class="df ${Math.abs(v) >= 5 ? 'big' : ''}">${v > 0 ? '+' : v < 0 ? '−' : '±'}${fmt(Math.abs(v), 0)}°</td>`; };
  const st = x => (x.stance.R ? '右支持' : x.stance.L ? '左支持' : '滞空');
  const tdA = tdDist[s], tdB = tdDistB[s];
  $('#cmpTable').innerHTML = `<tr><th>${s === 'R' ? '右' : '左'}側・${fmt(p)}%</th><th class="ca">A</th><th class="cb">B</th><th>B − A</th></tr>` +
    rows.map(([jp, en, a, b]) => `<tr><td>${jp}<small>${en}</small></td><td>${fmt(a, 0)}°</td><td>${fmt(b, 0)}°</td>${d(a, b)}</tr>`).join('') +
    `<tr class="sep"><td>身体重心高<small>COM height</small></td><td>${fmt(A.comY * 100, 1)}</td><td>${fmt(B.comY * 100, 1)}</td><td class="df">${fmt((B.comY - A.comY) * 100, 1)} cm</td></tr>` +
    `<tr><td>TD時 接地点−重心<small>Touchdown distance</small></td><td>${fmt(tdA, 1)}</td><td>${fmt(tdB, 1)}</td><td class="df">${fmt(tdB - tdA, 1)} cm</td></tr>` +
    `<tr><td>支持／滞空<small>Stance / flight</small></td><td>${st(A)}</td><td>${st(B)}</td><td></td></tr>` +
    `<tr><td>推定速度<small>Model speed</small></td><td>${fmt(motion.L / motion.strideTime, 1)}</td><td>${fmt(motionB.L / motionB.strideTime, 1)}</td><td class="df">${fmt(motionB.L / motionB.strideTime - motion.L / motion.strideTime, 1)} m/s</td></tr>`;
  $('#cmpPhaseB').textContent = fmt(phaseB());
  if (document.activeElement !== $('#cmpRangeB')) $('#cmpRangeB').value = phaseB();
  $('#tagA').textContent = `A：${MODES[motion.mode].jp}　${fmt(S.phase)}%`;
  $('#tagB').textContent = `B：${MODES[motionB.mode].jp}　${fmt(phaseB())}%${C.layout === 'overlay' ? '（半透明）' : ''}`;
}
let tdDistB = { R: 0, L: 0 };
function afterCompareChange() {
  tdDistB = tdDistOf(motionB);
  updateTrajectories();
  dirty = true;
}
function setCompare(on) {
  C.on = on;
  $('#cmpBody').hidden = !on;
  $$('[data-cmp]').forEach(b => b.classList.toggle('on', (b.dataset.cmp === 'on') === on));
  if (!on) { C.target = 'A'; $$('[data-tgt]').forEach(b => b.classList.toggle('on', b.dataset.tgt === 'A')); C.playingB = false; }
  $('#editTarget').hidden = !on;
  $('#keyNote').textContent = on
    ? '編集対象のモデル（A または B）の現在の局面にキーフレームを保存します。独立再生では、モデルBはB側の位相で編集されます。'
    : '現在の局面で値を変更すると、その局面にキーフレームを保存して前後を再補間します。';
  afterCompareChange();
  applyCompareLayout();
  selChanged(); buildEventTable();
}
function initCompareUI() {
  $$('[data-cmp]').forEach(b => b.addEventListener('click', () => setCompare(b.dataset.cmp === 'on')));
  $$('[data-lay]').forEach(b => b.addEventListener('click', () => {
    C.layout = b.dataset.lay; $$('[data-lay]').forEach(x => x.classList.toggle('on', x === b)); applyCompareLayout();
  }));
  $$('[data-sync]').forEach(b => b.addEventListener('click', () => {
    C.sync = b.dataset.sync === 'sync';
    $$('[data-sync]').forEach(x => x.classList.toggle('on', x === b));
    if (!C.sync) C.phaseB = S.phase; else C.playingB = false;
    $('#cmpIndep').classList.toggle('off', C.sync);
    $('#btnPlayB').innerHTML = '▶ B 再生';
    dirty = true; refreshSliders();
  }));
  const setTarget = t => {
    C.target = t; $$('[data-tgt]').forEach(x => x.classList.toggle('on', x.dataset.tgt === t));
    selChanged(); buildEventTable(); dirty = true;
  };
  $$('[data-tgt]').forEach(b => b.addEventListener('click', () => setTarget(b.dataset.tgt)));
  $('#cmpSrcB').addEventListener('change', e => {
    const v = e.target.value;
    if (v === 'copyA') {
      motionB.states[motion.mode] = JSON.parse(JSON.stringify(motion.st));
      motionB.setMode(motion.mode);
      e.target.value = motion.mode;
      toast('モデルAの現在の設定（キーフレーム・イベント）をモデルBへ複製しました');
    } else motionB.setMode(v);
    afterCompareChange(); buildEventTable(); selChanged();
  });
  $('#btnResetB').addEventListener('click', () => { motionB.resetAll(); afterCompareChange(); buildEventTable(); selChanged(); toast('モデルBを初期設定に戻しました'); });
  $('#btnPlayB').addEventListener('click', () => {
    if (C.sync) return;
    C.playingB = !C.playingB;
    $('#btnPlayB').innerHTML = C.playingB ? '❚❚ B 一時停止' : '▶ B 再生';
  });
  $('#cmpRangeB').addEventListener('input', e => {
    if (C.sync) { pause(); setPhase(+e.target.value); return; }
    C.playingB = false; $('#btnPlayB').innerHTML = '▶ B 再生';
    C.phaseB = +e.target.value; dirty = true;
  });
  $('#cmpDurB').addEventListener('change', e => { C.durB = +e.target.value; });
  $('#btnAlignB').addEventListener('click', () => { C.phaseB = S.phase; dirty = true; });
}

// ================= モーダル（文献・定義） =================
function openModal() {
  const tag = k => `<span class="ptag ${k}">${{ lit: '文献値', interp: '補間・換算', edu: '教育用仮定' }[k]}</span>`;
  const angleRows = CHANNELS.map(c => `<tr><td><b>${c.jp}</b><br><span style="color:var(--mute);font-size:11px">${c.en}</span></td><td>${c.def}</td><td>${c.min}° 〜 ${c.max}°</td></tr>`).join('') +
    `<tr><td><b>下腿傾斜角</b><br><span style="color:var(--mute);font-size:11px">Shank inclination</span></td><td>足関節中心→膝関節中心のベクトルの鉛直からの角度（矢状面）。膝が足関節より前方にあるとき正。</td><td>表示のみ</td></tr>`;
  $('#modalBody').innerHTML = `
  <h2>文献・座標系・角度の定義</h2>
  <p>本教材は、査読付き論文で報告された運動の特徴（定性的傾向と一部の数値）を参考に、教育用に設計した運動学モデルです。<b>表示される角度・時間・速度は実測データではありません。</b>研究発表等で数値を引用する場合は、必ず原著論文を参照してください。</p>
  <h3>座標系 Coordinate system</h3>
  <ul>
    <li>全体座標系（右手系）：<b>X 軸 = 進行方向（前方）</b>、<b>Y 軸 = 鉛直上方</b>、<b>Z 軸 = 選手の右方</b>。原点は地面上。</li>
    <li>表示は「トレッドミル座標系」：1サイクルの平均前進量（ストライド長 × 位相）を差し引き、身体をほぼ定位置に表示。地面・グリッドは後方へ流れ、支持脚の足部は地面に対して静止します。</li>
    <li>1サイクル：右足接地（TD = 0%）から次の右足接地（100%）。左脚のイベントは右脚に対して 50% ずれた位置にあります。</li>
    <li>矢状面の回転：右側面から見て反時計回り（前方への回旋）を基本とし、各角度の正負は下表のとおり（ISB 推奨 [Wu et al., 2002] の考え方を参考に、矢状面中心に簡略化）。</li>
  </ul>
  <h3>関節角度の定義 Angle definitions</h3>
  <table class="deftab"><tr><th>角度</th><th>定義・正の方向</th><th>可動範囲（制限）</th></tr>${angleRows}</table>
  <h3>モデルの計算方法 Method</h3>
  <ul>
    <li>骨格：骨盤を根とする階層構造（骨盤→腰部→胸郭→頸部→頭部、胸郭→上腕→前腕→手、骨盤→大腿→下腿→足部→足趾）。各関節の回転はオイラー角からクォータニオンとして合成し、セグメント長は常に一定です。</li>
    <li>補間：周期的・単調保存3次エルミート補間（PCHIP）。キーフレーム値を超えるオーバーシュートが起きないため過伸展を防ぎ、0% と 100% は滑らかに接続します。</li>
    <li>接地拘束：支持期は足部（MTP 関節直下）を地面上に固定し、身体全体の位置をそこから逆算して<b>足部の滑り</b>を防止します。支持脚の足趾は地面と平行に保ちます。</li>
    <li>身体重心の上下動：滞空期は重力加速度 9.81 m/s² の放物線、支持期はこれと速度が連続する3次曲線とし、支持脚の膝・股・足関節を2リンク IK で数度補正して足部を地面に保ちます（このため表示中の最終角度はキーフレーム値と僅かに異なる場合があります）。</li>
    <li>遊脚の足部が地面より下に入る場合は IK で持ち上げ、<b>地面の突き抜け</b>を防止します。</li>
    <li>水平方向：滞空期は直前の支持期の平均前進速度を維持（水平方向の運動量保存の近似）。ストライド長・推定速度はこの運動学から算出したモデル値です。</li>
    <li>身体重心：de Leva (1996) の男性の質量比・質量中心位置を本モデルのセグメントに当てはめて推定（体幹は上部・中部・下部に分割）。</li>
    <li>頭部は視線を保つよう、体幹前傾の約45%を自動で補正しています。</li>
  </ul>
  <h3>数値の区分 Data provenance</h3>
  <table class="prov">${PROVENANCE.map(([a, k, b]) => `<tr><td>${a}</td><td>${tag(k)}</td><td>${b}</td></tr>`).join('')}</table>
  <h3>先行研究との照合 Validation（最高疾走速度局面・モデルA）</h3>
  <p class="note">現在のモデルAの動作から算出した値です（モデル出力であり実測値ではありません）。</p>
  <table class="prov">${validationRows()}</table>
  <h3>参考文献 References（書誌情報・DOI は PubMed で確認）</h3>
  <table class="reftab">${REFERENCES.map((r, i) => `<tr><td>[${i + 1}]</td><td>${r.authors} (${r.year}). <b>${r.title}</b>. <i>${r.journal}</i>. DOI: <a href="https://doi.org/${r.doi}" target="_blank" rel="noopener">${r.doi}</a><br><span style="color:var(--mute)">本教材での利用：${r.use}</span></td></tr>`).join('')}
  <tr><td>[${REFERENCES.length + 1}]</td><td>Winter DA. <b>Biomechanics and Motor Control of Human Movement</b> (4th ed.). Wiley, 2009.（書籍。DOI は本教材では未確認のため記載していません）<br><span style="color:var(--mute)">本教材での利用：身長に対するセグメント長比の目安。</span></td></tr></table>
  <h3>限界 Limitations</h3>
  <ul>
    <li>関節角度のキーフレームは教育用の仮定値で、特定の選手・研究の平均値を再現したものではありません。</li>
    <li>筋力・地面反力などの運動力学（キネティクス）は計算していません。</li>
    <li>加速局面は初期加速区間（数歩目）を代表する1サイクルとして単純化しており、歩ごとの変化は表現していません。</li>
  </ul>`;
  $('#modal').hidden = false;
}

// 検証用の指標を最高疾走速度局面（モデルA の maxv 状態）で算出
function validationMetrics() {
  const m = new Motion();
  m.states.maxv = JSON.parse(JSON.stringify(motion.states.maxv));
  m.setMode('maxv');
  const T = m.strideTime, P = n => wpos(m.rig, n);
  m.evaluate(0);
  const htd = (P('mtpSoleR').x - m.com().x) * 100, iktd = (P('kneeR').x - P('kneeL').x) * 100;
  const ce = m.calcEvents.R;
  const vel = p => { const a = m.evaluate(p - 0.5), ax = P('ankleR').x + m.L * (p - 0.5) / 100, cx = m.com().x + m.L * (p - 0.5) / 100;
    m.evaluate(p + 0.5); const bx = P('ankleR').x + m.L * (p + 0.5) / 100, dx = m.com().x + m.L * (p + 0.5) / 100; void a;
    const dt = T / 100; return [(bx - ax) / dt, ((bx - ax) - (dx - cx)) / dt]; };
  const [vg, vc] = vel(99);
  let rMax = -1e9, pMax = 0, rMin = 1e9, pMin = 0, tMax = -1e9, sMax = -1e9, sP = 0, cMin = 1e9, cP = 0;
  for (let i = 0; i < 200; i++) {
    const p = i / 2, r = m.evaluate(p);
    if (r.a.pelvisRot > rMax) { rMax = r.a.pelvisRot; pMax = p; }
    if (r.a.pelvisRot < rMin) { rMin = r.a.pelvisRot; pMin = p; }
    tMax = Math.max(tMax, Math.abs(r.a.thoraxRot));
    if (r.a.R.shoulder > sMax) { sMax = r.a.R.shoulder; sP = p; }
    const cy = m.com().y; if (cy < cMin) { cMin = cy; cP = p; }
  }
  let kMax = 0; for (let i = 0; i <= 40; i++) kMax = Math.max(kMax, m.evaluate(m.events.TO * i / 40).a.R.knee);
  const k0 = m.evaluate(0).a.R.knee, kTO = m.evaluate(m.events.TO).a.R.knee;
  return {
    htd: `${fmt(htd, 1)} cm`, iktd: `${fmt(iktd, 1)} cm`,
    reversal: `最大伸展 ${fmt(ce.MHE)}%・最大屈曲 ${fmt(ce.MHF)}%`,
    slide: '0.0 mm（水平）',
    footv: `対重心 ${fmt(vc, 1)} m/s・対地面 ${fmt(vg, 1)} m/s（99%）`,
    rot: `胸郭 ±${fmt(tMax, 0)}°・骨盤 ±${fmt((rMax - rMin) / 2, 0)}°（右骨盤前方の最大 ${fmt(pMax)}%）`,
    arm: `右肩の最大屈曲 ${fmt(sP)}%（右股関節の最大伸展 ${fmt(ce.MHE)}%）`,
    knee: `TD ${fmt(k0, 0)}° → 最大 ${fmt(kMax, 0)}° → TO ${fmt(kTO, 0)}°`,
    com: `最低点 ${fmt(cP)}%（支持期の ${fmt(cP / m.events.TO * 100, 0)}%）`,
  };
}
function validationRows() {
  const v = validationMetrics();
  const refName = k => { const r = REFERENCES.find(x => x.key === k); return r ? `${r.authors.split(',')[0]} et al. ${r.year}` : '—'; };
  return `<tr><th>項目</th><th>モデル値</th><th>参照（文献）／所見</th></tr>` + VALIDATION.map(x => `<tr><td><b>${x.item}</b></td><td>${v[x.model]}</td><td>${x.ref}<br><span style="color:var(--mute)">${x.src ? refName(x.src) + '：' : ''}${x.note}</span></td></tr>`).join('');
}

let toastT = null;
// 埋め込み表示（Claude のアーティファクト）ではホスト経由で保存
let hostDownloads = null;
try { if (window.claude && typeof window.claude.use === 'function') window.claude.use('downloads').then(d => { hostDownloads = d; }).catch(() => {}); } catch (e) { /* 通常のブラウザ */ }
function toast(msg) {
  const t = $('#toast'); t.textContent = msg; t.classList.add('show');
  clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 2600);
}

// ================= UI 結線 =================
function initUI() {
  // 表示トグル
  $('#toggles').innerHTML = TOGGLES.map(([id, jp, en, col]) => `<label class="tg"><input type="checkbox" data-tg="${id}" ${S.show[id] ? 'checked' : ''}><span>${jp}<br><small>${en}</small></span>${col ? `<i class="dot" style="background:${col}"></i>` : ''}</label>`).join('');
  $$('#toggles input').forEach(inp => inp.addEventListener('change', () => { S.show[inp.dataset.tg] = inp.checked; dirty = true; }));
  // モード
  $$('[data-mode]').forEach(b => b.addEventListener('click', () => {
    $$('[data-mode]').forEach(x => x.classList.toggle('on', x === b));
    motion.setMode(b.dataset.mode);
    afterMotionChange(true);
  }));
  $$('[data-side]').forEach(b => b.addEventListener('click', () => {
    $$('[data-side]').forEach(x => x.classList.toggle('on', x === b));
    S.side = b.dataset.side; S.editSide = S.side;
    $$('[data-es]').forEach(x => x.classList.toggle('on', x.dataset.es === S.editSide));
    setView(S.side === 'R' ? 'right' : 'left');
    updateHighlight(); updateTrajectories(); buildEventTable(); renderTimeline(); scheduleThumbs(); dirty = true;
  }));
  $$('[data-es]').forEach(b => b.addEventListener('click', () => {
    $$('[data-es]').forEach(x => x.classList.toggle('on', x === b));
    S.editSide = b.dataset.es; selChanged();
  }));
  // 視点
  $$('#views button').forEach(b => b.addEventListener('click', () => setView(b.dataset.view)));
  $('#autoRotate').addEventListener('change', e => { controls.autoRotate = e.target.checked; });
  $('#zoom').addEventListener('input', e => {
    const d = +e.target.value, dir = camera.position.clone().sub(controls.target).normalize();
    camera.position.copy(controls.target).addScaledVector(dir, d);
  });
  // 再生
  $('#btnPlay').addEventListener('click', () => (S.playing ? pause() : play()));
  $('#btnStepF').addEventListener('click', () => stepBy(S.step));
  $('#btnStepB').addEventListener('click', () => stepBy(-S.step));
  $('#btnNextEv').addEventListener('click', () => jumpEvent(1));
  $('#btnPrevEv').addEventListener('click', () => jumpEvent(-1));
  $('#loop').addEventListener('change', e => { S.loop = e.target.checked; });
  $('#dur').addEventListener('change', e => { S.duration = +e.target.value; });
  $('#stepSize').addEventListener('change', e => { S.step = +e.target.value; });
  $('#tlRange').addEventListener('input', e => { pause(); setPhase(+e.target.value); });
  // キー操作
  window.addEventListener('keydown', e => {
    if (['INPUT', 'SELECT', 'TEXTAREA'].includes(document.activeElement?.tagName) && document.activeElement.id !== 'tlRange') return;
    if (e.code === 'Space') { e.preventDefault(); S.playing ? pause() : play(); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); stepBy(S.step); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); stepBy(-S.step); }
    else if (e.key === '.' ) jumpEvent(1);
    else if (e.key === ',') jumpEvent(-1);
    else if (e.key === 'Escape') $('#modal').hidden = true;
  });
  // キーフレーム操作
  $('#btnDelKey').addEventListener('click', () => {
    if (EM().motion.deleteKeyNear(S.editSide, S.sel, editPhase())) { afterMotionChange(); toast('キーフレームを削除しました'); }
    else toast('この局面（±0.6%）に選択関節のキーフレームがないか、最小数（2）のため削除できません');
  });
  $('#btnResetJoint').addEventListener('click', () => { EM().motion.resetChannel(S.editSide, S.sel); afterMotionChange(); toast(`${C.on ? 'モデル' + EM().id + '：' : ''}${CH[S.sel].jp}を初期設定に戻しました`); });
  let armT = null;
  $('#btnResetAll').addEventListener('click', e => {
    const b = e.currentTarget;
    if (!b.classList.contains('armed')) {
      b.classList.add('armed'); b.textContent = 'もう一度押すと初期化します';
      clearTimeout(armT); armT = setTimeout(() => { b.classList.remove('armed'); b.textContent = 'すべて初期設定に戻す'; }, 3500);
      return;
    }
    clearTimeout(armT); b.classList.remove('armed'); b.textContent = 'すべて初期設定に戻す';
    const mo = EM().motion;
    mo.resetAll(); afterMotionChange(true);
    toast(`${C.on ? 'モデル' + EM().id + '：' : ''}${MODES[mo.mode].jp}を初期設定に戻しました`);
  });
  $('#btnResetEvents').addEventListener('click', () => {
    const mo = EM().motion, d = MODES[mo.mode].events;
    for (const id of ['MHF', 'MHE', 'TO', 'FS', 'MVKD', 'MVP']) mo.setEvent(id, d[id]);
    for (const id of ['FS', 'TO', 'MHE', 'MHF']) mo.setEvent(id, d[id]);
    afterMotionChange(true);
  });
  $('#btnExport').addEventListener('click', exportPNG);
  $('#btnRefs').addEventListener('click', openModal);
  $('#btnRefs2').addEventListener('click', openModal);
  $('#modalClose').addEventListener('click', () => { $('#modal').hidden = true; });
  $('#modal').addEventListener('click', e => { if (e.target.id === 'modal') $('#modal').hidden = true; });
  $('#provMini').innerHTML = `<table class="prov">${PROVENANCE.slice(0, 6).map(([a, k]) => `<tr><td>${a}</td><td><span class="ptag ${k}">${{ lit: '文献値', interp: '補間・換算', edu: '教育用仮定' }[k]}</span></td></tr>`).join('')}</table>`;
}

// ================= 起動 =================
buildSliders();
initUI();
initCompareUI();
tdDistB = tdDistOf(motionB);
resize();
updateHighlight();
afterMotionChange(true);
setView('right', 4.2);
requestAnimationFrame(frame);
window.__app = { S, C, motion, motionB, rig, rigB, renderer, setPhase, exportPNG, camera, controls, setCompare };
void SEG;
