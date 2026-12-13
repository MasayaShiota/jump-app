// 階層的骨格（リグ）と人体マネキンの形状
import * as THREE from 'three';
import { mergeVertices, mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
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

// 回転体（Lathe）を基に、筋群の膨らみ（muscles）を付加したセグメント形状を作る
// up=false: 原点から -Y 方向へ length、up=true: +Y 方向へ
// muscles: { t: 長軸位置(0..1), ang: 周方向[deg]（0=前方 +X, 90=+Z 側, 180=後方）,
//            wt: 長軸方向の幅, wa: 周方向の幅[deg], a: 半径方向の変位[m]（負で溝） }
// 筋腹は長軸・周方向とも滑らかなガウス分布で与え、輪郭のみを穏やかに表現する
function limbGeometry(length, profile, opt = {}) {
  const { up = false, sx = 1, sz = 1, muscles = [], seg = 56, radial = 56, start = 0, mirror = 1, capK = 1 } = opt;
  const r0 = interpProfile(profile, 0) * capK, r1 = interpProfile(profile, 1) * capK;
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
    const rr = Math.hypot(v.x, v.z);
    if (rr > 1e-5) {
      const ang = Math.atan2(v.z, v.x) * 180 / Math.PI;
      // 端部（丸めたキャップ）では変位を弱める
      const capW = Math.min(1, rr / (0.6 * Math.max(r0, r1)));
      let add = 0;
      for (const m of muscles) {
        let d = ang - mirror * m.ang;
        d = ((d + 540) % 360) - 180;
        add += m.a * Math.exp(-(((t - m.t) / m.wt) ** 2)) * Math.exp(-((d / m.wa) ** 2));
      }
      const k = (rr + add * capW) / rr;
      v.x *= k; v.z *= k;
    }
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

// 足部（シューズ状のラスト形状）：踵は丸く、前足部は幅広、足底は平坦
function footGeometry() {
  const g = new THREE.SphereGeometry(1, 48, 28);
  const pos = g.attributes.position;
  const x0 = -SEG.heelBack - 0.012, x1 = SEG.mtp + 0.012;
  const sole = -SEG.ankleH;
  const v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const u = (v.x + 1) / 2; // 0: 踵, 1: 前足部
    const px = x0 + u * (x1 - x0);
    const sm = (a, b, x) => { const s = Math.min(1, Math.max(0, (x - a) / (b - a))); return s * s * (3 - 2 * s); };
    const top = 0.012 - 0.058 * sm(0.0, 0.15, px);           // 甲の高さ
    const w = 0.031 + 0.017 * sm(-0.04, 0.12, px);            // 幅
    const mid = (top + sole) / 2, half = (top - sole) / 2;
    const yy = v.y < 0 ? mid - half * Math.pow(-v.y, 0.32) : mid + half * v.y;
    const medialArch = v.z * -1 > 0.3 && v.y < 0 ? 0.004 * sm(0.0, 0.05, px) * (1 - sm(0.08, 0.13, px)) : 0;
    pos.setXYZ(i, px, yy + medialArch, v.z * w);
  }
  g.computeVertexNormals();
  return g;
}

function toeGeometry() {
  const g = new THREE.SphereGeometry(1, 32, 20);
  const pos = g.attributes.position;
  const v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const u = (v.x + 1) / 2;
    const px = -0.012 + u * (SEG.toe + 0.012);
    const top = 0.011 - 0.012 * u, sole = -0.02;
    const mid = (top + sole) / 2, half = (top - sole) / 2;
    const yy = v.y < 0 ? mid - half * Math.pow(-v.y, 0.35) : mid + half * v.y;
    pos.setXYZ(i, px, yy, v.z * (0.047 - 0.012 * u * u));
  }
  g.computeVertexNormals();
  return g;
}

// opts: { opacity, palette: 'A' | 'B' }
export function createMaterials(opts = {}) {
  const { opacity = 1, palette = 'A' } = opts;
  const transparent = opacity < 1;
  // 筋の質感を強調しない、セミマットのマネキン仕上げ
  const phys = (color, rough = 0.5, cc = 0.18) => new THREE.MeshPhysicalMaterial({
    color, roughness: rough, metalness: 0.0, clearcoat: cc, clearcoatRoughness: 0.55,
    sheen: 0.25, sheenRoughness: 0.8, sheenColor: 0xffffff,
    transparent, opacity, depthWrite: !transparent,
  });
  const C = palette === 'B'
    ? { white: 0xe9eef6, light: 0xc9d5e6, navy: 0x7a8fae, navyDark: 0x5d7193, joint: 0x5a6070 }
    : { white: 0xf5f6f8, light: 0xd7dbe2, navy: 0x1f3159, navyDark: 0x16223f, joint: 0x3a3f48 };
  return {
    white: phys(C.white, 0.48, 0.22),
    light: phys(C.light, 0.5, 0.2),
    navy: phys(C.navy, 0.6, 0.12),
    navyDark: phys(C.navyDark, 0.58, 0.15),
    joint: phys(C.joint, 0.42, 0.3),
    gold: new THREE.MeshPhysicalMaterial({ color: 0xc9a227, roughness: 0.3, metalness: 0.6, clearcoat: 0.5, emissive: 0x3a2a00, emissiveIntensity: 0.25, transparent, opacity, depthWrite: !transparent }),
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

  const rig = { root, J, jointMeshes: {}, meshes: [] };
  if (withMeshes) addMeshes(rig, mats);
  return rig;
}

// 形状は左右・モデル間で共有（ジオメトリのキャッシュ）
const GEO = {};
function geo(key, fn) { return GEO[key] || (GEO[key] = fn()); }

function addMeshes(rig, M) {
  const J = rig.J;
  const add = (parent, geom, mat, pos) => {
    const m = new THREE.Mesh(geom, mat);
    if (pos) m.position.set(pos[0], pos[1], pos[2]);
    m.castShadow = true;
    m.receiveShadow = true;
    m.userData.matKey = Object.keys(M).find(k => M[k] === mat);
    parent.add(m);
    rig.meshes.push(m);
    return m;
  };
  const jointBall = (name, parent, r, pos = [0, 0, 0], scale = [1, 1, 1]) => {
    const m = add(parent, geo('ball' + r, () => new THREE.SphereGeometry(r, 32, 22)), M.joint, pos);
    m.scale.set(scale[0], scale[1], scale[2]);
    rig.jointMeshes[name] = m;
    return m;
  };

  // ---- 骨盤（ネイビー）：大殿筋の丸みと殿裂、大転子部のわずかな凹み ----
  add(J.pelvis, geo('pelvis', () => limbGeometry(0.235,
    [[0, 0.058], [0.2, 0.112], [0.45, 0.128], [0.75, 0.120], [1, 0.112]],
    { up: true, start: -0.125, sx: 0.80, sz: 1.12, capK: 0.55, muscles: [
      { t: 0.37, ang: 146, wt: 0.19, wa: 25, a: 0.029 },  // 大殿筋（右）
      { t: 0.37, ang: -146, wt: 0.19, wa: 25, a: 0.029 },  // 大殿筋（左）
      { t: 0.3, ang: 180, wt: 0.24, wa: 8, a: -0.012 },   // 殿裂
      { t: 0.5, ang: 95, wt: 0.14, wa: 18, a: -0.006 },   // 大転子後方の凹み
      { t: 0.5, ang: -95, wt: 0.14, wa: 18, a: -0.006 },
      { t: 0.66, ang: 125, wt: 0.12, wa: 30, a: 0.008 },  // 中殿筋
      { t: 0.66, ang: -125, wt: 0.12, wa: 30, a: 0.008 },
      { t: 0.55, ang: 0, wt: 0.3, wa: 40, a: -0.006 },    // 下腹部の平坦化
    ] })), M.navy);
  // ---- 腰部：腹直筋・脊柱起立筋 ----
  add(J.L5, geo('lumbar', () => limbGeometry(SEG.lumbar + 0.05,
    [[0, 0.112], [0.45, 0.106], [0.8, 0.104], [1, 0.096]],
    { up: true, start: -0.02, sx: 0.74, sz: 1.06, capK: 0.2, muscles: [
      { t: 0.5, ang: 0, wt: 0.45, wa: 30, a: 0.006 },     // 腹直筋
      { t: 0.5, ang: 0, wt: 0.45, wa: 5, a: -0.003 },     // 白線
      { t: 0.5, ang: 162, wt: 0.5, wa: 14, a: 0.010 },    // 脊柱起立筋
      { t: 0.5, ang: -162, wt: 0.5, wa: 14, a: 0.010 },
      { t: 0.5, ang: 180, wt: 0.6, wa: 6, a: -0.006 },    // 脊柱溝
    ] })), M.white);
  // ---- 胸郭：大胸筋・広背筋（逆三角形）・僧帽筋 ----
  add(J.T12, geo('thorax', () => limbGeometry(SEG.thorax + 0.03,
    [[0, 0.106], [0.25, 0.116], [0.55, 0.142], [0.76, 0.152], [0.85, 0.142], [0.93, 0.112], [1, 0.062]],
    { up: true, start: -0.02, sx: 0.68, sz: 1.12, capK: 0.3, muscles: [
      { t: 0.75, ang: 36, wt: 0.11, wa: 28, a: 0.021 },   // 大胸筋（右）
      { t: 0.75, ang: -36, wt: 0.11, wa: 28, a: 0.021 },  // 大胸筋（左）
      { t: 0.72, ang: 0, wt: 0.2, wa: 8, a: -0.007 },     // 胸骨部の溝
      { t: 0.56, ang: 112, wt: 0.2, wa: 26, a: 0.016 },   // 広背筋（右）
      { t: 0.56, ang: -112, wt: 0.2, wa: 26, a: 0.016 },  // 広背筋（左）
      { t: 0.3, ang: 0, wt: 0.2, wa: 32, a: 0.005 },      // 腹直筋上部
      { t: 0.82, ang: 155, wt: 0.14, wa: 26, a: 0.010 },  // 菱形筋・僧帽筋中部
      { t: 0.82, ang: -155, wt: 0.14, wa: 26, a: 0.010 },
      { t: 0.6, ang: 180, wt: 0.5, wa: 6, a: -0.006 },    // 脊柱溝
      { t: 0.93, ang: 120, wt: 0.07, wa: 30, a: 0.008 },  // 僧帽筋上部（頸部から肩への傾斜）
      { t: 0.93, ang: -120, wt: 0.07, wa: 30, a: 0.008 },
      { t: 0.18, ang: 70, wt: 0.14, wa: 30, a: -0.004 },  // 腹斜筋部のくびれ
      { t: 0.18, ang: -70, wt: 0.14, wa: 30, a: -0.004 },
    ] })), M.white);
  // ---- 頸部・頭部 ----
  add(J.C7, geo('neck', () => limbGeometry(0.13, [[0, 0.060], [0.5, 0.050], [1, 0.047]],
    { up: true, start: -0.03, sx: 0.95, muscles: [
      { t: 0.45, ang: 45, wt: 0.3, wa: 20, a: 0.004 }, { t: 0.45, ang: -45, wt: 0.3, wa: 20, a: 0.004 }] })), M.light);
  const head = add(J.C1, geo('head', () => {
    const g = ellipsoid(0.088, 0.112, 0.079, 40);
    const p = g.attributes.position, v = new THREE.Vector3();
    for (let i = 0; i < p.count; i++) { // 後頭部の丸み・顎へのすぼまり
      v.fromBufferAttribute(p, i);
      if (v.y < 0) { const k = 1 - 0.18 * (-v.y / 0.112) ** 1.5; v.z *= k; if (v.x < 0) v.x *= k; }
      if (v.x < 0 && v.y > -0.02) v.x *= 1.06;
      p.setXYZ(i, v.x, v.y, v.z);
    }
    g.computeVertexNormals();
    return g;
  }), M.white, [0.014, 0.1, 0]);
  head.rotation.z = -0.08;
  // 関節（体幹）：薄い継ぎ目として表示
  // 腰椎・胸腰移行部：体側の小さな標識（体幹の輪郭を分断しない）
  const sideBadges = (name, parent, zz, r) => {
    const g = geo('badge' + name, () => {
      const a = new THREE.SphereGeometry(r, 24, 16); a.scale(1, 1, 0.4); a.translate(0, 0, zz);
      const b = a.clone(); b.translate(0, 0, -2 * zz);
      return mergeGeometries([a, b]);
    });
    const m = add(parent, g, M.joint);
    rig.jointMeshes[name] = m;
  };
  sideBadges('L5', J.L5, 0.118, 0.024);
  sideBadges('T12', J.T12, 0.124, 0.024);
  jointBall('C7', J.C7, 0.052, [0, 0, 0], [1, 0.6, 1]);
  jointBall('C1', J.C1, 0.038);

  for (const s of ['R', 'L']) {
    const sg = s === 'R' ? 1 : -1;
    // ---- 大腿：大腿四頭筋（外側広筋・内側広筋・大腿直筋）、ハムストリングス、内転筋群 ----
    add(J['hip' + s], geo('thigh' + s, () => limbGeometry(SEG.thigh + 0.03,
      [[0, 0.082], [0.12, 0.089], [0.38, 0.082], [0.7, 0.064], [0.9, 0.051], [1, 0.047]],
      { start: 0.03, sx: 1.0, sz: 0.95, mirror: sg, muscles: [
        { t: 0.45, ang: 8, wt: 0.26, wa: 34, a: 0.010 },    // 大腿直筋
        { t: 0.48, ang: 72, wt: 0.24, wa: 34, a: 0.011 },   // 外側広筋
        { t: 0.8, ang: -42, wt: 0.1, wa: 32, a: 0.011 },    // 内側広筋（涙滴状）
        { t: 0.42, ang: 168, wt: 0.27, wa: 30, a: 0.010 },  // 大腿二頭筋
        { t: 0.42, ang: -158, wt: 0.27, wa: 30, a: 0.010 }, // 半腱様筋・半膜様筋
        { t: 0.22, ang: -95, wt: 0.2, wa: 38, a: 0.008 },   // 内転筋群
        { t: 0.55, ang: 115, wt: 0.32, wa: 10, a: -0.003 }, // 腸脛靭帯に沿う浅い溝
        { t: 0.96, ang: 0, wt: 0.06, wa: 40, a: -0.004 },   // 膝蓋骨上の平坦化
      ] })), M.navy);
    jointBall('hip' + s, J['hip' + s], 0.032, [0, 0, sg * 0.082], [1, 1, 0.36]);
    // ---- 下腿：下腿三頭筋（腓腹筋内側頭・外側頭、ヒラメ筋）、前脛骨筋 ----
    add(J['knee' + s], geo('shank' + s, () => limbGeometry(SEG.shank,
      [[0, 0.049], [0.14, 0.053], [0.3, 0.051], [0.62, 0.036], [0.86, 0.027], [1, 0.029]],
      { sx: 1.0, sz: 0.9, mirror: sg, muscles: [
        { t: 0.28, ang: -150, wt: 0.14, wa: 36, a: 0.019 }, // 腓腹筋内側頭（低く大きい）
        { t: 0.23, ang: 148, wt: 0.12, wa: 32, a: 0.014 },  // 腓腹筋外側頭
        { t: 0.5, ang: 180, wt: 0.15, wa: 58, a: 0.006 },   // ヒラメ筋
        { t: 0.5, ang: 155, wt: 0.12, wa: 30, a: 0.004 },
        { t: 0.3, ang: 42, wt: 0.2, wa: 26, a: 0.005 },     // 前脛骨筋
        { t: 0.5, ang: -28, wt: 0.4, wa: 18, a: -0.004 },   // 脛骨内側面の平坦部
        { t: 0.82, ang: 180, wt: 0.1, wa: 46, a: -0.004 },  // アキレス腱部のくびれ
      ] })), M.navy);
    jointBall('knee' + s, J['knee' + s], 0.05, [0.004, 0, 0], [0.98, 0.86, 0.94]);
    // ---- 足部・足趾 ----
    add(J['ankle' + s], geo('foot', footGeometry), M.navyDark);
    jointBall('ankle' + s, J['ankle' + s], 0.034, [0, -0.004, 0], [0.95, 0.9, 1.08]);
    add(J['mtp' + s], geo('toe', toeGeometry), M.navyDark);
    jointBall('mtp' + s, J['mtp' + s], 0.03, [0, -0.004, 0], [0.42, 0.62, 1.58]);
    // ---- 上腕：三角筋（前部・中部・後部）、上腕二頭筋、上腕三頭筋 ----
    add(J['shoulder' + s], geo('upperArm' + s, () => limbGeometry(SEG.upperArm + 0.05,
      [[0, 0.054], [0.14, 0.058], [0.34, 0.045], [0.7, 0.040], [1, 0.035]],
      { start: 0.05, mirror: sg, muscles: [
        { t: 0.18, ang: 90, wt: 0.15, wa: 46, a: 0.011 },   // 三角筋中部
        { t: 0.16, ang: 25, wt: 0.14, wa: 34, a: 0.008 },   // 三角筋前部
        { t: 0.16, ang: 155, wt: 0.14, wa: 34, a: 0.008 },  // 三角筋後部
        { t: 0.4, ang: 90, wt: 0.06, wa: 30, a: -0.003 },   // 三角筋停止部の凹み
        { t: 0.58, ang: 0, wt: 0.2, wa: 38, a: 0.008 },     // 上腕二頭筋
        { t: 0.48, ang: 175, wt: 0.22, wa: 46, a: 0.009 },  // 上腕三頭筋
      ] })), M.white);
    jointBall('shoulder' + s, J['shoulder' + s], 0.028, [0, 0, sg * 0.064], [1, 1, 0.42]);
    // ---- 前腕 ----
    add(J['elbow' + s], geo('forearm' + s, () => limbGeometry(SEG.forearm,
      [[0, 0.040], [0.22, 0.043], [0.6, 0.031], [1, 0.024]],
      { sx: 0.92, sz: 1.08, mirror: sg, muscles: [
        { t: 0.24, ang: 60, wt: 0.16, wa: 34, a: 0.006 },   // 腕橈骨筋
        { t: 0.3, ang: -110, wt: 0.2, wa: 40, a: 0.004 },   // 前腕屈筋群
      ] })), M.light);
    jointBall('elbow' + s, J['elbow' + s], 0.039, [0, 0, 0], [0.95, 0.9, 1]);
    const hand = add(J['wrist' + s], geo('hand', () => new THREE.CapsuleGeometry(0.033, 0.072, 8, 22)), M.light, [0.006, -0.072, 0]);
    hand.scale.set(1, 1, 0.6);
    jointBall('wrist' + s, J['wrist' + s], 0.026, [0, 0, 0], [0.9, 0.8, 1]);
  }
}

// モデルの材質一式を差し替え（比較モード用）
export function setRigMaterials(rig, M) {
  for (const m of rig.meshes) {
    const k = m.userData.matKey;
    if (k && M[k]) m.material = M[k];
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
