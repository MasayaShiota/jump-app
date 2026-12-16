// 動画（2D姿勢推定）とモデルの局面別姿勢の比較：モデルの関節中心を動画と同じ向きの仮想カメラ（平行投影）へ投影し、動画と同じ2D式で角度を算出する。
//   側方（三塁側）：画像x = +X（本塁方向）、画像y = +Y／前方（捕手側）：画像x = −Z（グローブ側）、画像y = +Y
import { VIDEO_TARGETS as T } from './videoTargets.js';
export { T as VIDEO_TARGETS };
const R2D = 180 / Math.PI;
const side = v => [v.x, v.y], front = v => [-v.z, v.y];
const sub = (a, b) => [a[0] - b[0], a[1] - b[1]];
const flex2 = (a, b, c) => { const u = sub(a, b), w = sub(c, b); return 180 - Math.acos((u[0] * w[0] + u[1] * w[1]) / (Math.hypot(...u) * Math.hypot(...w))) * R2D; };
const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
const tilt2 = (j, pr) => { const h = mid(pr(j.hipL), pr(j.hipR)), s = mid(pr(j.shL), pr(j.shR)); return Math.atan2(s[0] - h[0], s[1] - h[1]) * R2D; };

export function metricsFromRes(r) {
  const tBR = r.M.tBR;
  const at = pct => r.poses[r.idx(pct / 100 * tBR)].j;
  const o = { side: { leadKnee: [], pivotKnee: [], trunkTilt: [], leadLegIncl: [], pivotLegIncl: [] }, front: { trunkLat: [] } };
  const incl = (j, a) => { const h = mid(side(j.hipL), side(j.hipR)), q = side(j[a]); return Math.atan2(q[0] - h[0], h[1] - q[1]) * R2D; };
  for (const p of T.pct) {
    const j = at(p);
    o.side.leadKnee.push(flex2(side(j.hipL), side(j.kneeL), side(j.ankleL)));
    o.side.pivotKnee.push(flex2(side(j.hipR), side(j.kneeR), side(j.ankleR)));
    o.side.trunkTilt.push(tilt2(j, side));
    o.front.trunkLat.push(tilt2(j, front));
    o.side.leadLegIncl.push(incl(j, 'ankleL')); o.side.pivotLegIncl.push(incl(j, 'ankleR'));
  }
  const fc = at(0);
  o.side.elbowAtFC = flex2(side(fc.shR), side(fc.elR), side(fc.wrR));
  const leg = j => ['L', 'R'].reduce((s, k) => s + Math.hypot(...sub(side(j['hip' + k]), side(j['knee' + k]))) + Math.hypot(...sub(side(j['knee' + k]), side(j['ankle' + k]))), 0) / 2;
  o.side.strideOverLeg = Math.abs(fc.ankleL.x - fc.ankleR.x) / leg(fc);
  let mx = 0; for (let t = r.ev.mkh; t < -40; t += 4) { const j = r.poses[r.idx(t)].j; mx = Math.max(mx, flex2(side(j.hipR), side(j.kneeR), side(j.ankleR))); }
  o.side.pivotKneeMaxBeforeFC = mx;
  const br = at(100), d = sub(front(br.wrR), front(br.shR));
  o.front.armAngleBR = Math.atan2(d[1], -d[0]) * R2D; // 投球側（画像左）への水平線からの角度
  const mk = r.poses[r.idx(r.ev.mkh)].j;
  o.mkh = { thighAboveHorizontal: Math.atan2(mk.kneeL.y - mk.hipL.y, Math.hypot(mk.kneeL.x - mk.hipL.x, mk.kneeL.z - mk.hipL.z)) * R2D, leadKneeFlex: r.meas[r.idx(r.ev.mkh)].kneeL };
  o.qcNG = r.qc.filter(q => !q.ok).map(q => q.id); o.warn = r.M.warn; o.slot = r.stat.slot; o.strideRatio = r.stat.strideRatio;
  return o;
}

// 誤差（各項目の許容幅 [deg など] で正規化した二乗和）
const W = { incl: 4, leadKnee: 6, pivotKnee: 8, trunkTilt: 6, trunkLat: 6, elbowAtFC: 15, strideOverLeg: 0.06, pivotKneeMaxBeforeFC: 6, armAngleBR: 5, thigh: 8, mkhKnee: 10 };
const frontFrom = 60; // 前方カメラは斜め前方のため、体幹が正面を向く FC後60%以降のみ使用
export function cost(m) {
  let c = 0; const sq = (a, b, w) => ((a - b) / w) ** 2;
  T.pct.forEach((p, i) => {
    if (p >= 0 && p <= 130) { c += sq(m.side.leadKnee[i], T.side.leadKnee[i], W.leadKnee); c += sq(m.side.trunkTilt[i], T.side.trunkTilt[i], W.trunkTilt); }
    if (p >= -10 && p <= 110) c += sq(m.side.pivotKnee[i], T.side.pivotKnee[i], W.pivotKnee);
    if (p >= 0 && p <= 110) c += sq(m.side.leadLegIncl[i], T.side.leadLegIncl[i], W.incl) + sq(m.side.pivotLegIncl[i], T.side.pivotLegIncl[i], W.incl);
    if (p >= frontFrom && p <= 120) c += sq(m.front.trunkLat[i], T.front.trunkLat[i], W.trunkLat);
  });
  c += sq(m.side.elbowAtFC, T.side.elbowAtFC, W.elbowAtFC) + sq(m.side.strideOverLeg, T.side.strideOverLeg, W.strideOverLeg) * 0.3;
  // 軸脚の沈み込みはモデルでは膝が三塁側（奥行き方向）へ曲がり側方映像に写りにくいため、重みを小さくする
  c += sq(m.side.pivotKneeMaxBeforeFC, T.side.pivotKneeMaxBeforeFC, W.pivotKneeMaxBeforeFC) * 0.1;
  c += sq(m.front.armAngleBR, T.front.armAngleBR, W.armAngleBR) * 3;
  c += sq(m.mkh.thighAboveHorizontal, T.mkh.thighAboveHorizontal, W.thigh) + sq(m.mkh.leadKneeFlex, T.mkh.leadKneeFlex, W.mkhKnee);
  if (m.qcNG.length || m.warn.length) c += 1000;
  return c;
}

