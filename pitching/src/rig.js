// 骨格モデル：順運動学（FK）と下肢・両手の解析的2リンク逆運動学（IK）
// 座標系（グローバル）：右手系、原点=投手板前縁中央の上面、+X=ホーム方向（投球方向）、+Y=鉛直上向き、
// +Z=右投手の投球腕側（三塁側）。左投げは内部的に右投げモデルを計算し、表示時にZ軸を反転する。
// セグメント局所座標：+Y=近位/上方、+Z=前方（解剖学的前面）、+X=左方。
import * as THREE from 'three';
import { D2R, clamp, smooth } from './math.js';

const V = THREE.Vector3, Q = THREE.Quaternion;
export const FIELD = -0.254; // マウンド高 10 inch
export const HOME_X = 18.44; // 投手板前縁→本塁 60ft6in
const Y = new V(0, 1, 0);

export function moundY(x, z) {
  let y = x <= 0.1524 ? 0 : -(x - 0.1524) / 12;          // 投手板前方 6inch から 1inch/ft の傾斜
  const px = clamp(x, -0.61, 0.1524), pz = clamp(z, -0.76, 0.76);
  const d = Math.hypot(x < 0.1524 ? x - px : 0, z - pz);
  y = Math.min(y, FIELD * smooth(d / 1.9));
  return Math.max(FIELD, y);
}
export const flatY = () => 0;
export const groundFn = env => (env === 'mound' ? moundY : flatY);
export const fieldLevel = env => (env === 'mound' ? FIELD : 0);

export const qAx = (x, y, z, deg) => new Q().setFromAxisAngle(new V(x, y, z), deg * D2R);
export const Rx = d => qAx(1, 0, 0, d), Ry = d => qAx(0, 1, 0, d), Rz = d => qAx(0, 0, 1, d);
export const qEulerYZX = (tilt, open, obl) => new Q().setFromEuler(new THREE.Euler(tilt * D2R, open * D2R, obl * D2R, 'YZX'));
const add = (p, q, v) => v.clone().applyQuaternion(q).add(p);

export function basisQuat(yAxis, zHint) {
  const y = yAxis.clone().normalize();
  const z = zHint.clone().sub(y.clone().multiplyScalar(zHint.dot(y)));
  if (z.lengthSq() < 1e-10) z.set(0, 0, 1).sub(y.clone().multiplyScalar(y.z));
  z.normalize();
  const x = new V().crossVectors(y, z);
  return new Q().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z));
}

// 足部：チャンネル(x,z,浮上量hy,向きyaw,踵挙上pitch)→足関節位置と足部姿勢。MTP関節を回転中心とした踵挙上。
export function footState(C, side, t, A, gfn) {
  const x = C[side + '.x'](t), z = C[side + '.z'](t), hy = Math.max(0, C[side + '.hy'](t));
  const yaw = C[side + '.yaw'](t), pitch = C[side + '.pitch'](t);
  const qY = Ry(yaw), q = qY.clone().multiply(Rx(pitch));
  const sole = -A.ankleH;
  const ground = gfn(x, z);
  const mtpG = add(new V(x, ground, z), qY, new V(0, 0, A.mtp));
  const ankle = add(mtpG, q, new V(0, -sole, -A.mtp));
  ankle.y += hy;
  const toeFlex = hy < 0.02 ? clamp(pitch, 0, 65) : clamp(pitch * 0.35, -10, 30);
  const toeQ = q.clone().multiply(Rx(-toeFlex));
  const pts = () => {
    const heel = add(ankle, q, new V(0, sole, -A.heel));
    const mtp = add(ankle, q, new V(0, sole, A.mtp));
    const mtpJ = add(ankle, q, new V(0, sole * 0.45, A.mtp));
    const toe = add(mtpJ, toeQ, new V(0, sole * 0.55, A.toe - A.mtp));
    return { heel, mtp, mtpJ, toe };
  };
  let p = pts();
  let deficit = 0;
  for (const k of ['heel', 'mtp', 'toe']) deficit = Math.max(deficit, gfn(p[k].x, p[k].z) - p[k].y);
  if (deficit > 0) { ankle.y += deficit; p = pts(); }
  return { ankle, q, toeQ, yaw, pitch, hy, contact: hy <= 0.002, ...p };
}

// 2リンクIK：近位点S、遠位目標W、リンク長L1,L2、極ベクトルpole → 中間関節位置
export function twoBone(S, W, L1, L2, pole) {
  const dv = W.clone().sub(S);
  let d = dv.length();
  const dmax = L1 + L2 - 1e-5, dmin = Math.abs(L1 - L2) + 1e-4;
  const reach = d;
  d = clamp(d, dmin, dmax);
  const u = dv.normalize();
  const ca = clamp((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d), -1, 1);
  const v = pole.clone().sub(u.clone().multiplyScalar(pole.dot(u)));
  if (v.lengthSq() < 1e-10) v.set(0, 0, 1);
  v.normalize();
  const M = S.clone().add(u.clone().multiplyScalar(L1 * ca)).add(v.multiplyScalar(L1 * Math.sqrt(1 - ca * ca)));
  const Wc = S.clone().add(u.clone().multiplyScalar(d));
  return { M, W: Wc, over: reach > dmax + 1e-6 ? reach - dmax : 0 };
}

const legLen = (A, kneeFlexDeg) => Math.sqrt(A.L1 ** 2 + A.L2 ** 2 + 2 * A.L1 * A.L2 * Math.cos(kneeFlexDeg * D2R));
export { legLen };

// 上腕の胸郭に対する回転（ISB推奨の上腕胸郭 Y-X'-Y'' 系に準拠: 挙上面→挙上→軸回旋）
export function humRel(side, hz, abd, er) {
  return side === 'R' ? Ry(hz).multiply(Rz(-abd)).multiply(Ry(-er)) : Ry(-hz).multiply(Rz(abd)).multiply(Ry(er));
}

export function evalPose(M, t) {
  const { A, C } = M;
  const gfn = M.gfn;
  const pose = { t, seg: {}, j: {}, flag: {} };
  const seg = (n, p, q) => { pose.seg[n] = { p: p.clone(), q: q.clone() }; };
  const J = pose.j;
  // 骨盤
  const Pp = new V(C['pelvis.x'](t), C['pelvis.y'](t), C['pelvis.z'](t));
  const qP = qEulerYZX(C['pelvis.tilt'](t), C['pelvis.open'](t), C['pelvis.obl'](t));
  seg('pelvis', Pp, qP); J.pelvis = Pp.clone();
  J.hipL = add(Pp, qP, new V(A.hjc / 2, 0, 0));
  J.hipR = add(Pp, qP, new V(-A.hjc / 2, 0, 0));
  // 体幹（胸郭の向きはグローバルな前傾・側屈・回旋で指定、腰部は骨盤と胸郭の中間姿勢）
  const L5 = add(Pp, qP, new V(0, A.pelvisToL5, -0.02));
  const fwd = C['trunk.fwd'](t), lat = C['trunk.lat'](t), topen = C['trunk.open'](t);
  const dir = new V(Math.tan(clamp(fwd, -80, 80) * D2R), 1, -Math.tan(clamp(lat, -80, 80) * D2R)).normalize();
  const qT = new Q().setFromUnitVectors(Y, dir).multiply(Ry(topen));
  const qL = qP.clone().slerp(qT, 0.5);
  const T12 = add(L5, qL, new V(0, A.Ll, 0));
  seg('lumbar', L5, qL); seg('thorax', T12, qT);
  J.L5 = L5; J.T12 = T12;
  const C7 = add(T12, qT, new V(0, A.Lth + 0.03, -0.035));
  J.C7 = C7;
  // 頭部：本塁方向を注視（胸郭に対して可動域制限）
  const target = new V(HOME_X, M.field + 0.8, 0);
  const hp = C7.clone().add(new V(0, 0.15, 0));
  const dl = target.clone().sub(hp).normalize().applyQuaternion(qT.clone().invert());
  const yawRel = clamp(Math.atan2(dl.x, dl.z) / D2R, -85, 85);
  const pitRel = clamp(Math.asin(clamp(-dl.y, -1, 1)) / D2R + 0, -35, 40);
  const qH = qT.clone().multiply(Ry(yawRel)).multiply(Rx(pitRel));
  const qN = qT.clone().slerp(qH, 0.5);
  const neckTop = add(C7, qN, new V(0, A.Ln, 0));
  seg('neck', C7, qN); seg('head', neckTop, qH);
  J.head = add(neckTop, qH, new V(0, A.headR * 0.95, 0.01));
  // 上肢
  const handsW = C['hands.w'](t);
  for (const side of ['R', 'L']) {
    const s = side === 'R' ? -1 : 1, pre = side === 'R' ? 'rArm' : 'lArm';
    const prot = C[pre + '.scapPro'](t), up = C[pre + '.scapUp'](t), tilt = C[pre + '.scapTilt'](t);
    const SC = add(T12, qT, new V(s * 0.02, A.Lth - 0.025, 0.05));
    const qG = Ry(-s * prot).multiply(Rz(s * up * 0.3));
    const S = add(SC, qT.clone().multiply(qG), new V(s * (A.ghHalf - 0.02), -0.005, -0.06));
    seg('scap' + side, S, qT.clone().multiply(Ry(-s * prot)).multiply(Rz(s * up)).multiply(Rx(-tilt)));
    J['sh' + side] = S;
    let qHum = qT.clone().multiply(humRel(side, C[pre + '.hz'](t), C[pre + '.abd'](t), C[pre + '.er'](t)));
    let flex = C[pre + '.elbow'](t);
    if (handsW > 0.001) {
      const Tl = new V(C['hands.tx'](t), C['hands.ty'](t), C['hands.tz'](t));
      const off = side === 'R' ? new V(-0.03, -0.01, -0.025) : new V(0.05, -0.025, 0.005);
      const Wt = add(T12, qT, Tl.add(off));
      const pole = new V(s * 0.8, -1, -0.35).applyQuaternion(qT);
      const ik = twoBone(S, Wt, A.Lu, A.Lf, pole);
      const qIK = basisQuat(S.clone().sub(ik.M), ik.W.clone().sub(ik.M));
      const fIK = 180 - S.clone().sub(ik.M).angleTo(ik.W.clone().sub(ik.M)) / D2R;
      qHum = qHum.slerp(qIK, handsW);
      flex = flex + (fIK - flex) * handsW;
    }
    const E = add(S, qHum, new V(0, -A.Lu, 0));
    const pron = C[pre + '.pron'](t), wf = C[pre + '.wflex'](t), wd = C[pre + '.wdev'](t);
    const qFa = qHum.clone().multiply(Rx(-flex)).multiply(Ry(-s * (pron + 90)));
    const W = add(E, qFa, new V(0, -A.Lf, 0));
    const qHd = qFa.clone().multiply(Rx(-wf)).multiply(Rz(s * wd));
    seg('hum' + side, S, qHum); seg('fa' + side, E, qFa); seg('hand' + side, W, qHd);
    J['el' + side] = E; J['wr' + side] = W;
    J['hand' + side] = add(W, qHd, new V(0, -0.3 * A.Lh, 0));
    pose['grip' + side] = C[pre + '.grip'] ? C[pre + '.grip'](t) : 1;
  }
  // ボール・グローブ
  const ballLocal = new V(0, -0.52 * A.Lh, 0.038);
  J.ballInHand = add(J.wrR, pose.seg.handR.q, ballLocal);
  if (M.release && t > M.tBR) {
    const dt = (t - M.tBR) / 1000, r = M.release;
    J.ball = r.p.clone().add(r.v.clone().multiplyScalar(dt)).add(new V(0, -4.905 * dt * dt, 0));
    if (J.ball.y < M.field + A.ballR) J.ball.y = M.field + A.ballR;
    pose.flag.released = true;
  } else J.ball = J.ballInHand.clone();
  J.glove = add(J.wrL, pose.seg.handL.q, new V(0, -0.075, 0.035));
  // 下肢：足部（チャンネル）→ 2リンクIK。軸脚が届かない場合は足部を股関節方向へ引きずる（ドラッグ）
  const legs = { R: 'piv', L: 'str' };
  for (const side of ['R', 'L']) {
    const fs = footState(C, legs[side], t, A, gfn);
    const H = J['hip' + side];
    let Aj = fs.ankle.clone();
    const Lmax = A.L1 + A.L2 - 2e-4;
    let drag = 0;
    const dv = Aj.clone().sub(H);
    if (dv.length() > Lmax) {
      const sh = new V();
      if (side === 'R') { // 軸足：水平方向に引きずる
        const h = new V(H.x - Aj.x, 0, H.z - Aj.z), hl = h.length();
        const dy = Aj.y - H.y, dxz = Math.hypot(dv.x, dv.z);
        const need = Math.sqrt(Math.max(0, Lmax * Lmax - dy * dy));
        if (hl > 1e-6) { drag = Math.max(0, dxz - need); sh.add(h.divideScalar(hl).multiplyScalar(drag)); }
      }
      const rem = Aj.clone().add(sh).sub(H);
      if (rem.length() > Lmax) { const ex = rem.length() - Lmax; sh.add(rem.normalize().multiplyScalar(-ex)); drag += ex; }
      Aj.add(sh); for (const k of ['heel', 'mtp', 'mtpJ', 'toe']) fs[k].add(sh);
    }
    pose.flag['drag' + side] = drag;
    const swiv = C[legs[side] + '.swivel'](t);
    const footFwd = new V(0, 0, 1).applyQuaternion(Ry(fs.yaw));
    const pAnt = new V(0, 0, 1).applyQuaternion(qP);
    let pole = pAnt.multiplyScalar(0.55).add(footFwd.multiplyScalar(0.45)).add(new V(0, 0.15, 0)).normalize();
    const u = Aj.clone().sub(H).normalize();
    pole.applyAxisAngle(u, (side === 'R' ? -1 : 1) * swiv * D2R);
    const ik = twoBone(H, Aj, A.L1, A.L2, pole);
    const K = ik.M;
    seg('thigh' + side, H, basisQuat(H.clone().sub(K), pole));
    seg('shank' + side, K, basisQuat(K.clone().sub(Aj), pole));
    seg('foot' + side, Aj, fs.q);
    seg('toe' + side, fs.mtpJ, fs.toeQ);
    J['knee' + side] = K; J['ankle' + side] = Aj;
    J['heel' + side] = fs.heel; J['mtp' + side] = fs.mtp; J['toe' + side] = fs.toe;
    pose.flag['contact' + side] = fs.contact;
    pose.flag['over' + side] = ik.over;
  }
  // 身体重心（Dempster/Winterの質量比）
  const m = M.massTable, com = new V();
  const acc = (w, p) => com.add(p.clone().multiplyScalar(w));
  acc(m.head, J.head);
  acc(m.thorax, add(T12, qT, new V(0, 0.5 * A.Lth, 0)));
  acc(m.abdomen, add(L5, qL, new V(0, 0.5 * A.Ll, 0)));
  acc(m.pelvis, add(Pp, qP, new V(0, 0.03, 0)));
  for (const s of ['R', 'L']) {
    acc(m.upperArm, J['sh' + s].clone().lerp(J['el' + s], 0.436));
    acc(m.forearm, J['el' + s].clone().lerp(J['wr' + s], 0.430));
    acc(m.hand, J['hand' + s]);
    acc(m.thigh, J['hip' + s].clone().lerp(J['knee' + s], 0.433));
    acc(m.shank, J['knee' + s].clone().lerp(J['ankle' + s], 0.433));
    acc(m.foot, J['heel' + s].clone().lerp(J['toe' + s], 0.45).add(new V(0, A.ankleH * 0.5, 0)));
  }
  J.com = com.divideScalar(m.total);
  return pose;
}
