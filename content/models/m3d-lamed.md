---
id: m3d-lamed
name: M3D-LaMed
family: vllm
year: 2024
org: BAAI
dims: 3D
modality:
  - CT
domain:
  - 3D medical images + text
params: 3D ViT + 7B LLM (Llama-2 / Phi-3)
summary: Open 3D medical multimodal LLM with a dedicated 3D image–text dataset (M3D-Data) and a 3D spatial pooling projector.
arch:
  - - 3D CT volume
    - Prompt
  - - 3D ViT (CLIP-pretrained)
    - Tokenizer
  - - 3D spatial pooling projector
  - - LLM
  - - Answer / report / segmentation tokens
training:
  strategy: >-
    Align a 3D ViT with text (contrastive), then [[instruction-tuning]] an LLM across retrieval, report generation, VQA,
    positioning and segmentation tasks.
  pretrainingTask: "Contrastive + next-token"
  loss: "Contrastive + next-token"

  objective: Contrastive + next-token
  data: M3D-Data (~120k image–text pairs, ~660k instruction pairs)
concepts:
  - contrastive-learning
  - multimodal-fusion
  - projector
  - instruction-tuning
  - llm
  - vllm
access: open
license: Open (see repository)
links:
  code: https://github.com/BAAI-DCAI/M3D
benchmarks: []

papers:
  - m3d
applications:
  - 3D VQA and report generation
  - 3D retrieval
  - Language-guided segmentation
radiomics:
  score: 1
  text: Open 3D-aware VLLM for CT; potential assistant for volume-level descriptions and ROI localization experiments.
related:
  - id: radfm
    why: Alternative open 3D radiology VLLM
  - id: ct-chat
    why: 3D chest-CT chat model
---

## Caveats

Research stage.
