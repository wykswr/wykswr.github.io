---
title: BreathXplorer
order: 4
meta: "UBC · classical unsupervised learning and signal processing"
summary: "Open-source software that turns raw breath-analysis recordings into a clean table, so researchers can compare what is in people's breath."
decision: "Offer two ways to split a recording into single breaths, depending on whether the experiment fixed how many breaths to take."
tags: [unsupervised, signals]
links:
  - label: github
    href: https://github.com/HuanLab/breathXplorer
  - label: pypi
    href: https://pypi.org/project/breathXplorer/
  - label: paper (JASMS 2024)
    href: https://pubmed.ncbi.nlm.nih.gov/39052287/
---

## The problem

Your breath carries traces of what is happening inside your body. Modern instruments can measure the chemicals in breath in real time, which could one day help with health checks that need no needles. But the raw data is messy. One recording captures several breaths in a row as one continuous, uneven signal. Before researchers can compare people, they need to know where each breath starts and ends, and to line up the same chemical across different recordings.

## What I built

BreathXplorer is free, open-source software that does this cleanup automatically and produces a simple table researchers can compare.

- **Splitting the recording into breaths.** Some experiments tell people exactly how many times to breathe out, and others don't. When the number is known, the software uses it to split the signal more accurately. When it isn't, it finds each breath from the shape of the signal itself.
- **Grouping and cleaning signals.** It groups readings that belong to the same chemical and throws away signals that jump around too much between breaths to be trusted.
- **Lining up samples.** It matches the same chemical across recordings automatically, so researchers get one table instead of matching things by hand.
- **Handing off to the next step.** It works with common lab file formats and exports data that other tools can use to identify each chemical.

Our team used it in a study of how exercise changes breath, to find chemicals that changed after exercise.

The method is published, with me as first author, in the *Journal of the American Society for Mass Spectrometry* (2024): [BreathXplorer: Processing Online Breathomics Data Generated from Direct Analysis Using High-Resolution Mass Spectrometry](https://pubmed.ncbi.nlm.nih.gov/39052287/).

## Tools

Python, NumPy, scikit-learn, SciPy, pandas.
