---
title: BreathXplorer
order: 4
meta: UBC · classical unsupervised learning and signal processing
summary: Open-source package turning real-time breath mass spec into comparable feature tables.
decision: Pick the segmentation method by whether the experiment fixes the number of exhalations.
tags: [unsupervised, signals]
links:
  - label: github
    href: https://github.com/HuanLab/breathXplorer
  - label: pypi
    href: https://pypi.org/project/breathXplorer/
  - label: paper (JASMS 2024)
    href: https://pubmed.ncbi.nlm.nih.gov/39052287/
---

I developed an open-source Python package that turns continuous, real-time, high-resolution breath mass spectrometry data into a quantitative table for comparing samples. A single recording contains multiple exhalations with irregular signal shapes. Researchers need to identify the start and end of each exhalation before comparing metabolic signals across samples.

I provided two methods to accommodate different experimental protocols. When the protocol specifies the number of exhalations, I use that count to set the number of components in a Gaussian mixture model (GMM), helping it segment the signal more accurately. When the count is unknown, a topological algorithm identifies exhalation intervals directly from the signal shape.

The package uses DBSCAN to group mass-to-charge measurements that belong to the same metabolic feature. It filters noise using the relative standard deviation (RSD) of intensity across exhalations. Automatic feature alignment lets researchers export a CSV table and compare signal intensities without manually matching features sample by sample.

BreathXplorer reads mzML and mzXML files, links tandem mass spectra to the corresponding features, and exports MGF files for downstream compound annotation. Our team used it in an exercise breathomics study to identify metabolites that changed with exercise.

The method is published as first-author work in the *Journal of the American Society for Mass Spectrometry* (2024): [BreathXplorer: Processing Online Breathomics Data Generated from Direct Analysis Using High-Resolution Mass Spectrometry](https://pubmed.ncbi.nlm.nih.gov/39052287/).

## Stack

Python, NumPy, scikit-learn, SciPy, pandas, Numba, Pyteomics, lxml, Python packaging.
