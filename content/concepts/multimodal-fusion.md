---
id: multimodal-fusion
term: Multimodal fusion
short: Combining information from several modalities (images, text, tabular clinical data, genomics) in one model.
related:
  - projector
  - vllm
  - embedding
families:
  - vlm
  - vllm
papers: []
---

Common strategies:

- **Early fusion**: concatenate inputs or low-level features before modeling.
- **Late fusion**: model each modality separately and combine predictions or embeddings (e.g. concatenate an image [[embedding]] with age, stage and lab values, then fit a Cox model).
- **Cross-attention / token fusion**: a [[projector]] turns image features into tokens that a language model attends to, as in [[vllm|VLLMs]].

For small radiomics cohorts, late fusion of frozen embeddings with clinical variables is usually the most robust starting point.
