---
id: self-supervised-learning
term: Self-supervised learning (SSL)
short: >-
  Learning representations from unlabeled data by solving a pretext task built from the data itself (e.g. matching two
  views, reconstructing masked patches).
related:
  - contrastive-learning
  - self-distillation
  - masked-image-modeling
  - embedding
families:
  - ssl
papers:
  - simclr
  - dino
  - mae
---

SSL removes the need for manual labels during pretraining: the supervisory signal is derived from the data. In imaging, the dominant recipes are:

- [[contrastive-learning]]: pull together two augmented views of the same image (SimCLR, MoCo).
- [[self-distillation]]: a student network matches a slowly updated teacher (DINO, DINOv2).
- [[masked-image-modeling]]: hide patches and reconstruct them (MAE).

The output is an [[encoder-network|encoder]] that maps an image to an [[embedding]]. This is attractive in medicine because unlabeled scans are abundant while expert annotations are scarce.
