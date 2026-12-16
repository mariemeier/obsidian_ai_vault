---
id: vllm
term: Vision large language model (VLLM)
short: >-
  A large language model that can also read images: a vision encoder feeds tokens into an LLM that generates text
  answers or reports.
related:
  - projector
  - instruction-tuning
  - hallucination
  - vlm
  - llm
families:
  - vllm
papers:
  - llava
  - llava-med
---

A VLLM (often called a multimodal LLM) combines a vision encoder, a [[projector]], and an LLM decoder. It is trained with [[instruction-tuning]] on image–question–answer data, so it can answer questions, describe findings, and draft reports.

For radiomics, VLLMs are less suited to producing quantitative features, and more suited to report drafting, structured extraction, cohort exploration and clinician-facing interfaces. Their main risk is [[hallucination]].
