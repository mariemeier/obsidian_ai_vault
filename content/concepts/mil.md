---
id: mil
term: Multiple instance learning (MIL)
short: Learn a slide- or volume-level prediction from many tile- or patch-level embeddings with only a global label.
related:
  - embedding
  - frozen-encoder
families:
  - ssl
papers:
  - uni
---

Whole-slide images are too large to encode at once, so they are cut into thousands of tiles. A pathology encoder (UNI, Virchow2) embeds each tile and an aggregator (attention-MIL, transformer) pools them into a slide-level prediction. The same idea applies to large CT volumes tiled into sub-volumes.
