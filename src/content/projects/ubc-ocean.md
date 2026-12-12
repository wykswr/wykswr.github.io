---
title: UBC-OCEAN
order: 2
featured: true
badge: silver medal
meta: Kaggle · top 5% of 1,361 teams
summary: Ovarian cancer subtype classification and outlier detection from 538 training images. I led most of the technical work, from preprocessing to final submission.
decision: Split by scale. Tile and aggregate gigapixel slides with HIPT; classify smaller microarray images whole with DINOv2.
tags: [vision-transformers, opencv, pytorch]
links:
  - label: competition
    href: https://www.kaggle.com/competitions/UBC-OCEAN/
---

I competed with a teammate in the [UBC-OCEAN Kaggle competition](https://www.kaggle.com/competitions/UBC-OCEAN/) and led most of the technical work, including image preprocessing, model selection, training, validation, and final submission. We won a team silver medal, placing in the top 5% of 1,361 teams.

We had to distinguish five common ovarian cancer subtypes and handle other cases absent from the training set. The competition used balanced accuracy, giving equal weight to recall for each class.

The training set contained just 538 images. Whole-slide images (WSIs) were too large to process at full resolution within GPU memory limits, but shrinking them could erase details of cell morphology. Tissue microarray (TMA) images covered a much smaller field of view. I combined classical computer vision with deep learning and designed separate processing paths for the two image types.

## Pipeline

1. **Screening whole slides.** I used OpenCV to convert thumbnails to grayscale and apply Otsu thresholding. I screened regions on a grid and mapped their coordinates back to the full-resolution image. This reduced background interference and limited the number of high-resolution tiles to process.
2. **Extracting features at multiple scales.** I sampled up to 30 tiles of 4,096 × 4,096 pixels at regular intervals from the candidate regions. HIPT's two vision transformers (ViT-256 and ViT-4K), initialized with pretrained DINO weights, produced a 192-dimensional representation of each region.
3. **Classifying the slide.** I passed the regional features and a learnable classification token through a two-layer transformer encoder to aggregate evidence across the slide and predict one of five classes.
4. **Classifying whole images and handling fallback cases.** I resized TMA images to 518 × 518 pixels and used a separate DINOv2 ViT-S/14 classifier with six classes, including Other. The same path handled whole slides when no usable regional features were available.

I used `Dataset.map()` from Hugging Face Datasets to connect tiling, feature extraction, and prediction, then exported the competition submission file. This design preserved local detail at the original resolution and handled both image types within one inference pipeline.

## Stack

Python, NumPy, pandas, Pillow, OpenCV, PyTorch, torchvision, PyTorch Lightning, Hugging Face Datasets, HIPT, DINOv2.
