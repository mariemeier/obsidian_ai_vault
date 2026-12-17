---
id: medsam
name: MedSAM
family: seg
year: 2024
org: Univ. of Toronto / Vector Institute
dims: 2D
modality:
  - Multi
domain:
  - Multi-modality medical segmentation
params: SAM ViT-B (~93M)
summary: SAM fine-tuned on over a million medical image–mask pairs to segment with a bounding-box prompt.
arch:
  - - Image
    - Box prompt
  - - ViT image encoder
    - Prompt encoder
  - - Mask decoder
  - - Mask
training:
  strategy: Supervised fine-tuning of SAM with box prompts across modalities ([[promptable-segmentation]]).
  pretrainingTask: "Dice + cross-entropy"
  loss: "Dice + cross-entropy"

  objective: Dice + cross-entropy
  data: ~1.57M image–mask pairs, 10 modalities
concepts:
  - promptable-segmentation
  - vision-transformer
  - fine-tuning
access: open
license: Apache-2.0
links:
  code: https://github.com/bowang-lab/MedSAM
benchmarks: []

papers:
  - medsam
  - sam
applications:
  - ROI delineation from boxes
  - Annotation acceleration
radiomics:
  score: 3
  text: >-
    Generate masks from boxes (e.g. derived from lesion diameters), then check feature stability ([[icc]]) against
    expert masks.
related:
  - id: sam-med3d
    why: 3D extension of the idea
  - id: vista3d
    why: Supervised 3D alternative
---

## Caveats

2D slice-wise; 3D consistency requires propagation across slices.
