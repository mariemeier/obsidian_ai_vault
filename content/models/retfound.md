---
id: retfound
name: RETFound
family: ssl
year: 2023
org: Moorfields Eye Hospital / UCL
dims: 2D
modality:
  - Retina
domain:
  - Ophthalmology (colour fundus photographs, OCT)
params: ViT-L/16 (MAE)
summary: Masked-autoencoder foundation model for the retina, adapted to eye disease and systemic-disease prediction.
arch:
  - - Retinal image
  - - Mask ~75% of patches
  - - ViT encoder (visible patches)
  - - Light decoder → reconstruct
  - - Encoder → task head
training:
  strategy: MAE [[masked-image-modeling]] on unlabeled fundus/OCT, then task-specific [[fine-tuning]].
  pretrainingTask: Reconstruct randomly masked retinal image patches from visible tokens.
  loss: Pixel reconstruction (masked autoencoder)
  objective: Pixel reconstruction (masked autoencoder)
  data: ~1.6M unlabeled retinal images (fundus + OCT)
benchmarks:
  - task: 3-year myocardial infarction prediction
    dataset: UK Biobank (external; OCT modality)
    metric: AUROC
    value: "0.794"
    setting: Fine-tuned RETFound on MEH-AlzEye, evaluated externally (main text)
    source:
      paper: retfound
      loc: Main text (Results, systemic disease prediction)
  - task: Ischaemic stroke prediction
    dataset: MEH-AlzEye (internal evaluation)
    metric: AUROC
    value: "0.754"
    setting: Fine-tuned RETFound (ranked first among compared pretraining strategies)
    source:
      paper: retfound
      loc: Main text (Results, systemic disease prediction)
concepts:
  - self-supervised-learning
  - masked-image-modeling
  - vision-transformer
  - fine-tuning
  - embedding
access: open
license: Non-commercial (see repository)
links:
  code: https://github.com/rmaphoh/RETFound_MAE
papers:
  - retfound
applications:
  - Diabetic retinopathy / glaucoma grading
  - Prediction of systemic disease from retinal images
radiomics:
  score: 1
  text: A clean example of MAE + fine-tune with limited labels; transferable design lessons.
related:
  - id: dinov2
    why: Contrasting SSL recipe (self-distillation)
  - id: swinunetr-ssl
    why: Masked / inpainting pretext in 3D
---

## Caveats

MAE features usually need fine-tuning; linear probes are weaker than for DINO-style encoders.
