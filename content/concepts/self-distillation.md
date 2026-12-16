---
id: self-distillation
term: Self-distillation (DINO-style)
short: >-
  A student network is trained to match the output of a slowly updated teacher copy of itself, seeing different crops of
  the same image — no negatives needed.
related:
  - self-supervised-learning
  - vision-transformer
  - linear-probe
families:
  - ssl
papers:
  - dino
  - dinov2
---

In DINO / DINOv2 the teacher is an exponential moving average of the student. Both see different crops of the same image; the student must predict the teacher's output distribution. Collapse is avoided through centering and sharpening rather than negatives.

DINOv2 adds a patch-level (iBOT-style) objective and large curated data. The resulting features are strong for linear probing and dense tasks, which is why many medical encoders (RAD-DINO, UNI, Virchow2, Prov-GigaPath) reuse the recipe.
