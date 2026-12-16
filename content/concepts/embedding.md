---
id: embedding
term: Embedding
short: A fixed-length vector that summarizes an image, patch, volume or text. Similar content gives nearby vectors.
related:
  - latent-space
  - frozen-encoder
  - linear-probe
  - radiomics
families:
  - ssl
  - vlm
  - vllm
papers: []
---

An embedding is the output of an encoder: for example a 768-dimensional vector for a CT lesion patch. It lives in the [[latent-space]]. Embeddings can be fed to a simple classifier or survival model, compared with cosine similarity for retrieval, or compared with text embeddings in a [[vlm|vision–language model]].

For radiomics, an embedding plays the role that the hundreds of handcrafted features (shape, first-order, texture) play in a classical pipeline — with two differences: dimensions have no direct clinical meaning, and the vector depends on the pretrained model and its preprocessing. That is why robustness checks ([[icc]]) matter.
