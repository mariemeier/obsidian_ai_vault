---
id: clip
name: CLIP
family: vlm
year: 2021
org: OpenAI
dims: 2D
modality:
  - General
domain:
  - General-purpose (natural images)
params: ResNet / ViT image tower + Transformer text tower
summary: "The blueprint of vision–language dual encoders: align images and captions in one space with a contrastive loss."
arch:
  - - Image
    - Caption
  - - Image encoder
    - Text encoder
  - - Shared latent space
  - - Symmetric InfoNCE over batch
training:
  strategy: >-
    Batch-wise [[contrastive-learning]]: each image must pick its own caption among all captions in the batch, and vice
    versa.
  pretrainingTask: "Symmetric InfoNCE"
  loss: "Symmetric InfoNCE"

  objective: Symmetric InfoNCE
  data: ~400M web image–text pairs
concepts:
  - contrastive-learning
  - zero-shot
  - latent-space
  - embedding
  - retrieval
  - vlm
  - vision-transformer
access: open
license: MIT
links:
  code: https://github.com/openai/CLIP
benchmarks: []

papers:
  - clip
applications:
  - Zero-shot classification by text prompts
  - Initialization of medical CLIP variants and VLLM vision towers
radiomics:
  score: 0
  text: "Not medical, but the concept to understand: it explains how every medical CLIP-style model below works."
related:
  - id: biomedclip
    why: CLIP recipe on PubMed figures
  - id: pubmedclip
    why: CLIP fine-tuned on radiology
  - id: medsiglip
    why: Sigmoid-loss successor, medical-tuned
---

## Caveats

Natural-image domain only.
