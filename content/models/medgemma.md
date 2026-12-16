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
  strategy: >-
    Start from Gemma 3, adapt the vision encoder to medical images (MedSigLIP) and continue multimodal training with
    medical data ([[instruction-tuning]] included).
  objective: Next-token prediction
  data: De-identified medical image–text and text corpora (see report)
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
