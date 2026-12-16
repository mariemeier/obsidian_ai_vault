---
id: foundation-model
term: Foundation model
short: >-
  A large model pretrained on broad data (usually without task-specific labels) that can be adapted to many downstream
  tasks.
related:
  - self-supervised-learning
  - embedding
  - fine-tuning
  - frozen-encoder
families:
  - ssl
  - vlm
  - vllm
papers:
  - bommasani2021
---

A foundation model is pretrained once on very large, diverse data and then reused for many tasks, either as a fixed feature extractor ([[frozen-encoder]]) or after adaptation ([[fine-tuning]]).

In this knowledge base three families are covered: [[self-supervised-learning|self-supervised vision encoders]], [[vlm|vision–language models]] and [[vllm|vision large language models]]. Promptable segmentation models are listed as an adjacent family because they are often used upstream of radiomics.

What makes a model 'foundational' is less its size than the reuse pattern: one expensive pretraining, many cheap downstream experiments.
