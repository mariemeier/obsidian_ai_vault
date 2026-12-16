---
id: first-experiment
cat: Practice
q: What would be a good first radiomics experiment?
families:
  - ssl
models:
  - fmcib
  - ct-fm
papers:
  - fmcib
  - pyradiomics
concepts:
  - radiomics
  - icc
---

## Answer

Pick one CT dataset with a clear endpoint. Compute a PyRadiomics baseline. Add two embedding extractors (e.g. [[fmcib]] and [[ct-fm]]) on the same ROIs, with a regularized head and nested cross-validation. Finally, run a robustness analysis with perturbed seed points or masks.

## Go deeper

Use the experiment checklist on the Radiomics applications page to track the steps.
