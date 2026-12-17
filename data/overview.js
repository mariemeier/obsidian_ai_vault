/* Home / Overview page — generated from content/overview.md. */
(window.KB = window.KB || {}).overview = {
  eyebrow: "Interactive knowledge base",
  title: "Foundation models for medical imaging",
  lead: "Explore three families of foundation models — **self-supervised vision encoders**, **vision–language models** and **vision large language models** — compare their architectures and training strategies, read the original papers, and find candidates for your radiomics experiments.",
  familyOrder: ["ssl", "vlm", "vllm"],
  flowSteps: [
    {
      id: "ssl",
      flowIn: "Images only",
      label: "Self-supervised encoders",
      connector: "+ paired text →"
    },
    {
      id: "vlm",
      flowIn: "Images + text in one space",
      label: "Vision–language models",
      connector: "+ language model →"
    },
    {
      id: "vllm",
      flowIn: "Images in, text out",
      label: "Vision large language models"
    }
  ],
  featuredConcepts: [
    "contrastive-learning",
    "embedding",
    "latent-space",
    "frozen-encoder",
    "fine-tuning",
    "zero-shot",
    "multimodal-fusion",
    "self-distillation",
    "projector",
    "icc"
  ],
  familiesTitle: "Three families, one shared idea: pretrain once, reuse many times",
  pathTitle: "A suggested path",
  conceptsTitle: "Concepts you will meet",
  conceptsHint: "hover, focus or click a term",
  radiomicsTitle: "Best fits for radiomics experiments",
  radiomicsIntro: "Models rated 3 / 3 for radiomics relevance. [See how they plug into a pipeline →](#/radiomics)",
  shortlistTitle: "My shortlist",
  shortlistEmpty: "Star ☆ any model to keep it here. The shortlist is stored in your browser only.",
  familiesNote: "Also see: [promptable segmentation models](#/family/seg) (adjacent family used upstream of radiomics) and the [side-by-side comparison](#/families).",
  suggestedPath: "<!-- One line per step: N. [**Title**](#/route) — short subtitle (subtitle must follow the link, separated by — or -). -->\n\n1. [**Learn the vocabulary**](#/glossary/contrastive-learning) — Contrastive learning, embeddings, latent space, frozen encoders…\n2. [**Compare the three families**](#/families) — Inputs, objectives, outputs, strengths and limits side by side\n3. [**Browse and filter the models**](#/models) — Search by modality, 2D/3D, openness; compare up to four\n4. [**Read the original papers**](#/papers) — Open publications in a new tab\n5. [**Plan a radiomics experiment**](#/radiomics) — Pipeline integration patterns, model finder, checklist\n6. [**Check your understanding**](#/qa) — Questions with answers linked to models and papers",
  conceptsNote: "[Open the full glossary →](#/glossary)"
};
