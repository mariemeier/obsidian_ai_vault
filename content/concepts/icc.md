---
id: icc
term: ICC / feature robustness
short: >-
  Intraclass correlation: a measure of how reproducible a feature is under perturbation (re-segmentation, rescan,
  different reader).
related:
  - radiomics
  - harmonization
  - promptable-segmentation
  - domain-shift
families:
  - ssl
  - seg
papers:
  - pyradiomics
---

In radiomics, features are commonly filtered by ICC across segmentations (e.g. expert vs. automatic mask) or test–retest scans. The same protocol can test whether foundation-model embeddings are stable: compute embeddings under perturbed masks/crops, shifted seed points and scanner changes, and keep only dimensions (or summaries) that stay reproducible.
