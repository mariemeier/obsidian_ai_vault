---
id: zero-shot-trust
cat: Basics
q: How reliable is zero-shot classification?
families:
  - vlm
models:
  - chexzero
  - biomedclip
  - ct-clip
papers:
  - chexzero
  - clip
concepts:
  - zero-shot
  - retrieval
---

## Answer

[[zero-shot|Zero-shot]] results can be impressive for common findings (e.g. [[chexzero]]), but depend on prompt wording and are usually below a supervised [[linear-probe]]. Use zero-shot for screening, retrieval or hypothesis generation, not as the final endpoint.

## Go deeper

Report all prompts tried, calibrate scores on a validation split, and validate every concept against expert labels before using it as a feature.
