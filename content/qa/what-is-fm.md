---
id: what-is-fm
cat: Basics
q: What is a foundation model in medical imaging?
families:
  - ssl
  - vlm
  - vllm
models: []
papers:
  - bommasani2021
  - zhang-metaxas
concepts:
  - foundation-model
  - frozen-encoder
  - fine-tuning
---

## Answer

A [[foundation-model|foundation model]] is pretrained once on large and diverse data, usually without task-specific labels, then reused for many tasks: as a [[frozen-encoder]] that produces [[embedding|embeddings]], or after [[fine-tuning]]. In this knowledge base there are three families: [[self-supervised-learning|self-supervised vision encoders]], [[vlm|vision–language models]] and [[vllm|vision large language models]].

## Go deeper

The key idea is amortization: pretraining is expensive and done by a few groups; downstream experiments become cheap and need fewer labeled cases. [[bommasani2021]] introduced the term; [[zhang-metaxas]] discuss the medical-imaging-specific challenges.
