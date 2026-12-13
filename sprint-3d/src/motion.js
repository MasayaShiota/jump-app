// 運動生成：キーフレーム補間 → 順運動学 → 接地拘束（滑り防止）→ 遊脚IK（地面貫通防止）
import * as THREE from 'three';
import { MODES, CHANNELS, CH, DELEVA, SEG } from './data.js';
import { makePeriodicSpline, hermite, warp } from './spline.js';
import { buildRig, applyPose, wpos } from './rig.js';

const R2D = 180 / Math.PI;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const mod = (x, m = 100) => ((x % m) + m) % m;
const SIDE_CH = CHANNELS.filter(c => !c.shared).map(c => c.id);
const SHARED_CH = CHANNELS.filter(c => c.shared).map(c => c.id);

const deep = o => JSON.parse(JSON.stringify(o));
function interp(xs, ys, x) {
  if (x <= xs[0]) return ys[0];
  for (let i = 1; i < xs.length; i++) if (x <= xs[i]) { const f = (x - xs[i - 1]) / ((xs[i] - xs[i - 1]) || 1e-9); return ys[i - 1] + f * (ys[i] - ys[i - 1]); }
  return ys[ys.length - 1];
}

export function defaultState(modeId) {
  const m = MODES[modeId];
  const st = { mode: modeId, events: { ...m.events }, shared: deep(m.shared), R: deep(m.side), L: {} };
  for (const id of SIDE_CH) st.L[id] = m.side[id].map(([t, v]) => [mod(t + 50), v]).sort((a, b) => a[0] - b[0]);
  return st;
}

// 参照動作：既定キーフレームを現在のイベントタイミングに合わせたもの（モード＋イベントごとにキャッシュ）
// 支持期の重心高の目標には、参照動作に対する脚長の差（キーフレーム編集の効果）を加算する
const REF = new Map();
function refMotion(mode, events) {
  const key = mode + JSON.stringify(events);
  if (REF.has(key)) return REF.get(key);
  const m = new Motion({ ref: true });
  m.mode = mode;
  const st = defaultState(mode);
  remapKeys(st, st.events, { ...events });
  st.events = { ...events };
  m.st = st;
  m.rebuild();
  REF.set(key, m);
  if (REF.size > 8) REF.delete(REF.keys().next().value);
  return m;
}

export class Motion {
  constructor(opts = {}) {
    this.isRef = !!opts.ref;
    this.rig = buildRig(false);
    if (this.isRef) return;
    this.states = { maxv: defaultState('maxv'), accel: defaultState('accel') };
    this.setMode('maxv');
  }
  setMode(id) {
    this.mode = id;
    this.st = this.states[id];
    this.rebuild();
  }
  resetAll() {
    this.states[this.mode] = defaultState(this.mode);
    this.st = this.states[this.mode];
    this.rebuild();
  }
  resetChannel(side, id) {
    const d = defaultState(this.mode);
    // 現在のイベントタイミングに合わせて既定キーをワープ
    const tmp = { events: d.events, shared: d.shared, R: d.R, L: d.L };
    remapKeys(tmp, d.events, this.st.events);
    if (CH[id].shared) this.st.shared[id] = tmp.shared[id];
    else this.st[side][id] = tmp[side][id];
    this.rebuild();
  }
  get strideTime() { return MODES[this.mode].strideTime; }
  get events() { return this.st.events; }

  keysOf(side, id) { return CH[id].shared ? this.st.shared[id] : this.st[side][id]; }

  // 現在の位相にキーを設定（近傍キーがあれば更新）
  setKey(side, id, phase, value) {
    const keys = this.keysOf(side, id);
    const disp = phase;
    phase = this.keyTime(side, id, phase);
    value = clamp(Math.round(value), CH[id].min, CH[id].max);
    phase = Math.round(mod(phase) * 10) / 10;
    let k = keys.find(e => Math.min(Math.abs(e[0] - phase), 100 - Math.abs(e[0] - phase)) < 0.6);
    if (k) k[1] = value; else { k = [phase, value]; keys.push(k); keys.sort((a, b) => a[0] - b[0]); }
    this.rebuild();
    // 支持期の時間ワープはキーフレームに依存するため、保存したキーが表示上の局面に
    // 一致するようキーの位置（キーフレーム時間）を補正する（他のキーは変更しない）
    if (CH[id].shared) return;
    const u0 = k[0];
    for (let it = 0; it < 8; it++) {
      const u = Math.round(mod(this.keyTime(side, id, disp)) * 10) / 10;
      if (Math.abs(u - k[0]) < 0.05) break;
      if (Math.abs(u - u0) > 4) break;
      const nb = keys.find(e => e !== k && Math.abs(e[0] - u) < 0.6);
      if (nb) { // 表示上の局面に既存キーがある場合は、そのキーの値を更新して統合
        nb[1] = value; keys.splice(keys.indexOf(k), 1); this.rebuild(); break;
      }
      k[0] = u;
      keys.sort((a, b) => a[0] - b[0]);
      this.rebuild();
    }
  }
  deleteKeyNear(side, id, phase) {
    const keys = this.keysOf(side, id);
    phase = this.keyTime(side, id, phase);
    if (keys.length <= 2) return false;
    let best = -1, bd = 1e9;
    keys.forEach((e, i) => { const d = Math.min(Math.abs(e[0] - phase), 100 - Math.abs(e[0] - phase)); if (d < bd) { bd = d; best = i; } });
    if (best < 0 || bd > 0.6) return false;
    keys.splice(best, 1);
    this.rebuild();
    return true;
  }
  hasKeyNear(side, id, phase) {
    phase = this.keyTime(side, id, phase);
    return this.keysOf(side, id).some(e => Math.min(Math.abs(e[0] - phase), 100 - Math.abs(e[0] - phase)) < 0.6);
  }

  // イベント変更 → キーフレームを区分線形にタイムワープ
  setEvent(id, value) {
    const ev = { ...this.st.events };
    ev[id] = value;
    const e = validateEvents(ev);
    const old = { ...this.st.events };
    remapKeys(this.st, old, e);
    this.st.events = e;
    this.rebuild();
  }

  rebuild() {
    this.spl = { shared: {}, R: {}, L: {} };
    for (const id of SHARED_CH) this.spl.shared[id] = makePeriodicSpline(this.st.shared[id]);
    for (const s of ['R', 'L']) for (const id of SIDE_CH) this.spl[s][id] = makePeriodicSpline(this.st[s][id]);
    this.bake();
  }

  angles(p) {
    const a = { R: {}, L: {} };
    for (const id of SHARED_CH) a[id] = clamp(this.spl.shared[id](p), CH[id].min, CH[id].max);
    for (const s of ['R', 'L']) {
      const u = this.warp(s, p);
      for (const id of SIDE_CH) a[s][id] = clamp(this.spl[s][id](u), CH[id].min, CH[id].max);
    }
    a.R.toe = 0; a.L.toe = 0;
    return a;
  }

  // 支持期の時間ワープ：支持脚の足部が身体に対してほぼ等速で後方へ移動するよう
  // キーフレーム時間（u）を表示時間（p）へ対応付ける（水平速度の不自然な増減を抑制）
  warp(s, p) {
    const W = this.warpTab && this.warpTab[s];
    if (!W) return p;
    const off = s === 'R' ? 0 : 50, q = mod(p - off);
    if (q > W.TO) return p;
    return mod(interp(W.P, W.U, q) + off);
  }
  unwarp(s, u) {
    const W = this.warpTab && this.warpTab[s];
    if (!W) return u;
    const off = s === 'R' ? 0 : 50, q = mod(u - off);
    if (q > W.TO) return u;
    return mod(interp(W.U, W.P, q) + off);
  }
  // UI 用：表示時間 p におけるチャンネル値（キーフレーム補間値）
  value(side, id, p) {
    return CH[id].shared ? this.spl.shared[id](p) : this.spl[side][id](this.warp(side, p));
  }
  keyTime(side, id, p) { return CH[id].shared ? p : this.warp(side, p); }
  displayTime(side, id, u) { return CH[id].shared ? u : this.unwarp(side, u); }

  stanceOf(p) {
    const TO = this.st.events.TO;
    return { R: mod(p) <= TO, L: mod(p - 50) <= TO };
  }

  // 局所（ルート原点）での姿勢を作り、支持脚の足趾を地面と平行にする
  poseLocal(p, a, stance) {
    const rig = this.rig;
    applyPose(rig, a, new THREE.Vector3());
    let changed = false;
    const TO = this.st.events.TO;
    for (const s of ['R', 'L']) {
      if (!stance[s]) {
        // 遊脚：離地直後・接地直前は足趾角度を滑らかに遷移
        if (this.toeEnds) {
          const q = mod(p - (s === 'R' ? 0 : 50));
          const sm = u => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); };
          const t = this.toeEnds[s].TO * (1 - sm((q - TO) / 9)) + this.toeEnds[s].TD * sm((q - 93) / 7);
          if (Math.abs(t) > 0.01) { a[s].toe = t; changed = true; }
        }
        continue;
      }
      const h = wpos(rig, 'heel' + s), m = wpos(rig, 'mtpSole' + s);
      const pitch = Math.atan2(m.y - h.y, Math.hypot(m.x - h.x, m.z - h.z)) * R2D;
      a[s].toe = clamp(-pitch, -15, 85);
      changed = true;
    }
    if (changed) applyPose(rig, a, new THREE.Vector3());
  }

  footLocal(s) {
    const rig = this.rig;
    const h = wpos(rig, 'heel' + s), m = wpos(rig, 'mtpSole' + s), t = wpos(rig, 'toeTip' + s);
    return { mtp: m, minY: Math.min(h.y, m.y, t.y) };
  }

  bake() {
    const TO = this.st.events.TO;
    this.toeEnds = null;
    this.warpTab = null;
    const ref = this.isRef ? null : refMotion(this.mode, this.st.events);
    {
      const M = 80, tab = {};
      for (const s of ['R', 'L']) {
        const off = s === 'R' ? 0 : 50;
        const U = [], X = [];
        for (let j = 0; j <= M; j++) {
          const u = TO * j / M; const a = this.angles(off + u); const st = { R: false, L: false }; st[s] = true;
          this.poseLocal(off + u, a, st);
          let x = this.footLocal(s).mtp.x;
          if (j > 0) x = Math.min(x, X[j - 1] - 1e-6);
          U.push(u); X.push(x);
        }
        const P = [], UU = [];
        for (let i = 0; i <= M; i++) {
          const q = TO * i / M;
          const xt = X[0] + (X[M] - X[0]) * q / TO;
          // X は単調減少：xt に対応する u を線形補間で探す
          let k = 0; while (k < M - 1 && X[k + 1] > xt) k++;
          const f = (X[k] - xt) / ((X[k] - X[k + 1]) || 1e-9);
          P.push(q); UU.push(U[k] + clamp(f, 0, 1) * (U[k + 1] - U[k]));
        }
        tab[s] = { TO, P, U: UU };
      }
      this.warpTab = tab;
    }
    const toeAt = (s, p) => { const a = this.angles(p); const st = { R: false, L: false }; st[s] = true; this.poseLocal(p, a, st); return a[s].toe; };
    this.toeEnds = { R: { TO: toeAt('R', TO), TD: toeAt('R', 0) }, L: { TO: toeAt('L', 50 + TO), TD: toeAt('L', 50) } };
    const eps = 0.05;
    const footAt = (s, p) => {
      const a = this.angles(p); const st = { R: false, L: false }; st[s] = true;
      this.poseLocal(p, a, st); const f = this.footLocal(s);
      return { x: f.mtp.x, z: f.mtp.z, y: -f.minY };
    };
    const dfoot = (s, p) => {
      const f1 = footAt(s, p + eps), f0 = footAt(s, p - eps);
      return { x: -(f1.x - f0.x) / (2 * eps), y: 0, z: -(f1.z - f0.z) / (2 * eps) };
    };
    const minV = 0.002; // 前進速度の下限 [m/%]
    const T = this.strideTime, g = 9.81;
    const fR0 = footAt('R', 0), fRTO = footAt('R', TO);
    this.anchorR = { x: fR0.x, z: fR0.z };
    const rTO = new THREE.Vector3(this.anchorR.x - fRTO.x, fRTO.y, this.anchorR.z - fRTO.z);
    const vTO = dfoot('R', TO); vTO.x = Math.max(vTO.x, minV);
    const v50 = dfoot('L', 50); v50.x = Math.max(v50.x, minV);
    const fL50 = footAt('L', 50), fLTO = footAt('L', 50 + TO);
    // 滞空中の水平移動：支持期の平均前進速度を維持（水平方向の運動量保存の近似）
    const vAvgR = Math.max((fR0.x - fRTO.x) / TO, minV);
    const vAvgL0 = Math.max((fL50.x - fLTO.x) / TO, minV);
    // 支持期は時間ワープにより等速なので、滞空期の端点速度も平均速度に一致させる
    vTO.x = vAvgR; v50.x = vAvgL0;
    const x50 = rTO.x + vAvgR * (50 - TO);
    this.anchorL = { x: x50 + fL50.x, z: fL50.z };
    const r50 = new THREE.Vector3(x50, fL50.y, 0);
    const rLTO = new THREE.Vector3(this.anchorL.x - fLTO.x, fLTO.y, this.anchorL.z - fLTO.z);
    const vLTO = dfoot('L', 50 + TO); vLTO.x = Math.max(vLTO.x, minV);
    const v0 = dfoot('R', 0); v0.x = Math.max(v0.x, minV);
    const vAvgL = vAvgL0;
    vLTO.x = vAvgL; v0.x = vAvgR;
    const x100 = rLTO.x + vAvgL * (50 - TO);
    this.L = x100; // ストライド長 [m]
    const r100 = new THREE.Vector3(x100, fR0.y, 0);
    // 鉛直：滞空期は放物線（重力加速度 g）。支持期はその速度に C1 接続する3次曲線
    const ball = (y0, y1, dp) => {
      const dt = dp / 100 * T;
      const vy0 = (y1 - y0) / dt + g * dt / 2;
      return [vy0 * T / 100, (vy0 - g * dt) * T / 100];
    };
    const [u0, u1] = ball(rTO.y, r50.y, 50 - TO);
    const [w0, w1] = ball(rLTO.y, r100.y, 50 - TO);
    vTO.y = u0; v50.y = u1; vLTO.y = w0;
    const v0b = { ...v0, y: w1 };
    this.flight = [
      { p0: TO, p1: 50, a: rTO, va: vTO, b: r50, vb: v50 },
      { p0: 50 + TO, p1: 100, a: rLTO, va: vLTO, b: r100, vb: v0b },
    ];
    this.stanceY = {
      R: { y0: fR0.y, m0: w1, y1: fRTO.y, m1: u0 },
      L: { y0: fL50.y, m0: u1, y1: fLTO.y, m1: w0 },
    };
    // 支持期の重心高の目標に、利用者が変更したキーフレームの影響を反映する：
    // 既定キーフレームに対する「脚長（足底〜ルート高）」の差を加算（両端は0に戻す）
    const NH = 40;
    const hk = {};
    for (const s of ['R', 'L']) {
      const off = s === 'R' ? 0 : 50;
      hk[s] = [];
      for (let i = 0; i <= NH; i++) hk[s].push(footAt(s, off + TO * i / NH).y);
    }
    this.hk = hk;
    this.stanceRes = null;
    if (ref) {
      const res = {};
      for (const s of ['R', 'L']) {
        const d = hk[s].map((v, i) => v - ref.hk[s][i]);
        res[s] = d.map((v, i) => v - (d[0] * (1 - i / NH) + d[NH] * i / NH));
      }
      this.stanceRes = res;
    }
    if (this.isRef) return;
    this.sample();
  }

  flightRoot(p) {
    const f = p < 50 ? this.flight[0] : this.flight[1];
    const dt = f.p1 - f.p0, s = (p - f.p0) / dt;
    return new THREE.Vector3(
      hermite(f.a.x, f.va.x, f.b.x, f.vb.x, dt, s),
      hermite(f.a.y, f.va.y, f.b.y, f.vb.y, dt, s),
      hermite(f.a.z, f.va.z, f.b.z, f.vb.z, dt, s),
    );
  }

  // 完全な評価（表示用）：最終角度・ルート位置
  evaluate(p) {
    p = mod(p);
    const TO = this.st.events.TO;
    const a = this.angles(p);
    const stance = this.stanceOf(p);
    this.poseLocal(p, a, stance);
    let root;
    const sup = stance.R ? 'R' : stance.L ? 'L' : null;
    if (sup) {
      // 支持期：重心高の滑らかな目標に合わせ、支持脚を IK で微調整（足部は地面に固定）
      const q = sup === 'R' ? p : mod(p - 50);
      const c = this.stanceY[sup];
      let yT = hermite(c.y0, c.m0, c.y1, c.m1, TO, q / TO);
      if (this.stanceRes) {
        const f = clamp(q / TO, 0, 1) * 40, i = Math.min(39, Math.floor(f)), r = this.stanceRes[sup];
        yT += r[i] + (r[i + 1] - r[i]) * (f - i);
      }
      for (let it = 0; it < 3; it++) {
        const e = yT + this.footLocal(sup).minY; // >0: 足が浮く
        if (Math.abs(e) < 0.0003) break;
        this.liftLeg(a, sup, -e);
        this.poseLocal(p, a, stance);
      }
      const f = this.footLocal(sup);
      const A = sup === 'R' ? this.anchorR : this.anchorL;
      root = new THREE.Vector3(A.x - f.mtp.x, -f.minY, A.z - f.mtp.z);
    } else {
      root = this.flightRoot(p);
    }
    // 遊脚の地面貫通を IK で防止
    for (const s of ['R', 'L']) {
      if (stance[s]) continue;
      for (let it = 0; it < 3; it++) {
        const y = root.y + this.footLocal(s).minY;
        if (y >= 0.003) break;
        this.liftLeg(a, s, 0.003 - y);
        applyPose(this.rig, a, new THREE.Vector3());
      }
    }
    // 表示座標（トレッドミル座標系：平均前進分を差し引く）
    const rootTm = root.clone(); rootTm.x -= this.L * p / 100;
    applyPose(this.rig, a, rootTm);
    return { p, a, stance, root: rootTm, worldX: root.x };
  }

  // 2リンクIK（矢状面近似）：足関節を d [m] 持ち上げ、足部の全体角度は保つ
  liftLeg(a, s, d) {
    const rig = this.rig;
    const H = wpos(rig, 'hip' + s), K = wpos(rig, 'knee' + s), A = wpos(rig, 'ankle' + s);
    const la = Math.hypot(K.x - H.x, K.y - H.y), lb = Math.hypot(A.x - K.x, A.y - K.y);
    const T = { x: A.x, y: A.y + d };
    let dist = Math.hypot(T.x - H.x, T.y - H.y);
    dist = clamp(dist, Math.abs(la - lb) + 1e-3, la + lb - 1e-4);
    const thOld = Math.atan2(K.x - H.x, -(K.y - H.y));
    const kOld = a[s].knee;
    const kNew = (Math.PI - Math.acos(clamp((la * la + lb * lb - dist * dist) / (2 * la * lb), -1, 1))) * R2D;
    const base = Math.atan2(T.x - H.x, -(T.y - H.y));
    const thNew = base + Math.acos(clamp((la * la + dist * dist - lb * lb) / (2 * la * dist), -1, 1));
    const dTh = (thNew - thOld) * R2D, dK = kNew - kOld;
    a[s].hipFlex += dTh;
    a[s].knee = clamp(kNew, 0, 155);
    a[s].ankle = clamp(a[s].ankle - dTh + dK, -60, 35);
  }

  // 身体重心（de Leva 1996）
  com(rig = this.rig, out = new THREE.Vector3()) {
    const P = n => wpos(rig, n);
    const seg = (p, d, c) => p.clone().lerp(d, c);
    out.set(0, 0, 0);
    let mt = 0;
    const acc = (v, m) => { out.addScaledVector(v, m); mt += m; };
    const C7 = P('C7');
    acc(seg(P('headTop'), C7, DELEVA.head.c), DELEVA.head.m);
    acc(seg(C7, P('T12'), DELEVA.upperTrunk.c), DELEVA.upperTrunk.m);
    acc(seg(P('T12'), P('L5'), DELEVA.midTrunk.c), DELEVA.midTrunk.m);
    acc(seg(P('L5'), P('pelvis'), DELEVA.lowerTrunk.c), DELEVA.lowerTrunk.m);
    for (const s of ['R', 'L']) {
      acc(seg(P('shoulder' + s), P('elbow' + s), DELEVA.upperArm.c), DELEVA.upperArm.m);
      acc(seg(P('elbow' + s), P('wrist' + s), DELEVA.forearm.c), DELEVA.forearm.m);
      acc(seg(P('wrist' + s), P('met3' + s), DELEVA.hand.c), DELEVA.hand.m);
      acc(seg(P('hip' + s), P('knee' + s), DELEVA.thigh.c), DELEVA.thigh.m);
      acc(seg(P('knee' + s), P('ankle' + s), DELEVA.shank.c), DELEVA.shank.m);
      acc(seg(P('heel' + s), P('toeTip' + s), DELEVA.foot.c), DELEVA.foot.m);
    }
    return out.multiplyScalar(1 / mt);
  }

  // 1サイクルを標本化：軌跡・算出イベント
  sample(N = 250) {
    const tr = { ankleR: [], ankleL: [], kneeR: [], kneeL: [], pelvis: [], com: [] };
    const hip = { R: [], L: [] }, kneeY = { R: [], L: [] }, pelY = [], comX = [];
    for (let i = 0; i <= N; i++) {
      const p = (i / N) * 100;
      const r = this.evaluate(p);
      for (const s of ['R', 'L']) {
        tr['ankle' + s].push(wpos(this.rig, 'ankle' + s));
        tr['knee' + s].push(wpos(this.rig, 'knee' + s));
        hip[s].push(r.a[s].hipFlex);
        kneeY[s].push(wpos(this.rig, 'knee' + s).y);
      }
      const pv = wpos(this.rig, 'pelvis');
      tr.pelvis.push(pv); pelY.push(pv.y);
      const c = this.com(); tr.com.push(c);
      comX.push({ p, c: c.x + this.L * p / 100 });
    }
    this.traj = tr;
    const argmax = (arr, from = 0, to = N) => { let b = from; for (let i = from; i <= to; i++) if (arr[i] > arr[b]) b = i; return b; };
    const argmin = (arr, from = 0, to = N) => { let b = from; for (let i = from; i <= to; i++) if (arr[i] < arr[b]) b = i; return b; };
    const ph = i => (i / N) * 100;
    const TO = this.st.events.TO;
    const calc = {};
    for (const s of ['R', 'L']) {
      const off = s === 'R' ? 0 : 50;
      // サイクルを各脚の接地から並べ替えて評価
      const rot = arr => arr.slice(0, N).map((_, i) => arr[(i + Math.round(off / 100 * N)) % N]);
      const h = rot(hip[s]), ky = rot(kneeY[s]), py = rot(pelY);
      const swingStart = Math.round(TO / 100 * N);
      calc[s] = {
        MHE: ph(argmin(h, 0, Math.round(N * 0.6))),
        MHF: ph(argmax(h, Math.round(N * 0.3), N - 1)),
        MVKD: ph(argmax(ky, swingStart, N - 1)),
        MVP: ph(argmax(py, Math.round((50 + TO) / 100 * N), N - 1)),
      };
      // FS：身体重心が接地点（MTP）の真上を通過する時点
      const A = s === 'R' ? this.anchorR.x : this.anchorL.x;
      let fs = null;
      for (let i = 0; i <= Math.round(TO / 100 * N); i++) {
        const idx = (i + Math.round(off / 100 * N)) % N;
        if (comX[idx].c >= A) { fs = ph(i); break; }
      }
      calc[s].FS = fs;
    }
    this.calcEvents = calc;
  }
}

export function validateEvents(e) {
  const r = v => Math.round(v * 10) / 10;
  e.TD = 0;
  e.TO = r(clamp(e.TO, 2, 48));
  e.FS = r(clamp(e.FS, 0.5, e.TO - 0.5));
  e.MHE = r(clamp(e.MHE, e.TO + 0.5, 97));
  e.MHF = r(clamp(e.MHF, e.MHE + 0.5, 99));
  e.MVKD = r(clamp(e.MVKD, 0, 99.9));
  e.MVP = r(clamp(e.MVP, 0, 99.9));
  return e;
}

// キーのタイムワープ（脚：TD,FS,TO,MHE,MHF の連鎖、体幹：両脚のTD,FS,TO）
export function remapKeys(st, oldE, newE) {
  const chain = e => [0, e.FS, e.TO, e.MHE, e.MHF, 100];
  const shared = e => [0, e.FS, e.TO, 50, 50 + e.FS, 50 + e.TO, 100];
  const fR = chain(oldE), tR = chain(newE);
  const wR = p => warp(p, fR, tR);
  const wL = p => mod(warp(mod(p - 50), fR, tR) + 50);
  const fS = shared(oldE), tS = shared(newE);
  const wS = p => warp(p, fS, tS);
  const apply = (keys, fn) => { for (const k of keys) k[0] = Math.round(fn(k[0]) * 10) / 10; keys.sort((a, b) => a[0] - b[0]); };
  for (const id of SIDE_CH) { apply(st.R[id], wR); apply(st.L[id], wL); }
  for (const id of SHARED_CH) apply(st.shared[id], wS);
}

export { SEG };
