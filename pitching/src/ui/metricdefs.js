// 表示する指標と算出方法。cur: 時刻 t の値 / fix: 試技に対し1つの値
import { sampleAt } from '../core/metrics.js';
import { armSlotAt } from '../core/metrics.js';
import { vecAt } from '../core/motion.js';
const A = k => (m, t) => sampleAt(m.ang[k], t - m.t0), U = k => (m, t) => sampleAt(m.vel[k], t - m.t0), sd = m => m.cfg.hand === 'L' ? -1 : 1;
export const METRICS = [
  ['ステップ長', 'Stride length', 'cm', m => m.metrics.stride, 1, '開始時の軸足 足関節中心と、FC+25 ms の踏込足 足関節中心の水平距離'], ['ステップ長身長比', 'Stride / height', '%', m => m.metrics.stridePct, 1, 'ステップ長 ÷ 身長 × 100'],
  ['身体重心 X(本塁方向)', 'COM x', 'cm', (m, t) => vecAt(m.J.com, t - m.t0).x * 100, 0, '14体節の質量比と重心位置比(de Leva 1996, 男性)による加重平均。原点はプレート前縁中央'], ['身体重心 高さ', 'COM height', 'cm', (m, t) => vecAt(m.J.com, t - m.t0).y * 100, 0, '同上。プレート上面からの高さ'], ['身体重心 左右(+三塁側)', 'COM lateral', 'cm', (m, t) => vecAt(m.J.com, t - m.t0).z * 100 * sd(m), 0, '同上'],
  ['骨盤回旋角度', 'Pelvis rotation', '°', A('pelRot'), 0, '骨盤の前方軸を水平面へ投影した方位。0°=右投げでは三塁方向(左投げは一塁方向)、90°=本塁方向'], ['胸郭回旋角度', 'Upper trunk rotation', '°', A('trRot'), 0, '胸郭の前方軸の水平面方位。定義は骨盤と同じ'], ['骨盤–胸郭 回旋角度差', 'Hip–shoulder separation', '°', A('sep'), 0, '骨盤回旋角 − 胸郭回旋角'], ['骨盤回旋角速度', 'Pelvis angular velocity', '°/s', U('pelRot'), 0, '骨盤回旋角の中心差分(1000 Hz)'], ['胸郭回旋角速度', 'Trunk angular velocity', '°/s', U('trRot'), 0, '胸郭回旋角の中心差分(1000 Hz)'],
  ['体幹前傾角度', 'Trunk forward tilt', '°', A('trFwd'), 0, '回旋→前後傾→側屈の順(Y-X-Z)で分解した前後傾成分。鉛直=0'], ['体幹側屈角度(+グラブ側)', 'Trunk lateral tilt', '°', A('trLat'), 0, '同じ分解の側屈成分'], ['肩関節外旋角度', 'Shoulder external rotation', '°', A('shER'), 0, '胸郭に対する水平外転→外転→外旋の順の第3回転。外転90°で前腕が前方水平=0°、鉛直上方=90°。肩甲骨・胸椎の寄与を含む複合角度'], ['肩関節外転角度', 'Shoulder abduction', '°', A('shAbd'), 0, '体幹長軸(下向き)と上腕のなす角'], ['肘関節屈曲角度', 'Elbow flexion', '°', A('elb'), 0, '上腕と前腕の長軸のなす角。完全伸展=0'], ['踏み込み脚膝関節角度', 'Lead knee flexion', '°', A('lKnee'), 0, '大腿と下腿の長軸のなす角。完全伸展=0'],
  ['リリース高', 'Release height', 'cm', m => m.metrics.relH, 1, 'BR 時のボール中心の高さ。マウンドではフィールド面(プレート上面−25.4 cm)から'], ['リリース左右位置(+三塁側)', 'Release side', 'cm', m => m.metrics.relZ * sd(m), 1, 'BR 時のボール中心の左右位置。プレート中央=0'], ['エクステンション', 'Extension', 'cm', m => m.metrics.ext, 1, 'BR 時のボール中心とプレート前縁の投球方向距離'], ['アームスロット', 'Arm slot', '°', m => m.metrics.armSlot, 1, 'BR 時の前腕(肘→手関節)を前額面へ投影し水平線となす角。水平=0、上向き+'],
].map(([ja, en, unit, f, fix, how]) => ({ ja, en, unit, f, fix, how }));
void armSlotAt;
export const fmt = (v, u) => !Number.isFinite(v) ? '–' : (Math.abs(v) >= 1000 ? Math.round(v).toLocaleString() : u === '°/s' ? Math.round(v).toString() : v.toFixed(1)).replace('-', '−');
