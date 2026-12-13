// =============================================================
// データ定義：身体計測値・既定キーフレーム・イベント・文献
// 値の出典区分
//   'lit'    : 研究論文に記載された値（または記載値の単純換算）
//   'interp' : 文献の記載・傾向から補間/推定した値
//   'edu'    : 教育用に仮定した値（モデル作成者による設定）
// =============================================================

export const H = 1.80; // 身長 [m]（教育用仮定）
export const MASS = 75; // 体重 [kg]（教育用仮定）

// セグメント長 [m]：Winter (2009) の身長比に概ね基づき、モデル用に丸めた値（interp）
export const SEG = {
  ankleH: 0.075,   // 足底〜足関節中心
  shank: 0.44,
  thigh: 0.44,
  hipHalfWidth: 0.088,
  lumbarL5: 0.10,  // 股関節中心中点 → L5/S1
  lumbar: 0.13,    // L5/S1 → T12/L1（腰部）
  thorax: 0.30,    // T12/L1 → C7/T1（胸郭）
  neck: 0.085,     // C7 → C1（頸部）
  head: 0.225,     // C1 → 頭頂
  shoulderY: 0.25, // 胸郭基部から肩関節の高さ
  shoulderHalf: 0.185,
  upperArm: 0.32,
  forearm: 0.26,
  hand: 0.19,
  heelBack: 0.055, // 足関節から踵後端
  mtp: 0.150,      // 足関節から MTP 関節（前方）
  toe: 0.065,      // MTP → つま先
};

// de Leva (1996) 男性の身体部分慣性係数（質量比・質量中心位置[近位端からの比]）
// Table 4（男性）。原典との照合を推奨。
export const DELEVA = {
  head:     { m: 0.0694, c: 0.5976 }, // 頭頂→C7
  upperTrunk:{ m: 0.1596, c: 0.5066 },
  midTrunk: { m: 0.1633, c: 0.4502 },
  lowerTrunk:{ m: 0.1117, c: 0.6115 },
  upperArm: { m: 0.0271, c: 0.5772 },
  forearm:  { m: 0.0162, c: 0.4574 },
  hand:     { m: 0.0061, c: 0.7900 },
  thigh:    { m: 0.1416, c: 0.4095 },
  shank:    { m: 0.0433, c: 0.4459 },
  foot:     { m: 0.0137, c: 0.4415 },
};

// 角度チャンネル定義
// shared: 体幹・骨盤（左右共通）、side: 左右独立
export const CHANNELS = [
  { id: 'trunkLean',  jp: '体幹前傾角度', en: 'Trunk forward lean', shared: true,  min: -20, max: 80, joint: 'thorax',
    def: '胸郭セグメント（T12/L1→C7）の鉛直からの傾き。前傾を正。' },
  { id: 'thoraxRot',  jp: '胸郭回旋角度', en: 'Thorax rotation', shared: true,  min: -40, max: 40, joint: 'thorax',
    def: '鉛直軸まわりの胸郭の回旋（全体座標系）。右肩が前方へ出る向きを正。' },
  { id: 'pelvisTilt', jp: '骨盤前後傾角度', en: 'Pelvic tilt', shared: true,  min: -15, max: 50, joint: 'pelvis',
    def: '骨盤座標系の鉛直からの傾き（全体座標系）。前傾を正。' },
  { id: 'pelvisRot',  jp: '骨盤回旋角度', en: 'Pelvic rotation', shared: true,  min: -30, max: 30, joint: 'pelvis',
    def: '鉛直軸まわりの骨盤の回旋（全体座標系）。右股関節が前方へ出る向きを正。' },
  { id: 'hipFlex',    jp: '股関節 屈曲(+)/伸展(−)', en: 'Hip flexion/extension', min: -40, max: 130, joint: 'hip',
    def: '骨盤に対する大腿の矢状面角度。立位中間位を0°、屈曲を正、伸展を負。' },
  { id: 'hipAbd',     jp: '股関節 外転(+)/内転(−)', en: 'Hip abduction/adduction', min: -30, max: 45, joint: 'hip',
    def: '骨盤に対する大腿の前額面角度。外転を正。' },
  { id: 'hipRot',     jp: '股関節 内旋(+)/外旋(−)', en: 'Hip internal/external rotation', min: -40, max: 40, joint: 'hip',
    def: '大腿長軸まわりの回旋。内旋を正。' },
  { id: 'knee',       jp: '膝関節 屈曲角度', en: 'Knee flexion', min: 0, max: 155, joint: 'knee',
    def: '大腿に対する下腿の角度。完全伸展を0°、屈曲を正（過伸展は0°で制限）。' },
  { id: 'ankle',      jp: '足関節 背屈(+)/底屈(−)', en: 'Ankle dorsi/plantarflexion', min: -60, max: 35, joint: 'ankle',
    def: '下腿に対する足部の角度。足底が下腿長軸と直交する肢位を0°、背屈を正、底屈を負。' },
  { id: 'shoulder',   jp: '肩関節 屈曲(+)/伸展(−)', en: 'Shoulder flexion/extension', min: -90, max: 180, joint: 'shoulder',
    def: '胸郭に対する上腕の矢状面角度。上腕下垂位を0°、前方挙上（屈曲）を正。' },
  { id: 'elbow',      jp: '肘関節 屈曲角度', en: 'Elbow flexion', min: 0, max: 150, joint: 'elbow',
    def: '上腕に対する前腕の角度。完全伸展を0°、屈曲を正。' },
];
export const CH = Object.fromEntries(CHANNELS.map(c => [c.id, c]));

// イベント定義
export const EVENT_DEFS = [
  { id: 'TD',   jp: '接地', en: 'Touchdown', chain: true, fixed: true },
  { id: 'FS',   jp: 'フルサポート', en: 'Full Support', chain: true },
  { id: 'TO',   jp: '離地', en: 'Toe-off', chain: true },
  { id: 'MHE',  jp: '股関節最大伸展', en: 'Max Hip Extension', chain: true },
  { id: 'MHF',  jp: '股関節最大屈曲', en: 'Max Hip Flexion', chain: true },
  { id: 'MVKD', jp: '膝の最高点', en: 'Max Vertical Knee Displacement', chain: false },
  { id: 'MVP',  jp: '骨盤の最高点', en: 'Max Vertical Pelvis', chain: false },
];

// -------------------------------------------------------------
// 既定モーション
// keys: [位相%, 角度°]（右側）。左側は右側を50%ずらして生成。
// 体幹・骨盤（shared）は1サイクル全体で定義。
// -------------------------------------------------------------
export const MODES = {
  maxv: {
    id: 'maxv',
    jp: '最高疾走速度局面',
    en: 'Maximum Velocity',
    strideTime: 0.46, // 1サイクル（2歩）の実時間 [s]（教育用仮定）
    events: { TD: 0.0, FS: 5.4, TO: 20.0, MHE: 28.5, MHF: 74.8, MVKD: 75.8, MVP: 87.1 },
    shared: {
      trunkLean:  [[0, 13], [20, 15], [50, 13], [70, 15]],
      thoraxRot:  [[20, 0], [45, 9], [70, 0], [95, -9]],
      pelvisTilt: [[0, 13], [20, 16], [50, 13], [70, 16]],
      pelvisRot:  [[20, 0], [45, -7], [70, 0], [95, 7]],
    },
    side: {
      hipFlex:  [[0, 42], [5.4, 33], [10, 20], [20, -8], [28.5, -15], [40, 0], [55, 33], [65, 58], [74.8, 74], [87.1, 62], [95, 50]],
      hipAbd:   [[0, 0], [20, 3], [50, 7], [80, 2]],
      hipRot:   [[0, 1], [50, -3]],
      knee:     [[0, 24], [2, 33], [5, 42], [8, 45], [13, 38], [17, 26], [20, 18], [28.5, 42], [40, 100], [52, 128], [62, 118], [74.8, 82], [84, 50], [92, 28], [97, 22]],
      ankle:    [[0, -14], [2, -2], [5, 12], [8, 19], [11, 18], [15, 4], [20, -40], [28.5, -26], [45, -6], [60, 8], [75, 12], [90, 2], [97, -10]],
      shoulder: [[0, -48], [10, -58], [25, -30], [50, 55], [60, 63], [75, 30], [90, -30]],
      elbow:    [[0, 105], [10, 112], [30, 92], [50, 72], [60, 70], [78, 88], [90, 100]],
    },
  },
  accel: {
    id: 'accel',
    jp: '加速局面',
    en: 'Acceleration',
    strideTime: 0.42,
    events: { TD: 0.0, FS: 8.0, TO: 34.0, MHE: 40.0, MHF: 80.0, MVKD: 80.5, MVP: 97.5 },
    shared: {
      trunkLean:  [[0, 42], [17, 43], [34, 44], [50, 42], [67, 43], [84, 44]],
      thoraxRot:  [[20, 0], [45, 11], [70, 0], [95, -11]],
      pelvisTilt: [[0, 28], [34, 31], [50, 28], [84, 31]],
      pelvisRot:  [[20, 0], [45, -9], [70, 0], [95, 9]],
    },
    side: {
      hipFlex:  [[0, 50], [8, 40], [26, 9], [34, 0], [40, -7], [52, 8], [65, 50], [80, 90], [92, 70]],
      hipAbd:   [[0, -1], [20, 2], [50, 6], [80, 2]],
      hipRot:   [[0, 0], [50, -2]],
      knee:     [[0, 62], [8, 56], [20, 40], [28, 24], [34, 12], [40, 22], [52, 72], [62, 100], [72, 98], [80, 88], [92, 70]],
      ankle:    [[0, 10], [8, 14], [20, 6], [28, -14], [34, -44], [42, -22], [58, -2], [72, 8], [85, 10], [95, 0]],
      shoulder: [[0, -60], [12, -70], [34, -35], [50, 75], [62, 85], [82, 40], [94, -40]],
      elbow:    [[0, 115], [12, 125], [34, 95], [50, 75], [62, 70], [82, 90], [94, 108]],
    },
  },
};

// 文献（PubMed で書誌情報・DOI を確認済み）
export const REFERENCES = [
  { key: 'Nagahara2014', authors: 'Nagahara R, Matsubayashi T, Matsuo A, Zushi K', year: 2014,
    title: 'Kinematics of transition during human accelerated sprinting', journal: 'Biology Open, 3(8), 689–699',
    doi: '10.1242/bio.20148284',
    use: '加速局面の区分。初期加速区間では接地が身体重心の後方で、支持期に膝の屈曲が生じないこと（第1変移点以降に重心前方接地・支持期の膝屈曲が出現）。上部体幹角の最大値75.7±5.6°（第25歩、水平基準）。' },
  { key: 'Kugler2010', authors: 'Kugler F, Janshen L', year: 2010,
    title: 'Body position determines propulsive forces in accelerated running', journal: 'Journal of Biomechanics, 43(2), 343–348',
    doi: '10.1016/j.jbiomech.2009.07.041',
    use: '加速時の推進力の向きが離地時の身体前傾と強く相関（r = 0.93）。速い被験者ほど後方寄りの接地または長い接地時間を示す。' },
  { key: 'Bezodis2008', authors: 'Bezodis IN, Kerwin DG, Salo AIT', year: 2008,
    title: 'Lower-limb mechanics during the support phase of maximum-velocity sprint running', journal: 'Medicine & Science in Sports & Exercise, 40(4), 707–715',
    doi: '10.1249/MSS.0b013e318162d162',
    use: '最高速度局面の支持期：前半に股関節伸展筋、後半に足関節底屈筋が正の仕事。膝伸展筋の正の仕事は小さい。' },
  { key: 'Weyand2000', authors: 'Weyand PG, Sternlight DB, Bellizzi MJ, Wright S', year: 2000,
    title: 'Faster top running speeds are achieved with greater ground forces not more rapid leg movements', journal: 'Journal of Applied Physiology, 89(5), 1991–1999',
    doi: '10.1152/jappl.2000.89.5.1991',
    use: '最高速度 6.2–11.1 m/s の被験者間で遊脚時間に有意差なし。速さは地面へ加える力の大きさで決まる。' },
  { key: 'Clark2014', authors: 'Clark KP, Weyand PG', year: 2014,
    title: 'Are running speeds maximized with simple-spring stance mechanics?', journal: 'Journal of Applied Physiology, 117(6), 604–615',
    doi: '10.1152/japplphysiol.00174.2014',
    use: 'スプリンターの最高速度 10.4 ± 0.3 m/s。支持期前半に大きな鉛直力を加える非対称な力発揮。' },
  { key: 'Dorn2012', authors: 'Dorn TW, Schache AG, Pandy MG', year: 2012,
    title: 'Muscular strategy shift in human running: dependence of running speed on hip and ankle muscle performance', journal: 'Journal of Experimental Biology, 215(11), 1944–1956',
    doi: '10.1242/jeb.064527',
    use: '約7 m/s 以上ではストライド頻度の増加へ戦略が移行し、股関節周囲筋（腸腰筋・大殿筋・ハムストリングス）が遊脚期の脚の振りを加速。' },
  { key: 'Haugen2019', authors: 'Haugen T, McGhie D, Ettema G', year: 2019,
    title: 'Sprint running: from fundamental mechanics to practice—a review', journal: 'European Journal of Applied Physiology, 119(6), 1273–1287',
    doi: '10.1007/s00421-019-04139-0',
    use: 'スプリントの力学原理とバネ–質量モデルの限界に関するレビュー（概念的背景）。' },
  { key: 'deLeva1996', authors: 'de Leva P', year: 1996,
    title: "Adjustments to Zatsiorsky-Seluyanov's segment inertia parameters", journal: 'Journal of Biomechanics, 29(9), 1223–1230',
    doi: '10.1016/0021-9290(95)00178-6',
    use: '身体重心の推定に用いる身体部分の質量比と質量中心位置（男性）。' },
  { key: 'Wu2002', authors: 'Wu G, Siegler S, Allard P, et al.', year: 2002,
    title: 'ISB recommendation on definitions of joint coordinate system of various joints for the reporting of human joint motion—part I: ankle, hip, and spine', journal: 'Journal of Biomechanics, 35(4), 543–548',
    doi: '10.1016/s0021-9290(01)00222-6',
    use: '関節座標系と角度の符号の考え方（本教材は矢状面中心の簡略化した定義を採用）。' },
];

// 値の出典区分表
export const PROVENANCE = [
  ['加速局面：接地点が重心の後方〜直下', 'lit', 'Nagahara 2014; Kugler 2010（定性的記述）'],
  ['加速局面：支持期に膝を屈曲させず伸展し続ける', 'lit', 'Nagahara 2014（初期加速区間の定性的記述）'],
  ['加速局面：体幹前傾 約42–44°', 'edu', '初期加速区間の深い前傾（Nagahara 2014）を参考にした仮定値'],
  ['最高速度局面：体幹前傾 約13–15°', 'interp', 'Nagahara 2014 上部体幹角 75.7°（水平基準, 第25歩）→ 鉛直基準で約14°に換算'],
  ['最高速度局面：イベントタイミング（TD 0%〜MVP 87.1%）', 'edu', '課題で指定された教育用仮設定値'],
  ['加速局面：イベントタイミング', 'edu', '教育用仮定値'],
  ['1サイクル実時間（最高速度 0.46 s / 加速 0.42 s）', 'edu', '教育用仮定値（推定速度・接地時間の表示に使用）'],
  ['股・膝・足・肩・肘の角度キーフレーム', 'edu', '文献の定性的傾向に基づく教育用仮定値'],
  ['キーフレーム間の値', 'interp', '周期的単調3次エルミート補間（PCHIP）'],
  ['身体重心の位置', 'interp', 'de Leva 1996 の係数を本モデルのセグメントに当てはめて算出'],
  ['セグメント長・身長 1.80 m・体重 75 kg', 'edu', '教育用仮定（身長比は Winter の人体計測データを参考）'],
  ['身体重心の上下動・ストライド長・速度', 'interp', '関節角度と接地拘束から運動学的に算出（モデル出力）'],
];
