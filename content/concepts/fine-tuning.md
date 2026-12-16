---
id: fine-tuning
term: Fine-tuning
short: Continue training a pretrained model on your own labeled data, updating some or all weights.
related:
  - frozen-encoder
  - peft
  - linear-probe
  - domain-shift
families:
  - ssl
  - vlm
  - vllm
papers: []
---

Full fine-tuning updates every weight; it can reach the best accuracy but needs more labeled data, careful learning rates, and risks overfitting and forgetting. Intermediate options: unfreeze only the last blocks, or use [[peft|parameter-efficient fine-tuning]] (LoRA).

Rule of thumb for small radiomics cohorts: start with a [[frozen-encoder]] + [[linear-probe]], and only fine-tune if the gap to a strong baseline justifies it and you can validate externally.
