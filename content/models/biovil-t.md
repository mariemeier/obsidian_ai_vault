---
id: biovil-t
name: BioViL-T
family: vlm
year: 2023
org: Microsoft Health Futures
dims: 2D
modality:
  - X-ray
domain:
  - Chest X-ray with prior images + reports
params: ResNet-50 + temporal fusion + CXR-BERT
summary: >-
  Chest X-ray vision–language model that uses the prior study as extra context, aligning findings with their temporal
  changes.
arch:
  - - Current X-ray + prior X-ray
    - Report
  - - CNN + temporal fusion
    - CXR-BERT
  - - Shared latent space
  - - Contrastive + masked LM loss
training:
  strategy: >-
    [[contrastive-learning|Contrastive]] alignment of (current, prior) image pairs with report text, plus
    language-modeling objectives that exploit temporal references.
  pretrainingTask: "Contrastive + masked language modeling"
  loss: "Contrastive + masked language modeling"

  objective: Contrastive + masked language modeling
  data: MIMIC-CXR image sequences and reports
concepts:
  - contrastive-learning
  - zero-shot
  - embedding
  - vlm
  - multimodal-fusion
access: open
license: MIT
links:
  weights: https://huggingface.co/microsoft/BiomedVLP-BioViL-T
benchmarks: []

papers:
  - biovil-t
  - biovil
applications:
  - Phrase grounding and report-aware progression analysis
  - Temporal classification of findings
radiomics:
  score: 1
  text: A model of how to include longitudinal context, relevant for response-assessment studies.
related:
  - id: rad-dino
    why: Image-only SSL alternative
  - id: chexzero
    why: CLIP-style alternative
  - id: chexagent
    why: Generative CXR counterpart
---

## Caveats

Chest X-ray only.
