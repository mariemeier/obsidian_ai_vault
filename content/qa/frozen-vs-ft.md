---
id: frozen-vs-ft
cat: Practice
q: "Frozen encoder, linear probe or fine-tuning: how do I choose?"
families:
  - ssl
  - vlm
models:
  - retfound
  - dinov2
  - fmcib
papers:
  - mae
  - dinov2
concepts:
  - frozen-encoder
  - linear-probe
  - fine-tuning
  - peft
---

## Answer

Start with a [[frozen-encoder]] and a [[linear-probe]]: it is cheap, reproducible and hard to overfit. Move to [[fine-tuning]] (or [[peft|LoRA]]) only if the frozen baseline is clearly insufficient and you have enough labeled data and an external validation set.

## Go deeper

MAE-style models such as [[retfound]] often benefit more from fine-tuning than DINO-style models, whose frozen features are usually strong.
