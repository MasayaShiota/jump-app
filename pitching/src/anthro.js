// 身体寸法と質量特性
// 比率は Drillis & Contini (1966) / Winter (2009, 4th ed.) の身長比、質量比は Dempster (1955) を Winter (2009) が整理した値。
// データ区分 ⑤（教育目的で仮定した数値: 文献の平均比率を一般化して適用）
export const RATIO = {
  upperArm: 0.186, forearm: 0.146, hand: 0.108, thigh: 0.245, shank: 0.246,
  footLen: 0.152, ankleH: 0.039, trunk: 0.288, shoulderW: 0.259, pelvisW: 0.191,
};
export const MASS = { // 体重比
  head: 0.081, thorax: 0.216, abdomen: 0.139, pelvis: 0.142,
  upperArm: 0.028, forearm: 0.016, hand: 0.006, thigh: 0.100, shank: 0.0465, foot: 0.0145,
};
export const COMF = { upperArm: 0.436, forearm: 0.430, hand: 0.506, thigh: 0.433, shank: 0.433 }; // 近位端からの比

export function defaultBody(height = 180, weight = 80) {
  const H = height / 100;
  return {
    height, weight,
    upperArm: +(RATIO.upperArm * H * 100).toFixed(1), forearm: +(RATIO.forearm * H * 100).toFixed(1),
    thigh: +(RATIO.thigh * H * 100).toFixed(1), shank: +(RATIO.shank * H * 100).toFixed(1),
    trunk: +(RATIO.trunk * H * 100).toFixed(1), shoulderW: +(RATIO.shoulderW * H * 100).toFixed(1),
    pelvisW: +(RATIO.pelvisW * H * 100).toFixed(1),
  };
}

// 寸法オブジェクト(cm)から内部用(m)の寸法を作る
export function anthro(b) {
  const H = b.height / 100;
  const trunk = b.trunk / 100;
  const A = {
    H, mass: b.weight,
    Lu: b.upperArm / 100, Lf: b.forearm / 100, Lh: RATIO.hand * H,
    L1: b.thigh / 100, L2: b.shank / 100,
    footLen: RATIO.footLen * H + 0.02, ankleH: RATIO.ankleH * H + 0.015,
    sw: b.shoulderW / 100, pw: b.pelvisW / 100,
    trunk,
  };
  A.hjc = 0.52 * A.pw;                 // 股関節中心間距離
  A.pelvisToL5 = 0.19 * trunk;         // 股関節中心中点→L5/S1
  A.Ll = 0.31 * trunk;                 // 腰部（L5〜T12）
  A.Lth = trunk - A.pelvisToL5 - A.Ll; // 胸郭（T12〜肩関節高）
  A.Ln = 0.05 * H;                     // 頸部
  A.headR = 0.06 * H;
  A.ghHalf = A.sw / 2 - 0.035;         // 肩峰幅→肩関節中心
  A.heel = 0.18 * A.footLen;           // 足関節から踵
  A.mtp = 0.72 * A.footLen - A.heel;   // 足関節からMTP
  A.toe = A.footLen - A.heel;          // 足関節からつま先
  const bmi = b.weight / (H * H), ref = 80 / (1.8 * 1.8);
  A.girth = Math.sqrt(bmi / ref) * (H / 1.8);
  A.ballR = 0.0368;
  return A;
}
