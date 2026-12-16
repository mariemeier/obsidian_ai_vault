---
id: three-families
cat: Basics
q: How do the three families differ?
families:
  - ssl
  - vlm
  - vllm
models:
  - dinov2
  - biomedclip
  - medgemma
papers: []
concepts:
  - self-supervised-learning
  - vlm
  - vllm
---

## Answer

**SSL encoders** learn from images alone and output embeddings. **VLMs** learn from image–text pairs and output embeddings in a shared image–text space. **VLLMs** attach a language model and generate free text. Moving from SSL to VLM to VLLM adds more flexibility (text prompts, then conversation) at the cost of more compute and, for VLLMs, less reliable numeric output.

## Go deeper

Use the Families page for a side-by-side table and a small decision helper.
