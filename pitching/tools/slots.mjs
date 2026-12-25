// アームスロット別の調整。リリース前後の腕・体幹(LM法)と、最大外旋〜リリースで頭の高さを一定にする骨盤高を交互に解く。
// node tools/slots.mjs [slot out.json]
import { optimize } from './optimize.mjs'; import fs from 'node:fs';
const T = { overhand: { el: -2.8, hab: 10, habW: .15, habMER: -2 }, threequarter: { slot: 40, latBR: 16, latMER: 18, fwd: 40, abd: 91, hab: 10, habW: .15, habMER: -2, el: -2.3 }, sidearm: { slot: 10, latBR: 1, latMER: 3, fwd: 32, fwdM: 24, tilt: null, abd: 89, rotBR: 118, mer: 182, erBR: 122, el: -1 }, underhand: { slot: -22, latBR: -27, latMER: -24, fwd: 46, fwdM: 34, tilt: null, abd: 90, rotBR: 116, mer: 180, erBR: 122, el: 1.5, speed: 34 } };
function solveSlot(slot) {
  let py = null, r;
  for (let it = 0; it < 3; it++) {
    r = optimize({ slot, targets: T[slot], py, log: it === 2, iters: it === 2 ? 70 : 20 }); if (it === 2) break;
    const K = r.K.py, ts = [105, 120, 135, 150], d = {}, H = r.headAt(150).head.y; for (const t of ts) d[t] = 0;
    for (let j = 0; j < 12; j++) for (const t of ts) d[t] += ((t === 105 ? H + .006 : H) - r.headAt(t, d).head.y) / r.L.k * .8;
    py = Object.fromEntries(ts.map(t => [t, +(K.find(q => q[0] === t)[1] + d[t]).toFixed(4)]));
  }
  r.out.py = Object.fromEntries(Object.entries(py).map(([t, v]) => [t, [v]])); return r.out;
}
const only = process.argv[2]; if (only) fs.writeFileSync(process.argv[3], JSON.stringify(solveSlot(only)));
else { const o = {}; for (const s in T) o[s] = solveSlot(s); fs.writeFileSync(new URL('../src/core/slotData.js', import.meta.url), '// tools/slots.mjs による自動生成。リリース前後のキーフレーム(LM法で調整)\nexport const SLOT_KNOTS = ' + JSON.stringify(o) + ';\n'); }
