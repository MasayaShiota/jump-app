// 数学ユーティリティ（補間・ベル型速度プロファイル・角度）
export const D2R = Math.PI / 180, R2D = 180 / Math.PI;
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const lerp = (a, b, u) => a + (b - a) * u;
export const smooth = u => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); };

// 単調区分3次エルミート補間（PCHIP, Fritsch–Carlson）。端点の傾きは0（静止状態から開始・終了）
export function pchip(keys) {
  const ks = [...keys].sort((a, b) => a[0] - b[0]);
  const x = [], y = [];
  for (const [t, v] of ks) {
    if (x.length && Math.abs(t - x[x.length - 1]) < 1e-9) { y[y.length - 1] = v; continue; }
    x.push(t); y.push(v);
  }
  const n = x.length;
  if (n === 0) return () => 0;
  if (n === 1) return () => y[0];
  const h = [], dl = [];
  for (let i = 0; i < n - 1; i++) { h[i] = x[i + 1] - x[i]; dl[i] = (y[i + 1] - y[i]) / h[i]; }
  const m = new Array(n).fill(0);
  for (let i = 1; i < n - 1; i++) {
    if (dl[i - 1] * dl[i] <= 0) m[i] = 0;
    else {
      const w1 = 2 * h[i] + h[i - 1], w2 = h[i] + 2 * h[i - 1];
      m[i] = (w1 + w2) / (w1 / dl[i - 1] + w2 / dl[i]);
    }
  }
  const f = t => {
    if (t <= x[0]) return y[0];
    if (t >= x[n - 1]) return y[n - 1];
    let lo = 0, hi = n - 1;
    while (hi - lo > 1) { const mid = (lo + hi) >> 1; if (x[mid] > t) hi = mid; else lo = mid; }
    const hh = h[lo], s = (t - x[lo]) / hh, s2 = s * s, s3 = s2 * s;
    return (2 * s3 - 3 * s2 + 1) * y[lo] + (s3 - 2 * s2 + s) * hh * m[lo] + (-2 * s3 + 3 * s2) * y[lo + 1] + (s3 - s2) * hh * m[lo + 1];
  };
  f.keys = x.map((t, i) => [t, y[i]]);
  return f;
}

// ベル型角速度プロファイルの累積角度。
// ts: 開始, tp: ピーク時刻, vp: ピーク角速度[deg/s], amp: 総回転量[deg]
// 立ち上がり sin^2、減衰 cos^2。ピーク角速度・ピーク時刻・総回転量を直接指定できる。
export function bell(ts, tp, vpDegS, amp) {
  let vp = vpDegS / 1000; // deg/ms
  const sign = amp < 0 ? -1 : 1; amp = Math.abs(amp);
  let r = Math.max(2, tp - ts);
  let fall = 2 * amp / vp - r;
  let warn = null;
  if (fall < 4) { fall = 4; vp = 2 * amp / (r + fall); warn = 'peak'; }
  const te = tp + fall, Ar = vp * r / 2;
  const f = t => {
    let a;
    if (t <= ts) a = 0;
    else if (t < tp) { const u = (t - ts) / r; a = vp * r * (u / 2 - Math.sin(Math.PI * u) / (2 * Math.PI)); }
    else if (t < te) { const u = (t - tp) / fall; a = Ar + vp * fall * (u / 2 + Math.sin(Math.PI * u) / (2 * Math.PI)); }
    else a = amp;
    return sign * a;
  };
  f.te = te; f.tp = ts + r; f.vp = vp * 1000; f.warn = warn;
  return f;
}

// 二乗余弦バンプ（ユーザー編集用、C1連続）
export const bump = x => (Math.abs(x) >= 1 ? 0 : Math.cos(Math.PI * x / 2) ** 2);

export const wrap180 = a => { a = ((a + 180) % 360 + 360) % 360 - 180; return a; };
export const fmt = (v, d = 1) => (Number.isFinite(v) ? v.toFixed(d) : '—');
