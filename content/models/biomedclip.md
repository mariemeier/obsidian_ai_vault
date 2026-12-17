---
id: biomedclip
name: BiomedCLIP
family: vlm
year: 2023
org: Microsoft Research
dims: 2D
modality:
  - Multi
domain:
  - "Biomedical figures: radiology, pathology, microscopy, charts"
params: ViT-B/16 + PubMedBERT (~200M)
summary: CLIP-style model pretrained on 15 million PubMed Central figure–caption pairs, covering many biomedical image types.
arch:
  - - Figure
    - Caption
  - - ViT-B/16
    - PubMedBERT text encoder
  - - Shared latent space
  - - Contrastive loss
training:
  strategy: OpenCLIP-style [[contrastive-learning]] with PubMedBERT text encoder on PMC-15M figure–caption pairs.
  pretrainingTask: Maximize similarity between matched figure and caption embeddings in a shared latent space.
  loss: Symmetric image–text InfoNCE (CLIP loss)
  objective: Symmetric image–text InfoNCE (CLIP loss)
  data: PMC-15M (15M figure–caption pairs)
benchmarks:
  - task: PMC-15M held-out validation retrieval
    dataset: PMC-15M validation split
    metric: image-to-text R@1 (%)
    value: "89.36"
    baseline: OpenAI CLIP ViT-B/16 (WIT-400M)
    baselineValue: "11.65"
    setting: BiomedCLIP ViT-B/16-448-PMB/256 (Table 6)
    source:
      paper: biomedclip
      loc: Table 6
concepts:
  - contrastive-learning
  - zero-shot
  - retrieval
  - latent-space
  - embedding
  - vlm
  - vision-transformer
  - frozen-encoder
access: open
license: MIT
links:
  weights: https://huggingface.co/microsoft/BiomedCLIP-PubMedBERT_256-vit_base_patch16_224
papers:
  - biomedclip
applications:
  - Zero-shot classification across image types
  - Cross-modal retrieval
  - General-purpose biomedical 2D encoder
radiomics:
  score: 2
  text: >-
    Cheap 2D baseline: use slice or key-slice embeddings of the ROI, or zero-shot text prompts to score concepts for
    cohort audit.
related:
  - id: clip
    why: Base recipe
  - id: llava-med
    why: Uses PMC-15M captions for its alignment stage
  - id: medsiglip
    why: Newer medical vision–language encoder
---

## Caveats

Figures are not raw clinical scans; performance on volumetric CT/MRI slices must be tested.
