// PITCHING BIOMECHANICS 3D — アプリケーション本体
import * as THREE from 'three';
import { defaultParams, STYLE_PRESETS, SLOT_PRESETS, PARAM_INFO, VIDEO_PRESET } from './params.js';
import { metricsFromRes, cost as videoCost, VIDEO_TARGETS } from './videofit.js';
import { defaultBody, anthro } from './anthro.js';
import { buildModel, solveEdit } from './motion.js';
import { evalPose } from './rig.js';
import { analyze, measure, phaseAt, PHASES, EVENT_DEFS, DT, FS } from './analysis.js';
import { Stage, ModelView, TRAILS } from './scene.js';
import { drawKS, KS_SERIES } from './charts.js';
import { saveFile, encodeGIF, makeZip, toCSV, getDownloads } from './export.js';
import { EVENT_TEXT, REFERENCES, OTHER_SOURCES, ANGLE_DEFS, FORMULAS, LIMITS, DATA_CATEGORIES } from './content.js';
import { JOINT_GROUPS, JOINT_CTRLS, JOINT_TO_GROUP, DISPLAY, DEFAULT_VIEW } from './defs.js';
import { fmt, clamp, D2R, R2D } from './math.js';

const $ = s => document.querySelector(s);
const el = (tag, attrs = {}, html) => { const e = document.createElement(tag); for (const [k, v] of Object.entries(attrs)) { if (k === 'class') e.className = v; else if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else e.setAttribute(k, v); } if (html != null) e.innerHTML = html; return e; };
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const clone = o => JSON.parse(JSON.stringify(o));
const getK = (o, path) => path.split('.').reduce((a, k) => a?.[k], o);
const setK = (o, path, v) => { const ks = path.split('.'); let a = o; for (let i = 0; i < ks.length - 1; i++) a = a[ks[i]]; a[ks[ks.length - 1]] = v; };
let toastT;
const toast = msg => { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 2600); };
const store = { get(k, d) { try { const v = localStorage.getItem('pb3d.' + k); return v ? JSON.parse(v) : d; } catch { return d; } }, set(k, v) { try { localStorage.setItem('pb3d.' + k, JSON.stringify(v)); } catch { } } };

// ------------------------------------------------------------------ 状態
const S = {
  P: defaultParams(), PB: null, M: null, res: null, MB: null, resB: null,
  t: 0, playing: false, dir: 1, speed: 0.25, dur: 0, loop: true, ab: { a: null, b: null },
  tmode: 'A', selected: null, group: 'arm', target: 'A', editW: 60,
  cmp: { on: false, layout: 'side', sync: 'fc', preset: 'same' },
  view: { ...DEFAULT_VIEW, ...store.get('view', {}) }, trailMode: 'upto', proj: 'persp', orbitSel: false,
  ghost: { mode: 'off', n: 5, interval: 40, opacity: 0.35, events: ['mkh', 'fc', 'mer', 'br', 'ft'] },
  grfData: null, imported: null, importedLabel: null, ksRange: 'focus', ksVis: {},
  dirty: false,
};
S.P.edits = [];

// ------------------------------------------------------------------ 3D
const canvas = $('#c3d');
const stage = new Stage(canvas);
const viewA = new ModelView(stage, 'A');
const viewB = new ModelView(stage, 'B');
viewB.root.visible = false;

function rebuild(which = 'A', full = true) {
  const P = which === 'A' ? S.P : S.PB;
  const M = buildModel(P, which === 'A' ? S.imported : null);
  if (!full) { if (which === 'A') S.M = M; else S.MB = M; return M; }
  const res = analyze(M);
  if (which === 'A') { S.M = M; S.res = res; } else { S.MB = M; S.resB = res; }
  return res;
}
let lastBodyKey = { A: '', B: '' };
function applyModel(which = 'A') {
  const res = which === 'A' ? S.res : S.resB, P = which === 'A' ? S.P : S.PB, view = which === 'A' ? viewA : viewB;
  const key = JSON.stringify(P.body);
  if (key !== lastBodyKey[which]) { view.setBody(res.M.A, which === 'B' && S.cmp.on && S.cmp.layout === 'overlay' ? 0.5 : 1); lastBodyKey[which] = key; }
  view.setHand(P.hand);
  view.setTrails(res);
  view.setVisible(S.view);
}
function fullRebuild(opts = {}) {
  rebuild('A'); applyModel('A');
  if (S.cmp.on) { rebuild('B'); applyModel('B'); }
  if (!opts.keepTime) S.t = clamp(S.t, S.res.t0, S.res.t1);
  stage.buildEnv(S.P.env); applyEnvVis();
  buildTimeline(); refreshPanels(); scheduleThumbs(); drawWarnings();
  S.dirty = true;
}
function applyEnvVis() {
  const it = stage.envItems || {};
  if (it.ground) it.ground.visible = S.view.ground;
  if (it.grid) it.grid.visible = S.view.grid;
  if (it.mound) it.mound.visible = S.view.mound;
  if (it.rubber) it.rubber.visible = S.view.mound || S.P.env === 'flat';
  for (const k of ['pitchLine', 'pitchArrow', 'pitchLabel']) if (it[k]) it[k].visible = S.view.pitchLine;
}

// ------------------------------------------------------------------ 時間表示
const tB = () => S.res.M.tBR;
function tfmt(t, mode = S.tmode, res = S.res) {
  if (mode === 'A') return fmt((t - res.t0) / (res.t1 - res.t0) * 100, 1) + '%';
  if (mode === 'B') return fmt(t / res.M.tBR * 100, 1) + '%';
  return (t >= 0 ? '+' : '') + Math.round(t) + ' ms';
}
const pctA = (t, res = S.res) => (t - res.t0) / (res.t1 - res.t0) * 100;
const pctB = (t, res = S.res) => t / res.M.tBR * 100;

// ------------------------------------------------------------------ タイムライン
function buildTimeline() {
  const res = S.res, span = res.t1 - res.t0, X = t => ((t - res.t0) / span * 100) + '%';
  const ph = $('#tlPhases'); ph.innerHTML = '';
  for (const p of PHASES) {
    const a = res.ev[p.from], b = res.ev[p.to];
    const d = el('div', { title: `${p.jp} / ${p.en}` }, esc(p.jp));
    d.style.width = ((b - a) / span * 100) + '%'; d.style.background = p.color;
    if (p.id === 'cock') d.style.color = '#07152E';
    ph.appendChild(d);
  }
  const evs = $('#tlEvents'); evs.innerHTML = '';
  const W = $('#timeline').clientWidth || 1000; let lastX = -1e9, lastX2 = -1e9;
  for (const e of [...res.events].sort((a, b) => a.t - b.t)) {
    const px = (e.t - res.t0) / span * W;
    let lv = 0; if (px - lastX < 30) { lv = px - lastX2 < 30 ? 2 : 1; } if (lv === 0) lastX = px; else if (lv === 1) lastX2 = px;
    const d = el('div', { class: 'tl-ev' + (e.detected ? ' det' : '') + (lv === 2 ? ' nolab' : lv === 1 ? ' lv1' : ''), title: `${e.jp}（${e.en}）${tfmt(e.t)}` }, `<i></i><span>${esc(e.ab)}</span>`);
    d.style.left = X(e.t);
    d.addEventListener('pointerdown', ev => { ev.stopPropagation(); seek(e.t); showEvent(e.id); });
    evs.appendChild(d);
  }
  const ax = $('#tlAxis'); ax.innerHTML = '';
  const ticks = [];
  if (S.tmode === 'A') for (let p = 0; p <= 100; p += 10) ticks.push([res.t0 + p / 100 * span, p + '%']);
  else if (S.tmode === 'B') for (let p = Math.ceil(pctB(res.t0) / 100) * 100; p <= pctB(res.t1); p += 100) ticks.push([p / 100 * tB(), p + '%']);
  else for (let t = Math.ceil(res.t0 / 250) * 250; t <= res.t1; t += 250) ticks.push([t, t + '']);
  for (const [t, lab] of ticks) { const s = el('span', {}, lab); s.style.left = X(t); ax.appendChild(s); }
  drawAB();
}
function drawAB() {
  const ab = $('#tlAB'), res = S.res;
  if (S.ab.a == null || S.ab.b == null) { ab.hidden = true; return; }
  const span = res.t1 - res.t0;
  ab.hidden = false; ab.style.left = ((S.ab.a - res.t0) / span * 100) + '%'; ab.style.width = ((S.ab.b - S.ab.a) / span * 100) + '%';
}
{
  const tl = $('#timeline');
  const pick = e => { const r = tl.getBoundingClientRect(); const u = clamp((e.clientX - r.left) / r.width, 0, 1); seek(S.res.t0 + u * (S.res.t1 - S.res.t0)); };
  tl.addEventListener('pointerdown', e => { tl.setPointerCapture(e.pointerId); S.playing = false; updatePlayBtn(); pick(e); });
  tl.addEventListener('pointermove', e => { if (e.buttons) pick(e); });
}

// ------------------------------------------------------------------ 再生
function seek(t) { S.t = clamp(Math.round(t / DT) * DT, S.res.t0, S.res.t1); S.dirty = true; }
function updatePlayBtn() { $('#bPlay').textContent = S.playing ? '❚❚' : '▶︎'; $('#bRev').setAttribute('aria-pressed', S.playing && S.dir < 0); }
$('#bPlay').onclick = () => { S.playing = !S.playing; if (S.playing) S.dir = 1; if (S.playing && S.t >= S.res.t1 && !S.loop) S.t = S.res.t0; updatePlayBtn(); };
$('#bRev').onclick = () => { if (S.playing && S.dir < 0) S.playing = false; else { S.playing = true; S.dir = -1; } updatePlayBtn(); };
$('#bStepF').onclick = () => { S.playing = false; updatePlayBtn(); seek(S.t + DT); };
$('#bStepB').onclick = () => { S.playing = false; updatePlayBtn(); seek(S.t - DT); };
const evTimes = () => [...new Set(S.res.events.map(e => e.t))].sort((a, b) => a - b);
$('#bNextEv').onclick = () => { const n = evTimes().find(t => t > S.t + 0.5); if (n != null) { seek(n); showNearestEvent(); } };
$('#bPrevEv').onclick = () => { const n = evTimes().reverse().find(t => t < S.t - 0.5); if (n != null) { seek(n); showNearestEvent(); } };
$('#bLoop').onclick = e => { S.loop = !S.loop; e.target.setAttribute('aria-pressed', S.loop); };
$('#bA').onclick = e => { if (S.ab.a != null && Math.abs(S.ab.a - S.t) < 1) { S.ab.a = null; } else S.ab.a = S.t; if (S.ab.b != null && S.ab.a != null && S.ab.b <= S.ab.a) S.ab.b = null; e.target.setAttribute('aria-pressed', S.ab.a != null); drawAB(); toast(S.ab.a != null ? `区間の開始点：${tfmt(S.ab.a)}` : '開始点を解除'); };
$('#bB').onclick = e => { if (S.ab.b != null && Math.abs(S.ab.b - S.t) < 1) { S.ab.b = null; } else S.ab.b = S.t; if (S.ab.a != null && S.ab.b != null && S.ab.b <= S.ab.a) { toast('B点はA点より後に設定してください'); S.ab.b = null; } e.target.setAttribute('aria-pressed', S.ab.b != null); drawAB(); if (S.ab.b != null) toast(`区間リピート：${tfmt(S.ab.a ?? S.res.t0)} 〜 ${tfmt(S.ab.b)}`); };
$('#speedSel').onchange = e => { S.speed = +e.target.value; $('#durSel').value = '0'; S.dur = 0; };
$('#durSel').onchange = e => { S.dur = +e.target.value; };
$('#tmodeSeg').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; S.tmode = b.dataset.v; for (const x of $('#tmodeSeg').children) x.setAttribute('aria-pressed', x === b); buildTimeline(); refreshTimingPanel(); S.dirty = true; });
document.addEventListener('keydown', e => {
  if (e.target.matches('input,select,textarea')) return;
  if (e.code === 'Space') { e.preventDefault(); $('#bPlay').click(); }
  else if (e.key === 'ArrowRight') seek(S.t + (e.shiftKey ? 10 : DT)), S.playing = false, updatePlayBtn();
  else if (e.key === 'ArrowLeft') seek(S.t - (e.shiftKey ? 10 : DT)), S.playing = false, updatePlayBtn();
  else if (e.key === ']') $('#bNextEv').click();
  else if (e.key === '[') $('#bPrevEv').click();
});
function speedFactor() { return S.dur > 0 ? (S.res.t1 - S.res.t0) / (S.dur * 1000) : S.speed; }

// ------------------------------------------------------------------ ヘッダー操作
$('#handSeg').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; for (const x of $('#handSeg').children) x.setAttribute('aria-pressed', x === b); S.P.hand = b.dataset.v; if (S.PB) S.PB.hand = b.dataset.v; fullRebuild({ keepTime: true }); });
$('#styleSel').onchange = e => { const P = tgtP(); applyStyle(P, e.target.value); fullRebuild(); S.t = S.res.t0; };
$('#slotSel').onchange = e => { const P = tgtP(); applySlot(P, e.target.value); fullRebuild({ keepTime: true }); };
$('#envSel').onchange = e => { S.P.env = e.target.value; if (S.PB) S.PB.env = e.target.value; fullRebuild({ keepTime: true }); };
$('#panelToggle').onclick = () => { $('#work').classList.toggle('nopanel'); setTimeout(onResize, 30); };
$('#fsBtn').onclick = () => { const d = document; try { if (!d.fullscreenElement) d.documentElement.requestFullscreen?.(); else d.exitFullscreen?.(); } catch { toast('全画面表示はこの環境では利用できません'); } };
function applyStyle(P, st) { P.style = st; const p = STYLE_PRESETS[st]; for (const k of ['tStart', 'tLift', 'tMKH', 'tHS', 'legLift']) P[k] = p[k]; }
function applySlot(P, sl) { P.slot = sl; const p = SLOT_PRESETS[sl]; for (const k of ['latBR', 'abdBR', 'fwdBR', 'hzBR', 'pronBR']) P[k] = p[k]; }
const tgtP = () => (S.target === 'B' && S.cmp.on ? S.PB : S.P);

// ------------------------------------------------------------------ タブ
$('#tabs').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  for (const x of $('#tabs').children) x.setAttribute('aria-selected', x === b);
  for (const p of document.querySelectorAll('.pane')) p.hidden = p.id !== 'pane-' + b.dataset.tab;
  S.tab = b.dataset.tab; S.dirty = true;
  if (S.tab === 'ks') requestAnimationFrame(drawKSNow);
});
S.tab = 'ov';

// ------------------------------------------------------------------ 概要タブ
const METRICS = [
  ['ステップ長', 'strideLen', 'cm', true], ['ステップ長身長比', 'strideRatio', '%', true], ['身体重心 X（投球方向）', 'comX', 'cm'], ['身体重心 高さ', 'comY', 'cm'],
  ['骨盤回旋角度', 'pelvisOpen', 'deg'], ['胸郭回旋角度', 'trunkOpen', 'deg'], ['骨盤と胸郭の回旋角度差', 'sep', 'deg'], ['骨盤回旋角速度', 'vPelvis', 'deg/s'],
  ['胸郭回旋角速度', 'vTrunk', 'deg/s'], ['体幹前傾角度', 'trunkFwd', 'deg'], ['体幹側屈角度（グローブ側+）', 'trunkLat', 'deg'], ['肩関節外旋角度', 'erR', 'deg'],
  ['肩関節外転角度', 'abdR', 'deg'], ['肘関節屈曲角度', 'elbowR', 'deg'], ['踏み込み脚 膝関節屈曲角度', 'kneeL', 'deg'], ['リリース高（フィールド面から）', 'relHeight', 'cm', true],
  ['リリースの左右位置（投球腕側+）', 'relSide', 'cm', true], ['エクステンション', 'extension', 'cm', true], ['アームスロット（BR）', 'slot', 'deg', true], ['身体重心 左右（投球腕側+）', 'comZ', 'cm'],
];
const QUICK = [['肩 水平内転', 'hzR'], ['肩 屈曲（派生）', 'shFlexR'], ['前腕 回内', 'pronR'], ['軸脚 膝屈曲', 'kneeR'], ['踏み込み脚 股関節屈曲', 'hipFlexL'], ['骨盤 前傾', 'pelvisTilt'], ['胸郭の相対回旋', 'trunkRel'], ['足部の向き（踏込）', 'footDirL']];
function buildOverview() {
  $('#metrics').innerHTML = METRICS.map(([jp, k, u, st]) => `<div class="metric${st ? ' static' : ''}" title="${st ? '投球ごとの代表値（FCまたはBR時点）' : '現在フレームの値'}"><div class="k">${esc(jp)}</div><div class="v"><span id="m_${k}">—</span><small>${u}</small></div></div>`).join('');
  $('#angleQuick').innerHTML = QUICK.map(([jp, k]) => `<div class="metric"><div class="k">${esc(jp)}</div><div class="v"><span id="q_${k}">—</span><small>deg</small></div></div>`).join('');
}
buildOverview();
let cur = null; // 現在フレームの算出値
function refreshLive() {
  const res = S.res, i = res.idx(S.t), m = cur.m, st = res.stat;
  const set = (id, v, d = 1) => { const e = document.getElementById(id); if (e) e.textContent = fmt(v, d); };
  const sgn = S.P.hand === 'L' ? -1 : 1;
  set('m_strideLen', st.strideLen); set('m_strideRatio', st.strideRatio); set('m_comX', m.com.x * 100); set('m_comY', (m.com.y - res.M.field) * 100); set('m_comZ', m.com.z * 100);
  set('m_pelvisOpen', m.pelvisOpen); set('m_trunkOpen', m.trunkOpen); set('m_sep', m.pelvisOpen - m.trunkOpen);
  set('m_vPelvis', res.vel.pelvis[i], 0); set('m_vTrunk', res.vel.trunk[i], 0);
  set('m_trunkFwd', m.trunkFwd); set('m_trunkLat', m.trunkLat); set('m_erR', m.erR); set('m_abdR', m.abdR); set('m_elbowR', m.elbowR); set('m_kneeL', m.kneeL);
  set('m_relHeight', st.relHeight); set('m_relSide', st.relSide); set('m_extension', st.extension); set('m_slot', st.slot);
  for (const [, k] of QUICK) set('q_' + k, m[k]);
  const ph = phaseAt(res, S.t);
  $('#phaseJp').textContent = ph.jp; $('#phaseEn').textContent = ph.en; $('#phaseChip').style.borderLeftColor = ph.color;
  $('#pcJp').textContent = ph.jp; $('#pcEn').textContent = ph.en; $('#pcDot').style.background = ph.color;
  $('#pcTime').innerHTML = `<div><dt>全体 %（モードA）</dt><dd>${fmt(pctA(S.t), 1)}%</dd></div><div><dt>FC→BR %（モードB）</dt><dd>${fmt(pctB(S.t), 1)}%</dd></div><div><dt>実時間（FC=0）</dt><dd>${S.t >= 0 ? '+' : ''}${Math.round(S.t)} ms</dd></div>`;
  $('#timeChip').textContent = `${tfmt(S.t)}　|　${S.t >= 0 ? '+' : ''}${Math.round(S.t)} ms`;
  $('#tRead').textContent = `${tfmt(S.t)}（${S.t >= 0 ? '+' : ''}${Math.round(S.t)} ms）／再生 ×${fmt(speedFactor(), 3)}`;
  const span = res.t1 - res.t0;
  $('#tlHead').style.left = ((S.t - res.t0) / span * 100) + '%';
  for (const th of document.querySelectorAll('.thumb')) th.setAttribute('aria-current', Math.abs(+th.dataset.t - S.t) < 1.5);
  if (S.tab === 'jt') refreshJointValues();
  if (S.tab === 'ks') drawKSNow();
}
function refreshQC() {
  $('#qcList').innerHTML = S.res.qc.map(q => `<li class="${q.ok ? '' : 'ng'}"><b>${q.ok ? '✓' : '!'}</b><span>${esc(q.jp)}<small>${esc(q.val)}</small></span></li>`).join('');
}
function showEvent(id, res = S.res) {
  const e = res.events.find(x => x.id === id); if (!e) return;
  const img = thumbCache[id] || '';
  const c = $('#evCard'); c.hidden = false; c.dataset.id = id;
  c.innerHTML = `${img ? `<img src="${img}" alt="${esc(e.jp)}の姿勢">` : '<div></div>'}<div><h4>${esc(e.jp)} <small>${esc(e.en)}（${esc(e.ab)}）</small></h4>
  <div class="meta">経過時間 ${Math.round(e.t - res.t0)} ms（開始から）／ ${e.t >= 0 ? '+' : ''}${Math.round(e.t)} ms（FC基準）／ 全体 ${fmt(pctA(e.t, res), 1)}% ／ FC→BR ${fmt(pctB(e.t, res), 1)}%　${e.detected ? '［時系列から自動検出］' : '［定義イベント］'}</div>
  <p>${esc(EVENT_TEXT[id])}</p></div>`;
}
function showNearestEvent() { const e = S.res.events.find(x => Math.abs(x.t - S.t) < 1.5); if (e) showEvent(e.id); }
function drawWarnings() {
  const w = [...S.res.M.warn, ...(S.cmp.on && S.resB ? S.resB.M.warn.map(x => 'B：' + x) : [])];
  const box = $('#warnBox');
  box.hidden = !w.length; box.innerHTML = w.map(esc).join('<br>');
  refreshQC();
  const badge = $('#dataBadge');
  if (S.imported) { badge.textContent = `外部データ：${S.importedLabel}`; badge.classList.add('measured'); }
  else { badge.textContent = S.P.videoRef ? '動画参照フォーム（2D推定に当てはめた合成モデル）' : '教育用合成モデル（実測データではありません）'; badge.classList.remove('measured'); }
}

// ------------------------------------------------------------------ サムネイル
let thumbR = null, thumbCache = {}, thumbTimer;
function exportRenderer() {
  if (!thumbR) {
    const c = document.createElement('canvas');
    thumbR = new THREE.WebGLRenderer({ canvas: c, antialias: true, alpha: true, preserveDrawingBuffer: true });
    thumbR.shadowMap.enabled = true; thumbR.shadowMap.type = THREE.PCFSoftShadowMap;
    thumbR.toneMapping = THREE.NeutralToneMapping; thumbR.outputColorSpace = THREE.SRGBColorSpace;
  }
  return thumbR;
}
function scheduleThumbs() { clearTimeout(thumbTimer); thumbTimer = setTimeout(renderThumbs, 350); }
function renderThumbs() {
  const r = exportRenderer(); const W = 224, H = 124;
  r.setPixelRatio(1); r.setSize(W, H, false);
  const cam = new THREE.PerspectiveCamera(30, W / H, 0.05, 100);
  const s = S.P.hand === 'L' ? -1 : 1;
  cam.position.set(3.9, 1.5, 3.4 * s); cam.lookAt(0.75, 0.9, 0);
  const vis = saveVis(); hideForExport('model');
  const box = $('#thumbs'); box.innerHTML = '';
  thumbCache = {};
  for (const e of S.res.events) {
    viewA.update(evalPose(S.M, e.t), null);
    r.render(stage.scene, cam);
    const url = r.domElement.toDataURL('image/jpeg', 0.85);
    thumbCache[e.id] = url;
    const b = el('button', { class: 'thumb', 'data-t': e.t, title: `${e.jp}（${e.en}）` }, `<img alt="" src="${url}"><b>${esc(e.ab)}</b><span>${esc(e.jp)}</span><br><span>${tfmt(e.t)}</span>`);
    b.onclick = () => { seek(e.t); showEvent(e.id); S.playing = false; updatePlayBtn(); };
    box.appendChild(b);
  }
  restoreVis(vis); S.dirty = true;
  const cardId = $('#evCard').dataset.id; if (cardId) showEvent(cardId);
}
function saveVis() { return { a: viewA.root.visible, b: viewB.root.visible, helpers: viewA.helpers.visible, hb: viewB.helpers.visible, ghosts: viewA.ghostGroup.visible, gb: viewB.ghostGroup.visible, labels: viewA.labels.visible, axes: viewA.axes.visible }; }
function restoreVis(v) { viewA.root.visible = v.a; viewB.root.visible = v.b; viewA.helpers.visible = v.helpers; viewB.helpers.visible = v.hb; viewA.ghostGroup.visible = v.ghosts; viewB.ghostGroup.visible = v.gb; viewA.labels.visible = v.labels; viewA.axes.visible = v.axes; }
function hideForExport(kind) {
  viewA.helpers.visible = kind !== 'model'; viewB.helpers.visible = kind !== 'model';
  viewA.ghostGroup.visible = kind === 'ghost' || (kind !== 'model' && S.ghost.mode !== 'off'); viewB.ghostGroup.visible = viewA.ghostGroup.visible && S.cmp.on;
  viewA.labels.visible = kind === 'angles'; viewA.axes.visible = kind === 'angles' || kind === 'helpers';
  viewB.root.visible = S.cmp.on && kind !== 'model';
  if (kind === 'model') viewB.root.visible = false;
}

// ------------------------------------------------------------------ 関節角度タブ
function buildJointPanel() {
  const gbox = $('#jointGroups'); gbox.innerHTML = '';
  for (const g of JOINT_GROUPS) {
    const b = el('button', { 'aria-pressed': g.id === S.group }, `${esc(g.jp)} <small>${esc(g.en)}</small>`);
    b.onclick = () => { S.group = g.id; buildJointPanel(); };
    gbox.appendChild(b);
  }
  const rows = $('#jointRows'); rows.innerHTML = '';
  for (const c of JOINT_CTRLS.filter(c => c.g === S.group)) {
    const r = el('div', { class: 'jrow', id: 'jr_' + c.k.replace(/[:.]/g, '_') });
    r.innerHTML = `<div class="jl">${esc(c.jp)}<br><small>${esc(c.en)}</small></div><input type="number" step="1" min="${c.min}" max="${c.max}"><input type="range" step="1" min="${c.min}" max="${c.max}"><div class="why"></div>`;
    const num = r.querySelector('input[type=number]'), rng = r.querySelector('input[type=range]');
    const commit = v => applyJointEdit(c, +v);
    let t0;
    rng.addEventListener('input', () => { num.value = rng.value; clearTimeout(t0); t0 = setTimeout(() => commit(rng.value), 60); });
    rng.addEventListener('change', () => commit(rng.value));
    num.addEventListener('change', () => { rng.value = num.value; commit(num.value); });
    rows.appendChild(r);
  }
  if (S.group === 'glv') {
    const r = el('div', { class: 'jrow' });
    r.innerHTML = `<div class="jl">グローブの位置（胸郭座標系、cm）<br><small>Glove position relative to thorax</small></div><div></div><div class="why" id="glovePos"></div>`;
    rows.appendChild(r);
    const p = paramRow({ k: 'gloveTuck', jp: 'グローブの引きつけ量', en: 'Glove tuck', min: 0, max: 2, step: 0.05, unit: '倍' });
    rows.appendChild(p);
  }
  refreshJointValues(true);
  refreshEditList();
}
function measureKey(k, pose, M) { if (k.startsWith('ch:')) return M.C[k.slice(3)](pose.t); return measure(pose, M)[k]; }
function refreshJointValues(force) {
  const M = S.target === 'B' && S.cmp.on ? S.MB : S.M;
  const pose = evalPose(M, S.t), m = measure(pose, M);
  for (const c of JOINT_CTRLS.filter(c => c.g === S.group)) {
    const r = document.getElementById('jr_' + c.k.replace(/[:.]/g, '_')); if (!r) continue;
    const v = c.k.startsWith('ch:') ? M.C[c.k.slice(3)](S.t) : m[c.k];
    const num = r.querySelector('input[type=number]'), rng = r.querySelector('input[type=range]');
    if (document.activeElement !== num && document.activeElement !== rng) { num.value = Math.round(v); rng.value = Math.round(v); }
    const h = c.h(M, S.t);
    r.classList.toggle('ro', !!h.ro); num.disabled = rng.disabled = !!h.ro;
    r.querySelector('.why').textContent = h.ro || '';
  }
  const gp = document.getElementById('glovePos');
  if (gp) gp.textContent = `左右 ${fmt(m.gloveX, 0)}／上下 ${fmt(m.gloveY, 0)}／前方 ${fmt(m.gloveZ, 0)} cm（胸郭下端T12基準。前方が正）`;
}
function applyJointEdit(c, target) {
  const P = tgtP(), which = P === S.P ? 'A' : 'B';
  const M0 = which === 'A' ? S.M : S.MB;
  const h = c.h(M0, S.t); if (h.ro) return;
  const t = Math.round(S.t / DT) * DT;
  const ok = solveEdit(P, h.ch, t, S.editW, pose => measureKey(c.k, pose, which === 'A' ? S.M : S.MB), target, () => rebuild(which, false), h.step);
  if (!ok) toast('この局面では指定した角度に到達できません（接地・IKの制約）');
  rebuild(which); applyModel(which);
  buildTimeline(); refreshEditList(); scheduleThumbs(); drawWarnings(); S.dirty = true;
}
function refreshEditList() {
  const P = tgtP(); const box = $('#editList');
  if (!P.edits.length) { box.innerHTML = '<p class="note">まだ編集はありません。</p>'; return; }
  box.innerHTML = '';
  P.edits.forEach((e, i) => {
    const d = el('div', {}, `<span>${tfmt(e.t)}（${e.t >= 0 ? '+' : ''}${e.t} ms）・${esc(e.ch)}・差分 ${fmt(e.d, Math.abs(e.d) < 1 ? 3 : 1)}・±${e.w} ms</span>`);
    const go = el('button', { title: 'この時刻へ移動' }, '移動'); go.style.color = '#1D4ED8'; go.onclick = () => seek(e.t);
    const rm = el('button', {}, '削除'); rm.onclick = () => { P.edits.splice(i, 1); fullRebuild({ keepTime: true }); refreshEditList(); };
    const w = el('span'); w.append(go, rm); d.appendChild(w); box.appendChild(d);
  });
}
$('#editWidth').oninput = e => { S.editW = +e.target.value; $('#ewOut').textContent = S.editW + ' ms'; };
$('#clearEditsHere').onclick = () => { const P = tgtP(); P.edits = P.edits.filter(e => Math.abs(e.t - S.t) > 1); fullRebuild({ keepTime: true }); refreshEditList(); };
$('#clearEdits').onclick = () => { tgtP().edits = []; fullRebuild({ keepTime: true }); refreshEditList(); };

function selectJoint(name) {
  S.selected = name;
  viewA.body.setSelected(name);
  if (name && JOINT_TO_GROUP[name]) { S.group = JOINT_TO_GROUP[name]; buildJointPanel(); }
  if (name && S.orbitSel) { const p = evalPose(S.M, S.t).j[name === 'pelvis' ? 'pelvis' : name]; if (p) { const w = p.clone(); if (S.P.hand === 'L') w.z *= -1; stage.tween(stage.camera.position.clone().add(w.clone().sub(stage.controls.target)), w, 300); } }
  S.dirty = true;
}

// ------------------------------------------------------------------ 調整タブ（パラメータ）
function paramRow(d, P = null) {
  const r = el('div', { class: 'prow' });
  const id = 'p_' + d.k.replace(/\./g, '_');
  r.innerHTML = `<label for="${id}">${esc(d.jp)}${d.en ? ` <small>${esc(d.en)}</small>` : ''}${d.cat ? ` <span class="cat">${d.cat}</span>` : ''}</label><input type="number" id="${id}" step="${d.step || 1}" min="${d.min}" max="${d.max}"><input type="range" step="${d.step || 1}" min="${d.min}" max="${d.max}" aria-label="${esc(d.jp)}">`;
  const num = r.querySelector('input[type=number]'), rng = r.querySelector('input[type=range]');
  r.dataset.k = d.k;
  const set = v => {
    v = clamp(+v, d.min, d.max);
    const Pt = tgtP();
    if (d.set) d.set(Pt, v); else setK(Pt, d.k, v);
    debouncedRebuild();
  };
  rng.addEventListener('input', () => { num.value = rng.value; set(rng.value); });
  num.addEventListener('change', () => { rng.value = num.value; set(num.value); });
  r.refresh = () => { const Pt = tgtP(); const v = d.get ? d.get(Pt) : getK(Pt, d.k); if (document.activeElement !== num) num.value = +(+v).toFixed(3); if (document.activeElement !== rng) rng.value = v; };
  r.classList.add('param');
  return r;
}
let rbTimer;
function debouncedRebuild() { clearTimeout(rbTimer); rbTimer = setTimeout(() => { fullRebuild({ keepTime: true }); }, 90); }
function acc(title, open, ...children) { const d = el('details', { class: 'acc' }); if (open) d.open = true; d.appendChild(el('summary', {}, title)); const b = el('div', { class: 'accb' }); children.forEach(c => c && b.appendChild(c)); d.appendChild(b); return d; }
const readout = id => el('div', { class: 'readout', id });
function btns(list) { const r = el('div', { class: 'btnrow' }); for (const [lab, fn, cls] of list) { const b = el('button', cls ? { class: cls } : {}, lab); b.onclick = fn; r.appendChild(b); } return r; }
function buildAdjust() {
  const box = $('#adjBox'); box.innerHTML = '';
  const tgt = el('p', { class: 'note', id: 'adjTarget' });
  box.appendChild(tgt);
  // ⓪ 動画参照フォーム
  box.appendChild(acc('動画参照フォーム <small>Video-referenced form</small>', true,
    el('p', { class: 'note' }, '提供された投球動画（右投手・セットポジション）から2D姿勢推定（MediaPipe Pose）で局面ごとの姿勢を測り、それに近づくようステップ長・膝角度・骨盤位置・体幹傾斜・アーム角などを当てはめたフォームです。比較はモデルを動画と同じ向き（三塁側・捕手側）に投影した2D角度で行います。時間は FC=0%・BR=100% に正規化しています（動画のスロー倍率が不明なため、実時間[ms]は文献ベースの値のままです）。'),
    btns([['動画参照フォームを適用', () => { applyVideoPreset(tgtP()); syncHeader(); fullRebuild({ keepTime: true }); toast('動画参照フォームを適用しました'); }],
          ['文献ベースの初期値に戻す', () => { const P = tgtP(), d = defaultParams(); for (const k of Object.keys(VIDEO_PRESET)) P[k] = d[k]; delete P.videoRef; syncHeader(); fullRebuild({ keepTime: true }); }]]),
    el('div', { id: 'roVideo', class: 'readout' }),
    el('p', { class: 'note' }, '数値は画像平面上の2D角度で、3次元の関節角度とは一致しません。肩の外旋・内旋、前腕の回内外、角速度、地面反力は動画からは推定していません。')));
  // 身体寸法
  const bodyRows = [['height', '身長', 'Height', 140, 210, 'cm'], ['weight', '体重', 'Body mass', 45, 130, 'kg'], ['upperArm', '上腕長', 'Upper arm', 22, 42, 'cm'], ['forearm', '前腕長', 'Forearm', 18, 34, 'cm'], ['thigh', '大腿長', 'Thigh', 32, 56, 'cm'], ['shank', '下腿長', 'Shank', 32, 56, 'cm'], ['trunk', '体幹長（股関節中点〜肩）', 'Trunk', 40, 66, 'cm'], ['shoulderW', '肩幅（肩峰間）', 'Shoulder width', 34, 56, 'cm'], ['pelvisW', '骨盤幅', 'Pelvis width', 26, 42, 'cm']];
  const prop = el('label', { class: 'tgl' }, '<input type="checkbox" id="propChk" checked> 身長の変更時に各セグメント長を身長比で再計算する');
  box.appendChild(acc('身体寸法 <small>Anthropometrics</small>', false,
    el('p', { class: 'note' }, '変更した寸法は3Dモデルに反映され、接地条件・関節位置・骨盤高を再計算します。初期値は身長比（Drillis & Contini 1966／Winter 2009）。'),
    prop,
    ...bodyRows.map(([k, jp, en, mn, mx, u]) => paramRow({ k: 'body.' + k, jp: `${jp}（${u}）`, en, min: mn, max: mx, step: k === 'weight' || k === 'height' ? 1 : 0.5,
      set: (P, v) => { if (k === 'height' && $('#propChk').checked) { const b = defaultBody(v, P.body.weight); Object.assign(P.body, b); } else P.body[k] = v; } })),
    btns([['身体寸法を初期値に戻す', () => { tgtP().body = defaultBody(180, 80); fullRebuild({ keepTime: true }); }]])));
  // ① ステップ幅
  box.appendChild(acc('① ステップ幅 <small>Stride</small>', true,
    paramRow({ k: 'strideRatio', jp: 'ステップ長（身長比 %）', en: 'Stride length / height', min: 60, max: 110, step: 0.5, cat: '⑤' }),
    paramRow({ k: 'strideCm', jp: 'ステップ長（cm）', en: 'Stride length', min: 80, max: 230, step: 1, get: P => +(P.strideRatio * P.body.height / 100).toFixed(1), set: (P, v) => { P.strideRatio = clamp(v / P.body.height * 100, 60, 110); } }),
    paramRow({ k: 'strideLateral', jp: '両脚の左右方向の距離（インステップ+ / オープン−, cm）', en: 'Lateral foot offset', min: -40, max: 40, step: 1 }),
    btns([['インステップ', () => { tgtP().strideLateral = 20; fullRebuild({ keepTime: true }); }], ['ニュートラル', () => { tgtP().strideLateral = 0; fullRebuild({ keepTime: true }); }], ['オープンステップ', () => { tgtP().strideLateral = -20; fullRebuild({ keepTime: true }); }]]),
    paramRow({ k: 'footAngle', jp: '踏み込み足の接地角度（クローズド+, deg）', en: 'Front foot angle', min: -20, max: 45, step: 1 }),
    readout('roStride'),
    el('p', { class: 'note' }, '教育用の初期操作範囲は身長の60〜110%。ステップ長を±25%変えた実験例：Crotin et al. (2014)。到達できない姿勢になると画面左下に警告が表示されます。')));
  // ② 下半身
  box.appendChild(acc('② 下半身 <small>Lower body</small>', false,
    paramRow({ k: 'pivotSink', jp: '軸脚の沈み込み量（膝屈曲, deg）', en: 'Pivot-leg sink', min: 5, max: 70 }),
    paramRow({ k: 'pelvisShift', jp: '骨盤の並進移動（後方＝投手板側 +, cm）', en: 'Pelvis translation (posterior +)', min: -25, max: 25 }),
    paramRow({ k: 'pivotDrag', jp: '軸足の引きずり量（FC→BR, 倍率）', en: 'Pivot-foot drag', min: 0.2, max: 1.6, step: 0.05 }),
    paramRow({ k: 'kneeFC', jp: '踏み込み脚 接地時の膝屈曲（deg）', en: 'Lead knee flexion at FC', min: 15, max: 85, cat: '⑤' }),
    paramRow({ k: 'kneeBR', jp: '踏み込み脚 リリース時の膝屈曲（deg）', en: 'Lead knee flexion at BR', min: 0, max: 85, cat: '⑤' }),
    paramRow({ k: 'kneeExt', jp: '踏み込み脚の膝関節伸展量（FC→BR, deg）', en: 'Lead knee extension', min: -30, max: 60, get: P => P.kneeFC - P.kneeBR, set: (P, v) => { P.kneeBR = clamp(P.kneeFC - v, 0, 85); } }),
    paramRow({ k: 'tKE', jp: '膝関節伸展開始タイミング（ms, FC=0）', en: 'Knee extension onset', min: 5, max: 130 }),
    readout('roLower')));
  // ③ 骨盤と体幹
  box.appendChild(acc('③ 骨盤と体幹 <small>Pelvis & trunk</small>', false,
    paramRow({ k: 'tPS', jp: '骨盤回旋開始タイミング（ms）', en: 'Pelvis rotation onset', min: -350, max: 60 }),
    paramRow({ k: 'tTS', jp: '胸郭回旋開始タイミング（ms）', en: 'Trunk rotation onset', min: -250, max: 110 }),
    paramRow({ k: 'pelvisVp', jp: '骨盤最大回旋角速度（deg/s）', en: 'Peak pelvis angular velocity', min: 300, max: 1100, step: 10, cat: '⑤' }),
    paramRow({ k: 'trunkVp', jp: '胸郭最大回旋角速度（deg/s）', en: 'Peak trunk angular velocity', min: 500, max: 1700, step: 10, cat: '⑤' }),
    paramRow({ k: 'tPP', jp: '骨盤ピーク時刻（ms）', en: 'Pelvis peak time', min: -100, max: 120 }),
    paramRow({ k: 'dPT', jp: '骨盤と胸郭の最大角速度の時間差（ms）', en: 'Pelvis→trunk peak delay', min: -60, max: 120, get: P => P.tTP - P.tPP, set: (P, v) => { P.tTP = P.tPP + v; } }),
    paramRow({ k: 'trunkCoil', jp: '胸郭の閉じ（接地前の回旋, deg）＝回旋角度差に影響', en: 'Trunk counter-rotation', min: -50, max: 10 }),
    paramRow({ k: 'fwdBR', jp: '体幹前傾角度（リリース時, deg）', en: 'Trunk forward tilt at BR', min: -10, max: 65, cat: '⑤' }),
    paramRow({ k: 'latBR', jp: '体幹側屈角度（リリース時, グローブ側+, deg）', en: 'Trunk lateral tilt at BR', min: -40, max: 50, cat: '⑤' }),
    paramRow({ k: 'fwdFC', jp: '体幹前傾角度（接地時, deg）', en: 'Trunk forward tilt at FC', min: -25, max: 30 }),
    readout('roTrunk')));
  // ④ 上半身
  const slotSel = el('div', { class: 'prow' }, `<label>アームスロット <small>Arm slot</small></label><select id="slotSel2">${Object.entries(SLOT_PRESETS).map(([k, v]) => `<option value="${k}">${v.label}</option>`).join('')}</select>`);
  slotSel.querySelector('select').onchange = e => { applySlot(tgtP(), e.target.value); $('#slotSel').value = e.target.value; fullRebuild({ keepTime: true }); };
  box.appendChild(acc('④ 上半身 <small>Upper body</small>', false,
    paramRow({ k: 'takeback', jp: 'テイクバックの大きさ（倍）', en: 'Take-back size', min: 0.3, max: 1.6, step: 0.05 }),
    paramRow({ k: 'armCircle', jp: 'アームサークルの大きさ（倍）', en: 'Arm circle size', min: 0.3, max: 1.4, step: 0.05 }),
    paramRow({ k: 'abdFC', jp: '接地時の肩関節外転（deg）', en: 'Shoulder abduction at FC', min: 40, max: 130, cat: '⑤' }),
    paramRow({ k: 'erFC', jp: '接地時の肩関節外旋（deg）', en: 'Shoulder ER at FC', min: -30, max: 130, cat: '⑤' }),
    paramRow({ k: 'elbowFC', jp: '接地時の肘関節屈曲（deg）', en: 'Elbow flexion at FC', min: 40, max: 140, cat: '⑤' }),
    paramRow({ k: 'MER', jp: '肩関節最大外旋角度（deg）', en: 'Maximum external rotation', min: 120, max: 190, cat: '②' }),
    paramRow({ k: 'tES', jp: '肘関節伸展開始タイミング（ms）', en: 'Elbow extension onset', min: 40, max: 140 }),
    slotSel,
    paramRow({ k: 'abdBR', jp: 'リリース時の肩関節外転（deg）', en: 'Shoulder abduction at BR', min: 60, max: 130 }),
    paramRow({ k: 'releaseFwd', jp: 'リリース位置（前方+, cm）', en: 'Release point shift', min: -25, max: 25 }),
    readout('roUpper')));
  // ⑤ タイミング
  const tbox = el('div', { id: 'timingBox' });
  box.appendChild(acc('⑤ タイミング <small>Timing</small>', false,
    el('p', { class: 'note' }, '各イベントを時間軸上で前後に移動できます（msまたはFC→BRの正規化時間%）。「後続イベントも連動」をオンにすると、移動量だけ後続の上肢イベントも移動します。'),
    el('label', { class: 'tgl' }, '<input type="checkbox" id="linkChk" checked> 後続イベントも連動'),
    tbox));
  // ⑥ 地面反力
  const grfBox = el('div');
  box.appendChild(acc('⑥ 地面反力 <small>Ground reaction force</small>', false, grfBox));
  buildGRFPanel(grfBox);
  buildTimingPanel();
}
const TIMING = [
  ['tHS', 'HS 両手の分離', 'Hand separation', ['tHS']],
  ['FC', 'FC 踏み込み脚接地（開始からの時間）', 'Foot contact', null],
  ['tPS', '骨盤回旋開始', 'Pelvis rotation onset', ['tPS']],
  ['tTS', '胸郭回旋開始', 'Trunk rotation onset', ['tTS']],
  ['tMER', '肩関節最大外旋（MER）', 'Max. external rotation', ['tMER']],
  ['tES', '肘関節伸展開始', 'Elbow extension onset', ['tES']],
  ['tBR', 'BR ボールリリース', 'Ball release', ['tBR']],
];
const LINKED = { tPS: ['tPP'], tTS: ['tTP'], tMER: ['tES', 'tEP', 'tBR'], tES: ['tEP'], tBR: [] };
function buildTimingPanel() {
  const box = $('#timingBox'); if (!box) return; box.innerHTML = '';
  for (const [k, jp, en] of TIMING) {
    const r = el('div', { class: 'prow' });
    r.innerHTML = `<label>${esc(jp)} <small>${esc(en)}</small></label><div style="display:flex;gap:4px;grid-column:2"><input type="number" data-u="ms" style="width:72px" title="ms"></div><div style="grid-column:1/-1;display:flex;gap:8px;align-items:center"><input type="range" style="flex:1"><input type="number" data-u="pct" step="0.5" style="width:70px;min-height:32px;border:1px solid var(--aux);border-radius:6px;text-align:right" title="FC→BR %"><small>%</small></div>`;
    const ms = r.querySelector('[data-u=ms]'), pc = r.querySelector('[data-u=pct]'), rng = r.querySelector('input[type=range]');
    const P0 = () => tgtP();
    const get = () => k === 'FC' ? -P0().tStart : P0()[k];
    const lims = () => k === 'FC' ? [300, 2600] : k === 'tHS' ? [P0().tMKH - 200, -150] : k === 'tPS' ? [-350, 60] : k === 'tTS' ? [-250, 110] : k === 'tMER' ? [40, P0().tBR - 5] : k === 'tES' ? [20, P0().tBR - 5] : [60, 320];
    const apply = v => {
      const P = P0(); const [lo, hi] = lims(); v = clamp(Math.round(v), lo, hi);
      const d = v - get();
      if (k === 'FC') { for (const kk of ['tStart', 'tLift', 'tMKH', 'tHS']) P[kk] -= d; }
      else { P[k] = v; if ($('#linkChk')?.checked) for (const kk of LINKED[k] || []) P[kk] += d; if (k === 'tBR') { P.tEP = Math.min(P.tEP, P.tBR - 2); } }
      if (P.tEP <= P.tES + 5) P.tEP = P.tES + 10;
      if (P.tMER >= P.tBR) P.tMER = P.tBR - 10;
      debouncedRebuild();
    };
    r.refresh = () => {
      const [lo, hi] = lims(); rng.min = lo; rng.max = hi; const v = get();
      if (document.activeElement !== rng) rng.value = v; if (document.activeElement !== ms) ms.value = Math.round(v);
      const tt = k === 'FC' ? 0 : v; if (document.activeElement !== pc) pc.value = k === 'FC' ? fmt(0, 1) : fmt(tt / P0().tBR * 100, 1);
      pc.disabled = k === 'FC';
    };
    rng.oninput = () => { ms.value = rng.value; apply(+rng.value); };
    ms.onchange = () => apply(+ms.value);
    pc.onchange = () => apply(+pc.value / 100 * P0().tBR);
    r.classList.add('param');
    box.appendChild(r);
  }
}
function refreshTimingPanel() { for (const r of document.querySelectorAll('#timingBox .param')) r.refresh?.(); }
function buildGRFPanel(box) {
  box.appendChild(el('div', { class: 'warn', id: 'grfLabel' }, '教育用の模式図：実測データではありません。運動学的な姿勢情報から地面反力を推定・断定するものではありません。'));
  const show = el('label', { class: 'tgl' }, `<input type="checkbox" id="grfChk" ${S.view.grf ? 'checked' : ''}> 地面反力ベクトルを表示`);
  show.querySelector('input').onchange = e => { S.view.grf = e.target.checked; viewA.setVisible(S.view); viewB.setVisible(S.view); S.dirty = true; };
  box.appendChild(show);
  const comps = el('div', { class: 'grid2' });
  for (const [k, jp, col] of [['v', '鉛直方向', '#2563eb'], ['ap', '投球方向', '#16a34a'], ['ml', '左右方向', '#d97706'], ['res', '合成地面反力', '#07152e']]) {
    const l = el('label', { class: 'tgl' }, `<input type="checkbox" ${S.view['grf_' + k] !== false ? 'checked' : ''}> <i style="width:14px;height:4px;background:${col};display:inline-block"></i> ${jp}`);
    l.querySelector('input').onchange = e => { S.view['grf_' + k] = e.target.checked; viewA.opts = S.view; S.dirty = true; };
    comps.appendChild(l);
  }
  box.appendChild(comps);
  box.appendChild(paramRow({ k: 'grf.scale', jp: '矢印の長さ（m / BW）', en: 'Arrow scale', min: 0.1, max: 1, step: 0.05 }));
  box.appendChild(el('h4', {}, '模式図の大きさ（体重比 BW）'));
  box.appendChild(paramRow({ k: 'grf.pivotVert', jp: '軸脚 鉛直（片脚支持時）', min: 0.5, max: 2, step: 0.05 }));
  box.appendChild(paramRow({ k: 'grf.pivotAP', jp: '軸脚 投球方向ピーク', min: 0, max: 1, step: 0.01, cat: '②' }));
  box.appendChild(paramRow({ k: 'grf.strideVert', jp: '踏み込み脚 鉛直ピーク', min: 0.5, max: 3, step: 0.05, cat: '⑤' }));
  box.appendChild(paramRow({ k: 'grf.strideBrake', jp: '踏み込み脚 制動（投球方向と逆）ピーク', min: 0, max: 2.5, step: 0.01, cat: '②' }));
  box.appendChild(paramRow({ k: 'grf.strideML', jp: '踏み込み脚 左右方向ピーク', min: -0.6, max: 0.6, step: 0.01 }));
  box.appendChild(el('p', { class: 'note' }, '初期値：軸脚の投球方向0.35 BW・踏み込み脚の制動0.72 BW（MacWilliams et al., 1998）。鉛直1.5 BWは仮定値（Guido & Werner 2012は約2.0 BWを報告。標本が異なるため混在させていません）。'));
  const f = el('input', { type: 'file', accept: '.csv,text/csv' });
  f.onchange = async () => { const file = f.files[0]; if (!file) return; try { S.grfData = parseGRF(await file.text()); toast('地面反力の実測データを読み込みました'); S.view.grf = true; $('#grfChk').checked = true; viewA.setVisible(S.view); updateGRFLabel(); } catch (e) { toast('読み込みに失敗：' + e.message); } };
  const lab = el('label', { class: 'btn' }, '実測データ（CSV）を読み込む'); lab.appendChild(f); f.style.display = 'none';
  box.appendChild(btns([]).appendChild(lab).parentNode);
  box.appendChild(btns([['実測データを解除', () => { S.grfData = null; updateGRFLabel(); }], ['CSVの書式見本を保存', () => saveFile('grf_template.csv', grfTemplate(), 'text/csv')]]));
}
function updateGRFLabel() { const l = $('#grfLabel'); if (!l) return; if (S.grfData) { l.className = 'ok'; l.textContent = `実測データ（区分①）：${S.grfData.n}行、単位 ${S.grfData.unit}。読み込んだ数値をそのまま表示しています。`; } else { l.className = 'warn'; l.textContent = '教育用の模式図：実測データではありません。運動学的な姿勢情報から地面反力を推定・断定するものではありません。'; } }
function grfTemplate() { return '# PITCHING BIOMECHANICS 3D - ground reaction force import\n# unit: BW (or N)\n# axes: X = toward home plate, Y = vertical up, Z = third-base side (world)\ntime_ms_from_FC,piv_Fx,piv_Fy,piv_Fz,str_Fx,str_Fy,str_Fz\n-200,0.30,1.00,0.00,0,0,0\n0,0.20,0.60,0.00,0,0,0\n45,0.00,0.10,0.00,-0.70,1.50,0.10\n145,0,0,0,-0.30,1.10,0.05\n'; }
function parseGRF(txt) {
  const lines = txt.split(/\r?\n/).filter(l => l.trim());
  let unit = 'BW';
  const data = [];
  let header = null;
  for (const l of lines) {
    if (l.startsWith('#')) { if (/unit\s*:\s*N\b/i.test(l)) unit = 'N'; continue; }
    const c = l.split(',').map(s => s.trim());
    if (!header) { header = c; continue; }
    data.push(c.map(Number));
  }
  if (!header || !data.length) throw new Error('データ行がありません');
  const ix = n => header.indexOf(n);
  const need = ['time_ms_from_FC', 'piv_Fx', 'piv_Fy', 'piv_Fz', 'str_Fx', 'str_Fy', 'str_Fz'];
  for (const n of need) if (ix(n) < 0) throw new Error('列 ' + n + ' がありません');
  const rows = data.map(r => need.map(n => r[ix(n)])).sort((a, b) => a[0] - b[0]);
  return { rows, unit, n: rows.length };
}
function grfAt(t, M, which = 'A') {
  const P = which === 'A' ? S.P : S.PB, g = P.grf, V = THREE.Vector3;
  if (S.grfData && which === 'A') {
    const r = S.grfData.rows, k = S.grfData.unit === 'N' ? 1 / (P.body.weight * 9.81) : 1;
    let i = r.findIndex(x => x[0] >= t); if (i < 0) i = r.length - 1; const j = Math.max(0, i - 1);
    const u = r[i][0] === r[j][0] ? 0 : (t - r[j][0]) / (r[i][0] - r[j][0]);
    const L = c => (r[j][c] + (r[i][c] - r[j][c]) * clamp(u, 0, 1)) * k;
    const sz = P.hand === 'L' ? -1 : 1;
    return { piv: new V(L(1), L(2), L(3) * sz), str: new V(L(4), L(5), L(6) * sz) };
  }
  // 模式図：接地状態とタイミングのみに基づく
  const pc = M.C['piv.hy'](t) <= 0.002, sc = M.C['str.hy'](t) <= 0.002;
  const sm = (a, b, x) => { const u = clamp((x - a) / (b - a), 0, 1); return u * u * (3 - 2 * u); };
  const bell = (c, w, x) => Math.exp(-(((x - c) / w) ** 2));
  let pv = 0, pap = 0, sv = 0, sap = 0, sml = 0;
  const both = pc && sc && t < 0;
  if (pc) {
    pv = both ? 0.5 : g.pivotVert * (1 - 0.45 * sm(-150, 30, t)) * (1 - sm(30, M.tBR + 30, t));
    pap = t < 0 || t < M.tBR ? g.pivotAP * bell(-150, 120, t) * (both ? 0 : 1) : 0;
    if (t > M.tBR + 60) { pv = 0.5 * sm(M.tBR + 60, M.tEnd, t); pap = 0; }
  }
  if (sc) {
    if (t < 0) sv = both ? 0.5 : 0;
    else { sv = g.strideVert * sm(0, 45, t) - (g.strideVert - 1) * sm(45, M.tBR + 120, t); sap = -g.strideBrake * bell(40, 45, t) - 0.15 * sm(40, M.tBR, t) * (1 - sm(M.tBR, M.tEnd, t)); sml = g.strideML * bell(60, 60, t); }
    if (t > M.tBR + 60 && pc) sv *= 0.6;
  }
  return { piv: new V(pap, pv, 0), str: new V(sap, sv, sml) };
}

// ------------------------------------------------------------------ 運動連鎖タブ
let ksHit = null;
function buildKSLegend() {
  $('#ksLegend').innerHTML = KS_SERIES.map(s => `<label><input type="checkbox" data-k="${s.key}" ${S.ksVis[s.key] !== false ? 'checked' : ''}><i style="background:${s.color}"></i>${s.jp}</label>`).join('');
  for (const c of $('#ksLegend').querySelectorAll('input')) c.onchange = () => { S.ksVis[c.dataset.k] = c.checked; drawKSNow(); };
}
buildKSLegend();
$('#ksRange').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; S.ksRange = b.dataset.v; for (const x of $('#ksRange').children) x.setAttribute('aria-pressed', x === b); drawKSNow(); });
function drawKSNow() {
  if (S.tab !== 'ks') return;
  const off = S.cmp.on && S.resB ? syncOffset() : 0;
  ksHit = drawKS($('#ksCanvas'), S.res, { t: S.t, mode: S.tmode === 'B' ? 'pct' : 'ms', range: S.ksRange, resB: S.cmp.on ? S.resB : null, offB: off, visible: S.ksVis });
}
$('#ksCanvas').addEventListener('pointerdown', e => { if (!ksHit) return; const r = e.target.getBoundingClientRect(); seek(ksHit.toTime(e.clientX - r.left)); S.playing = false; updatePlayBtn(); });
function refreshKSTable() {
  const pk = S.res.peaks, b = S.cmp.on && S.resB ? S.resB.peaks : null;
  const order = [...KS_SERIES].sort((x, y) => pk[x.key].t - pk[y.key].t).map(s => s.jp);
  const ideal = ['骨盤回旋', '胸郭回旋', '肘伸展', '肩内旋'];
  const rows = KS_SERIES.map(s => `<tr><td><i style="display:inline-block;width:10px;height:10px;border-radius:2px;background:${s.color}"></i> ${s.jp}</td><td class="n">${fmt(pk[s.key].v, 0)}</td><td class="n">${Math.round(pk[s.key].t)}</td><td class="n">${fmt(pctB(pk[s.key].t), 1)}</td>${b ? `<td class="n">${fmt(b[s.key].v, 0)}</td><td class="n">${Math.round(b[s.key].t)}</td>` : ''}</tr>`).join('');
  const d = (a, c) => Math.round(pk[c].t - pk[a].t);
  $('#ksTable').innerHTML = `<h3>ピーク値とタイミング <small>Peak angular velocity</small></h3><div class="scroll"><table><tr><th>セグメント</th><th>ピーク [deg/s]</th><th>時刻 [ms]</th><th>FC→BR [%]</th>${b ? '<th>B ピーク</th><th>B 時刻</th>' : ''}</tr>${rows}</table></div>
  <h3>ピーク出現時間差 <small>Peak timing differences</small></h3><table><tr><td>骨盤 → 胸郭</td><td class="n">${d('pelvis', 'trunk')} ms</td></tr><tr><td>胸郭 → 肘伸展</td><td class="n">${d('trunk', 'elbowExt')} ms</td></tr><tr><td>肘伸展 → 肩内旋</td><td class="n">${d('elbowExt', 'ir')} ms</td></tr><tr><td>骨盤 → 肩内旋（全体）</td><td class="n">${d('pelvis', 'ir')} ms</td></tr></table>
  <p class="note">出現順序：${order.join(' → ')}${order.join() === ideal.join() ? '（近位から遠位への順序）' : '（近位→遠位の順序と異なる）'}。Scarborough et al. (2020) は実際の投球では完全な近位→遠位の順序は少ないと報告しています。骨盤・胸郭の値はセグメント角速度の長軸成分、肩内旋・肘伸展は関節角度の時間微分（500 Hz, 中心差分）。</p>`;
}

// ------------------------------------------------------------------ 表示タブ
function buildDisplay() {
  const box = $('#dispBox'); box.innerHTML = '';
  for (const [title, items] of DISPLAY) {
    box.appendChild(el('h3', {}, esc(title)));
    const g = el('div', { class: 'grid2' });
    for (const [k, jp] of items) {
      const l = el('label', { class: 'tgl' }, `<input type="checkbox" ${S.view[k] ? 'checked' : ''}> ${esc(jp)}`);
      l.querySelector('input').onchange = e => { S.view[k] = e.target.checked; store.set('view', S.view); viewA.setVisible(S.view); viewB.setVisible(S.view); applyEnvVis(); S.dirty = true; };
      g.appendChild(l);
    }
    box.appendChild(g);
  }
  const tm = el('div', { class: 'prow' }, `<label>軌跡の表示範囲</label><select><option value="upto">現在時刻まで</option><option value="all">全体</option></select>`);
  tm.querySelector('select').value = S.trailMode; tm.querySelector('select').onchange = e => { S.trailMode = e.target.value; S.dirty = true; };
  box.appendChild(tm);
  box.appendChild(btns([['軌跡をすべて表示', () => { for (const [k] of TRAILS) S.view['trail_' + k] = true; buildDisplay(); viewA.setVisible(S.view); S.dirty = true; }], ['軌跡をすべて消す', () => { for (const [k] of TRAILS) S.view['trail_' + k] = false; buildDisplay(); viewA.setVisible(S.view); S.dirty = true; }]]));
  // 残像
  box.appendChild(el('h3', {}, '残像表示 <small>Afterimages</small>'));
  const gm = el('div', { class: 'prow' }, `<label>表示方法</label><select><option value="off">なし</option><option value="frames">直前のコマ</option><option value="events">イベントの重ね合わせ</option></select>`);
  gm.querySelector('select').value = S.ghost.mode; gm.querySelector('select').onchange = e => { S.ghost.mode = e.target.value; S.dirty = true; };
  box.appendChild(gm);
  const gn = el('div', { class: 'prow' }, `<label>コマ数</label><select>${[3, 5, 10, 15].map(n => `<option value="${n}">${n}コマ</option>`).join('')}</select>`);
  gn.querySelector('select').value = S.ghost.n; gn.querySelector('select').onchange = e => { S.ghost.n = +e.target.value; S.dirty = true; };
  box.appendChild(gn);
  const mk = (k, jp, mn, mx, st, u) => { const r = el('div', { class: 'prow' }, `<label>${jp}</label><input type="number" step="${st}" min="${mn}" max="${mx}" value="${S.ghost[k]}"><input type="range" step="${st}" min="${mn}" max="${mx}" value="${S.ghost[k]}">`); const [a, b] = r.querySelectorAll('input'); const f = v => { S.ghost[k] = +v; a.value = v; b.value = v; S.dirty = true; }; a.onchange = () => f(a.value); b.oninput = () => f(b.value); return r; };
  box.appendChild(mk('interval', '表示間隔（ms）', 4, 200, 2));
  box.appendChild(mk('opacity', '透明度（最も新しい残像の不透明度）', 0.05, 0.8, 0.05));
  const ge = el('div', { class: 'grid2' });
  for (const d of EVENT_DEFS) { const l = el('label', { class: 'tgl' }, `<input type="checkbox" ${S.ghost.events.includes(d.id) ? 'checked' : ''}> ${d.ab} ${esc(d.jp)}`); l.querySelector('input').onchange = e => { S.ghost.events = e.target.checked ? [...S.ghost.events, d.id] : S.ghost.events.filter(x => x !== d.id); S.dirty = true; }; ge.appendChild(l); }
  box.appendChild(el('h4', {}, '重ね合わせるイベント'));
  box.appendChild(ge);
  // カメラ
  box.appendChild(el('h3', {}, 'カメラ <small>Camera</small>'));
  const pj = el('div', { class: 'prow' }, `<label>投影方法</label><select><option value="persp">透視投影</option><option value="ortho">平行投影</option></select>`);
  pj.querySelector('select').value = S.proj; pj.querySelector('select').onchange = e => { S.proj = e.target.value; stage.setProjection(S.proj === 'ortho'); S.dirty = true; };
  box.appendChild(pj);
  const os = el('label', { class: 'tgl' }, `<input type="checkbox" ${S.orbitSel ? 'checked' : ''}> 選択した関節を中心にカメラを回転する`);
  os.querySelector('input').onchange = e => { S.orbitSel = e.target.checked; if (S.selected) selectJoint(S.selected); };
  box.appendChild(os);
  box.appendChild(btns([['視点をリセット', () => stage.view('1b', S.P.hand)], ['カメラ位置を保存', saveCam]]));
  const cams = store.get('cams', []);
  if (cams.length) box.appendChild(btns(cams.map((c, i) => [`保存位置${i + 1}`, () => stage.tween(new THREE.Vector3(...c.p), new THREE.Vector3(...c.t))])));
  box.appendChild(el('p', { class: 'note' }, '視点のワンクリック切替は3D画面右上のボタンから行えます。'));
}
function saveCam() { const cams = store.get('cams', []); cams.push({ p: stage.camera.position.toArray(), t: stage.controls.target.toArray() }); while (cams.length > 4) cams.shift(); store.set('cams', cams); buildDisplay(); toast('カメラ位置を保存しました（このブラウザ内）'); }
$('#viewBar').addEventListener('click', e => { const b = e.target.closest('button'); if (b) stage.view(b.dataset.view, S.P.hand); });

// ------------------------------------------------------------------ 比較タブ
const B_PRESETS = {
  same: ['同一（Aのコピー）', P => P],
  shortStride: ['ステップ幅が狭い（身長比70%）', P => { P.strideRatio = 70; }],
  longStride: ['ステップ幅が広い（身長比95%）', P => { P.strideRatio = 95; }],
  earlyPelvis: ['骨盤回旋のタイミングが早い', P => { P.tPS -= 80; P.tPP -= 40; }],
  earlyTrunk: ['胸郭回旋が早い（骨盤とのピーク順序が逆転）', P => { P.tTS = P.tPS + 20; P.tTP = P.tPP - 12; P.trunkCoil = -5; }],
  lessTilt: ['リリース時の体幹前傾が小さい（20°）', P => { P.fwdBR = 20; }],
  noKneeExt: ['踏み込み脚の膝が伸展しない（FC 45°→BR 55°）', P => { P.kneeFC = 45; P.kneeBR = 55; }],
  lowMER: ['肩関節最大外旋が小さい（150°）', P => { P.MER = 150; }],
  video: ['動画参照フォーム（2D推定に当てはめ）', P => applyVideoPreset(P)],
  side: ['サイドハンド', P => { Object.assign(P, { slot: 'side' }); for (const k of ['latBR', 'abdBR', 'fwdBR', 'hzBR', 'pronBR']) P[k] = SLOT_PRESETS.side[k]; }],
  fwdRelease: ['リリース位置が前方（+15 cm）', P => { P.releaseFwd = 15; }],
};
function buildCompare() {
  const box = $('#cmpBox'); box.innerHTML = '';
  const on = el('label', { class: 'tgl' }, `<input type="checkbox" ${S.cmp.on ? 'checked' : ''}> 2画面比較を有効にする（A：ネイビー／B：レッド）`);
  on.querySelector('input').onchange = e => setCompare(e.target.checked);
  box.appendChild(on);
  if (!S.cmp.on) { box.appendChild(el('p', { class: 'note' }, 'モデルAとモデルBを同時に表示し、視点と拡大率を同期させて比較します。')); return; }
  const lay = el('div', { class: 'prow' }, `<label>表示方法</label><select><option value="side">左右並列</option><option value="stack">上下並列</option><option value="overlay">半透明重ね合わせ</option></select>`);
  lay.querySelector('select').value = S.cmp.layout; lay.querySelector('select').onchange = e => { S.cmp.layout = e.target.value; viewB.body.setOpacity(S.cmp.layout === 'overlay' ? 0.5 : 1); onResize(); };
  box.appendChild(lay);
  const sy = el('div', { class: 'prow' }, `<label>同期の基準</label><select><option value="start">投球開始</option><option value="fc">踏み込み脚接地</option><option value="mer">最大外旋</option><option value="br">リリース</option></select>`);
  sy.querySelector('select').value = S.cmp.sync; sy.querySelector('select').onchange = e => { S.cmp.sync = e.target.value; S.dirty = true; refreshDiff(); };
  box.appendChild(sy);
  const pr = el('div', { class: 'prow' }, `<label>モデルBのプリセット</label><select>${Object.entries(B_PRESETS).map(([k, v]) => `<option value="${k}">${v[0]}</option>`).join('')}</select>`);
  pr.querySelector('select').value = S.cmp.preset;
  pr.querySelector('select').onchange = e => { S.cmp.preset = e.target.value; S.PB = clone(S.P); S.PB.edits = clone(S.P.edits); B_PRESETS[e.target.value][1](S.PB); rebuild('B'); applyModel('B'); refreshDiff(); refreshPanels(); S.dirty = true; };
  box.appendChild(pr);
  const tg = el('div', { class: 'prow' }, `<label>編集対象（関節角度・調整タブ）</label><select><option value="A">モデルA</option><option value="B">モデルB</option></select>`);
  tg.querySelector('select').value = S.target; tg.querySelector('select').onchange = e => { S.target = e.target.value; refreshPanels(); buildJointPanel(); };
  box.appendChild(tg);
  box.appendChild(el('div', { id: 'diffTable' }));
  refreshDiff();
}
function setCompare(on) {
  S.cmp.on = on;
  if (on) { if (!S.PB) { S.PB = clone(S.P); S.PB.edits = clone(S.P.edits); B_PRESETS[S.cmp.preset][1](S.PB); } rebuild('B'); lastBodyKey.B = ''; applyModel('B'); viewB.body.setOpacity(S.cmp.layout === 'overlay' ? 0.5 : 1); }
  else S.target = 'A';
  viewB.root.visible = on;
  buildCompare(); onResize(); drawWarnings(); refreshPanels(); S.dirty = true;
}
function syncOffset() { const k = S.cmp.sync; return (S.resB.ev[k] ?? 0) - (S.res.ev[k] ?? 0); }
function refreshDiff() {
  const box = $('#diffTable'); if (!box || !S.cmp.on || !S.resB) return;
  const a = S.res, b = S.resB;
  const at = (r, t, k) => r.meas[r.idx(t)][k];
  const rows = [
    ['ステップ長', 'cm', r => r.stat.strideLen], ['ステップ長身長比', '%', r => r.stat.strideRatio], ['骨盤回旋開始', 'ms', r => r.M.P.tPS], ['胸郭回旋開始', 'ms', r => r.M.P.tTS],
    ['骨盤 最大角速度の時刻', 'ms', r => r.peaks.pelvis.t], ['胸郭 最大角速度の時刻', 'ms', r => r.peaks.trunk.t], ['骨盤→胸郭 ピーク時間差', 'ms', r => r.peaks.trunk.t - r.peaks.pelvis.t],
    ['最大回旋角度差', 'deg', r => at(r, r.ev.mhss, 'sep')], ['体幹前傾（BR）', 'deg', r => at(r, r.M.tBR, 'trunkFwd')], ['体幹側屈（BR）', 'deg', r => at(r, r.M.tBR, 'trunkLat')],
    ['踏み込み脚 膝屈曲（FC）', 'deg', r => at(r, 0, 'kneeL')], ['踏み込み脚 膝屈曲（BR）', 'deg', r => at(r, r.M.tBR, 'kneeL')], ['膝関節伸展量（FC→BR）', 'deg', r => at(r, 0, 'kneeL') - at(r, r.M.tBR, 'kneeL')],
    ['肩関節最大外旋', 'deg', r => at(r, r.ev.mer, 'erR')], ['アームスロット', 'deg', r => r.stat.slot], ['リリース高', 'cm', r => r.stat.relHeight], ['リリース左右位置', 'cm', r => r.stat.relSide], ['エクステンション', 'cm', r => r.stat.extension],
  ];
  box.innerHTML = `<h3>数値の比較 <small>A vs B</small></h3><div class="scroll"><table><tr><th>項目</th><th>A</th><th>B</th><th>B−A</th></tr>${rows.map(([jp, u, f]) => { const va = f(a), vb = f(b); return `<tr><td>${jp} <small>[${u}]</small></td><td class="n">${fmt(va, 1)}</td><td class="n">${fmt(vb, 1)}</td><td class="n" style="color:${Math.abs(vb - va) > 0.05 ? '#B4232A' : 'inherit'}">${vb - va >= 0 ? '+' : ''}${fmt(vb - va, 1)}</td></tr>`; }).join('')}</table></div><p class="note">同期基準：${{ start: '投球開始', fc: '踏み込み脚接地', mer: '最大外旋', br: 'リリース' }[S.cmp.sync]}。両モデルのカメラ（視点・拡大率）は常に同期しています。</p>`;
}

// ------------------------------------------------------------------ 出力タブ
const RES = { '1920x1080': [1920, 1080], '3840x2160': [3840, 2160], '1080x1080': [1080, 1080], '1080x1920': [1080, 1920] };
function buildOutput() {
  const box = $('#outBox'); box.innerHTML = '';
  box.appendChild(el('h3', {}, '画像・動画 <small>Image / video</small>'));
  const opt = (id, jp, options) => { const r = el('div', { class: 'prow' }, `<label for="${id}">${jp}</label><select id="${id}">${options.map(([v, l]) => `<option value="${v}">${l}</option>`).join('')}</select>`); box.appendChild(r); };
  opt('oBg', '背景', [['white', '白背景'], ['transparent', '背景透過'], ['black', '黒背景'], ['scene', '画面と同じ']]);
  opt('oRes', '解像度', Object.keys(RES).map(k => [k, k.replace('x', '×')]));
  opt('oContent', '内容', [['model', '人体モデルのみ'], ['helpers', '補助線付き（表示タブの設定）'], ['angles', '角度表示付き'], ['ghost', '残像付き'], ['compare', '比較画像（A・B）']]);
  box.appendChild(btns([['PNGを保存', () => exportPNG(), 'pri'], ['高解像度PNG（3840×2160）', () => exportPNG('3840x2160')]]));
  box.appendChild(el('p', { class: 'note' }, '操作パネルは出力から除外され、3Dシーンのみが描画されます。'));
  const seq = el('div', { class: 'prow' }, `<label>連続静止画（ZIP）のコマ間隔</label><select id="oSeqInt"><option value="10">10 ms</option><option value="20" selected>20 ms</option><option value="50">50 ms</option><option value="events">イベントのみ</option></select>`);
  box.appendChild(seq);
  box.appendChild(btns([['連続静止画（PNG・ZIP）', exportSeq]]));
  const gif = el('div', { class: 'prow' }, `<label>GIF・動画の長さ（再生時間）</label><select id="oDur"><option value="3">3秒</option><option value="5" selected>5秒</option><option value="10">10秒</option><option value="15">15秒</option></select>`);
  box.appendChild(gif);
  box.appendChild(btns([['GIFを保存', exportGIF], ['動画（WebM／MP4）を保存', exportVideo]]));
  box.appendChild(el('p', { class: 'note', id: 'oProg' }, 'GIFは最大幅960 pxに縮小して作成します。動画はブラウザが対応する形式（Safari：MP4、Chrome・Edge・Firefox：WebM）で保存します。'));
  box.appendChild(el('h3', {}, 'データ <small>Data</small>'));
  box.appendChild(btns([['関節角度 CSV', () => exportCSV('angles')], ['関節角速度 CSV', () => exportCSV('vel')], ['3次元座標 CSV', () => exportCSV('coords')], ['イベント CSV', () => exportCSV('events')], ['チャンネル CSV（再読込用）', () => exportCSV('channels')]]));
  box.appendChild(btns([['設定を JSON で保存', exportJSON, 'pri']]));
  const fj = el('input', { type: 'file', accept: '.json,application/json' }); fj.style.display = 'none';
  fj.onchange = async () => { try { loadJSON(JSON.parse(await fj.files[0].text())); toast('設定を読み込みました'); } catch (e) { toast('JSONの読み込みに失敗：' + e.message); } };
  const lj = el('label', { class: 'btn' }, '設定 JSON を読み込む'); lj.appendChild(fj);
  const fc = el('input', { type: 'file', accept: '.csv,text/csv' }); fc.style.display = 'none';
  fc.onchange = async () => { try { importChannels(await fc.files[0].text(), fc.files[0].name); } catch (e) { toast('CSVの読み込みに失敗：' + e.message); } };
  const lc = el('label', { class: 'btn' }, 'チャンネル CSV を読み込む'); lc.appendChild(fc);
  const r = el('div', { class: 'btnrow' }); r.append(lj, lc); box.appendChild(r);
  box.appendChild(btns([['外部データを解除', () => { S.imported = null; S.importedLabel = null; fullRebuild({ keepTime: true }); }]]));
  box.appendChild(el('p', { class: 'note' }, 'チャンネルCSVは時系列（time_ms_from_FC と各チャンネル列）で、モーションキャプチャ等から変換したデータを読み込む入口です。読み込んだ列は合成モデルのチャンネルを置き換えます。列名は「チャンネル CSV」の出力を参照してください。'));
  box.appendChild(el('h3', {}, 'カスタム投球フォーム <small>Saved forms（このブラウザ内）</small>'));
  const forms = store.get('forms', []);
  const nm = el('div', { class: 'prow' }, `<label>名前</label><input type="text" id="formName" placeholder="例：ステップ広め" style="grid-column:1/-1;min-height:36px;border:1px solid var(--aux);border-radius:6px;padding:0 8px">`);
  box.appendChild(nm);
  box.appendChild(btns([['現在のフォームを保存', () => { const n = $('#formName').value.trim() || `フォーム ${forms.length + 1}`; forms.push({ n, P: clone(tgtP()) }); store.set('forms', forms); buildOutput(); toast('保存しました（このブラウザ内のみ）'); }]]));
  if (forms.length) box.appendChild(btns(forms.flatMap((f, i) => [[`読込：${f.n}`, () => { Object.assign(tgtP(), clone(f.P)); syncHeader(); fullRebuild(); }], [`削除`, () => { forms.splice(i, 1); store.set('forms', forms); buildOutput(); }]])));
  box.appendChild(el('h3', {}, 'リセット'));
  box.appendChild(btns([['初期設定に戻す', () => { const hand = S.P.hand; S.P = defaultParams(); S.P.hand = hand; S.PB = null; S.imported = null; S.grfData = null; S.ab = { a: null, b: null }; if (S.cmp.on) setCompare(true); syncHeader(); fullRebuild(); S.t = S.res.t0; toast('初期設定に戻しました'); }]]));
  getDownloads().then(ns => { const p = $('#oProg'); if (p && ns === null && window.parent !== window) p.textContent += '（この表示環境ではファイル保存が制限される場合があります）'; });
}
function frameSetup(content, bg, w, h) {
  const r = exportRenderer(); r.setPixelRatio(1); r.setSize(w, h, false);
  const vis = saveVis(); const oldBg = stage.scene.background;
  const envVis = { ...Object.fromEntries(Object.entries(stage.envItems).map(([k, v]) => [k, v.visible])) };
  if (bg === 'transparent') { stage.scene.background = null; r.setClearColor(0x000000, 0); for (const k of ['ground', 'grid']) stage.envItems[k].visible = false; }
  else if (bg === 'white') { stage.scene.background = new THREE.Color(0xffffff); }
  else if (bg === 'black') { stage.scene.background = new THREE.Color(0x000000); stage.envItems.grid.visible = false; stage.envItems.ground.visible = false; }
  hideForExport(content === 'compare' ? 'helpers' : content);
  if (content === 'model') { viewA.axes.visible = false; viewA.labels.visible = false; }
  const restore = () => { stage.scene.background = oldBg; restoreVis(vis); for (const [k, v] of Object.entries(envVis)) stage.envItems[k].visible = v; S.dirty = true; };
  return { r, restore };
}
function renderFrame(r, w, h, content, t) {
  if (t != null) poseAll(t, content === 'angles' || content === 'helpers');
  const cam = stage.camera;
  const compare = content === 'compare' && S.cmp.on;
  if (compare && S.cmp.layout !== 'overlay') {
    r.setScissorTest(true); r.autoClear = false; r.clear();
    const halves = S.cmp.layout === 'side' ? [[0, 0, w / 2, h], [w / 2, 0, w / 2, h]] : [[0, h / 2, w, h / 2], [0, 0, w, h / 2]];
    [[viewA, viewB], [viewB, viewA]].forEach(([show, hide], k) => {
      const [x, y, ww, hh] = halves[k]; show.root.visible = true; hide.root.visible = false;
      setAspect(ww / hh); r.setViewport(x, y, ww, hh); r.setScissor(x, y, ww, hh); r.render(stage.scene, cam);
    });
    viewA.root.visible = true; viewB.root.visible = true; r.setScissorTest(false); r.autoClear = true;
  } else { if (content === 'compare') viewB.root.visible = S.cmp.on; setAspect(w / h); r.setViewport(0, 0, w, h); r.render(stage.scene, cam); }
  setAspect(stage.w / stage.h);
}
function setAspect(a) { stage.persp.aspect = a; stage.persp.updateProjectionMatrix(); const H = stage.orthoH || 2; Object.assign(stage.ortho, { left: -H * a, right: H * a }); stage.ortho.updateProjectionMatrix(); }
async function exportPNG(resKey) {
  const [w, h] = RES[resKey || $('#oRes').value]; const content = $('#oContent').value, bg = $('#oBg').value;
  try {
    const { r, restore } = frameSetup(content, bg, w, h);
    renderFrame(r, w, h, content, S.t);
    const blob = await new Promise(res => r.domElement.toBlob(res, 'image/png'));
    restore();
    const st = await saveFile(`pitching_${content}_${w}x${h}_${Math.round(S.t)}ms.png`, blob, 'image/png');
    toast(st === 'saved' ? 'PNGを保存しました' : `保存できませんでした（${st}）`);
  } catch (e) { toast('画像の作成に失敗しました：' + e.message); }
}
async function exportSeq() {
  const [w, h] = RES[$('#oRes').value]; const content = $('#oContent').value, bg = $('#oBg').value, iv = $('#oSeqInt').value;
  const times = iv === 'events' ? S.res.events.map(e => e.t) : (() => { const a = []; for (let t = S.res.t0; t <= S.res.t1; t += +iv) a.push(t); return a; })();
  const prog = $('#oProg');
  const { r, restore } = frameSetup(content, bg, w, h);
  const files = [];
  for (let i = 0; i < times.length; i++) {
    renderFrame(r, w, h, content, times[i]);
    const blob = await new Promise(res => r.domElement.toBlob(res, 'image/png'));
    files.push({ name: `frame_${String(i).padStart(4, '0')}_${Math.round(times[i])}ms.png`, data: new Uint8Array(await blob.arrayBuffer()) });
    if (prog) prog.textContent = `連続静止画を作成中… ${i + 1}/${times.length}`;
    await new Promise(r => setTimeout(r, 0));
  }
  restore();
  const st = await saveFile(`pitching_sequence_${w}x${h}.zip`, makeZip(files), 'application/zip');
  if (prog) prog.textContent = st === 'saved' ? `ZIPを保存しました（${files.length}枚）` : `保存できませんでした（${st}）`;
}
async function exportGIF() {
  let [w, h] = RES[$('#oRes').value]; const k = Math.min(1, 960 / Math.max(w, h)); w = Math.round(w * k / 2) * 2; h = Math.round(h * k / 2) * 2;
  const content = $('#oContent').value, bg = $('#oBg').value === 'transparent' ? 'white' : $('#oBg').value, dur = +$('#oDur').value;
  const fps = 15, n = Math.round(dur * fps), prog = $('#oProg');
  const { r, restore } = frameSetup(content, bg, w, h);
  const c2 = document.createElement('canvas'); c2.width = w; c2.height = h; const ctx = c2.getContext('2d', { willReadFrequently: true });
  const frames = [];
  for (let i = 0; i < n; i++) {
    const t = S.res.t0 + (S.res.t1 - S.res.t0) * i / (n - 1);
    renderFrame(r, w, h, content, t);
    ctx.fillStyle = bg === 'black' ? '#000' : '#fff'; ctx.fillRect(0, 0, w, h); ctx.drawImage(r.domElement, 0, 0);
    frames.push(ctx.getImageData(0, 0, w, h));
    if (prog) prog.textContent = `GIFを作成中… ${i + 1}/${n}`;
    await new Promise(r => setTimeout(r, 0));
  }
  restore();
  if (prog) prog.textContent = 'GIFをエンコード中…';
  await new Promise(r => setTimeout(r, 20));
  const gif = encodeGIF(frames, w, h, Math.round(100 / fps));
  const st = await saveFile(`pitching_${dur}s.gif`, new Blob([gif], { type: 'image/gif' }), 'image/gif');
  if (prog) prog.textContent = st === 'saved' ? `GIFを保存しました（${w}×${h}, ${n}コマ）` : `保存できませんでした（${st}）`;
}
async function exportVideo() {
  const [w, h] = RES[$('#oRes').value]; const content = $('#oContent').value, bg = $('#oBg').value === 'transparent' ? 'white' : $('#oBg').value, dur = +$('#oDur').value;
  const prog = $('#oProg');
  if (!window.MediaRecorder) { toast('このブラウザは動画の書き出しに対応していません'); return; }
  const types = ['video/mp4;codecs=avc1', 'video/mp4', 'video/webm;codecs=vp9', 'video/webm;codecs=vp8', 'video/webm'];
  const mime = types.find(t => MediaRecorder.isTypeSupported(t)); if (!mime) { toast('対応する動画形式がありません'); return; }
  const { r, restore } = frameSetup(content, bg, w, h);
  const stream = r.domElement.captureStream(30);
  const rec = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: w > 2000 ? 24e6 : 10e6 });
  const chunks = []; rec.ondataavailable = e => e.data.size && chunks.push(e.data);
  const done = new Promise(res => rec.onstop = res);
  rec.start();
  const n = dur * 30, t0 = performance.now();
  for (let i = 0; i <= n; i++) {
    const t = S.res.t0 + (S.res.t1 - S.res.t0) * i / n;
    renderFrame(r, w, h, content, t);
    if (prog) prog.textContent = `動画を記録中… ${Math.round(i / n * 100)}%`;
    const target = t0 + (i + 1) * 1000 / 30; await new Promise(res => setTimeout(res, Math.max(0, target - performance.now())));
  }
  rec.stop(); await done; restore();
  const ext = mime.includes('mp4') ? 'mp4' : 'webm';
  const st = await saveFile(`pitching_${dur}s_${w}x${h}.${ext}`, new Blob(chunks, { type: mime.split(';')[0] }), mime.split(';')[0]);
  if (prog) prog.textContent = st === 'saved' ? `動画（${ext.toUpperCase()}）を保存しました` : `保存できませんでした（${st}）`;
}
function csvHeader(kind) {
  const P = S.P;
  return [
    ['# PITCHING BIOMECHANICS 3D export: ' + kind],
    ['# data_category: ' + (S.imported ? `external data (${S.importedLabel}) + synthetic model` : 'synthetic educational model (categories 4 & 5) - NOT measured data')],
    ['# coordinate_system: right-handed, world-fixed; origin = front edge centre of the pitcher\'s plate (top surface); +X = toward home plate; +Y = vertical up; +Z = third-base side'],
    ['# handedness: ' + (P.hand === 'R' ? 'right (throwing arm on +Z side)' : 'left (model mirrored; throwing arm on -Z side)')],
    ['# time: time_ms_from_FC (stride-foot contact = 0 ms); time_ms_from_start; pct_A (start=0%, follow-through end=100%); pct_B (FC=0%, BR=100%)'],
    ['# units: angle = deg, angular velocity = deg/s, length = m, time = ms'],
    ['# sampling_frequency_Hz: ' + FS],
    [`# body: height_cm=${P.body.height}, mass_kg=${P.body.weight}, style=${P.style}, arm_slot=${P.slot}, environment=${P.env}`],
  ];
}
function timeCols(t) { return [t, t - S.res.t0, pctA(t), pctB(t)]; }
const ANG_KEYS = [['pelvisOpen', '骨盤回旋'], ['trunkOpen', '胸郭回旋'], ['sep', '骨盤-胸郭回旋角度差'], ['trunkRel', '骨盤に対する胸郭相対回旋'], ['trunkFwd', '体幹前傾'], ['trunkLat', '体幹側屈(グローブ側+)'], ['pelvisTilt', '骨盤前傾'], ['pelvisObl', '骨盤側方傾斜'],
  ['abdR', '投球側肩外転'], ['hzR', '投球側肩水平内転'], ['erR', '投球側肩外旋'], ['shFlexR', '投球側肩屈曲(派生)'], ['elbowR', '投球側肘屈曲'], ['pronR', '投球側前腕回内'], ['wflexR', '投球側手関節掌屈'], ['wdevR', '投球側手関節橈屈'],
  ['abdL', '非投球側肩外転'], ['hzL', '非投球側肩水平内転'], ['erL', '非投球側肩外旋'], ['elbowL', '非投球側肘屈曲'],
  ['hipFlexR', '軸脚股関節屈曲'], ['hipAbdR', '軸脚股関節外転'], ['hipRotR', '軸脚股関節内旋'], ['kneeR', '軸脚膝屈曲'], ['ankleR', '軸脚足関節底屈'], ['footDirR', '軸脚足部の向き'],
  ['hipFlexL', '踏込脚股関節屈曲'], ['hipAbdL', '踏込脚股関節外転'], ['hipRotL', '踏込脚股関節内旋'], ['kneeL', '踏込脚膝屈曲'], ['ankleL', '踏込脚足関節底屈'], ['footDirL', '踏込脚足部の向き'], ['slot', 'アームスロット(手部)']];
const COORD_KEYS = ['head', 'C7', 'T12', 'L5', 'pelvis', 'shR', 'elR', 'wrR', 'handR', 'shL', 'elL', 'wrL', 'handL', 'hipR', 'kneeR', 'ankleR', 'heelR', 'mtpR', 'toeR', 'hipL', 'kneeL', 'ankleL', 'heelL', 'mtpL', 'toeL', 'ball', 'glove', 'com'];
async function exportCSV(kind) {
  const res = S.res, rows = csvHeader(kind), sz = S.P.hand === 'L' ? -1 : 1;
  const T = ['time_ms_from_FC', 'time_ms_from_start', 'pct_A', 'pct_B'];
  if (kind === 'angles') {
    rows.push(['# columns: ' + ANG_KEYS.map(([k, j]) => `${k}=${j}`).join('; ')]);
    rows.push([...T, ...ANG_KEYS.map(k => k[0] + '_deg')]);
    for (let i = 0; i < res.n; i++) rows.push([...timeCols(res.times[i]), ...ANG_KEYS.map(([k]) => res.series[k][i])]);
  } else if (kind === 'vel') {
    rows.push(['# pelvis/trunk: axial component of segment angular velocity; shoulder_IR = -d(ER)/dt; elbow_ext = -d(elbow flexion)/dt; lead_knee_ext = -d(knee flexion)/dt']);
    rows.push([...T, 'pelvis_rot_degps', 'trunk_rot_degps', 'shoulder_IR_degps', 'elbow_ext_degps', 'lead_knee_ext_degps']);
    for (let i = 0; i < res.n; i++) rows.push([...timeCols(res.times[i]), res.vel.pelvis[i], res.vel.trunk[i], res.vel.ir[i], res.vel.elbowExt[i], res.vel.knee[i]]);
  } else if (kind === 'coords') {
    rows.push(['# R = throwing side, L = glove side (semantic). com = whole-body centre of mass. ball = ball centre.']);
    rows.push([...T, ...COORD_KEYS.flatMap(k => [k + '_x_m', k + '_y_m', k + '_z_m'])]);
    for (let i = 0; i < res.n; i++) { const J = res.poses[i].j; rows.push([...timeCols(res.times[i]), ...COORD_KEYS.flatMap(k => [J[k].x, J[k].y, J[k].z * sz])]); }
  } else if (kind === 'events') {
    rows.push(['no', 'id', 'abbr', 'name_jp', 'name_en', 'time_ms_from_FC', 'time_ms_from_start', 'pct_A', 'pct_B', 'source']);
    for (const e of res.events) rows.push([e.no, e.id, e.ab, e.jp, e.en, e.t, e.t - res.t0, pctA(e.t), pctB(e.t), e.detected ? 'auto-detected from time series' : 'defined']);
    rows.push([]); rows.push(['phase', 'name_jp', 'name_en', 'from', 'to', 'duration_ms']);
    for (const p of PHASES) rows.push([p.id, p.jp, p.en, p.from, p.to, res.ev[p.to] - res.ev[p.from]]);
  } else if (kind === 'channels') {
    const names = Object.keys(S.M.C).sort();
    rows.push(['# model input channels (before IK). Angles in deg, positions in m (model-internal right-handed frame). Re-importable.']);
    rows.push(['time_ms_from_FC', ...names]);
    for (let i = 0; i < res.n; i++) { const t = res.times[i]; rows.push([t, ...names.map(n => S.M.C[n](t))]); }
  }
  const st = await saveFile(`pitching_${kind}.csv`, '﻿' + toCSV(rows), 'text/csv');
  toast(st === 'saved' ? 'CSVを保存しました' : `保存できませんでした（${st}）`);
}
function importChannels(txt, name) {
  const lines = txt.replace(/^﻿/, '').split(/\r?\n/).filter(l => l.trim() && !l.startsWith('#'));
  const head = lines[0].split(',').map(s => s.trim());
  if (head[0] !== 'time_ms_from_FC') throw new Error('1列目は time_ms_from_FC にしてください');
  const known = new Set(Object.keys(S.M.C));
  const cols = head.slice(1).map((h, i) => [h, i + 1]).filter(([h]) => known.has(h));
  if (!cols.length) throw new Error('既知のチャンネル列がありません');
  const data = lines.slice(1).map(l => l.split(',').map(Number));
  const imp = {};
  for (const [h, i] of cols) imp[h] = data.map(r => [r[0], r[i]]).filter(r => Number.isFinite(r[0]) && Number.isFinite(r[1]));
  S.imported = imp; S.importedLabel = `${name}（${cols.length}列）`;
  fullRebuild({ keepTime: true }); toast(`${cols.length}チャンネルを読み込みました`);
}
async function exportJSON() {
  const data = { app: 'PITCHING BIOMECHANICS 3D', version: 1, saved: new Date().toString(), P: S.P, PB: S.PB, cmp: S.cmp, view: S.view, ghost: S.ghost, camera: { p: stage.camera.position.toArray(), t: stage.controls.target.toArray(), proj: S.proj } };
  const st = await saveFile('pitching_settings.json', JSON.stringify(data, null, 2), 'application/json');
  toast(st === 'saved' ? '設定を保存しました' : `保存できませんでした（${st}）`);
}
function loadJSON(d) {
  if (!d || !d.P) throw new Error('形式が違います');
  const base = defaultParams();
  S.P = { ...base, ...d.P, body: { ...base.body, ...d.P.body }, grf: { ...base.grf, ...(d.P.grf || {}) }, edits: d.P.edits || [] };
  S.PB = d.PB ? { ...base, ...d.PB, body: { ...base.body, ...d.PB.body }, grf: { ...base.grf, ...(d.PB.grf || {}) }, edits: d.PB.edits || [] } : null;
  if (d.view) S.view = { ...DEFAULT_VIEW, ...d.view };
  if (d.ghost) S.ghost = { ...S.ghost, ...d.ghost };
  syncHeader();
  if (d.cmp) { S.cmp = { ...S.cmp, ...d.cmp }; setCompare(!!d.cmp.on); }
  fullRebuild();
  if (d.camera) stage.tween(new THREE.Vector3(...d.camera.p), new THREE.Vector3(...d.camera.t));
  buildDisplay();
}
function syncHeader() {
  for (const x of $('#handSeg').children) x.setAttribute('aria-pressed', x.dataset.v === S.P.hand);
  $('#styleSel').value = tgtP().style; $('#slotSel').value = tgtP().slot; $('#envSel').value = S.P.env;
}

// ------------------------------------------------------------------ 資料タブ
function buildDoc() {
  const box = $('#docBox');
  const refs = REFERENCES.map(r => `<li><b>${esc(r.a)}</b> (${r.y}). ${esc(r.t)}. <i>${esc(r.j)}</i>. ${r.doi ? `<a href="https://doi.org/${r.doi}" target="_blank" rel="noopener">https://doi.org/${r.doi}</a>` : `<a href="${r.url}" target="_blank" rel="noopener">${r.url}</a>`}<br><small>使用箇所：${esc(r.use)}</small></li>`).join('');
  const pinfo = PARAM_INFO.map(([k, jp, u, c, src]) => `<tr><td>${esc(jp)}</td><td class="n">${k.includes('*') ? '—' : fmt(getK(S.P, k), k.startsWith('grf') ? 2 : 0)}</td><td>${u}</td><td><span class="cat">${c}</span></td><td>${esc(src)}</td></tr>`).join('');
  box.innerHTML = `
  <div class="warn">本アプリの動作は<b>教育用の合成モデル</b>です。実測データが読み込まれていない限り、特定の投手の動作ではありません。関節角度の変更だけから球速・傷害リスク・関節トルク・地面反力を推定・断定することはできません。</div>
  <h3>データの区分 <small>Data categories</small></h3>
  <table>${DATA_CATEGORIES.map(([c, n, d]) => `<tr><td><span class="cat">${c}</span></td><td><b>${n}</b><br><small>${esc(d)}</small></td></tr>`).join('')}</table>
  <h3>座標系 <small>Coordinate system</small></h3>
  <p class="note">右手系・地面固定。原点＝投手板前縁中央の上面、+X＝本塁方向（投球方向）、+Y＝鉛直上向き、+Z＝三塁側。セグメント座標系は +Y＝近位（上方）、+Z＝前方、+X＝左方。左投げは右投げモデルを Z 方向に鏡映して表示します（左右の名称は「投球側／非投球側」で統一）。時間は踏み込み脚接地（FC）を0 msとし、解析は再生速度と独立に ${FS} Hz で行います。</p>
  <h3>関節角度の定義 <small>Joint angle definitions</small></h3>
  <div class="scroll"><table><tr><th>角度</th><th>定義</th><th>基準姿勢（0°）</th><th>正の方向</th><th>回転順序／算出</th></tr>${ANGLE_DEFS.map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</table></div>
  <h3>算出式 <small>Formulas</small></h3>
  <table>${FORMULAS.map(([a, b]) => `<tr><td><b>${esc(a)}</b></td><td>${esc(b)}</td></tr>`).join('')}</table>
  <h3>初期設定に使用した数値 <small>Default values</small></h3>
  <div class="scroll"><table><tr><th>項目</th><th>値</th><th>単位</th><th>区分</th><th>根拠</th></tr>${pinfo}</table></div>
  <h3>参照した研究論文 <small>References（PubMedで書誌・DOIを照合）</small></h3>
  <ol class="refs">${refs}</ol>
  <h4>その他の資料（書籍・技術報告・規則）</h4><ul class="refs">${OTHER_SOURCES.map(s => `<li>${esc(s)}</li>`).join('')}</ul>
  <h3>計算方法とモデルの限界 <small>Methods & limitations</small></h3>
  <ul class="refs">${LIMITS.map(s => `<li>${esc(s)}</li>`).join('')}</ul>
  <h3>操作のヒント</h3>
  <ul class="refs"><li>Space：再生／一時停止、←→：コマ送り（Shiftで10 ms）、[ ]：前後のイベント</li><li>3D画面：ドラッグで回転、右ドラッグ（2本指）で平行移動、ホイール（ピンチ）で拡大縮小、関節や身体をクリックで選択</li><li>タイムラインのイベント（◆）をクリックするとその瞬間の姿勢に移動します。金色の◆は時系列から自動検出したイベントです。</li></ul>`;
}

function applyVideoPreset(P) { Object.assign(P, clone(VIDEO_PRESET)); P.videoRef = true; }
function refreshVideoTable() {
  const box = $('#roVideo'); if (!box || !S.res) return;
  if (tgtP().hand === 'L') { box.innerHTML = '左投げでは鏡像のため、比較表は右投げに切り替えると表示されます。'; return; }
  const m = metricsFromRes(S.cmp.on && S.target === 'B' && S.resB ? S.resB : S.res), T = VIDEO_TARGETS;
  const cols = [[0, 'FC'], [50, 'FC–BR 50%'], [100, 'BR'], [130, 'BR後']];
  const ix = p => T.pct.indexOf(p);
  const row = (jp, g, k, only) => `<tr><th>${jp}</th>${cols.map(([p]) => { if (only && !only.includes(p)) return '<td>—</td>'; const v = T[g][k][ix(p)], mv = m[g][k][ix(p)], d = mv - v; return `<td>${v}° / <b>${Math.round(mv)}°</b><small class="${Math.abs(d) > 8 ? 'ng' : ''}">${d >= 0 ? '+' : ''}${Math.round(d)}</small></td>`; }).join('')}</tr>`;
  const c = videoCost(m), c0 = S.videoCost0 ?? (S.videoCost0 = videoCost(metricsFromRes(analyze(buildModel(defaultParams())))));
  box.innerHTML = `<table class="vtab"><thead><tr><th>動画 / <b>モデル</b>（差）</th>${cols.map(c => `<th>${c[1]}</th>`).join('')}</tr></thead><tbody>
    ${row('踏み込み脚の膝屈曲（側方2D）', 'side', 'leadKnee')}${row('軸脚の膝屈曲（側方2D）', 'side', 'pivotKnee')}${row('体幹の前傾（側方2D）', 'side', 'trunkTilt')}
    ${row('骨盤→踏み込み足の傾き（側方2D）', 'side', 'leadLegIncl')}${row('体幹の側屈（前方2D）', 'front', 'trunkLat', [100, 130])}</tbody></table>
    <p>リリース時のアーム角（前方2D、水平から）：動画 ${T.front.armAngleBR}° / <b>モデル ${Math.round(m.front.armAngleBR)}°</b>　MKH時の大腿挙上：動画 ${T.mkh.thighAboveHorizontal}° / <b>モデル ${Math.round(m.mkh.thighAboveHorizontal)}°</b></p>
    <p>動画とのずれ（重み付き二乗和）：<b>${c.toFixed(0)}</b>（文献ベースの初期設定：${c0.toFixed(0)}）</p>`;
}
function refreshPanels() {
  refreshVideoTable();
  for (const r of document.querySelectorAll('#adjBox .param')) r.refresh?.();
  refreshTimingPanel();
  const at = $('#adjTarget'); if (at) at.textContent = S.cmp.on ? `編集対象：モデル${S.target}（比較タブで切替）` : '値を変更すると動作全体を再計算し、角速度グラフ・イベント・指標も更新されます。';
  if (S.res) {
    const st = S.res.stat, m = i => S.res.meas[S.res.idx(i)];
    const rs = $('#roStride'); if (rs) rs.innerHTML = `ステップ長 ${fmt(st.strideLen, 1)} cm（身長比 ${fmt(st.strideRatio, 1)}%）／ステップ方向 ${fmt(st.strideDir, 1)}°（${st.strideLat > 2 ? 'インステップ' : st.strideLat < -2 ? 'オープンステップ' : 'ほぼストレート'}）／両脚の左右距離 ${fmt(st.strideLat, 1)} cm`;
    const rl = $('#roLower'); if (rl) rl.innerHTML = `FC時：軸脚 股関節屈曲 ${fmt(m(0).hipFlexR, 0)}°（負＝伸展）・膝屈曲 ${fmt(m(0).kneeR, 0)}°／踏込脚 膝屈曲 ${fmt(m(0).kneeL, 0)}° → BR時 ${fmt(m(S.M.tBR).kneeL, 0)}°`;
    const rt = $('#roTrunk'); if (rt) rt.innerHTML = `最大回旋角度差 ${fmt(S.res.meas[S.res.idx(S.res.ev.mhss)].sep, 0)}°（${Math.round(S.res.ev.mhss)} ms）／骨盤ピーク ${fmt(S.res.peaks.pelvis.v, 0)} deg/s @${Math.round(S.res.peaks.pelvis.t)} ms／胸郭ピーク ${fmt(S.res.peaks.trunk.v, 0)} deg/s @${Math.round(S.res.peaks.trunk.t)} ms`;
    const ru = $('#roUpper'); if (ru) ru.innerHTML = `MER ${fmt(S.res.meas[S.res.idx(S.res.ev.mer)].erR, 0)}° @${Math.round(S.res.ev.mer)} ms／アームスロット ${fmt(st.slot, 0)}°／リリース高 ${fmt(st.relHeight, 0)} cm・左右 ${fmt(st.relSide, 0)} cm・エクステンション ${fmt(st.extension, 0)} cm`;
    refreshKSTable(); refreshDiff();
  }
  if ($('#slotSel2')) $('#slotSel2').value = tgtP().slot;
}

// ------------------------------------------------------------------ 3D 選択（クリック）
{
  const ray = new THREE.Raycaster(); let down = null;
  canvas.addEventListener('pointerdown', e => { down = [e.clientX, e.clientY]; });
  canvas.addEventListener('pointerup', e => {
    if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 5) return;
    const r = canvas.getBoundingClientRect();
    let x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    if (S.cmp.on && S.cmp.layout === 'side') { if (x > 0.5) return; x *= 2; setAspect(r.width / 2 / r.height); }
    if (S.cmp.on && S.cmp.layout === 'stack') { if (y > 0.5) return; y *= 2; setAspect(r.width / (r.height / 2)); }
    ray.setFromCamera(new THREE.Vector2(x * 2 - 1, -(y * 2 - 1)), stage.camera);
    setAspect(stage.w / stage.h);
    const objs = [...Object.values(viewA.body.joints)];
    viewA.body.parts.forEach(p => { if (p.obj.isMesh) objs.push(p.obj); });
    const hit = ray.intersectObjects(objs, false)[0];
    const SEGJ = { humR: 'shR', faR: 'elR', handR: 'wrR', humL: 'shL', faL: 'elL', handL: 'wrL', thighR: 'hipR', shankR: 'kneeR', footR: 'ankleR', toeR: 'ankleR', thighL: 'hipL', shankL: 'kneeL', footL: 'ankleL', toeL: 'ankleL', thorax: 'T12', lumbar: 'T12', pelvis: 'pelvis', neck: 'C7', head: 'C7', scapR: 'shR', scapL: 'shL' };
    if (!hit) { selectJoint(null); return; }
    let name = hit.object.userData.joint;
    if (!name) { const p = viewA.body.parts.find(p => p.obj === hit.object); name = p ? SEGJ[p.seg] : null; }
    selectJoint(name);
    if (name) { $('#tabs').querySelector('[data-tab=jt]').click(); }
  });
}

// ------------------------------------------------------------------ 描画ループ
function poseAll(t, overlays = true) {
  const pa = evalPose(S.M, t);
  viewA.update(pa, S.res.idx(t), S.trailMode);
  if (S.cmp.on && S.MB) {
    const tb = clamp(t + syncOffset(), S.resB.t0, S.resB.t1);
    const pb = evalPose(S.MB, tb); viewB.update(pb, S.resB.idx(tb), S.trailMode);
    if (S.view.grf) viewB.updateGRF(grfAt(tb, S.MB, 'B'), pb, S.PB.grf.scale);
  }
  if (S.view.grf) viewA.updateGRF(grfAt(t, S.M, 'A'), pa, S.P.grf.scale);
  updateGhosts(t);
  viewA.clearAxes(); viewA.hideLabels();
  if (overlays) drawOverlays(pa);
  return pa;
}
function updateGhosts(t) {
  const g = S.ghost;
  const views = S.cmp.on ? [[viewA, S.M, 0], [viewB, S.MB, syncOffset()]] : [[viewA, S.M, 0]];
  for (const [v, M, off] of views) {
    if (g.mode === 'off') { v.ghostGroup.visible = false; continue; }
    v.ghostGroup.visible = true;
    const res = v === viewA ? S.res : S.resB;
    const times = g.mode === 'frames' ? Array.from({ length: g.n }, (_, k) => t + off - (k + 1) * g.interval) : res.events.filter(e => g.events.includes(e.id)).map(e => e.t);
    v.ensureGhosts(times.length, g.opacity);
    times.forEach((tt, k) => {
      const gh = v.ghosts[k]; const ok = tt >= res.t0 && tt <= res.t1;
      gh.root.visible = ok; if (!ok) return;
      gh.update(evalPose(M, tt));
      const op = g.mode === 'frames' ? g.opacity * (1 - k / (times.length + 1)) : g.opacity;
      if (gh._op !== op) { gh.setOpacity(op); gh._op = op; }
    });
  }
}
function drawOverlays(pose) {
  const J = pose.j, S2 = pose.seg, m = cur?.m || measure(pose, S.M), V = THREE.Vector3;
  const sel = S.selected, showArc = S.view.arc, showAx = S.view.axis;
  const lab = (k, txt, p) => viewA.label(k, txt, p);
  const A = (key, center, v0, v1, r, text) => { if (!showArc && !showAx) return; const a = viewA.arc(center, v0, v1, r, 0xe8c66a, showAx); if (!showArc) { viewA.axes.children.filter(c => !c.isArrowHelper).forEach(c => c.visible = false); } lab(key, text, a.mid); };
  if (sel) {
    if (sel === 'elR' || sel === 'elL') { const s = sel.slice(2); A('sel', J['el' + s], J['el' + s].clone().sub(J['sh' + s]), J['wr' + s].clone().sub(J['el' + s]), 0.09, `肘屈曲 ${fmt(m['elbow' + s], 0)}°`); }
    else if (sel === 'shR' || sel === 'shL') {
      const s = sel.slice(2);
      const down = new V(0, -1, 0).applyQuaternion(S2.thorax.q);
      A('sel', J['sh' + s], down, J['el' + s].clone().sub(J['sh' + s]), 0.12, `肩外転 ${fmt(m['abd' + s], 0)}°`);
      if (s === 'R') {
        const ax = J.elR.clone().sub(J.shR).normalize();
        const qb = S2.thorax.q.clone().multiply(new THREE.Quaternion().setFromAxisAngle(new V(0, 1, 0), m.hzR * D2R)).multiply(new THREE.Quaternion().setFromAxisAngle(new V(0, 0, 1), -m.abdR * D2R));
        const ref = new V(0, 0, 1).applyQuaternion(qb);
        const fa = J.wrR.clone().sub(J.elR); fa.sub(ax.clone().multiplyScalar(fa.dot(ax)));
        const a = viewA.arc(J.elR, ref, fa, 0.11, 0xd9534f, showAx); lab('sel2', `肩外旋 ${fmt(m.erR, 0)}°`, a.mid);
      }
    }
    else if (sel.startsWith('knee')) { const s = sel.slice(4); A('sel', J['knee' + s], J['knee' + s].clone().sub(J['hip' + s]), J['ankle' + s].clone().sub(J['knee' + s]), 0.1, `膝屈曲 ${fmt(m['knee' + s], 0)}°`); }
    else if (sel.startsWith('hip')) { const s = sel.slice(3); A('sel', J['hip' + s], new V(0, -1, 0).applyQuaternion(S2.pelvis.q), J['knee' + s].clone().sub(J['hip' + s]), 0.13, `股関節屈曲 ${fmt(m['hipFlex' + s], 0)}°`); }
    else if (sel.startsWith('ankle')) { const s = sel.slice(5); A('sel', J['ankle' + s], J['ankle' + s].clone().sub(J['knee' + s]), new V(0, 0, 1).applyQuaternion(S2['foot' + s].q), 0.08, `足関節 ${fmt(m['ankle' + s], 0)}°（底屈+）`); }
    else if (sel.startsWith('wr')) { const s = sel.slice(2); A('sel', J['wr' + s], J['wr' + s].clone().sub(J['el' + s]), J['hand' + s].clone().sub(J['wr' + s]), 0.06, `手関節 掌屈 ${fmt(m['wflex' + s], 0)}°`); }
    else if (sel === 'T12' || sel === 'C7') {
      const mh = J.hipR.clone().add(J.hipL).multiplyScalar(0.5), ms = J.shR.clone().add(J.shL).multiplyScalar(0.5);
      A('sel', mh, new V(0, 1, 0), ms.clone().sub(mh), 0.3, `体幹前傾 ${fmt(m.trunkFwd, 0)}°`);
    }
    else if (sel === 'pelvis') {
      const p = J.pelvis.clone(); const a1 = new V().crossVectors(new V(0, 1, 0), J.hipR.clone().sub(J.hipL)).setY(0);
      const a2 = new V(-1, 0, 0).applyQuaternion(S2.thorax.q); const t2 = new V().crossVectors(new V(0, 1, 0), a2).setY(0);
      const a = viewA.arc(p.clone().setY(p.y + 0.02), a1, t2, 0.32, 0xe8c66a, showAx); lab('sel', `骨盤−胸郭 ${fmt(m.pelvisOpen - m.trunkOpen, 0)}°`, a.mid);
      const b = viewA.arc(p.clone().setY(p.y - 0.02), new V(0, 0, 1), a1, 0.24, 0x1e3a8a, false); lab('sel2', `骨盤回旋 ${fmt(m.pelvisOpen, 0)}°`, b.mid);
    }
  }
  if (S.view.angleLabels) {
    const up = new V(0, 0.08, 0);
    lab('L_el', `肘 ${fmt(m.elbowR, 0)}°`, J.elR.clone().add(up));
    lab('L_er', `肩外旋 ${fmt(m.erR, 0)}°`, J.shR.clone().add(new V(0, 0.16, 0)));
    lab('L_kn', `膝 ${fmt(m.kneeL, 0)}°`, J.kneeL.clone().add(up));
    lab('L_tr', `体幹前傾 ${fmt(m.trunkFwd, 0)}°`, J.C7.clone().add(new V(0, 0.3, 0)));
    lab('L_sp', `骨盤−胸郭 ${fmt(m.pelvisOpen - m.trunkOpen, 0)}°`, J.pelvis.clone().add(new V(0, -0.22, 0)));
  }
}
let lastFrame = performance.now(), lastUI = 0;
function frame(now) {
  const dt = Math.min(100, now - lastFrame); lastFrame = now;
  if (S.playing) {
    let t = S.t + dt * speedFactor() * S.dir;
    const lo = S.ab.a ?? S.res.t0, hi = S.ab.b ?? S.res.t1;
    if (S.ab.a != null || S.ab.b != null) { if (t > hi) t = S.loop ? lo + (t - hi) % Math.max(1, hi - lo) : (S.playing = false, hi); if (t < lo) t = S.loop ? hi - (lo - t) % Math.max(1, hi - lo) : (S.playing = false, lo); }
    else { if (t > S.res.t1) { t = S.loop ? S.res.t0 : S.res.t1; if (!S.loop) S.playing = false; } if (t < S.res.t0) { t = S.loop ? S.res.t1 : S.res.t0; if (!S.loop) S.playing = false; } }
    S.t = t; S.dirty = true; if (!S.playing) updatePlayBtn();
  }
  stage.controls.update();
  if (S.dirty || S.playing) {
    const pose = evalPose(S.M, S.t);
    cur = { pose, m: measure(pose, S.M) };
    poseAll(S.t);
    if (!S.playing || now - lastUI > 66) { refreshLive(); lastUI = now; }
    S.dirty = false;
  }
  render();
  requestAnimationFrame(frame);
}
function render() {
  const r = stage.renderer, w = stage.w, h = stage.h;
  if (!w) return;
  const split = S.cmp.on && S.cmp.layout !== 'overlay';
  $('#cmpLabA').hidden = $('#cmpLabB').hidden = !split;
  if (split) {
    r.setScissorTest(true);
    const halves = S.cmp.layout === 'side' ? [[0, 0, w / 2, h], [w / 2, 0, w / 2, h]] : [[0, h / 2, w, h / 2], [0, 0, w, h / 2]];
    [[viewA, viewB], [viewB, viewA]].forEach(([show, hide], k) => {
      const [x, y, ww, hh] = halves[k]; show.root.visible = true; hide.root.visible = false;
      setAspect(ww / hh); r.setViewport(x, y, ww, hh); r.setScissor(x, y, ww, hh); r.render(stage.scene, stage.camera);
    });
    viewA.root.visible = true; viewB.root.visible = true; r.setScissorTest(false); setAspect(w / h);
    const lb = $('#cmpLabB'), la = $('#cmpLabA');
    if (S.cmp.layout === 'side') { la.style.cssText = 'top:50%;left:12px'; lb.style.cssText = 'top:50%;left:calc(50% + 12px)'; }
    else { la.style.cssText = 'top:25%;left:12px'; lb.style.cssText = 'top:75%;left:12px'; }
  } else { r.setViewport(0, 0, w, h); r.render(stage.scene, stage.camera); }
}
function onResize() {
  const r = $('#stage').getBoundingClientRect();
  stage.resize(Math.max(50, r.width), Math.max(50, r.height));
  if (S.res) buildTimeline();
  S.dirty = true; drawKSNow();
}
new ResizeObserver(onResize).observe($('#stage'));

// ------------------------------------------------------------------ 起動
function init() {
  fullRebuild();
  S.t = S.res.t0;
  buildJointPanel(); buildAdjust(); buildDisplay(); buildCompare(); buildOutput(); buildDoc(); refreshPanels();
  onResize();
  stage.view('frontObl', S.P.hand);
  showEvent('fc');
  requestAnimationFrame(frame);
  window.__pb3d = { S, stage, viewA, viewB, seek, rebuild, fullRebuild, setCompare, exportCSV };
}
init();
