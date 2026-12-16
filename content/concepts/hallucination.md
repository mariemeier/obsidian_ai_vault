---
id: hallucination
term: Hallucination
short: "Fluent but unsupported output: a VLLM describes findings that are not in the image."
related:
  - vllm
  - instruction-tuning
families:
  - vllm
papers: []
---

Because VLLMs generate text from a language prior, they can invent findings, measurements or comparisons. For quantitative work, never use free-text output as ground truth; use VLLMs for drafting, exploration, or structured extraction that is verified against a reference.
