// イベント検出。最大値系は時系列から自動検出する。順序は固定しない。
const argmax = (a, i0, i1, sgn = 1) => { let k = i0; for (let i = i0; i <= i1; i++) if (sgn * a[i] > sgn * a[k]) k = i; return k; };
/** 1ms格子の最大点を放物線近似で補間 */
export function refine(a, k) { if (k < 1 || k >= a.length - 1) return k; const d = a[k - 1] - 2 * a[k] + a[k + 1]; return Math.abs(d) < 1e-9 ? k : k + Math.max(-.5, Math.min(.5, .5 * (a[k - 1] - a[k + 1]) / d)); }

export const EVENT_DEFS = [
  ['START', '投球動作開始', 'Start', 'Start', '最初の動き出し。セットでは両足が接地し両手は胸前。', 'モデル始点'],
  ['MKH', '踏み込み脚の膝最大挙上', 'Maximum Knee Height', 'MKH', '軸脚に荷重し位置エネルギーを蓄える局面。身体重心はすでに本塁方向へゆっくり移動している。', '踏込脚膝関節中心の最高点'],
  ['HS', '両手の分離', 'Hand Separation', 'HS', '骨盤が投球方向へ動き始める頃に両手が割れ、投球腕と踏み込み脚の時間的調和をつくる。', '両手の接合解除時刻(設計値)'],
  ['FC', '踏み込み脚接地', 'Foot Contact', 'FC', '並進運動を踏み込み脚で受け止め、回転運動へ変換する起点。胸郭はまだ閉じている。', '踏込足が床面から3 mm未満となる時刻'],
  ['PPV', '骨盤最大回旋角速度', 'Peak Pelvis Angular Velocity', 'PPV', '運動連鎖の最初のピーク。FC後28–35%と報告される(Fortenbaugh 2009)。', '骨盤回旋角速度の最大'],
  ['MSEP', '骨盤と胸郭の最大回旋角度差', 'Max Hip-Shoulder Separation', 'Max Sep', '骨盤が先行し胸郭が遅れることで体幹筋群が伸張される。', '骨盤回旋角−胸郭回旋角の最大'],
  ['PTV', '上胴最大回旋角速度', 'Peak Upper Trunk Angular Velocity', 'PTV', '骨盤に遅れて胸郭が最大角速度に達する。FC後47–53%と報告される(Fortenbaugh 2009)。', '胸郭回旋角速度の最大'],
  ['MER', '投球側肩関節最大外旋', 'Maximum External Rotation', 'MER', '前腕が後方に取り残される「しなり」。肩甲上腕関節の外旋だけでなく肩甲骨後傾・胸椎伸展を含む複合角度。', '肩外旋角の最大'],
  ['PEV', '肘関節最大伸展角速度', 'Peak Elbow Extension Velocity', 'PEV', '体幹・上腕の減速に伴い前腕が加速される。リリース直前に生じる。', '肘伸展角速度の最大'],
  ['BR', 'ボールリリース', 'Ball Release', 'BR', '踏み込み脚が身体を支え、体幹は前傾・非投球側へ側屈。ボールが指先を離れる瞬間。', 'ボールが手指を離れる時刻(設計値)'],
  ['PIV', '肩関節最大内旋角速度', 'Peak Shoulder IR Velocity', 'PIV', '全身で最も速い関節運動の一つ。リリース前後に生じる。', '肩内旋角速度の最大'],
  ['MIR', '投球側肩関節最大内旋', 'Maximum Internal Rotation', 'MIR', '急激な内旋がほぼ終わり、肩後方筋群が遠心性に腕を減速する局面の終わり。', 'BR後150 ms以内で肩内旋角速度が最大値の3%を下回る最初の時刻(または外旋角最小)'],
  ['FT', 'フォロースルー終了', 'Follow-through', 'FT', '軸脚が前方へ着地し、体幹と腕の運動エネルギーを大きな筋群で吸収し終える。', '軸足の再接地(またはモデル終点)'],
].map(([id, ja, en, abbr, desc, def]) => ({ id, ja, en, abbr, desc, def }));

export function detectEvents(m) {
  const { t0, n, J, ang, seq, ch } = m, ix = t => Math.max(0, Math.min(n - 1, Math.round(t - t0))), T = i => t0 + i, ev = {};
  ev.START = t0; const ky = Float64Array.from({ length: n }, (_, i) => J.knL[i * 3 + 1]);
  // FC: 膝挙上後、足部が 3mm 未満
  const k0 = argmax(ky, 0, ix(-60)); ev.MKH = T(refine(ky, k0));
  let i = k0; while (i < n - 1 && !(ch.lfy[i] < 0.003)) i++; ev.FC = T(i);
  let h = 0; while (h < n - 1 && ch.join[h] > 0.97) h++; ev.HS = T(h);
  ev.BR = m.tBR; const f = ix(ev.FC - 80), b = ix(m.tBR);
  ev.PPV = T(refine(seq.pelvis, argmax(seq.pelvis, f, ix(m.tBR + 20)))); ev.MSEP = T(refine(ang.sep, argmax(ang.sep, ix(ev.FC - 200), b)));
  ev.PTV = T(refine(seq.trunk, argmax(seq.trunk, f, ix(m.tBR + 20)))); ev.MER = T(refine(ang.shER, argmax(ang.shER, ix(ev.FC), b)));
  ev.PEV = T(refine(seq.elbow, argmax(seq.elbow, ix(ev.FC + 20), ix(m.tBR + 25)))); const ip = argmax(seq.shoulder, ix(ev.MER), ix(m.tBR + 40)); ev.PIV = T(refine(seq.shoulder, ip));
  let q = ip; while (q < ix(m.tBR + 150) && seq.shoulder[q] > 0.03 * seq.shoulder[ip]) q++; ev.MIR = T(q);
  let e = ix(m.tBR + 200); while (e < n - 1 && !(ch.rfy[e] < 0.003)) e++; ev.FT = T(e);
  return ev;
}
export const PHASES = [
  ['WU', 'ワインドアップ期', 'Wind-up Phase', 'START', 'MKH', '#5B7DB1'], ['ST', 'ストライド期', 'Stride Phase', 'MKH', 'FC', '#3E9C8F'], ['AC', 'アームコッキング期', 'Arm Cocking Phase', 'FC', 'MER', '#E0A12E'],
  ['AA', 'アームアクセレレーション期', 'Arm Acceleration Phase', 'MER', 'BR', '#D9483B'], ['AD', 'アームディセレレーション期', 'Arm Deceleration Phase', 'BR', 'MIR', '#8E5BB5'], ['FT', 'フォロースルー期', 'Follow-through Phase', 'MIR', 'FT', '#7A8798'],
].map(([id, ja, en, a, b, color]) => ({ id, ja, en, a, b, color }));
export function phaseAt(m, t) { for (const p of PHASES) if (t < m.events[p.b]) return p; return PHASES[5]; }
