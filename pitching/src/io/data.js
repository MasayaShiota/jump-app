// CSV / JSON / 将来のモーションキャプチャ入力
import { sampleAt, showAngle } from '../core/metrics.js';
import { EVENT_DEFS } from '../core/events.js';
import { JOINTS, SERIES, vecAt } from '../core/motion.js';
export const JN = { pelvis: 'pelvis', l5: 'l5s1', thx: 't12l1', c7: 'c7', head: 'head', headTop: 'head_top', shR: 'throw_shoulder', elR: 'throw_elbow', wrR: 'throw_wrist', haR: 'throw_hand', shL: 'glove_shoulder', elL: 'glove_elbow', wrL: 'glove_wrist', haL: 'glove_hand', hipR: 'pivot_hip', knR: 'pivot_knee', anR: 'pivot_ankle', heR: 'pivot_heel', toR: 'pivot_toe', hipL: 'stride_hip', knL: 'stride_knee', anL: 'stride_ankle', heL: 'stride_heel', toL: 'stride_toe', ball: 'ball', com: 'com' };
export const ANG = { pelRot: 'pelvis_rot', pelFwd: 'pelvis_ant_tilt', pelLat: 'pelvis_lat_tilt', trRot: 'trunk_rot', trFwd: 'trunk_fwd_tilt', trLat: 'trunk_lat_tilt', sep: 'hip_shoulder_sep', shAbd: 'shoulder_abd', shHab: 'shoulder_horiz_abd', shER: 'shoulder_ext_rot', shFlex: 'shoulder_flex', elb: 'elbow_flex', pro: 'forearm_pron', wf: 'wrist_flex', wu: 'wrist_ulnar', sPro: 'scapula_protraction', sUp: 'scapula_upward_rot', sPost: 'scapula_post_tilt', glAbd: 'glove_shoulder_abd', glHab: 'glove_shoulder_horiz_abd', glER: 'glove_shoulder_ext_rot', glElb: 'glove_elbow_flex', glFlex: 'glove_shoulder_flex', rHipF: 'pivot_hip_flex', rHipA: 'pivot_hip_abd', rHipR: 'pivot_hip_ext_rot', rKnee: 'pivot_knee_flex', rAnk: 'pivot_ankle_dorsi', rFoot: 'pivot_foot_dir', lHipF: 'stride_hip_flex', lHipA: 'stride_hip_abd', lHipR: 'stride_hip_ext_rot', lKnee: 'stride_knee_flex', lAnk: 'stride_ankle_dorsi', lFoot: 'stride_foot_dir' };
const pct = (m, t) => [(t - m.t0) / (m.events.FT - m.t0) * 100, (t - m.events.FC) / (m.events.BR - m.events.FC) * 100];
const phase = (m, t) => { const E = m.events; return t < E.MKH ? 'WU' : t < E.FC ? 'ST' : t < E.MER ? 'AC' : t < E.BR ? 'AA' : t < E.MIR ? 'AD' : 'FT'; };
export function metaLines(m, hz, unit) { const c = m.cfg; return ['PITCHING BIOMECHANICS 3D / educational synthetic model (not measured data)', `model=${c.name}; hand=${c.hand}; style=${c.style}; slot=${c.slot}; mound=${c.mound ? 1 : 0}; height_cm=${c.body.height}; mass_kg=${c.body.mass}`, 'coordinate: X=toward home plate, Y=vertical up, Z=toward third base; origin=center of the front edge of the pitching rubber (rubber top); right-handed', `time: ms, 0=stride foot contact (FC); sampling=${hz} Hz (internal 1000 Hz)`, `unit: ${unit}`].map(l => '# ' + l); }
/** kind: angles | velocities | coords | events */
export function toCsv(m, kind, { hz = 1000, meta = true } = {}) {
  const f = (v, d = 4) => Number.isFinite(v) ? String(+v.toFixed(d)) : '', L = meta ? metaLines(m, hz, { angles: 'deg', velocities: 'deg/s', coords: 'm', events: 'ms / %' }[kind]) : [], E = m.events;
  if (kind === 'events') { L.push('event,name_ja,name_en,time_ms_from_start,time_ms_from_fc,cycle_pct,fc_br_pct'); for (const e of EVENT_DEFS) { const t = E[e.id], [a, b] = pct(m, t); L.push([e.id, e.ja, e.en, f(t - m.t0, 2), f(t - E.FC, 2), f(a, 2), f(b, 2)].join(',')); } return L.join('\r\n') + '\r\n'; }
  const dt = 1000 / hz, z = m.cfg.hand === 'L' ? -1 : 1, head = ['time_ms', 'cycle_pct', 'fc_br_pct', 'phase'], cols = kind === 'coords' ? JOINTS : Object.keys(SERIES);
  for (const c of cols) if (kind === 'coords') head.push(...['x', 'y', 'z'].map(a => `${JN[c]}_${a}_m`)); else head.push(ANG[c] + (kind === 'angles' ? '_deg' : '_vel_dps')); L.push(head.join(','));
  for (let i = 0; i * dt <= m.n - 1 + 1e-6; i++) { const x = Math.min(m.n - 1, i * dt), t = m.t0 + x, [a, b] = pct(m, t), r = [f(t - E.FC, 3), f(a, 3), f(b, 3), phase(m, t)]; for (const c of cols) if (kind === 'coords') { const v = vecAt(m.J[c], x); r.push(f(v.x, 5), f(v.y, 5), f(v.z * z, 5)); } else r.push(f(kind === 'angles' ? showAngle(c, sampleAt(m.ang[c], x)) : sampleAt(m.vel[c], x), 3)); L.push(r.join(',')); }
  return L.join('\r\n') + '\r\n';
}
/** 将来のモーキャプ入力口: 本アプリの coords CSV と同じ列名の時系列 → {time[], joints:{id:Float32Array}}。C3D等は同じ形へ変換するアダプタを追加する。 */
export function parseJointCsv(txt) {
  const rows = txt.replace(/^\uFEFF/, '').split(/\r?\n/).filter(l => l && !l.startsWith('#')), h = rows[0].split(','), ti = h.indexOf('time_ms'); if (ti < 0) throw new Error('time_ms 列がありません'); const time = [], joints = {}, n = rows.length - 1;
  for (const id in JN) { const k = h.indexOf(JN[id] + '_x_m'); if (k >= 0) joints[id] = { k, a: new Float32Array(n * 3) }; } rows.slice(1).forEach((r, i) => { const c = r.split(','); time.push(+c[ti]); for (const id in joints) for (let d = 0; d < 3; d++) joints[id].a[i * 3 + d] = +c[joints[id].k + d]; });
  return { time, joints: Object.fromEntries(Object.entries(joints).map(([k, v]) => [k, v.a])) };
}
const SAVE_ERR = { rate_limited: '保存の確認が続いています。少し待ってからやり直してください', too_large: 'ファイルが大きすぎます。解像度か区間を小さくしてください', host_unavailable: 'このアプリでは保存できません。ブラウザかPCで開いてください' };
/** 保存できたら true、利用者が取り消したら false。それ以外は例外。 */
export async function download(name, data, type = 'text/csv;charset=utf-8') {
  const b = data instanceof Blob ? data : new Blob(type.startsWith('text/csv') ? ['\uFEFF', data] : [data], { type });
  if (globalThis.claude?.use) {
    const d = await globalThis.claude.use('downloads'); if (!d) throw new Error('この画面ではファイルを保存できません。Claudeにログインして開いてください');
    try { await d.save({ filename: name, data: b }); return true; } catch (e) { if (e?.code === 'declined') return false; throw new Error(SAVE_ERR[e?.code] || 'ファイルを保存できませんでした', { cause: e }); }
  }
  const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 8000); return true;
}
/** 無圧縮 ZIP */
export function zip(files) {
  const T = zip.t ||= Uint32Array.from({ length: 256 }, (_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; return c >>> 0; }), crc = u => { let c = ~0; for (const b of u) c = T[(c ^ b) & 255] ^ (c >>> 8); return ~c >>> 0; }, out = [], cd = []; let off = 0; const en = new TextEncoder();
  for (const { name, data } of files) { const nm = en.encode(name), c = crc(data), h = new DataView(new ArrayBuffer(30)); h.setUint32(0, 0x04034b50, true); h.setUint16(4, 20, true); h.setUint16(6, 0x800, true); h.setUint32(14, c, true); h.setUint32(18, data.length, true); h.setUint32(22, data.length, true); h.setUint16(26, nm.length, true); out.push(new Uint8Array(h.buffer), nm, data); const d = new DataView(new ArrayBuffer(46)); d.setUint32(0, 0x02014b50, true); d.setUint16(4, 20, true); d.setUint16(6, 20, true); d.setUint16(8, 0x800, true); d.setUint32(16, c, true); d.setUint32(20, data.length, true); d.setUint32(24, data.length, true); d.setUint16(28, nm.length, true); d.setUint32(42, off, true); cd.push(new Uint8Array(d.buffer), nm); off += 30 + nm.length + data.length; }
  const cs = cd.reduce((a, b) => a + b.length, 0), e = new DataView(new ArrayBuffer(22)); e.setUint32(0, 0x06054b50, true); e.setUint16(8, files.length, true); e.setUint16(10, files.length, true); e.setUint32(12, cs, true); e.setUint32(16, off, true); return new Blob([...out, ...cd, new Uint8Array(e.buffer)], { type: 'application/zip' });
}
