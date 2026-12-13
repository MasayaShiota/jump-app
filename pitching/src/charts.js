// キネマティックシークエンス（角速度時系列）グラフ
export const KS_SERIES = [
  { key: 'pelvis', jp: '骨盤回旋', color: '#1E3A8A' },
  { key: 'trunk', jp: '胸郭回旋', color: '#0EA5E9' },
  { key: 'elbowExt', jp: '肘伸展', color: '#E8A21A' },
  { key: 'ir', jp: '肩内旋', color: '#D9534F' },
];

export function drawKS(canvas, res, { t, mode = 'ms', range = 'focus', resB = null, offB = 0, visible = {} } = {}) {
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const W = canvas.clientWidth, H = canvas.clientHeight;
  if (!W || !H) return null;
  canvas.width = W * dpr; canvas.height = H * dpr;
  const ctx = canvas.getContext('2d'); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, W, H);
  const pad = { l: 52, r: 12, t: 12, b: 30 };
  const tBR = res.M.tBR;
  const x0 = range === 'focus' ? -250 : res.t0, x1 = range === 'focus' ? tBR + 150 : res.t1;
  let ymax = 0;
  for (const s of KS_SERIES) if (visible[s.key] !== false) for (let i = res.idx(x0); i <= res.idx(x1); i++) ymax = Math.max(ymax, res.vel[s.key][i]);
  ymax = Math.ceil(ymax / 1000) * 1000 || 1000;
  const ymin = -1000;
  const X = tt => pad.l + (tt - x0) / (x1 - x0) * (W - pad.l - pad.r);
  const Yp = v => pad.t + (1 - (v - ymin) / (ymax - ymin)) * (H - pad.t - pad.b);
  ctx.font = '11px Inter, "Noto Sans JP", sans-serif';
  ctx.strokeStyle = '#E2E8F0'; ctx.fillStyle = '#64748B'; ctx.lineWidth = 1;
  for (let v = 0; v <= ymax; v += ymax > 4000 ? 2000 : 1000) { ctx.beginPath(); ctx.moveTo(pad.l, Yp(v)); ctx.lineTo(W - pad.r, Yp(v)); ctx.stroke(); ctx.textAlign = 'right'; ctx.fillText(v.toLocaleString(), pad.l - 6, Yp(v) + 4); }
  ctx.save(); ctx.translate(12, H / 2); ctx.rotate(-Math.PI / 2); ctx.textAlign = 'center'; ctx.fillText('角速度 [deg/s]', 0, 0); ctx.restore();
  const conv = tt => mode === 'pct' ? (tt / tBR * 100) : tt;
  const step = mode === 'pct' ? (range === 'focus' ? 50 : 200) : (range === 'focus' ? 50 : 250);
  ctx.textAlign = 'center';
  const c0 = conv(x0), c1 = conv(x1);
  for (let c = Math.ceil(c0 / step) * step; c <= c1; c += step) {
    const tt = mode === 'pct' ? c / 100 * tBR : c;
    ctx.beginPath(); ctx.moveTo(X(tt), H - pad.b); ctx.lineTo(X(tt), H - pad.b + 4); ctx.stroke();
    ctx.fillText(mode === 'pct' ? c + '%' : c + '', X(tt), H - pad.b + 16);
  }
  ctx.fillText(mode === 'pct' ? '正規化時間（FC=0%, BR=100%）' : '時間 [ms]（FC=0）', (pad.l + W) / 2, H - 2);
  // FC / BR 補助線
  for (const [tt, lab] of [[0, 'FC'], [tBR, 'BR'], [res.ev.mer, 'MER']]) {
    ctx.strokeStyle = '#CBD5E1'; ctx.setLineDash([3, 3]); ctx.beginPath(); ctx.moveTo(X(tt), pad.t); ctx.lineTo(X(tt), H - pad.b); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle = '#94A3B8'; ctx.fillText(lab, X(tt), pad.t + 9);
  }
  ctx.strokeStyle = '#CBD5E1'; ctx.beginPath(); ctx.moveTo(pad.l, Yp(0)); ctx.lineTo(W - pad.r, Yp(0)); ctx.stroke();
  const plot = (r, off, dashed) => {
    for (const s of KS_SERIES) {
      if (visible[s.key] === false) continue;
      ctx.strokeStyle = s.color; ctx.lineWidth = dashed ? 1.5 : 2.2; ctx.setLineDash(dashed ? [5, 4] : []);
      ctx.beginPath(); let first = true;
      for (let i = 0; i < r.n; i++) { const tt = r.times[i] - off; if (tt < x0 || tt > x1) continue; const px = X(tt), py = Yp(r.vel[s.key][i]); if (first) { ctx.moveTo(px, py); first = false; } else ctx.lineTo(px, py); }
      ctx.stroke(); ctx.setLineDash([]);
      const pk = r.peaks[s.key]; const px = X(pk.t - off), py = Yp(pk.v);
      ctx.fillStyle = dashed ? '#fff' : s.color; ctx.strokeStyle = s.color; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(px, py, 4.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
  };
  if (resB) plot(resB, offB, true);
  plot(res, 0, false);
  // 現在時刻
  ctx.strokeStyle = '#07152E'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(X(t), pad.t); ctx.lineTo(X(t), H - pad.b); ctx.stroke();
  return { toTime: px => x0 + (px - pad.l) / (W - pad.l - pad.r) * (x1 - x0) };
}
