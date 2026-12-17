---
id: medsiglip
name: MedSigLIP
family: vlm
year: 2025
org: Google (Health AI Developer Foundations)
dims: 2D
modality:
  - Multi
domain:
  - Radiology, pathology, dermatology, ophthalmology
params: ~400M image encoder + text encoder
summary: SigLIP encoder adapted to medical images; also serves as the vision encoder of MedGemma.
arch:
  - - Medical image
    - Text
  - - SigLIP image encoder
    - Text encoder
  - - Shared latent space
  - - Pairwise sigmoid loss
training:
  strategy: Sigmoid-loss [[contrastive-learning|contrastive]] training (SigLIP) adapted to several medical domains.
  pretrainingTask: "Pairwise sigmoid loss"
  loss: "Pairwise sigmoid loss"

  objective: Pairwise sigmoid loss
  data: De-identified medical image–text data (see MedGemma report)
concepts:
  - contrastive-learning
  - zero-shot
  - retrieval
  - embedding
  - vlm
  - vision-transformer
  - frozen-encoder
access: gated
license: Health AI Developer Foundations terms (gated)
links:
  weights: https://huggingface.co/google/medsiglip-448
benchmarks: []

papers:
  - medgemma
  - siglip
applications:
  - Zero-shot and linear-probe classification
  - Retrieval across modalities
  - Vision tower for medical VLLMs
radiomics:
  score: 2
  text: Strong, relatively light 2D encoder for slice or key-slice embeddings; also gives zero-shot concept scores.
related:
  - id: medgemma
    why: VLLM built on this encoder
  - id: biomedclip
    why: Earlier medical CLIP
---

## Caveats

2D, resized input; check terms of use.
