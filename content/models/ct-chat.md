---
id: ct-chat
name: CT-CHAT
family: vllm
year: 2024
org: Bern / TUM / collaborators
dims: 3D
modality:
  - CT
domain:
  - Chest CT dialogue
params: CT-CLIP encoder + Llama-based LLM
summary: >-
  Chat model for 3D chest CT built by connecting the CT-CLIP vision encoder to an LLM, trained on a large synthetic Q&A
  set derived from CT-RATE.
arch:
  - - 3D chest CT
    - Question
  - - CT-CLIP image encoder
    - Tokenizer
  - - Projector
  - - Llama LLM
  - - Answer
training:
  strategy: >-
    Connect the pretrained CT-CLIP encoder to an LLM and [[instruction-tuning|instruction-tune]] on question–answer
    pairs generated from CT-RATE reports.
  pretrainingTask: "Next-token prediction"
  loss: "Next-token prediction"

  objective: Next-token prediction
  data: CT-RATE-derived Q&A (millions of pairs)
concepts:
  - multimodal-fusion
  - projector
  - instruction-tuning
  - llm
  - vllm
  - hallucination
access: open
license: Non-commercial (see repository)
links:
  code: https://github.com/ibrahimethemhamamci/CT-CHAT
benchmarks: []

papers:
  - ct-rate
applications:
  - Chest-CT visual question answering
  - Report-style summaries
radiomics:
  score: 1
  text: Interface layer on top of a 3D chest-CT encoder; handy for cohort exploration.
related:
  - id: ct-clip
    why: Its vision encoder
  - id: radfm
    why: Generalist alternative
  - id: m3d-lamed
    why: Alternative 3D VLLM
---

## Caveats

Synthetic Q&A; chest CT only.
