// UI定義：関節角度コントロール・表示切替
export const JOINT_GROUPS = [
  { id: 'piv', jp: '軸脚', en: 'Pivot leg', joints: ['hipR', 'kneeR', 'ankleR'] },
  { id: 'str', jp: '踏み込み脚', en: 'Stride leg', joints: ['hipL', 'kneeL', 'ankleL'] },
  { id: 'pel', jp: '骨盤', en: 'Pelvis', joints: ['pelvis'] },
  { id: 'trk', jp: '体幹・胸郭', en: 'Trunk / Thorax', joints: ['T12', 'C7'] },
  { id: 'arm', jp: '投球側上肢', en: 'Throwing arm', joints: ['shR', 'elR', 'wrR'] },
  { id: 'glv', jp: '非投球側上肢', en: 'Glove arm', joints: ['shL', 'elL', 'wrL'] },
];
const RO_IK = '接地中はIK（骨盤位置と足部位置）で決まるため表示のみ';
const stance = (M, side, t) => M.C[(side === 'R' ? 'piv' : 'str') + '.hy'](t) <= 0.002;
const leg = (side, kind) => (M, t) => {
  const f = side === 'R' ? 'piv' : 'str';
  const st = stance(M, side, t);
  switch (kind) {
    case 'knee': if (!st) return { ch: f + '.hy', step: 0.01 };
      if (side === 'R' && t >= 0) return { ro: '接地後の軸脚は引きずり局面のためIKで決定（表示のみ）' };
      return { ch: 'pelvis.y', step: 0.01 };
    case 'hipFlex': return st ? { ro: RO_IK } : { ch: f + '.x', step: 0.02 };
    case 'hipAbd': return st ? { ro: RO_IK } : { ch: f + '.z', step: 0.02 };
    case 'hipRot': return { ch: f + '.swivel', step: 5 };
    case 'ankle': return { ch: f + '.pitch', step: 5 };
    case 'footDir': return { ch: f + '.yaw', step: 5 };
  }
};
const arm = ch => (M, t) => (M.C['hands.w'](t) > 0.5 ? { ro: '両手を合わせている局面は両手の位置からIKで決定（表示のみ）' } : { ch, step: 5 });
const direct = ch => () => ({ ch, step: 5 });
export const JOINT_CTRLS = [
  ...['R', 'L'].flatMap(s => {
    const g = s === 'R' ? 'piv' : 'str';
    return [
      { g, k: 'hipFlex' + s, jp: '股関節 屈曲(+)・伸展(−)', en: 'Hip flexion / extension', min: -60, max: 140, j: 'hip' + s, h: leg(s, 'hipFlex') },
      { g, k: 'hipAbd' + s, jp: '股関節 外転(+)・内転(−)', en: 'Hip abduction / adduction', min: -50, max: 80, j: 'hip' + s, h: leg(s, 'hipAbd') },
      { g, k: 'hipRot' + s, jp: '股関節 内旋(+)・外旋(−)', en: 'Hip internal / external rotation', min: -70, max: 70, j: 'hip' + s, h: leg(s, 'hipRot') },
      { g, k: 'knee' + s, jp: '膝関節 屈曲(+)・伸展', en: 'Knee flexion / extension', min: 0, max: 150, j: 'knee' + s, h: leg(s, 'knee') },
      { g, k: 'ankle' + s, jp: '足関節 底屈(+)・背屈(−)', en: 'Ankle plantar / dorsiflexion', min: -40, max: 80, j: 'ankle' + s, h: leg(s, 'ankle') },
      { g, k: 'footDir' + s, jp: s === 'R' ? '足部の向き（投球方向基準）' : '足部の向き（接地時の向き）', en: 'Foot progression angle', min: -40, max: 120, j: 'ankle' + s, h: leg(s, 'footDir') },
    ];
  }),
  { g: 'pel', k: 'pelvisTilt', jp: '骨盤 前傾(+)・後傾(−)', en: 'Pelvic anterior / posterior tilt', min: -30, max: 60, j: 'pelvis', h: direct('pelvis.tilt') },
  { g: 'pel', k: 'pelvisObl', jp: '骨盤 側方傾斜（非投球側が上:+）', en: 'Pelvic obliquity', min: -30, max: 30, j: 'pelvis', h: direct('pelvis.obl') },
  { g: 'pel', k: 'pelvisOpen', jp: '骨盤 水平面回旋（開き:+）', en: 'Pelvic rotation', min: -60, max: 160, j: 'pelvis', h: direct('pelvis.open') },
  { g: 'trk', k: 'trunkFwd', jp: '体幹 前傾(+)・後傾(−)', en: 'Trunk forward / backward tilt', min: -30, max: 80, j: 'T12', h: direct('trunk.fwd') },
  { g: 'trk', k: 'trunkLat', jp: '体幹 側屈（グローブ側:+）', en: 'Trunk lateral tilt', min: -50, max: 60, j: 'T12', h: direct('trunk.lat') },
  { g: 'trk', k: 'trunkOpen', jp: '胸郭 水平面回旋（開き:+）', en: 'Upper trunk rotation', min: -70, max: 170, j: 'T12', h: direct('trunk.open') },
  { g: 'trk', k: 'trunkRel', jp: '骨盤に対する胸郭の相対回旋', en: 'Thorax rotation relative to pelvis', min: -90, max: 90, j: 'T12', h: direct('trunk.open') },
  { g: 'arm', k: 'shFlexR', jp: '肩関節 屈曲(+)・伸展(−)（派生値）', en: 'Shoulder flexion / extension (derived)', min: -90, max: 200, j: 'shR', h: () => ({ ro: '重複指定を避けるため、外転・水平内転・外旋から算出した派生値（表示のみ）' }) },
  { g: 'arm', k: 'abdR', jp: '肩関節 外転（挙上）', en: 'Shoulder abduction (elevation)', min: 0, max: 180, j: 'shR', h: arm('rArm.abd') },
  { g: 'arm', k: 'hzR', jp: '肩関節 水平内転(+)・水平外転(−)', en: 'Shoulder horizontal adduction / abduction', min: -90, max: 140, j: 'shR', h: arm('rArm.hz') },
  { g: 'arm', k: 'erR', jp: '肩関節 外旋(+)・内旋(−)', en: 'Shoulder external / internal rotation', min: -90, max: 190, j: 'shR', h: arm('rArm.er') },
  { g: 'arm', k: 'ch:rArm.scapPro', jp: '肩甲骨 外転(+)・内転(−)', en: 'Scapular protraction / retraction', min: -40, max: 40, j: 'shR', h: direct('rArm.scapPro') },
  { g: 'arm', k: 'ch:rArm.scapUp', jp: '肩甲骨 上方回旋(+)・下方回旋(−)', en: 'Scapular upward / downward rotation', min: -20, max: 70, j: 'shR', h: direct('rArm.scapUp') },
  { g: 'arm', k: 'ch:rArm.scapTilt', jp: '肩甲骨 前傾(+)・後傾(−)', en: 'Scapular anterior / posterior tilt', min: -40, max: 40, j: 'shR', h: direct('rArm.scapTilt') },
  { g: 'arm', k: 'elbowR', jp: '肘関節 屈曲(+)・伸展', en: 'Elbow flexion / extension', min: 0, max: 150, j: 'elR', h: arm('rArm.elbow') },
  { g: 'arm', k: 'pronR', jp: '前腕 回内(+)・回外(−)', en: 'Forearm pronation / supination', min: -90, max: 90, j: 'elR', h: arm('rArm.pron') },
  { g: 'arm', k: 'wflexR', jp: '手関節 掌屈(+)・背屈(−)', en: 'Wrist flexion / extension', min: -80, max: 80, j: 'wrR', h: arm('rArm.wflex') },
  { g: 'arm', k: 'wdevR', jp: '手関節 橈屈(+)・尺屈(−)', en: 'Wrist radial / ulnar deviation', min: -40, max: 30, j: 'wrR', h: arm('rArm.wdev') },
  { g: 'glv', k: 'shFlexL', jp: '肩関節 屈曲(+)・伸展(−)（派生値）', en: 'Shoulder flexion / extension (derived)', min: -90, max: 200, j: 'shL', h: () => ({ ro: '外転・水平内転から算出した派生値（表示のみ）' }) },
  { g: 'glv', k: 'abdL', jp: '肩関節 外転（挙上）', en: 'Shoulder abduction', min: 0, max: 180, j: 'shL', h: arm('lArm.abd') },
  { g: 'glv', k: 'hzL', jp: '肩関節 水平内転(+)・水平外転(−)', en: 'Shoulder horizontal adduction', min: -90, max: 140, j: 'shL', h: arm('lArm.hz') },
  { g: 'glv', k: 'elbowL', jp: '肘関節 屈曲(+)・伸展', en: 'Elbow flexion / extension', min: 0, max: 150, j: 'elL', h: arm('lArm.elbow') },
];
export const JOINT_TO_GROUP = Object.fromEntries(JOINT_GROUPS.flatMap(g => g.joints.map(j => [j, g.id])));

export const DISPLAY = [
  ['人体', [['body', '人体モデル'], ['joints', '関節中心点'], ['skeleton', '骨格線'], ['com', '身体重心']]],
  ['軌跡（時間経過をグラデーションで表示）', [['trail_com', '身体重心'], ['trail_head', '頭部'], ['trail_pelvis', '骨盤中心'], ['trail_shR', '投球側の肩関節'], ['trail_shL', '非投球側の肩関節'], ['trail_elR', '肘関節'], ['trail_wrR', '手関節'], ['trail_ball', 'ボール'], ['trail_kneeL', '踏み込み脚の膝'], ['trail_ankleL', '踏み込み脚の足関節'], ['trail_ankleR', '軸脚の足関節']]],
  ['補助線', [['shoulderLine', '肩を結ぶライン'], ['pelvisLine', '骨盤を結ぶライン'], ['trunkAxisLine', '体幹の長軸'], ['verticalLine', '鉛直線'], ['horizontalLine', '水平線'], ['pitchLine', '投球方向線'], ['contact', '接地位置'], ['axis', '回転軸（選択関節）'], ['arc', '角度を示す円弧（選択関節）'], ['angleLabels', '主要な角度ラベル']]],
  ['環境', [['ground', '地面'], ['grid', 'グリッド'], ['mound', 'マウンド・投手板']]],
];
export const DEFAULT_VIEW = { body: true, joints: false, skeleton: false, com: false, trail_ball: true, trail_wrR: true, pitchLine: true, contact: true, axis: true, arc: true, angleLabels: false, ground: true, grid: true, mound: true, grf: false, grf_v: true, grf_ap: true, grf_ml: true, grf_res: true };
