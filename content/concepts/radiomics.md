---
id: radiomics
term: Radiomics
short: High-throughput extraction of quantitative features from medical images to predict clinical endpoints.
related:
  - ibsi
  - icc
  - harmonization
  - embedding
families:
  - ssl
  - vlm
  - vllm
  - seg
papers:
  - lambin2012
  - pyradiomics
---

Classical radiomics: segment a region of interest, compute standardized handcrafted features (shape, intensity, texture — see [[ibsi]]) with tools like PyRadiomics, select stable features ([[icc]], [[harmonization]]), and fit a statistical or machine-learning model.

'Deep radiomics' replaces or augments the handcrafted features with [[embedding|embeddings]] from a pretrained model. See the Radiomics applications section for concrete integration patterns for each family.
