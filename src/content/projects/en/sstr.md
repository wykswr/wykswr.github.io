---
title: SSTR
order: 3
meta: Spectrum2Structure Transformer Ranker · UBC · generative deep learning for science
summary: Spectrum-to-structure transformer that generates and ranks molecular candidates.
decision: Bring chemistry into encoding and validation, then pair fingerprint screening with generative reranking.
tags: [generative, inference]
---

Even with a known molecular formula, many structural isomers may fit. I independently built SSTR, from collecting and cleaning data through model pretraining, fine-tuning, inference development, and packaging a Python library and command-line tool.

## Focusing computation on promising structures

When a model generates a molecular structure one symbol at a time, a single error can invalidate the entire result. Databases such as PubChem already catalogue many common compounds. I kept the option to generate structures from scratch and adapted the same model to score existing candidates without training a separate ranker.

My two-stage design starts with local features and then compares complete structures. I retrieve candidates that match the molecular formula and screen them by similarity to the molecular fingerprint predicted from the spectrum. The generative transformer then scores each shortlisted candidate's full SMILES sequence given the spectrum and formula. This concentrates the more expensive sequence scoring on a smaller candidate set. Database ranking requires the target to be in the catalogue. Direct generation leaves room to explore structures outside it.

## Encoding spectra and chemical notation

- **Input encoding.** I used msBuddy to assign plausible neutral fragment formulas to spectral peaks, given the precursor formula and adduct type. I applied a 15 ppm mass tolerance and checked chemical feasibility. An 18-dimensional vector records the element counts in each fragment. Subtracting those counts from the precursor counts gives an 18-dimensional neutral-loss vector. I concatenated the two into a 36-dimensional representation and incorporated peak intensity and ionization mode. The encoder can use information about both what the fragment retained and what it lost.
- **Two prediction tasks.** The fingerprint model uses a multilayer perceptron to predict structural feature bits in parallel, combining Daylight, Morgan, and MACCS fingerprints. The generative model uses a transformer decoder to predict SMILES sequences step by step or score a supplied sequence.
- **Custom tokenization.** I used Hugging Face Tokenizers to tokenize molecular formulas and SMILES at the atom level while preserving bonds, branches, and ring markers. Numbers indicate atom counts in formulas but can identify ring closures in SMILES. To distinguish these meanings, I expanded non-hydrogen atoms in the formula according to their counts before appending the structure sequence.
- **Output validation.** I used beam search for direct generation. After generation, I used RDKit to check atoms, bonds, and ring closures, verify that each sequence parsed into a molecule, and check that its formula matched the precursor. I removed stereochemical information from the training data to focus on molecular connectivity.

## Training, evaluation, and software delivery

| Stage | Data and results |
| --- | --- |
| Pretraining | Simulated tandem mass spectra for 575,518 compounds from LipidBlast |
| Fine-tuning | Experimental spectra for 36,944 structures from NIST20, GNPS, BMDMS-NP, MoNA, and MassBank |
| Independent testing | 3,659 compounds with no structural overlap with the training set |
| Direct generation | The fingerprint baseline had higher top-1 accuracy. With a beam width of 30, about half of the generated sequences parsed into valid structures on average. |
| Scoring the full candidate set | The generative ranker achieved nearly 30% top-1, over 45% top-10, and nearly 70% top-50 accuracy, outperforming the fingerprint baseline at all three cutoffs. |

I packaged both direct generation and candidate ranking in SSTR. It reads spectra from MSP or MGF files, accepts a list of candidate structures in ranking mode, and returns structures and scores. Researchers can use the Python API or the command-line tool.

## Technical focus

Python, PyTorch, transformer encoders and decoders, Hugging Face Tokenizers, msBuddy, RDKit, model pretraining and fine-tuning, candidate ranking, Python packaging, command-line tools.
