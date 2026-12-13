# スプリント動作 3D解析教材（Sprint Biomechanics 3D）

スプリント走の **加速局面（Acceleration）** と **最高疾走速度局面（Maximum Velocity）** を、
ブラウザ上で操作できる 3D マネキンで観察・比較するための教材です。
大学の授業、スポーツ科学セミナー、アスリートへの動作指導での利用を想定しています。

## 使い方

- **すぐに使う**：`dist/index.html` をダウンロードし、ブラウザ（Chrome / Edge / Safari / iPad の Safari）で開くだけで動作します。
  JavaScript・CSS・Three.js はすべてこの1ファイルに含まれています（フォント Noto Sans JP のみ Google Fonts から読み込み、オフライン時はシステムフォントで表示）。
- **ソースから作る**：
  ```bash
  cd sprint-3d
  npm install
  npm run build      # dist/index.html を生成
  ```

### 主な操作

| 機能 | 操作 |
|---|---|
| 再生 / 一時停止 | ▶ ボタン または Space |
| コマ送り / コマ戻し | ボタン または → / ←（コマ幅 0.1〜2%） |
| 次 / 前のイベント | ボタン または `.` / `,` |
| 1サイクルの再生時間 | 0.5 / 1 / 2 / 4 / 6 / 10 秒 |
| 視点 | 右側面・左側面・正面・背面・右斜め前・左斜め前・真上・リセット、ドラッグで360°回転、ホイール/ピンチで拡大縮小 |
| 表示 | 人体モデル、関節中心点、セグメント線、関節角度、足関節/膝関節/骨盤の軌跡、身体重心、鉛直線、水平線、地面、グリッド |
| 関節角度の調整 | 体幹前傾・胸郭回旋・骨盤前後傾・骨盤回旋（左右共通）、股関節（屈伸・内外転・内外旋）・膝・足関節・肩・肘（左右独立）を 1° 単位で変更 → その局面にキーフレームを保存し前後を再補間 |
| イベント | TD / FS / TO / MHE / MHF / MVKD / MVP の設定値を変更可能。生成された動作から算出した「モデル値」も表示 |
| 画像出力 | 背景透過 / 白背景、画面×2・×3、フルHD、4K。関節角度・補助線・影・局面情報の有無を選択。現在のカメラアングルを維持（比較モードでは2体を含めて出力） |
| 比較モード | 2体（モデルA／B）を同時表示。**左右並列表示**（同一カメラで画面を2分割）または**半透明の重ね合わせ表示**。**同期再生**（同じ位相）または**独立再生**（Bを別の位相・再生時間で操作）。編集対象を A / B で切り替えて関節角度を独立に変更し、同一局面（Aの位相）の角度差 B − A を表示。カメラアングルと拡大率は常に同期 |

## 座標系と角度の定義

- 全体座標系（右手系）：**X = 前方（進行方向）、Y = 鉛直上方、Z = 選手の右方**。
- 1サイクル = 右足接地（0%）〜次の右足接地（100%）。左脚のイベントは 50% ずれる。
- 表示は平均前進量を差し引いた「トレッドミル座標系」（支持脚の足部は地面に対して静止）。
- 角度の正負：体幹前傾・骨盤前傾は前傾が正、股関節は屈曲が正、膝・肘は屈曲角（完全伸展 0°）、足関節は背屈が正・底屈が負、肩は屈曲（前方挙上）が正、回旋は右側が前方に出る向きが正。詳細はアプリ内「文献・定義」を参照。

## モデルの仕組み

1. 角度キーフレームを **周期的 PCHIP（単調保存3次エルミート補間）** で補間（オーバーシュートがなく 0%/100% が滑らかに接続）。
2. 骨盤を根とする階層骨格に順運動学で適用（関節回転はクォータニオン、セグメント長は一定）。
3. 支持期は足部（MTP）を地面に固定して身体位置を逆算（**足部の滑り防止**）。支持期は時間ワープで足部が身体に対してほぼ等速に移動。
4. 滞空期の重心は重力加速度による放物線、支持期はそれと速度が連続する曲線。支持脚・遊脚は 2リンク IK で微調整（**地面の突き抜け防止**）。
5. 身体重心は de Leva (1996) の係数で推定。

## 人体モデルの造形

回転体を基に、筋腹の位置に滑らかなガウス分布の膨らみを加えて輪郭を作っています（三角筋の前部・中部・後部、大胸筋、広背筋、僧帽筋、大殿筋・中殿筋、大腿四頭筋〔大腿直筋・外側広筋・内側広筋〕、ハムストリングス、内転筋群、下腿三頭筋〔腓腹筋内側頭・外側頭、ヒラメ筋〕、前脛骨筋、上腕二頭筋・三頭筋など）。筋の質感は強調せず、セミマットのマネキン仕上げです。股関節・肩関節・腰部は体側の小さな標識で関節位置を示します。

## 先行研究との照合（第2版での修正）

| 項目 | 旧版の問題 | 修正後のモデル値（最高疾走速度局面） | 照合した文献 |
|---|---|---|---|
| 接地時の足部と身体重心 | 範囲内（33.2 cm） | 33.6 cm | 既報範囲 28–48 cm・最適解 32.9 cm（Haralabidis et al., 2025） |
| 接地時の膝間距離（遊脚の回収） | 17.7 cm で既報範囲外 | 4.5 cm | 既報範囲 0–7 cm（同上） |
| 大腿の切り返しのタイミング | — | 最大伸展 約28%・最大屈曲 約75% | 約26–28%・約76–79%（Lenthall et al., 2024） |
| 骨盤・胸郭の回旋 | 振幅が小さく（±7°/±9°）、加速局面の方が大きかった | 最高速度 ±8°/±12°、加速 ±6°/±9° | 加速に伴い増加し 23.5°・約16° で頭打ち（Nagahara et al., 2018。抄録の値を回旋範囲と解釈） |
| 上下肢の協調（腕振り） | 右肩の最大屈曲が 60%（脚と約 1/3 周期ずれ） | 右肩の最大屈曲 約28%（右股関節の最大伸展と同期） | 教育用仮定（数値は未検証） |
| 身体重心の上下動 | 最低点が支持期の後半（約71%） | 最低点が支持期の中盤 | 定性的な特徴 |
| 接地中の足部の移動 | 0（MTP を固定） | 0 | — |
| 接地直前の足部の後方速度 | 足関節は重心に対して後方へ移動 | 同左（数値は文献で未検証） | Lenthall et al., 2024（定性的） |

アプリ内「文献・定義」→「先行研究との照合」に、現在の動作から算出した値を表示します。

## 数値の区分（重要）

- **文献値**：論文に記載された値・定性的記述（例：初期加速区間では接地が重心の後方で、支持期に膝が屈曲しない — Nagahara et al., 2014）。
- **補間・換算**：文献値から換算・補間した値（例：最高速度局面の体幹前傾 約14° は Nagahara et al., 2014 の上部体幹角 75.7°〔水平基準〕から換算）。
- **教育用仮定**：関節角度キーフレーム、イベントタイミング（最高速度局面 TD 0.0%〜MVP 87.1% は課題指定の仮設定値）、1サイクル実時間など。

表示される角度・時間・速度は **実測データではありません**。研究発表等で数値を引用する場合は原著論文を参照してください。

## 参考文献（書誌情報・DOI は PubMed で確認）

1. Nagahara R, Matsubayashi T, Matsuo A, Zushi K (2014). Kinematics of transition during human accelerated sprinting. *Biology Open*, 3(8), 689–699. https://doi.org/10.1242/bio.20148284
2. Kugler F, Janshen L (2010). Body position determines propulsive forces in accelerated running. *Journal of Biomechanics*, 43(2), 343–348. https://doi.org/10.1016/j.jbiomech.2009.07.041
3. Bezodis IN, Kerwin DG, Salo AIT (2008). Lower-limb mechanics during the support phase of maximum-velocity sprint running. *Medicine & Science in Sports & Exercise*, 40(4), 707–715. https://doi.org/10.1249/MSS.0b013e318162d162
4. Weyand PG, Sternlight DB, Bellizzi MJ, Wright S (2000). Faster top running speeds are achieved with greater ground forces not more rapid leg movements. *Journal of Applied Physiology*, 89(5), 1991–1999. https://doi.org/10.1152/jappl.2000.89.5.1991
5. Clark KP, Weyand PG (2014). Are running speeds maximized with simple-spring stance mechanics? *Journal of Applied Physiology*, 117(6), 604–615. https://doi.org/10.1152/japplphysiol.00174.2014
6. Dorn TW, Schache AG, Pandy MG (2012). Muscular strategy shift in human running: dependence of running speed on hip and ankle muscle performance. *Journal of Experimental Biology*, 215(11), 1944–1956. https://doi.org/10.1242/jeb.064527
7. Haugen T, McGhie D, Ettema G (2019). Sprint running: from fundamental mechanics to practice—a review. *European Journal of Applied Physiology*, 119(6), 1273–1287. https://doi.org/10.1007/s00421-019-04139-0
8. de Leva P (1996). Adjustments to Zatsiorsky-Seluyanov's segment inertia parameters. *Journal of Biomechanics*, 29(9), 1223–1230. https://doi.org/10.1016/0021-9290(95)00178-6
9. Nagahara R, Matsubayashi T, Matsuo A, Zushi K (2018). Kinematics of the thorax and pelvis during accelerated sprinting. *Journal of Sports Medicine and Physical Fitness*, 58(9), 1253–1263. https://doi.org/10.23736/S0022-4707.17.07137-7
10. Haralabidis N, Eaton AJ, Delp SL, Hicks JL (2025). Simulations reveal how touchdown kinematic variables affect top sprinting speed: implications for coaching. *Medicine & Science in Sports & Exercise*, 57(12), 2807–2815. https://doi.org/10.1249/MSS.0000000000003797
11. Lenthall D, Brazil A, Castaño-Zambudio A, Lightfoot H, Mendiguchia J, Jiménez-Reyes P, Colyer SL (2024). Lower-limb coordination changes following a 6-week training intervention that elicited enhancements to maximum velocity sprint performance. *Biology Open*, 13(9), bio060589. https://doi.org/10.1242/bio.060589
12. Wu G, Siegler S, Allard P, et al. (2002). ISB recommendation on definitions of joint coordinate system of various joints for the reporting of human joint motion—part I: ankle, hip, and spine. *Journal of Biomechanics*, 35(4), 543–548. https://doi.org/10.1016/s0021-9290(01)00222-6
13. Winter DA (2009). *Biomechanics and Motor Control of Human Movement* (4th ed.). Wiley.（書籍。DOI は未確認のため省略）

## ファイル構成

```
sprint-3d/
├─ dist/index.html   … 単一ファイル版（配布用）
├─ src/
│  ├─ index.html     … HTML テンプレート
│  ├─ style.css      … UI デザイン
│  ├─ main.js        … シーン・UI・タイムライン・サムネイル・PNG出力
│  ├─ motion.js      … 補間・接地拘束・IK・重心・イベント算出
│  ├─ rig.js         … 階層骨格とマネキン形状
│  ├─ spline.js      … 周期的 PCHIP・エルミート・タイムワープ
│  └─ data.js        … 身体計測値・既定キーフレーム・イベント・文献
└─ build.mjs         … esbuild による単一ファイル化
```
