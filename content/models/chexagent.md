---
id: chexagent
name: CheXagent
family: vllm
year: 2024
org: Stanford AIMI
dims: 2D
modality:
  - X-ray
domain:
  - Chest X-ray interpretation
params: ~8B (vision encoder + bridge + LLM)
summary: Instruction-tuned vision–language foundation model for chest X-rays, with the CheXinstruct and CheXbench resources.
arch:
  - - Chest X-ray
    - Prompt
  - - Vision encoder
    - Tokenizer
  - - Vision–language bridge
  - - Clinical LLM
  - - Findings / answer
training:
  strategy: >-
    Pretrain the clinical LLM, train vision encoder and bridge, then [[instruction-tuning]] on a large chest-X-ray
    instruction set.
  pretrainingTask: "Next-token prediction"
  loss: "Next-token prediction"

  objective: Next-token prediction
  data: CheXinstruct (millions of instruction pairs)
concepts:
  - multimodal-fusion
  - projector
  - instruction-tuning
  - llm
  - vllm
  - hallucination
access: open
license: Research use (see model card)
links:
  weights: https://huggingface.co/StanfordAIMI/CheXagent-8b
benchmarks: []

papers:
  - chexagent
applications:
  - CXR report and finding generation
  - Visual Q&A
  - Temporal comparison
radiomics:
  score: 0
  text: CXR only; mainly an example of a domain-specific instruction-tuned model.
related:
  - id: biovil-t
    why: Contrastive CXR counterpart
  - id: rad-dino
    why: Image-only CXR encoder
---

## Caveats

Research use; hallucination risk.
