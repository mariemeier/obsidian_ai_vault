---
id: med-palm-m
name: Med-PaLM M
family: vllm
year: 2023
org: Google Research / DeepMind
dims: 2D
modality:
  - Multi
domain:
  - Generalist biomedical AI (imaging, genomics, text)
params: PaLM-E, up to 562B
summary: >-
  Generalist multimodal biomedical model using one set of weights for many tasks. Closed, but an influential capability
  reference.
arch:
  - - Image / genomic / text input
  - - ViT encoder
  - - Projection to LLM tokens
  - - PaLM LLM
  - - Text output
training:
  strategy: >-
    Instruction-style [[fine-tuning]] of PaLM-E on MultiMedBench, a benchmark covering radiology, pathology, dermatology
    and genomics.
  pretrainingTask: "Next-token prediction"
  loss: "Next-token prediction"

  objective: Next-token prediction
  data: MultiMedBench
concepts:
  - multimodal-fusion
  - instruction-tuning
  - fine-tuning
  - llm
  - vllm
access: closed
license: Not released
links: {}
benchmarks: []

papers:
  - med-palm-m
applications:
  - Generalist biomedical Q&A and report generation (research reference)
radiomics:
  score: 0
  text: Closed; useful only as a benchmark for what generalist models can do.
related:
  - id: medgemma
    why: Open Google successor line
---

## Caveats

Weights are not available.
