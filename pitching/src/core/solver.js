// 姿勢ソルバ: チャンネル値(角度・位置) → 全身の関節中心と姿勢(Quaternion)。
// 解剖学的ローカル座標: x=左, y=上(近位), z=前。ψ=0 は三塁方向, 90 は本塁方向(右投げ基準)。
import { Vector3 as V, Quaternion as Q, Matrix4 } from 'three';
const D = Math.PI / 180, R2D = 180 / Math.PI;
const X = new V(1, 0, 0), Y = new V(0, 1, 0), Z = new V(0, 0, 1);
const qx = a => new Q().setFromAxisAngle(X, a * D), qy = a => new Q().setFromAxisAngle(Y, a * D), qz = a => new Q().setFromAxisAngle(Z, a * D);
export const segQuat = (rot, fwd, lat) => qy(rot).multiply(qx(fwd)).multiply(qz(-lat));
/** segQuat の逆変換 → {rot,fwd,lat} deg */
export function segAngles(q) {
  const u = Y.clone().applyQuaternion(q), f = Z.clone().applyQuaternion(q), l = X.clone().applyQuaternion(q);
  // Q=RY RX RZ : f = RY·(0,-sinγ,cosγ)
  const fwd = Math.asin(Math.max(-1, Math.min(1, -f.y))) * R2D, rot = Math.atan2(f.x, f.z) * R2D, lat = Math.atan2(-l.y, u.y) * R2D;
  return { rot, fwd, lat };
}
export function basisQuat(x, y, z) { return new Q().setFromRotationMatrix(new Matrix4().makeBasis(x, y, z)); }

/** マウンド面の高さ(プレート上面=0)。公認規則: プレート前6インチ以降 1ft につき1in 下降 */
export function groundY(x, mound) { return !mound ? 0 : -Math.min(0.254, Math.max(0, (x - 0.152) / 12)); }
export function groundSlope(x, mound) { return mound && x > 0.152 && x < 3.2 ? Math.atan(1 / 12) * R2D : 0; }

/** 2リンクIK。戻り値 {mid, reach(比), dir} */
function twoBone(a, c, l1, l2, pole) {
  const ac = c.clone().sub(a); let d = ac.length(); const reach = d / (l1 + l2);
  const dir = ac.divideScalar(d || 1); d = Math.min(d, (l1 + l2) * 0.9995); d = Math.max(d, Math.abs(l1 - l2) + 1e-4);
  const p = pole.clone().addScaledVector(dir, -pole.dot(dir)); if (p.lengthSq() < 1e-8) p.set(0, -1, 0); p.normalize();
  const cosA = (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), sinA = Math.sqrt(Math.max(0, 1 - cosA * cosA));
  return { mid: a.clone().addScaledVector(dir, l1 * cosA).addScaledVector(p, l1 * sinA), end: a.clone().addScaledVector(dir, d), reach, pole: p };
}

/* ---------- 肩: 胸郭に対する 水平外転β → 外転α → 外旋θ (Y-X-Y 型オイラー) ----------
   side=-1 右, +1 左。lat=側方軸, 0°ER は外転90°で前腕が前方水平、90°ERで鉛直上方。 */
export function armFK(sh, qT, side, L, a) {
  const lat = X.clone().multiplyScalar(side), cb = Math.cos(a.hab * D), sb = Math.sin(a.hab * D), ca = Math.cos(a.abd * D), sa = Math.sin(a.abd * D);
  const hor = lat.clone().multiplyScalar(cb).addScaledVector(Z, -sb);
  const d = Y.clone().multiplyScalar(-ca).addScaledVector(hor, sa);
  const fwd = Z.clone().multiplyScalar(cb).addScaledVector(lat, sb), up = Y.clone().multiplyScalar(sa).addScaledVector(hor, ca);
  const ct = Math.cos(a.er * D), st = Math.sin(a.er * D), b = fwd.multiplyScalar(ct).addScaledVector(up, st);
  d.applyQuaternion(qT); b.applyQuaternion(qT);
  return armFromDirs(sh, d, b, side, L, a);
}
function armFromDirs(sh, d, b, side, L, a) {
  const ce = Math.cos(a.elb * D), se = Math.sin(a.elb * D);
  const f = d.clone().multiplyScalar(ce).addScaledVector(b, se), g = d.clone().multiplyScalar(-se).addScaledVector(b, ce);
  const elbow = sh.clone().addScaledVector(d, L.upperArm), wrist = elbow.clone().addScaledVector(f, L.forearm);
  // 上腕: y=近位方向(-d), z=屈側(b)
  const qU = basisQuat(new V().crossVectors(d.clone().negate(), b), d.clone().negate(), b);
  const p0 = new V().crossVectors(g, f).multiplyScalar(-side); // 中間位の手掌方向(右: g×f)
  const cp = Math.cos(a.pro * D), sp = Math.sin(a.pro * D);
  const palm = p0.clone().multiplyScalar(cp).addScaledVector(g, -sp), thumb = g.clone().multiplyScalar(cp).addScaledVector(p0, sp);
  const qF0 = basisQuat(new V().crossVectors(f.clone().negate(), g), f.clone().negate(), g); // 回内外なしの前腕
  const mkHand = (dir, pl) => basisQuat(new V().crossVectors(dir.clone().negate(), pl), dir.clone().negate(), pl);
  const qF = mkHand(f, palm); // 前腕遠位(z=手掌側)
  const cw = Math.cos(a.wf * D), sw = Math.sin(a.wf * D);
  let h = f.clone().multiplyScalar(cw).addScaledVector(palm, sw), pl = palm.clone().multiplyScalar(cw).addScaledVector(f, -sw);
  const cu = Math.cos(a.wu * D), su = Math.sin(a.wu * D); h = h.multiplyScalar(cu).addScaledVector(thumb, -su).normalize(); // 尺屈+
  const qH = mkHand(h, pl);
  return { sh, elbow, wrist, d, b, f, g, h, palm: pl, thumb, qU, qF0, qF, qH, handEnd: wrist.clone().addScaledVector(h, L.hand) };
}
/** 上腕方向d と 屈曲方向b(全体座標) → 肩角度 */
export function shoulderAngles(qT, side, d, b) {
  const inv = qT.clone().invert(), dl = d.clone().applyQuaternion(inv), bl = b.clone().applyQuaternion(inv);
  const abd = Math.acos(Math.max(-1, Math.min(1, -dl.y))) * R2D, hab = Math.atan2(-dl.z, dl.x * side) * R2D;
  const lat = X.clone().multiplyScalar(side), cb = Math.cos(hab * D), sb = Math.sin(hab * D), ca = Math.cos(abd * D), sa = Math.sin(abd * D);
  const hor = lat.clone().multiplyScalar(cb).addScaledVector(Z, -sb), fwd = Z.clone().multiplyScalar(cb).addScaledVector(lat, sb), up = Y.clone().multiplyScalar(sa).addScaledVector(hor, ca);
  let er = Math.atan2(bl.dot(up), bl.dot(fwd)) * R2D; if (er < -130) er += 360;
  return { abd, hab, er, flex: Math.atan2(dl.z, -dl.y) * R2D };
}
function armIKTo(arm, sh, target, side, L, a, qT) { // FK結果の肘をポールとして手関節を target へ
  const pole = arm.elbow.clone().sub(sh), ik = twoBone(sh, target, L.upperArm, L.forearm, pole);
  const d = ik.mid.clone().sub(sh).normalize(), f = ik.end.clone().sub(ik.mid).normalize();
  let b = f.clone().addScaledVector(d, -f.dot(d)); if (b.lengthSq() < 1e-8) b.copy(arm.b); b.normalize();
  const elb = Math.acos(Math.max(-1, Math.min(1, d.dot(f)))) * R2D, a2 = { ...a, elb };
  Object.assign(a2, shoulderAngles(qT, side, d, b));
  return [armFromDirs(sh, d, b, side, L, a2), a2];
}

/* ---------- 下肢 ---------- */
export function hipAngles(qP, side, d, ant) { // d:大腿方向(遠位), ant:大腿前方
  const inv = qP.clone().invert(), dl = d.clone().applyQuaternion(inv), al = ant.clone().applyQuaternion(inv);
  const abd = Math.asin(Math.max(-1, Math.min(1, dl.x * side))) * R2D, flex = Math.atan2(dl.z, -dl.y) * R2D;
  const r = al.applyQuaternion(qz(-0)).applyQuaternion(new Q().setFromAxisAngle(X, flex * D)); // 屈曲を戻す
  r.applyQuaternion(new Q().setFromAxisAngle(Z, -abd * D * side));
  return { flex, abd, rot: Math.atan2(r.x * side, r.z) * R2D };
}
export function thighDirs(qP, side, h) {
  const q = new Q().setFromAxisAngle(X, -h.flex * D).multiply(new Q().setFromAxisAngle(Z, h.abd * D * side)).multiply(new Q().setFromAxisAngle(Y, h.rot * D * side));
  return { d: new V(0, -1, 0).applyQuaternion(q).applyQuaternion(qP), ant: new V(0, 0, 1).applyQuaternion(q).applyQuaternion(qP) };
}
function footPose(L, x, y, z, yaw, pit, slope) { // MTP基準
  const q = qy(yaw).multiply(qx(pit));
  if (slope) q.premultiply(new Q().setFromAxisAngle(Z, -slope * D));
  const mtp = new V(x, y + L.mtpH, z);
  const ankle = new V(0, L.ankleH - L.mtpH, -L.mtpFwd).applyQuaternion(q).add(mtp);
  const heel = new V(0, -L.mtpH, -L.mtpFwd - L.heelBack).applyQuaternion(q).add(mtp);
  return { q, mtp, ankle, heel, toeFlex: 0 };
}
/** 軸足: 足関節底屈 rpf と足趾屈曲 rtf を下腿に対して保つ。足先(趾尖・MTP)の最下点を床+rfy に置く。 */
function holdFoot(f0, leg0, c, L, mound, solve) {
  const w = Math.min(1, c.rhold), lift = c.rfy * L.k, tf = f0.toeFlex * (1 - w) - c.rtf * w, x = c.rfx * L.k, z = c.rfz * L.k; let leg = leg0, f = f0;
  const y0 = groundY(x, mound) + lift, rel = qy(-(c.k_rfyaw || 0)).multiply(qx(c.rpf));
  for (let i = 0; i < 6; i++) {
    const q = f0.q.clone().slerp(leg.qS.clone().multiply(rel), w), tip = new V(0, 0, L.toe).applyQuaternion(qx(-tf)).applyQuaternion(q);
    const down = -tip.y + 0.012 * L.k, d = down - L.mtpH, h = L.mtpH + (d + Math.sqrt(d * d + 0.0004)) / 2 * w; // なめらかな max
    const mtp = new V(x, y0 + h, z);
    f = { q, mtp, ankle: new V(0, L.ankleH - L.mtpH, -L.mtpFwd).applyQuaternion(q).add(mtp), heel: new V(0, -L.mtpH, -L.mtpFwd - L.heelBack).applyQuaternion(q).add(mtp), toeFlex: tf };
    leg = solve(f);
  }
  return f;
}
function solveLeg(hip, foot, L, pole, side, qP) {
  let ank = foot.ankle, ik = twoBone(hip, ank, L.thigh, L.shank, pole);
  const maxR = 0.993;
  if (ik.reach > maxR) { // 届かない場合は足部側を引き寄せる(MTPは床に残し踵を挙げる近似)
    ank = hip.clone().add(ank.clone().sub(hip).multiplyScalar(maxR / ik.reach)); ik = twoBone(hip, ank, L.thigh, L.shank, pole); ik.over = true;
  }
  return legFrom(hip, ik.mid, ank, foot, ik, side, qP, L);
}
function legFrom(hip, knee, ank, foot, ik, side, qP, L) {
  const d = knee.clone().sub(hip).normalize(), s = ank.clone().sub(knee).normalize();
  const flexAxis = new V().crossVectors(ik.pole, ank.clone().sub(hip)).normalize(); // 大腿の左向き軸(右手系: x=y×z)
  let ant = new V().crossVectors(flexAxis.clone(), d.clone().negate()); if (ant.dot(ik.pole) < 0) ant.negate(); ant.normalize();
  const xT = new V().crossVectors(d.clone().negate(), ant), qT = basisQuat(xT, d.clone().negate(), ant);
  const antS = new V().crossVectors(xT, s.clone().negate()).normalize(), qS = basisQuat(xT, s.clone().negate(), antS);
  const knf = Math.acos(Math.max(-1, Math.min(1, d.dot(s)))) * R2D;
  // 足関節: 下腿座標での足部方向。0=直角, 背屈+
  const ft = foot.mtp.clone().sub(ank); const q = foot.q.clone();
  const fl = Z.clone().applyQuaternion(q).applyQuaternion(qS.clone().invert());
  const ankAng = Math.atan2(fl.y, Math.hypot(fl.z, fl.x)) * R2D, footYaw = Math.atan2(fl.x, fl.z) * R2D * side;
  return { hip, knee, ankle: ank, mtp: foot.mtp, heel: foot.heel, qT, qS, qFoot: q, qToe: q.clone().multiply(qx(-(foot.toeFlex || 0))), toeFlex: foot.toeFlex || 0, d, s, ant, hipA: hipAngles(qP, side, d, ant), knee_: knf, ankleA: ankAng, footYaw, reach: ik.reach, over: !!ik.over };
}

/** セット姿勢(両手接合時)の前腕・手関節角 */
const JOIN = { lpro: 5, lwf: 8, rpro: 50, rwf: -14, rwu: 8 };
/** c: チャンネル値, L: 寸法, opt:{mound, legOff:{r,l}} , contact:{r,l} 0..1 */
export function solvePose(c, L, opt = {}) {
  const k = L.k, mound = opt.mound, hk = (L.thigh + L.shank) / (0.886), P = {};
  const gyP = groundY(c.px * k, mound);
  const qP = segQuat(c.prot, c.ptilt, c.plat), qT = segQuat(c.trot, c.tfwd, c.tlat), qH = segQuat(c.hrot, c.hfwd, c.hlat);
  let pel = new V(c.px * k, c.py * k * (1 + (hk / k - 1) * 0.95) + gyP * 0.9, c.pz * k);
  // 足部
  const mk = (p) => { const x = c[p + 'fx'] * k, z = c[p + 'fz'] * k, lift = c[p + 'fy'] * k, near = Math.max(0, 1 - lift / 0.12);
    const f = footPose(L, x, groundY(x, mound) + lift, z, c[p + 'fyaw'], c[p + 'fpit'], groundSlope(x, mound) * near);
    // 踵が床面を貫通しない
    f.toeFlex = Math.max(0, Math.min(55, c[p + 'fpit'])) * Math.max(0, 1 - lift / 0.06);
    const hy = f.heel.y - groundY(f.heel.x, mound); if (hy < 0 && c[p + 'fpit'] < 0) { f.mtp.y -= hy; f.ankle.y -= hy; f.heel.y -= hy; } return f; };
  let fR = mk('r'); const fL = mk('l');
  const poleOf = p => new V(Math.sin(c[p + 'kaz'] * D) * Math.cos(c[p + 'kel'] * D), Math.sin(c[p + 'kel'] * D), Math.cos(c[p + 'kaz'] * D) * Math.cos(c[p + 'kel'] * D));
  const hipAt = side => new V(side * L.hipHalf, 0, 0).applyQuaternion(qP).add(pel);
  let legR = solveLeg(hipAt(-1), fR, L, poleOf('r'), -1, qP);
  if (c.rhold > .001) { fR = holdFoot(fR, legR, c, L, mound, f => solveLeg(hipAt(-1), f, L, poleOf('r'), -1, qP)); legR = solveLeg(hipAt(-1), fR, L, poleOf('r'), -1, qP); }
  let legL = solveLeg(hipAt(1), fL, L, poleOf('l'), 1, qP);
  // 下肢の角度調整(FK) → 接地足は固定し骨盤を移動(閉鎖性運動連鎖)
  const oR = opt.legOff?.r, oL = opt.legOff?.l;
  if (oR || oL) {
    const ct = opt.contact || { r: 0, l: 0 }, shift = new V(); let ws = 0; const res = {};
    for (const [p, side, leg, o, cw] of [['r', -1, legR, oR, ct.r], ['l', 1, legL, oL, ct.l]]) {
      if (!o) continue;
      const t = thighDirs(qP, side, { flex: leg.hipA.flex + o.hf, abd: leg.hipA.abd + o.ha, rot: leg.hipA.rot + o.hr });
      const kn = Math.max(1, leg.knee_ + o.kn), knee = leg.hip.clone().addScaledVector(t.d, L.thigh);
      const xT = new V().crossVectors(t.d.clone().negate(), t.ant), s = t.d.clone().applyAxisAngle(xT, kn * D), ank = knee.clone().addScaledVector(s, L.shank);
      const dv = ank.clone().sub(leg.ankle); res[p] = { ank, pole: t.ant, cw, o }; shift.addScaledVector(dv, -cw); ws += cw;
      // 接地足の足関節角: 足を床に固定したまま、膝角を保って脚全体を足関節まわりに傾ける
      if (o.an && cw > 0) { const f = p === 'r' ? fR : fL, qd = new Q().setFromAxisAngle(X.clone().applyQuaternion(f.q), o.an * D * cw), r = leg.hip.clone().sub(ank); shift.add(r.clone().applyQuaternion(qd).sub(r)); res[p].pole = t.ant.clone().applyQuaternion(qd); }
    }
    if (ws > 1) shift.divideScalar(ws); pel.add(shift);
    const redo = (p, side, f0) => { const r = res[p], f = { q: f0.q.clone(), mtp: f0.mtp.clone(), ankle: f0.ankle.clone(), heel: f0.heel.clone(), toeFlex: f0.toeFlex }; let pole = poleOf(p);
      if (r) { const mv = r.ank.clone().sub(f0.ankle).add(shift).multiplyScalar(1 - r.cw); f.mtp.add(mv); f.ankle.add(mv); f.heel.add(mv); pole = r.pole;
        if (r.o.an) { const ax = X.clone().applyQuaternion(f.q), qd = new Q().setFromAxisAngle(ax, -r.o.an * D * (1 - r.cw)); f.q.premultiply(qd); f.mtp.sub(f.ankle).applyQuaternion(qd).add(f.ankle); f.heel.sub(f.ankle).applyQuaternion(qd).add(f.ankle); } }
      const low = Math.min(f.mtp.y - L.mtpH - groundY(f.mtp.x, mound), f.heel.y - groundY(f.heel.x, mound)); if (low < 0) { f.mtp.y -= low; f.ankle.y -= low; f.heel.y -= low; }
      return solveLeg(hipAt(side), f, L, pole, side, qP); };
    legR = redo('r', -1, fR); legL = redo('l', 1, fL);
  }
  // 体幹
  const qLum = qP.clone().slerp(qT, 0.5);
  const l5 = new V(0, L.sacrum, -0.012 * k).applyQuaternion(qP).add(pel), thx = new V(0, L.lumbar, 0).applyQuaternion(qLum).add(l5);
  const c7 = new V(0, L.thorax, -0.01 * k).applyQuaternion(qT).add(thx);
  const qNeck = qT.clone().slerp(qH, 0.45), head = new V(0, L.neck, 0.022 * k).applyQuaternion(qNeck).add(c7);
  // 肩甲帯
  const scap = (side, pro, up, post = 0) => { const sc = new V(side * L.scX, L.scH, L.scZ), v = new V(side * (L.shoulderHalf - L.scX), L.shY - L.scH, L.shZ - L.scZ);
    const q = qy(-side * pro).multiply(qz(side * up * 0.55)); return { sc: sc.clone().applyQuaternion(qT).add(thx), sh: v.applyQuaternion(q).add(sc).applyQuaternion(qT).add(thx), q: qT.clone().multiply(q).multiply(qx(-post * 0.5)) }; };
  const sR = scap(-1, c.sPro, c.sUp, c.sPost), sL = scap(1, c.lPro, c.lUp);
  let aR = { hab: c.rhab, abd: c.rabd, er: c.rer, elb: c.relb, pro: c.rpro, wf: c.rwf, wu: c.rwu }, aL = { hab: c.lhab, abd: c.labd, er: c.ler, elb: c.lelb, pro: c.lpro, wf: c.lwf, wu: 0 };
  let arR = armFK(sR.sh, qT, -1, L, aR), arL = armFK(sL.sh, qT, 1, L, aL);
  if (c.join > 0.001) {
    const j = new V(c.jx, c.jy, c.jz).multiplyScalar(k), w = c.join;
    const tL = j.clone().add(new V(0.075 * k, 0.0, 0.035 * k)).applyQuaternion(qT).add(thx), mix = (a, b) => a + (b - a) * w;
    aL.wu = -24 * w; aL.pro = mix(aL.pro, JOIN.lpro); aL.wf = mix(aL.wf, JOIN.lwf); aR.wf = mix(aR.wf, JOIN.rwf); aR.wu = mix(aR.wu, JOIN.rwu);
    [arL, aL] = armIKTo(arL, sL.sh, arL.wrist.clone().lerp(tL, w), 1, L, aL, qT);
    // ボールをグラブのポケットへ: 手関節の目標位置を反復で求める
    const pocket = new V(0.0, -0.135, 0.062).multiplyScalar(k).applyQuaternion(arL.qH).add(arL.wrist), fk = arR; aR.pro = mix(aR.pro, JOIN.rpro); let tR = pocket.clone();
    for (let i = 0; i < 6; i++) { const off = arR.h.clone().multiplyScalar(0.122 * k).addScaledVector(arR.palm, 0.046 * k); tR = pocket.clone().sub(off);
      const r = armIKTo(fk, sR.sh, fk.wrist.clone().lerp(tR, w), -1, L, aR, qT); arR = r[0]; if (i === 5) aR = r[1]; }
  }
  if (c.join > 0.001 && c.kAny) { // 両手接合中のユーザー編集: IK 後の角度へ差分を加える
    const w = c.join, ad = (a, m) => { const r = { ...a }; for (const q in m) if (c['k_' + m[q]]) r[q] = (r[q] ?? 0) + c['k_' + m[q]] * w; return r; };
    aR = ad(aR, { hab: 'rhab', abd: 'rabd', er: 'rer', elb: 'relb' }); aL = ad(aL, { hab: 'lhab', abd: 'labd', er: 'ler', elb: 'lelb' }); arR = armFK(sR.sh, qT, -1, L, aR); arL = armFK(sL.sh, qT, 1, L, aL);
  }
  const sa = shoulderAngles(qT, -1, arR.d, arR.b); aR.flex = sa.flex; aL.flex = shoulderAngles(qT, 1, arL.d, arL.b).flex;
  // 投球手中のボール中心。リリース直前 8ms で指先へ転がる(Matsuo et al. 2018)
  const roll = c.roll || 0, ball = arR.wrist.clone().addScaledVector(arR.h, (0.122 + 0.030 * roll) * k).addScaledVector(arR.palm, 0.046 * k);
  return { pel, qP, qLum, qT, qNeck, qH, l5, thx, c7, head, headTop: new V(0, L.head * 0.9, 0.01).applyQuaternion(qH).add(head), scR: sR, scL: sL, armR: arR, armL: arL, angR: aR, angL: aL, legR, legL, ball, ground: { mound } };
}
