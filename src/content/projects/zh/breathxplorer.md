---
title: BreathXplorer
order: 4
meta: UBC · 经典无监督学习与信号处理
summary: 开源 Python 包，把实时呼气质谱数据转换成可比较的特征表。
decision: 根据实验是否规定呼气次数来选择分段方法。
tags: [unsupervised, signals]
links:
  - label: github
    href: https://github.com/HuanLab/breathXplorer
  - label: pypi
    href: https://pypi.org/project/breathXplorer/
  - label: 论文（JASMS 2024）
    href: https://pubmed.ncbi.nlm.nih.gov/39052287/
---

我开发了一个开源 Python 包，把连续、实时、高分辨率的呼气质谱数据转换成用于样本比较的定量表格。一次记录包含多次呼气，信号形状不规则。研究人员需要先确定每次呼气的起止点，才能在样本之间比较代谢信号。

为适应不同的实验方案，我提供了两种方法。当方案规定了呼气次数时，用这个次数设定高斯混合模型（GMM）的成分数，帮助它更准确地分段；当次数未知时，用一种拓扑算法直接从信号形状中识别呼气区间。

这个包用 DBSCAN 把属于同一代谢特征的质荷比测量值聚到一起，并根据各次呼气之间强度的相对标准偏差（RSD）过滤噪声。自动特征对齐让研究人员可以直接导出 CSV 表格比较信号强度，而无需逐个样本手动匹配特征。

BreathXplorer 读取 mzML 和 mzXML 文件，把串联质谱关联到对应特征，并导出 MGF 文件用于下游化合物注释。我们团队在一项运动呼气组学研究中用它找出了随运动变化的代谢物。

该方法以第一作者身份发表于 *Journal of the American Society for Mass Spectrometry*（2024）：[BreathXplorer: Processing Online Breathomics Data Generated from Direct Analysis Using High-Resolution Mass Spectrometry](https://pubmed.ncbi.nlm.nih.gov/39052287/)。

## 技术栈

Python、NumPy、scikit-learn、SciPy、pandas、Numba、Pyteomics、lxml、Python 打包。
