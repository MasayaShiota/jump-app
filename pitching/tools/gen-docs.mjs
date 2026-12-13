// docs/*.md を src/content.js・src/params.js から生成する（アプリ内「資料」タブと同じ内容）
import { writeFileSync } from 'node:fs';
import { REFERENCES, OTHER_SOURCES, ANGLE_DEFS, FORMULAS, LIMITS, DATA_CATEGORIES, EVENT_TEXT } from '../src/content.js';
import { defaultParams, PARAM_INFO, STYLE_PRESETS, SLOT_PRESETS } from '../src/params.js';
import { anthro } from '../src/anthro.js';
const out = new URL('../docs/', import.meta.url);
const P = defaultParams(), A = anthro(P.body);
const get = (o, k) => k.split('.').reduce((a, x) => a?.[x], o);
const esc = s => String(s).replace(/\|/g, '\\|');
const table = (head, rows) => `| ${head.join(' | ')} |\n|${head.map(() => '---').join('|')}|\n` + rows.map(r => `| ${r.map(esc).join(' | ')} |`).join('\n') + '\n';

writeFileSync(new URL('references.md', out), `# 参照した研究論文一覧

書誌情報と DOI は PubMed で照合しました。各文献が本アプリのどこに使われているかを「使用箇所」に示します。
研究間で角度の定義・座標系が異なるため、文献値は本アプリの定義（joint-angle-definitions.md）に合わせて読み替えずに、出典ごとに区別して扱っています。

${REFERENCES.map((r, i) => `${i + 1}. ${r.a} (${r.y}). ${r.t}. *${r.j}*. ${r.doi ? `https://doi.org/${r.doi}` : r.url}
   - 使用箇所：${r.use}`).join('\n')}

## その他の資料（書籍・技術報告・規則）

${OTHER_SOURCES.map(s => `- ${s}`).join('\n')}
`);

writeFileSync(new URL('joint-angle-definitions.md', out), `# 関節角度の定義一覧

## 座標系

- 全体座標系：右手系・地面固定。原点＝投手板前縁中央の上面。**+X＝本塁方向（投球方向）、+Y＝鉛直上向き、+Z＝三塁側**。
- セグメント座標系：**+Y＝近位（上方）、+Z＝前方、+X＝左方**（解剖学的立位で全体座標系の向きと対応）。
- 左投げ：右投げモデルを Z 方向に鏡映して表示します。角度・CSV の左右は「投球側（R）／非投球側（L）」で統一し、座標CSVは実際の表示位置（三塁側＝+Z）で出力します。
- 時間：踏み込み脚接地（FC）を 0 ms。解析は再生速度と無関係に 500 Hz（Δt＝2 ms）で行います。

## 肩関節の回転順序

上腕の胸郭に対する姿勢 R = R_thorax⁻¹ · R_humerus を、ISB 推奨（Wu et al., 2005）の上腕胸郭角 Y–X′–Y″ の考え方に沿って
**R = Ry(水平内転) · Rz(−外転) · Ry(−外旋)**（右側。左側は鏡映）に分解します。
外転（挙上）・水平内転（挙上面）・外旋（軸回旋）の3つだけが独立した自由度で、「屈曲・伸展」は重複指定を避けるため派生値（表示のみ）です。
外転 0° 付近では水平内転と外旋が区別できなくなる（ジンバルロック）ため、その姿勢での値の解釈には注意してください。

## 角度一覧

${table(['角度', '定義', '基準姿勢（0°）', '正の方向', '回転順序／算出'], ANGLE_DEFS)}
## 算出式

${table(['指標', '算出方法'], FORMULAS)}`);

const timing = ['tStart', 'tLift', 'tMKH', 'tHS', 'tPS', 'tPP', 'tTS', 'tTP', 'tMER', 'tBR', 'tES', 'tEP', 'tKE', 'followMs'];
writeFileSync(new URL('default-parameters.md', out), `# 初期設定に使用した数値の一覧

区分：① 本人の実測データ ／ ② 研究論文に記載された数値 ／ ③ 研究論文から算出した数値 ／ ④ 補間によって生成した数値 ／ ⑤ 教育目的で仮定した数値

${table(['区分', '名称', '内容'], DATA_CATEGORIES)}
## 根拠を明示したパラメータ

${table(['項目', '初期値', '単位', '区分', '根拠'], PARAM_INFO.map(([k, jp, u, c, src]) => [jp, k.includes('*') ? '—' : String(get(P, k)), u, c, src]))}
## 身体寸法（身長 ${P.body.height} cm・体重 ${P.body.weight} kg からの初期値、区分③）

${table(['項目', '値 [cm]'], Object.entries(P.body).filter(([k]) => !['height', 'weight'].includes(k)).map(([k, v]) => [k, (+v).toFixed(1)]))}
足長 ${(A.footLen * 100).toFixed(1)} cm、足関節高 ${(A.ankleH * 100).toFixed(1)} cm、頭部半径 ${(A.headR * 100).toFixed(1)} cm（モデル内部値）。

## 時間パラメータ（ms、FC＝0、区分⑤。MER・BRの関係のみ②）

${table(['キー', '値'], timing.map(k => [k, String(P[k])]))}
## その他の全パラメータ（初期値）

${table(['キー', '値'], Object.entries(P).filter(([k, v]) => typeof v !== 'object' && !timing.includes(k)).map(([k, v]) => [k, String(v)]))}
## 投球スタイル・アームスロットのプリセット（区分⑤）

${table(['スタイル', 'tStart', 'tLift', 'tMKH', 'tHS', '脚挙上の大きさ'], Object.values(STYLE_PRESETS).map(s => [s.label, s.tStart, s.tLift, s.tMKH, s.tHS, s.legLift].map(String)))}
${table(['アームスロット', 'BR時 体幹側屈', 'BR時 肩外転', 'BR時 体幹前傾', 'BR時 水平内転', 'BR時 回内'], Object.values(SLOT_PRESETS).map(s => [s.label, s.latBR, s.abdBR, s.fwdBR, s.hzBR, s.pronBR].map(String)))}
アームスロットは肩外転だけでなく、体幹側屈・前傾、上腕の挙上面、前腕回内を同時に変えて表現しています。

## 地面反力の模式図（実測データがない場合）

${table(['項目', '値 [BW]', '区分'], [['軸脚 鉛直（片脚支持）', P.grf.pivotVert, '⑤'], ['軸脚 投球方向ピーク', P.grf.pivotAP, '② MacWilliams 1998'], ['踏み込み脚 鉛直ピーク', P.grf.strideVert, '⑤'], ['踏み込み脚 制動ピーク', P.grf.strideBrake, '② MacWilliams 1998'], ['踏み込み脚 左右', P.grf.strideML, '⑤']].map(r => r.map(String)))}
## イベントの解説

${Object.entries(EVENT_TEXT).map(([k, v]) => `- **${k}**：${v}`).join('\n')}
`);
console.log('docs generated');
