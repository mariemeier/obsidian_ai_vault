---
id: vlm
order: 2
core: true
name: Vision–language models (VLMs)
short: VLMs
icon: ⇄
tagline: Learn images and words in one shared space.
summary: >-
  Dual-encoder models (CLIP-style) trained on image–text pairs with a contrastive loss. Images and text land in the same
  embedding space, enabling zero-shot classification and retrieval.
howItWorks:
  - title: 1 · Paired data
    text: "Collect image–text pairs: figure + caption, X-ray + report, CT volume + report."
  - title: 2 · Two encoders
    text: An image encoder and a text encoder produce [[embedding|embeddings]] of the same size.
  - title: 3 · Contrastive alignment
    text: Matching pairs are pulled together and mismatched pairs pushed apart ([[contrastive-learning]]).
  - title: 4 · Use
    text: >-
      Classify by comparing an image embedding to text prompts ([[zero-shot]]), search ([[retrieval]]), or reuse the
      image encoder as a [[frozen-encoder]].
arch:
  - - Image
    - Text
  - - Image encoder
    - Text encoder
  - - Shared latent space
  - - Contrastive loss
diagram:
  src: assets/diagrams/family-vlm.svg
  alt: >-
    An image encoder and a text encoder map an image and its report into a shared latent space; a similarity matrix with
    a contrastive loss pulls matching pairs together. At inference, text prompts are compared with the image embedding.
  caption: "[[contrastive-learning|Contrastive]] training on image–text pairs, then [[zero-shot]] use with text prompts."
input: Image (or volume) + text
objective: Contrastive image–text alignment (InfoNCE / sigmoid), sometimes + captioning
output: Image and text embeddings in a shared space
labels: Text captions / reports (weak labels)
typicalUse: Zero-shot classification, retrieval, weak labels, image encoder for downstream heads
strengths:
  - Flexible label definitions via text prompts
  - Searchable cohorts (text → images)
  - Learns from existing reports without manual labeling
  - Image encoder is reusable like an SSL encoder
limits:
  - Depends on report/caption quality and privacy-constrained data
  - Zero-shot is prompt-sensitive and often below supervised probes
  - Typically captures coarse findings better than fine quantitative detail
  - Fewer 3D models, mostly CT
radiomicsFit: 2
keyConcepts:
  - vlm
  - contrastive-learning
  - zero-shot
  - retrieval
  - latent-space
  - multimodal-fusion
keyPapers:
  - clip
  - biomedclip
  - chexzero
  - conch
  - ct-rate
  - merlin
---

## Intro

A vision–language model has an **image encoder** and a **text encoder** trained jointly so that an image and its caption or report are close in a shared [[latent-space]] ([[contrastive-learning]]). This enables [[zero-shot]] classification with text prompts and [[retrieval]]. In medicine the pairs come from PubMed figures (BiomedCLIP), chest X-ray reports (CheXzero, BioViL-T), pathology captions (CONCH) or 3D CT with reports (CT-CLIP, Merlin).

## Radiomics note

Use the image encoder as an embedding extractor, and text prompts to create interpretable 'concept scores' (e.g. spiculation, necrosis) as extra features or for cohort audit.
