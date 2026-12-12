---
title: BreathXplorer
order: 4
meta: "UBC · 古典的な教師なし学習と信号処理"
summary: "呼気分析の生データを整理された表に変換するオープンソースソフトウェア。人々の呼気に含まれる成分を研究者が比較できるようにします。"
decision: "実験で呼吸の回数が決まっているかどうかに応じて、記録を 1 回ずつの呼気に分ける方法を 2 通り用意する。"
tags: [unsupervised, signals]
links:
  - label: github
    href: https://github.com/HuanLab/breathXplorer
  - label: pypi
    href: https://pypi.org/project/breathXplorer/
  - label: 論文（JASMS 2024）
    href: https://pubmed.ncbi.nlm.nih.gov/39052287/
---

## 解決したい課題

吐く息には、体の中で起きていることの手がかりが含まれています。今の装置は呼気に含まれる化学物質をリアルタイムで測ることができ、いずれは針を使わない健康チェックに役立つかもしれません。けれども生のデータは雑多です。1 回の記録には、続けて吐いた何回かの息が、1 本のでこぼこした信号として入っています。人どうしを比べるには、それぞれの呼気がどこで始まりどこで終わるかを知り、異なる記録の同じ化学物質をそろえる必要があります。

## 私が作ったもの

BreathXplorer は、この整理を自動で行い、研究者がそのまま比較できるシンプルな表を出力する、無料のオープンソースソフトウェアです。

- **記録を 1 回ずつの呼気に分ける。** 何回息を吐くか決めている実験もあれば、決めていない実験もあります。回数が分かっていればそれを使ってより正確に信号を分け、分からなければ信号の形からそれぞれの呼気を見つけます。
- **信号をまとめて整理する。** 同じ化学物質に属する測定値をまとめ、呼気ごとに値が大きくぶれて信用できない信号は取り除きます。
- **サンプルをそろえる。** 異なる記録に出てくる同じ化学物質を自動で対応付けるので、研究者は手作業で突き合わせる代わりに 1 枚の表を受け取れます。
- **次の分析へつなぐ。** 研究室でよく使われるファイル形式に対応し、各化学物質を特定する別のツールが使えるデータを書き出します。

私たちのチームは、運動で呼気がどう変わるかを調べる研究でこれを使い、運動後に変化した化学物質を見つけました。

この手法は私が筆頭著者となり、*Journal of the American Society for Mass Spectrometry*（2024）に掲載されています：[BreathXplorer: Processing Online Breathomics Data Generated from Direct Analysis Using High-Resolution Mass Spectrometry](https://pubmed.ncbi.nlm.nih.gov/39052287/)。

## ツール

Python、NumPy、scikit-learn、SciPy、pandas。
