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
| 画像出力 | 背景透過 / 白背景、画面×2・×3、フルHD、4K。関節角度・補助線・影・局面情報の有無を選択。現在のカメラアングルを維持 |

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
9. Wu G, Siegler S, Allard P, et al. (2002). ISB recommendation on definitions of joint coordinate system of various joints for the reporting of human joint motion—part I: ankle, hip, and spine. *Journal of Biomechanics*, 35(4), 543–548. https://doi.org/10.1016/s0021-9290(01)00222-6
10. Winter DA (2009). *Biomechanics and Motor Control of Human Movement* (4th ed.). Wiley.（書籍。DOI は未確認のため省略）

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
