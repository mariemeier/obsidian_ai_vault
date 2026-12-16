---
id: contrastive-learning
term: Contrastive learning
short: >-
  Train an encoder so that matching pairs (two views of one image, or an image and its caption) end up close in latent
  space and non-matching pairs end up far apart.
related:
  - latent-space
  - embedding
  - self-supervised-learning
  - zero-shot
  - vlm
families:
  - ssl
  - vlm
papers:
  - simclr
  - clip
  - siglip
diagram:
  src: assets/diagrams/concept-contrastive-learning.svg
  alt: >-
    Left: positive pairs are two views of one image or an image and its report; negatives are other items in the batch.
    Right: in the latent space the anchor is pulled towards its positive and pushed away from the negatives.
  caption: Where positive and negative pairs come from, and what the loss does in the latent space.
---

Contrastive learning shapes the [[latent-space]] with pairs. A 'positive' pair should be close, 'negatives' should be far. The usual loss is InfoNCE: for each item in a batch, identify its true partner among all other items.

- **Vision-only SSL**: positives are two augmentations of the same image (SimCLR, MoCo). The augmentations decide what the model becomes invariant to, so for CT you must be careful with intensity and crop augmentations.
- **Vision–language**: positives are an image and its caption or report (CLIP, BiomedCLIP, CT-CLIP). Negatives are the other captions in the batch.

Practical notes: classic contrastive training likes large batches (many negatives). SigLIP replaces the softmax with a pairwise sigmoid loss, which relaxes this. Use the 'Models using it' list below to see which models in this knowledge base are trained this way.
