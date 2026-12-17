---
id: vista3d
name: VISTA3D
family: seg
year: 2024
org: NVIDIA
dims: 3D
modality:
  - CT
domain:
  - 3D CT segmentation (127 classes) with interactive refinement
params: SegResNet-based
summary: >-
  Foundation model for 3D CT segmentation combining automatic class segmentation with point-click interactive
  refinement.
arch:
  - - 3D CT
    - Class / point prompts
  - - 3D encoder
  - - Class head + point-prompt head
  - - Mask
training:
  strategy: Supervised training on many annotated datasets plus supervoxel-based zero-shot interaction.
  pretrainingTask: "Dice + cross-entropy"
  loss: "Dice + cross-entropy"

  objective: Dice + cross-entropy
  data: Multi-source annotated 3D CT
concepts:
  - promptable-segmentation
access: open
license: Code Apache-2.0; weights under NVIDIA licence (check card)
links:
  code: https://github.com/Project-MONAI/VISTA
benchmarks: []

papers:
  - vista3d
applications:
  - Automatic multi-organ segmentation
  - Interactive tumor refinement
radiomics:
  score: 3
  text: Automatic organ masks and click-refinement in MONAI; practical for building standardised ROI definitions.
related:
  - id: sam-med3d
    why: Alternative 3D promptable model
  - id: swinunetr-ssl
    why: Pretrained 3D encoder
---

## Caveats

Check the weight licence for your use case.
