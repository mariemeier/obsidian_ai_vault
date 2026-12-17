---
id: ct-clip
name: CT-CLIP
family: vlm
year: 2024
org: Bern / TUM / collaborators
dims: 3D
modality:
  - CT
domain:
  - Non-contrast chest CT + radiology reports
params: 3D ViT-style image encoder + CXR-BERT
summary: "CLIP for 3D chest CT: aligns whole volumes with report text, enabling zero-shot detection of many abnormalities."
arch:
  - - 3D chest CT
    - Report
  - - 3D image encoder (CT-ViT)
    - CXR-BERT
  - - Shared latent space
  - - Contrastive loss
training:
  strategy: 3D [[contrastive-learning]] between chest CT volumes and paired radiology report text (CT-RATE).
  pretrainingTask: Pull volume and report embeddings together for paired CT-RATE studies; repel mismatched pairs.
  loss: Cosine similarity contrastive loss (CLIP-style)
  objective: Cosine similarity contrastive loss (CLIP-style)
  data: "CT-RATE: ~25k chest CT volumes with reports"
benchmarks:
  - task: Pleural effusion detection
    dataset: CT-RATE internal validation
    metric: AUROC
    value: "0.92"
    baseline: Supervised (baseline)
    baselineValue: "0.71"
    setting: Zero-shot CT-CLIP (prompt 7; vs supervised baseline)
    source:
      paper: ct-rate
      loc: Figure 5a (internal validation)
concepts:
  - contrastive-learning
  - zero-shot
  - retrieval
  - embedding
  - vlm
  - multimodal-fusion
access: open
license: Non-commercial (CC BY-NC-SA)
links:
  code: https://github.com/ibrahimethemhamamci/CT-CLIP
  weights: https://huggingface.co/datasets/ibrahimhamamci/CT-RATE
papers:
  - ct-rate
applications:
  - Zero-shot detection of chest CT abnormalities
  - 3D image–report retrieval
radiomics:
  score: 2
  text: >-
    Natural 3D chest-CT encoder + text probe; useful for cohort audit and as an embedding extractor for thoracic
    studies.
related:
  - id: ct-chat
    why: Chat model built on this encoder
  - id: merlin
    why: Abdominal-CT 3D VLM
  - id: fmcib
    why: Vision-only 3D CT alternative
---

## Caveats

Chest CT only; dataset licence is non-commercial.
