// 動かす場所ごとの違い(claude.ai のアプリ版 / PWA / 単一ファイル)をここにまとめる
import { h, btn, toast } from './ui/dom.js';
import ICON from './data/icon256.png';
import { saveState, loadState, S, emit, on } from './app.js';
export const inClaude = () => !!globalThis.claude?.use;
const standalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const ios = () => /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
let prompt = null, desk = null, deskState = null, offline = false;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); prompt = e; emit('app'); });
addEventListener('appinstalled', () => { prompt = null; emit('app'); });

export async function initPlatform() {
  if (inClaude()) {
    const hot = globalThis.claude.hot; hot?.snapshot?.(() => ({ s: saveState(), t: S.t }));
    hot?.ready?.(d => { if (d?.s) try { loadState(d.s); if (Number.isFinite(d.t)) { S.t = d.t; emit('time'); } } catch (e) { console.warn(e); } });
    try { desk = await globalThis.claude.use('desktop'); deskState = desk?.app ? 'running' : await desk?.install?.state(); desk?.app?.dock?.setIcon(ICON).catch(() => {}); } catch (e) { console.warn(e); } emit('app');
  } else if (location.protocol.startsWith('http') && 'serviceWorker' in navigator) {
    try { await navigator.serviceWorker.register('./sw.js'); await navigator.serviceWorker.ready; offline = true; emit('app'); } catch (e) { console.warn('オフライン用の保存を開始できません:', e.message); }
  }
}
export function claudeTools() { return inClaude() ? [document.createElement('claude-comment'), document.createElement('claude-share')] : []; }
export function appSection() {
  const box = h('div'), p = t => h('p.nt', {}, t), draw = () => {
    const b = [];
    if (inClaude()) {
      if (deskState === 'running') b.push(p('アプリとして起動しています。'));
      else if (deskState === 'available') b.push(btn('PCにアプリとして入れる', async () => { try { const r = await desk.install.request(); if (r === 'installed') deskState = 'installed'; else if (r !== 'cancelled') toast('インストールできませんでした', true); draw(); } catch (e) { toast('インストールできませんでした', true); console.error(e); } }, { cls: 'pri' }));
      else if (deskState === 'installed') b.push(desk.install.open ? btn('アプリを開く', () => desk.install.open().catch(() => toast('アプリを開けませんでした', true)), { cls: 'pri' }) : p('このPCにはインストール済みです。'));
      else b.push(p('PCに入れるには、Claudeのデスクトップアプリでこのページを開いてください。この場所にインストール用のボタンが出ます。'));
    } else if (location.protocol === 'file:') b.push(p('ファイルから開いています。通信なしで使えますが、ホーム画面への追加はウェブで公開した版だけの機能です。'));
    else if (standalone()) b.push(p('アプリとして起動しています。'));
    else if (prompt) b.push(btn('アプリとしてインストール', async () => { const e = prompt; prompt = null; await e.prompt(); await e.userChoice; draw(); }, { cls: 'pri' }));
    else if (ios()) b.push(p('共有ボタンから「ホーム画面に追加」を選ぶと、アプリとして起動できます。'));
    else b.push(p('ブラウザのメニューからインストールできます。Safari(Mac)では「ファイル」→「Dockに追加」です。'));
    if (offline) b.push(p('この端末に保存済みです。通信がなくても使えます。')); box.replaceChildren(...b);
  }; on('app', draw); draw(); return box;
}
