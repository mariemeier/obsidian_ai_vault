---
id: risks
cat: Practice
q: What are the main pitfalls when using foundation models?
families:
  - ssl
  - vlm
  - vllm
models: []
papers:
  - fairmedfm
  - zhang-metaxas
concepts:
  - data-leakage
  - domain-shift
  - hallucination
---

## Answer

(1) [[data-leakage|Pretraining leakage]] between model data and your test set; (2) [[domain-shift]] across scanners and sites; (3) preprocessing mismatch with the model's training; (4) [[hallucination]] in generative models; (5) licence limits; (6) performance reported on curated benchmarks that does not transfer.

## Go deeper

[[fairmedfm]] shows how models behave differently across subgroups and datasets.
