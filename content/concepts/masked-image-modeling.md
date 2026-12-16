---
id: masked-image-modeling
term: Masked image modeling
short: >-
  Hide a large fraction of image patches and train the model to reconstruct them; the encoder must learn anatomy and
  texture to succeed.
related:
  - self-supervised-learning
  - vision-transformer
  - fine-tuning
families:
  - ssl
papers:
  - mae
---

In a Masked Autoencoder (MAE) about 75% of patches are masked. The encoder only sees visible patches (cheap), a light decoder reconstructs the missing pixels, and after pretraining the decoder is discarded.

It scales well to 3D volumes where contrastive negatives are expensive, and is used by RETFound and by the slide encoder of Prov-GigaPath. Features usually benefit more from [[fine-tuning]] than from a pure [[linear-probe]].
