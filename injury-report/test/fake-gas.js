// Apps Script の代わりになる最小限の部品（テスト専用）
const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm'), zlib = require('node:zlib'), crypto = require('node:crypto');
const HEAD = ['タイムスタンプ', '日付', '氏名', '状況', '口頭報告', '故障側', '故障部位', '故障状況', '追記（必要な場合）', '投げる', '打つ', '走る', '守る', '目的', '時間', '病院名'];
const row = (ts, name, status, side, part, cond, hospital = '', ab = ['不可能', '50%', '100%（調整）', '可能']) =>
  [ts, '', name, status, 'あり', side, part, cond, '', ...ab, '', '', hospital];
function load(book, pass = 'password1', now = '2026-12-26T03:00:00Z') {
  const store = {}, reads = {};
  const sheets = Object.keys(book).map((n, i) => ({
    getName: () => n, getSheetId: () => i,
    getDataRange: () => ({ getDisplayValues: () => { reads[n] = (reads[n] || 0) + 1; return book[n]; } }),
  }));
  const blob = (b) => ({ getBytes: () => Buffer.from(b), getDataAsString: () => Buffer.from(b).toString('utf8') });
  const put = (k, v) => { if (v.length > 100000) throw Error('too big'); store[k] = v; };
  const ctx = {
    console, reads,
    SpreadsheetApp: { getActiveSpreadsheet: () => ({ getSheets: () => sheets }) },
    PropertiesService: { getScriptProperties: () => ({ getProperty: () => pass }) },
    CacheService: { getScriptCache: () => ({
      get: (k) => store[k] || null, put,
      getAll: (ks) => Object.fromEntries(ks.filter((k) => store[k]).map((k) => [k, store[k]])),
      putAll: (o) => Object.entries(o).forEach(([k, v]) => put(k, v)) }) },
    Utilities: {
      DigestAlgorithm: {}, Charset: {},
      computeDigest: (_, s) => crypto.createHash('md5').update(s).digest(),
      base64Encode: (b) => Buffer.from(b).toString('base64'), base64Decode: (s) => Buffer.from(s, 'base64'),
      newBlob: blob, gzip: (b) => blob(zlib.gzipSync(b.getBytes())), ungzip: (b) => blob(zlib.gunzipSync(b.getBytes())),
      formatDate: (_, tz, f) => {
        const d = new Date(Date.parse(now) + 9 * 3600e3).toISOString();
        return f === 'HH:mm' ? d.slice(11, 16) : d.slice(0, 10).replace(/-/g, '/');
      } },
  };
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(__dirname, '../Code.gs'), 'utf8'), ctx);
  return ctx;
}
module.exports = { load, HEAD, row };
