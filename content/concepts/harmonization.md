---
id: harmonization
term: Harmonization (ComBat)
short: Statistical correction of feature differences caused by scanner, site or protocol rather than biology.
related:
  - domain-shift
  - radiomics
  - icc
families:
  - ssl
  - vlm
papers:
  - orlhac2018
---

ComBat and related methods estimate and remove site effects from feature matrices. The same idea can be applied to embeddings, but check that the biology you care about is not removed along with site effects, and fit the correction only on training data.
