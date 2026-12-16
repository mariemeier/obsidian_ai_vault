---
id: llava-med
name: LLaVA-Med
family: vllm
year: 2023
org: Microsoft Research
dims: 2D
modality:
  - Multi
domain:
  - Biomedical images + conversation
params: LLaVA-style, 7B–13B LLM
summary: LLaVA adapted to biomedicine using GPT-4-generated instruction conversations built from PubMed figure captions.
arch:
  - - Image
    - Question
  - - Vision encoder (CLIP ViT)
    - Tokenizer
  - - Projector
  - - LLM decoder
  - - Answer
training:
  strategy: >-
    Stage 1: biomedical concept alignment of the [[projector]] on PMC captions. Stage 2: [[instruction-tuning]] on
    synthetic multi-turn conversations.
  objective: Next-token prediction
  data: PMC-15M captions + synthetic instruction data
concepts:
  - multimodal-fusion
  - projector
  - instruction-tuning
  - llm
  - vllm
  - hallucination
  - fine-tuning
access: open
license: Research use (see repository)
links:
  code: https://github.com/microsoft/LLaVA-Med
papers:
  - llava-med
  - llava
applications:
  - Biomedical visual Q&A
  - Image description
  - Conversational exploration
radiomics:
  score: 1
  text: Useful for descriptive exploration of images and as a baseline VLLM; not for quantitative features.
related:
  - id: biomedclip
    why: Shares PMC-15M data source
  - id: medgemma
    why: More recent open medical VLLM
  - id: biomedgpt
    why: Alternative generalist biomedical model
---

## Caveats

Synthetic instructions inherit generator errors; hallucination risk.
