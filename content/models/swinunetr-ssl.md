---
id: swinunetr-ssl
name: Swin UNETR (SSL pretrained)
family: ssl
year: 2022
org: NVIDIA / Vanderbilt
dims: 3D
modality:
  - CT
domain:
  - 3D CT (chest, abdomen)
params: Swin UNETR encoder (~62M)
summary: >-
  3D Swin Transformer encoder pretrained with several self-supervised pretext tasks on thousands of CT volumes; widely
  used to initialize 3D segmentation.
arch:
  - - 3D CT sub-volume
  - - "Augment: mask / rotate"
  - - Swin Transformer encoder
  - - Inpainting + rotation + contrastive heads
  - - Encoder → segmentation decoder
training:
  strategy: >-
    Multi-task SSL: masked volume inpainting, 3D rotation prediction and [[contrastive-learning|contrastive coding]],
    pretrained on public CT datasets.
  pretrainingTask: "Reconstruction + rotation + contrastive"
  loss: "Reconstruction + rotation + contrastive"

  objective: Reconstruction + rotation + contrastive
  data: 5,050 public CT volumes
concepts:
  - self-supervised-learning
  - contrastive-learning
  - masked-image-modeling
  - vision-transformer
  - fine-tuning
access: open
license: Apache-2.0 (MONAI)
links:
  code: https://github.com/Project-MONAI/research-contributions/tree/main/SwinUNETR
benchmarks: []

papers:
  - swinunetr-ssl
applications:
  - Initialization for 3D organ and tumor segmentation
  - Encoder features from the bottleneck as volume embeddings
radiomics:
  score: 2
  text: Good 3D initialization if you train your own segmentation, and a source of bottleneck features for lesion patches.
related:
  - id: ct-fm
    why: Larger-scale 3D CT SSL
  - id: fmcib
    why: Lesion-centred contrastive encoder
  - id: vista3d
    why: Supervised 3D segmentation alternative
---

## Caveats

Smaller pretraining set than recent CT foundation models.
