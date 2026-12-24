// 指標。すべてモデル座標・角度の時系列から計算する(再生速度に依存しない)。
import { FS } from './curve.js';
const at = (a, x) => { x = Math.max(0, Math.min(a.length - 1, x)); const i = Math.min(a.length - 2, x | 0); return a[i] + (a[i + 1] - a[i]) * (x - i); };
export function armSlotAt(m, i) { // 前額面(Y-Z)に投影した肩→手関節線... 前腕線と水平線のなす角
  const e = m.J.elR, w = m.J.wrR, k = Math.round(Math.max(0, Math.min(m.n - 1, i))) * 3; return Math.atan2(w[k + 1] - e[k + 1], w[k + 2] - e[k + 2]) * 180 / Math.PI;
}
export function computeMetrics(m) {
  const { t0, ang, vel, J, events: E, L, cfg } = m, I = t => t - t0, g = (a, e) => at(a, I(E[e])), H = cfg.body.height / 100, p3 = (n, t) => { const i = Math.round(Math.max(0, Math.min(m.n - 1, I(t)))) * 3, a = J[n]; return [a[i], a[i + 1], a[i + 2]]; };
  const a0 = p3('anR', t0), aL = p3('anL', E.FC + 25), dx = aL[0] - a0[0], dz = aL[2] - a0[2], comV = [];
  for (let i = 2; i < m.n - 2; i++) comV.push((J.com[(i + 2) * 3] - J.com[(i - 2) * 3]) / 4 * FS);
  const peak = (a, x, y) => { let v = -1e9; for (let i = Math.round(I(x)); i <= Math.round(I(y)); i++) v = Math.max(v, a[i]); return v; };
  const lk = ang.lKnee, r = {
    stride: Math.hypot(dx, dz) * 100, strideX: dx * 100, strideAngle: Math.atan2(dz, dx) * 180 / Math.PI, lateral: dz * 100, footAngle: 90 - g(ang.lFoot, 'FC'),
    release: m.release, relH: m.release.y * 100 + (cfg.mound ? 25.4 : 0), relHPlate: m.release.y * 100, relZ: m.release.z * 100, ext: m.release.x * 100, armSlot: armSlotAt(m, I(E.BR)), ballSpeed: m.ballV0.length(), ballAz: Math.atan2(m.ballV0.z, m.ballV0.x) * 180 / Math.PI, ballEl: Math.atan2(m.ballV0.y, Math.hypot(m.ballV0.x, m.ballV0.z)) * 180 / Math.PI,
    comVmax: Math.max(...comV), comVmkh: comV[Math.round(I(E.MKH)) - 2],
    pkPelvis: peak(m.seq.pelvis, E.FC - 80, E.BR + 20), pkTrunk: peak(m.seq.trunk, E.FC - 80, E.BR + 20), pkIR: peak(m.seq.shoulder, E.MER, E.BR + 60), pkElb: peak(m.seq.elbow, E.FC, E.BR + 40), pkKnee: peak(vel.lKnee.map(v => -v), E.FC, E.BR), maxElb: peak(ang.elb, E.FC - 50, E.BR),
    maxSep: g(ang.sep, 'MSEP'), mer: g(ang.shER, 'MER'), sepLag: E.PTV - E.PPV, fcToBr: E.BR - E.FC, kneeExt: g(lk, 'FC') - g(lk, 'BR'),
  }; r.stridePct = r.stride / H; for (const e of ['FC', 'MER', 'BR']) for (const k of ['pelRot', 'trRot', 'trFwd', 'trLat', 'pelFwd', 'pelLat', 'sep', 'shAbd', 'shHab', 'shER', 'elb', 'lKnee', 'rKnee', 'wf', 'pro', 'glAbd', 'glHab', 'glER', 'glElb', 'rHipF']) r[k + '_' + e] = g(ang[k], e);
  return r;
}
export { at as sampleAt };
/** 派生角(肩の屈曲/伸展)は内部で連続化しているため、表示・CSV では −180〜180° に戻す */
export const showAngle = (k, v) => k === 'shFlex' || k === 'glFlex' ? ((v + 180) % 360 + 360) % 360 - 180 : v;
