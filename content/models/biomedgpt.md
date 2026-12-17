---
id: biomedgpt
name: BiomedGPT
family: vllm
year: 2024
org: Lehigh Univ. / collaborators
dims: 2D
modality:
  - Multi
domain:
  - Unified biomedical vision-language-text tasks
params: 33M / 93M / 182M (S/M/B)
summary: >-
  Lightweight unified generative model that treats many biomedical vision, language and vision–language tasks as
  sequence generation.
arch:
  - - Image
    - Text instruction
  - - Image tokenizer
    - Text tokenizer
  - - Unified encoder–decoder Transformer
  - - Generated tokens (text / boxes / answers)
training:
  strategy: >-
    Multi-task pretraining and [[instruction-tuning|instruction-style tuning]] in an OFA-like unified
    sequence-to-sequence framework.
  pretrainingTask: "Sequence-to-sequence next-token prediction"
  loss: "Sequence-to-sequence next-token prediction"

  objective: Sequence-to-sequence next-token prediction
  data: Multi-source biomedical image–text corpora
concepts:
  - multimodal-fusion
  - instruction-tuning
  - vllm
  - fine-tuning
access: open
license: Non-commercial / academic
links:
  code: https://github.com/taokz/BiomedGPT
benchmarks: []

papers:
  - biomedgpt
applications:
  - Image captioning and VQA
  - Report generation
  - Multi-task biomedical text tasks
radiomics:
  score: 0
  text: Small and easy to run; useful for quick experiments with generative biomedical models.
related:
  - id: llava-med
    why: Alternative generalist biomedical model
---

## Caveats

Small models, 2D, academic licence.
