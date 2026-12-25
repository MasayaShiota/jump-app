// 投球様式・アームスロット・ユーザー調整パラメータ → チャンネル変形
import { smoothstep, plateau, lerpAt } from './curve.js';
import { SLOT_KNOTS } from './slotData.js';

import { applyStyleHeads } from './styles.js';
import { samplePchip, smooth, derivative } from './curve.js';
import { solvePose } from './solver.js';
import { ALIAS, DOFS } from './params.js';

/** スロット別の初期姿勢差(体幹側屈・前傾・腕を協調)。[チャンネル, t, 加算値] */
export const SLOT_SEED = {
  overhand: [],
  threequarter: [['tlat', 60, -5], ['tlat', 120, -11], ['tlat', 150, -10], ['tlat', 220, -5], ['hlat', 120, -7], ['hlat', 150, -8], ['rabd', 120, -2], ['rabd', 150, -2], ['plat', 120, -2], ['plat', 200, -3]],
  sidearm: [['tlat', 0, -2], ['tlat', 60, -14], ['tlat', 120, -26], ['tlat', 150, -26], ['tlat', 220, -13], ['hlat', 120, -18], ['hlat', 150, -19], ['hlat', 300, -9], ['tfwd', 60, 4], ['tfwd', 120, 2], ['tfwd', 150, -3], ['rabd', 0, -4], ['rabd', 60, -5], ['rabd', 120, -4], ['rabd', 150, -4], ['plat', 120, -6], ['plat', 200, -8], ['py', 0, -.01], ['py', 90, -.02], ['py', 150, -.03]],
  underhand: [['tlat', -100, 2], ['tlat', 0, -8], ['tlat', 60, -34], ['tlat', 120, -54], ['tlat', 150, -54], ['tlat', 220, -34], ['tlat', 350, -12], ['hlat', 0, -6], ['hlat', 120, -36], ['hlat', 150, -38], ['hlat', 300, -20], ['tfwd', -200, 8], ['tfwd', -60, 26], ['tfwd', 0, 36], ['tfwd', 60, 36], ['tfwd', 120, 26], ['tfwd', 150, 14], ['tfwd', 200, 2], ['ptilt', -300, 6], ['ptilt', 0, 18], ['ptilt', 120, 18], ['ptilt', 150, 14], ['plat', 0, -4], ['plat', 120, -14], ['plat', 200, -14], ['py', -150, -.03], ['py', 0, -.03], ['py', 40, -.04], ['py', 90, -.05], ['py', 150, -.08], ['py', 200, -.08], ['py', 330, -.04], ['rabd', -120, -10], ['rabd', 0, -8], ['rabd', 60, -4], ['rabd', 120, -2], ['rabd', 150, -2], ['hfwd', 0, 4], ['rhab', -120, 6]],
};
export function styleKnots(B, style = 'set', slot = 'overhand', useData = false) {
  const K = {}; for (const c in B) K[c] = B[c].map(k => k.slice());
  for (const [c, t, d] of SLOT_SEED[slot] || []) { const k = K[c].find(q => q[0] === t); if (!k) throw new Error(`knot ${c}@${t}`); k[1] += d; }
  if (useData && SLOT_KNOTS[slot]) for (const c in SLOT_KNOTS[slot]) for (const t in SLOT_KNOTS[slot][c]) { const k = K[c].find(q => q[0] === +t), v = SLOT_KNOTS[slot][c][t]; if (k) { k[1] = v[0]; if (v.length > 1) k[2] = v[1]; } }
  return K;
}

export function applyStyle(B, style, slot, t0, t1) { return applyStyleHeads(styleKnots(B, style, slot, true), style, t1); }

const ARM_CH = new Set(['rhab', 'rabd', 'rer', 'relb', 'lhab', 'labd', 'ler', 'lelb']);
const LEGS = ['rhf', 'rha', 'rhr', 'rkn', 'ran', 'lhf', 'lha', 'lhr', 'lkn', 'lan'];
/** b:{ch,t0,n}。基準チャンネルを破壊せず変形後チャンネルを返す */
export function applyParams(b, cfg, L, warn, tBR) {
  const { t0, n } = b, ch = {}, p = {}; for (const k in b.ch) ch[k] = b.ch[k];
  for (const k in cfg.params) if (cfg.params[k]) p[ALIAS[k] || k] = cfg.params[k];
  const own = c => (ch[c] === b.ch[c] ? (ch[c] = b.ch[c].slice()) : ch[c]);
  const add = (c, f) => { const a = own(c); for (let i = 0; i < n; i++) a[i] += f(t0 + i); };
  const shift = (c, d, w) => { const s = ch[c].slice(), a = own(c); for (let i = 0; i < n; i++) { const k = d * w(t0 + i); if (k) a[i] = lerpAt(s, i - k); } };
  const B2 = (c, l, r) => t => { const x = (t - c) / (t < c ? l : r); return Math.exp(-.693 * x * x); }, ss = smoothstep;
  let leg = null; const legCh = () => leg || (leg = Object.fromEntries(LEGS.map(k => [k, new Float64Array(n)])));
  const k = L.k;
  // --- 時間 ---
  if (p.tFC) { for (const c of ['lfx', 'lfy', 'lfz', 'lfyaw', 'lfpit', 'lkaz']) shift(c, p.tFC, t => plateau(t, -420, -140, 160, 400)); }
  if (p.tHS) for (const c of ['join', 'rhab', 'rabd', 'rer', 'relb', 'lhab', 'labd', 'lelb', 'ler', 'jx', 'jy', 'jz']) shift(c, p.tHS, t => plateau(t, cfg.style === 'quick' ? -740 : -900, -520, -400, -40));
  if (p.pelOn) shift('prot', p.pelOn, t => plateau(t, -260, -90, 130, 330));
  const trS = (p.trOn || 0) + (p.lag || 0) + (p.lag !== undefined && p.pelOn ? 0 : 0); if (trS) shift('trot', trS, t => plateau(t, -260, -100, 140, 340));
  if (p.tER) shift('rer', p.tER, t => plateau(t, 10, 90, 132, 156));
  if (p.elbOn) shift('relb', p.elbOn, t => plateau(t, 20, 100, 150, 240));
  // --- ステップ ---
  const H = cfg.body.height;
  const dS = ((p.stride || 0) + (p.stridePct || 0) * H / 100) / 100 / k;
  if (dS) { add('lfx', t => dS * ss(-560, -8, t)); add('px', t => dS * .56 * ss(-480, 30, t) + dS * .2 * ss(30, 300, t)); add('rfx', t => dS * (.35 * ss(0, 150, t) + .65 * ss(150, 700, t))); }
  if (p.stepLat) { const d = p.stepLat / 100 / k; add('lfz', t => d * ss(-460, -10, t)); add('pz', t => d * .45 * ss(-420, 20, t)); add('rfz', t => d * ss(260, 760, t)); }
  if (p.footAng) add('lfyaw', t => -p.footAng * ss(-260, -20, t));
  if (p.footAng) add('lkaz', t => -p.footAng * .4 * ss(-260, -20, t));
  if (p.sink) add('py', t => -p.sink / 100 / k * plateau(t, -520, -220, -40, 80));
  if (p.pelX) add('px', t => p.pelX / 100 / k * plateau(t, -260, 0, 180, 620));
  if (p.rHip) { const a = legCh().rhf; for (let i = 0; i < n; i++) a[i] -= p.rHip * plateau(t0 + i, -340, -170, -110, -10); }
  if (p.rKnee) { const a = legCh().rkn; for (let i = 0; i < n; i++) a[i] -= p.rKnee * plateau(t0 + i, -340, -170, -110, -10); }
  // --- 体幹 ---
  const pulse = (c, d, tp, w) => { const A = d * w / 1000; add(c, t => { const x = (t - tp) / w; return A * x * Math.exp(-x * x / 2); }); };
  const pk = c => { const v = derivative(ch[c]); let m = 0; for (let i = Math.max(0, -100 - t0); i < Math.min(n, 170 - t0); i++) if (v[i] > v[m] || !m) m = i; return t0 + m; };
  if (p.pkPel) pulse('prot', p.pkPel, pk('prot'), 32); if (p.pkTr) pulse('trot', p.pkTr, pk('trot'), 32);
  if (p.sep) add('trot', t => -p.sep * B2(20 + trS, 75, 45)(t));
  if (p.fwdBR) add('tfwd', t => p.fwdBR * B2(tBR, 75, 110)(t));
  if (p.latBR) { add('tlat', t => p.latBR * B2(tBR - 10, 90, 90)(t)); add('hlat', t => .6 * p.latBR * B2(tBR - 10, 90, 90)(t)); }
  if (p.slotAdj) { add('tlat', t => .8 * p.slotAdj * B2(tBR - 10, 90, 90)(t)); add('hlat', t => .5 * p.slotAdj * B2(tBR - 10, 90, 90)(t)); add('rabd', t => .35 * p.slotAdj * B2(tBR - 10, 80, 60)(t)); }
  // --- 上肢 ---
  const T = 0;
  if (p.take) { const g = p.take / 100, w = t => plateau(t, -430, -260, -60, 40); for (const [c, r] of [['rhab', 0], ['rabd', 40], ['sPro', 0]]) { const a = own(c); for (let i = 0; i < n; i++) a[i] += (a[i] - r) * g * .8 * w(t0 + i); } }
  if (p.circle) { const g = p.circle / 100; add('relb', t => -55 * g * plateau(t, -440, -300, -170, -40)); add('rer', t => -30 * g * plateau(t, -420, -290, -150, -30)); }
  if (p.abdFC) add('rabd', t => p.abdFC * B2(T, 90, 70)(t)); if (p.erFC) add('rer', t => p.erFC * B2(T, 70, 45)(t)); if (p.elbFC) add('relb', t => p.elbFC * B2(T, 80, 60)(t));
  if (p.mer) add('rer', t => p.mer * B2(125, 32, 14)(t));
  // --- ユーザーキーフレーム(差分) ---
  if (cfg.keys?.length) {
    const R = cfg.keyRange || 130;
    for (const d of DOFS) {
      const ks = cfg.keys.filter(q => q.v[d.id]).map(q => [q.t, q.v[d.id]]).sort((a, z) => a[0] - z[0]); if (!ks.length || d.virt) continue;
      const z = cfg.keys.filter(q => !q.v[d.id]).map(q => q.t); // 差分0のキーは「変更なし」の固定点
      const all = [...ks, ...z.map(t => [t, 0])].sort((a, q) => a[0] - q[0]), kn = [];
      all.forEach((q, i) => { const pv = all[i - 1], nx = all[i + 1]; if (q[1] && (!pv || q[0] - pv[0] > R)) kn.push([q[0] - R, 0]); if (kn.length && kn[kn.length - 1][0] >= q[0]) kn.pop(); kn.push(q); if (q[1] && (!nx || nx[0] - q[0] > R)) kn.push([q[0] + R, 0]); });
      const kk = []; for (const q of kn.sort((a, w) => a[0] - w[0])) if (!kk.length || q[0] - kk[kk.length - 1][0] > .5) kk.push(q);
      const off = smooth(samplePchip(kk, t0, n), t0, 5), a = d.leg ? legCh()[d.leg] : own(d.ch), s = d.sign || 1; for (let i = 0; i < n; i++) a[i] += s * off[i];
      if (d.ch === 'rfyaw') ch.k_rfyaw = off;
      if (ARM_CH.has(d.ch)) { ch['k_' + d.ch] = off; ch.kAny ||= new Float64Array(n).fill(1); }
    }
  }
  const tb = tBR + (p.relT || 0);
  // --- 踏込膝角度を満たす骨盤高(接地拘束下) ---
  const need = dS || p.pelX || p.stepLat || p.kneeFC || p.kneeBR || p.tFC || p.sink || cfg.body.pelvisWidth !== 17.6 * k || Math.abs(cfg.body.thigh / cfg.body.shank - 43.7 / 44.9) > .01;
  if (p.kneeOn) shift('py', p.kneeOn, t => plateau(t, -20, 40, 170, 330));
  if (need) {
    const at = (t, arr) => { const c = {}; for (const q in ch) c[q] = lerpAt(ch[q], t - t0); c.py += arr; return solvePose(c, L, { mound: cfg.mound }).legL; };
    const base = (t) => { const c = {}; for (const q in b.ch) c[q] = lerpAt(b.ch[q], t - t0); const l = { ...L }; return solvePose(c, l, { mound: cfg.mound }).legL.knee_; };
    const solve = (t, goal) => { let lo = -.32, hi = .22, best = 0; const f = d => at(t, d); for (let i = 0; i < 26; i++) { const m = (lo + hi) / 2, l = f(m); if (l.knee_ > goal && l.reach < .993) lo = m; else hi = m; best = m; } const l = f(best); return [best, Math.abs(l.knee_ - goal)]; };
    const tf = 2 + (p.tFC || 0), g1 = base(2) + (p.kneeFC || 0), g2 = base(tBR) + (p.kneeBR || 0), [d1, e1] = solve(tf, g1), [d2, e2] = solve(tBR, g2);
    if (e1 > 2) warn.push(`接地時の踏込膝 ${g1.toFixed(0)}° は現在のステップ長では到達できません(残差 ${e1.toFixed(0)}°)`); if (e2 > 2) warn.push(`リリース時の踏込膝 ${g2.toFixed(0)}° は現在の条件では到達できません(残差 ${e2.toFixed(0)}°)`);
    add('py', t => d1 * (t < tf ? ss(-380, tf, t) : 1 - ss(tf + 10, tBR, t)) + d2 * (t < tBR ? ss(tf + 10, tBR, t) : 1 - .75 * ss(tBR, 650, t)));
    const hip = lerpAt(ch.py, tf - t0) * k; if (hip < .44 * k) warn.push('骨盤が極端に低い姿勢です。ステップ長または膝角度を見直してください');
  }
  const total = 100 * ((lerpAt(ch.lfx, 10 - t0) - .05) * k - .13 * k) / H; if (total > 100) warn.push(`ステップ長 約${total.toFixed(0)}%:身長比100%超は多くの投手で到達困難です(教育用の操作範囲)`);
  // 解剖学的可動域
  const clamp = (c, lo, hi) => { const a = ch[c]; let hit = false; for (let i = 0; i < n; i++) if (a[i] < lo || a[i] > hi) { hit = true; own(c)[i] = Math.min(hi, Math.max(lo, a[i])); } return hit; };
  if (clamp('relb', 2, 150)) warn.push('肘関節が可動域(2–150°)に達したため制限しました'); if (clamp('rer', -90, 200)) warn.push('肩外旋が設定可動域(−90–200°)に達したため制限しました'); clamp('lelb', 2, 150); if (clamp('rabd', 2, 165)) warn.push('肩外転が設定可動域に達したため制限しました'); clamp('labd', 2, 165);
  if (clamp('rwf', -75, 85)) warn.push('手関節が可動域に達したため制限しました');
  return { ch, leg, tBR: tb };
}
