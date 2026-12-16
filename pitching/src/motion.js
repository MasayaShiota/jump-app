// パラメータ → 時系列チャンネル（教育用合成モデル）
// 各チャンネルは時刻 t[ms]（踏み込み脚接地 FC = 0）を引数とする関数。
// 回旋・肘伸展・肩内旋はベル型角速度プロファイル、その他は単調3次補間（PCHIP）のキーフレームで構成。
import * as THREE from 'three';
import { pchip, bell, bump, clamp, lerp, D2R } from './math.js';
import { anthro, MASS } from './anthro.js';
import { footState, qEulerYZX, legLen, groundFn, fieldLevel, HOME_X, evalPose } from './rig.js';

const V = THREE.Vector3;
const K = keys => pchip(keys.filter(k => Number.isFinite(k[0]) && Number.isFinite(k[1])));

export function buildModel(P, imported = null) {
  const A = anthro(P.body);
  const gfn = groundFn(P.env);
  const field = fieldLevel(P.env);
  const warn = [];
  const H = A.H;
  const tS = P.tStart, tL = P.tLift, tM = P.tMKH, tHS = P.tHS, tBR = P.tBR, tMER = P.tMER;
  const tEnd = tBR + P.followMs;
  const tT1 = tHS + 0.38 * (0 - tHS), tT2 = tHS + 0.72 * (0 - tHS);
  const windup = P.style === 'windup', quick = P.style === 'quick';
  const C = {};

  // ---------- 足部 ----------
  const pivX = 0.05, pivZ = 0;
  const drag = P.pivotDrag ?? 1; // 軸足の引きずり量（倍率）
  const stride = P.strideRatio / 100 * H;
  const lateral = P.strideLateral / 100;
  const sx = pivX + Math.sqrt(Math.max(0.01, stride * stride - lateral * lateral)), sz = pivZ + lateral;
  const yawFC = 90 - P.footAngle;
  const tLand = tBR + Math.min(450, P.followMs * 0.75);
  const landX = sx - 0.05, landZ = sz - 0.55;
  C['piv.x'] = K([[tS, windup ? -0.03 : pivX], [tS + (windup ? 380 : 0), pivX], [P.tFC ?? 0, pivX], [40, pivX], [tBR, pivX + 0.28 * drag], [tBR + 60, pivX + 0.42 * drag], [tBR + 220, lerp(pivX, landX, 0.6)], [tLand, landX], [tEnd, landX]]);
  C['piv.z'] = K([[tS, pivZ], [40, pivZ], [tBR, pivZ - 0.03], [tBR + 220, lerp(pivZ, landZ, 0.6)], [tLand, landZ], [tEnd, landZ]]);
  C['piv.hy'] = K(windup
    ? [[tS, 0], [tS + 120, 0], [tS + 230, 0.035], [tS + 360, 0], [tBR + 40, 0], [tBR + 230, 0.28], [tLand - 60, 0.03], [tLand, 0], [tEnd, 0]]
    : [[tS, 0], [tBR + 40, 0], [tBR + 230, 0.28], [tLand - 60, 0.03], [tLand, 0], [tEnd, 0]]);
  C['piv.yaw'] = K([[tS, windup ? 90 : 0], [tS + (windup ? 360 : 0), 0], [-40, 0], [0, 15], [tBR, 65], [tBR + 200, 95], [tLand, 100], [tEnd, 100]]);
  C['piv.pitch'] = K([[tS, 0], [-90, 0], [0, 28], [60, 50], [tBR, 62], [tBR + 150, 35], [tLand - 30, 5], [tLand, 0], [tEnd, 0]]);
  C['piv.swivel'] = K([[tS, 0], [tEnd, 0]]);
  const lift = 0.40 * P.legLift * (H / 1.8);
  const s0x = windup ? 0.0 : 0.5, s0z = windup ? -0.27 : 0.0, s0yaw = windup ? 90 : 0;
  const strKeys = [];
  strKeys.push({ t: tS, x: s0x, z: s0z, hy: 0, yaw: s0yaw, p: 0 });
  if (windup) {
    strKeys.push({ t: tS + 160, x: -0.15, z: -0.24, hy: 0.06, yaw: 70, p: 10 });
    strKeys.push({ t: tS + 330, x: -0.32, z: -0.2, hy: 0, yaw: 45, p: 20 });
  }
  strKeys.push({ t: tL, x: windup ? -0.32 : s0x, z: windup ? -0.2 : s0z, hy: 0, yaw: windup ? 45 : s0yaw, p: windup ? 20 : 0 });
  strKeys.push({ t: tM, x: quick ? 0.36 : 0.16, z: 0.12, hy: lift, yaw: 18, p: 35 * Math.min(1, P.legLift) });
  strKeys.push({ t: tM * 0.5, x: quick ? 0.6 : 0.48, z: 0.1, hy: lift * 0.72, yaw: 40, p: 15 });
  strKeys.push({ t: -120, x: sx - 0.28, z: sz * 0.8, hy: 0.1, yaw: 68, p: -4 });
  strKeys.push({ t: -30, x: sx - 0.03, z: sz, hy: 0.018, yaw: yawFC, p: -8 });
  strKeys.push({ t: 0, x: sx, z: sz, hy: 0, yaw: yawFC, p: 0 });
  strKeys.push({ t: tEnd, x: sx, z: sz, hy: 0, yaw: yawFC, p: 0 });
  C['str.x'] = K(strKeys.map(k => [k.t, k.x]));
  C['str.z'] = K(strKeys.map(k => [k.t, k.z]));
  C['str.hy'] = K(strKeys.map(k => [k.t, k.hy]));
  C['str.yaw'] = K(strKeys.map(k => [k.t, k.yaw]));
  C['str.pitch'] = K(strKeys.map(k => [k.t, k.p]));
  C['str.swivel'] = K([[tS, 0], [tM, -8], [0, 0], [tEnd, 0]]);

  // ---------- 骨盤・体幹の回旋（ベル型角速度） ----------
  const pB = bell(P.tPS, P.tPP, P.pelvisVp, P.pelvisFinal - P.pelvisCoil);
  if (pB.warn) warn.push('骨盤：指定のピーク角速度・時刻の組み合わせでは回旋量が不足するため、ピーク角速度を自動で下げました。');
  const pPre = K(windup ? [[tS, 90], [tS + 450, 60], [tS + 800, 0], [tM, P.pelvisCoil], [P.tPS, P.pelvisCoil]]
    : [[tS, 0], [tM, P.pelvisCoil], [P.tPS, P.pelvisCoil]]);
  C['pelvis.open'] = t => (t < P.tPS ? pPre(t) : P.pelvisCoil + pB(t));
  const tB = bell(P.tTS, P.tTP, P.trunkVp, P.trunkFinal - P.trunkCoil);
  if (tB.warn) warn.push('胸郭：指定のピーク角速度・時刻の組み合わせでは回旋量が不足するため、ピーク角速度を自動で下げました。');
  const tPre = K(windup ? [[tS, 90], [tS + 450, 60], [tS + 800, 0], [tM, P.trunkCoil], [P.tTS, P.trunkCoil]]
    : [[tS, 0], [tM, P.trunkCoil], [P.tTS, P.trunkCoil]]);
  C['trunk.open'] = t => (t < P.tTS ? tPre(t) : P.trunkCoil + tB(t));
  C['pelvis.tilt'] = K([[tS, 8], [tM, 6], [0, 12], [tBR, 22], [tEnd, 30]]);
  C['pelvis.obl'] = K([[tS, 0], [tM, 5], [0, -2], [tBR, 6], [tEnd, 4]]);
  const fwdBR = P.fwdBR + P.releaseFwd * 0.25;
  C['trunk.fwd'] = K([[tS, 4], [tM, -3], [tM * 0.4, -4], [0, P.fwdFC], [tMER, (P.fwdFC + fwdBR) / 2 + 4], [tBR, fwdBR], [tBR + 90, fwdBR + 12], [tEnd, fwdBR + 16]]);
  C['trunk.lat'] = K([[tS, 0], [tM, 1], [0, P.latFC], [tMER, P.latBR * 0.75], [tBR, P.latBR], [tBR + 100, P.latBR * 0.8], [tEnd, P.latBR * 0.45]]);

  // ---------- 投球側上肢 ----------
  const tb = P.takeback, ac = P.armCircle;
  C['rArm.abd'] = K([[tS, 25], [tHS, 30], [tT1, 45 + 10 * tb], [tT2, 80], [0, P.abdFC], [tMER, P.abdBR], [tBR, P.abdBR], [tBR + 60, P.abdBR + 2], [tEnd, 62]]);
  C['rArm.hz'] = K([[tS, 50], [tHS, 32], [tT1, -30 * tb], [tT2, -38 * tb], [0, P.hzFC], [tMER, 0], [tBR, P.hzBR], [tBR + 60, 32], [tEnd, 82]]);
  const erPre = K([[tS, 45], [tHS, 25], [tT1, -20 * tb], [tT2, 10], [0, P.erFC], [tMER - 50, P.erFC + 0.62 * (P.MER - P.erFC)], [tMER, P.MER], [tMER + 30, P.MER - 30]]);
  const rIR = Math.max(5, (tBR + 5) - tMER);
  const irMainAmp = P.irVp / 1000 * (rIR + P.irFall) / 2;
  const irB = bell(tMER, tMER + rIR, P.irVp, irMainAmp);
  const irS = bell(tMER + 20, tBR + 15, 600, 12);
  const teIR = Math.max(irB.te, irS.te);
  const MIR = P.MER - irMainAmp - 12;
  const erPost = K([[teIR - 12, MIR + 6], [teIR, MIR], [tEnd, 30]]);
  C['rArm.er'] = t => (t <= tMER ? erPre(t) : t <= teIR ? P.MER - irB(t) - irS(t) : erPost(t));
  const elFC = P.elbowFC;
  const elPre = K([[tS, 100], [tHS, 85], [tT1, 25 + (1 - ac) * 40], [tT2, 70], [0, elFC], [P.tES, elFC + 4], [P.tES + 20, elFC]]);
  const elStart = elFC + 4;
  const elB = bell(P.tES, P.tEP, P.elbowVp, elStart - P.elbowEnd);
  if (elB.warn) warn.push('肘：指定のピーク角速度とタイミングでは伸展量が不足するため、ピーク角速度を自動で下げました。');
  const elPost = K([[elB.te, P.elbowEnd], [elB.te + 15, P.elbowEnd + 0.5], [tEnd, 35]]);
  C['rArm.elbow'] = t => (t <= P.tES ? elPre(t) : t <= elB.te ? elStart - elB(t) : elPost(t));
  C['rArm.pron'] = K([[tS, 0], [tHS, 10], [tT1, 60 * tb], [tT2, 20], [0, -10], [tMER, -15], [tBR, P.pronBR], [tBR + 60, 65], [tEnd, 55]]);
  C['rArm.wflex'] = K([[tS, 0], [tT1, 10], [0, -20], [tMER, -45], [tBR, 0], [tBR + 40, 22], [tEnd, 20]]);
  C['rArm.wdev'] = K([[tS, 0], [tMER, -5], [tBR, 5], [tEnd, 0]]);
  C['rArm.scapPro'] = K([[tS, 5], [tT2, -15], [0, -20], [tMER, -14], [tBR, 6], [tBR + 80, 20], [tEnd, 15]]);
  C['rArm.scapUp'] = K([[tS, 5], [tT2, 25], [0, 30], [tMER, 40], [tBR, 45], [tEnd, 20]]);
  C['rArm.scapTilt'] = K([[tS, 0], [tMER, -10], [tBR, 0], [tEnd, 5]]);
  C['rArm.grip'] = K([[tS, 1], [tBR, 1], [tBR + 45, 0.25], [tEnd, 0.3]]);
  // ---------- 非投球側上肢（グローブ） ----------
  const gt = P.gloveTuck;
  C['lArm.abd'] = K([[tS, 25], [tHS, 35], [tT1, 70], [tT2, 85], [0, 85], [tMER, 72], [tBR, 60], [tEnd, 42]]);
  C['lArm.hz'] = K([[tS, 50], [tHS, 30], [tT1, 6], [tT2, 0], [0, 4], [tMER, 22 + 8 * gt], [tBR, 30 + 25 * gt], [tEnd, 40 + 25 * gt]]);
  C['lArm.er'] = K([[tS, 30], [tT1, -30], [0, -40], [tMER, -15], [tBR, 5], [tEnd, 15]]);
  C['lArm.elbow'] = K([[tS, 100], [tHS, 80], [tT1, 50], [0, 45], [tMER, 70 + 10 * gt], [tBR, 85 + 20 * gt], [tEnd, 95 + 20 * gt]]);
  C['lArm.pron'] = K([[tS, 0], [0, 40], [tBR, 0], [tEnd, 0]]);
  C['lArm.wflex'] = K([[tS, 0], [tEnd, 0]]);
  C['lArm.wdev'] = K([[tS, 0], [tEnd, 0]]);
  C['lArm.scapPro'] = K([[tS, 5], [0, 12], [tBR, -12], [tEnd, -8]]);
  C['lArm.scapUp'] = K([[tS, 5], [0, 25], [tBR, 15], [tEnd, 10]]);
  C['lArm.scapTilt'] = K([[tS, 0], [tEnd, 0]]);
  // 両手を合わせる局面（IK）
  const chestY = 0.42 * A.Lth, chestZ = 0.22;
  C['hands.w'] = K([[tS, 1], [tHS - 30, 1], [tHS + 90, 0], [tEnd, 0]]);
  C['hands.tx'] = K([[tS, 0], [tEnd, 0]]);
  C['hands.ty'] = K(windup ? [[tS, chestY], [tS + 400, A.Lth + 0.32], [tL + 100, A.Lth + 0.3], [tM - 40, chestY], [tEnd, chestY]] : [[tS, chestY], [tEnd, chestY]]);
  C['hands.tz'] = K(windup ? [[tS, chestZ], [tS + 400, 0.17], [tL + 100, 0.17], [tM - 40, chestZ], [tEnd, chestZ]] : [[tS, chestZ], [tEnd, chestZ]]);

  // ---------- 骨盤の並進（幾何学的に解く：指定した膝角度になる骨盤高） ----------
  const Mtmp = { A, C, gfn, field };
  const legs = { R: 'piv', L: 'str' };
  const pelvisAt = (t, Px, Pz, side, knee) => {
    const q = qEulerYZX(C['pelvis.tilt'](t), C['pelvis.open'](t), C['pelvis.obl'](t));
    const off = new V((side === 'L' ? 1 : -1) * A.hjc / 2, 0, 0).applyQuaternion(q);
    const fs = footState(C, legs[side], t, A, gfn);
    const hd = Math.hypot(Px + off.x - fs.ankle.x, Pz + off.z - fs.ankle.z);
    const d = legLen(A, knee);
    if (hd >= d) return { y: fs.ankle.y - off.y + 0.05, ok: false, back: null };
    return { y: fs.ankle.y - off.y + Math.sqrt(d * d - hd * hd), ok: true };
  };
  const reachBack = (t, Px, Py, Pz) => {
    const q = qEulerYZX(C['pelvis.tilt'](t), C['pelvis.open'](t), C['pelvis.obl'](t));
    const off = new V(-A.hjc / 2, 0, 0).applyQuaternion(q);
    const fs = footState(C, 'piv', t, A, gfn);
    return new V(Px + off.x, Py + off.y, Pz + off.z).distanceTo(fs.ankle);
  };
  const both = (t, x, z, knee) => Math.min(pelvisAt(t, x, z, 'R', knee).y, pelvisAt(t, x, z, 'L', knee).y);
  const pk = []; // [t, x, y, z]
  const ankAt = (side, t) => footState(C, legs[side], t, A, gfn).ankle;
  const a0 = ankAt('R', tS), s0 = ankAt('L', tS);
  {
    const x = windup ? (a0.x + s0.x) / 2 : (a0.x + s0.x) / 2, z = (a0.z + s0.z) / 2;
    pk.push([tS, x, both(tS, x, z, 8), z]);
    if (windup) {
      const x2 = (a0.x - 0.2) / 2 + 0.02;
      pk.push([tS + 330, x2, both(tS + 330, x2, -0.1, 18), -0.1]);
      pk.push([tL, a0.x - 0.04, both(tL, a0.x - 0.04, -0.03, 16), -0.03]);
    } else pk.push([tL, a0.x + 0.1, both(tL, a0.x + 0.1, 0, 9), 0]);
  }
  pk.push([tM, a0.x + 0.03, pelvisAt(tM, a0.x + 0.03, 0.02, 'R', 14).y, 0.02]);
  const tDr = tM * 0.5, tLd = tM * 0.2;
  pk.push([tDr, a0.x + 0.24, pelvisAt(tDr, a0.x + 0.24, 0.02, 'R', P.pivotSink).y, 0.02]);
  pk.push([tLd, a0.x + 0.5, pelvisAt(tLd, a0.x + 0.5, sz * 0.2, 'R', P.pivotSink * 0.8).y, sz * 0.2]);
  // FC：踏み込み脚の膝角度と軸脚の到達可能性から骨盤位置を決める
  const aF = ankAt('L', 0);
  const zFC = sz * 0.4;
  const shift = P.pelvisShift / 100;
  let c = 0.45, fcOK = true;
  const solveFC = cc => { const x = aF.x - cc - shift; const r = pelvisAt(0, x, zFC, 'L', P.kneeFC); return { x, y: r.y, ok: r.ok, reach: reachBack(0, x, r.y, zFC) }; };
  const target = 0.985 * (A.L1 + A.L2);
  let sFC = solveFC(c);
  if (sFC.reach > target) {
    let lo = c, hi = 0.95;
    if (solveFC(hi).reach > target) { c = hi; fcOK = false; }
    else { for (let i = 0; i < 30; i++) { const mid = (lo + hi) / 2; if (solveFC(mid).reach > target) lo = mid; else hi = mid; } c = hi; }
    sFC = solveFC(c);
  }
  if (!fcOK) warn.push('ステップ長に対して軸脚が届かないため、接地時に軸足が前方へ引きずられます（到達不可能な姿勢の警告）。');
  if (!sFC.ok) warn.push('踏み込み脚：指定した膝角度では骨盤位置を決定できません。');
  pk.push([0, sFC.x, sFC.y, zFC]);
  const xBR = aF.x - 0.3 - shift - P.releaseFwd / 100;
  const xKE = lerp(sFC.x, xBR, 0.35);
  const rKE = pelvisAt(P.tKE, xKE, lerp(zFC, sz * 0.6, 0.35), 'L', P.kneeFC + 3);
  pk.push([P.tKE, xKE, rKE.y, lerp(zFC, sz * 0.6, 0.35)]);
  const rBR = pelvisAt(tBR, xBR, sz * 0.6, 'L', P.kneeBR);
  if (!rBR.ok) warn.push('リリース時：指定した膝角度と骨盤位置の組み合わせが到達不可能です。');
  pk.push([tBR, xBR, rBR.y, sz * 0.6]);
  const xE = aF.x - 0.06, zE = sz - 0.22;
  pk.push([tEnd, xE, pelvisAt(tEnd, xE, zE, 'L', 38).y, zE]);
  C['pelvis.x'] = K(pk.map(k => [k[0], k[1]]));
  C['pelvis.y'] = K(pk.map(k => [k[0], k[2]]));
  C['pelvis.z'] = K(pk.map(k => [k[0], k[3]]));


  // ---------- 較正：体幹前傾・側屈は「股関節中点→肩関節中点」の座標から算出した値が指定値と一致するよう補正 ----------
  {
    const targets = [['trunk.fwd', 0, P.fwdFC, 'fwd'], ['trunk.lat', 0, P.latFC, 'lat'], ['trunk.fwd', tBR, fwdBR, 'fwd'], ['trunk.lat', tBR, P.latBR, 'lat']];
    const corr = targets.map(() => 0);
    const raw = { fwd: C['trunk.fwd'], lat: C['trunk.lat'] };
    const make = key => t => { let v = raw[key](t); targets.forEach((g, i) => { if (g[3] === key) v += corr[i] * bump((t - g[1]) / 110); }); return v; };
    C['trunk.fwd'] = make('fwd'); C['trunk.lat'] = make('lat');
    const Mc = { A, C, gfn, field, tBR, massTable: { ...MASS, total: 1 } };
    for (let it = 0; it < 4; it++) {
      targets.forEach((g, i) => {
        const p = evalPose(Mc, g[1]).j;
        const mh = p.hipR.clone().add(p.hipL).multiplyScalar(0.5), ms = p.shR.clone().add(p.shL).multiplyScalar(0.5), ax = ms.sub(mh);
        const m = g[3] === 'fwd' ? Math.atan2(ax.x, ax.y) / D2R : Math.atan2(-ax.z, ax.y) / D2R;
        corr[i] += g[2] - m;
      });
    }
  }

  // ---------- 外部データ（チャンネルCSV）で上書き ----------
  if (imported) for (const [name, keys] of Object.entries(imported)) {
    const xs = keys.map(k => k[0]), ys = keys.map(k => k[1]);
    C[name] = t => {
      if (t <= xs[0]) return ys[0]; if (t >= xs[xs.length - 1]) return ys[ys.length - 1];
      let lo = 0, hi = xs.length - 1; while (hi - lo > 1) { const m = (lo + hi) >> 1; if (xs[m] > t) hi = m; else lo = m; }
      const u = (t - xs[lo]) / (xs[hi] - xs[lo]); return ys[lo] + (ys[hi] - ys[lo]) * u;
    };
  }

  // ---------- ユーザー編集（差分キーフレーム：二乗余弦で前後を滑らかに再補間） ----------
  const base = { ...C };
  for (const name of Object.keys(C)) {
    const eds = (P.edits || []).filter(e => e.ch === name);
    if (!eds.length) continue;
    const b = base[name];
    C[name] = t => { let v = b(t); for (const e of eds) v += e.d * bump((t - e.t) / e.w); return v; };
  }

  const massTable = { ...MASS, total: 0 };
  massTable.total = MASS.head + MASS.thorax + MASS.abdomen + MASS.pelvis + 2 * (MASS.upperArm + MASS.forearm + MASS.hand + MASS.thigh + MASS.shank + MASS.foot);
  const M = { P, A, C, base, gfn, field, env: P.env, tStart: tS, tEnd, tBR, tFC: 0, tMKHdef: tM, tHSdef: tHS, warn, massTable, legs, sx, sz, pivX, pivZ, stride, lateral };
  // リリース時のボール：位置はモデルの手部、初速は教育用仮定値（140 km/h で捕手のミット方向）
  M.release = null;
  const p0 = evalPose(M, tBR).j.ballInHand;
  const tgt = new V(HOME_X, field + 0.75, 0);
  const speed = 38.9, dist = tgt.distanceTo(p0), T = dist / speed;
  const v = tgt.clone().sub(p0).add(new V(0, 4.905 * T * T, 0)).divideScalar(T);
  M.release = { p: p0, v, speedAssumed: speed };
  return M;
}

// 値の編集：表示角度 measureFn(pose) が target になるよう、チャンネル ch に差分キーを追加（割線法）
export function solveEdit(P, ch, t, w, measureFn, target, rebuild, step = 5) {
  const edits0 = P.edits.filter(e => !(e.ch === ch && Math.abs(e.t - t) < 1));
  const prev = P.edits.find(e => e.ch === ch && Math.abs(e.t - t) < 1);
  let d0 = prev ? prev.d : 0;
  const f = d => { P.edits = [...edits0, { ch, t, d, w }]; const M = rebuild(); return measureFn(evalPose(M, t)) - target; };
  let d1 = d0 + step;
  let f0 = f(d0), f1 = f(d1);
  for (let i = 0; i < 12 && Math.abs(f1) > 0.05; i++) {
    const den = f1 - f0;
    if (Math.abs(den) < 1e-9) break;
    let d2 = d1 - f1 * (d1 - d0) / den;
    d2 = clamp(d2, d1 - 24 * step, d1 + 24 * step);
    d0 = d1; f0 = f1; d1 = d2; f1 = f(d1);
  }
  const ok = Math.abs(f1) < 0.5;
  if (!ok) { P.edits = prev ? [...edits0, prev] : edits0; rebuild(); }
  else P.edits = [...edits0, { ch, t, d: d1, w }].filter(e => Math.abs(e.d) > 1e-6);
  return ok;
}
