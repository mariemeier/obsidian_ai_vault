---
id: retrieval
term: Image–text retrieval
short: Find the most similar images (or reports) to a query image or sentence by comparing embeddings.
related:
  - zero-shot
  - latent-space
  - vlm
families:
  - vlm
papers:
  - biomedclip
---

Because a [[vlm|VLM]] puts images and text in one [[latent-space]], you can search a cohort with a sentence ('cavitating lung lesion') or find look-alike cases for an image. For radiomics this is a cheap way to audit a cohort, find mislabeled cases, and explain predictions by showing nearest neighbours.
