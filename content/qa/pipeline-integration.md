---
id: pipeline-integration
cat: Radiomics
q: Where do foundation models plug into a radiomics pipeline?
families:
  - ssl
  - vlm
  - vllm
  - seg
models:
  - medsam
  - fmcib
  - medgemma
papers:
  - lambin2012
concepts:
  - radiomics
---

## Answer

At three places: **ROI generation** (promptable segmentation), **feature extraction** (SSL / VLM embeddings or concept scores) and **annotation / report parsing** (VLLM). The Radiomics applications page shows each step with the effect of each family.

## Go deeper

The most direct experiment is feature extraction, since it can be tested by swapping a single block of the pipeline.
