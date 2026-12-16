---
id: chexzero
name: CheXzero
family: vlm
year: 2022
org: Stanford / Harvard
dims: 2D
modality:
  - X-ray
domain:
  - Chest X-ray
params: CLIP ViT-B/32 fine-tuned
summary: >-
  Showed that a CLIP-style model trained on unannotated X-ray reports can detect pathologies zero-shot at a level
  comparable to radiologists on several findings.
arch:
  - - Chest X-ray
    - Report impression
  - - ViT image encoder
    - Text encoder
  - - Shared latent space
  - - Contrastive loss
training:
  strategy: >-
    [[contrastive-learning|Contrastive]] fine-tuning of CLIP on image–report pairs, then [[zero-shot]] inference with
    'pathology' vs 'no pathology' prompt pairs.
  objective: InfoNCE
  data: MIMIC-CXR image–report pairs
concepts:
  - contrastive-learning
  - zero-shot
  - embedding
  - vlm
access: open
license: Open (see repository)
links:
  code: https://github.com/rajpurkarlab/CheXzero
papers:
  - chexzero
applications:
  - Zero-shot multi-label chest X-ray classification
  - Detection of unseen pathologies via prompts
radiomics:
  score: 0
  text: Conceptual template for using text prompts as label definitions.
related:
  - id: medclip
    why: Alternative CXR VLM
  - id: biovil-t
    why: Alternative CXR VLM
---

## Caveats

Chest X-ray only; prompt design matters.
