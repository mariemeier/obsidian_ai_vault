---
id: med-flamingo
name: Med-Flamingo
family: vllm
year: 2023
org: Stanford / collaborators
dims: 2D
modality:
  - Multi
domain:
  - Few-shot medical VQA
params: OpenFlamingo-9B
summary: >-
  Multimodal few-shot learner: continues pretraining OpenFlamingo on interleaved medical image–text documents for
  in-context learning.
arch:
  - - Interleaved images + text
  - - Vision encoder (CLIP)
  - - Perceiver resampler
  - - LLM with gated cross-attention
  - - Generated text
training:
  strategy: >-
    Continued pretraining of OpenFlamingo on paired and interleaved medical documents (publications and textbooks) to
    support few-shot prompting.
  pretrainingTask: "Next-token prediction"
  loss: "Next-token prediction"

  objective: Next-token prediction
  data: Medical publications and textbooks (interleaved)
concepts:
  - multimodal-fusion
  - projector
  - llm
  - vllm
  - hallucination
access: open
license: Research use
links:
  code: https://github.com/snap-stanford/med-flamingo
benchmarks: []

papers:
  - med-flamingo
applications:
  - Few-shot medical VQA
  - Rationale generation
radiomics:
  score: 0
  text: Interesting for in-context learning with a few example images.
related:
  - id: llava-med
    why: Alternative architecture (projector vs cross-attention)
---

## Caveats

Research prototype; evaluation largely VQA-based.
