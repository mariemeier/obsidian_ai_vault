---
id: frozen-encoder
term: Frozen encoder
short: >-
  Use a pretrained encoder as a fixed feature extractor: its weights are not updated; only a small head is trained on
  your data.
related:
  - linear-probe
  - fine-tuning
  - embedding
  - peft
families:
  - ssl
  - vlm
papers: []
---

With a frozen encoder you run every image once to obtain [[embedding|embeddings]], then train a light model (logistic regression, MLP, Cox model) on top. Advantages: tiny compute, no catastrophic forgetting, almost no overfitting on small cohorts, and reproducible features that can be cached.

Limitation: if your modality or task differs a lot from the pretraining data, a frozen encoder cannot adapt; consider [[fine-tuning]] or [[peft|parameter-efficient tuning]]. The evaluation protocol that measures the quality of a frozen encoder is the [[linear-probe]].
