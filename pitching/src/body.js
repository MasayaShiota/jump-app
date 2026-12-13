// マネキン型の人体メッシュ（顔のないマネキン、筋の輪郭を持つロフト形状）
import * as THREE from 'three';
import { pchip, D2R } from './math.js';

const V = THREE.Vector3;
export const PALETTE = {
  A: { upper: 0xedeff2, lower: 0x1e2b4a, joint: 0x3b4049, shoe: 0x16181d, sole: 0xc9ced6, glove: 0x7a4e2d, pocket: 0x5a3720 },
  B: { upper: 0xf4d6d6, lower: 0x7a1f2b, joint: 0x4a2e33, shoe: 0x2a1418, sole: 0xd8c4c6, glove: 0x8a4a2d, pocket: 0x5e2e1c },
};
export const GOLD = 0xe8c66a;

// リング列からメッシュ（継ぎ目なし、両端は扇形で閉じる）
function loft(rings) {
  const nr = rings.length, ns = rings[0].length;
  const pos = [], idx = [];
  for (const r of rings) for (const p of r) pos.push(p.x, p.y, p.z);
  for (let i = 0; i < nr - 1; i++) for (let j = 0; j < ns; j++) {
    const a = i * ns + j, b = i * ns + (j + 1) % ns, c = (i + 1) * ns + j, d = (i + 1) * ns + (j + 1) % ns;
    idx.push(a, c, b, b, c, d);
  }
  const cap = (ri, flip) => {
    const c = new V(); for (const p of rings[ri]) c.add(p); c.divideScalar(ns);
    // 端面は頂点を複製して側面の法線を乱さない（継ぎ目の明るい線を防ぐ）。中央を少し膨らませる
    const base = pos.length / 3;
    for (const p of rings[ri]) pos.push(p.x, p.y, p.z);
    const nb = rings[Math.max(0, Math.min(nr - 1, ri + (flip ? -1 : 1)))][0];
    const out = new V().subVectors(rings[ri][0], nb).normalize();
    let rad = 0; for (const p of rings[ri]) rad = Math.max(rad, p.distanceTo(c));
    const ci = pos.length / 3; pos.push(c.x + out.x * rad * 0.15, c.y + out.y * rad * 0.15, c.z + out.z * rad * 0.15);
    for (let j = 0; j < ns; j++) { const a = base + j, b = base + (j + 1) % ns; if (flip) idx.push(ci, b, a); else idx.push(ci, a, b); }
  };
  cap(0, false); cap(nr - 1, true);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}
const angd = (a, b) => { let d = a - b; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; return d; };
const bumpSum = (bumps, v, th, side) => {
  let s = 0;
  for (const b of bumps) {
    const bth = (side === 'L' ? -1 : 1) * b.th * D2R;
    s += b.a * Math.exp(-(((v - b.v) / b.bw) ** 2)) * Math.exp(-((angd(th, bth) / ((b.tw || 60) * D2R)) ** 2));
  }
  return s;
};

// 四肢：近位(原点)→遠位(-Y)。th=0 前方、+90°=内側
export function limbGeo(L, prof, { ex = 1, ez = 1, bumps = [], side = 'R', g = 1, cap = 0.08, rs = 40, ls = 44, dir = -1 } = {}) {
  const rf = pchip(prof);
  const rings = [];
  const vs = [];
  const capN = 6;
  for (let k = capN; k >= 1; k--) vs.push(-cap * (k / capN));
  for (let i = 0; i <= ls; i++) vs.push(i / ls);
  for (let k = 1; k <= capN; k++) vs.push(1 + cap * (k / capN));
  for (const v of vs) {
    const vv = Math.min(1, Math.max(0, v));
    let r = rf(vv) * g;
    if (v < 0) r *= Math.sqrt(Math.max(0.0004, 1 - (v / cap) ** 2));
    if (v > 1) r *= Math.sqrt(Math.max(0.0004, 1 - ((v - 1) / cap) ** 2));
    const ring = [];
    for (let j = 0; j < rs; j++) {
      const th = (j / rs) * Math.PI * 2;
      const rr = r * (1 + bumpSum(bumps, vv, th, side));
      ring.push(new V(rr * Math.sin(th) * ex, dir * v * L, rr * Math.cos(th) * ez));
    }
    rings.push(ring);
  }
  if (dir < 0) rings.reverse();
  return loft(rings);
}

// 体幹：超楕円断面のロフト。y0〜y1、W(v),D(v)は半幅・半奥行
export function trunkGeo(y0, y1, Wk, Dk, { n = 2.6, bumps = [], g = 1, rs = 56, ls = 40, front = null } = {}) {
  const Wf = pchip(Wk), Df = pchip(Dk), Ff = front ? pchip(front) : null;
  const rings = [];
  for (let i = 0; i <= ls; i++) {
    const v = i / ls, y = y0 + (y1 - y0) * v;
    const W = Wf(v) * g, D = Df(v) * g, F = Ff ? Ff(v) * g : D;
    const ring = [];
    for (let j = 0; j < rs; j++) {
      const th = (j / rs) * Math.PI * 2, s = Math.sin(th), c = Math.cos(th);
      const k = 1 + bumpSum(bumps, v, th, 'R');
      const dd = c > 0 ? F : D;
      ring.push(new V(W * Math.sign(s) * Math.abs(s) ** (2 / n) * k, y, dd * Math.sign(c) * Math.abs(c) ** (2 / n) * k));
    }
    rings.push(ring);
  }
  return loft(rings);
}

function headGeo(A) {
  const g = new THREE.SphereGeometry(1, 48, 36);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    let x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    let sx = 0.077, sy = 0.112, sz = 0.096;
    if (y < 0) { const t = -y; sx *= 1 - 0.28 * t * t; sz *= 1 - 0.1 * t * t; if (z > 0) sz *= 1 - 0.12 * t; }
    if (z < 0 && y > -0.3) sz *= 1.06;
    if (z > 0.3 && y > -0.2 && y < 0.5) sz *= 1.02;
    p.setXYZ(i, x * sx * A.H / 1.8, y * sy * A.H / 1.8, z * sz * A.H / 1.8);
  }
  g.computeVertexNormals();
  return g;
}

function shoeGeo(A, part) {
  const ah = A.ankleH, sole = -ah + 0.008;
  const rings = [];
  const ns = 36;
  const sec = (z, w, yb, yt, n = 3.2) => {
    const ring = [], cy = (yb + yt) / 2, hh = (yt - yb) / 2;
    for (let j = 0; j < ns; j++) {
      const th = (j / ns) * Math.PI * 2, s = Math.sin(th), c = Math.cos(th);
      ring.push(new V(w * Math.sign(s) * Math.abs(s) ** (2 / n), cy + hh * Math.sign(c) * Math.abs(c) ** (2 / n), z));
    }
    return ring;
  };
  if (part === 'rear') {
    const z0 = -A.heel - 0.012, z1 = A.mtp + 0.004;
    const N = 26;
    for (let i = 0; i <= N; i++) {
      const u = i / N, z = z0 + (z1 - z0) * u;
      const endR = Math.min(1, Math.sqrt(Math.max(0.02, u / 0.12)));
      const w = (0.034 + 0.013 * u) * endR * A.H / 1.8;
      const top = z < 0 ? -0.42 * ah + 0.3 * ah * ((z - z0) / (0 - z0)) : -0.12 * ah - 0.43 * ah * (z / z1);
      rings.push(sec(z, w, sole, top - (1 - endR) * 0.01));
    }
  } else {
    const L = A.toe - A.mtp + 0.014, N = 18, oy = -A.ankleH * 0.45; // 足趾セグメント原点（MTP関節）からの相対
    for (let i = 0; i <= N; i++) {
      const u = i / N, z = -0.006 + L * u;
      const endR = Math.sqrt(Math.max(0.03, 1 - Math.max(0, (u - 0.62) / 0.38) ** 2));
      const w = 0.046 * (1 - 0.22 * u) * endR * A.H / 1.8;
      rings.push(sec(z, w, sole - oy, (-0.55 * ah - 0.25 * ah * u) - oy, 3));
    }
  }
  return loft(rings);
}

function soleGeo(A, part) {
  const ah = A.ankleH, y0 = -ah, y1 = -ah + 0.012;
  const shape = new THREE.Shape();
  const pts = [];
  if (part === 'rear') {
    const z0 = -A.heel - 0.014, z1 = A.mtp + 0.004;
    for (let i = 0; i <= 12; i++) { const u = i / 12; const z = z0 + (z1 - z0) * u; const er = Math.min(1, Math.sqrt(Math.max(0.05, u / 0.12))); pts.push([(0.037 + 0.013 * u) * er * A.H / 1.8, z]); }
  } else {
    const L = A.toe - A.mtp + 0.016;
    for (let i = 0; i <= 12; i++) { const u = i / 12; const er = Math.sqrt(Math.max(0.05, 1 - Math.max(0, (u - 0.6) / 0.4) ** 2)); pts.push([0.05 * (1 - 0.2 * u) * er * A.H / 1.8, -0.006 + L * u]); }
  }
  shape.moveTo(pts[0][0], pts[0][1]);
  for (const p of pts) shape.lineTo(p[0], p[1]);
  for (let i = pts.length - 1; i >= 0; i--) shape.lineTo(-pts[i][0], pts[i][1]);
  const g = new THREE.ExtrudeGeometry(shape, { depth: y1 - y0, bevelEnabled: false, curveSegments: 4 });
  g.rotateX(Math.PI / 2); // shape(x,y)→(x,0,y) 、押し出しは -Y
  g.translate(0, y1 - (part === 'toe' ? -A.ankleH * 0.45 : 0), 0);
  return g;
}

function ballGeo(r) {
  const grp = new THREE.Group();
  grp.add(new THREE.Mesh(new THREE.SphereGeometry(r, 32, 24), new THREE.MeshStandardMaterial({ color: 0xf7f5ef, roughness: 0.6 })));
  const pts = [];
  for (let i = 0; i <= 160; i++) {
    const t = (i / 160) * Math.PI * 2;
    const a = 0.44;
    const x = Math.cos(t) * (1 - a) + a * Math.cos(3 * t) * 0.0, y = Math.sin(t), z = a * Math.sin(2 * t) * 1.1;
    pts.push(new V(x, z, y).normalize().multiplyScalar(r * 1.005));
  }
  const curve = new THREE.CatmullRomCurve3(pts, true);
  grp.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 160, r * 0.045, 6, true), new THREE.MeshStandardMaterial({ color: 0xc8102e, roughness: 0.5 })));
  return grp;
}

function gloveGroup(A, side, mats) {
  const s = side === 'R' ? -1 : 1, k = A.H / 1.8;
  const grp = new THREE.Group();
  const pocket = trunkGeo(-0.02 * k, -0.2 * k, [[0, 0.045], [0.25, 0.07], [0.6, 0.078], [1, 0.05]], [[0, 0.04], [0.5, 0.045], [1, 0.03]], { n: 2.4, g: 1, rs: 40, ls: 24 });
  const m1 = new THREE.Mesh(pocket, mats.glove); m1.position.set(0, 0, 0.022 * k); grp.add(m1);
  const fx = [0.042, 0.015, -0.013, -0.04];
  fx.forEach((x, i) => {
    const len = (0.12 - Math.abs(i - 1.3) * 0.012) * k;
    const f = new THREE.Mesh(new THREE.CapsuleGeometry(0.019 * k, len, 4, 12), mats.glove);
    f.position.set(s * x * k * 1.1, (-0.2 - len / 2 + 0.03) * k, 0.03 * k);
    f.rotation.z = s * (x * 2.2);
    f.scale.set(1, 1, 0.8);
    grp.add(f);
  });
  const th = new THREE.Mesh(new THREE.CapsuleGeometry(0.02 * k, 0.12 * k, 4, 12), mats.glove);
  th.position.set(s * 0.07 * k, -0.12 * k, 0.045 * k); th.rotation.z = s * 0.55; th.rotation.x = -0.2; grp.add(th);
  const web = new THREE.Mesh(new THREE.SphereGeometry(0.05 * k, 20, 14), mats.pocket);
  web.scale.set(0.9, 1.3, 0.35); web.position.set(s * 0.066 * k, -0.235 * k, 0.05 * k); grp.add(web);
  const pk = new THREE.Mesh(new THREE.SphereGeometry(0.06 * k, 24, 16), mats.pocket);
  pk.scale.set(1.05, 1.5, 0.35); pk.position.set(s * 0.01 * k, -0.15 * k, 0.07 * k); grp.add(pk);
  const strap = new THREE.Mesh(new THREE.TorusGeometry(0.043 * k, 0.012 * k, 8, 24), mats.pocket);
  strap.rotation.x = Math.PI / 2; strap.position.set(0, -0.03 * k, 0.015 * k); strap.scale.set(1.1, 0.85, 1); grp.add(strap);
  return grp;
}

const FINGERS = [ // [x(橈側+), 長さ3節, 半径]
  { x: 0.026, L: [0.043, 0.026, 0.021], r: 0.0093 },
  { x: 0.009, L: [0.047, 0.03, 0.022], r: 0.0095 },
  { x: -0.009, L: [0.044, 0.028, 0.021], r: 0.009 },
  { x: -0.025, L: [0.035, 0.021, 0.019], r: 0.008 },
];
const POSE_GRIP = [[45, 55, 25], [45, 55, 25], [75, 95, 55], [80, 95, 55]];
const POSE_OPEN = [[12, 10, 5], [10, 8, 5], [14, 12, 6], [16, 14, 8]];
const POSE_RELAX = [[30, 35, 15], [32, 38, 16], [36, 40, 18], [40, 42, 20]];

function handGroup(A, side, mat, jointMat, detailed) {
  const s = side === 'R' ? -1 : 1, k = A.Lh / 0.194;
  const grp = new THREE.Group();
  const palm = limbGeo(0.094 * k, [[0, 0.025], [0.3, 0.031], [0.75, 0.034], [1, 0.032]], { ex: 1.25, ez: 0.5, side, cap: 0.12, rs: 28, ls: 16 });
  grp.add(new THREE.Mesh(palm, mat));
  const fingers = [];
  if (detailed) {
    FINGERS.forEach(f => {
      let parent = new THREE.Object3D();
      parent.position.set(-s * f.x * k, -0.092 * k, 0.002);
      grp.add(parent);
      const chain = [];
      f.L.forEach((len, i) => {
        const node = i === 0 ? parent : new THREE.Object3D();
        if (i > 0) { node.position.set(0, -f.L[i - 1] * k, 0); chain[i - 1].add(node); }
        const r = f.r * k * (1 - i * 0.08);
        const cap = new THREE.Mesh(new THREE.CapsuleGeometry(r, len * k - r * 1.2, 3, 10), mat);
        cap.position.y = -len * k / 2; node.add(cap);
        chain.push(node);
      });
      fingers.push(chain);
    });
    const tb = new THREE.Object3D();
    tb.position.set(-s * 0.03 * k, -0.022 * k, 0.012 * k);
    tb.rotation.set(-0.5, 0, s * 0.55);
    grp.add(tb);
    const tchain = [tb];
    [0.042, 0.032, 0.026].forEach((len, i) => {
      const node = i === 0 ? tb : new THREE.Object3D();
      if (i > 0) { node.position.set(0, -[0.042, 0.032][i - 1] * k, 0); tchain[i - 1].add(node); tchain.push(node); }
      const r = 0.0115 * k * (1 - i * 0.1);
      const cap = new THREE.Mesh(new THREE.CapsuleGeometry(r, len * k - r, 3, 10), mat);
      cap.position.y = -len * k / 2; node.add(cap);
    });
    fingers.push(tchain);
  }
  grp.userData.fingers = fingers;
  grp.userData.setGrip = (g, relax = false) => {
    const fp = relax ? POSE_RELAX : null;
    fingers.forEach((ch, fi) => {
      if (fi < 4) ch.forEach((n, j) => { const a = fp ? fp[fi][j] : POSE_OPEN[fi][j] + (POSE_GRIP[fi][j] - POSE_OPEN[fi][j]) * g; n.rotation.x = -a * D2R; });
      else ch.forEach((n, j) => { if (j > 0) n.rotation.x = -(fp ? 20 : 10 + 30 * g) * D2R; });
    });
  };
  return grp;
}

// 人体モデル一式
export function createBody(A, theme = 'A', { ghost = false, opacity = 1 } = {}) {
  const pal = PALETTE[theme];
  const mk = (color, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.72, metalness: 0.0, ...extra, ...(ghost || opacity < 1 ? { transparent: true, opacity, depthWrite: !ghost } : {}) });
  const mats = { upper: mk(pal.upper), lower: mk(pal.lower), joint: mk(pal.joint, { roughness: 0.5 }), shoe: mk(pal.shoe, { roughness: 0.45 }), sole: mk(pal.sole), glove: mk(pal.glove, { roughness: 0.6 }), pocket: mk(pal.pocket, { roughness: 0.7 }), spike: mk(0x9aa3ad, { metalness: 0.8, roughness: 0.3 }) };
  const g = A.girth;
  const root = new THREE.Group();
  const parts = [];
  const add = (seg, geo, mat, opts = {}) => {
    const m = new THREE.Mesh(geo, mat);
    m.matrixAutoUpdate = false; m.castShadow = !ghost; m.receiveShadow = !ghost;
    root.add(m); parts.push({ seg, obj: m, ...opts });
    return m;
  };
  // 骨盤（ネイビー）
  add('pelvis', trunkGeo(-0.115 * A.H / 1.8, 0.115 * A.H / 1.8, [[0, 0.115], [0.3, 0.158], [0.55, 0.165], [0.8, 0.15], [1, 0.138]], [[0, 0.085], [0.4, 0.1], [0.7, 0.105], [1, 0.1]],
    { n: 2.3, g, bumps: [{ v: 0.4, bw: 0.25, th: 160, tw: 30, a: 0.16 }, { v: 0.4, bw: 0.25, th: -160, tw: 30, a: 0.16 }] }), mats.lower);
  // 腰部・腹部（白）
  add('lumbar', trunkGeo(-0.06, A.Ll + 0.06, [[0, 0.142], [0.5, 0.13], [1, 0.138]], [[0, 0.1], [0.5, 0.098], [1, 0.105]],
    { n: 2.5, g, front: [[0, 0.104], [0.5, 0.106], [1, 0.11]], bumps: [{ v: 0.5, bw: 0.4, th: 75, tw: 25, a: 0.05 }, { v: 0.5, bw: 0.4, th: -75, tw: 25, a: 0.05 }, { v: 0.5, bw: 0.6, th: 180, tw: 10, a: -0.05 }] }), mats.upper);
  // 胸郭（白）：大胸筋・広背筋・肩甲骨・僧帽筋
  const Lt = A.Lth + 0.06;
  add('thorax', trunkGeo(-0.03, Lt, [[0, 0.135], [0.25, 0.145], [0.55, 0.165], [0.75, 0.168], [0.86, 0.15], [0.94, 0.105], [1, 0.06]], [[0, 0.1], [0.4, 0.108], [0.7, 0.112], [0.88, 0.095], [1, 0.055]],
    { n: 2.5, g, front: [[0, 0.11], [0.4, 0.118], [0.68, 0.13], [0.85, 0.11], [1, 0.06]],
      bumps: [{ v: 0.68, bw: 0.12, th: 38, tw: 26, a: 0.07 }, { v: 0.68, bw: 0.12, th: -38, tw: 26, a: 0.07 }, { v: 0.5, bw: 0.25, th: 118, tw: 22, a: 0.06 }, { v: 0.5, bw: 0.25, th: -118, tw: 22, a: 0.06 },
        { v: 0.74, bw: 0.12, th: 152, tw: 16, a: 0.05 }, { v: 0.74, bw: 0.12, th: -152, tw: 16, a: 0.05 }, { v: 0.5, bw: 0.7, th: 180, tw: 7, a: -0.05 }, { v: 0.35, bw: 0.3, th: 0, tw: 6, a: -0.025 }] }), mats.upper);
  add('neck', trunkGeo(-0.02, A.Ln + 0.03, [[0, 0.06], [0.5, 0.052], [1, 0.05]], [[0, 0.06], [1, 0.05]], { n: 2.2, g: Math.sqrt(g) }), mats.upper);
  const head = add('head', headGeo(A), mats.upper, { offset: new V(0, A.headR * 0.95, 0.01) });
  // 上肢
  for (const side of ['R', 'L']) {
    add('hum' + side, limbGeo(A.Lu, [[0, 0.05], [0.12, 0.054], [0.45, 0.044], [0.8, 0.037], [1, 0.034]], { side, g,
      bumps: [{ v: 0.12, bw: 0.18, th: -95, tw: 55, a: 0.22 }, { v: 0.15, bw: 0.14, th: -25, tw: 35, a: 0.12 }, { v: 0.55, bw: 0.2, th: 5, tw: 40, a: 0.14 }, { v: 0.35, bw: 0.25, th: 175, tw: 45, a: 0.12 }] }), mats.upper);
    add('fa' + side, limbGeo(A.Lf, [[0, 0.04], [0.2, 0.044], [0.6, 0.031], [1, 0.024]], { side, g, ex: 1.12, ez: 0.86,
      bumps: [{ v: 0.18, bw: 0.18, th: -60, tw: 40, a: 0.16 }, { v: 0.22, bw: 0.22, th: 80, tw: 40, a: 0.1 }] }), mats.upper);
    const hg = handGroup(A, side, mats.upper, mats.joint, !ghost && side === 'R' || (!ghost && side === 'L'));
    hg.matrixAutoUpdate = false; root.add(hg); parts.push({ seg: 'hand' + side, obj: hg, hand: side });
    hg.traverse(o => { if (o.isMesh) { o.castShadow = !ghost; } });
    if (side === 'L') { const gl = gloveGroup(A, side, mats); hg.add(gl); gl.traverse(o => { if (o.isMesh) o.castShadow = !ghost; }); hg.userData.fingers.forEach(ch => ch[0].visible = false); }
    // 下肢
    add('thigh' + side, limbGeo(A.L1, [[0, 0.088], [0.12, 0.09], [0.5, 0.074], [0.85, 0.054], [1, 0.05]], { side, g,
      bumps: [{ v: 0.48, bw: 0.3, th: 0, tw: 40, a: 0.1 }, { v: 0.5, bw: 0.28, th: -75, tw: 35, a: 0.1 }, { v: 0.82, bw: 0.1, th: 55, tw: 30, a: 0.14 }, { v: 0.4, bw: 0.3, th: 180, tw: 40, a: 0.08 }, { v: 0.2, bw: 0.25, th: 100, tw: 35, a: 0.08 }] }), mats.lower);
    add('shank' + side, limbGeo(A.L2, [[0, 0.052], [0.25, 0.056], [0.7, 0.036], [1, 0.031]], { side, g,
      bumps: [{ v: 0.27, bw: 0.14, th: 150, tw: 30, a: 0.24 }, { v: 0.25, bw: 0.13, th: -150, tw: 28, a: 0.18 }, { v: 0.3, bw: 0.25, th: -18, tw: 20, a: 0.05 }] }), mats.lower);
    add('foot' + side, shoeGeo(A, 'rear'), mats.shoe);
    add('foot' + side, soleGeo(A, 'rear'), mats.sole);
    add('toe' + side, shoeGeo(A, 'toe'), mats.shoe);
    add('toe' + side, soleGeo(A, 'toe'), mats.sole);
    if (!ghost) {
      const sp = new THREE.CylinderGeometry(0.004, 0.006, 0.01, 6);
      for (const [x, z] of [[0.025, -0.03], [-0.025, -0.03], [0, -0.055]]) { const m = add('foot' + side, sp, mats.spike); m.userData.local = new V(x, -A.ankleH - 0.004, z); }
      for (const [x, z] of [[0.03, 0.02], [-0.03, 0.02], [0, 0.05]]) { const m = add('toe' + side, sp, mats.spike); m.userData.local = new V(x, -A.ankleH + A.ankleH * 0.45 - 0.004, z); }
    }
  }
  // 関節（ダークグレー）
  const joints = {};
  const jr = { shR: 0.044, shL: 0.044, elR: 0.031, elL: 0.031, wrR: 0.022, wrL: 0.022, hipR: 0.058, hipL: 0.058, kneeR: 0.046, kneeL: 0.046, ankleR: 0.033, ankleL: 0.033, C7: 0.038, T12: 0.06, pelvis: 0.03 };
  for (const [name, r] of Object.entries(jr)) {
    const m = new THREE.Mesh(new THREE.SphereGeometry(r * (name.startsWith('hip') || name === 'T12' ? 1 : Math.sqrt(g)) * A.H / 1.8, 28, 20), mats.joint.clone());
    m.castShadow = !ghost; m.matrixAutoUpdate = false; m.userData.joint = name;
    if (name === 'T12') m.scale.set(2.05, 0.55, 1.5);
    if (name === 'pelvis' || name === 'T12') m.material.visible = false; // 選択判定用（非表示）
    root.add(m); joints[name] = m;
  }
  const ball = ballGeo(A.ballR); ball.traverse(o => { if (o.isMesh) o.castShadow = !ghost; });
  root.add(ball);
  if (ghost) ball.visible = false;
  const tmpM = new THREE.Matrix4(), tmpQ = new THREE.Quaternion();
  const one = new V(1, 1, 1);
  const body = {
    root, parts, joints, ball, mats, theme,
    update(pose) {
      for (const p of parts) {
        const S = pose.seg[p.seg]; if (!S) continue;
        if (p.obj.userData.local) { const lp = p.obj.userData.local.clone().applyQuaternion(S.q).add(S.p); p.obj.matrix.compose(lp, S.q, one); }
        else p.obj.matrix.compose(S.p, S.q, one);
        if (p.offset) { p.obj.matrix.compose(p.offset.clone().applyQuaternion(S.q).add(S.p), S.q, one); }
        if (p.hand && p.obj.userData.setGrip) p.obj.userData.setGrip(p.hand === 'R' ? pose.gripR : 0, p.hand === 'L');
        p.obj.matrixWorldNeedsUpdate = true;
      }
      for (const [n, m] of Object.entries(joints)) {
        const j = pose.j[n]; if (!j) continue;
        const q = n === 'T12' ? pose.seg.lumbar.q : (pose.seg.thorax.q);
        m.matrix.compose(j, q, m.scale); m.matrixWorldNeedsUpdate = true;
      }
      ball.position.copy(pose.j.ball);
      ball.quaternion.copy(pose.seg.handR.q);
    },
    setSelected(name) { for (const [n, m] of Object.entries(joints)) { if (n === 'T12' || n === 'pelvis') m.material.visible = n === name; m.material.color.setHex(n === name ? GOLD : pal.joint); m.material.emissive.setHex(n === name ? 0x3a2a00 : 0); } },
    setOpacity(o) { for (const m of Object.values(mats)) { m.transparent = o < 1; m.opacity = o; m.depthWrite = o >= 1 || !ghost; m.needsUpdate = true; } for (const j of Object.values(joints)) { j.material.transparent = o < 1; j.material.opacity = o; j.material.needsUpdate = true; } },
    dispose() { root.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose?.(); }); },
  };
  return body;
}
