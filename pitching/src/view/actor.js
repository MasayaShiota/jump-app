// 1体の投手モデル: スキンメッシュ + 用具 + 骨格表示。姿勢は RigState が作る行列だけで決まる。
import * as THREE from 'three';
import { loadAssets, ballTexture } from './assets.js';
import { RigState, BONES } from './rig.js';
import { vecAt } from '../core/motion.js';

export const THEME = {
  std: { up: '#cfd4da', low: '#15203f', joint: '#41464f', shoe: '#22262e', sole: '#e9ebee', lace: '#f2f2f2', glove: '#8a5530', bone: '#1f3b73', knob: '#9db1d3' },
  A: { up: '#7d93bd', low: '#0c1c3f', joint: '#2b3550', shoe: '#101828', sole: '#c8d2e4', lace: '#dfe6f2', glove: '#33456b', bone: '#1d3f86', knob: '#7fa2e8' },
  B: { up: '#e59a93', low: '#8e1420', joint: '#5a2329', shoe: '#3a1014', sole: '#f1d3d0', lace: '#fae8e6', glove: '#a8443f', bone: '#c2202f', knob: '#f2a29a' },
};
let BALL_TEX = null; const I4 = new THREE.Matrix4();
/** 部位表示マスク: 0=全身 1=投球腕のみ 2=下半身のみ */
function patch(mat, U, kind) {
  mat.onBeforeCompile = s => {
    Object.assign(s.uniforms, U); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 aT; attribute float aAO; varying vec3 vT; varying float vAO; varying float vPart; flat varying float vJ; uniform float uPartTab[96];').replace('#include <begin_vertex>', '#include <begin_vertex>\nvT = vec3(aT.x/255.*4., (aT.z-128.)/127., aT.w); vJ = aT.y; vAO = aAO; vPart = skinWeight.x*uPartTab[int(skinIndex.x)]+skinWeight.y*uPartTab[int(skinIndex.y)]+skinWeight.z*uPartTab[int(skinIndex.z)]+skinWeight.w*uPartTab[int(skinIndex.w)];');
    const col = kind === 'shoe' ? 'vec3 c = vT.z < .5 ? uShoe : (vT.z < 1.5 ? uSole : uLace);' : kind === 'glove' ? 'vec3 c = uGlove*(1.-.55*vAO);' : `vec3 c = mix(uUp, uLow, smoothstep(-fw(vT.y), fw(vT.y), vT.y)); float hid = (vJ<.5||abs(vJ-3.)<.5||abs(vJ-7.)<.5) ? 1. : 0.; float jb = 1.-smoothstep(1.-fw(vT.x), 1.+fw(vT.x), vT.x); vec3 jc = abs(vJ-uSel) < .5 ? uGold : uJoint; if (hid > .5 && abs(vJ-uSel) > .5) jb = 0.; c = mix(c, jc, jb*uBand);`;
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vT; varying float vAO; varying float vPart; flat varying float vJ; uniform vec3 uUp,uLow,uJoint,uGold,uShoe,uSole,uLace,uGlove; uniform float uSel,uBand,uCut; float fw(float x){ return max(fwidth(x), 1e-4); }')
      .replace('#include <color_fragment>', `if (uCut > .5 && vPart < .5) discard; { ${col} diffuseColor.rgb *= c*mix(1., .60, smoothstep(.02,.75,vAO)); }`);
  }; mat.customProgramCacheKey = () => 'pb3' + kind; return mat;
}
class FakeSkeleton extends THREE.Skeleton { constructor(n) { super(Array.from({ length: n }, () => new THREE.Bone())); this.update = () => {}; this.computeBoneTexture(); } }

const STICKS = [['pelvis', 'l5', .016], ['l5', 'thx', .016], ['thx', 'c7', .016], ['c7', 'head', .013], ['head', 'headTop', .013], ['c7', 'shR', .012], ['c7', 'shL', .012], ['shR', 'elR', .014], ['elR', 'wrR', .012], ['wrR', 'haR', .010], ['shL', 'elL', .014], ['elL', 'wrL', .012], ['wrL', 'haL', .010], ['hipR', 'hipL', .014], ['hipR', 'pelvis', .012], ['hipL', 'pelvis', .012], ['hipR', 'l5', .010], ['hipL', 'l5', .010], ['hipR', 'knR', .017], ['knR', 'anR', .015], ['anR', 'toR', .010], ['anR', 'heR', .010], ['heR', 'toR', .009], ['hipL', 'knL', .017], ['knL', 'anL', .015], ['anL', 'toL', .010], ['anL', 'heL', .010], ['heL', 'toL', .009], ['shR', 'shL', .010], ['shR', 'thx', .007], ['shL', 'thx', .007]];
const KNOBS = [['shR', .026], ['elR', .023], ['wrR', .018], ['haR', .012], ['shL', .026], ['elL', .023], ['wrL', .018], ['haL', .012], ['hipR', .027], ['knR', .027], ['anR', .021], ['hipL', .027], ['knL', .027], ['anL', .021], ['toR', .012], ['toL', .012], ['heR', .012], ['heL', .012], ['c7', .020], ['thx', .020], ['l5', .018], ['pelvis', .020]];
const ARM_J = new Set(['shR', 'elR', 'wrR', 'haR', 'c7']), LEG_J = new Set(['pelvis', 'l5', 'hipR', 'knR', 'anR', 'heR', 'toR', 'hipL', 'knL', 'anL', 'heL', 'toL']);
const inPart = (part, ...j) => part === 'all' || j.every(q => (part === 'arm' ? ARM_J : LEG_J).has(q));

export class Actor {
  constructor({ theme = 'std', lo = false, ghost = false } = {}) {
    const A = loadAssets(); this.A = A; this.group = new THREE.Group(); this.rig = new RigState(); this.ghost = ghost; this.skel = new FakeSkeleton(BONES.length);
    this.U = { uUp: { value: new THREE.Color() }, uLow: { value: new THREE.Color() }, uJoint: { value: new THREE.Color() }, uGold: { value: new THREE.Color('#e8b83a') }, uShoe: { value: new THREE.Color() }, uSole: { value: new THREE.Color() }, uLace: { value: new THREE.Color() }, uGlove: { value: new THREE.Color() }, uSel: { value: -1 }, uBand: { value: ghost ? 0 : 1 }, uCut: { value: 0 }, uPartTab: { value: new Float32Array(96) } };
    this.mats = {}; this.mesh = {}; const mk = (n, g, kind, rough, env = 1) => { const m = patch(new THREE.MeshStandardMaterial({ roughness: rough, metalness: 0, envMapIntensity: env, side: THREE.DoubleSide }), this.U, kind); this.mats[n] = m; const s = new THREE.SkinnedMesh(g, m); s.bindMode = 'detached'; s.bind(this.skel, I4); s.frustumCulled = false; s.castShadow = !ghost; s.receiveShadow = !ghost; this.mesh[n] = s; this.group.add(s); };
    mk('body', lo ? A.geo.bodyLo : A.geo.body, 'body', .62); mk('hand', A.geo.hand, 'body', .62); mk('handL', A.geo.handL, 'body', .62); mk('shoeR', A.geo.shoeR, 'shoe', .5); mk('shoeL', A.geo.shoeL, 'shoe', .5); mk('glove', A.geo.glove, 'glove', .58);
    BALL_TEX ||= ballTexture(); this.mats.ball = new THREE.MeshStandardMaterial({ map: BALL_TEX, roughness: .5 }); this.ball = new THREE.Mesh(new THREE.SphereGeometry(.0366, 32, 20), this.mats.ball); this.ball.castShadow = !ghost; this.group.add(this.ball);
    this.bones = new THREE.InstancedMesh(new THREE.CylinderGeometry(.8, 1, 1, 12), new THREE.MeshStandardMaterial({ roughness: .45 }), STICKS.length); this.knobs = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 20, 14), new THREE.MeshStandardMaterial({ roughness: .4 }), KNOBS.length + 1);
    this.headRing = null; for (const m of [this.bones, this.knobs]) { m.frustumCulled = false; m.castShadow = !ghost; this.group.add(m); }
    this.show = { body: true, skeleton: false, glove: true, ball: true, part: 'all', xray: false }; this.setTheme(theme); this.opacity = 1; this.apply();
  }
  setTheme(t, tint) { const T = { ...THEME[t] }; this.theme = t; for (const [u, k] of [['uUp', 'up'], ['uLow', 'low'], ['uJoint', 'joint'], ['uShoe', 'shoe'], ['uSole', 'sole'], ['uLace', 'lace'], ['uGlove', 'glove']]) this.U[u].value.set(tint || T[k]); this.bones.material.color.set(tint || T.bone); this.knobCol = [tint || T.knob, tint || T.bone]; this.paintKnobs(); }
  paintKnobs() { const c = new THREE.Color(); for (let i = 0; i <= KNOBS.length; i++) this.knobs.setColorAt(i, c.set(i === KNOBS.length ? this.knobCol[1] : KNOBS[i][0] === this.selId ? '#f0b41e' : this.knobCol[0])); this.knobs.instanceColor.needsUpdate = true; }
  setOpacity(o) { this.opacity = o; for (const m of [...Object.values(this.mats), this.bones.material, this.knobs.material]) { const t = o < .999; if (m.transparent !== t) { m.transparent = t; m.needsUpdate = true; } m.opacity = o; m.depthWrite = true; } this.apply(); }
  select(joint) { if (this.selId !== joint) { this.selId = joint; this.paintKnobs(); } this.U.uSel.value = joint && this.A.jid[joint] !== undefined ? this.A.jid[joint] : -1; }
  apply() {
    const s = this.show, p = s.part, b = s.body && p !== 'ball'; this.mesh.body.visible = b; this.mesh.hand.visible = b && p !== 'low'; this.mesh.handL.visible = b && p === 'all' && !s.glove; this.mesh.glove.visible = s.glove && p === 'all' && (b || s.skeleton); this.mesh.shoeR.visible = this.mesh.shoeL.visible = b && p !== 'arm'; this.ball.visible = s.ball && p !== 'low'; this.bones.visible = this.knobs.visible = s.skeleton && p !== 'ball';
    const dt = !s.xray; for (const m of [this.bones, this.knobs]) { m.material.depthTest = dt; m.renderOrder = dt ? 0 : 5; if (!dt && !m.material.transparent) { m.material.transparent = true; m.material.needsUpdate = true; } }
    this.U.uCut.value = p === 'arm' || p === 'low' ? 1 : 0; const T = this.U.uPartTab.value; BONES.forEach((n, i) => { T[i] = p === 'arm' ? +(/^(scap|h_sh|ua|h_el|fa|h_wr|hand|[imrlt][12])/.test(n) && n.endsWith('R')) : +(/^(pelvis|h_pl)$/.test(n) || /^(h_hip|th|h_kn|sk|h_an|foot|toe)/.test(n)); });
  }
  /** P: solvePose の結果, j: jointsOf の結果, st:{ext,relax,ballPos,spin} */
  pose(P, j, L, st, mirror, reset) {
    this.group.scale.z = mirror ? -1 : 1; const m = this.rig.compute(P, L, st, reset); this.skel.boneMatrices.set(m); this.skel.boneTexture.needsUpdate = true;
    this.ball.position.copy(st.ballPos || P.ball); if (st.ballQ) this.ball.quaternion.copy(st.ballQ); this.ball.scale.setScalar(L.k > 0 ? 1 : 1);
    if (this.show.skeleton) { const M = new THREE.Matrix4(), q = new THREE.Quaternion(), Y = new THREE.Vector3(0, 1, 0), d = new THREE.Vector3(), c = new THREE.Vector3(), s = new THREE.Vector3(), pt = this.show.part === 'low' ? 'low' : this.show.part;
      STICKS.forEach(([a, b, r], i) => { d.subVectors(j[b], j[a]); const l = d.length(); q.setFromUnitVectors(Y, d.divideScalar(l || 1)); const v = inPart(pt, a, b) ? 1 : 0; M.compose(c.addVectors(j[a], j[b]).multiplyScalar(.5), q, s.set(r * v, l * v, r * v)); this.bones.setMatrixAt(i, M); });
      KNOBS.forEach(([a, r], i) => { r *= inPart(pt, a) ? 1 : 0; M.compose(j[a], q.identity(), s.set(r, r, r)); this.knobs.setMatrixAt(i, M); }); const h = pt === 'all' ? 1 : 0; M.compose(c.lerpVectors(j.head, j.headTop, .47), P.qH, s.set(.074 * h * L.k, .105 * h * L.k, .09 * h * L.k)); this.knobs.setMatrixAt(KNOBS.length, M);
      this.bones.instanceMatrix.needsUpdate = this.knobs.instanceMatrix.needsUpdate = true; }
  }
  dispose() { this.group.removeFromParent(); this.skel.dispose(); for (const m of Object.values(this.mats)) m.dispose(); this.bones.dispose(); this.knobs.dispose(); }
}
/** 時刻 t の手指・ボール状態。リリース後は弾道位置 + バックスピン(表示用 約2200 rpm の仮定) */
const SEAM = new THREE.Quaternion().setFromEuler(new THREE.Euler(.35, .2, 1.57)), SPIN = 2200 / 60 * 2 * Math.PI / 1000;
export function handState(m, t, P) {
  const r = m.tBR, ss = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); }; let q;
  if (t <= r) q = P.armR.qH.clone().multiply(SEAM); else { m._relQ ||= m.poseAt(r).armR.qH.clone().multiply(SEAM); q = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), (t - r) * SPIN).multiply(m._relQ); }
  return { ext: ss(r - 10, r + 1, t), relax: ss(r + 6, r + 70, t), ballPos: t <= r ? P.ball.clone() : vecAt(m.J.ball, t - m.t0), ballQ: q };
}
