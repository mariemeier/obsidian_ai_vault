---
id: rad-dino
name: RAD-DINO
family: ssl
year: 2024
org: Microsoft Health Futures
dims: 2D
modality:
  - X-ray
domain:
  - Chest radiography
params: ViT-B/14 (~86M)
summary: >-
  DINOv2 trained purely on chest radiographs, showing that image-only SSL can match or beat text-supervised encoders on
  many CXR tasks.
arch:
  - - Chest X-ray
  - - DINOv2 ViT-B/14
  - - CLS + patch embeddings
  - - Classifier / segmentation / report-gen heads
training:
  strategy: >-
    DINOv2-style [[self-distillation]] on chest radiographs, with no text. The paper argues that dropping text
    supervision avoids dependence on report quality.
  objective: DINO + iBOT
  data: ~0.9M chest X-rays from several public datasets
concepts:
  - self-supervised-learning
  - self-distillation
  - vision-transformer
  - embedding
  - frozen-encoder
  - linear-probe
access: open
license: Research licence (see model card)
links:
  weights: https://huggingface.co/microsoft/rad-dino
papers:
  - raddino
applications:
  - CXR classification and segmentation by linear / light heads
  - Image encoder inside report-generation systems
  - Template for training your own modality-specific encoder
radiomics:
  score: 1
  text: >-
    Relevant if your cohort is chest radiographs. Mostly useful as proof that a modality-specific image-only recipe
    works.
related:
  - id: dinov2
    why: Base recipe and initialization
  - id: biovil-t
    why: Text-supervised alternative for CXR
  - id: chexzero
    why: CLIP-style alternative for CXR
---

## Caveats

Check the licence terms for your use case; coverage is 2D chest only.
