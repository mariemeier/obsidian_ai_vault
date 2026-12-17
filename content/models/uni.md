---
id: uni
name: UNI
family: ssl
year: 2024
org: Mahmood Lab (Harvard / BWH)
dims: 2D
modality:
  - Pathology
domain:
  - Computational pathology (H&E whole-slide images)
params: ViT-L/16 (~300M)
summary: >-
  General-purpose pathology encoder trained on >100k H&E slides; tile embeddings feed MIL aggregators for slide-level
  tasks.
arch:
  - - Whole-slide image
  - - Tiles (e.g. 256×256 px)
  - - ViT-L tile encoder
  - - Tile embeddings
  - - MIL aggregator → slide prediction
training:
  strategy: DINOv2-style [[self-distillation]] on pathology tiles from the Mass-100K slide collection.
  pretrainingTask: Student–teacher self-distillation with global/local views plus masked tile modeling (DINO + iBOT) on H&E patches.
  loss: DINO + iBOT (DINOv2 objective)
  objective: DINO + iBOT (DINOv2 objective)
  data: "Mass-100K: >100M tiles from >100k slides"
benchmarks: []
concepts:
  - self-supervised-learning
  - self-distillation
  - vision-transformer
  - embedding
  - frozen-encoder
  - mil
  - linear-probe
access: gated
license: CC-BY-NC-ND 4.0 (request access)
links:
  code: https://github.com/mahmoodlab/UNI
  weights: https://huggingface.co/MahmoodLab/UNI
papers:
  - uni
applications:
  - Slide classification and cancer subtyping
  - Biomarker / mutation prediction from H&E
  - Retrieval and few-shot learning on tiles
radiomics:
  score: 1
  text: Not radiology, but a reference for the encoder + MIL pattern and for radio-pathomics fusion studies.
related:
  - id: virchow2
    why: Competing pathology SSL encoder
  - id: gigapath
    why: Adds a slide-level encoder on top of tile embeddings
  - id: conch
    why: Text-aligned pathology counterpart from the same lab
---

## Caveats

Gated weights, non-commercial licence.
