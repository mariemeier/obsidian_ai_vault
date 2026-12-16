---
id: radiomics-replace
cat: Radiomics
q: Can foundation-model embeddings replace handcrafted radiomics?
families:
  - ssl
models:
  - fmcib
  - ct-fm
papers:
  - fmcib
  - pyradiomics
concepts:
  - radiomics
  - ibsi
  - embedding
---

## Answer

They can **complement or replace** them, with trade-offs: embeddings often perform better with small data and capture more complex patterns, but lose interpretability and standardization ([[ibsi]]). A pragmatic design is to compute both on the same ROIs and compare, and to test a hybrid.

## Go deeper

[[fmcib]] reports improvements over handcrafted features and over training from scratch for several cancer-imaging tasks, especially with limited labels. Treat such results as hypotheses for your cohort, and re-test.
