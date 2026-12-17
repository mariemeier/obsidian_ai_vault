---
id: medclip
name: MedCLIP
family: vlm
year: 2022
org: UIUC / collaborators
dims: 2D
modality:
  - X-ray
domain:
  - Chest X-ray + reports (unpaired)
params: Swin / ViT image encoder + BioClinicalBERT
summary: >-
  Decouples images and reports so that unpaired data can be used, with a soft semantic-matching loss to avoid false
  negatives.
arch:
  - - Chest X-ray
    - Report
  - - Image encoder
    - Text encoder
  - - Shared latent space
  - - Semantic-matching contrastive loss (UMLS labels)
training:
  strategy: >-
    [[contrastive-learning|Contrastive]] learning with soft targets from medical-knowledge-based labels, allowing any
    image to be matched with any report.
  pretrainingTask: "Semantic-matching loss"
  loss: "Semantic-matching loss"

  objective: Semantic-matching loss
  data: CheXpert + MIMIC-CXR (unpaired)
concepts:
  - contrastive-learning
  - zero-shot
  - embedding
  - vlm
access: open
license: Open (see repository)
links:
  code: https://github.com/RyanWangZf/MedCLIP
benchmarks: []

papers:
  - medclip
applications:
  - Zero-shot CXR classification
  - Image–text retrieval with limited paired data
radiomics:
  score: 0
  text: Interesting for the idea of using knowledge-derived soft labels to handle false negatives in contrastive learning.
related:
  - id: chexzero
    why: Another CXR CLIP-style model
  - id: biovil-t
    why: CXR vision–language with temporal context
---

## Caveats

Chest X-ray only.
