// 自己衝突の簡易判定: 体節をカプセル(線分+半径)で近似し、最も深い重なりを返す。皮膚の厚みや圧縮は考慮しない。
import { Vector3 as V } from 'three';
/** 2線分の最短距離 (Ericson, Real-Time Collision Detection) */
export function segDist(p1, q1, p2, q2) {
  const d1 = q1.clone().sub(p1), d2 = q2.clone().sub(p2), r = p1.clone().sub(p2), a = d1.dot(d1), e = d2.dot(d2), f = d2.dot(r), cl = x => Math.max(0, Math.min(1, x)); let s = 0, t = 0;
  if (a < 1e-9) t = cl(f / e); else { const c = d1.dot(r); if (e < 1e-9) s = cl(-c / a); else { const b = d1.dot(d2), dn = a * e - b * b; s = dn > 1e-12 ? cl((b * f - c * e) / dn) : 0; t = (b * s + f) / e; if (t < 0) { t = 0; s = cl(-c / a); } else if (t > 1) { t = 1; s = cl((b - c) / a); } } }
  return p1.clone().addScaledVector(d1, s).distanceTo(p2.clone().addScaledVector(d2, t));
}
// [名称, 始点, 終点, 半径m, 始点側の除外割合, 終点側の除外割合]
const C = { thR: ['軸脚の大腿', 'hipR', 'knR', .060, .3, 0], skR: ['軸脚の下腿', 'knR', 'anR', .045, 0, 0], ftR: ['軸足', 'heR', 'toR', .036, 0, 0], thL: ['踏込脚の大腿', 'hipL', 'knL', .060, .3, 0], skL: ['踏込脚の下腿', 'knL', 'anL', .045, 0, 0], ftL: ['踏込足', 'heL', 'toL', .036, 0, 0], trunk: ['体幹', 'l5', 'c7', .095, 0, .25], pelvis: ['骨盤', 'pelvis', 'l5', .10, 0, 0], head: ['頭部', 'head', 'headTop', .085, .2, .3], faR: ['投球側の前腕', 'elR', 'wrR', .034, 0, 0], haR: ['投球側の手', 'wrR', 'haR', .030, 0, 0], faL: ['グラブ側の前腕', 'elL', 'wrL', .034, 0, 0], haL: ['グラブ', 'wrL', 'haL', .045, .2, 0] };
const PAIRS = [['thR', 'skL'], ['thR', 'ftL'], ['skR', 'skL'], ['skR', 'ftL'], ['ftR', 'ftL'], ['ftR', 'skL'], ['thL', 'skR'], ['thL', 'ftR'], ...['faR', 'haR', 'faL', 'haL'].flatMap(a => ['trunk', 'pelvis', 'head', 'thR', 'thL', 'skR', 'skL', 'ftR'].map(b => [a, b])), ['faR', 'faL'], ['haR', 'faL']];
export function collisionsAt(j, k = 1) {
  const g = Object.fromEntries(Object.entries(C).map(([id, [n, a, b, r, x, y]]) => [id, { n, r: r * k, a: j[a].clone().lerp(j[b], x), b: j[b].clone().lerp(j[a], y) }])), out = [];
  for (const [a, b] of PAIRS) { const A = g[a], B = g[b], d = A.r + B.r - segDist(A.a, A.b, B.a, B.b); if (d > 0) out.push({ id: a + '-' + b, ja: `${A.n}と${B.n}`, depth: d }); } return out;
}
void V;
/** 動作全体を走査し、体節の組ごとに最も深い重なり(m)と時刻を返す */
export function scanCollisions(m, vecAt, joints, step = 4, min = .015) {
  const r = {}; for (let i = 0; i < m.n; i += step) for (const x of collisionsAt(Object.fromEntries(joints.map(q => [q, vecAt(m.J[q], i)])), m.L.k)) { const q = r[x.id] ||= { ja: x.ja, depth: 0, t: 0 }; if (x.depth > q.depth) { q.depth = x.depth; q.t = m.t0 + i; } } return Object.values(r).filter(q => q.depth > min).sort((a, b) => b.depth - a.depth);
}
