// ビューア: シーン・カメラ・2モデル・残像・補助線・2Dオーバーレイ。UI には依存しない。
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { Actor, handState } from './actor.js';
import { Field, setupLight, makeEnv } from './stage.js';
import { Guides, jointPos } from './guides.js';
import { drawGraph, FONT } from './graph.js';
import { jointsOf } from '../core/motion.js';
import { grfAt } from './grf.js';
import { phaseAt, EVENT_DEFS } from '../core/events.js';
import { DOFS } from '../core/params.js';
const V = THREE.Vector3;
export const VIEWS = [['1B', '一塁側', '1B side'], ['3B', '三塁側', '3B side'], ['home', '捕手側', 'Catcher'], ['2B', '二塁側', '2B side'], ['top', '真上', 'Top'], ['arm', '投球腕側', 'Throwing arm'], ['glove', 'グラブ側', 'Glove side'], ['front', '斜め前方', 'Front oblique'], ['back', '斜め後方', 'Rear oblique']];
const dirOf = (id, mir) => { const s = mir ? -1 : 1, q = { '1B': [0, .05, -1], '3B': [0, .05, 1], home: [1, .07, 0], '2B': [-1, .13, 0], top: [0, 1, .0012], arm: [0, .05, s], glove: [0, .05, -s], front: [.72, .20, .72 * s], back: [-.72, .28, -.72 * s] }[id]; return new V(...q).normalize(); };
export function newRenderer(canvas, alpha = true) { const r = new THREE.WebGLRenderer({ canvas, antialias: true, alpha, preserveDrawingBuffer: !canvas.isConnected }); r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap; r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.0; r.setClearColor(0, 0); return r; }

export class Viewer {
  constructor(canvas, overlay, S, M) {
    this.S = S; this.M = M; this.canvas = canvas; this.overlay = overlay; this.r = newRenderer(canvas); this.scene = new THREE.Scene(); this.lights = setupLight(this.scene); this.env = makeEnv(this.r); this.field = new Field(); this.scene.add(this.field.group);
    this.cam = new THREE.PerspectiveCamera(26, 1, .1, 80); this.ortho = new THREE.OrthographicCamera(-1, 1, 1, -1, -20, 80); this.ctl = new OrbitControls(this.cam, canvas); this.ctl.enableDamping = true; this.ctl.dampingFactor = .12; this.ctl.minDistance = .6; this.ctl.maxDistance = 25; this.ctl.zoomSpeed = .8;
    this.actor = { A: new Actor({ theme: 'std' }), B: null }; this.guides = { A: new Guides(), B: null }; this.scene.add(this.actor.A.group, this.guides.A.group); this.ghosts = []; this.state = {}; this.follow = new V(); this.setView(S.view.id);
    this.ctl.addEventListener('start', () => { this.tween = null; S.view.id = null; this.onview?.(); });
  }
  ensureB() { if (this.actor.B) return; this.actor.B = new Actor({ theme: 'B' }); this.guides.B = new Guides(); this.scene.add(this.actor.B.group, this.guides.B.group); }
  center() { const L = this.M.A.L; return new V(.72, .80 * L.k - (this.S.A.mound ? .06 : 0), 0); }
  setView(id, anim) { this.S.view.id = id; const c = this.center(), p = c.clone().addScaledVector(dirOf(id, this.S.A.hand === 'L'), (id === 'home' || id === '2B' ? 5.0 : 5.25) * this.M.A.L.k); if (id === 'home' || id === '2B') c.x = id === 'home' ? .9 : .5; if (anim) this.tween = { p0: this.cam.position.clone(), p1: p, c0: this.ctl.target.clone(), c1: c, u: 0 }; else { this.cam.position.copy(p); this.ctl.target.copy(c); this.tween = null; } this.follow.set(0, 0, 0); this.ctl.update(); this.onview?.(); }
  saveCam() { return { p: this.cam.position.toArray(), c: this.ctl.target.toArray() }; }
  loadCam(q) { this.tween = { p0: this.cam.position.clone(), p1: new V(...q.p), c0: this.ctl.target.clone(), c1: new V(...q.c), u: 0 }; this.S.view.id = null; this.onview?.(); }
  offB() { const { A, B } = this.M, k = this.S.cmp.sync; return B ? B.events[k] - A.events[k] : 0; }
  timeB(t) { const B = this.M.B; return Math.max(B.t0, Math.min(B.t0 + B.n - 1, t + this.offB())); }
  solve(key, t) { const m = this.M[key], P = m.poseAt(t), j = jointsOf(P, m.L); return this.state[key] = { m, t, P, j, L: m.L, mir: m.cfg.hand === 'L' }; }
  /** シーンを時刻 t へ更新 */
  update(t) {
    const S = this.S, cmp = S.cmp.on && this.M.B, sh = S.show; if (cmp) this.ensureB();
    this.field.setMound(this.M.A.cfg.mound); Object.assign(this.field.show, { ground: sh.ground, grid: sh.grid, mound: sh.mound }); this.field.apply(); this.field.arrow.visible = sh.throwDir;
    for (const k of ['A', 'B']) { const a = this.actor[k]; if (!a) continue; const on = k === 'A' || cmp; a.group.visible = on; this.guides[k].group.visible = on; if (!on) continue;
      const s = this.solve(k, k === 'A' ? t : this.timeB(t)); const th = cmp ? k : 'std'; if (a.theme !== th) a.setTheme(th); const op = cmp && S.cmp.mode === 'overlay' ? S.cmp.opacity[k] : S.bodyOpacity; if (a.opacity !== op) a.setOpacity(op);
      const sk = sh.skeleton || S.model === 'skeleton', key = [S.model, sk, sh.glove].join(); if (a.key !== key) { a.key = key; Object.assign(a.show, { body: S.model !== 'skeleton', skeleton: sk, xray: sk && S.model !== 'skeleton', glove: sh.glove }); a.apply(); }
      a.select(S.sel); a.pose(s.P, s.j, s.L, handState(s.m, s.t, s.P), s.mir); const g = this.guides[k]; g.group.scale.z = s.mir ? -1 : 1; g.update({ ...s, show: sh, traj: S.traj, sel: S.sel, dof: S.sel ? S.dof : null, grf: S.grf.on ? grfAt(s.m, s.t, S.grf) : null }); }
    this.updateGhosts(t);
  }
  updateGhosts(t) {
    const G = this.S.ghost, m = this.M.A; let ts = []; if (G.on) { if (G.mode === 'events') ts = G.events.map(e => m.events[e]); else for (let i = 1; i <= G.n; i++) ts.push(t - i * G.step); ts = ts.filter(x => x >= m.t0 && Math.abs(x - t) > 1); }
    while (this.ghosts.length < ts.length) { const a = new Actor({ lo: true, ghost: true }); this.scene.add(a.group); this.ghosts.push(a); } const cmp = this.S.cmp.on && this.M.B;
    this.ghosts.forEach((a, i) => { const on = i < ts.length; a.group.visible = on; if (!on) return; const key = G.kind + this.S.show.glove + cmp; if (a.key !== key) { a.key = key; a.setTheme(cmp ? 'A' : 'std'); Object.assign(a.show, { body: G.kind !== 'skeleton', skeleton: G.kind === 'skeleton', part: { arm: 'arm', low: 'low', ball: 'ball' }[G.kind] || 'all', glove: this.S.show.glove }); a.apply(); }
      const op = G.kind === 'ball' ? Math.min(1, G.opacity * 2) * (1 - .5 * i / ts.length) : G.mode === 'events' ? G.opacity : G.opacity * (1 - .72 * i / ts.length); if (Math.abs(a.opacity - op) > .001) a.setOpacity(op); const P = m.poseAt(ts[i]), j = jointsOf(P, m.L); a.pose(P, j, m.L, handState(m, ts[i], P), m.cfg.hand === 'L', true); });
  }
  viewports(W, H) { const c = this.S.cmp; if (!(c.on && this.M.B) || c.mode === 'overlay') return [{ x: 0, y: 0, w: W, h: H, k: c.on && this.M.B ? ['A', 'B'] : ['A'] }]; const w = W >> 1, h = H >> 1; return c.mode === 'side' ? [{ x: 0, y: 0, w, h: H, k: ['A'] }, { x: w, y: 0, w: W - w, h: H, k: ['B'] }] : [{ x: 0, y: 0, w: W, h, k: ['A'] }, { x: 0, y: h, w: W, h: H - h, k: ['B'] }]; }
  camera(vp) { const a = vp.w / vp.h, base = 26, a0 = 1.3, d = this.cam.position.distanceTo(this.ctl.target); let f = base; if (a < a0) f = 2 * Math.atan(Math.tan(base * Math.PI / 360) * a0 / a) * 180 / Math.PI; const c = this.S.view.ortho ? this.ortho : this.cam; if (this.S.view.ortho) { const h = d * Math.tan(f * Math.PI / 360); c.left = -h * a; c.right = h * a; c.top = h; c.bottom = -h; c.position.copy(this.cam.position); c.quaternion.copy(this.cam.quaternion); } else { c.aspect = a; c.fov = f; } c.updateProjectionMatrix(); c.updateMatrixWorld(); return c; }
  /** 任意レンダラへ描画。o:{bg, env, pr, hideField, overlay} */
  draw(r, W, H, o = {}) {
    this.scene.environment = o.env || this.env; this.scene.background = o.bg ? new THREE.Color(o.bg) : null; const vps = this.viewports(W, H); r.setScissorTest(vps.length > 1); r.autoClear = true;
    const f = this.field.group.visible; if (o.noField) this.field.group.visible = false; const px = o.lw || 1; this.setLineScale(px);
    for (const v of vps) { const c = this.camera(v); r.setViewport(v.x, H - v.y - v.h, v.w, v.h); r.setScissor(v.x, H - v.y - v.h, v.w, v.h); for (const k of ['A', 'B']) if (this.actor[k]) { const on = v.k.includes(k); this.actor[k].group.visible = on; this.guides[k].group.visible = on && !o.noGuides; } const gh = this.ghosts.map(g => g.group.visible); if (!v.k.includes('A')) this.ghosts.forEach(g => g.group.visible = false); this.pass(r, c, v); this.ghosts.forEach((g, i) => g.group.visible = gh[i]); v.pv = new THREE.Matrix4().multiplyMatrices(c.projectionMatrix, c.matrixWorldInverse); }
    r.setScissorTest(false); this.field.group.visible = f; return vps;
  }
  /** 重ね合わせは A→深度消去→B の2パス。半透明でも両モデルが互いに隠れない */
  pass(r, c, v) {
    if (v.k.length < 2) return r.render(this.scene, c); const { A, B } = this.actor, g = this.guides, bg = this.scene.background, f = this.field.group.visible, gv = g.B.group.visible; B.group.visible = g.B.group.visible = false; r.render(this.scene, c);
    r.autoClear = false; r.clearDepth(); this.scene.background = null; this.field.group.visible = false; const gh = this.ghosts.map(q => q.group.visible), ga = g.A.group.visible; this.ghosts.forEach(q => { q.group.visible = false; }); A.group.visible = g.A.group.visible = false; B.group.visible = true; g.B.group.visible = gv; r.render(this.scene, c);
    r.autoClear = true; this.scene.background = bg; this.field.group.visible = f; A.group.visible = true; g.A.group.visible = ga; this.ghosts.forEach((q, i) => { q.group.visible = gh[i]; });
  }
  setLineScale(s) { if (this.ls === s) return; const o = this.ls || 1; this.ls = s; for (const g of Object.values(this.guides)) g?.group.traverse(q => { if (q.material?.isLineMaterial) q.material.linewidth *= s / o; }); }
  project(vp, p, mir) { const q = new V(p.x, p.y, mir ? -p.z : p.z).applyMatrix4(vp.pv); return { x: vp.x + (q.x + 1) / 2 * vp.w, y: vp.y + (1 - q.y) / 2 * vp.h, z: q.z }; }
  /** 文字・グラフなど2D要素。o:{s:倍率, angles, events, graph} */
  drawOverlay(x, vps, o) {
    const s = o.s || 1; x.save(); x.textBaseline = 'middle';
    for (const v of vps) { for (const k of v.k) { const st = this.state[k]; if (!st) continue; const place = [];
        if (o.angles !== false) for (const l of this.guides[k].labels) { const q = this.project(v, l.p, st.mir); if (q.z > 1) continue; x.font = `${l.strong ? 700 : 600} ${(l.strong ? 17 : 13) * s}px ${FONT}`; const w = x.measureText(l.text).width; let px = q.x + (l.dx || 0) * s - (l.dx ? 0 : w / 2), py = q.y; while (place.some(a => Math.abs(a[1] - py) < 16 * s && px < a[0] + a[2] && a[0] < px + w)) py += 17 * s; place.push([px, py, w]); x.fillStyle = l.strong ? '#07152E' : 'rgba(255,255,255,.88)'; round(x, px - 5 * s, py - (l.strong ? 13 : 10) * s, w + 10 * s, (l.strong ? 26 : 20) * s, 5 * s); x.fill(); x.fillStyle = l.strong ? '#E8C66A' : '#1f2937'; x.textAlign = 'left'; x.fillText(l.text, px, py + s); } }
      if (vps.length > 1 || (this.S.cmp.on && this.M.B)) v.k.forEach((k, i) => { const n = `モデル${k} ${this.M[k].cfg.name || ''}`; x.font = `700 ${13 * s}px ${FONT}`; const w = x.measureText(n).width, X = v.x + 14 * s, Y = v.y + (o.top || 14) * s + i * 28 * s; x.fillStyle = k === 'A' ? '#0c1c3f' : '#b3202c'; round(x, X, Y, w + 20 * s, 24 * s, 12 * s); x.fill(); x.fillStyle = '#fff'; x.textAlign = 'left'; x.fillText(n, X + 10 * s, Y + 12.5 * s); }); }
    if (vps.length > 1) { x.strokeStyle = '#CBD5E1'; x.lineWidth = s; x.beginPath(); const b = vps[1]; b.x ? (x.moveTo(b.x, 0), x.lineTo(b.x, b.h)) : (x.moveTo(0, b.y), x.lineTo(b.w, b.y)); x.stroke(); }
    x.restore();
  }
  pick(px, py, vps) { let best = null, bd = 26; for (const v of vps) { if (px < v.x || px > v.x + v.w || py < v.y || py > v.y + v.h) continue; const k = v.k[0], st = this.state[k]; for (const id of new Set(DOFS.map(d => d.joint))) { const q = this.project(v, jointPos(id, st.P, st.j), st.mir), d = Math.hypot(q.x - px, q.y - py); if (d < bd && q.z < 1) { bd = d; best = { joint: id, model: k }; } } } return best; }
  resize() { const w = this.canvas.clientWidth, h = this.canvas.clientHeight, pr = Math.min(2, window.devicePixelRatio || 1); if (!w || !h) return; if (this.w !== w || this.h !== h || this.pr !== pr) { this.w = w; this.h = h; this.pr = pr; this.r.setPixelRatio(pr); this.r.setSize(w, h, false); this.overlay.width = w * pr; this.overlay.height = h * pr; } }
  frame(t, dt) {
    this.resize(); if (!this.w) return; if (this.tween) { const q = this.tween; q.u = Math.min(1, q.u + dt / 420); const e = q.u * q.u * (3 - 2 * q.u); this.ctl.target.lerpVectors(q.c0, q.c1, e); const a = q.p0.clone().sub(q.c0), b = q.p1.clone().sub(q.c1), l = a.length() + (b.length() - a.length()) * e, A = a.normalize(), B = b.normalize(), an = A.angleTo(B); const d = an < 1e-3 || an > 3.1 ? A.lerp(B, e).add(new V(0, an > 3.1 ? .3 * Math.sin(Math.PI * e) : 0, 0)).normalize() : A.multiplyScalar(Math.sin((1 - e) * an) / Math.sin(an)).addScaledVector(B, Math.sin(e * an) / Math.sin(an)); this.cam.position.copy(this.ctl.target).addScaledVector(d, l); if (q.u >= 1) this.tween = null; }
    this.update(t); const st = this.state.A; if (this.S.view.follow || (this.S.view.orbitJoint && this.S.sel)) { const p = this.S.view.orbitJoint && this.S.sel ? jointPos(this.S.sel, st.P, st.j).clone() : new V(st.j.pelvis.x, this.center().y, 0); if (st.mir) p.z *= -1; const d = p.sub(this.ctl.target).multiplyScalar(Math.min(1, dt / 90)); if (!this.tween) { this.ctl.target.add(d); this.cam.position.add(d); } }
    this.ctl.update(); this.vps = this.draw(this.r, this.w, this.h, {}); const x = this.overlay.getContext('2d'); x.setTransform(this.pr, 0, 0, this.pr, 0, 0); x.clearRect(0, 0, this.w, this.h); this.drawOverlay(x, this.vps, { top: 62 });
  }
}
export function round(x, a, b, w, h, r) { x.beginPath(); x.moveTo(a + r, b); x.arcTo(a + w, b, a + w, b + h, r); x.arcTo(a + w, b + h, a, b + h, r); x.arcTo(a, b + h, a, b, r); x.arcTo(a, b, a + w, b, r); x.closePath(); }

/** 画面外レンダラ(サムネイル・画像・動画出力) */
export class Offscreen {
  constructor(viewer) { this.v = viewer; this.cv = document.createElement('canvas'); this.r = newRenderer(this.cv); this.env = makeEnv(this.r); }
  size(W, H) { this.r.setPixelRatio(1); this.r.setSize(W, H, false); }
  /** o:{bg, t, overlay, graph, events, W, H, field, guides, angles} → 2D canvas */
  render(ctx, o) {
    const { W, H } = o, v = this.v, S = v.S, s = Math.min(W, H) / 900; this.size(W, H); v.update(o.t); const vps = v.draw(this.r, W, H, { env: this.env, noField: !o.field, noGuides: !o.guides, lw: Math.max(1, s * 1.1) }); ctx.clearRect(0, 0, W, H); if (o.bg) { ctx.fillStyle = o.bg; ctx.fillRect(0, 0, W, H); } ctx.drawImage(this.cv, 0, 0); v.drawOverlay(ctx, vps, { s: s * 1.15, angles: o.angles, top: o.events ? 78 : 16 });
    const m = v.M.A; if (o.events) { const p = phaseAt(m, o.t), e = [...EVENT_DEFS].sort((a, b) => Math.abs(m.events[a.id] - o.t) - Math.abs(m.events[b.id] - o.t)).find(q => Math.abs(m.events[q.id] - o.t) < 6), dark = o.bg === '#000000'; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic'; ctx.fillStyle = dark ? '#fff' : '#07152E'; ctx.font = `700 ${26 * s}px ${FONT}`; ctx.fillText(e ? `${e.ja} (${e.abbr})` : p.ja, 26 * s, 44 * s); ctx.font = `500 ${15 * s}px ${FONT}`; ctx.fillStyle = dark ? '#cbd5e1' : '#4b5563'; ctx.fillText(`${e ? e.en : p.en}  ${(o.t - m.events.FC).toFixed(0)} ms (FC=0)`, 26 * s, 68 * s); }
    if (o.graph) { const gw = Math.min(W * .94, 720 * s), gh = 270 * s, gx = W - gw - 20 * s, gy = H - gh - 20 * s; ctx.fillStyle = 'rgba(255,255,255,.94)'; round(ctx, gx, gy, gw, gh, 10 * s); ctx.fill(); drawGraph(ctx, gx, gy, gw, gh, m, { ...S.graph, t: o.t, axis: S.axis, scale: s * 1.05, title: 'Kinematic Sequence', m2: S.cmp.on ? v.M.B : null, off2: v.offB() }); }
    ctx.textAlign = 'right'; ctx.textBaseline = 'alphabetic'; ctx.font = `500 ${11 * s}px ${FONT}`; ctx.fillStyle = o.bg === '#000000' ? '#94a3b8' : '#6b7280'; if (o.credit !== false) ctx.fillText('PITCHING BIOMECHANICS 3D ・ 教育用合成モデル', W - 16 * s, 24 * s);
  }
}
