---
id: sam-med3d
name: SAM-Med3D
family: seg
year: 2023
org: Shanghai AI Lab
dims: 3D
modality:
  - CT
  - MRI
domain:
  - 3D medical segmentation
params: 3D ViT SAM-style
summary: Native 3D promptable segmentation model trained on a large collection of 3D masks.
arch:
  - - 3D volume
    - 3D point prompts
  - - 3D ViT encoder
    - Prompt encoder
  - - Mask decoder
  - - 3D mask
training:
  strategy: Supervised training of a 3D SAM-style model on SA-Med3D-140K.
  pretrainingTask: "Dice + cross-entropy"
  loss: "Dice + cross-entropy"

  objective: Dice + cross-entropy
  data: SA-Med3D-140K (~22k volumes, ~143k masks)
concepts:
  - promptable-segmentation
  - vision-transformer
access: open
license: Apache-2.0
links:
  code: https://github.com/uni-medical/SAM-Med3D
benchmarks: []

papers:
  - sam-med3d
applications:
  - 3D ROI generation from clicks
  - Interactive 3D annotation
radiomics:
  score: 3
  text: Click-based 3D masks for volumetric radiomics; evaluate against expert masks.
related:
  - id: medsam
    why: 2D box-prompted counterpart
  - id: vista3d
    why: 3D CT segmentation alternative
---

## Caveats

Accuracy varies by target and modality.
