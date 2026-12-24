// 地面反力。実測データが無い場合は教育用の模式曲線(体重比 BW)。運動学からの推定値ではない。
import { smoothstep } from '../core/curve.js';
export const GRF_DEF = { rv: 1.25, ra: .45, rm: .08, rt: -150, lv: 1.75, la: .75, lm: .10, lt: 55 };
export const GRF_PARAMS = [['rv', '軸脚 鉛直ピーク', 'BW', .5, 2, .05], ['ra', '軸脚 投球方向ピーク(推進)', 'BW', 0, 1, .05], ['rm', '軸脚 左右ピーク', 'BW', -.4, .4, .02], ['rt', '軸脚 ピーク時刻(FC基準)', 'ms', -350, -30, 5], ['lv', '踏込脚 鉛直ピーク', 'BW', .5, 3, .05], ['la', '踏込脚 投球方向ピーク(制動)', 'BW', 0, 1.5, .05], ['lm', '踏込脚 左右ピーク', 'BW', -.4, .4, .02], ['lt', '踏込脚 ピーク時刻(FC基準)', 'ms', 15, 140, 5]];
export function grfAt(m, t, cfg) {
  if (cfg.data) return measured(cfg.data, t - m.events.FC, m.cfg.body.mass, cfg);
  const p = cfg.p, x = t - m.events.FC, mk = m.events.MKH - m.events.FC, off = 45, single = smoothstep(mk - 260, mk - 60, x), ro = 1 - smoothstep(-60, off, x), b = (u, c, w1, w2) => Math.exp(-.693 * ((u - c) / (u < c ? w1 : w2)) ** 2);
  const rise = b(x, p.rt, 190, 70), r = { v: (.5 + .5 * single + (p.rv - 1) * rise) * ro, a: p.ra * rise * ro + .02 * single * ro, m: p.rm * rise * ro }, on = smoothstep(0, 28, x), lat = smoothstep(420, 700, x);
  const l = { v: ((x < mk - 250 ? .5 * (1 - smoothstep(mk - 260, mk - 60, x)) : 0) + on * (1 + (p.lv - 1) * b(x, p.lt, 28, 90)) * (1 - .45 * lat)), a: -p.la * on * b(x, p.lt, 30, 85), m: p.lm * on * b(x, p.lt, 30, 90) };
  return { r, l, scale: .55, comp: cfg.comp, measured: false };
}
/** CSV: time_ms, R_vertical, R_throwing, R_lateral, L_vertical, L_throwing, L_lateral (N または BW)。R=軸脚, L=踏込脚 */
export function parseGrfCsv(txt) {
  const rows = txt.split(/\r?\n/).filter(l => l.trim() && !l.startsWith('#')), head = rows[0].split(',').map(s => s.trim().toLowerCase()); const need = ['time_ms', 'r_vertical', 'r_throwing', 'r_lateral', 'l_vertical', 'l_throwing', 'l_lateral'], ix = need.map(n => head.indexOf(n)); if (ix.some(i => i < 0)) throw new Error('列が不足しています: ' + need.filter((_, i) => ix[i] < 0).join(', '));
  const d = rows.slice(1).map(r => { const c = r.split(','); return ix.map(i => parseFloat(c[i])); }).filter(r => r.every(Number.isFinite)).sort((a, b) => a[0] - b[0]); if (d.length < 2) throw new Error('有効な数値行が2行未満です'); const unit = /unit\s*[:=]\s*bw/i.test(txt) ? 'BW' : 'N'; return { rows: d, unit };
}
function measured(D, x, mass, cfg) { const r = D.rows; let q; if (x < r[0][0] || x > r[r.length - 1][0]) q = [x, 0, 0, 0, 0, 0, 0]; else { let i = 0; while (i < r.length - 2 && r[i + 1][0] < x) i++; const f = (x - r[i][0]) / (r[i + 1][0] - r[i][0] || 1); q = r[i].map((v, k) => v + (r[i + 1][k] - v) * f); } const s = D.unit === 'BW' ? 1 : 1 / (mass * 9.80665); return { r: { v: q[1] * s, a: q[2] * s, m: q[3] * s }, l: { v: q[4] * s, a: q[5] * s, m: q[6] * s }, scale: .55, comp: cfg.comp, measured: true }; }
