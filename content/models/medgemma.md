---
id: medgemma
name: MedGemma
family: vllm
year: 2025
org: Google (Health AI Developer Foundations)
dims: 2D
modality:
  - Multi
domain:
  - Medical images + text
params: 4B multimodal; 27B text / multimodal variants
summary: Open-weight Gemma-based medical models. The multimodal variant uses MedSigLIP as its vision encoder.
arch:
  - - Medical image
    - Prompt
  - - MedSigLIP encoder
    - Tokenizer
  - - Projector
  - - Gemma LLM
  - - Answer / report
training:
  strategy: Gemma 3 + MedSigLIP vision encoder, multimodal pretraining, then distillation and RL post-training on medical data.
  pretrainingTask: Continue Gemma 3 with interleaved medical image–text pairs; surface capabilities via distillation and RL ([[instruction-tuning]]).
  loss: Causal next-token prediction (multimodal LM) + RL reward optimization
  objective: Causal next-token prediction (multimodal LM) + RL reward optimization
  data: De-identified medical image–text and text corpora (see technical report Table 1)
benchmarks:
  - task: USMLE-style medical QA
    dataset: MedQA (4-option test set)
    metric: accuracy (%)
    value: "64.4"
    baseline: Gemma 3 4B
    baselineValue: "50.7"
    setting: MedGemma 4B out-of-the-box (Table 3)
    source:
      paper: medgemma
      loc: Table 3
concepts:
  - multimodal-fusion
  - projector
  - instruction-tuning
  - llm
  - vllm
  - peft
  - fine-tuning
access: gated
license: Health AI Developer Foundations terms (gated)
links:
  weights: https://huggingface.co/google/medgemma-4b-it
papers:
  - medgemma
applications:
  - Radiology and pathology VQA
  - Report drafting
  - Base model for task-specific fine-tuning
radiomics:
  score: 1
  text: Practical open VLLM to fine-tune (LoRA) for structured extraction or report drafting around your pipeline.
related:
  - id: medsiglip
    why: Its vision encoder
  - id: llava-med
    why: Earlier open medical VLLM
  - id: med-palm-m
    why: Closed predecessor line
---

## Caveats

2D, validate before clinical use. Developer-facing, not a medical device.
