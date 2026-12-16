---
id: interpretability
cat: Radiomics
q: How can I make embeddings more interpretable?
families:
  - vlm
  - ssl
models:
  - biomedclip
  - merlin
  - ct-clip
papers: []
concepts:
  - zero-shot
  - retrieval
---

## Answer

Three options: (1) use VLM **concept scores** from text prompts ([[zero-shot]]); (2) show **nearest neighbours** via [[retrieval]]; (3) combine embeddings with a few handcrafted or clinical variables so the model has understandable components.

## Go deeper

Saliency maps are available for ViTs and CNNs, but should be treated as a sanity check rather than as an explanation.
