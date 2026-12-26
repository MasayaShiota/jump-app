// 実行: node --test injury-report/test/   （氏名・病院名はすべて架空）
const test = require('node:test');
const assert = require('node:assert');
const { load, HEAD, row } = require('./fake-gas.js');

const plain = (x) => JSON.parse(JSON.stringify(x));
const injuries = (rows) => { const g = load({}); return plain(g.buildInjuries_(g.parseRows_([HEAD, ...rows]))); };

test('新規から最終までを1件にまとめ、病院は重複なし、名前は最終の故障状況', () => {
  const r = injuries([
    row('2026/01/31 8:00:00', 'A', '新規', '右', '肘', '不明', 'X整形'),
    row('2026/02/10 8:00:00', 'A', '不変', '右', '肘', '炎症', 'Y接骨院'),
    row('2026/02/20 8:00:00', 'A', '改善', '右', '肘', '炎症', 'X整形'),
    row('2026/04/03 8:00:00', 'A', '最終', '右', '肘', '靭帯損傷'),
  ]);
  assert.equal(r.length, 1);
  assert.equal(r[0].condition, '靭帯損傷');
  assert.equal(r[0].duration, '2ヶ月3日');
  assert.deepEqual(r[0].hospitals, ['X整形', 'Y接骨院']);
});
test('連続した新規は最初の日付から、部位の表記揺れも最終に結びつく', () => {
  const r = injuries([
    row('2026/05/01 8:00:00', 'A', '新規', '右', 'もも', '張り'),
    row('2026/05/02 8:00:00', 'A', '新規', '右', 'もも', '張り'),
    row('2026/05/04 8:00:00', 'A', '最終', '右', '太もも', '肉離れ'),
  ]);
  assert.equal(r.length, 1);
  assert.equal(r[0].start, '2026/05/01');
  assert.equal(r[0].duration, '3日');
});
test('同時進行のケガは分け、左右も区別し、新しい順に並べる', () => {
  const r = injuries([
    row('2026/03/01 8:00:00', 'A', '新規', '左', '膝', '打撲', 'X整形'),
    row('2026/03/02 8:00:00', 'A', '新規', '右', '膝', '捻挫', 'Y整形'),
    row('2026/03/05 8:00:00', 'A', '最終', '右', '膝', '捻挫'),
    row('2026/03/09 8:00:00', 'A', '最終', '左', '膝', '打撲'),
  ]);
  assert.deepEqual(r.map((x) => [x.condition, x.start, x.hospitals.join()]),
    [['打撲', '2026/03/01', 'X整形'], ['捻挫', '2026/03/02', 'Y整形']]);
});
test('最終の後に続けば最後の最終まで、治療中は載せない', () => {
  const rows = [
    row('2026/03/01 8:00:00', 'A', '新規', 'なし', '腰', '分離症'),
    row('2026/03/10 8:00:00', 'A', '最終', 'なし', '腰', '分離症'),
    row('2026/03/11 8:00:00', 'A', '悪化', 'なし', '腰', '分離症', 'X整形'),
  ];
  assert.equal(injuries(rows)[0].end, '2026/03/10');
  assert.deepEqual(injuries(rows)[0].hospitals, []);
  const done = injuries([...rows, row('2026/03/20 8:00:00', 'A', '最終', 'なし', '腰', '分離症')]);
  assert.equal(done.length, 1);
  assert.equal(done[0].end, '2026/03/20');
  assert.deepEqual(injuries(rows.slice(0, 1)), []);
});
test('新規のない最終は開始日不明、昔の未完了のケガとは混ぜない', () => {
  const r = injuries([
    row('2024/03/01 8:00:00', 'A', '新規', '右', '肩', '炎症'),
    row('2026/03/01 8:00:00', 'A', '最終', '右', '肩', '張り'),
  ]);
  assert.equal(r.length, 1);
  assert.equal(r[0].start, '');
});
test('体調不良は除き、治療中のケガにも影響させない', () => {
  const r = injuries([
    row('2026/03/01 8:00:00', 'A', '新規', '右', '腰', '分離症', 'X整形'),
    row('2026/03/05 8:00:00', 'A', '新規', 'なし', '体調不良', '頭痛', 'Y内科'),
    row('2026/03/06 8:00:00', 'A', '改善', 'なし', '風邪', '鼻水', 'Y内科'),
    row('2026/03/07 8:00:00', 'A', '最終', 'なし', 'なし', 'なし'),
    row('2026/03/20 8:00:00', 'A', '最終', 'なし', 'インフルエンザ', '発熱'),
    row('2026/03/25 8:00:00', 'A', '最終', 'なし', 'なし', '体調不良'),
    row('2026/04/01 8:00:00', 'A', '最終', '右', '腰', '分離症'),
  ]);
  assert.deepEqual(r.map((x) => [x.condition, x.start, x.end, x.hospitals.join()]),
    [['分離症', '2026/03/01', '2026/04/01', 'X整形']]);
  // 体調不良の途中で「新規」なしのケガが終わっても、そのケガは残る
  const s = injuries([
    row('2026/03/05 8:00:00', 'A', '新規', 'なし', '体調不良', '頭痛'),
    row('2026/03/06 8:00:00', 'A', '最終', '左', '膝', '打撲'),
  ]);
  assert.deepEqual(s.map((x) => x.condition), ['打撲']);
});
test('今日の報告からも体調不良を除く（同じ選手のケガは残す）', () => {
  const g = load({ 'フォームの回答 1': [HEAD,
    row('2026/12/26 7:00:00', '見本一郎', '新規', 'なし', '体調不良', '頭痛'),
    row('2026/12/26 7:10:00', '見本二郎', '新規', 'なし', 'なし', '発熱'),
    row('2026/12/26 7:20:00', '見本三郎', '不変', '右', '肩', '炎症'),
    row('2026/12/26 7:30:00', '見本三郎', '新規', 'なし', '風邪', '鼻水')] });
  const t = plain(g.getToday('password1'));
  assert.deepEqual(t.players.map((p) => [p.name, p.reports.map((r) => r.part).join()]), [['見本三郎', '肩']]);
});
test('期間の計算', () => {
  const g = load({});
  assert.equal(g.duration_('2026/01/31', '2026/02/28'), '1ヶ月');
  assert.equal(g.duration_('2025/12/20', '2026/01/19'), '30日');
  assert.equal(g.duration_('2026/01/01', '2026/01/01'), '0日');
});
test('全シート横断・空白違いの同一名・重複除去・キャッシュ', () => {
  const g = load({
    'フォームの回答 1': [HEAD, row('2026/12/26 8:00:00', '架空 太郎', '新規', '右', '肩', '張り')],
    'シート9': [[]],
    '26.11': [HEAD], '26.10': [HEAD],
    '26.09': [HEAD, row('2026/09/03 8:00:00', '架空　太郎', '最終', '左', '膝', '打撲')],
    '2023.05': [HEAD, row('2023/05/01 8:00:00', '架空太郎', '新規', '右', '肘', '炎症'),
      row('2023/05/03 8:00:00', '架空太郎', '最終', '右', '肘', '炎症')],
    '26.08': [HEAD, row('2026/08/31 8:00:00', '架空太郎', '新規', '左', '膝', '打撲'),
      row('2026/09/03 8:00:00', '架空太郎', '最終', '左', '膝', '打撲')],
  });
  const a = plain(g.getHistory('password1', '架空太郎'));
  assert.deepEqual(a.injuries.map((x) => x.duration), ['3日', '2日']);
  const reads = g.reads['2023.05'];
  assert.deepEqual(plain(g.getHistory('password1', '架空太郎')), a);
  assert.equal(g.reads['2023.05'], reads, '古いシートは読み直さない');
  const t = plain(g.getToday('password1'));
  assert.equal(t.players.length, 1);
  assert.equal(t.today, '2026/12/26');
});
test('合言葉', () => {
  const g = load({ 'フォームの回答 1': [HEAD] });
  for (const f of ['getToday', 'getHistory', 'warmUp']) assert.equal(g[f]('wrong').error, 'passcode');
  for (let i = 0; i < 30; i++) g.getToday('wrong');
  assert.equal(g.getToday('password1').error, 'locked');
  assert.equal(load({}, 'short').getToday('short').error, 'setup');
  assert.equal(load({}, '').getToday('').error, 'setup');
});
