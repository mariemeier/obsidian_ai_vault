---
id: llm
term: Large language model (LLM)
short: An autoregressive Transformer pretrained on text to predict the next token; the 'brain' of a VLLM.
related:
  - vllm
  - projector
  - instruction-tuning
families:
  - vllm
papers: []
---

LLMs such as Llama, Mistral or Gemma generate text token by token. In a [[vllm|VLLM]] they receive image tokens (via a [[projector]]) alongside the user's text prompt.
