// 動画（2D姿勢推定）とモデルの局面ごとの姿勢を比較し、パラメータを当てはめる。
//   node tools/videofit.mjs           … 現在の VIDEO_PRESET と動画の比較表を出力
//   node tools/videofit.mjs --fit     … 座標降下法で当てはめ、結果を出力（params.js へは手動で反映）
// モデル側は動画と同じ向きの仮想カメラ（平行投影）に関節中心を投影し、動画と同じ2D式で角度を算出する。
//   側方（三塁側）：画像x = +X（本塁方向）、画像y = +Y
//   前方（捕手側）：画像x = −Z（投手から見て左＝グローブ側）、画像y = +Y
import { defaultParams, VIDEO_PRESET } from '../src/params.js';
import { buildModel } from '../src/motion.js';
import { analyze } from '../src/analysis.js';

import { metricsFromRes, cost, VIDEO_TARGETS as T } from '../src/videofit.js';
const modelMetrics = P => metricsFromRes(analyze(buildModel(P)));

function table(m) {
  const f = x => (typeof x === 'number' ? x.toFixed(x < 5 && x > -5 && x % 1 ? 2 : 0) : x);
  console.log('pct      ' + T.pct.map(p => String(p).padStart(5)).join(''));
  for (const [g, k] of [['side', 'leadKnee'], ['side', 'pivotKnee'], ['side', 'trunkTilt'], ['side', 'leadLegIncl'], ['side', 'pivotLegIncl'], ['front', 'trunkLat']]) {
    console.log(`${k.padEnd(9)}V` + T[g][k].map(v => String(v).padStart(5)).join(''));
    console.log(`${''.padEnd(9)}M` + m[g][k].map(v => String(Math.round(v)).padStart(5)).join(''));
  }
  for (const [g, k] of [['side', 'elbowAtFC'], ['side', 'strideOverLeg'], ['side', 'pivotKneeMaxBeforeFC'], ['front', 'armAngleBR'], ['mkh', 'thighAboveHorizontal'], ['mkh', 'leadKneeFlex']])
    console.log(`${(g + '.' + k).padEnd(28)} video ${f(T[g][k])}  model ${f(m[g][k])}`);
  console.log(`slot(app定義)=${m.slot.toFixed(1)}°  stride=${m.strideRatio.toFixed(1)}%H  QC NG=${m.qcNG.join(',') || 'なし'}  warn=${m.warn.join(' ') || 'なし'}`);
}

const KEYS = { strideRatio: [70, 100, 1], kneeFC: [25, 65, 1], tKE: [20, 110, 5], kneeBR: [15, 55, 1], pivotSink: [20, 40, 1], fwdFC: [-15, 15, 1], fwdBR: [20, 50, 1], latFC: [-15, 5, 1], latBR: [0, 40, 1], abdBR: [85, 115, 1], elbowFC: [15, 110, 5], legLift: [0.6, 1.4, 0.05], pelvisShift: [-10, 30, 1], pivotDrag: [0.3, 1.5, 0.05] };
const make = over => { const P = defaultParams(); Object.assign(P, over); return P; };

if (process.argv[1] && process.argv[1].endsWith('videofit.mjs')) {
  if (process.argv.includes('--fit')) {
    let cur = { ...VIDEO_PRESET, ...(process.argv.includes('--from-last') ? JSON.parse(process.argv[process.argv.indexOf('--from-last') + 1]) : {}) }; let best = cost(modelMetrics(make(cur)));
    console.log('start cost', best.toFixed(2));
    for (let pass = 0; pass < 4; pass++) {
      for (const [k, [lo, hi, st]] of Object.entries(KEYS)) {
        for (const mul of [4, 1]) {
          let improved = true;
          while (improved) {
            improved = false;
            for (const dir of [1, -1]) {
              const v = Math.min(hi, Math.max(lo, +(cur[k] + dir * st * mul).toFixed(3)));
              if (v === cur[k]) continue;
              const c = cost(modelMetrics(make({ ...cur, [k]: v })));
              if (c < best - 1e-6) { best = c; cur = { ...cur, [k]: v }; improved = true; break; }
            }
          }
        }
      }
      console.log(`pass ${pass} cost ${best.toFixed(2)}`, JSON.stringify(cur));
    }
    table(modelMetrics(make(cur)));
  } else {
    console.log('--- 初期設定（文献ベースの合成モデル） ---'); const m0 = modelMetrics(defaultParams()); table(m0); console.log('cost', cost(m0).toFixed(2));
    console.log('--- 動画参照フォーム（VIDEO_PRESET） ---'); const m1 = modelMetrics(make(VIDEO_PRESET)); table(m1); console.log('cost', cost(m1).toFixed(2));
  }
}
