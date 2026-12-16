---
id: latent-space
term: Latent space
short: >-
  The learned high-dimensional space where embeddings live. Distances and directions in it encode learned notions of
  similarity.
related:
  - embedding
  - contrastive-learning
  - zero-shot
  - domain-shift
families:
  - ssl
  - vlm
papers: []
---

'Latent' means not directly observed: the axes are learned, not defined by humans. The geometry is what matters — neighbouring points correspond to images the model considers similar.

In a [[vlm|vision–language model]] images and text share one latent space, which is what makes [[zero-shot]] classification possible: embed the sentence 'spiculated nodule' and find the closest images, or the closest sentence to an image.

Useful sanity checks: project embeddings with UMAP/PCA and colour by scanner, site or acquisition protocol. If points cluster by scanner rather than by biology, expect [[domain-shift]] problems.
