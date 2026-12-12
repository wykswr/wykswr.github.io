---
title: BreathXplorer
order: 4
meta: "UBC · 经典无监督学习与信号处理"
summary: "开源软件：把原始的呼气分析记录整理成清晰的表格，方便研究人员比较不同人呼气中的成分。"
decision: "根据实验是否规定了呼气次数，提供两种把记录切分成单次呼气的方法。"
tags: [unsupervised, signals]
links:
  - label: github
    href: https://github.com/HuanLab/breathXplorer
  - label: pypi
    href: https://pypi.org/project/breathXplorer/
  - label: 论文（JASMS 2024）
    href: https://pubmed.ncbi.nlm.nih.gov/39052287/
---

## 要解决的问题

呼出的气体中带有身体内部状况的线索。如今的仪器可以实时测量呼气中的化学物质，将来或许能用于无需扎针的健康检查。但原始数据很杂乱：一次记录会把连续的几次呼气记成一条起伏不均的连续信号。研究人员要比较不同的人，必须先知道每次呼气从哪里开始、到哪里结束，还要把不同记录中的同一种化学物质对应起来。

## 我做了什么

BreathXplorer 是一款免费的开源软件，能自动完成这些整理工作，输出一张研究人员可以直接比较的简单表格。

- **把记录切分成单次呼气。** 有些实验会规定受试者呼气几次，有些则不会。次数已知时，软件会利用这个信息更准确地切分信号；次数未知时，它会直接根据信号的形状找出每一次呼气。
- **归类并清理信号。** 它把属于同一种化学物质的读数归在一起，并丢弃在不同呼气之间波动过大、不可信的信号。
- **对齐不同样本。** 它会自动把不同记录中的同一种化学物质对应起来，研究人员拿到的是一张表格，而不用手动逐一匹配。
- **衔接下一步分析。** 它支持实验室常用的文件格式，并能导出数据，供其他工具识别每种化学物质。

我们团队在一项关于运动如何改变呼气成分的研究中用它找出了运动后发生变化的化学物质。

该方法已发表，我为第一作者，刊于 *Journal of the American Society for Mass Spectrometry*（2024）：[BreathXplorer: Processing Online Breathomics Data Generated from Direct Analysis Using High-Resolution Mass Spectrometry](https://pubmed.ncbi.nlm.nih.gov/39052287/)。

## 工具

Python、NumPy、scikit-learn、SciPy、pandas。
