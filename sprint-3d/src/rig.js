// 階層的骨格（リグ）と人体マネキンの形状
import * as THREE from 'three';
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { SEG } from './data.js';

const D2R = Math.PI / 180;

// ---------- 形状生成 ----------
function interpProfile(pts, t) {
  if (t <= pts[0][0]) return pts[0][1];
  for (let i = 0; i < pts.length - 1; i++) {
    const [t0, r0] = pts[i], [t1, r1] = pts[i + 1];
    if (t <= t1) {
      let s = (t - t0) / (t1 - t0);
      s = s * s * (3 - 2 * s);
      return r0 + (r1 - r0) * s;
    }
  }
  return pts[pts.length - 1][1];
}

// 回転体（Lathe）で筋肉の膨らみを持つセグメントを作る
// up=false: 原点から -Y 方向へ length、up=true: +Y 方向へ
function limbGeometry(length, profile, opt = {}) {
  const { up = false, sx = 1, sz = 1, bulges = [], seg = 40, radial = 40, start = 0 } = opt;
  const r0 = interpProfile(profile, 0), r1 = interpProfile(profile, 1);
  const pts = [];
  for (let i = 0; i <= seg; i++) {
    const t = i / seg;
    let r = interpProfile(profile, t);
    const u0 = t * length, u1 = (1 - t) * length;
    if (u0 < r0) r *= Math.sqrt(Math.max(0, 1 - (1 - u0 / r0) ** 2));
    if (u1 < r1) r *= Math.sqrt(Math.max(0, 1 - (1 - u1 / r1) ** 2));
    const y = start + (up ? 1 : -1) * t * length;
    pts.push(new THREE.Vector2(Math.max(r, 1e-4), y));
  }
  if (!up) pts.reverse();
  let g = new THREE.LatheGeometry(pts, radial);
  g.deleteAttribute('normal');
  g.deleteAttribute('uv');
  g = mergeVertices(g, 1e-5);
  const pos = g.attributes.position;
  const v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const t = Math.abs(v.y - start) / length;
    const rr = Math.hypot(v.x, v.z) || 1e-6;
    let add = 0;
    for (const b of bulges) {
      const gss = Math.exp(-(((t - b.t) / b.w) ** 2));
      const dirc = Math.max(0, (b.dir || 1) * v.x / rr);
      add += (b.dir || 1) * b.amp * gss * Math.pow(dirc, 1.4);
    }
    v.x += add;
    v.x *= sx; v.z *= sz;
    pos.setXYZ(i, v.x, v.y, v.z);
  }
  g.computeVertexNormals();
  return g;
}

function ellipsoid(rx, ry, rz, seg = 32) {
  const g = new THREE.SphereGeometry(1, seg, Math.round(seg * 0.75));
  g.scale(rx, ry, rz);
  return g;
}

export function createMaterials() {
  const phys = (color, rough = 0.42, cc = 0.35) => new THREE.MeshPhysicalMaterial({
    color, roughness: rough, metalness: 0.0, clearcoat: cc, clearcoatRoughness: 0.4,
  });
  return {
    white: phys(0xf5f6f8, 0.40, 0.45),
    light: phys(0xd7dbe2, 0.42, 0.4),
    navy: phys(0x1f3159, 0.52, 0.25),
    navyDark: phys(0x16223f, 0.5, 0.3),
    joint: phys(0x3a3f48, 0.38, 0.5),
    gold: new THREE.MeshPhysicalMaterial({ color: 0xc9a227, roughness: 0.28, metalness: 0.65, clearcoat: 0.6, emissive: 0x3a2a00, emissiveIntensity: 0.25 }),
  };
}

// ---------- リグ ----------
// joints: 名前付き Object3D。meshes=true のとき形状を付与
export function buildRig(withMeshes, mats) {
  const J = {};
  const mk = (name, parent, x = 0, y = 0, z = 0) => {
    const o = new THREE.Object3D();
    o.name = name;
    o.position.set(x, y, z);
    if (parent) parent.add(o);
    J[name] = o;
    return o;
  };
  const root = mk('root', null);
  const pelvis = mk('pelvis', root);
  pelvis.rotation.order = 'YZX';
  const L5 = mk('L5', pelvis, 0, SEG.lumbarL5, 0);
  L5.rotation.order = 'YZX';
  const T12 = mk('T12', L5, 0, SEG.lumbar, 0);
  T12.rotation.order = 'YZX';
  const C7 = mk('C7', T12, 0, SEG.thorax, 0);
  const C1 = mk('C1', C7, 0, SEG.neck, 0);
  mk('headTop', C1, 0.0, SEG.head, 0);

  for (const s of ['R', 'L']) {
    const sg = s === 'R' ? 1 : -1;
    const hip = mk('hip' + s, pelvis, 0, 0, sg * SEG.hipHalfWidth);
    hip.rotation.order = 'ZXY';
    const knee = mk('knee' + s, hip, 0, -SEG.thigh, 0);
    const ankle = mk('ankle' + s, knee, 0, -SEG.shank, 0);
    const mtp = mk('mtp' + s, ankle, SEG.mtp, -0.055, 0);
    mk('heel' + s, ankle, -SEG.heelBack, -SEG.ankleH, 0);
    mk('mtpSole' + s, ankle, SEG.mtp, -SEG.ankleH, 0);
    mk('toeTip' + s, mtp, SEG.toe, -0.02, 0);
    const sh = mk('shoulder' + s, T12, 0, SEG.shoulderY, sg * SEG.shoulderHalf);
    sh.rotation.order = 'ZXY';
    const el = mk('elbow' + s, sh, 0, -SEG.upperArm, 0);
    const wr = mk('wrist' + s, el, 0, -SEG.forearm, 0);
    mk('met3' + s, wr, 0, -0.09, 0);
    mk('handEnd' + s, wr, 0.0, -SEG.hand, 0);
  }

  const rig = { root, J, jointMeshes: {} };
  if (withMeshes) addMeshes(rig, mats);
  return rig;
}

function addMeshes(rig, M) {
  const J = rig.J;
  const add = (parent, geom, mat, pos, rotZ = 0) => {
    const m = new THREE.Mesh(geom, mat);
    if (pos) m.position.set(pos[0], pos[1], pos[2]);
    if (rotZ) m.rotation.z = rotZ;
    m.castShadow = true;
    m.receiveShadow = true;
    parent.add(m);
    return m;
  };
  const jointBall = (name, parent, r, pos = [0, 0, 0]) => {
    const m = add(parent, new THREE.SphereGeometry(r, 28, 20), M.joint, pos);
    rig.jointMeshes[name] = m;
    return m;
  };

  // 骨盤（ネイビー）
  add(J.pelvis, limbGeometry(0.205, [[0, 0.098], [0.3, 0.132], [0.7, 0.128], [1, 0.116]],
    { up: true, start: -0.075, sx: 0.80, sz: 1.22, bulges: [{ t: 0.35, w: 0.25, amp: 0.022, dir: -1 }, { t: 0.6, w: 0.3, amp: 0.006, dir: 1 }] }), M.navy);
  // 腰部
  add(J.L5, limbGeometry(SEG.lumbar + 0.03, [[0, 0.112], [0.5, 0.108], [1, 0.118]],
    { up: true, start: -0.01, sx: 0.74, sz: 1.06, bulges: [{ t: 0.5, w: 0.3, amp: 0.006, dir: 1 }] }), M.white);
  // 胸郭
  add(J.T12, limbGeometry(SEG.thorax + 0.01, [[0, 0.118], [0.3, 0.136], [0.62, 0.153], [0.84, 0.150], [1, 0.08]],
    { up: true, start: -0.005, sx: 0.70, sz: 1.12, bulges: [{ t: 0.68, w: 0.14, amp: 0.016, dir: 1 }, { t: 0.55, w: 0.25, amp: 0.01, dir: -1 }] }), M.white);
  // 頸部
  add(J.C7, limbGeometry(0.12, [[0, 0.056], [1, 0.047]], { up: true, start: -0.025 }), M.light);
  // 頭部（顔のないマネキン）
  add(J.C1, ellipsoid(0.09, 0.113, 0.08), M.white, [0.014, 0.1, 0]);
  // 関節（体幹）
  jointBall('L5', J.L5, 0.095).scale.set(0.78, 0.45, 1.16);
  jointBall('T12', J.T12, 0.1).scale.set(0.76, 0.4, 1.1);
  jointBall('C7', J.C7, 0.05);
  jointBall('C1', J.C1, 0.038);

  for (const s of ['R', 'L']) {
    const sg = s === 'R' ? 1 : -1;
    // 大腿
    add(J['hip' + s], limbGeometry(SEG.thigh, [[0, 0.084], [0.12, 0.09], [0.45, 0.079], [0.8, 0.058], [1, 0.049]],
      { sx: 1.0, sz: 0.94, bulges: [{ t: 0.55, w: 0.2, amp: 0.013, dir: 1 }, { t: 0.4, w: 0.25, amp: 0.008, dir: -1 }] }), M.navy);
    jointBall('hip' + s, J['hip' + s], 0.06);
    // 下腿
    add(J['knee' + s], limbGeometry(SEG.shank, [[0, 0.051], [0.18, 0.057], [0.35, 0.053], [0.72, 0.035], [1, 0.029]],
      { sx: 1.04, sz: 0.9, bulges: [{ t: 0.24, w: 0.13, amp: 0.017, dir: -1 }] }), M.navy);
    jointBall('knee' + s, J['knee' + s], 0.056);
    // 足部・足趾
    add(J['ankle' + s], ellipsoid(0.112, 0.036, 0.046), M.navyDark, [0.048, -0.04, 0]);
    add(J['ankle' + s], ellipsoid(0.05, 0.04, 0.042), M.navyDark, [-0.012, -0.035, 0]);
    jointBall('ankle' + s, J['ankle' + s], 0.039);
    add(J['mtp' + s], ellipsoid(0.042, 0.019, 0.043), M.navyDark, [0.03, -0.001, 0]);
    jointBall('mtp' + s, J['mtp' + s], 0.021);
    // 上腕・前腕・手
    add(J['shoulder' + s], ellipsoid(0.062, 0.07, 0.058), M.white, [0, -0.02, sg * 0.006]); // 三角筋
    add(J['shoulder' + s], limbGeometry(SEG.upperArm, [[0, 0.05], [0.15, 0.051], [0.5, 0.044], [1, 0.036]],
      { bulges: [{ t: 0.5, w: 0.2, amp: 0.008, dir: 1 }, { t: 0.35, w: 0.25, amp: 0.008, dir: -1 }] }), M.white);
    jointBall('shoulder' + s, J['shoulder' + s], 0.047);
    add(J['elbow' + s], limbGeometry(SEG.forearm, [[0, 0.04], [0.25, 0.043], [0.7, 0.031], [1, 0.025]]), M.light);
    jointBall('elbow' + s, J['elbow' + s], 0.041);
    const hand = add(J['wrist' + s], new THREE.CapsuleGeometry(0.034, 0.075, 8, 20), M.light, [0.004, -0.075, 0]);
    hand.scale.set(1, 1, 0.62);
    jointBall('wrist' + s, J['wrist' + s], 0.029);
  }
}

// ---------- 姿勢の適用 ----------
// a: { pelvisTilt, pelvisRot, trunkLean, thoraxRot, R:{...}, L:{...} }
export function applyPose(rig, a, rootPos) {
  const J = rig.J;
  if (rootPos) J.root.position.copy(rootPos);
  J.pelvis.rotation.set(0, a.pelvisRot * D2R, -a.pelvisTilt * D2R);
  const relLean = a.trunkLean - a.pelvisTilt;
  const relRot = a.thoraxRot - a.pelvisRot;
  J.L5.rotation.set(0, 0.4 * relRot * D2R, -0.4 * relLean * D2R);
  J.T12.rotation.set(0, 0.6 * relRot * D2R, -0.6 * relLean * D2R);
  // 頭部：視線を保つ自動補正（頭部の鉛直からの傾き ≈ 体幹前傾 × 0.55）
  const headRel = -0.45 * a.trunkLean;
  J.C7.rotation.set(0, -0.3 * a.thoraxRot * D2R, -0.5 * headRel * D2R);
  J.C1.rotation.set(0, -0.3 * a.thoraxRot * D2R, -0.5 * headRel * D2R);
  for (const s of ['R', 'L']) {
    const sg = s === 'R' ? 1 : -1;
    const q = a[s];
    J['hip' + s].rotation.set(-sg * q.hipAbd * D2R, sg * q.hipRot * D2R, q.hipFlex * D2R);
    J['knee' + s].rotation.set(0, 0, -q.knee * D2R);
    J['ankle' + s].rotation.set(0, 0, q.ankle * D2R);
    J['mtp' + s].rotation.set(0, 0, (q.toe || 0) * D2R);
    J['shoulder' + s].rotation.set(-sg * 7 * D2R, 0, q.shoulder * D2R);
    J['elbow' + s].rotation.set(0, 0, q.elbow * D2R);
    J['wrist' + s].rotation.set(0, 0, 8 * D2R);
  }
  J.root.updateMatrixWorld(true);
}

export function wpos(rig, name, target = new THREE.Vector3()) {
  return rig.J[name].getWorldPosition(target);
}
