// メッシュ資産(量子化バイナリ)の復号
import * as THREE from 'three';
import bin from '../data/meshes.bin';
let cache = null;
export function loadAssets() {
  if (cache) return cache; const buf = bin.buffer.slice(bin.byteOffset, bin.byteOffset + bin.byteLength), hl = new DataView(buf).getUint32(0, true), head = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, hl))), o = 4 + hl, geo = {};
  for (const m of head.meshes) {
    const q = new Uint16Array(buf, o + m.pos[0], m.pos[1]), pos = new Float32Array(m.n * 3); for (let i = 0; i < m.n; i++) for (let k = 0; k < 3; k++) pos[i * 3 + k] = m.lo[k] + q[i * 4 + k] * m.sc;
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const nr = new Int8Array(buf, o + m.nor[0], m.nor[1]), n3 = new Int8Array(m.n * 4), ao = new Uint8Array(m.n); for (let i = 0; i < m.n; i++) { for (let k = 0; k < 3; k++) n3[i * 4 + k] = nr[i * 4 + k]; ao[i] = nr[i * 4 + 3] * 2; }
    const ni = new THREE.InterleavedBuffer(n3, 4); g.setAttribute('normal', new THREE.InterleavedBufferAttribute(ni, 3, 0, true)); g.setAttribute('aAO', new THREE.BufferAttribute(ao, 1, true));
    g.setAttribute('skinIndex', new THREE.BufferAttribute(new Uint8Array(buf, o + m.si[0], m.si[1]), 4)); g.setAttribute('skinWeight', new THREE.BufferAttribute(new Uint8Array(buf, o + m.sw[0], m.sw[1]), 4, true));
    g.setAttribute('aT', new THREE.BufferAttribute(new Uint8Array(buf, o + m.at[0], m.at[1]), 4)); g.setIndex(new THREE.BufferAttribute(new Uint16Array(buf, o + m.ix[0], m.ix[1]), 1)); g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 60); geo[m.name] = g;
  }
  geo.handL = mirror(geo.hand, head.bones); return cache = { geo, jid: head.jid, bones: head.bones };
}
function mirror(g, bones) { // 右手 → 左手
  const r = g.clone(), p = r.attributes.position, n = r.attributes.normal, si = r.attributes.skinIndex, ix = r.index.array.slice(), map = bones.map(b => b.endsWith('R') ? bones.indexOf(b.slice(0, -1) + 'L') : bones.indexOf(b));
  for (let i = 0; i < p.count; i++) { p.setX(i, -p.getX(i)); n.setX(i, -n.getX(i)); for (let k = 0; k < 4; k++) si.array[i * 4 + k] = map[si.array[i * 4 + k]]; } for (let i = 0; i < ix.length; i += 3) { const t = ix[i]; ix[i] = ix[i + 1]; ix[i + 1] = t; }
  r.setIndex(new THREE.BufferAttribute(ix, 1)); return r;
}
/** 硬式球: 縫い目を曲線からテクスチャ化 */
export function ballTexture() {
  const w = 512, h = 256, c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'), im = x.createImageData(w, h), S = [], a = .4; // 縫い目曲線
  for (let i = 0; i < 400; i++) { const t = i / 400 * 2 * Math.PI, al = Math.PI / 2 - (Math.PI / 2 - a) * Math.cos(t), be = t / 2 + a * Math.sin(2 * t); for (const s of [0]) S.push([Math.sin(al) * Math.cos(be + s), Math.sin(al) * Math.sin(be + s), Math.cos(al), t]); }
  for (let i = 0; i < 400; i++) { const t = 2 * Math.PI + i / 400 * 2 * Math.PI, al = Math.PI / 2 - (Math.PI / 2 - a) * Math.cos(t), be = t / 2 + a * Math.sin(2 * t); S.push([Math.sin(al) * Math.cos(be), Math.sin(al) * Math.sin(be), Math.cos(al), t]); }
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const th = (j + .5) / h * Math.PI, ph = (i + .5) / w * 2 * Math.PI, px = Math.sin(th) * Math.cos(ph), py = Math.sin(th) * Math.sin(ph), pz = Math.cos(th); let d = 9, tt = 0; for (let q = 0; q < S.length; q++) { const s = S[q], e = (px - s[0]) ** 2 + (py - s[1]) ** 2 + (pz - s[2]) ** 2; if (e < d) { d = e; tt = s[3]; } }
    d = Math.sqrt(d); const st = d < .02 ? 1 : d < .105 && Math.sin(tt * 27 + d * 14) > .15 ? 1 : 0, k = (j * w + i) * 4; im.data[k] = st ? 176 : 246; im.data[k + 1] = st ? 32 : 245; im.data[k + 2] = st ? 38 : 240; im.data[k + 3] = 255; }
  x.putImageData(im, 0, 0); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
