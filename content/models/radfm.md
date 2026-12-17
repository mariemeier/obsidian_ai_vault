---
id: radfm
name: RadFM
family: vllm
year: 2023
org: Shanghai Jiao Tong Univ. / Shanghai AI Lab
dims: 2D/3D
modality:
  - Multi
  - CT
  - MRI
  - X-ray
domain:
  - Radiology (2D + 3D)
params: ~14B (3D ViT + perceiver + MedLLaMA-13B)
summary: >-
  Open generalist radiology model that accepts 2D and 3D images in a single conversation, trained on the large MedMD
  dataset.
arch:
  - - 2D / 3D scans
    - Text
  - - 3D ViT encoder
    - Tokenizer
  - - Perceiver projector
  - - MedLLaMA-13B
  - - Report / answer
training:
  strategy: >-
    Visual-conditioned generative pretraining on the MedMD dataset, then [[instruction-tuning]]; a perceiver
    [[projector]] compresses 3D features into a fixed number of visual tokens.
  pretrainingTask: "Next-token prediction"
  loss: "Next-token prediction"

  objective: Next-token prediction
  data: "MedMD: ~16M 2D/3D medical images with text"
concepts:
  - multimodal-fusion
  - projector
  - instruction-tuning
  - llm
  - vllm
  - hallucination
access: open
license: Research use (see repository)
links:
  code: https://github.com/chaoyi-wu/RadFM
benchmarks: []

papers:
  - radfm
applications:
  - Radiology VQA and report generation
  - Diagnosis support with multi-image context
  - Benchmarks (RadBench)
radiomics:
  score: 1
  text: Candidate for 3D report drafting and structured finding extraction around a radiomics pipeline.
related:
  - id: m3d-lamed
    why: Open 3D medical VLLM
  - id: ct-chat
    why: 3D chest-CT chat model
  - id: merlin
    why: 3D CT vision–language foundation model
---

## Caveats

Large model; clinical validation needed.
