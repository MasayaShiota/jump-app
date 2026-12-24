// 補助線・軌跡・関節軸・角度円弧・地面反力矢印。投手座標(右投げ基準)で作り、左投げは親グループの鏡映で表す。
import * as THREE from 'three';
import { Line2 } from 'three/examples/jsm/lines/Line2.js';
import { LineGeometry } from 'three/examples/jsm/lines/LineGeometry.js';
import { LineMaterial } from 'three/examples/jsm/lines/LineMaterial.js';
import { vecAt } from '../core/motion.js';
import { armFK, groundY } from '../core/solver.js';
import { DOFS } from '../core/params.js';
const V = THREE.Vector3, D = Math.PI / 180;

export const GUIDES = [
  ['joints', '関節中心点', 'line'], ['skeleton', '骨格線', 'line'], ['com', '身体重心', 'line'], ['shLine', '肩を結ぶライン', 'line'], ['hipLine', '骨盤を結ぶライン', 'line'], ['trunkAxis', '体幹の長軸', 'line'], ['vertical', '鉛直線', 'line'], ['horizontal', '水平線', 'line'], ['throwDir', '投球方向線', 'line'], ['contact', '接地位置', 'line'], ['axis', '回転軸', 'line'], ['arcs', '角度を示す円弧', 'line'],
  ['comPath', '身体重心の軌跡', 'path', '#e08a00', ['com']], ['headPath', '頭部の軌跡', 'path', '#6a7486', ['head']], ['pelPath', '骨盤中心の軌跡', 'path', '#2a78d6', ['pelvis']], ['shPath', '左右の肩関節の軌跡', 'path', '#8e5bb5', ['shR', 'shL']], ['elPath', '肘関節の軌跡', 'path', '#12876f', ['elR']], ['wrPath', '手関節の軌跡', 'path', '#c8323f', ['wrR']], ['ballPath', 'ボールの軌跡', 'path', '#d4a017', ['ball']], ['kneePath', '踏込脚の膝の軌跡', 'path', '#0e7c9b', ['knL']], ['ankPath', '足関節の軌跡', 'path', '#7a5230', ['anL', 'anR']],
  ['ground', '地面', 'env'], ['grid', 'グリッド', 'env'], ['mound', 'マウンド', 'env'],
].map(([id, ja, kind, color, joints]) => ({ id, ja, kind, color, joints }));

class Fat { // 太線
  constructor(parent, max, color, width, { colors = false, opacity = 1, top = false, dashed = false } = {}) {
    this.max = max; this.g = new LineGeometry(); this.g.setPositions(new Float32Array(max * 3)); if (colors) this.g.setColors(new Float32Array(max * 3)); this.m = new LineMaterial({ color: colors ? 0xffffff : new THREE.Color(color), linewidth: width, vertexColors: colors, transparent: opacity < 1 || top, opacity, depthTest: !top, dashed, dashSize: .05, gapSize: .035 });
    this.l = new Line2(this.g, this.m); this.l.frustumCulled = false; if (top) this.l.renderOrder = 6; this.l.visible = false; parent.add(this.l); this.dashed = dashed;
  }
  set(pts, n = pts.length) { const a = this.g.attributes.instanceStart.data, r = a.array; for (let i = 0; i < n - 1 && i < this.max - 1; i++) { const p = pts[i], q = pts[i + 1], k = i * 6; r[k] = p.x; r[k + 1] = p.y; r[k + 2] = p.z; r[k + 3] = q.x; r[k + 4] = q.y; r[k + 5] = q.z; } a.needsUpdate = true; this.g.instanceCount = Math.max(0, Math.min(n, this.max) - 1); this.l.visible = n > 1; if (this.dashed) this.l.computeLineDistances(); return this; }
  grad(c, n) { const a = this.g.attributes.instanceColorStart.data, r = a.array, w = new THREE.Color('#e6ebf2'), k0 = new THREE.Color(c), o = new THREE.Color(); for (let i = 0; i < n - 1; i++) for (const [d, j] of [[0, i], [3, i + 1]]) { const u = (j / (n - 1)) ** .9; o.copy(w).lerp(k0, .12 + .88 * u); r[i * 6 + d] = o.r; r[i * 6 + d + 1] = o.g; r[i * 6 + d + 2] = o.b; } a.needsUpdate = true; }
  hide() { this.l.visible = false; }
}
/** 関節自由度 → {c:中心, n:軸, a:0方向, b:現在方向, val, r} */
const ARC_JA = Object.fromEntries(DOFS.map(d => [d.id, d.ja.replace(/※.*/, '').replace(/\(\+\)\/.*/, '').replace(/\(.*?\)/g, '').trim()]));
export function dofGeometry(id, P, L, m, t) {
  const X = new V(1, 0, 0), Y = new V(0, 1, 0), Z = new V(0, 0, 1), i = t - m.t0, val = k => { const a = m.ang[k], x = Math.max(0, Math.min(m.n - 1, i)), j = Math.min(m.n - 2, x | 0); return a[j] + (a[j + 1] - a[j]) * (x - j); };
  const make = (c, a, b, value, r = .17, n) => { a = a.clone().normalize(); b = b.clone().normalize(); n = n ? n.clone().normalize() : new V().crossVectors(a, b); if (n.lengthSq() < 1e-6) n.copy(X); n.normalize(); return { c, a, b, n, val: value, r }; };
  const swing = (c, a, n, deg, value, r) => { n = n.clone().normalize(); a = a.clone().addScaledVector(n, -a.dot(n)).normalize(); return { c, a, b: a.clone().applyAxisAngle(n, deg * D), n, val: value, r: r || .17, deg }; };
  const pQ = P.qP, tQ = P.qT, ax = (v, q) => v.clone().applyQuaternion(q);
  const leg = { r: ['legR', -1], l: ['legL', 1] };
  if (/^[rl](hf|ha|hr|kn|an|fy)$/.test(id)) {
    const [k, sd] = leg[id[0]], g = P[k], s = id[0], dn = ax(new V(0, -1, 0), pQ), kd = id.slice(1);
    if (kd === 'hf') return swing(g.hip, dn, ax(X, pQ).negate(), val(s + 'HipF'), val(s + 'HipF'), .2);
    if (kd === 'ha') return make(g.hip, g.d.clone().addScaledVector(ax(X, pQ), -g.d.dot(ax(X, pQ))), g.d, val(s + 'HipA'), .24);
    if (kd === 'hr') return swing(g.knee, g.ant.clone().applyAxisAngle(g.d, sd * val(s + 'HipR') * D), g.d, -sd * val(s + 'HipR'), val(s + 'HipR'), .15);
    if (kd === 'kn') return make(g.knee, g.d, g.s, val(s + 'Knee'), .17);
    if (kd === 'an') { const f = ax(Z, g.qFoot), z0 = f.clone().addScaledVector(g.s, -f.dot(g.s)); return make(g.ankle, z0, f, val(s + 'Ank'), .17); }
    return swing(g.ankle, Z, Y, val(s + 'Foot'), val(s + 'Foot'), .24);
  }
  if (id === 'pro' || id === 'tro') { const p = id === 'pro'; return swing(p ? P.pel : P.thx, Z, Y, val(p ? 'pelRot' : 'trRot'), val(p ? 'pelRot' : 'trRot'), .34); }
  if (id === 'sep') return swing(P.thx, new V(Math.sin(val('trRot') * D), 0, Math.cos(val('trRot') * D)), Y, val('sep'), val('sep'), .34);
  if (id === 'pfw' || id === 'tfw') { const p = id === 'pfw', a = val(p ? 'pelRot' : 'trRot'); const n = new V(Math.cos(a * D), 0, -Math.sin(a * D)); return swing(p ? P.pel : P.thx, Y, n, val(p ? 'pelFwd' : 'trFwd'), val(p ? 'pelFwd' : 'trFwd'), .36); }
  if (id === 'pla' || id === 'tla') { const p = id === 'pla', q = p ? pQ : tQ, v = val(p ? 'pelLat' : 'trLat'), n = ax(Z, q); return swing(p ? P.pel : P.thx, ax(Y, q).applyAxisAngle(n, v * D), n, -v, v, .36); }
  const R = !/^g/.test(id), arm = R ? P.armR : P.armL, sd = R ? -1 : 1, an = R ? P.angR : P.angL, dn = ax(new V(0, -1, 0), tQ), lat = ax(X, tQ).multiplyScalar(sd);
  if (id === 'sab' || id === 'gab') return make(arm.sh, dn, arm.d, an.abd, .22);
  if (id === 'sha' || id === 'gha') { const h = arm.d.clone().addScaledVector(ax(Y, tQ), -arm.d.dot(ax(Y, tQ))); return make(arm.sh, lat, h, an.hab, .26); }
  if (id === 'sfx' || id === 'gfx') { const h = arm.d.clone().addScaledVector(lat, -arm.d.dot(lat)); return make(arm.sh, dn, h, an.flex, .24); }
  if (id === 'ser' || id === 'ger') { const z = armFK(arm.sh, tQ, sd, L, { ...an, er: 0 }).b, s = new V().crossVectors(z, armFK(arm.sh, tQ, sd, L, { ...an, er: 90 }).b); return swing(arm.elbow, z, s, an.er, val(R ? 'shER' : 'glER'), .2); }
  if (id === 'elb' || id === 'gel') return make(arm.elbow, arm.d, arm.f, an.elb, .16);
  if (id === 'fpr') return swing(arm.wrist, arm.g, arm.f, 0, an.pro, .13) && make(arm.wrist, arm.g, arm.g.clone().multiplyScalar(Math.cos(an.pro * D)).add(new V().crossVectors(arm.g, arm.f).multiplyScalar(Math.sin(an.pro * D))), an.pro, .13);
  if (id === 'wrf' || id === 'wru') return make(arm.wrist, arm.f, arm.h, id === 'wrf' ? an.wf : an.wu, .14);
  if (id === 'spr') return make(P.scR.sc, lat, P.scR.sh.clone().sub(P.scR.sc), val('sPro'), .22, ax(Y, tQ)); if (id === 'sup') return make(P.scR.sc, lat, P.scR.sh.clone().sub(P.scR.sc), val('sUp'), .22, ax(Z, tQ)); if (id === 'spo') { const u = ax(Y, tQ); return swing(P.scR.sc, u, lat, 0, val('sPost'), .18); }
  return null;
}
const MAIN_ARCS = ['elb', 'ser', 'lkn', 'rkn', 'tfw', 'sep'];

export class Guides {
  constructor(color) {
    this.group = new THREE.Group(); const g = this.group, f = (n, c, w, o) => new Fat(g, n, c, w, o); this.color = color;
    this.paths = {}; for (const q of GUIDES) if (q.kind === 'path') this.paths[q.id] = q.joints.map(j => ({ j, f: f(440, q.color, 3.4, { colors: true, opacity: .95 }), col: '' }));
    this.dot = {}; const ds = new THREE.SphereGeometry(1, 20, 14), dot = (c, top = true) => { const s = new THREE.Mesh(ds, new THREE.MeshBasicMaterial({ color: c, depthTest: !top, transparent: top })); s.renderOrder = 7; s.visible = false; g.add(s); return s; };
    this.com = dot('#e08a00'); this.sel = dot('#e8b83a'); this.jd = Array.from({ length: 19 }, () => dot('#374151'));
    this.sh = f(2, '#8e5bb5', 4, { top: true }); this.hip = f(2, '#2a78d6', 4, { top: true }); this.tr = f(2, '#12876f', 4, { top: true }); this.ver = f(2, '#475569', 2, { dashed: true }); this.hor = f(2, '#475569', 2, { dashed: true }); this.dir = f(2, '#c79b2b', 3, { dashed: true }); this.comV = f(2, '#e08a00', 2, { dashed: true });
    this.axis = Array.from({ length: 1 }, () => f(2, '#e8b83a', 3.5, { top: true })); this.arc = Array.from({ length: 6 }, () => [f(48, '#c79b2b', 4, { top: true }), f(3, '#c79b2b', 1.8, { top: true })]); this.labels = [];
    this.foot = ['toR', 'toL'].map(() => { const r = new THREE.Mesh(new THREE.RingGeometry(.075, .092, 40).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#c79b2b', transparent: true, opacity: .9, side: 2, depthWrite: false })); r.scale.set(1.6, 1, 1); r.visible = false; g.add(r); return r; });
    this.arrows = []; for (let i = 0; i < 8; i++) { const c = ['#2a78d6', '#c8323f', '#12876f', '#1f2937'][i % 4], a = new THREE.ArrowHelper(new V(0, 1, 0), new V(), 1, c, .06, .035); a.traverse(o => { if (o.material) { o.material.depthTest = false; o.material.transparent = true; o.renderOrder = 8; } }); const w = f(2, c, i % 4 === 3 ? 5.5 : 3.5, { top: true }); a.line.visible = false; a.visible = false; g.add(a); this.arrows.push([a, w]); }
  }
  /** st:{m,t,P,j,show,traj,dof,sel,grf} */
  update(st) {
    const { m, t, P, j, show: s, traj, L } = st, k = L.k; this.labels = [];
    for (const q of GUIDES) if (q.kind === 'path') for (const it of this.paths[q.id]) {
      if (!s[q.id]) { it.f.hide(); continue; } let a = m.t0, b = m.t0 + m.n - 1; if (q.id === 'ballPath') b = Math.min(b, m.tBR + 75); if (traj.range === 'past') b = Math.min(b, t); if (traj.range === 'win') { a = Math.max(a, t - traj.win); b = Math.min(b, t); } if (traj.range === 'fcbr') { a = m.events.FC; b = q.id === 'ballPath' ? m.tBR : m.events.MIR; }
      const pts = []; for (let x = a; x < b; x += (x > -120 && x < 280 ? 2.5 : 12)) pts.push(vecAt(m.J[it.j], x - m.t0)); if (b > a) pts.push(vecAt(m.J[it.j], b - m.t0)); if (pts.length < 2) { it.f.hide(); continue; }
      it.f.set(pts); it.f.grad(traj.colors[q.id] || q.color, Math.min(440, pts.length)); it.f.m.linewidth = traj.width; it.f.m.opacity = traj.opacity; it.f.m.transparent = true;
    }
    const seg = (f, on, a, b) => on ? f.set([a, b]) : f.hide(), ext = (a, b, e) => { const d = b.clone().sub(a).multiplyScalar(e); return [a.clone().sub(d), b.clone().add(d)]; };
    seg(this.sh, s.shLine, ...ext(j.shR, j.shL, .22)); seg(this.hip, s.hipLine, ...ext(j.hipR, j.hipL, .7)); seg(this.tr, s.trunkAxis, ...ext(j.pelvis, j.c7, .12)); const gy = groundY(j.pelvis.x, m.cfg.mound);
    seg(this.ver, s.vertical, new V(j.pelvis.x, gy, j.pelvis.z), new V(j.pelvis.x, gy + 2.1 * k, j.pelvis.z)); seg(this.hor, s.horizontal, j.pelvis.clone().add(new V(-.75, 0, 0)), j.pelvis.clone().add(new V(.75, 0, 0))); seg(this.dir, s.throwDir, new V(0, .012, 0), new V(3.4, groundY(3.4, m.cfg.mound) + .012, 0));
    this.com.visible = !!s.com; if (s.com) { this.com.position.copy(j.com); this.com.scale.setScalar(.03); this.labels.push({ p: j.com, text: '重心(推定)', dx: 12 }); } seg(this.comV, s.com, j.com, new V(j.com.x, groundY(j.com.x, m.cfg.mound), j.com.z));
    const JN = ['headTop', 'head', 'c7', 'thx', 'pelvis', 'shR', 'elR', 'wrR', 'shL', 'elL', 'wrL', 'hipR', 'knR', 'anR', 'toR', 'hipL', 'knL', 'anL', 'toL']; this.jd.forEach((d, i) => { d.visible = !!s.joints; if (s.joints) { d.position.copy(j[JN[i]]); d.scale.setScalar(.014 * k); } });
    const c = { r: m.sampleCh('rfy', t), l: m.sampleCh('lfy', t) }; [['anR', 'toR', c.r, 'rfpit'], ['anL', 'toL', c.l]].forEach(([a, b, h], i) => { const r = this.foot[i], on = s.contact && h < .012; r.visible = on; if (on) { const p = j[a].clone().lerp(j[b], .55); r.position.set(p.x, groundY(p.x, m.cfg.mound) + .012, p.z); const d = j[b].clone().sub(j[a]); r.rotation.y = Math.atan2(-d.z, d.x); } });
    // 角度円弧・回転軸
    const ids = st.dof ? [st.dof] : s.arcs ? MAIN_ARCS : []; if (st.dof && s.arcs) for (const x of MAIN_ARCS) if (x !== st.dof && ids.length < 6) ids.push(x); this.axis[0].hide();
    this.arc.forEach(([a, sp], i) => { const id = ids[i], q = id && dofGeometry(id, P, L, m, t); if (!q) { a.hide(); sp.hide(); return; } const r = q.r * k, ang = q.deg !== undefined ? q.deg * D : Math.acos(Math.max(-1, Math.min(1, q.a.dot(q.b)))), pts = []; for (let u = 0; u <= 40; u++) pts.push(q.a.clone().applyAxisAngle(q.n, ang * u / 40).multiplyScalar(r).add(q.c)); if (Math.abs(ang) < .01) a.hide(); else a.set(pts); sp.set([q.a.clone().multiplyScalar(r * 1.18).add(q.c), q.c, q.b.clone().multiplyScalar(r * 1.18).add(q.c)]);
      this.labels.push({ p: pts[24].clone().sub(q.c).multiplyScalar(1.2).add(q.c), text: `${ARC_JA[id] || ''} ${String(Math.round(q.val)).replace('-', '−')}°`.trim(), strong: id === st.dof, arc: true }); if (i === 0 && (st.dof || s.axis)) this.axis[0].set([q.c.clone().addScaledVector(q.n, -.27 * k), q.c.clone().addScaledVector(q.n, .27 * k)]); });
    if (!ids.length && s.axis) { const q = dofGeometry('ser', P, L, m, t); this.axis[0].set([q.c.clone().addScaledVector(q.n, -.4 * k), q.c.clone().addScaledVector(q.n, .4 * k)]); }
    this.sel.visible = !!st.sel; if (st.sel) { this.sel.position.copy(jointPos(st.sel, P, j)); this.sel.scale.setScalar(.02 * k); }
    // 地面反力(模式図または読込データ)
    this.arrows.forEach(([a, w]) => { a.visible = false; w.hide(); }); if (st.grf) ['r', 'l'].forEach((p, i) => { const F = st.grf[p]; if (!F) return; const o = j[i ? 'anL' : 'anR'].clone().lerp(j[i ? 'toL' : 'toR'], .6); o.y = groundY(o.x, m.cfg.mound) + .02; const sc = st.grf.scale; [[0, F.v, 0], [F.a, 0, 0], [0, 0, F.m], [F.a, F.v, F.m]].forEach((q, n) => { if (!st.grf.comp[n]) return; const d = new V(...q).multiplyScalar(sc), l = d.length(); if (l < .03) return; const [ah, w] = this.arrows[i * 4 + n]; d.divideScalar(l); ah.visible = true; ah.position.copy(o); ah.setDirection(d); ah.setLength(l, .075, .05); ah.line.visible = false; w.set([o, o.clone().addScaledVector(d, l - .06)]); if (n === 3) this.labels.push({ p: o.clone().addScaledVector(d, l + .04), text: (Math.hypot(F.v, F.a, F.m)).toFixed(2) + ' BW' + (st.grf.measured ? '' : '(模式)') }); }); });
  }
}
export function jointPos(id, P, j) { return id === 'scR' ? P.scR.sc : j[id] || P[id]; }
