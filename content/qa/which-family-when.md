---
id: which-family-when
cat: Basics
q: Which family should I use for which problem?
families:
  - ssl
  - vlm
  - vllm
  - seg
models:
  - fmcib
  - ct-clip
  - medgemma
  - medsam
papers: []
concepts:
  - radiomics
---

## Answer

Need numeric features for a prediction model → **SSL encoder** (or the image tower of a VLM). Need text-defined concepts, retrieval or cohort search → **VLM**. Need explanations, question answering, report drafting or extraction → **VLLM**. Need a mask → **promptable segmentation**.

## Go deeper

In practice the combination is common: segmentation model → ROI, SSL encoder → embedding, VLM → concept scores for interpretability, VLLM → report/structured-extraction front-end.
