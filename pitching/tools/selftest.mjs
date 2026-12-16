// 品質管理チェックの自己テスト（ブラウザ不要）：npm run selftest
import { defaultParams, STYLE_PRESETS, SLOT_PRESETS, VIDEO_PRESET } from '../src/params.js';
import { buildModel } from '../src/motion.js';
import { analyze } from '../src/analysis.js';
let fail = 0;
for (const style of Object.keys(STYLE_PRESETS)) for (const slot of Object.keys(SLOT_PRESETS)) for (const env of ['mound', 'flat']) {
  const P = defaultParams(); Object.assign(P, STYLE_PRESETS[style], SLOT_PRESETS[slot]); P.style = style; P.slot = slot; P.env = env;
  const r = analyze(buildModel(P));
  const ng = r.qc.filter(q => !q.ok);
  if (ng.length || r.M.warn.length) fail++;
  console.log(`${ng.length ? 'NG' : 'OK'} ${style}/${slot}/${env} slot=${r.stat.slot.toFixed(1)}° stride=${r.stat.strideRatio.toFixed(1)}% MER=${r.series.erR[r.idx(r.ev.mer)].toFixed(0)}° ${ng.map(q => q.id + ':' + q.val).join(' ')} ${r.M.warn.join(' ')}`);
}
for (const ratio of [60, 70, 83, 95, 105, 110]) {
  const P = defaultParams(); P.strideRatio = ratio; const r = analyze(buildModel(P));
  console.log(`stride ${ratio}% → measured ${r.stat.strideRatio.toFixed(1)}%  warn: ${r.M.warn.length ? r.M.warn.join(' ') : 'none'}  QC NG: ${r.qc.filter(q => !q.ok).map(q => q.id).join(',') || 'none'}`);
}
for (const hand of ['R', 'L']) for (const env of ['mound', 'flat']) {
  const P = defaultParams(); Object.assign(P, VIDEO_PRESET); P.hand = hand; P.env = env;
  const r = analyze(buildModel(P)); const ng = r.qc.filter(q => !q.ok);
  if (ng.length || r.M.warn.length) fail++;
  console.log(`${ng.length ? 'NG' : 'OK'} video-preset/${hand}/${env} slot=${r.stat.slot.toFixed(1)}° stride=${r.stat.strideRatio.toFixed(1)}% ${ng.map(q => q.id + ':' + q.val).join(' ')} ${r.M.warn.join(' ')}`);
}
process.exit(fail ? 1 : 0);
