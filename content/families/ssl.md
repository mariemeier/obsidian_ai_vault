---
id: ssl
order: 1
core: true
name: Self-supervised vision encoders
short: SSL encoders
icon: ◎
tagline: Learn to see from images alone.
summary: >-
  Encoders pretrained on large unlabeled image collections with contrastive, self-distillation or masked-reconstruction
  objectives. They output embeddings you can reuse with a light prediction head.
howItWorks:
  - title: 1 · Pretext task
    text: "Create a training signal from unlabeled images: two augmented views to match, or hidden patches to reconstruct."
  - title: 2 · Encoder
    text: >-
      A CNN or [[vision-transformer|Vision Transformer]] maps each image (or 3D patch) to an [[embedding]] in a learned
      [[latent-space]].
  - title: 3 · Reuse
    text: >-
      Freeze the encoder and train a small head ([[linear-probe]], Cox model, MIL aggregator), or
      [[fine-tuning|fine-tune]] when you have enough labeled data.
arch:
  - - Unlabeled images
  - - Augment / mask
  - - Encoder (ViT / CNN)
  - - Pretext loss
  - - Embedding
diagram:
  src: assets/diagrams/family-ssl.svg
  alt: >-
    Two augmented views of an unlabeled image go through a shared encoder; a pretext loss trains it. Afterwards the
    frozen encoder feeds a light prediction head.
  caption: Pretraining with a pretext loss, then reuse as a [[frozen-encoder]] with a light head.
input: Image, tile or 3D patch
objective: Contrastive, self-distillation or masked reconstruction
output: Embedding vector (per image / patch / tile)
labels: None for pretraining
typicalUse: Frozen features + light head; initialization for fine-tuning; patch features for MIL
strengths:
  - Needs no labels or reports
  - Features are well suited to linear probing and survival modeling
  - Small, cheap to run once embeddings are cached
  - Modality-specific variants exist (CXR, pathology, retina, CT lesions)
limits:
  - Embeddings are not directly interpretable
  - No text interface (no zero-shot, no report generation)
  - 3D / MRI coverage is still fragmented
  - Sensitive to preprocessing and domain shift
radiomicsFit: 3
keyConcepts:
  - self-supervised-learning
  - contrastive-learning
  - self-distillation
  - masked-image-modeling
  - embedding
  - frozen-encoder
  - linear-probe
  - mil
keyPapers:
  - simclr
  - dino
  - dinov2
  - mae
  - fmcib
  - ctfm
  - uni
---

## Intro

A self-supervised vision encoder is trained **without labels or text**: the supervisory signal is built from the images themselves ([[contrastive-learning]], [[self-distillation]], [[masked-image-modeling]]). After pretraining you keep the encoder and discard the pretext head. The encoder turns a 2D image, a tile, or a 3D lesion patch into an [[embedding]] that can be used as a [[frozen-encoder]] or [[fine-tuning|fine-tuned]].

## Radiomics note

Closest to 'deep radiomics': an ROI or lesion patch becomes an embedding that replaces or complements handcrafted IBSI features.
