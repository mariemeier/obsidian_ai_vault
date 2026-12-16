---
id: vlm-without-text
cat: Basics
q: >-
  Can you use a VLM without text? If yes, how do image-encoder embeddings from a VLM differ from those of a
  self-supervised vision encoder?
families:
  - ssl
  - vlm
models:
  - biomedclip
  - biovil-t
  - dinov2
  - chexzero
papers:
  - clip
  - biovil
concepts:
  - vlm
  - embedding
  - contrastive-learning
  - frozen-encoder
  - self-supervised-learning
  - domain-shift
  - zero-shot
---

## Answer

**Yes.** At inference you can use only the **image encoder** as a [[frozen-encoder]] and ignore the text tower. That is standard for feature extraction and [[linear-probe|linear probing]] (e.g. [[biomedclip]], [[biovil-t]], [[chexzero]]).

The difference is in **what the embedding was trained to mean**:

- **VLM image encoder**: trained with [[contrastive-learning]] so image vectors align with **captions or reports** in a shared [[latent-space]]. The image tower is pushed toward semantics that co-occur with text—often coarse, reportable findings—not only toward an internal vision pretext task.
- **SSL vision encoder**: trained from **images alone** ([[self-supervised-learning]]: augmented views, self-distillation, masking). Invariances come from augmentations and architecture, not from pairing with language.

So both outputs are numeric [[embedding|embeddings]], but the geometry, robustness and what counts as “similar” can differ. For radiomics, treat them as **competing feature extractors**: same ROI preprocessing, compare on your endpoint, and watch [[domain-shift]] and stability ([[icc]])—do not assume one replaces the other without ablation.

## Go deeper

You only need text at inference if you want **[[zero-shot]] concept scores** or retrieval (compare the image embedding to text prompts). For pure prediction from ROI features, SSL and VLM image towers are both valid; many studies still benchmark against an SSL baseline such as [[dinov2]]. See [[clip]] and [[biovil]] for how the dual-encoder recipe differs from image-only SSL.