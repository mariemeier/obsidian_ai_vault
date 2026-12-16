---
id: ct-fm
name: CT-FM
family: ssl
year: 2025
org: Harvard AIM Lab / Brigham and Women's
dims: 3D
modality:
  - CT
domain:
  - Whole-body CT
params: 3D SegResNet-style encoder
summary: >-
  Large-scale contrastively pretrained 3D CT encoder evaluated on segmentation, triage, retrieval and
  semantic-understanding tasks.
arch:
  - - 3D CT volume
  - - Augmented crops
  - - 3D encoder
  - - Contrastive objective
  - - Volume / region embeddings
training:
  strategy: >-
    Label-agnostic [[contrastive-learning|contrastive]] pretraining on a large pool of public CT scans, then
    [[frozen-encoder|frozen]] or fine-tuned use.
  objective: Contrastive (SimCLR-style)
  data: ~148k public CT scans
concepts:
  - self-supervised-learning
  - contrastive-learning
  - embedding
  - frozen-encoder
  - fine-tuning
access: open
license: Open weights (see model card)
links:
  code: https://github.com/project-lighter/CT-FM
papers:
  - ctfm
applications:
  - Whole-body and tumor segmentation
  - Head-CT triage
  - Retrieval of similar scans
radiomics:
  score: 3
  text: >-
    Candidate 3D CT encoder for lesion or organ embeddings; compare directly with FMCIB and handcrafted features on your
    cohort.
related:
  - id: fmcib
    why: Lesion-centred predecessor
  - id: swinunetr-ssl
    why: Earlier 3D CT SSL
---

## Caveats

Verify exact pretraining data sources for [[data-leakage|leakage]] against your evaluation cohort.
