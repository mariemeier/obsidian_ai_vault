---
id: encoder-network
term: Encoder
short: The network (CNN or Transformer) that maps raw input to an embedding.
related:
  - embedding
  - vision-transformer
  - frozen-encoder
families:
  - ssl
  - vlm
  - vllm
papers: []
---

Encoders are the reusable part of most foundation models. In a dual-encoder [[vlm|VLM]] there is an image encoder and a text encoder; in a [[vllm|VLLM]] the vision encoder feeds a language model through a [[projector]].
