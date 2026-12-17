---
id: pubmedclip
name: PubMedCLIP
family: vlm
year: 2021
org: Eslami, de Melo, Meinel
dims: 2D
modality:
  - Multi
domain:
  - Radiology image–caption pairs
params: CLIP backbone
summary: CLIP fine-tuned on radiology figures and captions, evaluated mostly for medical visual question answering.
arch:
  - - Radiology image
    - Caption
  - - CLIP image encoder
    - CLIP text encoder
  - - Shared latent space
  - - Contrastive loss
training:
  strategy: Continue CLIP's [[contrastive-learning|contrastive]] training on a medical image–caption dataset.
  pretrainingTask: "InfoNCE"
  loss: "InfoNCE"

  objective: InfoNCE
  data: ROCO radiology image–caption pairs
concepts:
  - contrastive-learning
  - zero-shot
  - embedding
  - vlm
  - fine-tuning
access: open
license: Open (see repository)
links:
  code: https://github.com/sarahESL/PubMedCLIP
benchmarks: []

papers:
  - pubmedclip
applications:
  - Medical VQA encoders
  - Small-scale radiology retrieval
radiomics:
  score: 0
  text: Historical stepping stone; prefer BiomedCLIP or newer encoders.
related:
  - id: clip
    why: Initialization
  - id: biomedclip
    why: Larger-scale successor
---

## Caveats

Small training set compared with newer medical CLIPs.
