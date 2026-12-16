---
id: peft
term: Parameter-efficient fine-tuning (LoRA)
short: >-
  Adapt a large model by training a small number of added parameters (e.g. low-rank adapters) while the base weights
  stay frozen.
related:
  - fine-tuning
  - frozen-encoder
  - vllm
families:
  - vllm
papers:
  - lora
---

LoRA inserts small low-rank matrices into attention/linear layers and trains only those. Storage per task is tiny and the base model is untouched. It is the standard way to specialise a [[vllm|VLLM]] (e.g. Merlin's report generation uses a LoRA-tuned LLM) without retraining billions of parameters.
