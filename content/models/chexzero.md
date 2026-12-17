---
id: chexzero
name: CheXzero
family: vlm
year: 2022
org: Stanford / Harvard
dims: 2D
modality:
  - X-ray
domain:
  - Chest X-ray
params: CLIP ViT-B/32 fine-tuned
summary: >-
  Showed that a CLIP-style model trained on unannotated X-ray reports can detect pathologies zero-shot at a level
  comparable to radiologists on several findings.
arch:
  - - Chest X-ray
    - Report impression
  - - ViT image encoder
    - Text encoder
  - - Shared latent space
  - - Contrastive loss
training:
  strategy: CLIP-style [[contrastive-learning]] on chest X-ray / report pairs, then [[zero-shot]] prompt scoring.
  pretrainingTask: Align image and text embeddings for paired MIMIC-CXR studies and report impressions.
  loss: Symmetric image–text contrastive (InfoNCE) loss
  objective: Symmetric image–text contrastive (InfoNCE) loss
  data: MIMIC-CXR image–report pairs
benchmarks:
  - task: Mean CheXpert pathology classification
    dataset: CheXpert
    metric: mean AUC
    value: "0.889"
    setting: Zero-shot (no chest labels used in training)
    source:
      paper: chexzero
      loc: Table 1
  - task: Pleural effusion detection
    dataset: CheXpert
    metric: AUC
    value: "0.932"
    baseline: MoCo-CXR (1% labels)
    baselineValue: "0.885"
    setting: Zero-shot vs label-efficient baseline (Table 3)
    source:
      paper: chexzero
      loc: Table 3
concepts:
  - contrastive-learning
  - zero-shot
  - embedding
  - vlm
access: open
license: Open (see repository)
links:
  code: https://github.com/rajpurkarlab/CheXzero
papers:
  - chexzero
applications:
  - Zero-shot multi-label chest X-ray classification
  - Detection of unseen pathologies via prompts
radiomics:
  score: 0
  text: Conceptual template for using text prompts as label definitions.
related:
  - id: medclip
    why: Alternative CXR VLM
  - id: biovil-t
    why: Alternative CXR VLM
---

## Caveats

Chest X-ray only; prompt design matters.
