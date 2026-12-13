// 周期的・単調保存3次エルミート補間（periodic PCHIP, Fritsch–Carlson）
// - キーフレーム値を超えるオーバーシュートが生じない（過伸展の防止に有効）
// - 0% と 100% が C1 連続でつながる
export function makePeriodicSpline(keys, period = 100) {
  const k = keys.map(([t, v]) => [((t % period) + period) % period, v]).sort((a, b) => a[0] - b[0]);
  const n = k.length;
  if (n === 0) return () => 0;
  if (n === 1) return () => k[0][1];
  const t = k.map(e => e[0]);
  const v = k.map(e => e[1]);
  // 区間幅と傾き（周期的）
  const h = new Array(n), d = new Array(n);
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n;
    h[i] = (j === 0 ? t[0] + period : t[j]) - t[i];
    if (h[i] <= 1e-6) h[i] = 1e-6;
    d[i] = (v[j] - v[i]) / h[i];
  }
  const m = new Array(n);
  for (let i = 0; i < n; i++) {
    const p = (i - 1 + n) % n;
    const d0 = d[p], d1 = d[i];
    if (d0 * d1 <= 0) m[i] = 0;
    else {
      const w1 = 2 * h[i] + h[p], w2 = h[i] + 2 * h[p];
      m[i] = (w1 + w2) / (w1 / d0 + w2 / d1);
    }
  }
  return function (x) {
    x = ((x % period) + period) % period;
    // 区間探索
    let i = n - 1;
    for (let q = 0; q < n; q++) { if (t[q] > x) { i = q - 1; break; } }
    if (i < 0) i = n - 1;
    let dx = x - t[i];
    if (dx < 0) dx += period;
    const hi = h[i], s = dx / hi;
    const j = (i + 1) % n;
    const h00 = (1 + 2 * s) * (1 - s) * (1 - s), h10 = s * (1 - s) * (1 - s);
    const h01 = s * s * (3 - 2 * s), h11 = s * s * (s - 1);
    return h00 * v[i] + h10 * hi * m[i] + h01 * v[j] + h11 * hi * m[j];
  };
}

// 3次エルミート（位置・速度で両端を指定）
export function hermite(p0, m0, p1, m1, dt, s) {
  const h00 = (1 + 2 * s) * (1 - s) * (1 - s), h10 = s * (1 - s) * (1 - s);
  const h01 = s * s * (3 - 2 * s), h11 = s * s * (s - 1);
  return h00 * p0 + h10 * dt * m0 + h01 * p1 + h11 * dt * m1;
}

// 区分線形タイムワープ（anchors は 0 から始まり 100 で終わる昇順配列）
export function warp(p, from, to) {
  for (let i = 0; i < from.length - 1; i++) {
    if (p >= from[i] && p <= from[i + 1]) {
      const span = from[i + 1] - from[i];
      const s = span > 1e-9 ? (p - from[i]) / span : 0;
      return to[i] + s * (to[i + 1] - to[i]);
    }
  }
  return p;
}
