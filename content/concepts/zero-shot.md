---
id: zero-shot
term: Zero-shot learning
short: Make predictions for categories the model was never explicitly trained on, by describing them in text.
related:
  - vlm
  - contrastive-learning
  - latent-space
  - retrieval
families:
  - vlm
papers:
  - clip
  - chexzero
---

With a [[vlm|vision–language model]] you embed text prompts such as 'chest X-ray with pneumothorax' and 'normal chest X-ray' and classify an image by whichever prompt is closest in the shared [[latent-space]]. No task-specific labels are used.

Caveats: results are sensitive to prompt wording, calibration is often poor, and zero-shot accuracy typically lags a supervised [[linear-probe]] on the same task. It is best used for screening, retrieval, and hypothesis generation, and rarely as the final clinical endpoint.
