---
id: virchow2
name: Virchow2
family: ssl
year: 2024
org: Paige / Microsoft Research
dims: 2D
modality:
  - Pathology
domain:
  - Computational pathology
params: ViT-H/14 (~632M); Virchow2G ~1.9B
summary: Large pathology foundation model trained on millions of slides at mixed magnifications; successor of Virchow.
arch:
  - - Whole-slide image
  - - Tiles at mixed magnification
  - - ViT-H encoder
  - - Tile embeddings
  - - Aggregator + task head
training:
  strategy: >-
    DINOv2-style [[self-distillation]] with pathology-specific augmentations and regularization, scaled to millions of
    slides.
  objective: DINOv2-derived
  data: ~3.1M whole-slide images, mixed magnification
concepts:
  - self-supervised-learning
  - self-distillation
  - vision-transformer
  - embedding
  - frozen-encoder
  - mil
access: gated
license: CC-BY-NC-ND 4.0 (request access)
links:
  weights: https://huggingface.co/paige-ai/Virchow2
papers:
  - virchow2
  - virchow
applications:
  - Pan-cancer detection
  - Biomarker prediction from H&E
  - Slide-level aggregation pipelines
radiomics:
  score: 1
  text: "Useful as a scaling reference: how data volume and mixed resolution change features."
related:
  - id: uni
    why: Peer pathology encoder
  - id: gigapath
    why: Peer pathology encoder with slide-level modeling
---

## Caveats

Gated weights, non-commercial licence.
