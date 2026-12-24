// 身体計測値。既定比率は de Leva (1996) の関節中心間長(上肢・下肢)に基づく教育用設定。
export const DEFAULT_BODY = { height: 180, mass: 80, upperArm: 31.0, forearm: 27.4, thigh: 43.7, shank: 44.9, trunk: 56.5, shoulderWidth: 38.0, pelvisWidth: 17.6 };
export const BODY_LIMITS = {
  height: [150, 210, '身長', 'cm'], mass: [45, 130, '体重', 'kg'], upperArm: [24, 40, '上腕長', 'cm'], forearm: [21, 35, '前腕長', 'cm'],
  thigh: [34, 54, '大腿長', 'cm'], shank: [34, 55, '下腿長', 'cm'], trunk: [46, 68, '体幹長', 'cm'], shoulderWidth: [30, 48, '肩幅(肩関節中心間)', 'cm'], pelvisWidth: [14, 23, '骨盤幅(股関節中心間)', 'cm'],
};
export function bodyForHeight(h, mass) {
  const k = h / 180, b = {}; for (const key in DEFAULT_BODY) b[key] = +(DEFAULT_BODY[key] * k).toFixed(1);
  b.height = h; b.mass = mass ?? +(80 * k * k).toFixed(1); return b;
}
/** m 単位のセグメント寸法 */
export function segmentLengths(b) {
  const k = b.height / 180, tk = b.trunk / DEFAULT_BODY.trunk;
  return {
    k, thigh: b.thigh / 100, shank: b.shank / 100, upperArm: b.upperArm / 100, forearm: b.forearm / 100,
    hipHalf: b.pelvisWidth / 200, shoulderHalf: b.shoulderWidth / 200,
    sacrum: 0.095 * tk, lumbar: 0.170 * tk, thorax: 0.300 * tk, neck: 0.095 * k, head: 0.205 * k,
    hand: 0.092 * k, finger: 0.10 * k,
    ankleH: 0.092 * k, heelBack: 0.055 * k, mtpFwd: 0.132 * k, mtpH: 0.022 * k, toe: 0.075 * k,
    scH: 0.262 * tk, scZ: 0.055 * k, scX: 0.022 * k, shY: 0.262 * tk, shZ: -0.008 * k,
    girth: Math.sqrt(b.mass / 80 / k),
  };
}
// de Leva (1996) 男性: [質量比, 近位端からの重心位置比]
export const SEGMENT_INERTIA = {
  head: [0.0694, 0.50], trunkUpper: [0.1596, 0.5066], trunkMiddle: [0.1633, 0.4502], trunkLower: [0.1117, 0.6115],
  upperArm: [0.0271, 0.5772], forearm: [0.0162, 0.4574], hand: [0.0061, 0.79], thigh: [0.1416, 0.4095], shank: [0.0433, 0.4395], foot: [0.0137, 0.4415],
};
