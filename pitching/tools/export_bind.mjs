import { bindPose, BONES, HAND, UA_F, FA_F, TH_F } from '../src/view/rig.js'; import fs from 'node:fs';
const { b, J } = bindPose(), o = { bones: BONES, bind: {}, J: {}, HAND, UA_F, FA_F, TH_F }; for (const n in b) o.bind[n] = { p: b[n].p.toArray(), q: b[n].q.toArray() }; for (const n in J) o.J[n] = J[n].toArray(); fs.writeFileSync(process.argv[2], JSON.stringify(o)); console.log(o.J);
