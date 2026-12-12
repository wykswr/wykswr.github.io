---
title: UBC-OCEAN
order: 2
featured: true
badge: "silver medal"
meta: "Kaggle · top 5% of 1,361 teams"
summary: "A machine learning competition to tell types of ovarian cancer apart from microscope images. Our two-person team won a silver medal, finishing in the top 5% of 1,361 teams. I led the technical work."
decision: "Handle big and small images differently: zoom into the tissue that matters on huge slide scans, and look at small images whole."
tags: [vision-transformers, opencv, pytorch]
links:
  - label: competition
    href: https://www.kaggle.com/competitions/UBC-OCEAN/
---

## The problem

Doctors decide the type of ovarian cancer by looking at tissue under a microscope, and the type shapes treatment. In this Kaggle competition, the challenge was to teach a computer to recognize the five common types from images, and to flag rare cases that don't fit any of them. Scoring treated every type as equally important, so a model couldn't do well by only getting the common types right.

Two things made it hard. First, there were only 538 example images to learn from. Second, the images came in two very different sizes. Some were scans of whole tissue slides, so huge that a computer can't process them at full detail in one go, and shrinking them would blur away the cell details that matter. Others were small images of tiny tissue samples.

## What I built

I teamed up with one other person and led the technical work, from preparing the images to submitting the final answers. Our team won a silver medal, placing in the top 5% of 1,361 teams.

The key idea was to treat the two image sizes differently:

1. **Find the tissue that matters.** For the huge slide scans, I first looked at a small preview to separate tissue from empty background. That told the system where to zoom in, so it only had to examine the useful parts at full detail.
2. **Study those areas up close.** The system cut up to 30 large patches from those areas and used pretrained vision AI models to describe what each patch shows.
3. **Combine the evidence.** Another small model weighed all the patch descriptions together, much like a doctor looking at several spots on a slide, and gave one answer for the whole slide.
4. **Look at small images whole.** The small images were simple enough to analyze in one piece with a separate vision model. That model could also answer "none of the five types", and it acted as a backup for any large slide where the first approach found nothing usable.

Everything ran as one pipeline, from raw images to the final answers, so detail was preserved where it mattered and both image types were handled in one go.

## Tools

Python, PyTorch, OpenCV, Hugging Face Datasets, and the HIPT and DINOv2 vision models.
