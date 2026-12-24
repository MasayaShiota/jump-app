// リグ: solvePose の結果 → スキニング行列。ねじれ分散ボーンと半関節ボーンで体積損失を抑える。
import { Vector3 as V, Quaternion as Q, Matrix4 } from 'three';
import { segmentLengths, DEFAULT_BODY } from '../core/anthro.js';
import { armFK, segQuat, basisQuat, thighDirs } from '../core/solver.js';

const D2R = Math.PI / 180, YA = new V(0, 1, 0), XA = new V(1, 0, 0), ZA = new V(0, 0, 1);
export const UA_F = [0.08, 0.38, 0.7, 1], FA_F = [0, 0.5, 1], TH_F = [0.12, 0.55, 1];
const FING = ['i1', 'i2', 'm1', 'm2', 'r1', 'r2', 'l1', 'l2', 't1', 't2'];
export const BONES = ['pelvis', 'lumbar', 'thorax', 'neck', 'head', 'h_pl', 'h_lt', 'h_tn', 'h_nh'];
for (const s of ['R', 'L']) for (const b of ['scap', 'h_sh', 'ua0', 'ua1', 'ua2', 'ua3', 'h_el', 'fa0', 'fa1', 'fa2', 'h_wr', 'hand', ...FING, 'h_hip', 'th0', 'th1', 'th2', 'h_kn', 'sk', 'h_an', 'foot', 'toe']) BONES.push(b + s);
export const BI = Object.fromEntries(BONES.map((b, i) => [b, i]));

// 手のローカル座標(y=近位, z=手掌側, 右手の母指は -x)。指節関節の位置(m)
export const HAND = {
  i: [[-.026, -.090, .002], [-.031, -.131, .002], [-.034, -.174, .002]], m: [[-.004, -.094, .001], [-.005, -.140, .001], [-.005, -.188, .001]],
  r: [[.016, -.090, .001], [.020, -.132, .001], [.022, -.176, .001]], l: [[.034, -.082, .002], [.041, -.114, .002], [.045, -.149, .002]], t: [[-.022, -.022, .012], [-.047, -.058, .026], [-.058, -.112, .034]],
};
const BIND = { abd: 72, hab: 0, er: 60, elb: 0, pro: 0, wf: 0, wu: 0 }, BIND_LEG = 7;

export function bindPose() {
  const L = segmentLengths(DEFAULT_BODY), I = new Q(), b = {}, set = (n, p, q = I) => { b[n] = { p: p.clone(), q: q.clone() }; };
  const pel = new V(0, L.ankleH + (L.shank + L.thigh) * Math.cos(BIND_LEG * D2R), 0); set('pelvis', pel);
  const l5 = pel.clone().add(new V(0, L.sacrum, -.012)), thx = l5.clone().add(new V(0, L.lumbar, 0)), c7 = thx.clone().add(new V(0, L.thorax, -.01)), head = c7.clone().add(new V(0, L.neck, .022));
  set('lumbar', l5); set('thorax', thx); set('neck', c7); set('head', head); set('h_pl', l5); set('h_lt', thx); set('h_tn', c7); set('h_nh', head); const J = { pel, l5, thx, c7, head };
  for (const [s, sd] of [['R', -1], ['L', 1]]) {
    const sc = thx.clone().add(new V(sd * L.scX, L.scH, L.scZ)), sh = thx.clone().add(new V(sd * L.shoulderHalf, L.shY, L.shZ)), a = armFK(sh, I, sd, L, BIND);
    set('scap' + s, sc); set('h_sh' + s, sh); for (let i = 0; i < 4; i++) set('ua' + i + s, sh, a.qU); set('h_el' + s, a.elbow, a.qU); for (let i = 0; i < 3; i++) set('fa' + i + s, a.elbow, a.qF0); set('h_wr' + s, a.wrist, a.qH); set('hand' + s, a.wrist, a.qH);
    for (const f in HAND) for (const n of [0, 1]) { const h = HAND[f][n]; set(f + (n + 1) + s, new V(-sd * h[0], h[1], h[2]).applyQuaternion(a.qH).add(a.wrist), a.qH); }
    const hip = pel.clone().add(new V(sd * L.hipHalf, 0, 0)), t = thighDirs(I, sd, { flex: 0, abd: BIND_LEG, rot: 0 }), kn = hip.clone().addScaledVector(t.d, L.thigh), an = kn.clone().addScaledVector(t.d, L.shank), qT = basisQuat(new V().crossVectors(t.d.clone().negate(), t.ant), t.d.clone().negate(), t.ant);
    set('h_hip' + s, hip, qT); for (let i = 0; i < 3; i++) set('th' + i + s, hip, qT); set('h_kn' + s, kn, qT); set('sk' + s, kn, qT); const mtp = an.clone().add(new V(0, L.mtpH - L.ankleH, L.mtpFwd));
    set('h_an' + s, an); set('foot' + s, an); set('toe' + s, mtp); Object.assign(J, { ['sh' + s]: sh, ['el' + s]: a.elbow, ['wr' + s]: a.wrist, ['hip' + s]: hip, ['kn' + s]: kn, ['an' + s]: an, ['mtp' + s]: mtp });
  }
  return { b, J, L };
}
const B0 = bindPose(), LB = B0.L, inv = {}; for (const n of BONES) inv[n] = B0.b[n].q.clone().invert();
export const BIND_POSE = B0;

/** 手指の屈曲角(deg) phase: 0=握り 1=リリース後の脱力 */
function fingerAngles(side, st) {
  if (side === 'L') return { i: [28, 38], m: [30, 40], r: [32, 42], l: [34, 44], t: [10, 14] };
  const g = { i: [14, 26], m: [12, 28], r: [52, 78], l: [58, 80], t: [30, 26] }, e = { i: [4, 6], m: [3, 6], r: [40, 60], l: [44, 60], t: [22, 18] }, o = { i: [26, 34], m: [30, 38], r: [36, 46], l: [38, 46], t: [14, 18] }, r = {};
  for (const f in g) r[f] = g[f].map((v, i) => { const a = v + (e[f][i] - v) * st.ext; return a + (o[f][i] - a) * st.relax; }); return r;
}
// 母指: 指先の目標(手座標)への2節IK。握り→離球→脱力
const TG = [new V(-.034, -.104, .073), new V(-.060, -.104, .058), new V(-.056, -.112, .044)];
function thumb(put, s, a, hk, mx, fin, p0, p1) {
  const T = TG[0].clone().lerp(TG[1], fin.ext).lerp(TG[2], fin.relax); if (s === 'L') T.copy(TG[2]); const o = new V(...p0), l1 = new V(...p1).sub(o), l2 = new V(...HAND.t[2]).sub(new V(...p1)), n1 = l1.length(), n2 = l2.length(), v = T.sub(o), d = Math.min(v.length(), (n1 + n2) * .995); v.normalize();
  const pole = new V(-1, .1, -.1).addScaledVector(v, -new V(-1, .1, -.1).dot(v)).normalize(), c = (n1 * n1 + d * d - n2 * n2) / (2 * n1 * d), mid = v.clone().multiplyScalar(n1 * c).addScaledVector(pole, n1 * Math.sqrt(Math.max(0, 1 - c * c))), end = v.clone().multiplyScalar(d), fl = w => new V(w.x * mx, w.y, w.z);
  const q0 = new Q().setFromUnitVectors(fl(l1).normalize(), fl(mid).normalize()), q1 = new Q().setFromUnitVectors(fl(l2).normalize(), fl(end.sub(mid)).normalize());
  put('t1' + s, fl(o).multiplyScalar(hk).applyQuaternion(a.qH).add(a.wrist), a.qH.clone().multiply(q0), [hk, hk, hk]); put('t2' + s, fl(o.clone().add(mid)).multiplyScalar(hk).applyQuaternion(a.qH).add(a.wrist), a.qH.clone().multiply(q1), [hk, hk, hk]);
}
export class RigState {
  constructor() { this.out = new Float32Array(BONES.length * 16); this.tw = {}; }
  /** P: 姿勢, L: 寸法, fin:{ext,relax}, mir: なし(群のスケールで鏡映) */
  compute(P, L, fin = { ext: 0, relax: 0 }, reset = false) {
    const D = {}, W = {}, S = {}, g = L.girth * L.k, tk = L.thorax / LB.thorax;
    const put = (n, p, q, s) => { D[n] = q.clone().multiply(inv[n]); W[n] = p; S[n] = s; }, half = (n, a, b2, p) => { D[n] = D[a].clone().slerp(D[b2], .5); W[n] = p; S[n] = S[a].map((v, i) => (v + S[b2][i]) / 2); };
    const wS = L.shoulderHalf / LB.shoulderHalf * .6 + g * .4, wP = L.hipHalf / LB.hipHalf * .6 + g * .4;
    put('pelvis', P.pel, P.qP, [wP, tk, g]); put('lumbar', P.l5, P.qLum, [(wS + wP) / 2, tk, g]); put('thorax', P.thx, P.qT, [wS, tk, g]); put('neck', P.c7, P.qNeck, [L.k, L.k, L.k]); put('head', P.head, P.qH, [L.k, L.k, L.k]);
    half('h_pl', 'pelvis', 'lumbar', P.l5); half('h_lt', 'lumbar', 'thorax', P.thx); half('h_tn', 'thorax', 'neck', P.c7); half('h_nh', 'neck', 'head', P.head);
    const qTi = P.qT.clone().invert(), qPi = P.qP.clone().invert();
    for (const [s, sd] of [['R', -1], ['L', 1]]) {
      const a = P['arm' + s], sc = P['sc' + s], an = P['ang' + s], f = L.forearm / LB.forearm, u = L.upperArm / LB.upperArm;
      put('scap' + s, sc.sc, sc.q, [wS, tk, g]);
      // 上腕: 最短弧スイング + 長軸ねじれ
      const dB = YA.clone().negate().applyQuaternion(B0.b['ua0' + s].q), dl = a.d.clone().applyQuaternion(qTi), sw = P.qT.clone().multiply(new Q().setFromUnitVectors(dB, dl)).multiply(B0.b['ua0' + s].q);
      const rel = sw.clone().invert().multiply(a.qU); let tw = 2 * Math.atan2(rel.y, rel.w); const est = -sd * (an.er - BIND.er + an.hab * Math.cos(an.abd * D2R)) * D2R * -1, key = 'u' + s, ref = this.tw[key] === undefined || reset ? est : this.tw[key];
      while (tw - ref > Math.PI) tw -= 2 * Math.PI; while (tw - ref < -Math.PI) tw += 2 * Math.PI; if (Math.abs(tw - est) > 1.6 * Math.PI) { while (tw - est > Math.PI) tw -= 2 * Math.PI; while (tw - est < -Math.PI) tw += 2 * Math.PI; } this.tw[key] = tw; if (this.keepTw) this.twE = est;
      UA_F.forEach((k, i) => put('ua' + i + s, a.sh, sw.clone().multiply(new Q().setFromAxisAngle(YA, tw * k)), [g, u, g])); half('h_sh' + s, 'scap' + s, 'ua0' + s, a.sh);
      const pr = a.qF0.clone().invert().multiply(a.qF); let pt = 2 * Math.atan2(pr.y, pr.w); if (pt > Math.PI) pt -= 2 * Math.PI; if (pt < -Math.PI) pt += 2 * Math.PI;
      FA_F.forEach((k, i) => put('fa' + i + s, a.elbow, a.qF0.clone().multiply(new Q().setFromAxisAngle(YA, pt * k)), [g, f, g])); half('h_el' + s, 'ua3' + s, 'fa0' + s, a.elbow);
      const hk = L.k; put('hand' + s, a.wrist, a.qH, [hk, hk, hk]); half('h_wr' + s, 'fa2' + s, 'hand' + s, a.wrist);
      const fa = fingerAngles(s, fin);
      for (const n in HAND) { const [p0, p1] = HAND[n], [f0, f1] = fa[n], mx = -sd; const ax = XA;
        if (n === 't') { thumb(put, s, a, hk, mx, fin, p0, p1); continue; }
        const q0 = new Q().setFromAxisAngle(ax, -f0 * D2R), q1 = q0.clone().multiply(new Q().setFromAxisAngle(ax, -f1 * D2R)), j0 = new V(mx * p0[0], p0[1], p0[2]).multiplyScalar(hk), seg = new V(mx * (p1[0] - p0[0]), p1[1] - p0[1], p1[2] - p0[2]).multiplyScalar(hk).applyQuaternion(q0);
        put(n + '1' + s, j0.clone().applyQuaternion(a.qH).add(a.wrist), a.qH.clone().multiply(q0), [hk, hk, hk]); put(n + '2' + s, j0.clone().add(seg).applyQuaternion(a.qH).add(a.wrist), a.qH.clone().multiply(q1), [hk, hk, hk]); }
      const l = P['leg' + s], tl = L.thigh / LB.thigh, sl = L.shank / LB.shank, dBh = YA.clone().negate().applyQuaternion(B0.b['th0' + s].q), dh = l.d.clone().applyQuaternion(qPi), swh = P.qP.clone().multiply(new Q().setFromUnitVectors(dBh, dh)).multiply(B0.b['th0' + s].q), rh = swh.clone().invert().multiply(l.qT); let th = 2 * Math.atan2(rh.y, rh.w); if (th > Math.PI) th -= 2 * Math.PI; if (th < -Math.PI) th += 2 * Math.PI;
      TH_F.forEach((k, i) => put('th' + i + s, l.hip, swh.clone().multiply(new Q().setFromAxisAngle(YA, th * k)), [g, tl, g])); half('h_hip' + s, 'pelvis', 'th0' + s, l.hip);
      put('sk' + s, l.knee, l.qS, [g, sl, g]); half('h_kn' + s, 'th2' + s, 'sk' + s, l.knee); const fk = L.k; put('foot' + s, l.ankle, l.qFoot, [fk, fk, fk]); half('h_an' + s, 'sk' + s, 'foot' + s, l.ankle); put('toe' + s, l.mtp, l.qToe, [fk, fk, fk]);
    }
    const M = new Matrix4(), R = new Matrix4(), T = new Matrix4();
    for (let i = 0; i < BONES.length; i++) { const n = BONES[i], b = B0.b[n], s = S[n];
      M.makeRotationFromQuaternion(D[n].multiply(b.q)); R.makeScale(s[0], s[1], s[2]); M.multiply(R); R.makeRotationFromQuaternion(inv[n]); M.multiply(R); T.makeTranslation(-b.p.x, -b.p.y, -b.p.z); M.multiply(T); const e = M.elements, w = W[n]; e[12] += w.x; e[13] += w.y; e[14] += w.z; this.out.set(e, i * 16); }
    return this.out;
  }
}
