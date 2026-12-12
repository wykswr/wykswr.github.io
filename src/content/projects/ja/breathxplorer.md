---
title: BreathXplorer
order: 4
meta: UBC · 古典的な教師なし学習と信号処理
summary: リアルタイムの呼気マススペクトルを、比較可能な特徴量テーブルに変換するオープンソースのパッケージ。
decision: 実験で呼気の回数が決まっているかどうかで、セグメンテーション手法を選ぶ。
tags: [unsupervised, signals]
links:
  - label: github
    href: https://github.com/HuanLab/breathXplorer
  - label: pypi
    href: https://pypi.org/project/breathXplorer/
  - label: 論文（JASMS 2024）
    href: https://pubmed.ncbi.nlm.nih.gov/39052287/
---

連続的でリアルタイムな高分解能の呼気マススペクトルデータを、サンプル比較のための定量テーブルに変換するオープンソースの Python パッケージを開発しました。1 回の記録には形の不規則な呼気が複数含まれます。サンプル間で代謝シグナルを比較する前に、研究者は各呼気の開始と終了を特定する必要があります。

実験プロトコルの違いに対応するため、2 つの手法を用意しました。プロトコルで呼気の回数が決まっている場合は、その回数を混合ガウスモデル（GMM）のコンポーネント数に設定し、より正確に分割できるようにします。回数が不明な場合は、トポロジカルなアルゴリズムで信号の形から直接呼気区間を特定します。

パッケージは DBSCAN で同じ代謝特徴に属する m/z の測定値をまとめ、呼気間の強度の相対標準偏差（RSD）でノイズを除去します。特徴量の自動アライメントにより、サンプルごとに手作業で特徴を突き合わせることなく、CSV テーブルを出力してシグナル強度を比較できます。

BreathXplorer は mzML と mzXML ファイルを読み込み、タンデムマススペクトルを対応する特徴に紐づけ、下流の化合物アノテーション用に MGF ファイルを出力します。私たちのチームは、運動に伴って変化する代謝物を特定する運動ブレソミクス研究でこれを使いました。

この手法は筆頭著者として *Journal of the American Society for Mass Spectrometry*（2024）に掲載されています：[BreathXplorer: Processing Online Breathomics Data Generated from Direct Analysis Using High-Resolution Mass Spectrometry](https://pubmed.ncbi.nlm.nih.gov/39052287/)。

## 技術スタック

Python、NumPy、scikit-learn、SciPy、pandas、Numba、Pyteomics、lxml、Python パッケージング。
