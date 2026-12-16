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
  strategy: >-
    Multi-task alignment: [[contrastive-learning|contrastive]] image–report and image–EHR-code objectives, plus
    [[peft|LoRA]]-tuned LLM for report generation.
  objective: Contrastive + auxiliary tasks
  data: ~15k abdominal CTs with reports and EHR codes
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
