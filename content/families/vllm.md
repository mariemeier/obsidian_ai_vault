---
id: vllm
order: 3
core: true
name: Vision large language models (VLLMs)
short: VLLMs
icon: ✎
tagline: Look at the image, then talk about it.
summary: >-
  A vision encoder plus a projector plus a large language model. Instruction-tuned to answer questions, describe
  findings and draft reports, with free-text output.
howItWorks:
  - title: 1 · Vision encoder
    text: A pretrained encoder (often CLIP/SigLIP/ViT, sometimes a 3D ViT) converts the image into visual features.
  - title: 2 · Projector
    text: A [[projector]] maps those features to tokens in the LLM's input space ([[multimodal-fusion]]).
  - title: 3 · LLM decoder
    text: The [[llm]] reads image tokens + the text prompt and generates an answer autoregressively.
  - title: 4 · Tuning
    text: >-
      Stage 1 aligns the projector on captions; stage 2 uses [[instruction-tuning]] (often with [[peft|LoRA]]) on
      medical Q&A or reports.
arch:
  - - Image / volume
    - Text prompt
  - - Vision encoder
    - Tokenizer
  - - Projector
  - - LLM decoder
  - - Generated text
diagram:
  src: assets/diagrams/family-vllm.svg
  alt: >-
    A vision encoder and a projector turn an image into visual tokens; together with the tokenized text prompt they
    enter an LLM decoder that generates a text answer or report.
  caption: "Vision encoder, [[projector]] and [[llm|LLM]]. Training: projector alignment, then [[instruction-tuning]]."
input: Image(s) or volume + text prompt
objective: Next-token prediction on instruction/answer or report text
output: Free text (answers, reports, structured JSON)
labels: Instruction / report text
typicalUse: Visual question answering, report drafting, structured extraction, clinician-facing assistants
strengths:
  - Natural-language interface and explanations
  - Can combine image with clinical context in the prompt
  - Report generation and structured extraction
  - Fast-moving, with open medical models (MedGemma, RadFM, LLaVA-Med)
limits:
  - "[[hallucination|Hallucinations]] and weak quantitative reliability"
  - Heavy compute and memory, especially for 3D
  - Hard to turn into reproducible numeric features
  - Evaluation and governance are immature
radiomicsFit: 1
keyConcepts:
  - vllm
  - llm
  - projector
  - instruction-tuning
  - peft
  - hallucination
  - multimodal-fusion
keyPapers:
  - llava
  - llava-med
  - radfm
  - medgemma
  - m3d
  - chexagent
---

## Intro

A vision large language model connects a vision encoder to a [[llm|large language model]] through a [[projector]]. After alignment and [[instruction-tuning]] it can answer questions about an image, describe findings, or draft a report. The output is generated text rather than an embedding, so these models are the most flexible interface — and the most exposed to [[hallucination]].

## Radiomics note

Best as an assistant around the pipeline (report parsing, structured extraction, QC, cohort exploration), not as the source of quantitative features.
