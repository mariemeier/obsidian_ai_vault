---
id: embedding-meaning
cat: Basics
q: What does an embedding actually represent?
families:
  - ssl
  - vlm
models:
  - dinov2
  - fmcib
papers: []
concepts:
  - embedding
  - latent-space
  - domain-shift
---

## Answer

An [[embedding]] is a vector in the [[latent-space]] that summarizes what the encoder considers relevant about the input. Its individual dimensions have no human meaning; what matters is that similar inputs are close.

## Go deeper

Sanity check: visualize embeddings with UMAP, coloured by scanner and by outcome. If the structure follows the scanner, you have a [[domain-shift]] problem.
