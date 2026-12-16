---
id: linear-probe
term: Linear probe
short: Train only a linear classifier on top of frozen embeddings to measure how good the representation is.
related:
  - frozen-encoder
  - embedding
  - fine-tuning
families:
  - ssl
  - vlm
papers:
  - dinov2
---

A linear probe is both an evaluation protocol and a very practical baseline: if a logistic regression on frozen embeddings already works, you probably do not need heavier adaptation. It is also the fairest way to compare encoders because the head contributes little.
