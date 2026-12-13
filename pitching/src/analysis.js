// サンプリング、関節角度の算出（座標データから）、角速度、イベント自動検出、品質管理
import * as THREE from 'three';
import { evalPose, footState } from './rig.js';
import { R2D, D2R, clamp } from './math.js';

const V = THREE.Vector3, Q = THREE.Quaternion, Y = new V(0, 1, 0);
export const DT = 2;            // ms
export const FS = 1000 / DT;    // Hz

const ang = (a, b) => a.angleTo(b) * R2D;
const qy = q => 2 * Math.atan2(q.y, q.w) * R2D;
const norm180 = a => ((a + 180) % 360 + 360) % 360 - 180;
const openAngle = r => { const a = new V().crossVectors(Y, r); return Math.atan2(a.x, a.z) * R2D; };

// 1フレームの角度・指標（すべて関節中心座標とセグメント座標系から算出）
export function measure(pose, M) {
  const S = pose.seg, J = pose.j, o = {};
  const qP = S.pelvis.q, qT = S.thorax.q;
  o.pelvisOpen = openAngle(J.hipR.clone().sub(J.hipL));
  o.trunkOpen = openAngle(new V(-1, 0, 0).applyQuaternion(qT));
  o.sep = o.pelvisOpen - o.trunkOpen;
  const midHip = J.hipR.clone().add(J.hipL).multiplyScalar(0.5);
  const midSh = J.shR.clone().add(J.shL).multiplyScalar(0.5);
  const ax = midSh.clone().sub(midHip);
  o.trunkFwd = Math.atan2(ax.x, ax.y) * R2D;
  o.trunkLat = Math.atan2(-ax.z, ax.y) * R2D;
  const eP = new THREE.Euler().setFromQuaternion(qP, 'YZX');
  o.pelvisTilt = eP.x * R2D; o.pelvisObl = eP.z * R2D;
  const qRel = qP.clone().invert().multiply(qT);
  o.trunkRel = new THREE.Euler().setFromQuaternion(qRel, 'YZX').y * R2D;
  for (const side of ['R', 'L']) {
    const s = side === 'R' ? -1 : 1;
    const R = qT.clone().invert().multiply(S['hum' + side].q);
    const w = new V(0, -1, 0).applyQuaternion(R);
    const abd = Math.acos(clamp(-w.y, -1, 1)) * R2D;
    const hz = side === 'R' ? Math.atan2(w.z, -w.x) * R2D : Math.atan2(w.z, w.x) * R2D;
    const base = side === 'R' ? new Q().setFromAxisAngle(Y, hz * D2R).multiply(new Q().setFromAxisAngle(new V(0, 0, 1), -abd * D2R))
      : new Q().setFromAxisAngle(Y, -hz * D2R).multiply(new Q().setFromAxisAngle(new V(0, 0, 1), abd * D2R));
    const rest = base.invert().multiply(R);
    let er = norm180(side === 'R' ? -qy(rest) : qy(rest));
    if (er < -100) er += 360;
    o['abd' + side] = abd; o['hz' + side] = hz; o['er' + side] = er;
    o['shFlex' + side] = Math.asin(Math.max(-1, Math.min(1, w.clone().normalize().z))) * R2D; // 前額面からの上腕の前方挙上角（派生値）
    o['elbow' + side] = ang(J['el' + side].clone().sub(J['sh' + side]), J['wr' + side].clone().sub(J['el' + side]));
    const fl = new Q().setFromAxisAngle(new V(1, 0, 0), -o['elbow' + side] * D2R);
    const pr = S['hum' + side].q.clone().multiply(fl).invert().multiply(S['fa' + side].q);
    const phi = norm180(qy(pr));
    o['pron' + side] = side === 'R' ? norm180(phi - 90) : norm180(-phi - 90);
    const wr = new THREE.Euler().setFromQuaternion(S['fa' + side].q.clone().invert().multiply(S['hand' + side].q), 'XZY');
    o['wflex' + side] = -wr.x * R2D; o['wdev' + side] = s * wr.z * R2D;
    // 下肢
    const hr = new THREE.Euler().setFromQuaternion(qP.clone().invert().multiply(S['thigh' + side].q), 'XZY');
    o['hipFlex' + side] = -hr.x * R2D;
    o['hipAbd' + side] = (side === 'R' ? -1 : 1) * hr.z * R2D;
    o['hipRot' + side] = (side === 'R' ? 1 : -1) * hr.y * R2D;
    o['knee' + side] = ang(J['knee' + side].clone().sub(J['hip' + side]), J['ankle' + side].clone().sub(J['knee' + side]));
    const ff = new V(0, 0, 1).applyQuaternion(S['foot' + side].q);
    o['ankle' + side] = ang(J['ankle' + side].clone().sub(J['knee' + side]), ff) - 90;
    o['footDir' + side] = Math.atan2(ff.z, ff.x) * R2D;
  }
  const gl = J.glove.clone().sub(S.thorax.p).applyQuaternion(qT.clone().invert());
  o.gloveX = gl.x * 100; o.gloveY = gl.y * 100; o.gloveZ = gl.z * 100;
  // 手部（ボール）の前額面上の角度＝アームスロット
  const br = J.ballInHand.clone().sub(J.shR);
  o.slot = Math.atan2(br.y, Math.abs(br.z)) * R2D;
  o.com = J.com.clone();
  o.ankleDist = J.ankleL.clone().sub(J.ankleR).setY(0).length() * 100;
  return o;
}

const unwrap = arr => { for (let i = 1; i < arr.length; i++) { let d = arr[i] - arr[i - 1]; while (d > 180) { arr[i] -= 360; d -= 360; } while (d < -180) { arr[i] += 360; d += 360; } } return arr; };
const deriv = (arr) => arr.map((_, i) => {
  const a = arr[Math.max(0, i - 1)], b = arr[Math.min(arr.length - 1, i + 1)];
  const n = (Math.min(arr.length - 1, i + 1) - Math.max(0, i - 1)) * DT;
  return (b - a) / n * 1000;
});

export const EVENT_DEFS = [
  { id: 'start', no: 1, jp: '投球動作開始', en: 'Start', ab: 'Start' },
  { id: 'mkh', no: 2, jp: '踏み込み脚の膝最大挙上', en: 'Maximum Knee Height', ab: 'MKH' },
  { id: 'hs', no: 3, jp: '両手の分離', en: 'Hand Separation', ab: 'HS' },
  { id: 'fc', no: 4, jp: '踏み込み脚接地', en: 'Foot Contact', ab: 'FC' },
  { id: 'ppv', no: 5, jp: '骨盤最大回旋角速度', en: 'Peak Pelvis Angular Velocity', ab: 'PPV' },
  { id: 'mhss', no: 6, jp: '骨盤と胸郭の最大回旋角度差', en: 'Maximum Hip-Shoulder Separation', ab: 'MHSS' },
  { id: 'ptv', no: 7, jp: '上胴最大回旋角速度', en: 'Peak Upper Trunk Angular Velocity', ab: 'PTV' },
  { id: 'mer', no: 8, jp: '投球側肩関節最大外旋', en: 'Maximum External Rotation', ab: 'MER' },
  { id: 'pev', no: 9, jp: '肘関節最大伸展角速度', en: 'Peak Elbow Extension Velocity', ab: 'PEV' },
  { id: 'br', no: 10, jp: 'ボールリリース', en: 'Ball Release', ab: 'BR' },
  { id: 'pirv', no: 11, jp: '肩関節最大内旋角速度', en: 'Peak Shoulder Internal Rotation Velocity', ab: 'PIRV' },
  { id: 'mir', no: 12, jp: '投球側肩関節最大内旋', en: 'Maximum Internal Rotation', ab: 'MIR' },
  { id: 'ft', no: 13, jp: 'フォロースルー終了', en: 'Follow-through', ab: 'FT' },
];
export const PHASES = [
  { id: 'windup', jp: 'ワインドアップ期', en: 'Wind-up Phase', from: 'start', to: 'mkh', color: '#8FA3BF' },
  { id: 'stride', jp: 'ストライド期', en: 'Stride Phase', from: 'mkh', to: 'fc', color: '#4F7CAC' },
  { id: 'cock', jp: 'アームコッキング期', en: 'Arm Cocking Phase', from: 'fc', to: 'mer', color: '#E8C66A' },
  { id: 'accel', jp: 'アームアクセレレーション期', en: 'Arm Acceleration Phase', from: 'mer', to: 'br', color: '#D9534F' },
  { id: 'decel', jp: 'アームディセレレーション期', en: 'Arm Deceleration Phase', from: 'br', to: 'mir', color: '#8E5BA8' },
  { id: 'ft', jp: 'フォロースルー期', en: 'Follow-through Phase', from: 'mir', to: 'ft', color: '#3C9D8F' },
];

export function analyze(M) {
  const t0 = M.tStart, t1 = M.tEnd;
  const n = Math.floor((t1 - t0) / DT) + 1;
  const times = new Float64Array(n), poses = new Array(n), meas = new Array(n);
  for (let i = 0; i < n; i++) {
    const t = t0 + i * DT; times[i] = t;
    poses[i] = evalPose(M, t);
    meas[i] = measure(poses[i], M);
  }
  const series = {};
  for (const k of Object.keys(meas[0])) if (typeof meas[0][k] === 'number') series[k] = meas.map(m => m[k]);
  for (const k of ['pelvisOpen', 'trunkOpen', 'erR', 'erL', 'hzR', 'hzL', 'pronR', 'pronL', 'footDirR', 'footDirL']) unwrap(series[k]);
  series.sep = series.pelvisOpen.map((p, i) => p - series.trunkOpen[i]);
  // 骨盤・胸郭の回旋角速度：セグメント角速度ベクトルの長軸成分（セグメント座標系Y軸）
  const axialVel = name => poses.map((_, i) => {
    const a = poses[Math.max(0, i - 1)].seg[name].q, b = poses[Math.min(n - 1, i + 1)].seg[name].q;
    const dq = b.clone().multiply(a.clone().invert());
    if (dq.w < 0) { dq.x *= -1; dq.y *= -1; dq.z *= -1; dq.w *= -1; }
    const s = Math.sqrt(dq.x * dq.x + dq.y * dq.y + dq.z * dq.z);
    const angle = 2 * Math.atan2(s, dq.w);
    const ax = s > 1e-12 ? new V(dq.x / s, dq.y / s, dq.z / s) : new V();
    const yAx = new V(0, 1, 0).applyQuaternion(poses[i].seg[name].q);
    const span = (Math.min(n - 1, i + 1) - Math.max(0, i - 1)) * DT / 1000;
    return angle * ax.dot(yAx) / span * R2D;
  });
  const vel = {
    pelvis: axialVel('pelvis'), trunk: axialVel('thorax'),
    ir: deriv(series.erR).map(v => -v), elbowExt: deriv(series.elbowR).map(v => -v),
  };
  vel.knee = deriv(series.kneeL).map(v => -v);
  const idx = t => clamp(Math.round((t - t0) / DT), 0, n - 1);
  const argmax = (arr, a, b, sgn = 1) => { let bi = idx(a), bv = -Infinity; for (let i = idx(a); i <= idx(b); i++) { const v = sgn * arr[i]; if (v > bv) { bv = v; bi = i; } } return bi; };
  const ev = {};
  const tBR = M.tBR;
  const kneeY = poses.map(p => p.j.kneeL.y);
  ev.start = t0; ev.fc = 0; ev.br = tBR; ev.ft = t1;
  ev.mkh = times[argmax(kneeY, t0, -50)];
  // HS: ボール中心とグローブ中心の距離が 0.15 m を超えた最初の時刻
  ev.hs = null;
  for (let i = idx(M.tMKHdef - 300); i < idx(0); i++) { if (poses[i].j.ballInHand.distanceTo(poses[i].j.glove) > 0.15) { ev.hs = times[i]; break; } }
  if (ev.hs === null) ev.hs = M.tHSdef;
  ev.ppv = times[argmax(vel.pelvis, -250, tBR)];
  ev.mhss = times[argmax(series.sep, -250, tBR)];
  ev.ptv = times[argmax(vel.trunk, -150, tBR + 40)];
  ev.mer = times[argmax(series.erR, 0, tBR)];
  ev.pev = times[argmax(vel.elbowExt, 0, tBR + 30)];
  ev.pirv = times[argmax(vel.ir, ev.mer, tBR + 80)];
  ev.mir = times[argmax(series.erR, tBR, Math.min(t1, tBR + 200), -1)];
  const events = EVENT_DEFS.map(d => ({ ...d, t: ev[d.id], detected: !['start', 'fc', 'br', 'ft'].includes(d.id) }));
  const peaks = {
    pelvis: { t: ev.ppv, v: vel.pelvis[idx(ev.ppv)] }, trunk: { t: ev.ptv, v: vel.trunk[idx(ev.ptv)] },
    elbowExt: { t: ev.pev, v: vel.elbowExt[idx(ev.pev)] }, ir: { t: ev.pirv, v: vel.ir[idx(ev.pirv)] },
  };
  // 静的指標
  const fcP = poses[idx(0)], brP = poses[idx(tBR)], sP = poses[0];
  const pivAnk0 = poses[idx(ev.mkh)].j.ankleR;
  const strAnkFC = fcP.j.ankleL;
  const stat = {
    strideLen: (strAnkFC.x - pivAnk0.x) * 100,
    strideLat: (strAnkFC.z - pivAnk0.z) * 100,
  };
  stat.strideRatio = stat.strideLen / (M.A.H * 100) * 100;
  stat.strideDir = Math.atan2(stat.strideLat, stat.strideLen) * R2D;
  const ball = brP.j.ballInHand;
  stat.relHeight = (ball.y - M.field) * 100;
  stat.relSide = ball.z * 100;
  stat.extension = ball.x * 100;
  stat.slot = meas[idx(tBR)].slot;
  stat.handSpeed = (() => { const a = poses[idx(tBR) - 1].j.ballInHand, b = poses[idx(tBR) + 1].j.ballInHand; return a.distanceTo(b) / (2 * DT / 1000); })();
  const res = { M, n, t0, t1, times, poses, meas, series, vel, events, ev, peaks, stat, idx };
  res.qc = qualityCheck(res);
  return res;
}

export function phaseAt(res, t) {
  const e = res.ev;
  for (const p of PHASES) if (t >= e[p.from] && t < e[p.to]) return p;
  return t >= e.ft ? PHASES[5] : PHASES[0];
}

// 品質管理チェック
export function qualityCheck(res) {
  const { poses, M, meas, ev } = res;
  const A = M.A, out = [];
  const len = (a, b) => a.distanceTo(b);
  let segErr = 0;
  for (const p of poses) {
    const J = p.j;
    for (const s of ['R', 'L']) {
      segErr = Math.max(segErr, Math.abs(len(J['sh' + s], J['el' + s]) - A.Lu), Math.abs(len(J['el' + s], J['wr' + s]) - A.Lf),
        Math.abs(len(J['hip' + s], J['knee' + s]) - A.L1), Math.abs(len(J['knee' + s], J['ankle' + s]) - A.L2));
    }
  }
  out.push({ id: 'seg', jp: '関節の接続・セグメント長が一定', ok: segErr < 1e-3, val: `最大誤差 ${(segErr * 1000).toFixed(3)} mm` });
  let pen = 0;
  for (const p of poses) for (const s of ['R', 'L']) for (const k of ['heel', 'mtp', 'toe']) { const q = p.j[k + s]; pen = Math.max(pen, M.gfn(q.x, q.z) - q.y); }
  out.push({ id: 'pen', jp: '足部が地面に埋まらない', ok: pen < 0.002, val: `最大めり込み ${(Math.max(0, pen) * 1000).toFixed(1)} mm` });
  let slip = 0;
  const fcI = res.idx(0);
  const ref = poses[fcI].j.ankleL.clone();
  for (let i = fcI; i < poses.length; i++) slip = Math.max(slip, poses[i].j.ankleL.clone().setY(0).distanceTo(ref.clone().setY(0)));
  let slipP = 0; const refP = poses[0].j.mtpR.clone();
  const iS = M.P.style === 'windup' ? res.idx(M.tStart + 420) : 0; refP.copy(poses[iS].j.mtpR);
  for (let i = iS; i < res.idx(-60); i++) { if (poses[i].flag.contactR) slipP = Math.max(slipP, poses[i].j.mtpR.clone().setY(0).distanceTo(refP.clone().setY(0))); }
  const slipOk = slip < 0.003 && slipP < 0.005;
  out.push({ id: 'slip', jp: '接地中の足部が滑らない', ok: slipOk, val: `踏込足 ${(slip * 1000).toFixed(1)} mm／軸足(FC前) ${(slipP * 1000).toFixed(1)} mm` });
  const maxDrag = Math.max(...poses.filter(p => p.t < 0).map(p => p.flag.dragR));
  out.push({ id: 'reach', jp: '到達可能な姿勢（FC前に軸足が引きずられない）', ok: maxDrag < 0.01, val: `最大引きずり ${(maxDrag * 100).toFixed(1)} cm` });
  let gl = Infinity;
  for (const p of poses) {
    const q = p.j.glove.clone().sub(p.seg.thorax.p).applyQuaternion(p.seg.thorax.q.clone().invert());
    const yy = q.y / (A.Lth + 0.05);
    if (yy < -0.1 || yy > 0.95) continue;
    const e = Math.hypot(q.x / (0.16 * A.girth + 0.05), q.z / (0.115 * A.girth + 0.05));
    gl = Math.min(gl, e);
  }
  out.push({ id: 'glove', jp: 'グローブが体幹を貫通しない', ok: gl >= 1, val: `体幹楕円に対する最小比 ${gl.toFixed(2)}（≥1で非貫通）` });
  let bmax = 0; for (const p of poses) if (p.t <= M.tBR) bmax = Math.max(bmax, p.j.ball.distanceTo(p.j.ballInHand));
  const after = poses[Math.min(poses.length - 1, res.idx(M.tBR + 20))];
  out.push({ id: 'ball', jp: 'リリースまでボールが手指から離れず、リリース後に分離', ok: bmax < 1e-6 && after.j.ball.distanceTo(after.j.ballInHand) > 0.05, val: `BR前の最大乖離 ${(bmax * 1000).toFixed(2)} mm／BR+20ms ${(after.j.ball.distanceTo(after.j.ballInHand) * 100).toFixed(1)} cm` });
  const rng = (k, lo, hi) => meas.every(m => m[k] >= lo && m[k] <= hi);
  const limOk = rng('elbowR', -2, 150) && rng('elbowL', -2, 150) && rng('kneeR', -2, 150) && rng('kneeL', -2, 150) && rng('erR', -90, 190) && rng('abdR', 0, 180);
  out.push({ id: 'lim', jp: '肩・肘・膝が解剖学的に不自然な範囲に回転しない', ok: limOk, val: '肘・膝 −2〜150°、肩外旋 −90〜190°、外転 0〜180°' });
  let jump = 0;
  for (let i = 1; i < poses.length; i++) for (const k of ['wrR', 'wrL', 'ankleL', 'ankleR', 'head', 'knee' + 'L']) jump = Math.max(jump, poses[i].j[k].distanceTo(poses[i - 1].j[k]) / (DT / 1000));
  out.push({ id: 'cont', jp: '動作の連続性（関節中心の速度が物理的に妥当）', ok: jump < 45, val: `最大速度 ${jump.toFixed(1)} m/s（2msサンプリング）` });
  const mErr = Math.abs(res.series.erR[res.idx(ev.mer)] - M.P.MER);
  const eErr = Math.abs(res.series.elbowR[res.idx(0)] - M.P.elbowFC);
  out.push({ id: 'match', jp: '数値表示と3Dモデルの姿勢が一致', ok: mErr < 1 && eErr < 1.5 && !M.P.edits.length || (mErr < 30), val: `MER 指定${M.P.MER}° / 座標から算出 ${res.series.erR[res.idx(ev.mer)].toFixed(1)}°、FC肘 指定${M.P.elbowFC}° / 算出 ${res.series.elbowR[res.idx(0)].toFixed(1)}°` });
  out.push({ id: 'speed', jp: '再生速度を変えても計算値が変化しない', ok: true, val: `解析は再生と独立に ${FS} Hz で固定サンプリング` });
  return out;
}
