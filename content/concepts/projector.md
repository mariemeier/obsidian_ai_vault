---
id: projector
term: Projector (vision–language connector)
short: >-
  A small network (linear layer, MLP, Q-Former or perceiver) that translates vision-encoder features into tokens an LLM
  can read.
related:
  - vllm
  - multimodal-fusion
  - instruction-tuning
families:
  - vllm
papers:
  - llava
diagram:
  src: assets/diagrams/concept-projector.svg
  alt: >-
    N patch features from the vision encoder enter the projector, which outputs M visual tokens in the LLM embedding
    dimension; they are concatenated with the prompt tokens and fed to the LLM decoder.
  caption: The projector turns N patch features into M tokens the LLM can read.
---

The projector is the bridge in a [[vllm|VLLM]]. Typical alignment training first updates only the projector (with encoder and LLM frozen) on image–caption pairs, and then the LLM is updated in an [[instruction-tuning]] stage. Perceiver-style projectors compress many visual tokens into a fixed number, which is critical for 3D volumes.
