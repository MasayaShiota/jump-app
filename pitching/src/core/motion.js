// 動作パイプライン: 設定 → チャンネル時系列(1000Hz) → 全フレームの姿勢 → 角速度・イベント・指標
import { Vector3 as V, Quaternion as Q } from 'three';
import { BASE, FAST_SIGMA, T_START, T_END, T_BR, T_HS } from './baseMotion.js';
import { samplePchip, smooth, bump, smoothstep, derivative, lerpAt, FS } from './curve.js';
import { segmentLengths, SEGMENT_INERTIA as SI, DEFAULT_BODY } from './anthro.js';
import { solvePose } from './solver.js';
import { applyStyle, applyParams } from './modifiers.js';
import { detectEvents } from './events.js';
import { computeMetrics } from './metrics.js';

export const CH = Object.keys(BASE);
const R2D = 180 / Math.PI;

export function defaultConfig() {
  return { hand: 'R', style: 'set', slot: 'overhand', mound: true, body: { ...DEFAULT_BODY }, params: {}, keys: [], name: '基準モデル' };
}

const chanCache = new Map();
function baseChannels(cfg) { // 様式ごとの基準曲線(平滑化が重いのでキャッシュ)
  const id = cfg.style + '|' + cfg.slot; if (chanCache.has(id)) return chanCache.get(id);
  const { knots, t0, t1 } = applyStyle(BASE, cfg.style, cfg.slot, T_START, T_END), n = Math.round(t1 - t0) + 1, ch = {};
  for (const c of CH) ch[c] = smooth(samplePchip(knots[c], t0, n), t0, FAST_SIGMA[c] ?? 6);
  // 接地中の足は厳密に静止・接地高は 0 以上
  for (const p of ['lf', 'rf']) for (let i = 0; i < n; i++) if (ch[p + 'y'][i] < 0.0004) ch[p + 'y'][i] = 0;
  const r = { ch, t0, t1, n }; chanCache.set(id, r); return r;
}

export function sampleChannels(ch, t0, t, out = {}) { for (const c in ch) out[c] = lerpAt(ch[c], (t - t0) * FS / 1000); return out; }

/** 接地重み(足部の高さと踵挙上から) */
export function contactAt(c) { return { r: 1 - smoothstep(0.002, 0.03, c.rfy), l: 1 - smoothstep(0.002, 0.03, c.lfy) }; }

export function buildMotion(cfg) {
  const base = baseChannels(cfg), { t0, t1, n } = base, L = segmentLengths(cfg.body), warn = [];
  const { ch, leg, tBR } = applyParams(base, cfg, L, warn, T_BR);
  ch.roll = new Float64Array(n); for (let i = 0; i < n; i++) ch.roll[i] = smoothstep(tBR - 9, tBR, t0 + i);
  const m = { cfg, L, t0, t1, n, ch, leg, tBR, warn };
  m.poseAt = t => { const c = sampleChannels(ch, t0, t), i = Math.min(n - 1, Math.max(0, t - t0)); return solvePose(c, L, legOpt(m, c, i)); };
  m.sampleCh = (c, t) => lerpAt(ch[c], t - t0);
  computeSeries(m); m.events = detectEvents(m); m.metrics = computeMetrics(m);
  return m;
}
function legOpt(m, c, i) {
  const o = { mound: m.cfg.mound }; if (!m.leg) return o;
  const g = p => ({ hf: lerpAt(m.leg[p + 'hf'], i), ha: lerpAt(m.leg[p + 'ha'], i), hr: lerpAt(m.leg[p + 'hr'], i), kn: lerpAt(m.leg[p + 'kn'], i), an: lerpAt(m.leg[p + 'an'], i) });
  const r = g('r'), l = g('l'), z = a => Math.abs(a.hf) + Math.abs(a.ha) + Math.abs(a.hr) + Math.abs(a.kn) + Math.abs(a.an) < 1e-3;
  o.legOff = { r: z(r) ? null : r, l: z(l) ? null : l }; o.contact = contactAt(c); return o;
}

export const JOINTS = ['pelvis', 'l5', 'thx', 'c7', 'head', 'headTop', 'shR', 'elR', 'wrR', 'haR', 'shL', 'elL', 'wrL', 'haL', 'hipR', 'knR', 'anR', 'heR', 'toR', 'hipL', 'knL', 'anL', 'heL', 'toL', 'ball', 'com'];
export function jointsOf(P, L) {
  const toe = (l) => l.mtp.clone().add(new V(0, 0, L.toe).applyQuaternion(l.qToe));
  const j = { pelvis: P.pel, l5: P.l5, thx: P.thx, c7: P.c7, head: P.head, headTop: P.headTop, shR: P.armR.sh, elR: P.armR.elbow, wrR: P.armR.wrist, haR: P.armR.handEnd, shL: P.armL.sh, elL: P.armL.elbow, wrL: P.armL.wrist, haL: P.armL.handEnd,
    hipR: P.legR.hip, knR: P.legR.knee, anR: P.legR.ankle, heR: P.legR.heel, toR: toe(P.legR), hipL: P.legL.hip, knL: P.legL.knee, anL: P.legL.ankle, heL: P.legL.heel, toL: toe(P.legL), ball: P.ball };
  j.com = comOf(j); return j;
}
export function comOf(j) {
  const c = new V(); let M = 0; const add = (a, b, [w, f]) => { c.addScaledVector(a, w * (1 - f)).addScaledVector(b, w * f); M += w; };
  add(j.headTop, j.c7, [SI.head[0], .5976]); const lowT = j.thx.clone().lerp(j.c7, .25);
  add(j.c7, lowT, SI.trunkUpper); add(lowT, j.l5, SI.trunkMiddle); add(j.l5, j.pelvis, SI.trunkLower);
  for (const s of ['R', 'L']) { add(j['sh' + s], j['el' + s], SI.upperArm); add(j['el' + s], j['wr' + s], SI.forearm); add(j['wr' + s], j['ha' + s], SI.hand); add(j['hip' + s], j['kn' + s], SI.thigh); add(j['kn' + s], j['an' + s], SI.shank); add(j['he' + s], j['to' + s], SI.foot); }
  return c.divideScalar(M);
}

export const SERIES = {
  pelRot: '骨盤回旋', pelFwd: '骨盤前傾', pelLat: '骨盤側方傾斜', trRot: '胸郭回旋', trFwd: '体幹前傾', trLat: '体幹側屈', sep: '骨盤-胸郭回旋差',
  shAbd: '肩外転', shHab: '肩水平外転', shER: '肩外旋', shFlex: '肩屈曲', elb: '肘屈曲', pro: '前腕回内', wf: '手掌屈', wu: '手尺屈', sPro: '肩甲骨外転', sUp: '肩甲骨上方回旋', sPost: '肩甲骨後傾',
  glAbd: 'グラブ側肩外転', glHab: 'グラブ側肩水平外転', glER: 'グラブ側肩外旋', glElb: 'グラブ側肘屈曲', glFlex: 'グラブ側肩屈曲',
  rHipF: '軸脚股屈曲', rHipA: '軸脚股外転', rHipR: '軸脚股外旋', rKnee: '軸脚膝屈曲', rAnk: '軸脚足背屈', rFoot: '軸脚足部方位', lHipF: '踏込脚股屈曲', lHipA: '踏込脚股外転', lHipR: '踏込脚股外旋', lKnee: '踏込脚膝屈曲', lAnk: '踏込脚足背屈', lFoot: '踏込脚足部方位',
};
function computeSeries(m) {
  const { n, ch, L, t0 } = m, a = {}, J = {}; for (const k in SERIES) a[k] = new Float64Array(n); for (const j of JOINTS) J[j] = new Float32Array(n * 3);
  m.reachL = new Float32Array(n); m.reachR = new Float32Array(n);
  const c = {}; let w = { r: 0 };
  for (let i = 0; i < n; i++) {
    for (const k in ch) c[k] = ch[k][i];
    const P = solvePose(c, L, legOpt(m, c, i)), j = jointsOf(P, L);
    for (const k of JOINTS) { const v = j[k], o = J[k]; o[i * 3] = v.x; o[i * 3 + 1] = v.y; o[i * 3 + 2] = v.z; }
    a.pelRot[i] = c.prot; a.pelFwd[i] = c.ptilt; a.pelLat[i] = c.plat; a.trRot[i] = c.trot; a.trFwd[i] = c.tfwd; a.trLat[i] = c.tlat; a.sep[i] = c.prot - c.trot;
    const R = P.angR, G = P.angL; a.shAbd[i] = R.abd; a.shHab[i] = R.hab; a.shER[i] = R.er; a.shFlex[i] = R.flex; a.elb[i] = R.elb; a.pro[i] = R.pro; a.wf[i] = R.wf; a.wu[i] = R.wu; a.sPro[i] = c.sPro; a.sUp[i] = c.sUp; a.sPost[i] = c.sPost;
    a.glAbd[i] = G.abd; a.glHab[i] = G.hab; a.glER[i] = G.er; a.glElb[i] = G.elb; a.glFlex[i] = G.flex;
    for (const [p, l, ya] of [['r', P.legR, c.rfyaw], ['l', P.legL, c.lfyaw]]) { a[p + 'HipF'][i] = l.hipA.flex; a[p + 'HipA'][i] = l.hipA.abd; a[p + 'HipR'][i] = l.hipA.rot; a[p + 'Knee'][i] = l.knee_; a[p + 'Ank'][i] = l.ankleA; a[p + 'Foot'][i] = ya; }
    m.reachR[i] = P.legR.reach; m.reachL[i] = P.legL.reach;
  }
  for (const k of ['shER', 'shHab', 'glER', 'glHab', 'rHipF', 'lHipF', 'rHipR', 'lHipR', 'shFlex', 'glFlex']) { const x = a[k]; for (let i = 1; i < n; i++) { while (x[i] - x[i - 1] > 180) x[i] -= 360; while (x[i] - x[i - 1] < -180) x[i] += 360; } }
  m.ang = a; m.J = J; m.vel = {}; for (const k in a) m.vel[k] = derivative(a[k]);
  // 投球方向の運動連鎖4系列(deg/s, 正=投球方向)
  m.seq = { pelvis: m.vel.pelRot, trunk: m.vel.trRot, shoulder: m.vel.shER.map(v => -v), elbow: m.vel.elb.map(v => -v) };
  // ボール: リリース後は初速・空気抵抗・揚力による弾道
  const ib = Math.round(m.tBR - t0), b = J.ball, at = i => new V(b[i * 3], b[i * 3 + 1], b[i * 3 + 2]);
  const v0 = at(ib).sub(at(ib - 2)).multiplyScalar(FS / 2); m.ballV0 = v0.clone(); m.release = at(ib);
  const p = at(ib), v = v0.clone(), rho = 1.2, A = Math.PI * 0.0366 ** 2, mb = 0.145; m.plate = null;
  for (let i = ib + 1; i < n; i++) {
    if (p.x < 18.0) { const s = v.length(), kD = 0.5 * rho * A * 0.35 / mb * s, kL = 0.5 * rho * A * 0.2 / mb * s * s, dir = v.clone().normalize(), up = new V(0, 1, 0).addScaledVector(dir, -dir.y).normalize();
      v.addScaledVector(v, -kD / FS).addScaledVector(up, kL / FS); v.y -= 9.81 / FS; const px = p.x; p.addScaledVector(v, 1 / FS); if (p.y < -0.22) { p.y = -0.22; } if (px < 17.0 && p.x >= 17.0) m.plate = { y: p.y + .254, z: p.z, t: t0 + i }; }
    b[i * 3] = p.x; b[i * 3 + 1] = p.y; b[i * 3 + 2] = p.z;
  }
}
export const vecAt = (arr, x, out = new V()) => { const n = arr.length / 3 - 1; x = Math.max(0, Math.min(n, x)); const i = Math.min(n - 1, x | 0), f = x - i, a = i * 3; return out.set(arr[a] + (arr[a + 3] - arr[a]) * f, arr[a + 1] + (arr[a + 4] - arr[a + 1]) * f, arr[a + 2] + (arr[a + 5] - arr[a + 2]) * f); };
