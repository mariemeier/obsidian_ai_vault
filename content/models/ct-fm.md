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
  strategy: Label-agnostic 3D [[contrastive-learning|contrastive]] pretraining on public chest CT, then frozen or fine-tuned downstream use.
  pretrainingTask: Match augmented 3D crops from the same volume as positives; contrast with other volumes in the batch.
  loss: NT-Xent / SimCLR-style contrastive loss
  objective: NT-Xent / SimCLR-style contrastive loss
  data: ~148,000 CT scans (Imaging Data Commons)
benchmarks:
  - task: Whole-body organ / structure segmentation (TotalSegmentator)
    dataset: TotalSegmentator (Merlin split)
    metric: mean Dice
    value: "0.9058"
    baseline: Architectural baseline (same split)
    baselineValue: "0.9017"
    setting: CT-FM pretrained encoder + segmentation head (vs Merlin 0.862 on same comparison)
    source:
      paper: ctfm
      loc: Figure 2 (main text)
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
