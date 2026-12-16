---
id: data-leakage
term: Pretraining data leakage
short: >-
  When your test data (or its reports/images) was already seen during the foundation model's pretraining, inflating
  results.
related:
  - domain-shift
  - radiomics
families:
  - ssl
  - vlm
  - vllm
papers: []
---

Public datasets such as MIMIC-CXR, TCIA collections, DeepLesion or TCGA are widely used for pretraining. If your evaluation cohort overlaps, performance estimates are optimistic. Check each model's pretraining sources, prefer held-out institutional data for final validation, and report the overlap risk.
