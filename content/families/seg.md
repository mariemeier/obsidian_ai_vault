---
id: seg
order: 4
core: false
name: "Adjacent: promptable segmentation models"
short: Segmentation FMs
icon: ▦
tagline: Produce the ROI that radiomics starts from.
summary: >-
  SAM-lineage and universal segmentation models. They are not one of the three main families, but they often sit
  upstream of radiomics to create or refine masks.
howItWorks:
  - title: 1 · Encode once
    text: A heavy image encoder embeds the whole image/volume.
  - title: 2 · Prompt
    text: A click, box or rough mask is encoded by a light prompt encoder.
  - title: 3 · Decode
    text: A mask decoder combines both and outputs a mask in milliseconds.
arch:
  - - Image / volume
    - Prompt (click / box)
  - - Image encoder
    - Prompt encoder
  - - Mask decoder
  - - Mask
input: Image / volume + prompt
objective: Supervised mask prediction (Dice + cross-entropy / focal)
output: Segmentation mask
labels: Masks (large, multi-source)
typicalUse: ROI generation, interactive annotation, mask refinement
strengths:
  - Dramatically cheaper than manual delineation
  - Interactive correction
  - Several 3D options
limits:
  - Boundary quality varies by modality
  - "Not self-supervised: trained on mask datasets"
  - Radiomic features can be sensitive to boundary differences
radiomicsFit: 3
keyConcepts:
  - promptable-segmentation
  - icc
  - radiomics
keyPapers:
  - sam
  - medsam
  - sam-med3d
  - vista3d
---

## Intro

Segmentation foundation models take an image and a prompt (click, box) and return a mask ([[promptable-segmentation]]). They are included here because the ROI is the first step of any radiomics pipeline and feature stability depends on it ([[icc]]).

## Radiomics note

Upstream tool: generate masks from boxes or seed points, then test feature stability against expert masks.
