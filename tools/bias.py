#!/usr/bin/env python3
"""選択肢の長さの偏りを測る。使い方: python3 tools/bias.py [--list N]

正解（選択肢の先頭）が4つの中で「ただ1つ一番長い」「ただ1つ一番短い」割合をパートごとに出す。
偶然なら約25%。Part 6・7 で「一番長い」が 30% を超えたら終了コード 1（--list N で長さの差が大きい順に N 問を表示）。
"""
import json
import pathlib
import re
import sys

DATA = pathlib.Path(__file__).resolve().parent.parent / "data"
LIMIT = 0.30


def load(path, var):
    src = path.read_text(encoding="utf-8")
    m = re.search(r"window\.%s\s*=\s*(?:\(window\.%s \|\| \[\]\)\.concat\()?" % (var, var), src)
    body = re.sub(r"\)?;\s*$", "", src[m.end():].strip())
    return json.loads(body)


def main():
    n_list = int(sys.argv[sys.argv.index("--list") + 1]) if "--list" in sys.argv else 0
    parts = {"Part 5": [], "Part 6": [], "Part 7": []}
    for f in sorted(DATA.glob("p5_*.js")):
        for q in load(f, "P5"):
            parts["Part 5"].append((f.name, q[1], q[2]))
    for f in sorted(DATA.glob("reading_*.js")):
        for s in load(f, "READING"):
            key = "Part 6" if s["type"] == "p6" else "Part 7"
            for q in s["qs"]:
                parts[key].append((f"{f.name} {s.get('title', '')}", q[0], q[1]))
    bad = False
    worst = []
    print("| パート | 問題数 | 正解が一番長い | 正解が一番短い |")
    print("|---|---|---|---|")
    for name, qs in parts.items():
        longest = shortest = 0
        for where, stem, opts in qs:
            L = [len(o) for o in opts]
            if L[0] > max(L[1:]):
                longest += 1
                if name != "Part 5":
                    worst.append((L[0] - max(L[1:]), name, where, stem))
            if L[0] < min(L[1:]):
                shortest += 1
        n = len(qs)
        print(f"| {name} | {n} | {longest}（{longest / n:.0%}） | {shortest}（{shortest / n:.0%}） |")
        if name != "Part 5" and longest / n > LIMIT:
            bad = True
    if n_list:
        print(f"\n## 正解がただ1つ一番長い問題（長さの差が大きい順に {n_list} 問）")
        for gap, name, where, stem in sorted(worst, reverse=True)[:n_list]:
            print(f"- +{gap}字 {name} {where}: {stem}")
    if bad:
        print(f"\n偏りあり: Part 6・7 で「正解が一番長い」が {LIMIT:.0%} を超えている")
        sys.exit(1)
    print("\n偏りなし（目安 30% 以下）")


if __name__ == "__main__":
    main()
