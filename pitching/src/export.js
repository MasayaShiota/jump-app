// 出力：ファイル保存、GIFエンコーダ、ZIP（無圧縮）
let dlNS;
export async function getDownloads() {
  if (dlNS !== undefined) return dlNS;
  try { dlNS = window.claude && typeof window.claude.use === 'function' ? await Promise.race([window.claude.use('downloads'), new Promise(r => setTimeout(() => r(null), 4000))]) : null; } catch { dlNS = null; }
  return dlNS;
}
// Claudeアーティファクト内では downloads 機能、通常のブラウザでは <a download>
export async function saveFile(name, data, mime = 'application/octet-stream') {
  const ns = await getDownloads();
  if (ns) {
    try { const blob = data instanceof Blob ? data : new Blob([data], { type: mime }); await ns.save({ filename: name, data: blob }); return 'saved'; }
    catch (e) { return e && e.code ? e.code : 'error'; }
  }
  const blob = data instanceof Blob ? data : new Blob([data], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a'); a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
  return 'saved';
}

// ---- GIF89a ----
export function encodeGIF(frames, w, h, delayCs = 7) {
  // パレット：5bit量子化ヒストグラムの上位256色
  const hist = new Map();
  for (const f of frames) { const d = f.data; for (let i = 0; i < d.length; i += 16) { const k = ((d[i] >> 3) << 10) | ((d[i + 1] >> 3) << 5) | (d[i + 2] >> 3); hist.set(k, (hist.get(k) || 0) + 1); } }
  const top = [...hist.entries()].sort((a, b) => b[1] - a[1]).slice(0, 256).map(e => e[0]);
  while (top.length < 256) top.push(0);
  const pal = top.map(k => [((k >> 10) & 31) * 8 + 4, ((k >> 5) & 31) * 8 + 4, (k & 31) * 8 + 4]);
  const cache = new Int16Array(32768).fill(-1);
  const nearest = k => {
    if (cache[k] >= 0) return cache[k];
    const r = ((k >> 10) & 31) * 8 + 4, g = ((k >> 5) & 31) * 8 + 4, b = (k & 31) * 8 + 4;
    let bi = 0, bd = 1e9;
    for (let i = 0; i < 256; i++) { const p = pal[i]; const d = (p[0] - r) ** 2 * 2 + (p[1] - g) ** 2 * 4 + (p[2] - b) ** 2 * 3; if (d < bd) { bd = d; bi = i; } }
    cache[k] = bi; return bi;
  };
  const out = [];
  const w8 = v => out.push(v & 255), w16 = v => { out.push(v & 255, (v >> 8) & 255); }, ws = s => { for (const c of s) out.push(c.charCodeAt(0)); };
  ws('GIF89a'); w16(w); w16(h); w8(0xf7); w8(0); w8(0);
  for (const p of pal) out.push(p[0], p[1], p[2]);
  w8(0x21); w8(0xff); w8(11); ws('NETSCAPE2.0'); w8(3); w8(1); w16(0); w8(0);
  for (const f of frames) {
    w8(0x21); w8(0xf9); w8(4); w8(0); w16(delayCs); w8(0); w8(0);
    w8(0x2c); w16(0); w16(0); w16(w); w16(h); w8(0);
    const d = f.data, idx = new Uint8Array(w * h);
    for (let i = 0, j = 0; j < idx.length; i += 4, j++) idx[j] = nearest(((d[i] >> 3) << 10) | ((d[i + 1] >> 3) << 5) | (d[i + 2] >> 3));
    const lz = lzw(idx, 8);
    w8(8);
    for (let i = 0; i < lz.length; i += 255) { const n = Math.min(255, lz.length - i); w8(n); for (let k = 0; k < n; k++) out.push(lz[i + k]); }
    w8(0);
  }
  w8(0x3b);
  return new Uint8Array(out);
}
function lzw(ind, min) {
  const clear = 1 << min, eoi = clear + 1;
  let size = min + 1, next = eoi + 1, dict = new Map();
  const out = []; let cur = 0, bits = 0;
  const write = c => { cur |= c << bits; bits += size; while (bits >= 8) { out.push(cur & 255); cur >>>= 8; bits -= 8; } };
  write(clear);
  let prefix = ind[0];
  for (let i = 1; i < ind.length; i++) {
    const k = ind[i], key = (prefix << 8) | k;
    const hit = dict.get(key);
    if (hit !== undefined) { prefix = hit; continue; }
    write(prefix);
    if (next === 4096) { write(clear); dict = new Map(); size = min + 1; next = eoi + 1; }
    else { if (next >= (1 << size)) size++; dict.set(key, next++); }
    prefix = k;
  }
  write(prefix); write(eoi);
  if (bits > 0) out.push(cur & 255);
  return out;
}

// ---- ZIP（無圧縮） ----
const CRC = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
const crc32 = d => { let c = 0xffffffff; for (let i = 0; i < d.length; i++) c = CRC[(c ^ d[i]) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
export function makeZip(files) {
  const enc = new TextEncoder(), parts = [], central = [];
  let off = 0;
  for (const f of files) {
    const name = enc.encode(f.name), data = f.data, crc = crc32(data);
    const h = new DataView(new ArrayBuffer(30));
    h.setUint32(0, 0x04034b50, true); h.setUint16(4, 20, true); h.setUint16(6, 0x0800, true); h.setUint16(8, 0, true);
    h.setUint32(14, crc, true); h.setUint32(18, data.length, true); h.setUint32(22, data.length, true); h.setUint16(26, name.length, true);
    parts.push(new Uint8Array(h.buffer), name, data);
    const c = new DataView(new ArrayBuffer(46));
    c.setUint32(0, 0x02014b50, true); c.setUint16(4, 20, true); c.setUint16(6, 20, true); c.setUint16(8, 0x0800, true);
    c.setUint32(16, crc, true); c.setUint32(20, data.length, true); c.setUint32(24, data.length, true); c.setUint16(28, name.length, true); c.setUint32(42, off, true);
    central.push(new Uint8Array(c.buffer), name);
    off += 30 + name.length + data.length;
  }
  const csize = central.reduce((s, a) => s + a.length, 0);
  const e = new DataView(new ArrayBuffer(22));
  e.setUint32(0, 0x06054b50, true); e.setUint16(8, files.length, true); e.setUint16(10, files.length, true); e.setUint32(12, csize, true); e.setUint32(16, off, true);
  return new Blob([...parts, ...central, new Uint8Array(e.buffer)], { type: 'application/zip' });
}
export const toCSV = rows => rows.map(r => r.map(v => (typeof v === 'number' ? (Number.isFinite(v) ? +v.toFixed(4) : '') : /[",\n]/.test(String(v)) ? '"' + String(v).replace(/"/g, '""') + '"' : v)).join(',')).join('\n');
