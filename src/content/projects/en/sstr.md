---
title: SSTR
order: 3
meta: "Spectrum2Structure Transformer Ranker · UBC · generative deep learning for science"
summary: "An AI model that helps scientists work out the structure of an unknown molecule from a lab measurement, by proposing likely structures and ranking candidates."
decision: "Narrow the field with quick checks first, then let the AI carefully compare the most promising candidates."
tags: [generative, inference]
---

## The problem

When scientists find an unknown molecule in a sample, an instrument called a mass spectrometer breaks it into pieces and weighs them. The result works like a fingerprint. But working backwards from that fingerprint to the molecule's actual structure is like solving a puzzle with many possible answers. Even when you know which atoms the molecule contains, they can usually be arranged in many different ways.

## What I built

SSTR is an AI model that helps solve this puzzle. It can work in two ways:

- **Suggest structures from scratch.** It proposes structures that could explain the measurement, which is useful when the molecule has never been recorded before.
- **Rank known candidates.** Large public databases already list millions of known molecules. SSTR can take every candidate with the right atoms and rank them by how well they match the measurement. Building a structure from scratch is fragile, because one wrong step can ruin the result, so ranking known options is often more reliable.

To save effort, I paired it with a quick first pass. A simpler model predicts some basic features of the molecule, and candidates that clearly don't fit are set aside. SSTR then spends its more careful comparison on the most promising few.

I built the whole thing myself: collecting and cleaning the data, training the model, and packaging it as a tool other researchers can install and run.

## Teaching the model some chemistry

- **Reading the measurement.** Instead of feeding the model raw numbers, I first worked out which atoms each piece most likely contains, and which atoms were lost when the molecule broke apart. That gives the model clues that a chemist would look for.
- **Reading molecule notation.** Molecules can be written as a line of text, but numbers mean different things in different places: sometimes "how many atoms", sometimes "this ring closes here". I set up the model's reading so it can't mix the two up.
- **Checking its answers.** Every structure the model suggests is checked with standard chemistry software, to make sure it is a real, valid molecule with exactly the right atoms.

## How well it worked

I trained the model first on simulated measurements for over half a million compounds, then fine-tuned it on real lab measurements for about 37,000 structures. I tested it on 3,659 compounds it had never seen.

- **Suggesting from scratch** was the harder task. About half of the suggestions were valid molecules, and a simpler standard approach still picked the right answer more often.
- **Ranking the full list of candidates** worked well. SSTR put the right molecule first nearly 30% of the time, in its top 10 over 45% of the time, and in its top 50 nearly 70% of the time, beating the standard approach at every level.

Researchers can use SSTR from Python code or the command line.

## Tools

Python, PyTorch, transformer models, Hugging Face Tokenizers, RDKit, msBuddy.
