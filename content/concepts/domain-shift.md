---
id: domain-shift
term: Domain shift
short: >-
  A mismatch between the data a model was trained on and the data it is applied to (scanner, protocol, population,
  modality).
related:
  - harmonization
  - icc
  - fine-tuning
  - data-leakage
families:
  - ssl
  - vlm
  - vllm
papers:
  - fairmedfm
---

Foundation models reduce but do not remove domain shift. Typical triggers: different CT reconstruction kernel, MRI sequence, contrast phase, hospital, or population. Mitigations: harmonization, test-time normalization, fine-tuning, and always external validation.
