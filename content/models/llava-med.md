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
  strategy: Two-stage curriculum on PMC captions then GPT-4 synthetic conversations (Stage 1 alignment, Stage 2 [[instruction-tuning]]).
  pretrainingTask: Stage 1 — caption-style alignment of vision encoder to LLM; Stage 2 — follow multimodal chat instructions.
  loss: Causal next-token prediction on multimodal sequences
  objective: Causal next-token prediction on multimodal sequences
  data: PMC-15M captions + 60K synthetic instruction conversations (60K-IM)
benchmarks:
  - task: Radiology VQA (closed-set questions)
    dataset: VQA-RAD
    metric: accuracy (%)
    value: "87.11"
    baseline: BiomedCLIP
    baselineValue: "82.05"
    setting: Fine-tuned LLaVA-Med (BioMedCLIP vision encoder; Table 4a)
    source:
      paper: llava-med
      loc: Table 4a
  - task: Biomedical visual chat (GPT-4 relative score)
    dataset: In-house biomedical visual conversation eval
    metric: GPT-4 relative score (%)
    value: "50.2"
    baseline: LLaVA (general domain)
    baselineValue: "49.4"
    setting: Best 60K-IM model vs general LLaVA (Table 1)
    source:
      paper: llava-med
      loc: Table 1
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
