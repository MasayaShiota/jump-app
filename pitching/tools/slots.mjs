import { optimize } from './optimize.mjs'; import fs from 'node:fs';
const T = { overhand: {}, threequarter: { slot: 40, latBR: 16, latMER: 18, fwd: 32, abd: 91 }, sidearm: { slot: 10, latBR: 1, latMER: 3, fwd: 28, abd: 89, rotBR: 118, mer: 182, erBR: 122 }, underhand: { slot: -22, latBR: -27, latMER: -24, fwd: 44, abd: 90, rotBR: 116, mer: 180, erBR: 122, el: 1.5, speed: 34 } };
const o = {}; for (const s in T) { const r = optimize({ slot: s, targets: T[s] }); o[s] = r.out; }
fs.writeFileSync(new URL('../src/core/slotData.js', import.meta.url), '// tools/slots.mjs による自動生成。リリース前後のキーフレーム(LM法で調整)\nexport const SLOT_KNOTS = ' + JSON.stringify(o) + ';\n');
