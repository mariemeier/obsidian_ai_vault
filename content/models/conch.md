---
id: conch
name: CONCH
family: vlm
year: 2024
org: Mahmood Lab (Harvard / BWH)
dims: 2D
modality:
  - Pathology
domain:
  - Computational pathology
params: ViT-B/16 + text Transformer (CoCa-style)
summary: >-
  Pathology vision–language model trained with both contrastive and captioning objectives on over a million
  image–caption pairs.
arch:
  - - Pathology image
    - Caption
  - - ViT image encoder
    - Text encoder
  - - Contrastive alignment
  - - + caption decoder (CoCa)
training:
  strategy: "CoCa-style: [[contrastive-learning|contrastive]] image–text alignment plus an autoregressive captioning loss."
  pretrainingTask: "Contrastive + captioning"
  loss: "Contrastive + captioning"

  objective: Contrastive + captioning
  data: ~1.17M pathology image–caption pairs
concepts:
  - contrastive-learning
  - zero-shot
  - retrieval
  - embedding
  - vlm
  - vision-transformer
access: gated
license: CC-BY-NC-ND 4.0 (request access)
links:
  code: https://github.com/mahmoodlab/CONCH
  weights: https://huggingface.co/MahmoodLab/CONCH
benchmarks: []

papers:
  - conch
applications:
  - Zero-shot slide and tile classification
  - Image–text retrieval
  - Segmentation and captioning
radiomics:
  score: 0
  text: Pathology. Illustrates a VLM combining contrastive and generative training.
related:
  - id: uni
    why: Vision-only counterpart from the same lab
  - id: plip
    why: Smaller pathology VLM
---

## Caveats

Gated weights, non-commercial licence.
