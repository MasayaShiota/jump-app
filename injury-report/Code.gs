/**
 * ケガ報告アプリ（サーバー側）
 * 「ケガ報告」スプレッドシートの 拡張機能 > Apps Script に貼り付けて使う。
 * シートは読み取るだけで、書き込みは一切しない。
 * @OnlyCurrentDoc
 */

var HEADERS = ['タイムスタンプ', '氏名', '状況', '故障側', '故障部位', '故障状況',
  '投げる', '打つ', '走る', '守る', '病院名'];
var FIELDS = ['ts', 'name', 'status', 'side', 'part', 'condition',
  'throwing', 'batting', 'running', 'fielding', 'hospital'];

var MAIN_SHEET_PREFIX = 'フォームの回答';
var FRESH_ARCHIVES = 2;        // 新しい月別シートのうち、毎回読み直す枚数
var CACHE_SECONDS = 21600;     // それより古い月別シートを記憶しておく時間（6時間）
var CACHE_CHUNK = 90000;       // CacheService は1件100KBまで
var MIN_PASSCODE = 8;

// ケガのまとめ方（日数）
var REPEAT_NEW_DAYS = 14;      // 同じ部位の「新規」がこの間隔以内なら同じケガ
var AFTER_FINAL_DAYS = 30;     // 「最終」後の同じ部位の報告を同じケガとみなす間隔
var SAME_PART_DAYS = 180;      // 同じ部位の未完了のケガに結びつける間隔
var OTHER_PART_DAYS = 60;      // 部位の表記が違うとき、直近のケガに結びつける間隔

// 今日の報告と「過去のケガ」から除く体調不良の言葉（故障部位、または部位が「なし」のときの故障状況で判定）
var ILLNESS = /体調不良|風邪|かぜ|カゼ|インフル|コロナ|発熱|胃腸炎|ノロウイルス|溶連菌|嘔吐|下痢|腹痛/;

function doGet() {
  return HtmlService.createHtmlOutputFromFile('index')
    .setTitle('ケガ報告')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

// ---- 画面から呼ばれる関数（必ず合言葉を確認する） ----

function getToday(passcode) {
  var denied = checkPasscode_(passcode);
  if (denied) return denied;
  var now = new Date();
  var today = Utilities.formatDate(now, 'Asia/Tokyo', 'yyyy/MM/dd');
  return {
    today: today,
    updatedAt: Utilities.formatDate(now, 'Asia/Tokyo', 'HH:mm'),
    players: groupToday_(readSheet_(mainSheet_()), today)
  };
}

function getHistory(passcode, name) {
  var denied = checkPasscode_(passcode);
  if (denied) return denied;
  var key = nameKey_(name);
  var rows = readAll_().filter(function (r) { return nameKey_(r.name) === key; });
  return { injuries: buildInjuries_(rows) };
}

/** 過去シートを先に読んでおき、「過去のケガ」を速く開けるようにする。 */
function warmUp(passcode) {
  var denied = checkPasscode_(passcode);
  if (denied) return denied;
  readOldArchives_(archiveSheets_().slice(FRESH_ARCHIVES));
  return {};
}

// ---- 合言葉 ----

function checkPasscode_(passcode) {
  var expected = PropertiesService.getScriptProperties().getProperty('PASSCODE') || '';
  if (expected.length < MIN_PASSCODE) return { error: 'setup' };
  var cache = CacheService.getScriptCache();
  var failures = Number(cache.get('failures') || 0);
  if (failures >= 30) return { error: 'locked' };
  if (String(passcode || '') === expected) return null;
  if (passcode) cache.put('failures', String(failures + 1), 600);
  return { error: 'passcode' };
}

// ---- シートの読み取り ----

function mainSheet_() {
  var sheets = SpreadsheetApp.getActiveSpreadsheet().getSheets();
  return sheets.filter(isMain_)[0] || sheets[0];
}

function isMain_(sheet) {
  return sheet.getName().indexOf(MAIN_SHEET_PREFIX) === 0;
}

/** 「26.10」「2023.05」のような月別シートを新しい順に返す。 */
function archiveSheets_() {
  return SpreadsheetApp.getActiveSpreadsheet().getSheets()
    .map(function (s) { return { sheet: s, month: monthOf_(s.getName()) }; })
    .filter(function (x) { return x.month; })
    .sort(function (a, b) { return b.month - a.month; })
    .map(function (x) { return x.sheet; });
}

function monthOf_(sheetName) {
  var m = sheetName.normalize('NFKC').trim().match(/^(?:20)?(\d{2})\.(\d{1,2})$/);
  return m ? Number(m[1]) * 100 + Number(m[2]) : 0;
}

function readAll_() {
  var archives = archiveSheets_();
  var rows = readSheet_(mainSheet_());
  archives.slice(0, FRESH_ARCHIVES).forEach(function (s) { rows = rows.concat(readSheet_(s)); });
  return rows.concat(readOldArchives_(archives.slice(FRESH_ARCHIVES)));
}

function readSheet_(sheet) {
  return parseRows_(sheet.getDataRange().getDisplayValues());
}

function readOldArchives_(sheets) {
  var cache = CacheService.getScriptCache();
  // シートの構成が変わったら別のキーになり、自動で読み直される
  var signature = sheets.map(function (s) { return s.getSheetId() + ':' + s.getName(); }).join('|');
  var key = 'old:' + Utilities.base64Encode(
    Utilities.computeDigest(Utilities.DigestAlgorithm.MD5, signature, Utilities.Charset.UTF_8));

  var count = Number(cache.get(key) || 0);
  if (count) {
    var keys = [];
    for (var i = 0; i < count; i++) keys.push(key + ':' + i);
    var saved = cache.getAll(keys);
    if (keys.every(function (k) { return saved[k]; })) {
      var bytes = Utilities.base64Decode(keys.map(function (k) { return saved[k]; }).join(''));
      var json = Utilities.ungzip(Utilities.newBlob(bytes, 'application/x-gzip')).getDataAsString('UTF-8');
      return JSON.parse(json).map(toObject_);
    }
  }

  var rows = [];
  sheets.forEach(function (s) { rows = rows.concat(readSheet_(s)); });
  try {
    var compact = JSON.stringify(rows.map(function (r) {
      return FIELDS.map(function (f) { return r[f]; });
    }));
    var text = Utilities.base64Encode(
      Utilities.gzip(Utilities.newBlob(compact, 'application/json')).getBytes());
    var chunks = {};
    var n = 0;
    for (var p = 0; p < text.length; p += CACHE_CHUNK) {
      chunks[key + ':' + n++] = text.slice(p, p + CACHE_CHUNK);
    }
    cache.putAll(chunks, CACHE_SECONDS);
    cache.put(key, String(n), CACHE_SECONDS);
  } catch (e) {
    console.warn('キャッシュに保存できませんでした: ' + e);
  }
  return rows;
}

function toObject_(values) {
  var o = {};
  FIELDS.forEach(function (f, i) { o[f] = values[i]; });
  return o;
}

/** 列は位置ではなく見出しの名前で探す（列の並び替えに影響されない）。 */
function parseRows_(values) {
  if (!values.length) return [];
  var head = values[0].map(function (h) { return String(h).trim(); });
  var cols = HEADERS.map(function (h) { return head.indexOf(h); });
  if (cols[0] < 0 || cols[1] < 0 || cols[2] < 0) return [];
  return values.slice(1).map(function (row) {
    var r = toObject_(cols.map(function (c) { return c < 0 ? '' : String(row[c]).trim(); }));
    r.ts = normalizeTs_(r.ts);
    return r;
  }).filter(function (r) { return r.ts && r.name; });
}

function normalizeTs_(text) {
  var m = text.match(/^(\d{4})[\/\-](\d{1,2})[\/\-](\d{1,2})(?:\s+(\d{1,2}):(\d{2})(?::(\d{2}))?)?/);
  if (!m) return '';
  return [m[1], pad_(m[2]), pad_(m[3])].join('/') + ' ' +
    [pad_(m[4]), pad_(m[5]), pad_(m[6])].join(':');
}

function pad_(v) { return ('0' + (v || 0)).slice(-2); }

/** 空白や全角・半角の違いを無視して名前を比べる。 */
function nameKey_(name) {
  return String(name || '').normalize('NFKC').replace(/\s/g, '');
}

// ---- 今日の報告 ----

function groupToday_(rows, today) {
  var byKey = {};
  var players = [];
  rows.filter(function (r) { return r.ts.slice(0, 10) === today && !isIllness_(r); })
    .sort(function (a, b) { return a.ts < b.ts ? 1 : a.ts > b.ts ? -1 : 0; })
    .forEach(function (r) {
      var key = nameKey_(r.name);
      if (!byKey[key]) {
        byKey[key] = { key: key, name: r.name, reports: [] };
        players.push(byKey[key]);
      }
      byKey[key].reports.push(r);
    });
  return players;
}

// ---- 過去のケガ ----

/**
 * 1人分の報告を古い順にたどり、「新規」から「最終」までを1件のケガにまとめる。
 * 「最終」が出ていないケガと体調不良は含めない。新しい順に返す。
 */
function buildInjuries_(rows) {
  var seen = {};
  var sorted = rows.filter(function (r) {
    var id = [r.ts, r.status, r.side, r.part, r.condition].join('|');
    if (seen[id]) return false;   // 月別シートとの重複を除く
    return (seen[id] = true);
  }).sort(function (a, b) { return a.ts < b.ts ? -1 : a.ts > b.ts ? 1 : 0; });

  var injuries = [];
  sorted.forEach(function (r) {
    var injury = findInjury_(injuries, r);
    if (!injury) {
      injury = { start: r.status === '新規' ? r.ts : '', final: null, rows: [] };
      injuries.push(injury);
    }
    injury.rows.push(r);
    if (r.status === '最終') injury.final = r;
  });

  return injuries.filter(function (x) { return x.final && !isIllness_(x.rows[0]); })
    .sort(function (a, b) { return a.final.ts < b.final.ts ? 1 : -1; })
    .map(function (x) {
      var hospitals = [];
      x.rows.forEach(function (r) {
        if (r.hospital && r.ts <= x.final.ts && hospitals.indexOf(r.hospital) < 0) {
          hospitals.push(r.hospital);
        }
      });
      var end = x.final.ts.slice(0, 10);
      var start = x.start.slice(0, 10);
      return {
        condition: x.final.condition,
        side: x.final.side,
        part: x.final.part,
        start: start,
        end: end,
        duration: start ? duration_(start, end) : '',
        hospitals: hospitals
      };
    });
}

/** この報告が属するケガを探す。なければ null（新しいケガ）。 */
function findInjury_(injuries, r) {
  // 体調不良とケガは混ぜない。部位が「なし」の報告だけは、どちらの続きにもなりうる
  var recent = injuries.filter(function (x) {
    var ill = isIllness_(x.rows[0]);
    return isIllness_(r) ? ill : !ill || noPart_(r);
  }).sort(function (a, b) {
    return last_(a).ts < last_(b).ts ? 1 : -1;
  });
  var gap = function (x) { return days_(last_(x).ts, r.ts); };
  var first = function (test) { return recent.filter(test)[0] || null; };
  var same = function (x) { return x.rows.some(function (q) { return samePart_(q, r); }); };

  if (r.status === '新規') {
    return first(function (x) {
      return x.start && !x.final && same(x) && gap(x) <= REPEAT_NEW_DAYS;
    });
  }
  return first(function (x) { return !x.final && same(x) && gap(x) <= SAME_PART_DAYS; }) ||
    first(function (x) { return x.final && same(x) && gap(x) <= AFTER_FINAL_DAYS; }) ||
    first(function (x) { return !x.final && gap(x) <= OTHER_PART_DAYS; });
}

function noPart_(r) { return /^(なし|特になし)?$/.test(nameKey_(r.part)); }

function isIllness_(r) {
  return ILLNESS.test(nameKey_(r.part)) || (noPart_(r) && ILLNESS.test(nameKey_(r.condition)));
}

function last_(injury) { return injury.rows[injury.rows.length - 1]; }

function samePart_(a, b) {
  if (nameKey_(a.part) !== nameKey_(b.part)) return false;
  var opposite = (a.side === '左' && b.side === '右') || (a.side === '右' && b.side === '左');
  return !opposite;
}

function utc_(ts) {
  return Date.UTC(Number(ts.slice(0, 4)), Number(ts.slice(5, 7)) - 1, Number(ts.slice(8, 10)));
}

function days_(from, to) { return Math.round((utc_(to) - utc_(from)) / 86400000); }

/** 「2ヶ月3日」形式。開始日の翌日を1日目と数える。 */
function duration_(start, end) {
  var y = Number(start.slice(0, 4)), m = Number(start.slice(5, 7)) - 1, d = Number(start.slice(8, 10));
  var addMonths = function (n) {
    var lastDay = new Date(Date.UTC(y, m + n + 1, 0)).getUTCDate();
    return Date.UTC(y, m + n, Math.min(d, lastDay));
  };
  var months = 0;
  while (addMonths(months + 1) <= utc_(end)) months++;
  var days = Math.round((utc_(end) - addMonths(months)) / 86400000);
  if (!months) return days + '日';
  return months + 'ヶ月' + (days ? days + '日' : '');
}
