// 画像・連番・GIF・動画出力。画面とは独立したレンダラで1コマずつ描くため、再生の処理落ちの影響を受けない。
import { GIFEncoder, quantize, applyPalette } from 'gifenc';
import { Muxer as Mp4, ArrayBufferTarget as MT } from 'mp4-muxer';
import { Muxer as Webm, ArrayBufferTarget as WT } from 'webm-muxer';
import { S, M } from '../app.js';
import { zip } from './data.js';
const CK = { v: 0 }; export const cancel = () => { CK.v++; };
const blobOf = c => new Promise((r, j) => c.toBlob(b => b ? r(b) : j(new Error('画像を生成できませんでした')), 'image/png'));
/** 出力内容 → 一時的な表示状態 */
function withContent(o, f) {
  const keep = { show: S.show, model: S.model, ghost: S.ghost, sel: S.sel, dof: S.dof, cmp: S.cmp, grf: S.grf }; const sh = { ...S.show }; const lines = ['joints', 'com', 'shLine', 'hipLine', 'trunkAxis', 'vertical', 'horizontal', 'contact', 'axis'], paths = Object.keys(sh).filter(k => k.endsWith('Path')); sh.throwDir = sh.throwDir && o.lines && o.field;
  if (!o.lines) { for (const k of lines) sh[k] = false; sh.skeleton = false; } if (!o.angles) { sh.arcs = false; S.sel = S.dof = null; } else if (!S.sel) sh.arcs = true; if (!o.paths) for (const k of paths) sh[k] = false; else if (!paths.some(k => sh[k])) sh.wrPath = sh.ballPath = sh.elPath = true;
  S.show = sh; S.model = o.model; S.ghost = { ...S.ghost, on: o.ghost }; S.cmp = { ...S.cmp, on: o.compare && !!M.B }; S.grf = { ...S.grf, on: S.grf.on && o.lines }; const back = () => Object.assign(S, keep); let r; try { r = f(); } catch (e) { back(); throw e; } return r instanceof Promise ? r.finally(back) : (back(), r);
}
export function renderStill(off, o, t, cv) { cv ||= document.createElement('canvas'); if (cv.width !== o.W || cv.height !== o.H) { cv.width = o.W; cv.height = o.H; } withContent(o, () => off.render(cv.getContext('2d', { willReadFrequently: o.read }), { ...o, t, overlay: true, guides: o.lines || o.paths || o.angles, events: o.names, angles: o.angles || o.lines })); return cv; }
export async function exportPng(off, o) { return blobOf(renderStill(off, o, S.t)); }
export async function exportSeq(off, o, times, prog) { const me = ++CK.v, cv = document.createElement('canvas'), F = []; for (let i = 0; i < times.length; i++) { renderStill(off, o, times[i], cv); F.push({ name: `frame_${String(i + 1).padStart(4, '0')}_${Math.round(times[i] - M.A.events.FC)}ms.png`, data: new Uint8Array(await (await blobOf(cv)).arrayBuffer()) }); prog((i + 1) / times.length); await 0; if (CK.v !== me) return null; } return zip(F); }
export function frameTimes(o) { const [a, b] = o.range, n = Math.max(2, Math.round((b - a) / 1000 / o.rate * o.fps) + 1); return Array.from({ length: n }, (_, i) => a + (b - a) * i / (n - 1)); }
export async function exportGif(off, o, prog) {
  const me = ++CK.v, k = Math.min(1, 960 / Math.max(o.W, o.H)), q = { ...o, W: Math.round(o.W * k), H: Math.round(o.H * k), bg: o.bg || '#ffffff', read: true }, T = frameTimes({ ...o, fps: Math.min(o.fps, 25) }), g = GIFEncoder(), cv = document.createElement('canvas'), dl = Math.round(1000 / Math.min(o.fps, 25) / 10) * 10; let pal;
  for (let i = 0; i < T.length; i++) { renderStill(off, q, T[i], cv); const d = cv.getContext('2d').getImageData(0, 0, q.W, q.H).data; if (!pal || i % 12 === 0) pal = quantize(d, 256); g.writeFrame(applyPalette(d, pal), q.W, q.H, { palette: pal, delay: dl }); prog((i + 1) / T.length); await new Promise(r => setTimeout(r)); if (CK.v !== me) return null; } g.finish(); return new Blob([g.bytes()], { type: 'image/gif' });
}
const CODECS = { mp4: [['avc1.640033', 'avc'], ['avc1.4d0033', 'avc'], ['avc1.42e033', 'avc'], ['avc1.42001f', 'avc'], ['vp09.00.51.08', 'vp9']], webm: [['vp09.00.51.08', 'V_VP9'], ['vp8', 'V_VP8']] };
export async function videoSupport(fmt, W, H, fps) { if (!('VideoEncoder' in window)) return null; for (const [codec, mux] of CODECS[fmt]) { try { const c = { codec, width: W, height: H, bitrate: Math.min(6e7, W * H * fps * .14), framerate: fps }; const r = await VideoEncoder.isConfigSupported(c); if (r.supported) return { c, mux }; } catch { /* 次の候補 */ } } return null; }
export async function exportVideo(off, o, fmt, prog) {
  const me = ++CK.v, W = o.W & ~1, H = o.H & ~1, sup = await videoSupport(fmt, W, H, o.fps); if (!sup) throw new Error(`このブラウザは ${fmt.toUpperCase()} の書き出し(WebCodecs)に対応していません。別形式または GIF・連続静止画をお使いください`);
  const mp4 = fmt === 'mp4', target = mp4 ? new MT() : new WT(), mux = mp4 ? new Mp4({ target, video: { codec: sup.mux, width: W, height: H }, fastStart: 'in-memory' }) : new Webm({ target, video: { codec: sup.mux, width: W, height: H, frameRate: o.fps } }); let err; const enc = new VideoEncoder({ output: (c, m) => mux.addVideoChunk(c, m), error: e => { err = e; } }); enc.configure(sup.c);
  const T = frameTimes(o), cv = document.createElement('canvas'), q = { ...o, W, H, bg: o.bg || '#ffffff' }; for (let i = 0; i < T.length; i++) { renderStill(off, q, T[i], cv); const f = new VideoFrame(cv, { timestamp: Math.round(i * 1e6 / o.fps), duration: Math.round(1e6 / o.fps) }); enc.encode(f, { keyFrame: i % (o.fps * 2) === 0 }); f.close(); while (enc.encodeQueueSize > 4) await new Promise(r => setTimeout(r, 4)); prog((i + 1) / T.length); if (i % 3 === 0) await new Promise(r => setTimeout(r)); if (err) throw err; if (CK.v !== me) { enc.close(); return null; } }
  await enc.flush(); enc.close(); mux.finalize(); return { blob: new Blob([target.buffer], { type: `video/${fmt}` }), codec: sup.c.codec };
}
