---
id: which-3d
cat: Models
q: Which models handle 3D CT/MRI natively?
families:
  - ssl
  - vlm
  - vllm
  - seg
models:
  - fmcib
  - ct-fm
  - ct-clip
  - merlin
  - radfm
  - m3d-lamed
papers: []
concepts: []
---

## Answer

SSL: [[fmcib]], [[ct-fm]], [[swinunetr-ssl]]. VLM: [[ct-clip]], [[merlin]]. VLLM: [[radfm]], [[m3d-lamed]], [[ct-chat]]. Segmentation: [[sam-med3d]], [[vista3d]]. Almost all focus on CT; MRI coverage is still thin.

## Go deeper

Open the model database and filter on '3D' to compare them.
