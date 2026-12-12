---
title: HairDB
order: 5
meta: UBC · fall 2022 · data engineering and full-stack development
summary: Searchable database of hair-related chemicals curated from the literature.
decision: Turn findings scattered across the literature into a searchable resource for researchers.
tags: [text-mining, full-stack]
links:
  - label: hairdb.ca
    href: https://www.hairdb.ca/
---

I designed and built HairDB so researchers could look up chemicals associated with human hair and use those records to annotate mass spectrometry data. Researchers are interested in substances produced by the body as well as compounds that may come from environmental exposure or hair care products.

Our team mined more than 34 million PubMed abstracts and 5.2 million full-text articles from PubMed Central. We combined keyword filtering with manual review by domain experts to curate 4,184 distinct hair-related chemicals reported in the literature. Additional sources covered 768 ingredients associated with hair care products, 29 organic aerosol biomarkers, and 3,679 potential exposure chemicals from T3DB.

I built a searchable web database from the curated records so researchers could investigate possible sources of chemical signals in hair. Potential applications include environmental exposure research and helping hair care product developers understand the chemical composition of hair.

## Technical focus

Literature mining, keyword matching, manual quality checks, integration of heterogeneous data, database and full-stack web development.
