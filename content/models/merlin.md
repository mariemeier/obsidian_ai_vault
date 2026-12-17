---
id: merlin
name: Merlin
family: vlm
year: 2024
org: Stanford AIMI
dims: 3D
modality:
  - CT
domain:
  - Abdominal CT + reports + EHR codes
params: 3D ResNet-152-style (I3D) image encoder + Clinical Longformer
summary: >-
  3D CT vision–language foundation model trained with diagnosis codes and radiology reports; also offers report
  generation through a LoRA-tuned LLM.
arch:
  - - 3D abdominal CT
    - EHR codes + report
  - - 3D image encoder
    - Clinical text encoder
  - - Shared latent space
  - - Contrastive (+ optional LLM report head)
training:
  strategy: Multi-task 3D CT alignment with radiology reports and structured EHR diagnosis codes (plus optional report-generation head).
  pretrainingTask: Contrastive alignment of CT volumes with report text and EHR phecodes in a shared embedding space (multi-task learning).
  loss: Image–text and image–EHR contrastive losses (multi-task)
  objective: Image–text and image–EHR contrastive losses (multi-task)
  data: ~15k abdominal CTs with reports and EHR codes
benchmarks:
  - task: Zero-shot finding classification (average over 30 findings)
    dataset: Merlin internal clinical evaluation set
    metric: average F1
    value: "0.741"
    baseline: BioMedCLIP
    baselineValue: "0.285"
    setting: Zero-shot prompt-based classification (Table 6)
    source:
      paper: merlin
      loc: Table 6
  - task: Phenotype / phecode classification (aggregate AUROC)
    dataset: Internal test set (phecodes with >20 positives)
    metric: AUROC (All Phecodes aggregate)
    value: "0.812"
    baseline: ResNet152 I3D + EHR
    baselineValue: "0.798"
    setting: Merlin I3D MTL 3/1 stem vs best I3D+EHR baseline (Table 4)
    source:
      paper: merlin
      loc: Table 4
concepts:
  - contrastive-learning
  - embedding
  - zero-shot
  - multimodal-fusion
  - peft
  - vlm
access: open
license: MIT
links:
  code: https://github.com/StanfordMIMI/Merlin
papers:
  - merlin
applications:
  - Zero-shot findings and phenotype classification
  - Cross-modal retrieval
  - Report generation
  - Prediction of future disease from CT embeddings
radiomics:
  score: 3
  text: >-
    Open 3D CT embedding + text interface for abdominal studies; a strong comparison point against handcrafted radiomics
    for whole-organ features.
related:
  - id: ct-clip
    why: Chest-CT counterpart
  - id: fmcib
    why: Vision-only lesion encoder
  - id: radfm
    why: Generative 3D radiology model
---

## Caveats

Abdominal CT focus (note: not chest). Merlin straddles VLM and VLLM because it also has a report-generation head.
