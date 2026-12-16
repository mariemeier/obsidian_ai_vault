---
id: vision-transformer
term: Vision Transformer (ViT)
short: A Transformer that splits an image into patches, embeds them as tokens and processes them with self-attention.
related:
  - encoder-network
  - self-distillation
  - masked-image-modeling
families:
  - ssl
  - vlm
  - vllm
papers:
  - vit
---

ViTs have become the default backbone for foundation models. Image → patch tokens (+ position information) → stack of attention blocks → a [CLS] token or pooled patch tokens as the [[embedding]]. Costs grow with the number of tokens, which is why 3D volumes use hierarchical or windowed variants (Swin) or sub-volumes.
