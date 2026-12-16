---
id: multimodal-fusion-how
cat: Practice
q: What does multimodal fusion mean in practice?
families:
  - vlm
  - vllm
models:
  - llava-med
  - merlin
papers:
  - llava
concepts:
  - multimodal-fusion
  - projector
---

## Answer

[[multimodal-fusion|Multimodal fusion]] means combining several information sources. For a radiomics model the simplest and most robust form is **late fusion**: concatenate image embeddings with clinical variables and fit a regularized model. In VLLMs the fusion is done by a [[projector]] that feeds image tokens to the LLM.

## Go deeper

Early fusion needs aligned raw inputs and more data; cross-attention fusion needs a large pretrained system.
