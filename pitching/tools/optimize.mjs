// リリース前後の上肢・体幹キーフレームを LM 法で調整する開発ツール。結果を標準出力へ。
import { BASE, FAST_SIGMA } from '../src/core/baseMotion.js';
import { samplePchip, sigmaAt, smoothstep } from '../src/core/curve.js';
import { segmentLengths, DEFAULT_BODY } from '../src/core/anthro.js';
import { solvePose } from '../src/core/solver.js';
import { styleKnots } from '../src/core/modifiers.js';
export function optimize({ slot = 'overhand', targets = {}, vars, iters = 40, log = true, mound = true, py = null }) {
  const L = segmentLengths(DEFAULT_BODY), K = structuredClone(styleKnots(BASE, 'set', slot)), T = { speed: 39, slot: 60, mer: 179, erBR: 116, erBRw: .06, elbBR: 27, elbMER: 87, latBR: 27, latMER: 26, fwd: 40, fwdM: 31, tilt: 8.5, rotBR: 116, rotMER: 105, abd: 94, hab: -5, habW: 1.5, habMER: -9, el: -2, pkElb: 2450, wfBR: -4, relZ: null, ...targets };
  if (py) for (const t in py) K.py.find(q => q[0] === +t)[1] = py[t];
  const V = vars || [['rer', 60], ['rer', 95], ['rer', 120], ['rer', 150], ['rer', 150, 2], ['rer', 175], ['relb', 90], ['relb', 120], ['relb', 135], ['relb', 150], ['relb', 150, 2], ['relb', 168], ['rhab', 120], ['rhab', 150], ['rhab', 185], ['rabd', 120], ['rabd', 150], ['rabd', 185], ['rwf', 120], ['rwf', 150], ['rwf', 168], ['tlat', 120], ['tlat', 150], ['trot', 120], ['trot', 150], ['trot', 150, 2], ['tfwd', 120], ['tfwd', 150], ['sUp', 150], ['rwu', 150], ['rwu', 120], ['rpro', 150]];
  const refs = V.map(([c, t, k = 1]) => [K[c].find(q => q[0] === t), k]), x0 = refs.map(([q, k]) => q[k]), scale = V.map(([, , k]) => k === 2 ? .6 : 10);
  const cache = {}; const val = (c, t) => { const sg = sigmaAt(t, FAST_SIGMA[c] ?? 6), R = Math.ceil(3 * sg); const a = cache[c]; let w = 0, v = 0; for (let r = -R; r <= R; r++) { const g = Math.exp(-.5 * (r / sg) ** 2); w += g; v += g * a[Math.round(t + r + 60)]; } return v / w; };
  const moving = new Set(V.map(v => v[0])); const pose = t => { const c = {}; for (const k in K) c[k] = val(k, t); c.roll = smoothstep(141, 150, t); return solvePose(c, L, { mound }); };
  for (const k in K) cache[k] = samplePchip(K[k], -60, 320);
  const D = 180 / Math.PI;
  const res = x => {
    refs.forEach(([q, k], i) => q[k] = x[i]); for (const k of moving) cache[k] = samplePchip(K[k], -60, 320);
    const P = {}; for (const t of [112, 116, 120, 124, 134, 136, 142, 144, 148, 150, 152, 158, 160]) P[t] = pose(t);
    for (const t of [158, 160]) P[t].wrist0 = P[t].armR.handEnd; const vel = (a, b) => P[b].ball.clone().sub(P[a].ball).multiplyScalar(1000 / (b - a)), v = vel(148, 150), sp = v.length(), p = P[150].ball, el = Math.atan2(v.y, Math.hypot(v.x, v.z)) * D, az = Math.atan2(v.z, v.x) * D, azT = Math.atan2(-p.z, 17 - p.x) * D;
    const A = P[150].armR, f = A.wrist.clone().sub(A.elbow), slotA = Math.atan2(f.y, f.z) * D, a = P[150].angR, b = P[120].angR, v2 = vel(142, 144).length(), v1 = vel(134, 136).length();
    const ir = (P[148].angR.er - P[152].angR.er) / .004, ee = (P[134].angR.elb - P[136].angR.elb) / .002, ir2 = (P[158].angR.er - P[160].angR.er) / .002; const ee2 = (P[142].angR.elb - P[148].angR.elb) / .006;
    const r = [(sp - T.speed) / .7, (el - T.el) / .25, (az - azT) / .12, (slotA - T.slot) / 2, (b.er - T.mer) / 1.5, (a.er - T.erBR) / 9, (a.elb - T.elbBR) / 2, (b.elb - T.elbMER) / 3, (val('tlat', 150) - T.latBR) / 2, (val('tlat', 120) - T.latMER) / 3, (val('tfwd', 150) - T.fwd) / .15, (val('trot', 150) - T.rotBR) / 1.2, (val('trot', 120) - T.rotMER) / 1,
      (a.abd - T.abd) / 1.5, (a.hab - T.hab) / T.habW, (b.hab - T.habMER) / 4, (ir - 6500) / 500, Math.max(0, v2 - sp + 6) / 3, Math.max(0, v1 - v2 + 8) / 3, Math.max(0, sp - 11 - v2) / 1.5, Math.max(0, 15 - v1) / 1.5, (val('rwf', 150) - T.wfBR) / 3, (val('tfwd', 120) - T.fwdM) / .7, (p.x - 1.82) / .15, ((val('trot', 153) - val('trot', 147)) / .006 - 480) / 120, ((val('tfwd', 153) - val('tfwd', 147)) / .006 - 450) / 150, ((val('trot', 170) - val('trot', 160)) / .01 - 330) / 150, Math.max(0, 14 - val('relb', 165)) / 2, Math.max(0, 14 - val('relb', 172)) / 2, (val('rwu', 150) + 0) / 5, (val('rwu', 120) + 5) / 5, (val('rpro', 150) - 12) / 8, (val('rwf', 160) - val('rwf', 150) - 14) / 6, (P[160].angR.elb - 22) / 5, (val('relb', 130) - 78) / 1.2, (val('relb', 124) - 85) / 2,  Math.max(0, P[158].wrist0.distanceTo(P[160].wrist0) / .002 - 34) / 1, Math.max(0, 7000 - ir2) / 120, Math.max(0, 2500 - ee2) / 100];
    // 窓全体の滑らかさ(加速度の変化)と最大値の制約
    const W = { rer: 4, relb: 5, rhab: .7, rabd: 1.2, rwf: 5, rwu: 2, tlat: .7, trot: .6, tfwd: .5, rpro: 7, sUp: 2 };
    let emax = 0, eT = 0, mT = 0, mv = -1e9; for (const k of moving) { const a = []; for (let t = 72; t <= 212; t += 4) a.push(val(k, t)); for (let i = 1; i < a.length - 2; i++) r.push((a[i + 2] - 3 * a[i + 1] + 3 * a[i] - a[i - 1]) / W[k] * .8);
      if (k === 'relb') for (let i = 1; i < a.length; i++) { const v = (a[i - 1] - a[i]) / .004; if (v > emax) { emax = v; eT = 70 + 4 * i; } } if (k === 'rer') for (let i = 0; i < a.length; i++) if (a[i] > mv) { mv = a[i]; mT = 72 + 4 * i; } }
    r.push(Math.max(0, emax - 2580) / 40, Math.max(0, 2350 - emax) / 60, (eT - 142) / 3, (val('rer', 126) - val('rer', 120) + 5) / 1.5, (val('rer', 114) - val('rer', 120) + 1.5) / 1.5, (mv - T.mer) / 1.5); res.ex = { emax, eT, mT, mv };
    if (T.tilt !== null) { const sh = P[150].armR.sh, tl = q => Math.atan2(q.x - sh.x, q.y - sh.y) * D; res.ti = [tl(p), tl(A.wrist)]; r.push((res.ti[0] - T.tilt) / .3, (res.ti[1] - T.tilt - 4) / 8); }
    if (T.relZ !== null) r.push((p.z - T.relZ) / .06);
    x.forEach((q, i) => r.push((q - x0[i]) / scale[i] * .8)); res.info = { ...res.ex, tilt: res.ti || [], sp, el, az, azT, slot: slotA, er: a.er, mer: b.er, elb: a.elb, abd: a.abd, hab: a.hab, ir, ir2, ee, v1, v2, rel: [p.x, p.y + .254, p.z].map(q => +q.toFixed(3)), lat: val('tlat', 150), fwd: val('tfwd', 150), rot: val('trot', 150), wf: val('rwf', 150) }; return r; };
  let x = x0.slice(), r = res(x), c = r.reduce((s, q) => s + q * q, 0), lam = 1;
  for (let it = 0; it < iters; it++) {
    const n = x.length, Jm = V.map((_, i) => { const h = scale[i] * .01, y = x.slice(); y[i] += h; const q = res(y); return q.map((z, j) => (z - r[j]) / h); });
    let ok = false; for (let tr = 0; tr < 8; tr++) {
      const A = Jm.map((a, i) => Jm.map((b, j) => { let s = 0; for (let k = 0; k < r.length; k++) s += a[k] * b[k]; return i === j ? s * (1 + lam) : s; })), g = Jm.map(a => -a.reduce((s, q, k) => s + q * r[k], 0));
      for (let i = 0; i < n; i++) { let p = i; for (let j = i; j < n; j++) if (Math.abs(A[j][i]) > Math.abs(A[p][i])) p = j; [A[i], A[p]] = [A[p], A[i]]; [g[i], g[p]] = [g[p], g[i]]; for (let j = i + 1; j < n; j++) { const f = A[j][i] / A[i][i]; for (let k = i; k < n; k++) A[j][k] -= f * A[i][k]; g[j] -= f * g[i]; } }
      const d = Array(n).fill(0); for (let i = n - 1; i >= 0; i--) { let s = g[i]; for (let k = i + 1; k < n; k++) s -= A[i][k] * d[k]; d[i] = s / A[i][i]; }
      const y = x.map((q, i) => q + d[i]), q = res(y), cc = q.reduce((s, z) => s + z * z, 0); if (cc < c) { x = y; r = q; c = cc; lam *= .3; ok = true; break; } lam *= 4;
    } if (!ok) break;
  }
  r = res(x); if (log) { console.log(slot, 'cost', c.toFixed(2)); console.log(Object.entries(res.info).map(([k, v]) => k + '=' + (Array.isArray(v) ? v : v.toFixed(1))).join(' ')); }
  const out = {}; for (const [c2, t] of V) (out[c2] ??= {})[t] = K[c2].find(q => q[0] === t).slice(1).map(q => +q.toFixed(2));
  const headAt = (t, d = {}) => { cache.py = samplePchip(K.py.map(q => [q[0], q[1] + (d[q[0]] || 0)]), -60, 320); const h = pose(t); return h; };
  return { out, info: res.info, K, cost: c, headAt, L };
}
if (process.argv[1].endsWith('optimize.mjs')) { const r = optimize({ slot: process.argv[2] || 'overhand' }); for (const c in r.out) console.log(c, JSON.stringify(r.out[c])); if (process.argv[3] === '--write') { const fs = await import('node:fs'), p = new URL('../src/core/baseMotion.js', import.meta.url); let s = fs.readFileSync(p, 'utf8'); for (const c in r.out) { const line = '\n  ' + c + ': [' + r.K[c].map(q => '[' + q.map((v, i) => i ? +v.toFixed(3) : v).join(', ') + ']').join(', ') + '],\n'; s = s.replace(new RegExp('\\n  ' + c + ': \\[\\[.*?\\]\\],?\\n', 's'), () => line); } fs.writeFileSync(p, s); } }
