---
id: contrastive-quick
cat: Basics
q: What is contrastive learning, in one paragraph?
families:
  - ssl
  - vlm
models:
  - fmcib
  - clip
  - biomedclip
  - ct-clip
papers:
  - simclr
  - clip
concepts:
  - contrastive-learning
  - latent-space
---

## Answer

[[contrastive-learning|Contrastive learning]] trains an encoder so that matching pairs end up close in the [[latent-space]] and non-matching pairs are far apart. In SSL the pair is two augmented views of the same image; in VLMs it is an image and its caption or report.

## Go deeper

The loss (InfoNCE) asks: among all items in the batch, which one is my partner? Augmentations define invariances, so for CT choose them carefully. [[simclr]] and [[clip]] are the two reference papers.
