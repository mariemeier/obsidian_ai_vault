---
id: vlm
term: Vision–language model (VLM)
short: >-
  A model that aligns images and text in one embedding space, typically with two encoders trained contrastively
  (CLIP-style).
related:
  - contrastive-learning
  - zero-shot
  - retrieval
  - vllm
families:
  - vlm
papers:
  - clip
---

In this knowledge base 'VLM' means the **contrastive dual-encoder** family: an image encoder and a text encoder trained so that matching image–caption pairs are close in a shared [[latent-space]]. They produce embeddings (not free text) and enable [[zero-shot]] classification and [[retrieval]].

Generative models that produce text are covered by [[vllm|VLLMs]]. Some systems (Merlin, CoCa-based CONCH) mix both ideas.
