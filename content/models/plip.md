---
id: plip
name: PLIP
family: vlm
year: 2023
org: Stanford (Zou lab)
dims: 2D
modality:
  - Pathology
domain:
  - Pathology images + social-media captions
params: CLIP ViT-B/32 fine-tuned
summary: CLIP fine-tuned on pathology images paired with text curated from medical Twitter.
arch:
  - - Pathology image
    - Caption
  - - ViT image encoder
    - Text encoder
  - - Shared latent space
  - - Contrastive loss
training:
  strategy: "[[contrastive-learning|Contrastive]] fine-tuning of CLIP on OpenPath."
  pretrainingTask: "InfoNCE"
  loss: "InfoNCE"

  objective: InfoNCE
  data: "OpenPath: ~200k pathology image–text pairs"
concepts:
  - contrastive-learning
  - zero-shot
  - retrieval
  - embedding
  - vlm
  - fine-tuning
access: open
license: Open (see model card)
links:
  weights: https://huggingface.co/vinid/plip
benchmarks: []

papers:
  - plip
applications:
  - Zero-shot tissue classification
  - Image and text retrieval
radiomics:
  score: 0
  text: Pathology; mostly of conceptual interest.
related:
  - id: conch
    why: Larger pathology VLM
  - id: clip
    why: Initialization
---

## Caveats

Social-media captions can be noisy.
