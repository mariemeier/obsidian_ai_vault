---
id: vllm-radiomics
cat: Radiomics
q: Is a VLLM useful for radiomics?
families:
  - vllm
models:
  - medgemma
  - radfm
  - m3d-lamed
papers:
  - llava-med
concepts:
  - vllm
  - hallucination
  - peft
---

## Answer

Rarely as a feature extractor, because text output is non-deterministic and numerically unreliable. It is useful as an **assistant**: parse reports into structured fields, draft descriptions for review, or explore cohorts. Always verify against a reference because of [[hallucination]].

## Go deeper

Open candidates: [[medgemma]] (fine-tunable with LoRA), [[radfm]] and [[m3d-lamed]] for 3D.
