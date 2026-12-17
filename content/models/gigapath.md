---
id: gigapath
name: Prov-GigaPath
family: ssl
year: 2024
org: Providence / Microsoft Research / UW
dims: 2D
modality:
  - Pathology
domain:
  - Computational pathology
params: Tile encoder ViT-g/14 + LongNet slide encoder
summary: >-
  Whole-slide foundation model: a DINOv2 tile encoder plus a LongNet slide encoder that models the whole slide as a very
  long token sequence.
arch:
  - - Whole-slide image
  - - Tiles
  - - ViT-g tile encoder
  - - Tile embedding sequence
  - - LongNet slide encoder (MAE-style)
  - - Slide embedding
training:
  strategy: >-
    Tile encoder with DINOv2 [[self-distillation]]; slide encoder pretrained with [[masked-image-modeling|masked
    autoencoding]] using dilated attention over thousands of tiles.
  pretrainingTask: "DINOv2 (tiles) + masked autoencoding (slides)"
  loss: "DINOv2 (tiles) + masked autoencoding (slides)"

  objective: DINOv2 (tiles) + masked autoencoding (slides)
  data: ~1.3B tiles from ~171k slides (Providence)
concepts:
  - self-supervised-learning
  - self-distillation
  - masked-image-modeling
  - vision-transformer
  - embedding
  - mil
access: gated
license: See Hugging Face card (gated)
links:
  code: https://github.com/prov-gigapath/prov-gigapath
  weights: https://huggingface.co/prov-gigapath/prov-gigapath
benchmarks: []

papers:
  - gigapath
applications:
  - Slide-level cancer subtyping and mutation prediction
  - Context modeling across a full slide
radiomics:
  score: 1
  text: >-
    Shows how to move from patch embeddings to one embedding per large scan; the same idea applies to long CT/MRI
    volumes.
related:
  - id: uni
    why: Tile encoder alternative
  - id: virchow2
    why: Tile encoder alternative
---

## Caveats

Heavy compute for the slide encoder.
