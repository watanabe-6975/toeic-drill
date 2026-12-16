#!/usr/bin/env python3
"""問題データの機械点検。使い方: python3 tools/check.py
不備があれば一覧を出して終了コード 1。不備0件なら件数の表を出して 0。

点検する内容
- 全体: JSON として読めるか / 同じ問題文の重複
- Part 5: 空所(___)がちょうど1つ / 選択肢が4つで重複なし（大文字小文字・前後の空白を無視）/
  解説に正解の語句が入っているか（答えのずれ）/ 解説が誤りの選択肢すべてに触れているか /
  解説の「正解は〜」が正解と一致するか / 項目タグの形式
- 長文: 1セット2〜5問 / 選択肢4つで重複なし / 根拠の文が本文にそのまま存在するか /
  Part 6 の空所番号が本文にあるか / 解説の有無
- 複数の文書（reading_p7m.js）: 文書が2つか3つ / 5問 / 文書ごとの訳がある /
  根拠（文字列か、文字列のリスト）がどれかの文書にそのまま存在するか /
  2つ以上の文書を照らし合わせる設問（根拠が別々の文書にある設問）が1問以上あるか
- 長文の根拠どうしが一部だけ重なっていないか（重なると、答えたあとに片方の文に印が付かない）
- リスニング: Part 2 は選択肢3つで重複なし / Part 3 は選択肢4つ・根拠の文が会話にそのまま存在するか
- 用語: 解説の【用語】がすべて用語集にあるか / 用語集の語がどこかで使われているか
- 日本語訳: すべての問題・本文・会話に訳があるか / 訳の数（設問数・発言数）が合っているか
- 本番の長さのセット（full: true）: 本文の語数が本番の目安以上か
  （1つの文書 2問 100語・3問 150語・4問 250語／2つの文書 350語／3つの文書 450語）
- Part 7 の文挿入（選択肢が [1]〜[4]）: 1つの文書のセットだけ / 1セット1問まで / 本文に —[1]—〜—[4]— が1つずつ /
  設問に入れる文（"…"）がある / 根拠に正解の位置の印が入っているか（答えのずれ）
- 版番号: sw.js の VERSION の数字と app.js の APP_VERSION が一致するか
"""
import json
import pathlib
import re
import sys
from collections import Counter

ROOT = pathlib.Path(__file__).resolve().parent.parent
DATA = ROOT / "data"
COURSES_P5 = {"w1", "w2"}  # 弱点集中コース（Part 5）
COURSES_RD = {"w3": "p6", "w4": "p7"}  # 弱点集中コース（長文）とその type
CATS = {"pos": "品詞", "tense": "時制・態", "prep": "前置詞", "conj": "接続詞", "rel": "関係詞", "usage": "語法"}
errors = []


def err(where, msg):
    errors.append(f"{where}: {msg}")


def load(name, var):
    src = (DATA / name).read_text(encoding="utf-8")
    m = re.search(r"window\.%s\s*=\s*(?:\(window\.%s \|\| \[\]\)\.concat\()?" % (var, var), src)
    if not m:
        raise SystemExit(f"{name}: window.{var} が見つかりません")
    body = src[m.end():].strip()
    body = re.sub(r"\)?;\s*$", "", body)
    try:
        return json.loads(body)
    except json.JSONDecodeError as e:
        raise SystemExit(f"{name}: JSON として読めません: {e}")


def norm(s):
    return re.sub(r"\s+", " ", s.strip().lower())


def unique_opts(where, opts, n):
    if len(opts) != n:
        err(where, f"選択肢が{len(opts)}個（{n}個のはず）")
    if any(not isinstance(o, str) or not o.strip() for o in opts):
        err(where, "空の選択肢がある")
        return
    if len({norm(o) for o in opts}) != len(opts):
        err(where, f"選択肢が重複: {opts}")


gloss = load("glossary.js", "GLOSSARY")
used_terms = Counter()


JP = re.compile(r"[\u3040-\u30ff\u4e00-\u9fff]")


def ja_ok(where, text, what="日本語訳"):
    if not isinstance(text, str) or not JP.search(text):
        err(where, f"{what}がない")


def terms_in(where, text):
    for t in re.findall(r"【([^】]+)】", text):
        used_terms[t] += 1
        if t not in gloss:
            err(where, f"用語集にない用語【{t}】")


# ---------- Part 5 ----------
p5 = []
for f in ["p5_pos.js", "p5_tense.js", "p5_prep.js", "p5_conj.js", "p5_rel.js", "p5_usage.js", "p5_weak.js"]:
    for i, it in enumerate(load(f, "P5")):
        p5.append((f"{f}#{i + 1}", it))
seen_sent = {}
tag_count = Counter()
for where, it in p5:
    if not (isinstance(it, list) and len(it) in (5, 6)):
        err(where, "形式が [タグ, 問題文, 選択肢, 解説, 日本語訳(, コース)] ではない")
        continue
    if len(it) == 6 and it[5] not in COURSES_P5:
        err(where, f"コースは {sorted(COURSES_P5)} のどれか: {it[5]}")
    tag, s, opts, ex, ja = it[:5]
    ja_ok(where, ja)
    if not re.fullmatch(r"[a-z]+/[^/]+", tag) or tag.split("/")[0] not in CATS:
        err(where, f"タグの形式が不正: {tag}")
    tag_count[tag] += 1
    if len(re.findall(r"_{2,}", s)) != 1 or "___" not in s or "____" in s:
        err(where, "空所 ___ がちょうど1つではない")
    if not re.search(r"[.?!]\"?$", s):
        err(where, "問題文が終止符で終わっていない")
    if "  " in s:
        err(where, "問題文に連続した空白")
    key = norm(s)
    if key in seen_sent:
        err(where, f"問題文が {seen_sent[key]} と重複")
    seen_sent[key] = where
    unique_opts(where, opts, 4)
    if len(ex) < 40:
        err(where, "解説が短すぎる")
    exl = ex.lower()
    if opts and norm(opts[0]) not in norm(ex):
        err(where, f"解説に正解「{opts[0]}」が出てこない（答えのずれの疑い）")
    for o in opts[1:]:
        if norm(o) not in norm(ex):
            err(where, f"解説が誤りの選択肢「{o}」に触れていない")
    m = re.search(r"正解は\s*([A-Za-z][A-Za-z' -]*)", ex)
    if m and not norm(m.group(1)).startswith(norm(opts[0])):
        err(where, f"解説の「正解は {m.group(1).strip()}」が正解「{opts[0]}」と違う")
    filled = s.replace("___", opts[0])
    if re.search(r"\b(\w+) \1\b", filled, re.I) and not re.search(r"\b(had had|that that)\b", filled, re.I):
        err(where, f"正解を入れると同じ語が連続する: {filled}")
    terms_in(where, ex)

# ---------- 長文 ----------
sets = [(f"reading_p6.js#{i + 1}", r) for i, r in enumerate(load("reading_p6.js", "READING"))]
for f in ("reading_p7.js", "reading_p7b.js", "reading_p7m.js", "reading_p7f.js", "reading_p7f2.js", "reading_p7f3.js", "reading_p7mf.js", "reading_p7mf2.js", "reading_weak.js"):
    sets += [(f"{f}#{i + 1}", r) for i, r in enumerate(load(f, "READING"))]
titles = set()
for where, r in sets:
    docs = r.get("docs")
    for k in ("type", "genre", "title", "qs") + (() if docs else ("text",)):
        if k not in r:
            err(where, f"{k} がない")
    if docs:
        if not (isinstance(docs, list) and len(docs) in (2, 3) and all(isinstance(d, list) and len(d) == 2 and d[1].strip() for d in docs)):
            err(where, "docs は [[種類, 本文], …] で2つか3つ")
            continue
        if r.get("type") != "p7":
            err(where, "複数の文書は type が p7")
        if len(r["qs"]) != 5:
            err(where, f"複数の文書のセットは5問（{len(r['qs'])}問）")
        r["text"] = "\n\n".join(d[1] for d in docs)
        cross = 0
        for j, q in enumerate(r["qs"]):
            evs = q[2] if isinstance(q[2], list) else [q[2]]
            hit = set()
            for ev in evs:
                found = [k for k, d in enumerate(docs) if ev and ev in d[1]]
                if not found:
                    err(f"{where} Q{j + 1}", f"根拠の文がどの文書にも見つからない: {ev[:40]}")
                hit.update(found[:1])
            if len(hit) >= 2:
                cross += 1
        if cross == 0:
            err(where, "文書を照らし合わせる設問（根拠が2つ以上の文書にある設問）がない")
        jd = (r.get("ja") or {}).get("docs", [])
        if len(jd) != len(docs):
            err(where, "文書の訳の数が文書の数と違う")
        for k, t in enumerate(jd):
            ja_ok(f"{where} 文書{k + 1}", t, "文書の訳")
    if r.get("type") not in ("p6", "p7"):
        err(where, "type は p6 か p7")
    if "course" in r and COURSES_RD.get(r["course"]) != r.get("type"):
        err(where, f"course は w3（Part 6）か w4（Part 7）: {r['course']}")
    if r.get("full"):
        words = len(r["text"].split())
        need = {2: 350, 3: 450}.get(len(docs), 0) if docs else {2: 100, 3: 150, 4: 250}.get(len(r["qs"]), 250)
        if words < need:
            err(where, f"本番の長さのセットなのに本文が{words}語（{need}語以上のはず）")
    if r["title"] in titles:
        err(where, "タイトルが重複")
    titles.add(r["title"])
    if not 2 <= len(r["qs"]) <= 5:
        err(where, f"設問が{len(r['qs'])}問（2〜5問のはず）")
    n_ins = 0
    for j, q in enumerate(r["qs"]):
        w = f"{where} Q{j + 1}"
        if not (isinstance(q, list) and len(q) in (4, 5)):
            err(w, "形式が [設問, 選択肢, 根拠, 解説(, タグ)] ではない")
            continue
        qs, opts, ev, ex = q[:4]
        unique_opts(w, opts, 4)
        if all(isinstance(o, str) and re.fullmatch(r"\[\d\]", o) for o in opts):
            n_ins += 1
            if docs or r.get("type") != "p7":
                err(w, "文挿入（[1]〜[4]）は Part 7 の1つの文書のセットだけ")
            if sorted(opts) != ["[1]", "[2]", "[3]", "[4]"]:
                err(w, f"文挿入の選択肢は [1]〜[4]: {opts}")
            for k in range(1, 5):
                if r["text"].count(f"—[{k}]—") != 1:
                    err(w, f"本文に —[{k}]— がちょうど1つではない")
            if not re.search(r'\n"[^"]{10,}"$', qs):
                err(w, '文挿入の設問の最後に、改行して入れる文（"…"）を書く')
            if isinstance(ev, str) and f"—{opts[0]}—" not in ev:
                err(w, f"根拠に正解の位置 —{opts[0]}— が入っていない（答えのずれの疑い）")
            if q[4:] != ["rd/文挿入"]:
                err(w, "文挿入のタグは rd/文挿入")
        if isinstance(ev, list):
            if not docs:
                err(w, "根拠をリストにできるのは複数の文書のセットだけ")
        elif not ev or ev not in r["text"]:
            err(w, f"根拠の文が本文に見つからない: {ev[:40]}")
        mm = re.match(r"\((\d)\)", qs)
        if mm and not re.search(r"\(%s\) ?_{3,}" % mm.group(1), r["text"]):
            err(w, f"本文に空所 ({mm.group(1)}) がない")
        if r["type"] == "p6" and not mm:
            err(w, "Part 6 の設問は (番号) で始める")
        if len(ex) < 30:
            err(w, "解説が短すぎる")
        if len(q) == 5 and not re.fullmatch(r"[a-z]+/[^/]+", q[4]):
            err(w, f"タグの形式が不正: {q[4]}")
        terms_in(w, ex)
    if n_ins > 1:
        err(where, f"文挿入の設問が{n_ins}問（1セット1問まで）")
    # 根拠どうしが一部だけ重なっていると、片方に印が付かない（片方がもう片方を丸ごと含むのはよい）
    spans = []
    for q in r["qs"]:
        if isinstance(q, list) and len(q) >= 3:
            for ev in (q[2] if isinstance(q[2], list) else [q[2]]):
                k = r["text"].find(ev) if ev else -1
                if k >= 0:
                    spans.append((k, k + len(ev), ev))
    for a in spans:
        for b in spans:
            if a[0] < b[0] < a[1] < b[1]:
                err(where, f"根拠どうしが一部だけ重なっている: 「{a[2][:30]}」と「{b[2][:30]}」")
    ja = r.get("ja") or {}
    if not docs:
        ja_ok(where, ja.get("text"), "本文の訳")
    if len(ja.get("qs", [])) != len(r["qs"]):
        err(where, "設問の訳の数が設問数と違う")
    for j, t in enumerate(ja.get("qs", [])):
        if not (isinstance(t, list) and len(t) == 2):
            err(f"{where} Q{j + 1}", "設問の訳は [設問の訳, 正解の訳]")
            continue
        ja_ok(f"{where} Q{j + 1}", t[0], "設問の訳")
        ja_ok(f"{where} Q{j + 1}", t[1], "正解の訳")
    if r["type"] == "p6":
        gaps = re.findall(r"\((\d)\) ?_{3,}", r["text"])
        if len(gaps) != len(r["qs"]):
            err(where, f"空所の数({len(gaps)})と設問数({len(r['qs'])})が違う")

# ---------- リスニング ----------
lis = load("listening.js", "LISTENING")
p2_seen = set()
for i, q in enumerate(lis["p2"]):
    w = f"listening.js p2#{i + 1}"
    if not (isinstance(q, list) and len(q) == 4):
        err(w, "形式が [問いかけ, 選択肢, 解説, [問いかけの訳, 正解の訳]] ではない")
        continue
    s, opts, ex, ja = q
    if not (isinstance(ja, list) and len(ja) == 2):
        err(w, "訳は [問いかけの訳, 正解の訳]")
    else:
        ja_ok(w, ja[0], "問いかけの訳")
        ja_ok(w, ja[1], "正解の訳")
    if norm(s) in p2_seen:
        err(w, "問いかけが重複")
    p2_seen.add(norm(s))
    unique_opts(w, opts, 3)
    if len(ex) < 30:
        err(w, "解説が短すぎる")
    terms_in(w, ex)
for i, c in enumerate(lis["p3"]):
    w = f"listening.js p3#{i + 1}"
    script = " ".join(l[1] for l in c["lines"])
    ja = c.get("ja") or {}
    if len(ja.get("lines", [])) != len(c["lines"]):
        err(w, "会話の訳の数が発言数と違う")
    for t in ja.get("lines", []):
        ja_ok(w, t, "発言の訳")
    if len(ja.get("qs", [])) != len(c["qs"]):
        err(w, "設問の訳の数が設問数と違う")
    for t in ja.get("qs", []):
        ja_ok(w, t[0] if isinstance(t, list) and t else None, "設問の訳")
        ja_ok(w, t[1] if isinstance(t, list) and len(t) > 1 else None, "正解の訳")
    if len(c["qs"]) != 3:
        err(w, "Part 3 は1会話3問")
    if any(l[0] not in ("M", "W", "M2", "W2") for l in c["lines"]):
        err(w, "話者は M / W / M2 / W2")
    for j, q in enumerate(c["qs"]):
        ww = f"{w} Q{j + 1}"
        qs, opts, ev, ex = q
        unique_opts(ww, opts, 4)
        if ev not in script:
            err(ww, f"根拠の文が会話に見つからない: {ev[:40]}")
        if len(ex) < 30:
            err(ww, "解説が短すぎる")
        terms_in(ww, ex)

for t in gloss:
    if used_terms[t] == 0:
        err("glossary.js", f"用語【{t}】がどの解説にも出てこない")

# ---------- 版番号 ----------
sw_m = re.search(r"const VERSION = 'toeic-drill-v(\d+)';", (ROOT / "sw.js").read_text(encoding="utf-8"))
app_m = re.search(r"const APP_VERSION = (\d+);", (ROOT / "app.js").read_text(encoding="utf-8"))
if not sw_m:
    err("sw.js", "VERSION（'toeic-drill-v数字'）が見つからない")
if not app_m:
    err("app.js", "APP_VERSION（数字）が見つからない")
if sw_m and app_m and sw_m.group(1) != app_m.group(1):
    err("sw.js / app.js", f"版番号がずれている: sw.js は v{sw_m.group(1)}、app.js の APP_VERSION は {app_m.group(1)}")

# ---------- 結果 ----------
cat_count = Counter(t.split("/")[0] for t in tag_count.elements())
n_rd_q = sum(len(r["qs"]) for _, r in sets)
n_p3_q = sum(len(c["qs"]) for c in lis["p3"])
print("## 問題データの件数")
print(f"- Part 5: {len(p5)}問")
for c in CATS:
    print(f"  - {CATS[c]}: {cat_count[c]}問（{cat_count[c] * 100 / max(1, len(p5)):.0f}%）")
n_multi = Counter(len(r["docs"]) for _, r in sets if r.get("docs"))
n_p7 = sum(1 for _, r in sets if r['type'] == 'p7')
print(f"- Part 6: {sum(1 for _, r in sets if r['type'] == 'p6')}セット / Part 7: {n_p7}セット（1つの文書 {n_p7 - sum(n_multi.values())}・2つの文書 {n_multi[2]}・3つの文書 {n_multi[3]}）（計{len(sets)}セット・{n_rd_q}問）")
full = [r for _, r in sets if r.get("full")]
n_full_multi = Counter(len(r["docs"]) for r in full if r.get("docs"))
n_full_single = Counter(len(r["qs"]) for r in full if not r.get("docs"))
print(f"  - うち本番の長さ: {len(full)}セット（1つの文書 2問{n_full_single[2]}・3問{n_full_single[3]}・4問{n_full_single[4]}／2つの文書 {n_full_multi[2]}・3つの文書 {n_full_multi[3]}）")
print(f"- リスニング: Part 2 {len(lis['p2'])}問 + Part 3 {len(lis['p3'])}会話{n_p3_q}問（計{len(lis['p2']) + n_p3_q}問）")
print(f"- 用語集: {len(gloss)}語")
print(f"- 文法の小項目: {len(tag_count)}種類")
print(f"- アプリの版: v{app_m.group(1) if app_m else '?'}（sw.js: v{sw_m.group(1) if sw_m else '?'}）")
print()
print(f"## 点検の結果: 不備 {len(errors)} 件")
for e in errors:
    print("- " + e)
sys.exit(1 if errors else 0)
