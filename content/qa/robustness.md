---
id: robustness
cat: Radiomics
q: How do I test the robustness of embeddings like radiomic features?
families:
  - ssl
  - seg
models:
  - fmcib
  - medsam
papers:
  - pyradiomics
  - orlhac2018
concepts:
  - icc
  - harmonization
  - domain-shift
---

## Answer

Use the same logic as feature-level [[icc]] filtering: perturb the ROI (re-segmentation, expert vs automatic mask, shifted seed points, different crops), re-compute embeddings, and measure agreement. Keep only the dimensions or summary scores that are reproducible, and test across scanners ([[harmonization]]).

## Go deeper

If you plan to substitute automatic masks for expert masks, test with both feature-level ICC and downstream endpoint performance.
