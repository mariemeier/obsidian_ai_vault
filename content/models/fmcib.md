---
id: fmcib
name: FMCIB (Cancer Imaging Biomarker FM)
family: ssl
year: 2024
org: Harvard AIM Lab / Brigham and Women's
dims: 3D
modality:
  - CT
domain:
  - Oncology CT lesions
params: 3D ResNet-50
summary: >-
  Contrastively pretrained 3D encoder that turns a lesion-centred CT patch into an embedding, designed explicitly as an
  alternative to handcrafted radiomics.
arch:
  - - CT volume + lesion seed point
  - - Crop 3D patch around lesion
  - - 3D ResNet-50 encoder
  - - Lesion embedding
  - - Linear / logistic / Cox model
training:
  strategy: SimCLR-style [[contrastive-learning]] on 3D lesion patches (two augmented views per lesion).
  pretrainingTask: Pull together embeddings of two augmented crops from the same lesion; push apart different lesions.
  loss: InfoNCE (NT-Xent) contrastive loss
  objective: InfoNCE (NT-Xent) contrastive loss
  data: 11,467 annotated CT lesions (DeepLesion)
benchmarks:
  - task: Lung nodule malignancy prediction (use case 2)
    dataset: LUNA16 test subset (n = 170)
    metric: AUC
    value: "0.944"
    baseline: Med3D (fine-tuned)
    baselineValue: "0.917"
    setting: Fine-tuned foundation model, 100% training labels
    source:
      paper: fmcib
      loc: Fig. 2e,f (main text)
  - task: 2-year overall survival classification (NSCLC)
    dataset: LUNG1 (n = 420)
    metric: AUC
    value: "0.638"
    setting: Frozen encoder features + linear classifier (Foundation features)
    source:
      paper: fmcib
      loc: Fig. 3a
concepts:
  - self-supervised-learning
  - contrastive-learning
  - embedding
  - frozen-encoder
  - linear-probe
  - radiomics
  - icc
access: open
license: Open (see repository)
links:
  code: https://github.com/AIM-Harvard/foundation-cancer-image-biomarker
papers:
  - fmcib
applications:
  - Lung nodule malignancy
  - Treatment-response and survival modeling
  - Alternative / complement to PyRadiomics features
radiomics:
  score: 3
  text: >-
    The most direct fit for radiomics experiments: seed point or box → patch → embedding. Because it only needs a lesion
    centre, a centre derived from a bidimensional (RECIST-style) measurement might replace a full mask (to be tested for
    stability, see [[icc]]).
related:
  - id: ct-fm
    why: Newer, larger-scale CT foundation model from the same group
  - id: swinunetr-ssl
    why: Another 3D CT SSL encoder
  - id: merlin
    why: 3D CT embeddings supervised by text
---

## Caveats

Pretrained on CT lesions (DeepLesion); other modalities and sites need validation (see [[domain-shift]]).
