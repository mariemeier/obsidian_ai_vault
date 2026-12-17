---
id: dinov2
name: DINOv2
family: ssl
year: 2023
org: Meta AI
dims: 2D
modality:
  - General
domain:
  - General-purpose (natural images)
params: ViT-S/B/L/g (21M – 1.1B)
summary: >-
  General-purpose self-supervised ViT whose frozen features are strong on many tasks; the recipe behind several medical
  encoders.
arch:
  - - Image crops
  - - ViT (patch tokens)
  - - Student ⇄ EMA teacher
  - - CLS + patch embeddings
training:
  strategy: "[[self-distillation]] with an image-level (DINO) and a patch-level (iBOT) objective on a curated dataset."
  pretrainingTask: "DINO + iBOT + KoLeo regularizer"
  loss: "DINO + iBOT + KoLeo regularizer"

  objective: DINO + iBOT + KoLeo regularizer
  data: LVD-142M curated natural images
concepts:
  - self-supervised-learning
  - self-distillation
  - masked-image-modeling
  - vision-transformer
  - embedding
  - frozen-encoder
  - linear-probe
access: open
license: Apache-2.0
links:
  code: https://github.com/facebookresearch/dinov2
benchmarks: []

papers:
  - dinov2
  - dino
applications:
  - Frozen feature extractor for 2D slices or ROI crops
  - Backbone that domain-specific encoders build on (RAD-DINO, UNI, Virchow2)
radiomics:
  score: 2
  text: >-
    A strong generic baseline: run it on 2D slices or tri-planar crops of the ROI. Any medical encoder should be
    compared against it.
related:
  - id: rad-dino
    why: Same recipe, trained on chest X-rays
  - id: uni
    why: Same recipe, trained on pathology
  - id: retfound
    why: Alternative SSL recipe (masked reconstruction)
---

## Architecture note

Smaller ViTs are distilled from the giant ViT-g model.

## Caveats

Trained on natural images only; 3D data must be handled slice-wise or as multi-planar views.
