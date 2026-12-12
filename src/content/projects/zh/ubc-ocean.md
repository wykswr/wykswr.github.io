---
title: UBC-OCEAN
order: 2
featured: true
badge: 银牌
meta: Kaggle · 1,361 支队伍中排名前 5%
summary: 基于 538 张训练图像的卵巢癌亚型分类与异常检测。我主导了从预处理到最终提交的大部分技术工作。
decision: 按尺度分治：用 HIPT 对超大的全切片图像分块并聚合，用 DINOv2 对较小的组织微阵列图像整图分类。
tags: [vision-transformers, opencv, pytorch]
links:
  - label: 竞赛页面
    href: https://www.kaggle.com/competitions/UBC-OCEAN/
---

我和一位队友参加了 [UBC-OCEAN Kaggle 竞赛](https://www.kaggle.com/competitions/UBC-OCEAN/)，并主导了大部分技术工作，包括图像预处理、模型选择、训练、验证和最终提交。我们获得团队银牌，在 1,361 支队伍中排名前 5%。

任务是区分五种常见的卵巢癌亚型，并识别训练集中未出现的其他情况。竞赛采用平衡准确率（balanced accuracy）评估，每个类别的召回率权重相同。

训练集只有 538 张图像。全切片图像（WSI）太大，无法在 GPU 显存限制内以全分辨率处理，但缩小后又可能丢失细胞形态细节；组织微阵列（TMA）图像的视野则小得多。我把经典计算机视觉和深度学习结合起来，为两类图像设计了不同的处理路径。

## 处理流程

1. **筛选全切片区域。** 用 OpenCV 将缩略图转为灰度并做 Otsu 阈值分割，在网格上筛选区域，再把坐标映射回全分辨率图像。这减少了背景干扰，也限制了需要处理的高分辨率图块数量。
2. **多尺度特征提取。** 从候选区域中按固定间隔最多采样 30 个 4,096 × 4,096 像素的图块。HIPT 的两个视觉 Transformer（ViT-256 和 ViT-4K）以预训练的 DINO 权重初始化，为每个区域生成 192 维表示。
3. **整张切片分类。** 将区域特征和一个可学习的分类 token 输入两层 Transformer 编码器，汇总整张切片的证据，预测五个类别之一。
4. **整图分类与兜底处理。** 把 TMA 图像缩放到 518 × 518 像素，使用单独的 DINOv2 ViT-S/14 六分类器（含“其他”类）。当全切片没有可用的区域特征时，也走这条路径。

我用 Hugging Face Datasets 的 `Dataset.map()` 串联分块、特征提取和预测，最后导出竞赛提交文件。这个设计在原始分辨率下保留了局部细节，并在同一条推理流水线中处理两类图像。

## 技术栈

Python、NumPy、pandas、Pillow、OpenCV、PyTorch、torchvision、PyTorch Lightning、Hugging Face Datasets、HIPT、DINOv2。
