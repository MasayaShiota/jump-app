// アプリ状態・モデル再計算・履歴・再生。描画と UI から独立。
import { buildMotion, defaultConfig, jointsOf } from './core/motion.js';
import { PARAMS, ALIAS, DOFS } from './core/params.js';
import { sampleAt, showAngle } from './core/metrics.js';
import { shoulderAngles } from './core/solver.js';
import { GRF_DEF } from './view/grf.js';
import { phaseAt } from './core/events.js';
import { Quaternion, Vector3 } from 'three';
const clone = o => JSON.parse(JSON.stringify(o));
export const S = {
  A: defaultConfig(), B: null, t: 0, playing: false, dir: 1, loop: true, speed: .25, total: 0, range: null, step: 1000 / 240, axis: 'ms', edit: 'A', sel: null, dof: null, model: 'body', bodyOpacity: 1,
  view: { id: '3B', ortho: false, follow: false, orbitJoint: false }, cmp: { on: false, mode: 'side', sync: 'FC', opacity: { A: .62, B: .62 } },
  show: { ground: true, grid: true, mound: true, glove: true, joints: false, skeleton: false, throwDir: true }, traj: { width: 3.4, opacity: .95, range: 'past', win: 400, colors: {} },
  ghost: { on: false, mode: 'time', n: 5, step: 60, opacity: .34, kind: 'body', events: ['MKH', 'FC', 'MER', 'BR'] }, grf: { on: false, p: { ...GRF_DEF }, comp: [true, true, false, true], data: null }, graph: { show: { pelvis: true, trunk: true, shoulder: true, elbow: true }, norm: false, wide: false },
};
export const M = { A: buildMotion(S.A), B: null };
const subs = {}; export const on = (e, f) => (subs[e] ||= []).push(f); export const emit = (e, d) => (subs[e] || []).forEach(f => f(d));
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const bc = new Map();
/** パラメータ・キー無しの基準モデル(スライダー絶対値の起点) */
export function baseline(cfg) { const c = { ...cfg, params: {}, keys: [], hand: 'R', name: '' }, k = JSON.stringify(c); if (!bc.has(k)) { if (bc.size > 6) bc.delete(bc.keys().next().value); bc.set(k, buildMotion(clone(c))); } return bc.get(k); }
let raf = 0; const dirty = new Set();
export function rebuild(k = S.edit, now) { dirty.add(k); const go = () => { raf = 0; for (const q of dirty) M[q] = S[q] ? buildMotion(clone(S[q])) : null; dirty.clear(); S.t = clampT(S.t); emit('model'); }; if (now || typeof requestAnimationFrame === "undefined") { if (raf) cancelAnimationFrame(raf); go(); } else if (!raf) raf = requestAnimationFrame(go); }
export const cur = () => S[S.edit] || S.A, curM = () => M[S.edit] || M.A;
export const localT = () => S.edit === 'B' && M.B ? S.t + M.B.events[S.cmp.sync] - M.A.events[S.cmp.sync] : S.t;
export const clampT = t => { const m = M.A; return Math.max(m.t0, Math.min(m.events.FT + 60 < m.t0 + m.n - 1 ? m.t0 + m.n - 1 : m.t0 + m.n - 1, t)); };
export function seek(t) { S.t = clampT(t); emit('time'); }
/* ---- 履歴 ---- */
const H = { u: [], r: [], last: clone({ A: S.A, B: S.B }) };
export function commit() { const n = clone({ A: S.A, B: S.B }); if (same(n, H.last)) return; H.u.push(H.last); if (H.u.length > 100) H.u.shift(); H.r = []; H.last = n; emit('history'); }
function restore(s) { H.last = clone(s); S.A = clone(s.A); S.B = clone(s.B); if (!S.B) { S.edit = 'A'; S.cmp.on = false; } dirty.add('B'); rebuild('A', true); emit('history'); emit('ui'); }
export const undo = () => { if (H.u.length) { H.r.push(H.last); restore(H.u.pop()); } }, redo = () => { if (H.r.length) { H.u.push(H.last); restore(H.r.pop()); } }, hist = () => [H.u.length, H.r.length];
/* ---- パラメータ(絶対値で扱う) ---- */
export function paramInfo(P) {
  const c = cur(), b = baseline(c).metrics, Hh = c.body.height, id = ALIAS[P.id] || P.id, lim = v => typeof v === 'string' ? +v.slice(1) * Hh / 100 : v, m = curM().metrics;
  if (P.id === 'stridePct') { const d = c.params.stride || 0; return { base: b.stridePct, v: b.stridePct + d / Hh * 100, min: P.min, max: P.max, real: m.stridePct }; }
  const base = typeof P.base === 'string' ? b[P.base] : P.base; return { base, v: base + (c.params[id] || 0), min: lim(P.min), max: lim(P.max), real: typeof P.base === 'string' ? m[P.base] : null };
}
export function setParam(P, v) { const c = cur(), i = paramInfo(P); v = Math.max(i.min, Math.min(i.max, v)); let id = ALIAS[P.id] || P.id, d = v - i.base; if (P.id === 'stridePct') { id = 'stride'; d *= c.body.height / 100; } if (Math.abs(d) < 1e-6) delete c.params[id]; else c.params[id] = d; rebuild(); }
export const resetParam = P => { delete cur().params[P.id === 'stridePct' ? 'stride' : ALIAS[P.id] || P.id]; rebuild(); commit(); };
/* ---- 関節角キーフレーム ---- */
export const dofVal = (d, m = curM(), t = localT()) => showAngle(d.ser, sampleAt(m.ang[d.ser], t - m.t0));
export function keyAt(t = localT(), make) { const K = cur().keys; let k = K.find(q => Math.abs(q.t - t) < 4); if (!k && make) { k = { t: Math.round(t), v: {} }; K.push(k); K.sort((a, b) => a.t - b.t); } return k; }
const chOf = id => DOFS.find(d => d.id === id);
export function setDof(d, target, final) {
  const c = cur(), t = localT(), k = keyAt(t, true); target = Math.max(d.min, Math.min(d.max, target)); const T = k.t;
  const step = () => { const m = buildMotion(clone(c)); M[S.edit] = m; const v = dofVal(d, m, T); let e = target - v; if (d.virt) e = ((e + 540) % 360) - 180; if (Math.abs(e) < .25) return false;
    if (d.virt) { const R = d.virt === 'R', P = m.poseAt(T), a = R ? P.armR : P.armL, qi = P.qT.clone().invert(), r = new Quaternion().setFromAxisAngle(new Vector3(1, 0, 0), -e * Math.PI / 180), dl = a.d.clone().applyQuaternion(qi).applyQuaternion(r), bl = a.b.clone().applyQuaternion(qi).applyQuaternion(r), n = shoulderAngles(new Quaternion(), R ? -1 : 1, dl, bl), o = shoulderAngles(P.qT, R ? -1 : 1, a.d, a.b), w = x => ((x + 540) % 360) - 180;
      for (const [id, q] of R ? [['sab', 'abd'], ['sha', 'hab'], ['ser', 'er']] : [['gab', 'abd'], ['gha', 'hab'], ['ger', 'er']]) { const D = chOf(id); k.v[id] = (k.v[id] || 0) + (q === 'abd' ? n[q] - o[q] : w(n[q] - o[q])); void D; } }
    else k.v[d.id] = (k.v[d.id] || 0) + e; return true; };
  let i = 0; while (step() && ++i < (final ? 5 : 1)); M[S.edit] = buildMotion(clone(c)); for (const id in k.v) if (Math.abs(k.v[id]) < .05) delete k.v[id]; if (!Object.keys(k.v).length && !k.fix) c.keys.splice(c.keys.indexOf(k), 1); emit('model');
}
export function resetJoint(j) { const ids = new Set(DOFS.filter(d => d.joint === j).map(d => d.id)); for (const k of cur().keys) for (const id of ids) delete k.v[id]; cur().keys = cur().keys.filter(k => k.fix || Object.keys(k.v).length); rebuild(); commit(); }
export function resetPhase() { const m = curM(), p = phaseAt(m, localT()), a = m.events[p.a], b = m.events[p.b]; cur().keys = cur().keys.filter(k => k.t < a - .5 || k.t > b + .5); rebuild(); commit(); return p; }
export function resetKeys() { cur().keys = []; rebuild(); commit(); }
export function addKey() { const t = Math.round(localT()); if (keyAt(t)) return false; cur().keys.push({ t, v: {}, fix: true }); cur().keys.sort((a, b) => a.t - b.t); rebuild(); commit(); return true; }
export function delKey(k) { const K = cur().keys; K.splice(K.indexOf(k), 1); rebuild(); commit(); }
export function dupKey(k, t) { const K = cur().keys, o = K.findIndex(q => Math.abs(q.t - t) < 4); if (o >= 0) K.splice(o, 1); K.push({ t: Math.round(t), v: { ...k.v }, fix: k.fix }); K.sort((a, b) => a.t - b.t); rebuild(); commit(); }
/* ---- 比較 ---- */
export function makeB(patch = {}, name = '比較モデル') { S.B = clone(S.A); Object.assign(S.B, { name }); for (const k in patch) if (k === 'params') Object.assign(S.B.params, patch.params); else S.B[k] = patch[k]; M.B = buildMotion(clone(S.B)); S.cmp.on = true; commit(); emit('model'); emit('ui'); }
export function closeB() { S.cmp.on = false; S.edit = 'A'; emit('ui'); emit('model'); }
/* ---- 再生 ---- */
let hold = 0; export function span() { const m = M.A; return S.range || [m.t0, m.t0 + m.n - 1]; }
export const rate = () => S.total ? (span()[1] - span()[0]) / (S.total * 1000) : S.speed;
export function tick(dt) { if (!S.playing) return; if (hold > 0) { hold -= dt; if (hold <= 0) S.t = S.dir > 0 ? span()[0] : span()[1]; return; } const [a, b] = span(); if (S.t < a || S.t > b) S.t = S.dir > 0 ? a : b; S.t += dt * rate() * S.dir; if (S.dir > 0 ? S.t >= b : S.t <= a) { S.t = S.dir > 0 ? b : a; if (S.loop) hold = 450; else { S.playing = false; emit('play'); } } emit('time'); }
export function play(v = !S.playing) { S.playing = v; hold = 0; const [a, b] = span(); if (v && S.dir > 0 && S.t >= b - 1) S.t = a; if (v && S.dir < 0 && S.t <= a + 1) S.t = b; emit('play'); }
export function stepFrame(n) { play(false); seek(S.t + n * S.step); }
export function jumpEvent(n) { play(false); const E = Object.values(M.A.events).sort((a, b) => a - b); seek(n > 0 ? E.find(e => e > S.t + .6) ?? E.at(-1) : E.filter(e => e < S.t - .6).at(-1) ?? E[0]); }
export function resetAll() { S.A = defaultConfig(); S.B = null; S.cmp.on = false; S.edit = 'A'; S.range = null; S.sel = S.dof = null; M.B = null; rebuild('A', true); commit(); emit('ui'); }
export function loadState(o) {
  if (!o || typeof o !== 'object' || o.app !== 'PITCHING BIOMECHANICS 3D' || !o.A) throw new Error('このアプリの設定ファイルではありません'); const fix = c => { const d = defaultConfig(), r = { ...d }; for (const k of ['hand', 'style', 'slot', 'mound', 'name', 'keyRange']) if (c[k] !== undefined) r[k] = c[k]; if (!['R', 'L'].includes(r.hand) || !['set', 'windup', 'quick'].includes(r.style) || !['overhand', 'threequarter', 'sidearm', 'underhand'].includes(r.slot)) throw new Error('設定値が不正です'); r.name = String(r.name).slice(0, 60); for (const k in d.body) if (Number.isFinite(c.body?.[k])) r.body[k] = c.body[k]; r.params = {}; for (const P of PARAMS) if (Number.isFinite(c.params?.[P.id])) r.params[P.id] = c.params[P.id]; r.keys = (c.keys || []).filter(k => Number.isFinite(k.t)).map(k => ({ t: k.t, v: Object.fromEntries(Object.entries(k.v || {}).filter(([i, v]) => chOf(i) && Number.isFinite(v))), fix: !!k.fix })); return r; };
  S.A = fix(o.A); S.B = o.B ? fix(o.B) : null; if (o.grf?.p) for (const k in S.grf.p) if (Number.isFinite(o.grf.p[k])) S.grf.p[k] = o.grf.p[k]; if (!S.B) { S.cmp.on = false; S.edit = 'A'; } dirty.add('B'); rebuild('A', true); commit(); emit('ui');
}
export const saveState = () => ({ app: 'PITCHING BIOMECHANICS 3D', version: 1, A: S.A, B: S.B, grf: { p: S.grf.p } });
export { jointsOf };
if (typeof window !== 'undefined') window.__pb = { S, M, seek, play, rebuild, makeB, setDof, setParam, commit, undo, redo, emit };
