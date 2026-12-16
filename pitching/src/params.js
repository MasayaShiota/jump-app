// 初期設定値。区分: ②=文献記載値, ⑤=教育目的の仮定値（文献の報告範囲を参考に設定）
import { defaultBody } from './anthro.js';

export const STYLE_PRESETS = {
  set:    { tStart: -1150, tLift: -950, tMKH: -620, tHS: -500, legLift: 1.0, label: 'セットポジション' },
  windup: { tStart: -2000, tLift: -1050, tMKH: -650, tHS: -500, legLift: 1.1, label: 'ワインドアップ' },
  quick:  { tStart: -700,  tLift: -600, tMKH: -430, tHS: -380, legLift: 0.45, label: 'クイックモーション' },
};

export const SLOT_PRESETS = {
  over:  { latBR: 33, abdBR: 100,  fwdBR: 36, hzBR: 8,  pronBR: 10, label: 'オーバーハンド' },
  tq:    { latBR: 22, abdBR: 100, fwdBR: 32, hzBR: 8,  pronBR: 15, label: 'スリークォーター' },
  side:  { latBR: 0, abdBR: 100, fwdBR: 24, hzBR: 10, pronBR: 25, label: 'サイドハンド' },
  under: { latBR: -26, abdBR: 108, fwdBR: 50, hzBR: 14, pronBR: 35, label: 'アンダーハンド' },
};

// 動画参照フォーム：利用者提供の投球動画（右投手・セットポジション）の2D姿勢推定値に、
// 局面ごとの姿勢（FC〜フォロースルーの正規化時間上）が近づくよう tools/videofit.mjs で当てはめた値。
// 目標値は提供動画の2D推定（①に準ずるが3次元の実測ではない）、パラメータはそれに当てはめた値（docs/video-fit.md）。
export const VIDEO_PRESET = {
  slot: 'tq', pronBR: 15, hzBR: 8,
  strideRatio: 80, kneeFC: 48, tKE: 60, kneeBR: 27, pivotSink: 40, pelvisShift: 24, pivotDrag: 0.4,
  fwdFC: -5, fwdBR: 39, latFC: -15, latBR: 22, abdBR: 104, elbowFC: 90, legLift: 1.3,
};

export function defaultParams() {
  return {
    hand: 'R', style: 'set', slot: 'over', env: 'mound',
    body: defaultBody(180, 80),
    // ---- タイミング [ms, 踏み込み脚接地=0] ----
    ...pick(STYLE_PRESETS.set, ['tStart', 'tLift', 'tMKH', 'tHS', 'legLift']),
    tPS: -150, tPP: 28, pelvisVp: 650,        // 骨盤回旋開始・ピーク時刻・ピーク角速度 ⑤
    tTS: 0, tTP: 52, trunkVp: 1150,          // 胸郭 ⑤
    tMER: 115, tBR: 145,                       // MERはBRの約30ms前 ② Dillman 1993
    irVp: 6800, irFall: 10,                    // 肩内旋ピーク角速度 約7000deg/s ② Dillman 1993
    tES: 92, tEP: 141, elbowVp: 2700,          // 肘伸展 ⑤
    tKE: 35,                                   // 踏み込み脚膝伸展開始 ⑤
    followMs: 600,                             // BR→フォロースルー終了 ⑤
    // ---- ステップ ----
    strideRatio: 83, strideLateral: 8, footAngle: 15, // ⑤
    // ---- 下半身 ----
    pivotSink: 30, kneeFC: 48, kneeBR: 38, pelvisShift: 0, pivotDrag: 1.0, // ⑤
    // ---- 骨盤・体幹 ----
    pelvisCoil: -10, trunkCoil: -18, pelvisFinal: 110, trunkFinal: 128, // ⑤
    fwdFC: 0, latFC: -6, fwdBR: 36, latBR: 33,  // ⑤
    // ---- 上半身 ----
    takeback: 1.0, armCircle: 1.0, abdFC: 90, erFC: 50, elbowFC: 95, hzFC: -20,
    MER: 175,                                   // ② Dillman 1993
    abdBR: 100, hzBR: 8, pronBR: 10, elbowEnd: 18, releaseFwd: 0, gloveTuck: 1.0,
    // ---- 地面反力（模式図） ----
    grf: { pivotVert: 1.0, pivotAP: 0.35, strideVert: 1.5, strideBrake: 0.72, strideML: 0.15, scale: 0.35 },
    // ユーザー編集（キーフレーム差分）
    edits: [],
    linkTiming: true,
  };
}
export function pick(o, ks) { const r = {}; for (const k of ks) r[k] = o[k]; return r; }

// 各パラメータの区分と根拠（資料タブ・CSV用）
export const PARAM_INFO = [
  ['MER', '肩関節最大外旋角度', 'deg', '②', 'Dillman et al. 1993（エリート投手29名で約175°）'],
  ['irVp', '肩関節内旋ピーク角速度', 'deg/s', '②', 'Dillman et al. 1993（約7000°/s）'],
  ['tMER', 'MER時刻（BR前約30ms）', 'ms', '②', 'Dillman et al. 1993（リリース約30ms前から約80°内旋）'],
  ['grf.pivotAP', '軸脚の投球方向せん断力', 'BW', '②', 'MacWilliams et al. 1998（0.35 BW）'],
  ['grf.strideBrake', '踏み込み脚の制動力', 'BW', '②', 'MacWilliams et al. 1998（0.72 BW）'],
  ['grf.strideVert', '踏み込み脚の鉛直力ピーク', 'BW', '⑤', '仮定値。Guido & Werner 2012は約2.0 BWを報告（別標本のため混在させない）'],
  ['strideRatio', 'ステップ長身長比', '%', '⑤', '文献で報告される80〜85%前後を参考に設定'],
  ['kneeFC', '接地時踏み込み脚膝屈曲', 'deg', '⑤', '文献の報告範囲を参考に設定'],
  ['kneeBR', 'リリース時踏み込み脚膝屈曲', 'deg', '⑤', '同上'],
  ['pelvisVp', '骨盤最大回旋角速度', 'deg/s', '⑤', '同上'],
  ['trunkVp', '胸郭最大回旋角速度', 'deg/s', '⑤', '同上'],
  ['elbowVp', '肘最大伸展角速度', 'deg/s', '⑤', '同上'],
  ['abdFC', '接地時肩外転', 'deg', '⑤', '同上'],
  ['erFC', '接地時肩外旋', 'deg', '⑤', '同上'],
  ['elbowFC', '接地時肘屈曲', 'deg', '⑤', '同上'],
  ['fwdBR', 'リリース時体幹前傾', 'deg', '⑤', '同上'],
  ['latBR', 'リリース時体幹側屈（グローブ側）', 'deg', '⑤', '同上'],
  ['body.*', '身体寸法（身長比）', 'cm', '⑤', 'Drillis & Contini 1966 / Winter 2009 の身長比'],
];
