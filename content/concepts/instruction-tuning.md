---
id: instruction-tuning
term: Instruction tuning
short: Fine-tune a model on (instruction, input, answer) examples so that it follows prompts and answers in a helpful format.
related:
  - vllm
  - projector
  - hallucination
families:
  - vllm
papers:
  - llava
  - llava-med
---

For medical VLLMs the instruction data is often **synthetic**: for example LLaVA-Med uses GPT-4 to turn PubMed figure captions into multi-turn conversations. That is cheap and scalable, but inherits the biases and errors of the generator model — a reason to evaluate on expert-curated benchmarks.
