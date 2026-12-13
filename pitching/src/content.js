// 解説テキスト・文献・定義（資料タブ、ドキュメントと共通）
export const EVENT_TEXT = {
  start: '投球動作の開始。セットポジションでは静止状態から踏み込み脚を挙上し始める直前、ワインドアップでは最初の動作の開始点。時間正規化モードAの0%。',
  mkh: '踏み込み脚の膝が最も高くなる時点。軸脚一本で身体を支える局面で、ワインドアップ期とストライド期の境界として用いられる（Dillman et al., 1993）。膝関節中心の高さの最大値から自動検出。',
  hs: 'ボールを持つ手とグローブが離れる時点。投球腕のテイクバック（アームサークル）が始まる。ボール中心とグローブ中心の距離が15 cmを超えた最初の時点として自動検出。',
  fc: '踏み込み脚が接地した瞬間。アームコッキング期の開始。接地時の足部位置・向き、肩外転・水平内転は上肢の運動力学と関連すると報告されている（Fortenbaugh et al., 2009）。モードBの0%、実時間表示の0 ms。',
  ppv: '骨盤の長軸まわりの回旋角速度が最大となる時点。運動連鎖（キネマティックシークエンス）の近位側のピークで、一般に接地直後に現れる。',
  mhss: '骨盤回旋角度と胸郭回旋角度の差（ヒップ・ショルダー・セパレーション）が最大となる時点。骨盤が先行し胸郭が遅れて回旋することで体幹が捻られた状態。',
  ptv: '胸郭（上胴）の長軸まわりの回旋角速度が最大となる時点。通常は骨盤のピークより後に現れる。骨盤と胸郭のピーク順序が逆転した高校生投手では、肩最大外旋角度と肩の近位方向の力が大きかったと報告されている（Oyama et al., 2014）。',
  mer: '投球側肩関節の外旋角度が最大となる時点（アームコッキング期の終わり）。エリート投手で約175°と報告されている（Dillman et al., 1993）。この値は胸郭に対する上腕の角度であり、肩甲胸郭関節や胸椎の運動を含む。',
  pev: '肘関節の伸展角速度が最大となる時点。リリースの直前に現れる。',
  br: 'ボールが手から離れる瞬間（アームアクセレレーション期の終わり）。モードBの100%。本モデルではリリースまでボールを手部に固定し、リリース後は分離して弾道を描く（初速は教育用の仮定値）。',
  pirv: '肩関節の内旋角速度が最大となる時点。リリース付近に現れ、約7000°/sに達すると報告されている（Dillman et al., 1993）。',
  mir: '投球側肩関節が最も内旋した時点（アームディセレレーション期の終わり）。リリース後、上肢は減速しながら体幹の前を横切る。',
  ft: 'フォロースルーの終了。本モデルでは軸脚が着地し、身体の減速が終わる時点として定義（モードAの100%）。',
};

export const REFERENCES = [
  { id: 'Dillman1993', a: 'Dillman CJ, Fleisig GS, Andrews JR', y: 1993, t: 'Biomechanics of pitching with emphasis upon shoulder kinematics', j: 'Journal of Orthopaedic & Sports Physical Therapy, 18(2), 402–408', doi: '10.2519/jospt.1993.18.2.402', use: '局面区分、MER約175°、リリース前約30 msの内旋、内旋角速度約7000°/s（区分②）' },
  { id: 'Fleisig1995', a: 'Fleisig GS, Andrews JR, Dillman CJ, Escamilla RF', y: 1995, t: 'Kinetics of baseball pitching with implications about injury mechanisms', j: 'American Journal of Sports Medicine, 23(2), 233–239', doi: '10.1177/036354659502300218', use: '局面区分と「MER直前・リリース直後」が力学的に重要な時点であることの背景（運動力学値は本アプリでは算出しない）' },
  { id: 'Fleisig1999', a: 'Fleisig GS, Barrentine SW, Zheng N, Escamilla RF, Andrews JR', y: 1999, t: 'Kinematic and kinetic comparison of baseball pitching among various levels of development', j: 'Journal of Biomechanics, 32(12), 1371–1375', doi: '10.1016/s0021-9290(99)00127-x', use: '位置・時間パラメータが競技レベル間で類似し、速度パラメータが異なるという知見（初期値の考え方の背景）' },
  { id: 'Werner1993', a: 'Werner SL, Fleisig GS, Dillman CJ, Andrews JR', y: 1993, t: 'Biomechanics of the elbow during baseball pitching', j: 'Journal of Orthopaedic & Sports Physical Therapy, 17(6), 274–278', doi: '10.2519/jospt.1993.17.6.274', use: '肘関節の運動学（伸展とリリースの関係）' },
  { id: 'MacWilliams1998', a: 'MacWilliams BA, Choi T, Perezous MK, Chao EY, McFarland EG', y: 1998, t: 'Characteristic ground-reaction forces in baseball pitching', j: 'American Journal of Sports Medicine, 26(1), 66–71', doi: '10.1177/03635465980260014101', use: '地面反力の模式図：軸脚の投球方向0.35 BW、踏み込み脚の制動0.72 BW（区分②）' },
  { id: 'Guido2012', a: 'Guido JA, Werner SL', y: 2012, t: 'Lower-extremity ground reaction forces in collegiate baseball pitchers', j: 'Journal of Strength and Conditioning Research, 26(7), 1782–1785', doi: '10.1519/JSC.0b013e31824e1211', use: '踏み込み脚の鉛直力（約202% BW、接地後約45 ms）の参考。別標本のため初期値には混在させていない' },
  { id: 'McNally2015', a: 'McNally MP, Borstad JD, Oñate JA, Chaudhari AMW', y: 2015, t: 'Stride leg ground reaction forces predict throwing velocity in adult recreational baseball pitchers', j: 'Journal of Strength and Conditioning Research, 29(10), 2708–2715', doi: '10.1519/JSC.0000000000000937', use: '踏み込み脚の地面反力と球速の関係（解説）' },
  { id: 'Kageyama2014', a: 'Kageyama M, Sugiyama T, Takai Y, Kanehisa H, Maeda A', y: 2014, t: 'Kinematic and kinetic profiles of trunk and lower limbs during baseball pitching in collegiate pitchers', j: 'Journal of Sports Science and Medicine, 13(4), 742–750', doi: null, url: 'https://pubmed.ncbi.nlm.nih.gov/25435765/', use: '下肢・体幹の運動学と地面反力（解説）' },
  { id: 'Werner2008', a: 'Werner SL, Suri M, Guido JA, Meister K, Jones DG', y: 2008, t: 'Relationships between ball velocity and throwing mechanics in collegiate baseball pitchers', j: 'Journal of Shoulder and Elbow Surgery, 17(6), 905–908', doi: '10.1016/j.jse.2008.04.002', use: '投球速度と動作の関係（解説）' },
  { id: 'Fortenbaugh2009', a: 'Fortenbaugh D, Fleisig GS, Andrews JR', y: 2009, t: 'Baseball pitching biomechanics in relation to injury risk and performance', j: 'Sports Health, 1(4), 314–320', doi: '10.1177/1941738109338546', use: '接地時の足部位置・向き、肩外転、ステップ長、膝伸展、体幹前傾と球速・運動力学の関係（総説）' },
  { id: 'Oyama2014', a: 'Oyama S, Yu B, Blackburn JT, Padua DA, Li L, Myers JB', y: 2014, t: 'Improper trunk rotation sequence is associated with increased maximal shoulder external rotation angle and shoulder joint force in high school baseball pitchers', j: 'American Journal of Sports Medicine, 42(9), 2089–2094', doi: '10.1177/0363546514536871', use: '骨盤・胸郭の回旋順序（解説、正規化時間の±3.7%の判定幅）' },
  { id: 'Scarborough2020', a: 'Scarborough DM, Bassett AJ, Mayer LW, Berkson EM', y: 2020, t: 'Kinematic sequence patterns in the overhead baseball pitch', j: 'Sports Biomechanics, 19(5), 569–586', doi: '10.1080/14763141.2018.1503321', use: 'キネマティックシークエンスの多様性（完全な近位→遠位順序は少数）' },
  { id: 'Howenstein2019', a: 'Howenstein J, Kipp K, Sabick MB', y: 2019, t: 'Energy flow analysis to investigate youth pitching velocity and efficiency', j: 'Medicine & Science in Sports & Exercise, 51(3), 523–531', doi: '10.1249/MSS.0000000000001813', use: '運動連鎖のエネルギーフロー（解説）' },
  { id: 'Crotin2014', a: 'Crotin RL, Kozlowski K, Horvath P, Ramsey DK', y: 2014, t: 'Altered stride length in response to increasing exertion among baseball pitchers', j: 'Medicine & Science in Sports & Exercise, 46(3), 565–571', doi: '10.1249/MSS.0b013e3182a79cd9', use: 'ステップ長の変更（±25%）の実験例（ステップ幅パネルの解説）' },
  { id: 'Wu2002', a: 'Wu G, Siegler S, Allard P, et al.', y: 2002, t: 'ISB recommendation on definitions of joint coordinate system of various joints for the reporting of human joint motion—part I: ankle, hip, and spine', j: 'Journal of Biomechanics, 35(4), 543–548', doi: '10.1016/s0021-9290(01)00222-6', use: '股関節・体幹の関節座標系の参考' },
  { id: 'Wu2005', a: 'Wu G, van der Helm FCT, Veeger HEJ, et al.', y: 2005, t: 'ISB recommendation on definitions of joint coordinate systems of various joints for the reporting of human joint motion—Part II: shoulder, elbow, wrist and hand', j: 'Journal of Biomechanics, 38(5), 981–992', doi: '10.1016/j.jbiomech.2004.05.042', use: '肩関節（上腕胸郭）の回転順序 Y–X′–Y″ の参考' },
];
export const OTHER_SOURCES = [
  'Winter DA (2009). Biomechanics and Motor Control of Human Movement, 4th ed. Wiley.（身体部分の長さ比・質量比・重心位置。書籍のため査読付き原著論文ではない）',
  'Drillis R, Contini R (1966). Body segment parameters. Report 1166-03, New York University.（身長比の出典。技術報告）',
  'Dempster WT (1955). Space requirements of the seated operator. WADC Technical Report 55-159.（質量比の出典。技術報告）',
  'Official Baseball Rules（マウンド寸法：高さ10インチ、投手板前方6インチから1フィートにつき1インチの傾斜、投手板前縁から本塁まで60フィート6インチ）',
];

export const ANGLE_DEFS = [
  ['骨盤回旋角度', '左右股関節中心を結ぶ線（右→左）から求めた骨盤前方ベクトルを水平面に投影した向き', '前方ベクトルが投球方向に直交（三塁側を向く完全な横向き）', '投球方向へ開く向き（右投げを上から見て反時計回り）', '水平面投影'],
  ['胸郭回旋角度', '胸郭座標系の左右軸を水平面に投影した向き', '同上', '同上', '水平面投影'],
  ['骨盤と胸郭の回旋角度差', '骨盤回旋角度 − 胸郭回旋角度', '0（同じ向き）', '骨盤が胸郭より開いている', '—'],
  ['骨盤／胸郭の回旋角速度', 'セグメント角速度ベクトルの長軸（Y軸）成分。隣接フレームの姿勢四元数の差分から算出', '—', '投球方向へ開く回旋', '中心差分（±2 ms）'],
  ['体幹前傾角度', '股関節中心の中点→左右肩関節中心の中点のベクトルを矢状面（X–Y）に投影し、鉛直からの角度', '直立', '本塁方向へ傾く', '投影角'],
  ['体幹側屈角度', '同ベクトルを前額面（Z–Y）に投影し、鉛直からの角度', '直立', 'グローブ側（非投球側）へ傾く', '投影角'],
  ['骨盤前傾・側方傾斜', '骨盤座標系のオイラー角（Y回旋→Z側方傾斜→X前傾）', '解剖学的立位', '前傾：前方へ／側方傾斜：非投球側の骨盤が上がる', 'Y–Z–X'],
  ['肩関節外転（挙上）', '胸郭に対する上腕。ISB推奨の上腕胸郭系 Y–X′–Y″（挙上面→挙上→軸回旋）の第2角', '上腕が体幹に沿って下垂', '挙上', 'Y–X′–Y″'],
  ['肩関節水平内転', '同第1角（挙上面）。0°=上腕が胸郭の前額面内', '前額面', '前方（水平内転）。負値は水平外転', 'Y–X′–Y″'],
  ['肩関節外旋', '同第3角（軸回旋）', '外転90°・肘屈曲90°で前腕が胸郭前方を向く', '外旋（前腕が後方へ倒れる向き）。負値は内旋', 'Y–X′–Y″'],
  ['肩関節屈曲（派生値）', '上腕長軸が胸郭の前額面から前方へ傾く角度 asin(上腕単位ベクトルの胸郭前方成分)。独立した自由度ではなく表示のみ（重複指定を避けるため）', '上腕が前額面内', '前方（屈曲）', '外転・水平内転から派生'],
  ['肘関節屈曲', '上腕ベクトル（肩→肘）と前腕ベクトル（肘→手関節）のなす角', '完全伸展', '屈曲', '2ベクトル角'],
  ['前腕回内', '上腕座標系に対する前腕の長軸回旋', '中間位（母指が上・手掌が内側）', '回内', '—'],
  ['手関節掌屈・橈屈', '前腕座標系に対する手部のオイラー角（X→Z）', '中間位', '掌屈／橈屈', 'X–Z–Y'],
  ['股関節屈曲・内外転・内外旋', '骨盤座標系に対する大腿のオイラー角（X屈曲→Z内外転→Y回旋）', '解剖学的立位', '屈曲／外転／内旋', 'X–Z–Y（ISB 2002に準じた順序）'],
  ['膝関節屈曲', '大腿ベクトルと下腿ベクトルのなす角', '完全伸展', '屈曲', '2ベクトル角'],
  ['足関節底背屈', '下腿長軸と足部前方軸のなす角 − 90°', '下腿⊥足底', '底屈', '2ベクトル角'],
  ['足部の向き', '足部前方軸を水平面に投影した、投球方向からの角度', '投球方向', '投球腕側（クローズド）へ向く', '投影角'],
];

export const FORMULAS = [
  ['ステップ長 [cm]', 'MKH時の軸脚足関節中心とFC時の踏み込み脚足関節中心の投球方向（X）距離'],
  ['ステップ長身長比 [%]', 'ステップ長 ÷ 身長 × 100'],
  ['ステップ方向 [deg]', 'atan2(左右方向距離, ステップ長)。正＝インステップ（投球腕側へ踏み出す）'],
  ['身体重心 [m]', 'Σ(m_i·r_i) ÷ Σm_i。m_iはDempster/Winterの質量比、r_iは各セグメント重心（四肢は近位端からの比、例：上腕0.436、大腿0.433）'],
  ['骨盤・胸郭回旋角度 [deg]', 'a = Y × r（rは右→左の左右軸）、θ = atan2(a_x, a_z)'],
  ['回旋角速度 [deg/s]', 'ω = 2·log(q(t+Δt)·q(t−Δt)⁻¹) / (2Δt)、長軸成分 ω·ŷ_segment'],
  ['肩関節内旋角速度 [deg/s]', '−d(外旋角度)/dt（中心差分、Δt = 2 ms）'],
  ['肘関節伸展角速度 [deg/s]', '−d(肘屈曲角度)/dt'],
  ['体幹前傾 [deg]', 'atan2(Δx, Δy)、Δ = 肩中点 − 股関節中点'],
  ['体幹側屈 [deg]', 'atan2(−Δz, Δy)'],
  ['肩関節角度', 'R = R_thorax⁻¹·R_humerus を Ry(水平内転)·Rz(−外転)·Ry(−外旋)（右）に分解'],
  ['リリース高 [cm]', 'BR時のボール中心の高さ − フィールド面（マウンド使用時は投手板上面−25.4 cm）'],
  ['リリースの左右位置 [cm]', 'BR時のボール中心のZ座標（投球腕側を正）'],
  ['エクステンション [cm]', 'BR時のボール中心と投手板前縁の投球方向距離'],
  ['アームスロット [deg]', 'BR時の「投球側肩関節中心→ボール中心」ベクトルの前額面上の水平からの角度（90°＝真上）'],
];

export const LIMITS = [
  '本アプリの動作は実測データではなく、文献で報告された範囲を参考にパラメータから生成した教育用の合成モデル（区分④⑤）である。特定の投手を再現したものではない。',
  '各関節角度・角速度・重心は合成モデルの座標から計算した値であり、その値から球速・傷害リスク・関節トルク・地面反力を推定・断定することはできない。',
  '地面反力は実測データを読み込まない限り、文献値を目安とした模式図（教育用）である。運動学データから推定したものではない。',
  'リリース後のボールの初速（140 km/h）と方向は表示用の仮定値で、モデルの手部速度から計算したものではない。',
  'セグメントは剛体で、皮膚・筋の変形、肩甲上腕リズム、脊柱の分節運動、足部の内外反は簡略化している。肩甲骨の角度は肩関節中心の位置と外観のみに反映され、上腕角度は胸郭基準（上腕胸郭角）で定義している。',
  '両手を合わせている局面（投球開始〜HS）では、上肢はIKにより両手の位置から決まるため、関節角度の編集は反映されにくい。接地中の下肢はIK（骨盤位置と足部位置から決定）であり、股関節屈曲・内外転は表示のみとなる。',
  '研究間で角度の定義・座標系が異なるため、文献値と本アプリの値を直接比較する場合は、上記の定義の違いに注意すること。',
];

export const DATA_CATEGORIES = [
  ['①', '本人の実測データ', '読み込んだ地面反力CSV／チャンネルCSV（「実測」として読み込んだ場合）'],
  ['②', '研究論文に記載された数値', 'MER 175°、内旋角速度ピーク約7000°/s、MERはBR約30 ms前（Dillman 1993）、軸脚0.35 BW・踏み込み脚0.72 BW（MacWilliams 1998）'],
  ['③', '研究論文から算出した数値', '身体部分の長さ比・質量比・重心位置比（Winter 2009の表から算出）'],
  ['④', '補間によって生成した数値', 'キーフレーム間のPCHIP補間、ベル型角速度プロファイル、500 Hzの全時系列'],
  ['⑤', '教育目的で仮定した数値', 'ステップ長83%、膝角度、体幹前傾、回旋タイミング、骨盤・胸郭・肘のピーク角速度など（文献の報告範囲を参考に設定）'],
];
