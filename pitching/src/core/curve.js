// 曲線生成: 非等間隔 PCHIP(単調・オーバーシュート無し) + 時間適応ガウス平滑化(C∞相当)
// 内部計算は 1000 Hz。

export const FS = 1000; // Hz

/** knots: [[t(ms), value, slope?(value/ms)], ...] → 指定グリッドの Float64Array */
export function samplePchip(knots, t0, n) {
  const m = knots.length, out = new Float64Array(n);
  if (m === 1) return out.fill(knots[0][1]);
  const h = [], d = [], s = new Array(m).fill(0);
  for (let i = 0; i < m - 1; i++) { h[i] = knots[i + 1][0] - knots[i][0]; d[i] = (knots[i + 1][1] - knots[i][1]) / h[i]; }
  for (let i = 1; i < m - 1; i++) {
    if (d[i - 1] * d[i] > 0) { const a = 2 * h[i] + h[i - 1], b = h[i] + 2 * h[i - 1]; s[i] = (a + b) / (a / d[i - 1] + b / d[i]); }
  }
  for (let i = 0; i < m; i++) if (knots[i][2] !== undefined) s[i] = knots[i][2];
  let k = 0;
  for (let j = 0; j < n; j++) {
    const t = t0 + j * 1000 / FS;
    if (t <= knots[0][0]) { out[j] = knots[0][1]; continue; }
    if (t >= knots[m - 1][0]) { out[j] = knots[m - 1][1]; continue; }
    while (t > knots[k + 1][0]) k++;
    const u = (t - knots[k][0]) / h[k], u2 = u * u, u3 = u2 * u;
    out[j] = knots[k][1] * (2 * u3 - 3 * u2 + 1) + h[k] * s[k] * (u3 - 2 * u2 + u) + knots[k + 1][1] * (3 * u2 - 2 * u3) + h[k] * s[k + 1] * (u3 - u2);
  }
  return out;
}

const sstep = (a, b, x) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
export { sstep as smoothstep };

/** 局面に応じた平滑化幅 σ(ms)。準備局面は緩やかに、FC〜MIR は鋭く。 */
export function sigmaAt(t, fast = 5) {
  const a = 1 - sstep(-170, -20, t), b = sstep(190, 420, t);
  return fast + (30 - fast) * Math.max(a, b);
}

export function smooth(src, t0, fast) {
  const n = src.length, out = new Float64Array(n);
  for (let j = 0; j < n; j++) {
    const sg = sigmaAt(t0 + j, fast), R = Math.ceil(3 * sg); let w = 0, v = 0;
    for (let r = -R; r <= R; r++) {
      const g = Math.exp(-0.5 * (r / sg) ** 2), i = Math.min(n - 1, Math.max(0, j + r));
      w += g; v += g * src[i];
    }
    out[j] = v / w;
  }
  return out;
}

/** 非対称ガウス型の隆起。中心で 1、wl/wr は半値幅相当 */
export function bump(t, c, wl, wr) { const x = (t - c) / (t < c ? wl : wr); return Math.exp(-Math.LN2 * x * x); }
/** 台形プラトー窓: a→b で 0→1, c→d で 1→0 */
export function plateau(t, a, b, c, d) { return sstep(a, b, t) * (1 - sstep(c, d, t)); }

export function lerpAt(arr, x) {
  if (x <= 0) return arr[0]; const n = arr.length - 1; if (x >= n) return arr[n];
  const i = x | 0; return arr[i] + (arr[i + 1] - arr[i]) * (x - i);
}
/** 中心差分(4次精度) 入力単位/秒 */
export function derivative(a) {
  const n = a.length, o = new Float64Array(n);
  for (let i = 0; i < n; i++) {
    if (i >= 2 && i < n - 2) o[i] = (a[i - 2] - 8 * a[i - 1] + 8 * a[i + 1] - a[i + 2]) / 12 * FS;
    else { const p = Math.max(0, i - 1), q = Math.min(n - 1, i + 1); o[i] = (a[q] - a[p]) / (q - p) * FS; }
  }
  return o;
}
