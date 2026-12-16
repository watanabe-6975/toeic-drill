'use strict';
/* TOEIC Drill — 文法・読解・リスニングの「解く練習」アプリ（ビルド不要の静的アプリ）。リーディングは本番形式の通し（75分）も解ける */

const APP_VERSION = 14; // sw.js の VERSION（toeic-drill-v14）と同じ数字にする。tools/check.py で点検
const EXAM_DATE = '2026-12-19';
const STORE_KEY = 'toeicDrill.v1';
const CAT = { pos: '品詞', tense: '時制・態', prep: '前置詞', conj: '接続詞', rel: '関係詞', usage: '語法' };
const PART_NAME = { p5: 'Part 5', rd: '長文', p2: 'Part 2', p3: 'Part 3' };
const LETTERS = ['A', 'B', 'C', 'D'];
const TIMED_SEC = 20;
const DEMO = /[?&]demo=1/.test(location.search);

/* ---------- 小道具 ---------- */
const $ = (sel) => document.querySelector(sel);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
function hash(s) { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); }
function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function ymd(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
function today() { return ymd(new Date()); }
function addDays(s, n) { const [y, m, d] = s.split('-').map(Number); return ymd(new Date(y, m - 1, d + n)); }
function daysBetween(a, b) { const p = (s) => { const [y, m, d] = s.split('-').map(Number); return Date.UTC(y, m - 1, d); }; return Math.round((p(b) - p(a)) / 864e5); }
/* 文挿入（Part 7 の「—[1]—〜—[4]— のどこに入るか」）の選択肢は並べ替えず、本番と同じく [1]→[4] の順に出す */
const isPosOpts = (o) => o.every((x) => /^\[\d\]$/.test(x));
const optOrder = (o) => (isPosOpts(o) ? o.slice().sort() : shuffle(o));
function pct(c, n) { return n ? Math.round((c / n) * 100) + '%' : '—'; }
function weightedSample(pool, n, wf) {
  const items = pool.map((x) => ({ x, w: Math.max(0.01, wf(x)) })); const out = [];
  while (out.length < n && items.length) {
    const tot = items.reduce((s, i) => s + i.w, 0); let r = Math.random() * tot; let k = 0;
    for (; k < items.length - 1; k++) { r -= items[k].w; if (r <= 0) break; }
    out.push(items.splice(k, 1)[0].x);
  }
  return out;
}

/* ---------- 問題データの読み込み ---------- */
const DB = { p5: [], sets: [], p2: [], p3: [], byId: {}, weak: { p5: [], sets: [] } };
/* 弱点集中コースの問題（data/p5_weak.js・data/reading_weak.js）は DB.weak に分けて持つ。ふだんの練習・今日のメニュー・本番形式には混ぜない */
(window.P5 || []).forEach(([tag, s, o, ex, ja, course]) => {
  const q = { id: 'p5' + hash(s), kind: 'p5', tag, cat: tag.split('/')[0], s, o, ans: o[0], ex, ja: ja || '', course: course || null };
  (course ? DB.weak.p5 : DB.p5).push(q); DB.byId[q.id] = q;
});
/* 複数の文書のセット（Part 7 後半）は docs: [[種類, 本文], …]。表示用に「〔文書1／3〕種類」の見出しを付けて1つの本文にまとめる */
const joinDocs = (docs, texts) => docs.map((d, i) => '〔文書' + (i + 1) + '／' + docs.length + '〕' + d[0] + '\n' + texts[i]).join('\n\n');
(window.READING || []).forEach((r) => {
  const text = r.docs ? joinDocs(r.docs, r.docs.map((d) => d[1])) : r.text;
  const id = 'rd' + hash(r.title + text.slice(0, 80));
  const ja = r.ja || { text: '', qs: [] };
  const jaText = r.docs ? joinDocs(r.docs, ja.docs || []) : ja.text;
  const set = { id, kind: 'rd', type: r.type, genre: r.genre, title: r.title, text, ja: jaText, ndocs: r.docs ? r.docs.length : 1, full: !!r.full, course: r.course || null, qs: [] };
  r.qs.forEach(([q, o, ev, ex, tag], i) => { const evs = [].concat(ev); const x = { id: id + '-' + i, kind: 'rd', set: id, q, o, ans: o[0], ev: evs[0], evs, ex, tag: tag || null, ja: ja.qs[i] || ['', ''] }; set.qs.push(x); DB.byId[x.id] = x; });
  (set.course ? DB.weak.sets : DB.sets).push(set); DB.byId[id] = set;
});
const LIS = window.LISTENING || { p2: [], p3: [] };
LIS.p2.forEach(([s, o, ex, ja]) => { const q = { id: 'p2' + hash(s), kind: 'p2', s, o, ans: o[0], ex, ja: ja || ['', ''] }; DB.p2.push(q); DB.byId[q.id] = q; });
LIS.p3.forEach((c) => {
  const id = 'p3' + hash(c.lines.map((l) => l[1]).join(' '));
  const ja = c.ja || { lines: [], qs: [] };
  const set = { id, kind: 'p3', title: c.title, lines: c.lines, jaLines: ja.lines, qs: [] };
  c.qs.forEach(([q, o, ev, ex], i) => { const x = { id: id + '-' + i, kind: 'p3', set: id, q, o, ans: o[0], ev, evs: [ev], ex, ja: ja.qs[i] || ['', ''] }; set.qs.push(x); DB.byId[x.id] = x; });
  DB.p3.push(set); DB.byId[id] = set;
});
const GLOSS = window.GLOSSARY || {};

/* ---------- 記録（localStorage。失敗しても動く） ---------- */
function blankState() { return { v: 1, items: {}, log: {}, tags: {}, seen: {}, menu: null, timed: [], mock: null, mocks: [], mockLog: null, settings: { rate: 0.95, showText: false } }; }
let S = blankState();
let storageOK = true;
function loadState() {
  if (DEMO) { S = demoState(); return; }
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) S = Object.assign(blankState(), JSON.parse(raw));
  } catch (e) { storageOK = false; S = blankState(); }
  S.settings = Object.assign(blankState().settings, S.settings || {});
  S.mocks = attachMockLog(S.mocks || [], S.mockLog); S.mockLog = null;
  loadDev(); ensureBy();
}
function saveState() {
  if (DEMO) return;
  try { localStorage.setItem(STORE_KEY, JSON.stringify(S)); storageOK = true; } catch (e) { storageOK = false; }
  showNotice();
}
function showNotice() {
  const n = $('#notice');
  if (!storageOK) { n.hidden = false; n.textContent = 'この端末では記録を保存できません（プライベートモード等）。解くことはできますが、閉じると記録は消えます。'; }
  else n.hidden = true;
}

/* ---------- 端末ごとの記録（iPad とスマホなど2台の記録をまとめるため） ----------
   S.by[端末ID] = { items: {問題ID: [回数, 正解数]}, log: {日付: {n, c, p}}, tags: {タグ: [回数, 正解数]} }
   各端末は自分の欄だけを増やす。どの欄も増えるだけなので、まとめるときは端末ごとに大きい方（＝新しい方）を取れば二重に数えない。
   合計（S.items の n/c、S.log、S.tags）は全端末の欄を足したもの。画面はこれまでどおり合計を見る。
   端末IDは記録とは別のキーに置き、書き出しに含めない。v5 までの記録は、どの端末でも同じ欄 "old" に入れる。 */
const DEV_KEY = 'toeicDrill.dev';
let DEV = '';
function newDev() { DEV = Date.now().toString(36) + Math.random().toString(36).slice(2, 6); try { localStorage.setItem(DEV_KEY, DEV); } catch (e) { /* 保存できなくても動く */ } }
function loadDev() { try { DEV = localStorage.getItem(DEV_KEY) || ''; } catch (e) { DEV = ''; } if (!DEV) newDev(); }
const emptyBucket = () => ({ items: {}, log: {}, tags: {} });
const bump = (o, k, n, c) => { const x = o[k] || (o[k] = [0, 0]); x[0] += n; x[1] += c; };
function bumpLog(log, d, L) {
  const x = log[d] || (log[d] = { n: 0, c: 0, p: {} }); x.n += L.n || 0; x.c += L.c || 0;
  Object.entries(L.p || {}).forEach(([k, v]) => bump(x.p, k, v[0], v[1]));
}
function totalsBucket(src) { // 合計の形の記録を、端末の欄の形にする
  const b = emptyBucket();
  Object.entries(src.items || {}).forEach(([id, r]) => bump(b.items, id, r.n || 0, r.c || 0));
  Object.entries(src.log || {}).forEach(([d, L]) => bumpLog(b.log, d, L));
  Object.entries(src.tags || {}).forEach(([k, v]) => bump(b.tags, k, v[0], v[1]));
  return b;
}
function sumBuckets(by) {
  const t = emptyBucket();
  Object.values(by).forEach((b) => {
    Object.entries(b.items || {}).forEach(([id, v]) => bump(t.items, id, v[0], v[1]));
    Object.entries(b.log || {}).forEach(([d, L]) => bumpLog(t.log, d, L));
    Object.entries(b.tags || {}).forEach(([k, v]) => bump(t.tags, k, v[0], v[1]));
  });
  return t;
}
function maxBucket(a, b) { // 同じ端末の欄の古い写しと新しい写し → 大きい方
  const mx = (o, k, v) => { const x = o[k] || (o[k] = [0, 0]); x[0] = Math.max(x[0], v[0]); x[1] = Math.max(x[1], v[1]); };
  const out = JSON.parse(JSON.stringify(a));
  Object.entries(b.items || {}).forEach(([id, v]) => mx(out.items, id, v));
  Object.entries(b.tags || {}).forEach(([k, v]) => mx(out.tags, k, v));
  Object.entries(b.log || {}).forEach(([d, L]) => {
    const x = out.log[d] || (out.log[d] = { n: 0, c: 0, p: {} }); x.n = Math.max(x.n, L.n || 0); x.c = Math.max(x.c, L.c || 0);
    Object.entries(L.p || {}).forEach(([k, v]) => mx(x.p, k, v));
  });
  return out;
}
/* 端末の欄をそろえる。v5 までの記録は "old" へ。合計が欄の和より多い分（古い版で解いた分など）はこの端末の欄へ */
function ensureBy() {
  if (!S.by || typeof S.by !== 'object') { S.by = { old: totalsBucket(S) }; return; }
  const sum = sumBuckets(S.by); const mine = S.by[DEV] || (S.by[DEV] = emptyBucket());
  const over = (a, b) => Math.max(0, (a || 0) - (b || 0));
  Object.entries(S.items).forEach(([id, r]) => { const s = sum.items[id] || [0, 0]; const n = over(r.n, s[0]), c = over(r.c, s[1]); if (n || c) bump(mine.items, id, n, c); });
  Object.entries(S.tags).forEach(([k, v]) => { const s = sum.tags[k] || [0, 0]; const n = over(v[0], s[0]), c = over(v[1], s[1]); if (n || c) bump(mine.tags, k, n, c); });
  Object.entries(S.log).forEach(([d, L]) => {
    const s = sum.log[d] || { n: 0, c: 0, p: {} }; const p = {};
    Object.entries(L.p || {}).forEach(([k, v]) => { const sp = s.p[k] || [0, 0]; const n = over(v[0], sp[0]), c = over(v[1], sp[1]); if (n || c) p[k] = [n, c]; });
    const n = over(L.n, s.n), c = over(L.c, s.c); if (n || c || Object.keys(p).length) bumpLog(mine.log, d, { n, c, p });
  });
}
const myBucket = () => { if (!DEV) loadDev(); if (!S.by) ensureBy(); return S.by[DEV] || (S.by[DEV] = emptyBucket()); };
/* v12 までは本番形式の答え（mockLog）を最後の1回分だけ別に持っていた。v13 からは各回の記録（mocks の各要素）に log として持つ */
function attachMockLog(mocks, log) {
  const m = mocks.slice(); const k = m.length - 1;
  if (log && k >= 0 && !m[k].log) m[k] = Object.assign({}, m[k], { log });
  return m;
}
/* 2台の本番形式の記録を合わせる。同じ回（答えの記録を除いて同じ）は1つにして、答えの記録がある方を残す */
function mergeMocks(a, b, max) {
  const key = (x) => { const y = Object.assign({}, x); delete y.log; return JSON.stringify(y); };
  const out = []; const at = {};
  a.concat(b).forEach((x, i) => {
    const k = key(x);
    if (k in at) { if (!out[at[k]][0].log && x.log) out[at[k]][0] = x; return; }
    at[k] = out.length; out.push([x, i]);
  });
  return out.sort((p, q) => (p[0].date < q[0].date ? -1 : p[0].date > q[0].date ? 1 : p[1] - q[1])).map((p) => p[0]).slice(-max);
}
/* 別の端末で書き出した記録を、今の記録にまとめる。戻り値は画面に出す説明 */
function mergeState(d) {
  const before = Object.values(S.log).reduce((n, L) => n + L.n, 0);
  const incBy = d.by && typeof d.by === 'object' ? d.by : { old: totalsBucket(d) };
  Object.entries(incBy).forEach(([dev, b]) => { S.by[dev] = S.by[dev] ? maxBucket(S.by[dev], b) : maxBucket(emptyBucket(), b); });
  const sum = sumBuckets(S.by);
  // 復習の予定（s・due・last）は、最後に解いた日が新しい方を使う。同じ日なら復習の早い方
  const items = {};
  new Set(Object.keys(S.items).concat(Object.keys(d.items || {}), Object.keys(sum.items))).forEach((id) => {
    const a = S.items[id], b = (d.items || {})[id];
    let r = a && b ? (b.last > a.last || (b.last === a.last && b.due < a.due) ? b : a) : (a || b);
    r = Object.assign({}, r || {}); const s = sum.items[id];
    if (s) { r.n = s[0]; r.c = s[1]; }
    if (r.n) items[id] = r;
  });
  S.items = items; S.log = sum.log; S.tags = sum.tags;
  Object.entries(d.seen || {}).forEach(([t, day]) => { if (!S.seen[t] || day < S.seen[t]) S.seen[t] = day; });
  const union = (a, b, max) => { const seen = new Set(); return (a || []).concat(b || []).filter((x) => { const k = JSON.stringify(x); if (seen.has(k)) return false; seen.add(k); return true; })
    .map((x, i) => [x, i]).sort((p, q) => (p[0].date < q[0].date ? -1 : p[0].date > q[0].date ? 1 : p[1] - q[1])).map((p) => p[0]).slice(-max); };
  S.timed = union(S.timed, d.timed, 50); S.mocks = mergeMocks(S.mocks || [], attachMockLog(d.mocks || [], d.mockLog), MOCK_KEEP);
  let note = '';
  if (d.mock && d.mock.ids && (!S.mock || d.mock.sec > S.mock.sec)) { note = S.mock ? '途中の本番形式は、進んでいる方（読み込んだファイル）を残しました。' : '読み込んだファイルの途中の本番形式を「続きから」で解けます。'; S.mock = d.mock; mockSheet = false; }
  const after = Object.values(S.log).reduce((n, L) => n + L.n, 0);
  return '記録をまとめました。解いた問題（のべ）：' + before + '問 → ' + after + '問。' + note;
}

/* 間隔反復：間違えた問題は 翌日→3日後→7日後（間違えた日から数えて）に戻る。正解した問題は間隔を広げる */
function record(id, ok, part, tag) {
  const t = today();
  const r = S.items[id] || { n: 0, c: 0 };
  const isNew = r.n === 0;
  r.n++; if (ok) r.c++;
  if (!ok) { r.s = 0; r.due = addDays(t, 1); }
  else if (isNew) { r.s = 9; r.due = addDays(t, 14); }
  else if (r.s === 0) { r.s = 1; r.due = addDays(t, 2); }
  else if (r.s === 1) { r.s = 2; r.due = addDays(t, 4); }
  else { r.s = Math.max(r.s, 3) === 9 ? 9 : 3; r.due = addDays(t, r.s === 9 ? 30 : 21); }
  r.last = t;
  S.items[id] = r;
  const L = S.log[t] || (S.log[t] = { n: 0, c: 0, p: {} });
  L.n++; if (ok) L.c++;
  const pp = L.p[part] || (L.p[part] = [0, 0]); pp[0]++; if (ok) pp[1]++;
  if (tag) { const g = S.tags[tag] || (S.tags[tag] = [0, 0]); g[0]++; if (ok) g[1]++; }
  const B = myBucket(); const k = ok ? 1 : 0; // この端末の欄にも足す
  bump(B.items, id, 1, k); bumpLog(B.log, t, { n: 1, c: k, p: { [part]: [1, k] } }); if (tag) bump(B.tags, tag, 1, k);
  saveState();
}
const isDue = (id) => { const r = S.items[id]; return !!(r && r.due && r.due <= today()); };
const isWeakId = (id) => { const q = DB.byId[id]; return !!q && !!(q.course || (q.set && DB.byId[q.set].course)); };
const dueCount = () => Object.keys(S.items).filter((id) => isDue(id) && !isWeakId(id)).length; // 弱点集中コースの問題は復習に出さないので数えない
const isSeen = (id) => !!S.items[id];
const setDue = (set) => set.qs.some((q) => isDue(q.id));
const setSeen = (set) => set.qs.some((q) => isSeen(q.id));
function tagWeight(tag) {
  const g = S.tags[tag] || [0, 0]; const cat = tag.split('/')[0];
  let cn = 0, cc = 0; Object.keys(S.tags).forEach((k) => { if (k.split('/')[0] === cat) { cn += S.tags[k][0]; cc += S.tags[k][1]; } });
  const err = (g[0] - g[1] + 1) / (g[0] + 3); const cerr = (cn - cc + 1) / (cn + 3);
  return 0.3 + err * 1.5 + cerr * 1.5;
}

/* ---------- 出題の選び方 ---------- */
function pickP5(n, filter) {
  const pool = DB.p5.filter(filter || (() => true));
  let out = shuffle(pool.filter((q) => isDue(q.id))).slice(0, n);
  if (out.length < n) out = out.concat(weightedSample(pool.filter((q) => !isSeen(q.id)), n - out.length, (q) => tagWeight(q.tag)));
  if (out.length < n) {
    const rest = pool.filter((q) => !out.includes(q)).sort((a, b) => (S.items[a.id].due < S.items[b.id].due ? -1 : 1));
    out = out.concat(rest.slice(0, n - out.length));
  }
  return out.map((q) => q.id);
}
/* 本番形式用に取っておくセット：まだ解いていない本番の長さの Part 7 と、本番形式2回分（8セット）までのまだ解いていない Part 6。
   ふだんの練習（今日のメニュー・長文の「解く」ボタン）では選ばない */
const MOCK_KEEP_P6 = 8;
function mockReserve() {
  const keep = new Set(DB.sets.filter((s) => s.type === 'p7' && s.full && !setSeen(s)).map((s) => s.id));
  DB.sets.filter((s) => s.type === 'p6' && !setSeen(s)).slice(0, MOCK_KEEP_P6).forEach((s) => keep.add(s.id));
  return keep;
}
function pickSets(list, n, filter) {
  const keep = list === DB.sets ? mockReserve() : new Set();
  const pool = list.filter(filter || (() => true)).filter((s) => !keep.has(s.id));
  let out = shuffle(pool.filter(setDue)).slice(0, n);
  if (out.length < n) out = out.concat(shuffle(pool.filter((s) => !setSeen(s))).slice(0, n - out.length));
  if (out.length < n) out = out.concat(shuffle(pool.filter((s) => !out.includes(s))).slice(0, n - out.length));
  return out.map((s) => s.id);
}
function pickP2(n) {
  let out = shuffle(DB.p2.filter((q) => isDue(q.id))).slice(0, n);
  if (out.length < n) out = out.concat(shuffle(DB.p2.filter((q) => !isSeen(q.id))).slice(0, n - out.length));
  if (out.length < n) out = out.concat(shuffle(DB.p2.filter((q) => !out.includes(q))).slice(0, n - out.length));
  return out.map((q) => q.id);
}
const unitOf = (id) => { const x = DB.byId[id]; return { type: x.kind === 'p5' ? 'p5' : x.kind === 'p2' ? 'p2' : 'set', id }; };
const unitMinutes = (id) => { const x = DB.byId[id]; return x.kind === 'p5' ? 0.5 : x.kind === 'p2' ? 0.6 : x.kind === 'p3' ? 3 : 1.5 + x.qs.length * 1.2; };

/* 今日のメニュー：アプリに使う 30 分ほど（Part 5 と長文。リスニングは別のアプリで練習するので入れない）。復習を先に入れ、新しい Part 5 は苦手な項目を多めに */
function buildMenu() {
  const dueP5 = DB.p5.filter((q) => isDue(q.id)).length;
  const p5n = Math.min(30, Math.max(20, dueP5));
  const blocks = [
    { k: 'p5', title: 'Part 5 短文穴埋め', ids: pickP5(p5n) },
    { k: 'rd', title: 'Part 6・7 長文', ids: pickSets(DB.sets, 1, (s) => s.type === 'p6').concat(pickSets(DB.sets, 2, (s) => s.type === 'p7')) },
  ];
  blocks.forEach((b) => { b.done = 0; });
  S.menu = { date: today(), blocks };
  saveState();
}

/* ---------- 音声読み上げ ---------- */
const TTS = { voices: [], supported: 'speechSynthesis' in window, token: 0 };
function loadVoices() {
  if (!TTS.supported) return;
  const all = speechSynthesis.getVoices().filter((v) => /^en([-_]|$)/i.test(v.lang));
  const rank = (v) => (/en[-_]US/i.test(v.lang) ? 0 : /en[-_]GB/i.test(v.lang) ? 1 : /en[-_](AU|CA)/i.test(v.lang) ? 2 : 3) - (v.localService ? 0.5 : 0);
  TTS.voices = all.sort((a, b) => rank(a) - rank(b));
}
if (TTS.supported) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }
const hasVoice = () => TTS.supported && TTS.voices.length > 0;
function voiceFor(i) {
  const v = TTS.voices; if (!v.length) return null;
  // 話者ごとに別の声（できれば別の国の英語）を割り当てる
  const distinct = []; const langs = new Set();
  v.forEach((x) => { if (!langs.has(x.lang)) { langs.add(x.lang); distinct.push(x); } });
  v.forEach((x) => { if (!distinct.includes(x)) distinct.push(x); });
  return distinct[i % distinct.length];
}
function speakSeq(parts, onDone) {
  if (!hasVoice()) return false;
  speechSynthesis.cancel();
  const token = ++TTS.token; let i = 0;
  const next = () => {
    if (token !== TTS.token) return;
    if (i >= parts.length) { if (onDone) onDone(); return; }
    const p = parts[i++]; const u = new SpeechSynthesisUtterance(p.text);
    const v = voiceFor(p.v || 0); if (v) { u.voice = v; u.lang = v.lang; } else u.lang = 'en-US';
    u.rate = S.settings.rate || 0.95;
    u.onend = () => setTimeout(next, p.pause || 450);
    u.onerror = () => setTimeout(next, 100);
    speechSynthesis.speak(u);
  };
  next();
  return true;
}
function stopSpeech() { TTS.token++; if (TTS.supported) try { speechSynthesis.cancel(); } catch (e) { /* noop */ } }

/* ---------- 解説の表示（用語は初めて出たときに説明） ---------- */
function renderEx(text, noGloss) {
  const terms = [];
  let html = esc(text).replace(/【([^】]+)】/g, (m, t) => { if (!terms.includes(t)) terms.push(t); return '<b class="term">' + t + '</b>'; });
  html = '<div class="ex">' + html + '</div>';
  if (!noGloss) terms.forEach((t) => {
    if (!S.seen[t] && GLOSS[t]) {
      html += '<div class="gl"><b>新しい用語：' + esc(t) + '</b><br>' + esc(GLOSS[t][0]) + '<br><span class="muted">たとえ：' + esc(GLOSS[t][1]) + '</span></div>';
      S.seen[t] = today();
    }
  });
  return html;
}

/* ---------- 画面：共通 ---------- */
let SES = null; let timerId = null;
function clearTimer() { if (timerId) { clearInterval(timerId); timerId = null; } }
function setTab(name) { document.querySelectorAll('.tabs a').forEach((a) => a.classList.toggle('on', a.dataset.tab === name)); }
function view(html) { $('#view').innerHTML = (DEMO ? '<div class="demo">デモデータを表示しています（スクリーンショット用。保存されません）</div>' : '') + html; window.scrollTo(0, 0); }
function updateCountdown() {
  const d = daysBetween(today(), EXAM_DATE);
  $('#ver').textContent = 'v' + APP_VERSION;
  $('#countdown').textContent = d > 0 ? '本番 ' + (+EXAM_DATE.slice(5, 7)) + '/' + (+EXAM_DATE.slice(8)) + ' まであと ' + d + ' 日' : d === 0 ? '本番当日！' : '本番おつかれさま';
}

function route() {
  clearTimer(); stopSpeech();
  const h = (location.hash || '#menu').slice(1);
  if (h === 'run' && SES) { setTab(SES.tab); return renderUnit(); }
  SES = null;
  if (h === 'mock') { setTab('reading'); return S.mock ? (mockSheet ? renderMockSheet() : renderMock()) : renderReadingHome(); }
  if (h === 'mockresult' || h.startsWith('mockresult/')) { setTab('reading'); return renderMockResult(h.split('/')[1]); }
  const [page, sub] = h.split('/');
  const pages = { menu: renderMenu, weak: renderWeak, p5: renderP5Home, reading: renderReadingHome, listening: renderListeningHome, stats: renderStats, glossary: renderGlossary };
  setTab(page === 'weak' ? 'menu' : page in pages && page !== 'glossary' ? page : page === 'glossary' ? 'stats' : 'menu');
  if (sub === 'run') { // 直接開始（スクリーンショット・ショートカット用）
    if (page === 'p5') return startSession('Part 5 練習', pickP5(10).map(unitOf), { tab: 'p5' });
    if (page === 'reading') return startSession('長文', pickSets(DB.sets, 1, (s) => s.type === 'p7').map(unitOf), { tab: 'reading' });
    if (page === 'listening') return startSession('リスニング', pickP2(10).map(unitOf), { tab: 'listening' });
  }
  (pages[page] || renderMenu)();
}

/* ---------- 今日のメニュー ---------- */
function renderMenu() {
  if (!S.menu || S.menu.date !== today()) buildMenu();
  if (S.menu.blocks.some((b) => b.k === 'ls')) { S.menu.blocks = S.menu.blocks.filter((b) => b.k !== 'ls'); saveState(); } // v3 までに作ったメニューからリスニングを外す
  const m = S.menu;
  const dueTotal = dueCount();
  let totalMin = 0, doneMin = 0;
  const blocks = m.blocks.map((b, i) => {
    const mins = b.ids.reduce((s, id) => s + unitMinutes(id), 0); totalMin += mins;
    doneMin += b.ids.slice(0, b.done).reduce((s, id) => s + unitMinutes(id), 0);
    const nq = b.ids.reduce((s, id) => s + (DB.byId[id].qs ? DB.byId[id].qs.length : 1), 0);
    const nReview = b.ids.filter((id) => (DB.byId[id].qs ? setDue(DB.byId[id]) : isDue(id))).length;
    const finished = b.done >= b.ids.length;
    return '<div class="card block"><div><div class="title">' + esc(b.title) + '</div><div class="muted">' + nq + '問・約' + Math.round(mins) + '分' + (nReview ? '・復習 ' + nReview : '') + '</div></div>' +
      '<button class="btn' + (finished ? ' sub' : '') + '" data-block="' + i + '">' + (finished ? 'もう一度' : b.done ? '続きから' : '始める') + '</button>' +
      '<div class="bar"><i style="width:' + Math.round((b.done / b.ids.length) * 100) + '%"></i></div></div>';
  }).join('');
  const t = S.log[today()];
  view('<h1>今日のメニュー</h1>' +
    '<p class="muted">学習2時間のうち、このアプリで解く分（約' + Math.round(totalMin) + '分）。復習 ' + dueTotal + ' 問を先に入れ、新しい問題は苦手な項目を多めに選んでいます。</p>' +
    '<a class="card block" href="#weak" style="display:block;text-decoration:none;color:inherit"><div class="title">弱点集中コース</div><div class="muted">TEST 2 で落とした型だけを解く（Part 5 は1問20秒）。すきま時間向け</div></a>' +
    blocks +
    '<div class="card"><div class="spread"><span>今日解いた問題</span><b>' + (t ? t.n + '問・正答率 ' + pct(t.c, t.n) : '0問') + '</b></div>' +
    '<div class="bar" style="margin-top:8px"><i style="width:' + Math.min(100, Math.round((doneMin / Math.max(1, totalMin)) * 100)) + '%"></i></div></div>' +
    '<button class="btn sub wide" id="remake">メニューを作り直す</button>' +
    '<h2>まとめて解く</h2>' + mockCardHtml());
  bindMockCard();
  document.querySelectorAll('[data-block]').forEach((btn) => btn.onclick = () => {
    const i = +btn.dataset.block; const b = S.menu.blocks[i];
    if (b.done >= b.ids.length) b.done = 0;
    startSession(b.title, b.ids.map(unitOf), { tab: 'menu', menuBlock: i, start: b.done });
  });
  $('#remake').onclick = () => { if (confirm('今日のメニューを作り直しますか？（進み具合はリセットされます）')) { buildMenu(); renderMenu(); } };
}

/* ---------- 弱点集中コース ----------
   TEST 2 の弱点（①品詞と文の骨格 ②時制・態・前置詞と接続詞 ③Part 6 の時制・態・数 ④Part 7 で2つの文書を突き合わせない）だけを練習する。
   まだ解いていない問題と、前回まちがえた問題を先に出す */
const WEAK_COURSES = [
  { k: 'w1', title: '① 品詞と文の骨格', note: '主語と動詞を先に探してから選ぶ', kind: 'p5' },
  { k: 'w2', title: '② 時制・態・前置詞か接続詞か', note: '時を表す語と、主語が「する側」か「される側」か', kind: 'p5' },
  { k: 'w3', title: '③ Part 6 時制・態・数', note: '空所の文だけでなく前後の文で時を決める', kind: 'rd' },
  { k: 'w4', title: '④ Part 7 2つの文書の突き合わせ', note: '本文と同じ単語の選択肢を疑い、もう1つの文書で確かめる', kind: 'rd' },
];
const WEAK_RULES = ['空所の後ろに主語＋動詞があれば接続詞、名詞だけなら前置詞', '動詞がもうあれば、空所は分詞（物が主語で「〜される」なら -ed）', '物が主語なら受動態を疑い、時は next / last / since などの語で決める', 'Part 7 は本文と同じ単語の選択肢ほど疑い、言い換えを選ぶ', '数字・日付・条件は、もう1つの文書と必ず突き合わせる'];
const weakItems = (k) => DB.weak.p5.filter((q) => q.course === k).concat(DB.weak.sets.filter((x) => x.course === k));
const weakQids = (x) => (x.qs ? x.qs.map((q) => q.id) : [x.id]);
const weakWrong = (x) => weakQids(x).some((id) => { const r = S.items[id]; return r && r.s === 0; });
function weakOrder(items) { // まだ解いていない → 前回まちがえた → そのほか（それぞれの中は並べ替え）
  const unseen = items.filter((x) => !weakQids(x).some(isSeen));
  const wrong = items.filter((x) => !unseen.includes(x) && weakWrong(x));
  return shuffle(unseen).concat(shuffle(wrong), shuffle(items.filter((x) => !unseen.includes(x) && !wrong.includes(x))));
}
function renderWeak() {
  const cards = WEAK_COURSES.map((c) => {
    const items = weakItems(c.k); const qids = items.flatMap(weakQids);
    const done = qids.filter((id) => isSeen(id)).length; const wrong = qids.filter((id) => S.items[id] && S.items[id].s === 0).length;
    const btns = c.kind === 'p5'
      ? '<button class="btn" data-w="' + c.k + '" data-timed="1">20秒で解く</button><button class="btn sub" data-w="' + c.k + '">時間なし</button>'
      : '<button class="btn" data-w="' + c.k + '">解く</button>';
    return '<div class="card"><div class="title"><b>' + esc(c.title) + '</b></div><p class="muted">' + esc(c.note) + '</p>' +
      '<p class="small muted">' + qids.length + '問中 ' + done + '問に挑戦済み' + (wrong ? '・前回まちがえた ' + wrong + '問' : '') + '</p>' +
      '<div class="row">' + btns + (wrong ? '<button class="btn sub" data-w="' + c.k + '" data-wrong="1">まちがえた問題だけ</button>' : '') + '</div></div>';
  }).join('');
  view('<h1>弱点集中コース</h1><div class="card"><b>解く前に見る5つのルール</b><ol class="small">' + WEAK_RULES.map((r) => '<li>' + esc(r) + '</li>').join('') + '</ol>' +
    '<p class="small muted">解説の最初の「ルール：」が、その問題で身につける一行です。まちがえた問題は、このページの「まちがえた問題だけ」で解き直せます（今日のメニューの復習には出ません）。</p></div>' + cards);
  document.querySelectorAll('[data-w]').forEach((b) => b.onclick = () => {
    const c = WEAK_COURSES.find((x) => x.k === b.dataset.w);
    let items = weakOrder(weakItems(c.k));
    if (b.dataset.wrong) items = items.filter(weakWrong);
    startSession('弱点' + c.title.slice(0, 1), items.map((x) => unitOf(x.id)), { tab: 'menu', timed: !!b.dataset.timed, back: '#weak' });
  });
}

/* ---------- Part 5 ---------- */
let p5Cat = 'all';
function renderP5Home() {
  const pool = DB.p5.filter((q) => p5Cat === 'all' || q.cat === p5Cat);
  const due = pool.filter((q) => isDue(q.id)).length; const seen = pool.filter((q) => isSeen(q.id)).length;
  const chips = ['all'].concat(Object.keys(CAT)).map((k) => '<button class="chip' + (p5Cat === k ? ' on' : '') + '" data-cat="' + k + '">' + (k === 'all' ? 'すべて' : CAT[k]) + '</button>').join('');
  const times = S.timed.slice(-5);
  view('<h1>Part 5 短文穴埋め</h1><div class="chips">' + chips + '</div>' +
    '<div class="card"><div class="muted">' + pool.length + '問中 ' + seen + '問に挑戦済み・今日の復習 ' + due + '問</div></div>' +
    '<div class="card"><div class="title"><b>ふつうの練習</b></div><p class="muted">1問ずつ解いて、すぐ解説を読みます。</p>' +
    '<div class="row"><button class="btn" data-n="10">10問</button><button class="btn" data-n="20">20問</button>' + (due ? '<button class="btn sub" id="dueOnly">復習だけ（' + due + '）</button>' : '') + '</div></div>' +
    '<div class="card"><div class="title"><b>時間計測モード（1問' + TIMED_SEC + '秒）</b></div><p class="muted">本番のペース（Part 5 を1問20秒以内）で解く練習。時間切れは不正解として記録します。</p>' +
    '<div class="row"><button class="btn" data-t="10">10問</button><button class="btn" data-t="30">30問（本番1回分）</button></div>' +
    (times.length ? '<p class="small muted">最近の記録：' + times.map((r) => r.date.slice(5) + ' ' + r.c + '/' + r.n + '（平均' + r.avg + '秒）').join('、') + '</p>' : '') + '</div>');
  document.querySelectorAll('[data-cat]').forEach((b) => b.onclick = () => { p5Cat = b.dataset.cat; renderP5Home(); });
  const f = (q) => p5Cat === 'all' || q.cat === p5Cat;
  document.querySelectorAll('[data-n]').forEach((b) => b.onclick = () => startSession('Part 5 練習', pickP5(+b.dataset.n, f).map(unitOf), { tab: 'p5' }));
  document.querySelectorAll('[data-t]').forEach((b) => b.onclick = () => startSession('Part 5 時間計測', pickP5(+b.dataset.t, f).map(unitOf), { tab: 'p5', timed: true }));
  const d = $('#dueOnly'); if (d) d.onclick = () => startSession('Part 5 復習', pool.filter((q) => isDue(q.id)).map((q) => unitOf(q.id)), { tab: 'p5' });
}

/* ---------- 長文 ---------- */
let rdFilter = 'all';
function renderReadingHome() {
  const rdOk = (s) => rdFilter === 'all' || (rdFilter === 'multi' ? s.ndocs > 1 : s.type === rdFilter);
  const list = DB.sets.filter(rdOk);
  const chips = [['all', 'すべて'], ['p6', 'Part 6'], ['p7', 'Part 7'], ['multi', '複数の文書']].map(([k, l]) => '<button class="chip' + (rdFilter === k ? ' on' : '') + '" data-f="' + k + '">' + l + '</button>').join('');
  const rows = list.map((s) => {
    const st = setDue(s) ? '<span class="tag due">復習</span>' : setSeen(s) ? '<span class="tag ok">済</span>' : '';
    return '<a href="javascript:void 0" data-set="' + s.id + '"><span class="tag">' + (s.type === 'p6' ? 'P6' : 'P7') + '</span>' + (s.ndocs > 1 ? '<span class="tag">文書' + s.ndocs + 'つ</span>' : '') + '<span class="tag">' + esc(s.genre) + '</span>' + st + '<br>' + esc(s.title) + ' <span class="muted">（' + s.qs.length + '問）</span></a>';
  }).join('');
  view('<h1>Part 6・7 長文</h1>' + mockCardHtml() + '<div class="chips">' + chips + '</div>' +
    '<div class="row" style="margin-bottom:12px"><button class="btn" id="rd1">おまかせ1セット</button><button class="btn sub" id="rd3">おまかせ3セット</button></div>' +
    '<div class="card list">' + rows + '</div>');
  bindMockCard();
  document.querySelectorAll('[data-f]').forEach((b) => b.onclick = () => { rdFilter = b.dataset.f; renderReadingHome(); });
  const f = rdOk;
  $('#rd1').onclick = () => startSession('長文', pickSets(DB.sets, 1, f).map(unitOf), { tab: 'reading' });
  $('#rd3').onclick = () => startSession('長文', pickSets(DB.sets, 3, f).map(unitOf), { tab: 'reading' });
  document.querySelectorAll('[data-set]').forEach((a) => a.onclick = () => startSession('長文', [unitOf(a.dataset.set)], { tab: 'reading' }));
}

/* ---------- リスニング ---------- */
function renderListeningHome() {
  const voiceMsg = !TTS.supported ? 'このブラウザは音声読み上げに対応していません。文字表示で解きます。'
    : hasVoice() ? '英語の声：' + TTS.voices.length + '種類（' + esc(voiceFor(0).name) + ' ほか）'
      : 'この端末に英語の声が見つかりません。文字表示で解きます（端末の設定で英語の音声を追加すると読み上げできます）。';
  const due = DB.p2.filter((q) => isDue(q.id)).length + DB.p3.filter(setDue).length;
  view('<h1>Part 2・3 リスニング</h1><div class="card"><div class="muted">' + voiceMsg + '</div>' +
    '<div class="row" style="margin-top:8px"><label>速さ <select id="rate">' + [0.8, 0.9, 0.95, 1, 1.1].map((r) => '<option' + (r === S.settings.rate ? ' selected' : '') + '>' + r + '</option>').join('') + '</select></label>' +
    '<label><input type="checkbox" id="showText"' + (S.settings.showText ? ' checked' : '') + '> 最初から文字を表示</label></div></div>' +
    '<div class="card"><b>Part 2 応答問題</b><p class="muted">問いかけに合う応答を (A)(B)(C) から選ぶ。全' + DB.p2.length + '問。</p><div class="row"><button class="btn" data-p2="10">10問</button><button class="btn sub" data-p2="20">20問</button></div></div>' +
    '<div class="card"><b>Part 3 会話問題</b><p class="muted">2〜3人の会話を聞いて3問に答える。全' + DB.p3.length + '会話。</p><div class="row"><button class="btn" data-p3="1">1会話</button><button class="btn sub" data-p3="3">3会話</button></div></div>' +
    (due ? '<p class="muted">今日の復習：' + due + '</p>' : ''));
  $('#rate').onchange = (e) => { S.settings.rate = +e.target.value; saveState(); };
  $('#showText').onchange = (e) => { S.settings.showText = e.target.checked; saveState(); };
  document.querySelectorAll('[data-p2]').forEach((b) => b.onclick = () => startSession('Part 2', pickP2(+b.dataset.p2).map(unitOf), { tab: 'listening' }));
  document.querySelectorAll('[data-p3]').forEach((b) => b.onclick = () => startSession('Part 3', pickSets(DB.p3, +b.dataset.p3).map(unitOf), { tab: 'listening' }));
}

/* ---------- セッション（出題の進行） ---------- */
function startSession(title, units, opts) {
  opts = opts || {};
  if (!units.length) { alert('出せる問題がありません。'); return; }
  SES = { title, units, i: opts.start || 0, ok: 0, n: 0, timed: !!opts.timed, times: [], log: [], tab: opts.tab || 'menu', menuBlock: opts.menuBlock, back: opts.back };
  history.replaceState(null, '', '#run');
  setTab(SES.tab);
  renderUnit();
}
function nextUnit() {
  clearTimer(); stopSpeech();
  SES.i++;
  if (SES.menuBlock != null && S.menu) { S.menu.blocks[SES.menuBlock].done = Math.max(S.menu.blocks[SES.menuBlock].done, SES.i); saveState(); }
  renderUnit();
}
function progHtml(label) { return '<div class="prog"><span>' + esc(SES.title) + '　' + (SES.i + 1) + ' / ' + SES.units.length + '</span><span>' + esc(label) + '</span></div>'; }
function renderUnit() {
  if (SES.i >= SES.units.length) return renderSummary();
  const u = SES.units[SES.i]; const x = DB.byId[u.id];
  if (!x) { SES.i++; return renderUnit(); }
  if (x.kind === 'p5') return renderP5(x);
  if (x.kind === 'p2') return renderP2(x);
  if (x.kind === 'rd') return renderSet(x);
  if (x.kind === 'p3') return renderP3(x);
}
function renderSummary() {
  let extra = '';
  if (SES.timed && SES.times.length) {
    const avg = Math.round((SES.times.reduce((a, b) => a + b, 0) / SES.times.length) * 10) / 10;
    S.timed.push({ date: today(), n: SES.n, c: SES.ok, avg }); S.timed = S.timed.slice(-50); saveState();
    extra = '<p>平均 ' + avg + ' 秒／問（目標 ' + TIMED_SEC + ' 秒）</p>';
  }
  const back = SES.back || (SES.menuBlock != null ? '#menu' : '#' + SES.tab);
  view('<h1>おつかれさま</h1><div class="card"><p><b>' + SES.n + '問中 ' + SES.ok + '問正解（' + pct(SES.ok, SES.n) + '）</b></p>' + extra +
    '<p class="muted">' + (SES.back === '#weak' ? '間違えた問題は、弱点集中コースの「まちがえた問題だけ」で解き直せます。' : '間違えた問題は 翌日・3日後・7日後 に復習として戻ってきます。') + '</p></div>' +
    (SES.log.length ? '<h2>解いた問題（タップで答えと訳）</h2>' + reviewListHtml(SES.log) : '') +
    '<a class="btn wide" href="' + back + '">もどる</a>');
}

/* リザルト画面：解いた問題の一覧。タップで答え・解説・日本語訳を開く（長文・会話は本文ごとにまとめる） */
function answerLines(q, e) {
  const yours = e.timeout ? '時間切れ' : e.chosen || '未回答';
  return '<p class="rv-a"><span class="tag ok">正解</span> ' + esc(q.ans) + '</p>' +
    (e.ok ? '' : '<p class="rv-a"><span class="tag due">あなた</span> ' + esc(yours) + '</p>');
}
function jaHtml(lines) { return '<div class="ja">' + lines.filter(Boolean).map((t) => '<p>' + esc(t) + '</p>').join('') + '</div>'; }
function reviewItemHtml(e, label, body) {
  return '<details class="rv item' + (e.flag ? ' flagged' : '') + '"><summary><span class="mk ' + (e.ok ? 'ok' : 'ng') + '">' + (e.ok ? '○' : '×') + '</span><span class="rv-q">' + label + '</span>' +
    (e.flag ? '<span class="rv-flag" title="見直しの印">★</span>' : '') + '</summary><div class="rv-body">' + body + '</div></details>';
}
function reviewListHtml(log) {
  const out = []; const groups = {};
  log.forEach((e) => {
    const q = DB.byId[e.id]; if (!q) return;
    if (q.kind === 'p5') {
      const filled = esc(q.s).replace('___', '<b class="fill">' + esc(q.ans) + '</b>');
      out.push(reviewItemHtml(e, esc(q.s).replace('___', '<span class="blank sm">&nbsp;</span>'),
        '<p class="stem">' + filled + '</p>' + answerLines(q, e) + renderEx(q.ex, true) + jaHtml(['訳：' + q.ja])));
    } else if (q.kind === 'p2') {
      out.push(reviewItemHtml(e, esc(q.s),
        '<p class="script"><b>問いかけ：</b>' + esc(q.s) + '</p>' + answerLines(q, e) +
        '<p class="small muted">そのほかの選択肢：' + q.o.slice(1).map(esc).join(' / ') + '</p>' + renderEx(q.ex, true) +
        jaHtml(['問いかけ：' + q.ja[0], '正解：' + q.ja[1]])));
    } else {
      const set = DB.byId[q.set];
      if (!groups[set.id]) { groups[set.id] = { set, items: [] }; out.push(groups[set.id]); }
      const k = set.qs.indexOf(q);
      groups[set.id].items.push({ k, html: reviewItemHtml(e, 'Q' + (k + 1) + '. ' + esc(q.q),
        answerLines(q, e) + renderEx(q.ex, true) + jaHtml(['設問：' + q.ja[0], '正解：' + q.ja[1]])) });
    }
  });
  // 続けて並ぶ1問ずつの項目（Part 5・Part 2）は1枚のカードにまとめる
  const merged = [];
  out.forEach((x) => { if (typeof x === 'string' && Array.isArray(merged[merged.length - 1])) merged[merged.length - 1].push(x); else merged.push(typeof x === 'string' ? [x] : x); });
  return merged.map((x) => {
    if (Array.isArray(x)) return '<div class="card rv-card">' + x.join('') + '</div>';
    const s = x.set;
    const en = s.kind === 'rd' ? passageHtml(s, s.qs.flatMap((q) => q.evs)) : esc(s.lines.map((l) => l[0] + ': ' + l[1]).join('\n'));
    const ja = s.kind === 'rd' ? esc(s.ja) : esc(s.lines.map((l, i) => l[0] + '：' + (s.jaLines[i] || '')).join('\n'));
    return '<div class="card rv-card"><p class="qhead">' + esc(s.kind === 'rd' ? (s.type === 'p6' ? 'Part 6' : 'Part 7') + '・' + s.title : 'Part 3・' + s.title) + '</p>' +
      '<details class="rv"><summary>' + (s.kind === 'rd' ? '本文' : '会話') + 'と日本語訳を見る</summary><div class="rv-body"><div class="passage">' + en + '</div><div class="ja passage">' + ja + '</div></div></details>' +
      x.items.sort((a, b) => a.k - b.k).map((it) => it.html).join('') + '</div>';
  }).join('');
}
function optButtons(opts, showText) {
  return '<div class="opts">' + opts.map((o, i) => '<button class="opt" data-i="' + i + '"><b>(' + LETTERS[i] + ')</b>' + (showText ? esc(o) : '') + '</button>').join('') + '</div>';
}
function markOpts(container, opts, chosen, ans, reveal) {
  container.querySelectorAll('.opt').forEach((b) => {
    const i = +b.dataset.i; b.disabled = true;
    if (reveal) b.innerHTML = '<b>(' + LETTERS[i] + ')</b>' + esc(opts[i]);
    if (opts[i] === ans) b.classList.add('ok'); else if (i === chosen) b.classList.add('ng');
  });
}
function verdictHtml(ok, ans, note) {
  return '<div class="verdict ' + (ok ? 'ok' : 'ng') + '">' + (ok ? '正解' : '不正解') + (note ? '（' + esc(note) + '）' : '') + (ok ? '' : '　正解：' + esc(ans)) + '</div>';
}

function renderP5(q) {
  const opts = shuffle(q.o); const t0 = Date.now();
  view(progHtml(CAT[q.cat] + '・' + q.tag.split('/')[1]) +
    (SES.timed ? '<div class="timer" id="timer"><i style="width:100%"></i></div>' : '') +
    '<div class="card"><p class="stem">' + esc(q.s).replace('___', '<span class="blank">&nbsp;</span>') + '</p></div>' +
    optButtons(opts, true) + '<div id="fb" class="fb"></div>');
  let answered = false;
  const answer = (i, timeout) => {
    if (answered) return; answered = true; clearTimer();
    const sec = Math.round((Date.now() - t0) / 100) / 10;
    const ok = !timeout && opts[i] === q.ans;
    if (SES.timed) SES.times.push(Math.min(sec, TIMED_SEC));
    SES.n++; if (ok) SES.ok++;
    record(q.id, ok, 'p5', q.tag);
    SES.log.push({ id: q.id, ok, chosen: i >= 0 ? opts[i] : '', timeout: !!timeout });
    markOpts($('#view'), opts, i, q.ans, false);
    $('#fb').innerHTML = '<div class="card">' + verdictHtml(ok, q.ans, timeout ? '時間切れ' : SES.timed ? sec + '秒' : '') + renderEx(q.ex) + (q.ja ? jaHtml(['訳：' + q.ja]) : '') + '</div><button class="btn wide" id="next">次へ</button>';
    saveState();
    $('#next').onclick = nextUnit;
  };
  document.querySelectorAll('.opt').forEach((b) => b.onclick = () => answer(+b.dataset.i, false));
  if (SES.timed) {
    timerId = setInterval(() => {
      const left = TIMED_SEC - (Date.now() - t0) / 1000; const el = $('#timer');
      if (!el) return clearTimer();
      el.firstChild.style.width = Math.max(0, (left / TIMED_SEC) * 100) + '%';
      el.classList.toggle('low', left < 5);
      if (left <= 0) answer(-1, true);
    }, 100);
  }
}

/* 根拠の文に印を付ける順番：同じ文は1回だけ、長い文から（短い根拠が長い根拠の一部のとき、先に短い方に印を付けると長い方が見つからなくなるため） */
const byLength = (marks) => [...new Set(marks)].sort((a, b) => b.length - a.length);
function passageHtml(set, marks) {
  let h = esc(set.text);
  byLength(marks).forEach((ev) => { const e = esc(ev); h = h.replace(e, '<mark>' + e + '</mark>'); });
  h = h.replace(/\((\d)\) ?_{3,}/g, '<span class="gap">($1) ______</span>');
  h = h.replace(/^(■.*)$/gm, '<span class="doc-h">$1</span>');
  h = h.replace(/^〔(文書\d／\d)〕(.*)$/gm, '<span class="doc-sep">$1　$2</span>');
  return h;
}
function renderSet(set) {
  renderQuestionSet(set, (marks) => '<div class="card passage" id="passage">' + passageHtml(set, marks) + '</div>',
    (set.type === 'p6' ? 'Part 6' : 'Part 7') + '・' + set.genre, 'rd', true);
}
function renderP3(set) {
  const script = () => set.lines.map((l) => l[0] + ': ' + l[1]).join('\n');
  const showText = !hasVoice() || S.settings.showText;
  const playParts = () => { const spk = {}; let k = 0; return set.lines.map((l) => { if (!(l[0] in spk)) spk[l[0]] = k++; return { text: l[1], v: spk[l[0]], pause: 800 }; }); }; // セリフの後 0.8秒（話者の交代が聞き取れる間）
  renderQuestionSet(set, (marks, done) => {
    let s = esc(script()); byLength(marks).forEach((ev) => { const e = esc(ev); s = s.replace(e, '<mark>' + e + '</mark>'); });
    return '<div class="card">' + (hasVoice() ? '<button class="btn play" id="play">▶ 会話を再生</button> ' : '<p class="muted">英語の声が無いため、会話を文字で表示しています。</p>') +
      (showText || done ? '<div class="script" style="margin-top:8px">' + s + '</div>' : '<p class="muted small">問題文を先に読んでから再生しましょう（本番と同じ）。スクリプトは全問に答えると表示されます。</p>') + '</div>';
  }, 'Part 3・会話', 'p3', false, () => { const p = $('#play'); if (p) p.onclick = () => speakSeq(playParts()); });
}
/* 長文・会話の共通部分：本文の下に設問をタブ（Q1・Q2…）で並べ、好きな順に切り替えて解ける。
   答えると根拠の文に色が付く。本文は描き直してもスクロール位置を保つ */
function renderQuestionSet(set, bodyFn, label, part, hl, afterRender) {
  const st = { cur: 0, answers: set.qs.map(() => null), opts: set.qs.map((q) => optOrder(q.o)) };
  const marks = () => set.qs.filter((q, i) => st.answers[i] && q.ev).flatMap((q) => q.evs);
  const allDone = () => st.answers.every(Boolean);
  view(progHtml(label) + '<div id="qbody"></div><div class="qtabs" id="qtabs" role="tablist"></div><div id="qarea"></div>');
  const drawBody = () => {
    const old = $('#passage'); const top = old ? old.scrollTop : 0;
    $('#qbody').innerHTML = bodyFn(marks(), allDone());
    const p = $('#passage'); if (p) p.scrollTop = top;
    if (afterRender) afterRender();
  };
  const drawQ = () => {
    $('#qtabs').innerHTML = set.qs.map((q, i) => {
      const a = st.answers[i];
      return '<button class="qtab' + (i === st.cur ? ' on' : '') + (a ? (a.ok ? ' ok' : ' ng') : '') + '" role="tab" aria-selected="' + (i === st.cur) + '" data-q="' + i + '">Q' + (i + 1) + (a ? (a.ok ? ' ○' : ' ×') : '') + '</button>';
    }).join('');
    const i = st.cur; const q = set.qs[i]; const a = st.answers[i];
    let html = '<div class="card"><p class="qhead">Q' + (i + 1) + '. ' + esc(q.q) + '</p>' + optButtons(st.opts[i], true);
    if (a) {
      if (!a.html) { a.html = renderEx(q.ex); saveState(); }
      html += verdictHtml(a.ok, q.ans) + a.html;
    }
    html += '</div>';
    const nextOpen = st.answers.findIndex((x, k) => !x && k !== i);
    if (allDone()) html += '<button class="btn wide" id="next">次へ</button>';
    else if (a && nextOpen >= 0) html += '<button class="btn sub wide" id="goNext">Q' + (nextOpen + 1) + ' へ</button>';
    $('#qarea').innerHTML = html;
    if (a) markOpts($('#qarea'), st.opts[i], st.opts[i].indexOf(a.chosen), q.ans, false);
    document.querySelectorAll('.qtab').forEach((b) => b.onclick = () => { st.cur = +b.dataset.q; drawQ(); });
    const n = $('#next'); if (n) n.onclick = nextUnit;
    const g = $('#goNext'); if (g) g.onclick = () => { st.cur = nextOpen; drawQ(); };
    if (a) return;
    $('#qarea').querySelectorAll('.opt').forEach((b) => b.onclick = () => {
      const chosen = st.opts[i][+b.dataset.i]; const ok = chosen === q.ans;
      SES.n++; if (ok) SES.ok++;
      record(q.id, ok, part, q.tag);
      SES.log.push({ id: q.id, ok, chosen });
      st.answers[i] = { ok, chosen };
      drawBody(); drawQ();
      const p = $('#passage'); const m = p && q.ev && [...p.querySelectorAll('mark')].find((x) => x.textContent === q.ev);
      if (m && hl) p.scrollTop = Math.max(0, m.offsetTop - p.offsetTop - 40);
    });
  };
  drawBody(); drawQ();
}

function renderP2(q) {
  const opts = shuffle(q.o);
  const voice = hasVoice(); const showText = !voice || S.settings.showText;
  // 本番に近い間：問いかけの後 1.5秒、記号（A など）と選択肢の間 0.4秒、各選択肢の後 1.3秒
  const parts = () => [{ text: q.s, v: 0, pause: 1500 }].concat(opts.flatMap((o, i) => [{ text: LETTERS[i] + '.', v: 1, pause: 400 }, { text: o, v: 1, pause: 1300 }]));
  view(progHtml('Part 2・応答') +
    '<div class="card">' + (voice ? '<button class="btn play" id="play">▶ 再生</button>' : '<p class="muted">英語の声が無いため文字で表示しています。</p>') +
    (showText ? '<p class="stem" style="margin-top:8px">' + esc(q.s) + '</p>' : '<p class="muted small">問いかけと (A)(B)(C) が読み上げられます。</p>') + '</div>' +
    optButtons(opts, showText) + '<div id="fb" class="fb"></div>');
  if (voice) { $('#play').onclick = () => speakSeq(parts()); speakSeq(parts()); }
  document.querySelectorAll('.opt').forEach((b) => b.onclick = () => {
    stopSpeech();
    const i = +b.dataset.i; const ok = opts[i] === q.ans;
    SES.n++; if (ok) SES.ok++;
    record(q.id, ok, 'p2', null);
    SES.log.push({ id: q.id, ok, chosen: opts[i] });
    markOpts($('#view'), opts, i, q.ans, true);
    $('#fb').innerHTML = '<div class="card">' + verdictHtml(ok, q.ans) + '<p class="script"><b>問いかけ：</b>' + esc(q.s) + '</p>' + renderEx(q.ex) + '</div><button class="btn wide" id="next">次へ</button>';
    saveState();
    $('#next').onclick = nextUnit;
  });
}

/* ---------- 本番形式（リーディング通し）：Part 5 30問 → Part 6 4セット16問 → Part 7 54問、75分 ----------
   途中では正誤を出さず、最後にまとめて採点する。前後の問題に自由に戻れ、見直しの印を付けられる。
   時間はこの画面を開いている間だけ進む（アプリを閉じる・ほかの画面に行くと止まり、続きから再開できる） */
const MOCK_SEC = 75 * 60;
const MOCK_KEEP = 30; // 本番形式の記録（答えも含む）を残す回数
const MOCK_PART = { p5: 'Part 5', p6: 'Part 6', p7: 'Part 7' };
const MOCK_PACE = { p5: 10, p6: 10, p7: 55 }; // 時間配分の目安（分）
let mockSheet = false; let mockLast = 0; let mockTicks = 0;
const mockPart = (q) => (q.kind === 'p5' ? 'p5' : DB.byId[q.set].type);
const mockNo = (i) => 101 + i;
const mockRemain = () => Math.max(0, MOCK_SEC - S.mock.sec);
function fmtTime(sec) { sec = Math.max(0, Math.ceil(sec)); return Math.floor(sec / 60) + ':' + String(sec % 60).padStart(2, '0'); }
function lastSeen(ids) { return ids.reduce((m, id) => { const r = S.items[id]; return r && r.last > m ? r.last : m; }, ''); }
/* まだ解いていないものを先に（順番はランダム）、そのあとは前に解いた日が古い順 */
function freshFirst(pool, idsOf) {
  return shuffle(pool).map((x) => ({ x, k: lastSeen(idsOf(x)) })).sort((a, b) => (a.k < b.k ? -1 : a.k > b.k ? 1 : 0)).map((e) => e.x);
}
function buildMock() {
  const qids = (set) => set.qs.map((q) => q.id);
  const p5 = freshFirst(DB.p5, (q) => [q.id]).slice(0, 30).map((q) => q.id);
  const p6 = freshFirst(DB.sets.filter((x) => x.type === 'p6'), qids).slice(0, 4);
  // Part 7：本番の長さのセット（full）を先に選ぶ。その中では まだ解いていない → 前に解いた日が古い 順
  const prefer = (pool) => { const f = freshFirst(pool, qids); return f.filter((x) => x.full).concat(f.filter((x) => !x.full)); };
  const count = (list) => list.reduce((n, x) => n + x.qs.length, 0);
  // 本番と同じく、2つの文書を2セット・3つの文書を3セット（計25問）
  const multi = prefer(DB.sets.filter((x) => x.ndocs === 2)).slice(0, 2).concat(prefer(DB.sets.filter((x) => x.ndocs === 3)).slice(0, 3));
  // 1つの文書は本番と同じく 2問×4・3問×3・4問×3（計29問）
  const singles = DB.sets.filter((x) => x.type === 'p7' && x.ndocs === 1);
  const p7 = [];
  // 文挿入の設問は本番では1回に2問。3問と4問のセットから、まだ解いていない文挿入のセットを1つずつ入れ、ほかは文挿入のないセットにする
  const hasIns = (x) => x.qs.some((q) => isPosOpts(q.o));
  [[2, 4], [3, 3], [4, 3]].forEach(([k, n]) => {
    const f = prefer(singles.filter((x) => x.qs.length === k));
    const ins = k > 2 ? f.find((x) => hasIns(x) && !lastSeen(qids(x))) : null;
    p7.push(...(ins ? [ins].concat(f.filter((x) => !hasIns(x)).slice(0, n - 1)) : f.slice(0, n)));
  });
  let n7 = count(p7) + count(multi);
  // セットが足りないときは、残りの1つの文書のセットで54問に近づける
  const rest = prefer(singles.filter((x) => !p7.includes(x)));
  rest.forEach((x) => { if (n7 + x.qs.length <= 54) { p7.push(x); n7 += x.qs.length; } });
  if (n7 === 53) { // 2問のセットを3問のセットに入れ替えて54問にそろえる
    const out = p7.findIndex((x) => x.qs.length === 2); const inn = rest.find((x) => x.qs.length === 3 && !p7.includes(x));
    if (out >= 0 && inn) p7.splice(out, 1, inn);
  }
  p7.sort((a, b) => a.qs.length - b.qs.length); // 設問の少ないセットから（2問→3問→4問）
  p7.push(...multi.sort((a, b) => a.ndocs - b.ndocs)); // 最後に2つの文書、3つの文書の順
  const ids = p5.concat(...p6.map(qids), ...p7.map(qids));
  const opts = {}; ids.forEach((id) => { opts[id] = optOrder(DB.byId[id].o); });
  S.mock = { date: today(), ids, opts, ans: {}, flag: {}, cur: 0, sec: 0, partSec: { p5: 0, p6: 0, p7: 0 } };
  mockSheet = false;
  saveState();
}
function mockCardHtml() {
  const M = S.mock;
  if (M) {
    return '<div class="card"><div class="title"><b>本番形式（リーディング通し）</b></div>' +
      '<p class="muted">途中です：No.' + mockNo(M.cur) + '・' + Object.keys(M.ans).length + ' / ' + M.ids.length + '問 解答・残り ' + fmtTime(MOCK_SEC - M.sec) + '</p>' +
      '<div class="row"><a class="btn" href="#mock">続きから</a><button class="btn sub" id="mockQuit">やめる</button></div></div>';
  }
  const last = (S.mocks || [])[S.mocks.length - 1];
  return '<div class="card"><div class="title"><b>本番形式（リーディング通し・75分）</b></div>' +
    '<p class="muted">Part 5 30問 → Part 6 16問 → Part 7 54問 の100問を、本番と同じ順番と制限時間で解きます。答え合わせは最後にまとめて。まだ解いていない問題から選びます。</p>' +
    '<div class="row"><button class="btn" id="mockStart">始める</button>' + (last && last.log ? '<a class="btn sub" href="#mockresult">前回の結果</a>' : '') + '</div>' +
    (last ? '<p class="small muted">前回（' + last.date.slice(5).replace('-', '/') + '）：' + last.c + ' / ' + last.n + '問（' + pct(last.c, last.n) + '）・' + fmtTime(last.sec) + '</p>' : '') +
    '</div>';
}
function bindMockCard() {
  const s = $('#mockStart');
  if (s) s.onclick = () => {
    if (!confirm('75分の本番形式を始めますか？\n途中でやめても続きから再開できます。アプリを閉じている間やほかの画面にいる間は、時間が止まります。')) return;
    buildMock(); location.hash = '#mock';
  };
  const q = $('#mockQuit');
  if (q) q.onclick = () => { if (confirm('途中の本番形式を消しますか？（答えた分も記録されません）')) { S.mock = null; saveState(); route(); } };
}
function mockBarHtml(label) {
  const M = S.mock; const answered = M.ids.filter((id) => M.ans[id] != null).length;
  return '<div class="mockbar"><span class="mtime" id="mtime">残り ' + fmtTime(mockRemain()) + '</span><span>' + esc(label) + '・<span id="mcount">' + answered + '</span> / ' + M.ids.length + '問</span></div>' +
    '<div class="timer' + (mockRemain() < 300 ? ' low' : '') + '" id="mtimer"><i style="width:' + (mockRemain() / MOCK_SEC) * 100 + '%"></i></div>';
}
function startMockTimer() {
  if (timerId) return;
  mockLast = Date.now();
  timerId = setInterval(mockTick, 1000);
}
function mockTick() {
  const M = S.mock; if (!M) return clearTimer();
  const now = Date.now(); let d = (now - mockLast) / 1000; mockLast = now;
  if (document.hidden) d = 0;
  d = Math.min(d, 2); // 端末が眠っていた時間は数えない
  M.sec += d;
  const part = mockPart(DB.byId[M.ids[M.cur]]); M.partSec[part] = (M.partSec[part] || 0) + d;
  const t = $('#mtime'); if (t) t.textContent = '残り ' + fmtTime(mockRemain());
  const bar = $('#mtimer'); if (bar) { bar.firstChild.style.width = (mockRemain() / MOCK_SEC) * 100 + '%'; bar.classList.toggle('low', mockRemain() < 300); }
  if (++mockTicks % 5 === 0) saveState();
  if (mockRemain() <= 0) finishMock(true);
}
function renderMock() {
  const M = S.mock;
  M.ids = M.ids.filter((id) => DB.byId[id]); // 問題データが変わって消えた問題は除く
  if (!M.ids.length) { S.mock = null; saveState(); return renderReadingHome(); }
  M.cur = Math.min(Math.max(0, M.cur), M.ids.length - 1);
  const id = M.ids[M.cur]; const q = DB.byId[id]; const part = mockPart(q);
  const opts = M.opts[id] || (M.opts[id] = optOrder(q.o));
  const optHtml = '<div class="opts">' + opts.map((o, k) => '<button class="opt' + (o === M.ans[id] ? ' sel' : '') + '" data-i="' + k + '"><b>(' + LETTERS[k] + ')</b>' + esc(o) + '</button>').join('') + '</div>';
  const old = $('#passage'); const oldSet = old && old.dataset.set; const top = old ? old.scrollTop : 0;
  let body;
  if (q.kind === 'p5') {
    body = '<div class="card"><p class="qhead">No.' + mockNo(M.cur) + '</p><p class="stem">' + esc(q.s).replace('___', '<span class="blank">&nbsp;</span>') + '</p></div>' + optHtml;
  } else {
    const set = DB.byId[q.set];
    const tabs = set.qs.map((x) => {
      const k = M.ids.indexOf(x.id); if (k < 0) return '';
      return '<button class="qtab' + (k === M.cur ? ' on' : '') + (M.ans[x.id] != null ? ' done' : '') + '" data-go="' + k + '">' + mockNo(k) + (M.flag[x.id] ? ' ★' : '') + '</button>';
    }).join('');
    body = '<div class="card passage" id="passage" data-set="' + set.id + '">' + passageHtml(set, []) + '</div><div class="qtabs">' + tabs + '</div>' +
      '<div class="card"><p class="qhead">No.' + mockNo(M.cur) + '. ' + esc(q.q) + '</p>' + optHtml + '</div>';
  }
  const last = M.cur === M.ids.length - 1;
  view(mockBarHtml(MOCK_PART[part]) + body +
    '<div class="mnav"><button class="btn sub" id="mprev"' + (M.cur === 0 ? ' disabled' : '') + '>← 前</button>' +
    '<button class="btn sub" id="mflag">' + (M.flag[id] ? '★ 見直し' : '☆ 見直し') + '</button>' +
    '<button class="btn" id="mnext">' + (last ? '一覧へ' : '次 →') + '</button></div>' +
    '<button class="btn sub wide" id="msheet" style="margin-top:8px">解答の一覧・採点</button>');
  const p = $('#passage'); if (p && p.dataset.set === oldSet) p.scrollTop = top;
  $('#view').querySelectorAll('.opt').forEach((b) => b.onclick = () => {
    M.ans[id] = opts[+b.dataset.i];
    $('#view').querySelectorAll('.opt').forEach((x) => x.classList.toggle('sel', x === b));
    const tab = $('#view').querySelector('.qtab.on'); if (tab) tab.classList.add('done');
    $('#mcount').textContent = M.ids.filter((x) => M.ans[x] != null).length;
    saveState();
  });
  const go = (k) => { M.cur = k; saveState(); renderMock(); };
  document.querySelectorAll('[data-go]').forEach((b) => b.onclick = () => go(+b.dataset.go));
  $('#mprev').onclick = () => go(M.cur - 1);
  $('#mnext').onclick = () => { if (last) { mockSheet = true; renderMockSheet(); } else go(M.cur + 1); };
  $('#mflag').onclick = () => { // 描き直さずにその場で切り替える（描き直すと画面が一番上に戻るため）
    if (M.flag[id]) delete M.flag[id]; else M.flag[id] = 1;
    $('#mflag').textContent = M.flag[id] ? '★ 見直し' : '☆ 見直し';
    const tab = $('#view').querySelector('.qtab.on'); if (tab) tab.textContent = mockNo(M.cur) + (M.flag[id] ? ' ★' : '');
    saveState();
  };
  $('#msheet').onclick = () => { mockSheet = true; renderMockSheet(); };
  startMockTimer();
}
function renderMockSheet() {
  const M = S.mock;
  const groups = {};
  M.ids.forEach((id, i) => {
    const part = mockPart(DB.byId[id]);
    (groups[part] || (groups[part] = [])).push('<button class="cell' + (M.ans[id] != null ? ' done' : '') + (M.flag[id] ? ' flag' : '') + (i === M.cur ? ' cur' : '') + '" data-go="' + i + '">' + mockNo(i) + '</button>');
  });
  const blank = M.ids.filter((id) => M.ans[id] == null).length; const flags = Object.keys(M.flag).length;
  view(mockBarHtml('一覧') + '<h1>解答の一覧</h1>' +
    '<p class="muted small"><span class="legend done"></span>答えた問題　<span class="legend"></span>まだ　★ 見直しの印。番号をタップするとその問題へ。</p>' +
    Object.keys(MOCK_PART).filter((k) => groups[k]).map((k) => '<h2>' + MOCK_PART[k] + '</h2><div class="sheet">' + groups[k].join('') + '</div>').join('') +
    '<p class="muted" style="margin-top:16px">未回答 ' + blank + '問・見直しの印 ' + flags + '問</p>' +
    '<div class="row"><button class="btn sub" id="mback">問題にもどる</button><button class="btn" id="mfinish">採点する</button></div>');
  document.querySelectorAll('[data-go]').forEach((b) => b.onclick = () => { M.cur = +b.dataset.go; mockSheet = false; saveState(); renderMock(); });
  $('#mback').onclick = () => { mockSheet = false; renderMock(); };
  $('#mfinish').onclick = () => { if (confirm(blank ? '未回答が ' + blank + '問あります。採点して終わりにしますか？' : '採点して終わりにしますか？')) finishMock(false); };
  startMockTimer();
}
function finishMock(timeUp) {
  clearTimer();
  const M = S.mock; if (!M) return;
  const parts = { p5: [0, 0], p6: [0, 0], p7: [0, 0] }; const log = []; let c = 0, blank = 0;
  M.ids.forEach((id) => {
    const q = DB.byId[id]; const part = mockPart(q); const chosen = M.ans[id]; const ok = chosen === q.ans;
    parts[part][0]++; if (ok) { parts[part][1]++; c++; }
    if (chosen == null) blank++; // 未回答は記録しない（まだ解いていない問題として、次の本番形式でまた出る）
    else record(id, ok, q.kind === 'p5' ? 'p5' : 'rd', q.tag);
    const e = { id, ok, chosen: chosen == null ? '' : chosen }; if (M.flag[id]) e.flag = 1; // 解いている最中に付けた見直しの印
    log.push(e);
  });
  const partSec = {}; Object.keys(parts).forEach((k) => { partSec[k] = Math.round(M.partSec[k] || 0); });
  S.mocks = (S.mocks || []).concat([{ date: today(), n: M.ids.length, c, parts, sec: Math.round(M.sec), partSec, blank, timeUp: !!timeUp, log }]).slice(-MOCK_KEEP);
  S.mock = null; mockSheet = false;
  saveState();
  if (timeUp) alert('時間です。ここまでの答えで採点します。');
  history.replaceState(null, '', '#mockresult');
  route();
}
/* k：S.mocks の何番目の回か（省くと最新の回） */
function renderMockResult(k) {
  const ms = S.mocks || []; const i = k == null || k === '' ? ms.length - 1 : +k;
  const r = ms[i];
  if (!r) return renderReadingHome();
  const rows = Object.keys(MOCK_PART).map((k) => {
    const [n, c] = r.parts[k]; const m = Math.round((r.partSec[k] || 0) / 60);
    return '<tr><td>' + MOCK_PART[k] + '</td><td class="r">' + c + ' / ' + n + '（' + pct(c, n) + '）</td><td class="r">' + m + '分 <span class="muted small">目安 ' + MOCK_PACE[k] + '分</span></td></tr>';
  }).join('');
  const p5avg = r.parts.p5[0] ? Math.round(r.partSec.p5 / r.parts.p5[0]) : 0;
  view('<h1>本番形式の結果</h1>' + (i < ms.length - 1 ? '<p class="muted">' + mockDate(r) + ' に解いた回</p>' : '') + '<div class="card"><p><b>' + r.n + '問中 ' + r.c + '問正解（' + pct(r.c, r.n) + '）</b></p>' +
    '<p class="muted">かかった時間 ' + fmtTime(r.sec) + ' / 75:00' + (r.timeUp ? '（時間切れ）' : '') + (r.blank ? '・未回答 ' + r.blank + '問' : '') + '</p>' +
    '<table class="weak">' + rows + '</table>' +
    (p5avg ? '<p class="small muted">Part 5 は1問あたり平均 ' + p5avg + '秒（目安 20秒）。時間はその問題を開いていた長さで数えています。</p>' : '') +
    '<p class="small muted">答えた問題は、ふだんの練習と同じく、間違えたものが翌日から復習に戻ってきます。未回答の問題は記録していません。</p></div>' +
    mockReviewHtml(r.log) +
    mockHistoryHtml(i) +
    '<a class="btn wide" href="#reading">もどる</a>');
  const fb = $('#onlyFlag');
  if (fb) fb.onclick = () => { const on = $('#mockrv').classList.toggle('only-flag'); fb.textContent = on ? 'すべての問題を表示' : '★ の問題だけ表示'; };
}
function mockReviewHtml(log) {
  if (!log) return '<p class="muted small">この回は答えの記録がありません（v12 までは最後の1回分だけ残していました）。</p>';
  const fl = log.filter((e) => e.flag); const fc = fl.filter((e) => e.ok).length;
  const head = fl.length
    ? '<div class="card"><p>★ 見直しの印を付けた問題：' + fl.length + '問（正解 ' + fc + '問・' + pct(fc, fl.length) + '）</p><button class="btn sub" id="onlyFlag">★ の問題だけ表示</button></div>'
    : '';
  return '<h2>解いた問題（タップで答えと訳）</h2>' + head + '<div id="mockrv">' + reviewListHtml(log) + '</div>';
}
const mockDate = (r) => r.date.slice(5).replace('-', '/');
/* 本番形式の記録の一覧。答えの記録がある回はタップでその回の結果と答えを開く。cur：今開いている回 */
function mockHistoryHtml(cur) {
  const ms = S.mocks || []; if (!ms.length) return '';
  const row = (r, i) => {
    const inner = '<div class="spread"><span>' + mockDate(r) + (i === cur ? '（表示中）' : '') + '</span><b>' + r.c + ' / ' + r.n + '（' + pct(r.c, r.n) + '）・' + fmtTime(r.sec) + (r.log && i !== cur ? ' ›' : '') + '</b></div>' +
      '<div class="small muted">' + Object.keys(MOCK_PART).map((k) => MOCK_PART[k] + ' ' + pct(r.parts[k][1], r.parts[k][0])).join('　') + '</div>';
    return r.log && i !== cur ? '<a class="mock-row link" href="#mockresult/' + i + '">' + inner + '</a>' : '<div class="mock-row' + (i === cur ? ' cur' : '') + '">' + inner + '</div>';
  };
  const rows = ms.map((r, i) => row(r, i)).reverse();
  const more = rows.length > 5 ? '<details class="mock-more"><summary class="small muted">それより前の ' + (rows.length - 5) + '回</summary>' + rows.slice(5).join('') + '</details>' : '';
  return '<h2>本番形式の記録（タップで答えを見返す）</h2><div class="card">' + rows.slice(0, 5).join('') + more + '</div>';
}
document.addEventListener('visibilitychange', () => { if (document.hidden && S.mock) saveState(); });

/* ---------- 記録 ---------- */
function renderStats() {
  const days = []; for (let i = 13; i >= 0; i--) days.push(addDays(today(), -i));
  const max = Math.max(10, ...days.map((d) => (S.log[d] ? S.log[d].n : 0)));
  const chart = days.map((d) => {
    const L = S.log[d]; const n = L ? L.n : 0;
    return '<div class="col"><span class="n">' + (n || '') + '</span><div class="b" style="height:' + Math.round((n / max) * 100) + '%"></div><span class="a">' + (n ? pct(L.c, L.n) : '') + '</span><span class="d">' + (+d.slice(8)) + '</span></div>';
  }).join('');
  let N = 0, C = 0; const byPart = {};
  Object.values(S.log).forEach((L) => { N += L.n; C += L.c; Object.entries(L.p || {}).forEach(([k, v]) => { const b = byPart[k] || (byPart[k] = [0, 0]); b[0] += v[0]; b[1] += v[1]; }); });
  const t = S.log[today()] || { n: 0, c: 0 };
  const weak = Object.entries(S.tags).filter(([, g]) => g[0] >= 2)
    .map(([k, g]) => ({ k, n: g[0], c: g[1], r: g[1] / g[0] }))
    .sort((a, b) => a.r - b.r || b.n - a.n).slice(0, 5);
  const weakRows = weak.length ? '<table class="weak">' + weak.map((w, i) => {
    const [cat, sub] = w.k.split('/');
    return '<tr><td>' + (i + 1) + '. ' + esc(sub) + ' <span class="muted small">' + (CAT[cat] || '長文') + '</span></td><td class="r">' + pct(w.c, w.n) + '（' + w.n + '問）</td><td class="r"><button class="chip" data-tag="' + esc(w.k) + '">練習</button></td></tr>';
  }).join('') + '</table>' : '<p class="muted">各項目を2問以上解くと表示されます。</p>';
  const partRows = Object.keys(PART_NAME).filter((k) => byPart[k]).map((k) => '<div class="spread"><span>' + PART_NAME[k] + '</span><span>' + byPart[k][0] + '問・' + pct(byPart[k][1], byPart[k][0]) + '</span></div>').join('') || '<p class="muted">まだ記録がありません。</p>';
  const dueTotal = dueCount();
  view('<h1>記録</h1>' +
    '<div class="card stat-grid"><div class="stat"><div class="v">' + t.n + '</div><div class="k">今日の問題数</div></div><div class="stat"><div class="v">' + pct(t.c, t.n) + '</div><div class="k">今日の正答率</div></div><div class="stat"><div class="v">' + dueTotal + '</div><div class="k">今日の復習</div></div></div>' +
    '<h2>日ごとの問題数と正答率（14日）</h2><div class="card"><div class="chart">' + chart + '</div></div>' +
    '<h2>苦手な文法の項目トップ5</h2><div class="card">' + weakRows + '</div>' +
    '<h2>パート別（累計 ' + N + '問・' + pct(C, N) + '）</h2><div class="card">' + partRows + '</div>' + mockHistoryHtml() +
    '<h2>記録の保存</h2><div class="card"><p class="muted small">記録はこのブラウザの中だけにあります。機種変更やブラウザのデータ削除に備えて、ときどき書き出してください。</p>' +
    '<p class="muted small">iPad とスマホなど2台で使うとき：片方で書き出したファイルを、もう片方で「まとめる」で読み込むと、両方の記録が合わさります（何度まとめても二重には数えません）。もう片方もそろえるには、まとめた方で書き出して、もう片方でも「まとめる」。</p>' +
    '<div class="row"><button class="btn" id="exp">書き出し（JSON）</button><label class="btn sub">まとめる<input type="file" id="mrg" accept="application/json,.json" hidden></label><label class="btn sub">置き換え<input type="file" id="imp" accept="application/json,.json" hidden></label></div>' +
    '<div class="row" style="margin-top:8px"><a class="btn sub" href="#glossary">用語集</a><button class="btn sub" id="reset">記録を消す</button></div></div>' +
    '<p class="muted small">問題数：Part 5 ' + DB.p5.length + '問／長文 ' + DB.sets.length + 'セット（' + DB.sets.reduce((s, x) => s + x.qs.length, 0) + '問）／リスニング ' + (DB.p2.length + DB.p3.reduce((s, x) => s + x.qs.length, 0)) + '問／アプリの版：v' + APP_VERSION + '</p>');
  document.querySelectorAll('[data-tag]').forEach((b) => b.onclick = () => {
    const tag = b.dataset.tag;
    let units = tag.startsWith('rd/') ? pickSets(DB.sets, 2, (s) => s.qs.some((q) => q.tag === tag)).map(unitOf) : pickP5(10, (q) => q.tag === tag).map(unitOf);
    if (!units.length) units = shuffle(DB.weak.p5.filter((q) => q.tag === tag)).slice(0, 10).map((q) => unitOf(q.id)); // 弱点集中コースにしかない項目
    startSession('苦手：' + tag.split('/')[1], units, { tab: 'stats' });
  });
  $('#exp').onclick = exportJSON;
  $('#imp').onchange = importJSON;
  $('#mrg').onchange = (e) => readJSON(e, (d) => {
    if (!confirm('読み込んだ記録を、今の記録にまとめますか？（今の記録は消えません）')) return;
    const msg = mergeState(d); saveState(); alert(msg); renderStats();
  });
  $('#reset').onclick = () => { if (confirm('このブラウザの記録をすべて消します。先に書き出しをしましたか？')) { S = blankState(); newDev(); ensureBy(); saveState(); renderStats(); } };
}
function exportJSON() {
  const blob = new Blob([JSON.stringify(Object.assign({ app: 'toeic-drill', exported: new Date().toISOString() }, S), null, 1)], { type: 'application/json' });
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'toeic-drill-' + today() + '.json';
  document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
}
function readJSON(e, done) {
  const f = e.target.files[0]; if (!f) return;
  e.target.value = ''; // 同じファイルをもう一度選べるように
  const r = new FileReader();
  r.onload = () => {
    try {
      const d = JSON.parse(r.result);
      if (!d || typeof d.items !== 'object' || typeof d.log !== 'object') throw new Error('形式が違います');
      delete d.app; delete d.exported;
      done(d);
    } catch (err) { alert('読み込めませんでした：' + err.message); }
  };
  r.readAsText(f);
}
function importJSON(e) {
  readJSON(e, (d) => {
    if (!confirm('読み込んだ記録で、今の記録を置き換えますか？（2台の記録を合わせたいときは「まとめる」）')) return;
    S = Object.assign(blankState(), d); S.settings = Object.assign(blankState().settings, d.settings || {});
    newDev(); ensureBy(); // 置き換えたあとは新しい端末として数える（古い写しと混ざらないように）
    saveState(); alert('読み込みました。'); renderStats();
  });
}
function renderGlossary() {
  const rows = Object.keys(GLOSS).map((t) => '<dt>' + esc(t) + (S.seen[t] ? '' : ' <span class="tag">未出</span>') + '</dt><dd>' + esc(GLOSS[t][0]) + '<br><span class="muted">たとえ：' + esc(GLOSS[t][1]) + '</span></dd>').join('');
  view('<h1>用語集</h1><p class="muted">解説に出てくる文法用語。解説の中で初めて出たときにも表示されます。</p><div class="card"><dl class="gloss">' + rows + '</dl></div><a class="btn sub wide" href="#stats">記録にもどる</a>');
}

/* ---------- スクリーンショット用のデモ記録（?demo=1 のときだけ。保存しない） ---------- */
function demoState() {
  const s = blankState(); let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = 9; i >= 0; i--) {
    const d = addDays(today(), -i); const n = 40 + Math.floor(rnd() * 35); const c = Math.round(n * (0.62 + (9 - i) * 0.02 + rnd() * 0.05));
    s.log[d] = { n, c, p: { p5: [Math.round(n * 0.55), Math.round(c * 0.55)], rd: [Math.round(n * 0.25), Math.round(c * 0.25)], p2: [n - Math.round(n * 0.55) - Math.round(n * 0.25), c - Math.round(c * 0.55) - Math.round(c * 0.25)] } };
  }
  const tags = {}; DB.p5.forEach((q) => { tags[q.tag] = 1; });
  Object.keys(tags).forEach((k) => { const n = 4 + Math.floor(rnd() * 12); s.tags[k] = [n, Math.round(n * (0.45 + rnd() * 0.5))]; });
  DB.p5.slice(0, 40).forEach((q, i) => { s.items[q.id] = { n: 1, c: i % 3 ? 1 : 0, s: i % 3 ? 9 : 0, due: i % 3 ? addDays(today(), 10) : today(), last: addDays(today(), -1) }; });
  Object.keys(GLOSS).forEach((t) => { s.seen[t] = today(); });
  return s;
}

/* ---------- 起動 ---------- */
loadState(); showNotice(); updateCountdown();
window.addEventListener('hashchange', route);
route();
if ('serviceWorker' in navigator && location.protocol.startsWith('http') && !DEMO) {
  navigator.serviceWorker.register('sw.js').catch(() => { /* オフライン対応なしでも動く */ });
}
