import { buildMotion, defaultConfig, JOINTS } from '../src/core/motion.js';
import fs from 'node:fs';
const cfg = { ...defaultConfig(), ...JSON.parse(process.argv[3] || '{}') };
const t = Date.now(), m = buildMotion(cfg); const J = {}; for (const k of JOINTS) J[k] = Array.from(m.J[k], v => +v.toFixed(4));
fs.writeFileSync(process.argv[2], JSON.stringify({ t0: m.t0, n: m.n, J, ev: m.events, hand: Array.from({ length: m.n }, (_, i) => i) }));
const f = o => Object.entries(o).map(([k, v]) => k + '=' + (typeof v === 'number' ? v.toFixed(1) : JSON.stringify(v))).join('  ');
console.log(Date.now() - t, 'ms'); console.log(f(m.events)); console.log(f(m.metrics)); console.log('plate', m.plate, 'reach', Math.max(...m.reachL).toFixed(3), Math.max(...m.reachR).toFixed(3));
