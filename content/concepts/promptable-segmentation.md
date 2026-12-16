---
id: promptable-segmentation
term: Promptable segmentation
short: Segmentation guided by a user prompt (click, box, rough mask) rather than a fixed list of classes — the SAM paradigm.
related:
  - radiomics
  - icc
  - vision-transformer
families:
  - seg
papers:
  - sam
  - medsam
---

SAM-style models separate a heavy image encoder from a light prompt encoder + mask decoder: the image is encoded once, then many prompts are decoded quickly. Medical adaptations (MedSAM, SAM-Med3D) retrain on masks from many modalities.

In radiomics they help generate or refine the ROI. Always measure how much feature values change relative to expert masks ([[icc]]) before substituting one for the other.
