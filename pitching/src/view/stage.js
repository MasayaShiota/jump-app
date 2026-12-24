// 舞台: 光源・地面・マウンド・プレート
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { groundY } from '../core/solver.js';
export function makeEnv(renderer) { const pm = new THREE.PMREMGenerator(renderer), t = pm.fromScene(new RoomEnvironment(), .06).texture; pm.dispose(); return t; }
export function setupLight(scene) {
  scene.environmentIntensity = .42;
  const key = new THREE.DirectionalLight('#fff6ea', 2.15); key.position.set(2.2, 5.4, 3.6); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); const c = key.shadow.camera; c.left = -2.4; c.right = 2.4; c.top = 2.6; c.bottom = -2.2; c.near = 1; c.far = 13; key.shadow.bias = -.0004; key.shadow.normalBias = .018; key.shadow.radius = 5; key.target.position.set(.8, .6, 0);
  const rim = new THREE.DirectionalLight('#cfdcff', 1.1); rim.position.set(-4, 3.2, -4); const fill = new THREE.DirectionalLight('#ffffff', .35); fill.position.set(5, 1.5, -3); scene.add(key, key.target, rim, fill); return { key, rim, fill };
}
export class Field {
  constructor() {
    const g = this.group = new THREE.Group(); this.mirror = new THREE.Group(); g.add(this.mirror);
    // マウンド(公認規則: 直径 5.486 m, プレート高 25.4 cm, 前方 1ft につき 1in 下降)
    const N = 96, M = 40, pos = [], idx = [], col = [], R = 2.743, cx = .457 - .0, ci = new THREE.Color('#b88f68'), co = new THREE.Color('#c9a37c');
    for (let j = 0; j <= M; j++) for (let i = 0; i <= N; i++) { const r = R * j / M, a = i / N * 2 * Math.PI, x = cx + r * Math.cos(a) - .0, z = r * Math.sin(a); const y = this.h(x, z); pos.push(x, y - .001, z); const c = ci.clone().lerp(co, .35 + .5 * Math.min(1, r / R)); col.push(c.r, c.g, c.b); }
    for (let j = 0; j < M; j++) for (let i = 0; i < N; i++) { const a = j * (N + 1) + i, b = a + N + 1; idx.push(a, a + 1, b, a + 1, b + 1, b); }
    const mg = new THREE.BufferGeometry(); mg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); mg.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); mg.setIndex(idx); mg.computeVertexNormals(); this.mound = new THREE.Mesh(mg, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .96, side: THREE.DoubleSide, envMapIntensity: .5 })); this.mound.receiveShadow = true;
    const L = []; for (const r of [.6, 1.2, 1.8, 2.4]) for (let i = 0; i < 96; i++) for (const q of [i, i + 1]) { const a = q / 96 * 2 * Math.PI, x = cx + r * Math.cos(a), z = r * Math.sin(a); L.push(x, this.h(x, z) + .003, z); } const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.Float32BufferAttribute(L, 3)); this.contour = new THREE.LineSegments(lg, new THREE.LineBasicMaterial({ color: '#7c5a3a', transparent: true, opacity: .16 })); this.mound.add(this.contour);
    this.ground = new THREE.Mesh(new THREE.CircleGeometry(26, 72).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: '#e3e6ea', roughness: 1, envMapIntensity: .6 })); this.ground.position.x = 9; this.ground.receiveShadow = true;
    this.grid = new THREE.Group(); const gl = []; for (let x = -4; x <= 20; x++) gl.push(x, 0, -4, x, 0, 4); for (let z = -4; z <= 4; z++) gl.push(-4, 0, z, 20, 0, z); const gg = new THREE.BufferGeometry(); gg.setAttribute('position', new THREE.Float32BufferAttribute(gl, 3)); this.gridL = new THREE.LineSegments(gg, new THREE.LineBasicMaterial({ color: '#9fadc0', transparent: true, opacity: .55 })); this.grid.add(this.gridL);
    const white = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: .7 }); this.plate = new THREE.Mesh(new THREE.BoxGeometry(.152, .03, .61), white); this.plate.position.set(-.076, -.0145, 0); this.plate.receiveShadow = true;
    const s = new THREE.Shape(); s.moveTo(0, -.216); s.lineTo(.216, -.216); s.lineTo(.432, 0); s.lineTo(.216, .216); s.lineTo(0, .216); this.home = new THREE.Mesh(new THREE.ShapeGeometry(s).rotateX(Math.PI / 2), new THREE.MeshStandardMaterial({ color: '#fff', roughness: .7, side: THREE.DoubleSide })); this.home.position.x = 18.44 - .432;
    this.arrow = new THREE.Group(); const am = new THREE.MeshBasicMaterial({ color: '#c79b2b' }), as = new THREE.Shape(); as.moveTo(0, -.012); as.lineTo(.55, -.012); as.lineTo(.55, -.055); as.lineTo(.72, 0); as.lineTo(.55, .055); as.lineTo(.55, .012); as.lineTo(0, .012); const af = new THREE.Mesh(new THREE.ShapeGeometry(as).rotateX(Math.PI / 2), am); am.side = THREE.DoubleSide; this.arrow.add(af); this.arrow.position.set(2.0, 0, 1.15);
    this.mirror.add(this.arrow); g.add(this.mound, this.ground, this.grid, this.plate, this.home); this.show = { ground: true, grid: true, mound: true }; this.setMound(true);
  }
  h(x, z) { // 表示用曲面: 前方は規則の傾斜、周縁へ滑らかに接続
    const cx = .457, r = Math.hypot(x - cx, z), e = 1 - smooth(1.35, 2.743, r), f = groundY(Math.max(x, 0), true); const back = x < 0 ? -.0 * x : 0; const flat = -.254; const edge = Math.abs(z) > .95 || x < -.5 ? e : 1; const zz = smooth(.55, 2.7, Math.abs(z)), xb = x < -.45 ? smooth(.45, 2.3, -x) : 0, w = Math.max(zz, xb); void edge; void back; return f + (flat - f) * w; }
  setMound(m) { if (this.isMound === m) return; this.isMound = m; const y = m ? -.254 : 0; this.ground.position.y = y - .002; this.grid.position.y = y + .001; this.home.position.y = y + .003; this.arrow.position.y = m ? groundY(2.0, true) - .03 : .004; this.arrow.rotation.z = 0; this.apply(); this.arrow.position.y = m ? this.h(2.72, 1.15) + .06 : .004; }
  apply() { const s = this.show; this.mound.visible = this.isMound && s.mound; this.ground.visible = s.ground; this.grid.visible = s.grid; }
}
function smooth(a, b, x) { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); }
