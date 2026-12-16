/* Model families — generated from content/families/*.md. */
(window.KB = window.KB || {}).families = [
{
  id: "ssl",
  order: 1,
  core: true,
  name: "Self-supervised vision encoders",
  short: "SSL encoders",
  icon: "◎",
  tagline: "Learn to see from images alone.",
  summary: "Encoders pretrained on large unlabeled image collections with contrastive, self-distillation or masked-reconstruction objectives. They output embeddings you can reuse with a light prediction head.",
  howItWorks: [
    {
      title: "1 · Pretext task",
      text: "Create a training signal from unlabeled images: two augmented views to match, or hidden patches to reconstruct."
    },
    {
      title: "2 · Encoder",
      text: "A CNN or [[vision-transformer|Vision Transformer]] maps each image (or 3D patch) to an [[embedding]] in a learned [[latent-space]]."
    },
    {
      title: "3 · Reuse",
      text: "Freeze the encoder and train a small head ([[linear-probe]], Cox model, MIL aggregator), or [[fine-tuning|fine-tune]] when you have enough labeled data."
    }
  ],
  arch: [
    ["Unlabeled images"],
    ["Augment / mask"],
    ["Encoder (ViT / CNN)"],
    ["Pretext loss"],
    ["Embedding"]
  ],
  diagram: {
    src: "assets/diagrams/family-ssl.svg",
    alt: "Two augmented views of an unlabeled image go through a shared encoder; a pretext loss trains it. Afterwards the frozen encoder feeds a light prediction head.",
    caption: "Pretraining with a pretext loss, then reuse as a [[frozen-encoder]] with a light head."
  },
  input: "Image, tile or 3D patch",
  objective: "Contrastive, self-distillation or masked reconstruction",
  output: "Embedding vector (per image / patch / tile)",
  labels: "None for pretraining",
  typicalUse: "Frozen features + light head; initialization for fine-tuning; patch features for MIL",
  strengths: [
    "Needs no labels or reports",
    "Features are well suited to linear probing and survival modeling",
    "Small, cheap to run once embeddings are cached",
    "Modality-specific variants exist (CXR, pathology, retina, CT lesions)"
  ],
  limits: [
    "Embeddings are not directly interpretable",
    "No text interface (no zero-shot, no report generation)",
    "3D / MRI coverage is still fragmented",
    "Sensitive to preprocessing and domain shift"
  ],
  radiomicsFit: 3,
  keyConcepts: [
    "self-supervised-learning",
    "contrastive-learning",
    "self-distillation",
    "masked-image-modeling",
    "embedding",
    "frozen-encoder",
    "linear-probe",
    "mil"
  ],
  keyPapers: ["simclr", "dino", "dinov2", "mae", "fmcib", "ctfm", "uni"],
  intro: "A self-supervised vision encoder is trained **without labels or text**: the supervisory signal is built from the images themselves ([[contrastive-learning]], [[self-distillation]], [[masked-image-modeling]]). After pretraining you keep the encoder and discard the pretext head. The encoder turns a 2D image, a tile, or a 3D lesion patch into an [[embedding]] that can be used as a [[frozen-encoder]] or [[fine-tuning|fine-tuned]].",
  radiomicsNote: "Closest to 'deep radiomics': an ROI or lesion patch becomes an embedding that replaces or complements handcrafted IBSI features."
},
{
  id: "vlm",
  order: 2,
  core: true,
  name: "Vision–language models (VLMs)",
  short: "VLMs",
  icon: "⇄",
  tagline: "Learn images and words in one shared space.",
  summary: "Dual-encoder models (CLIP-style) trained on image–text pairs with a contrastive loss. Images and text land in the same embedding space, enabling zero-shot classification and retrieval.",
  howItWorks: [
    {
      title: "1 · Paired data",
      text: "Collect image–text pairs: figure + caption, X-ray + report, CT volume + report."
    },
    {
      title: "2 · Two encoders",
      text: "An image encoder and a text encoder produce [[embedding|embeddings]] of the same size."
    },
    {
      title: "3 · Contrastive alignment",
      text: "Matching pairs are pulled together and mismatched pairs pushed apart ([[contrastive-learning]])."
    },
    {
      title: "4 · Use",
      text: "Classify by comparing an image embedding to text prompts ([[zero-shot]]), search ([[retrieval]]), or reuse the image encoder as a [[frozen-encoder]]."
    }
  ],
  arch: [
    ["Image", "Text"],
    ["Image encoder", "Text encoder"],
    ["Shared latent space"],
    ["Contrastive loss"]
  ],
  diagram: {
    src: "assets/diagrams/family-vlm.svg",
    alt: "An image encoder and a text encoder map an image and its report into a shared latent space; a similarity matrix with a contrastive loss pulls matching pairs together. At inference, text prompts are compared with the image embedding.",
    caption: "[[contrastive-learning|Contrastive]] training on image–text pairs, then [[zero-shot]] use with text prompts."
  },
  input: "Image (or volume) + text",
  objective: "Contrastive image–text alignment (InfoNCE / sigmoid), sometimes + captioning",
  output: "Image and text embeddings in a shared space",
  labels: "Text captions / reports (weak labels)",
  typicalUse: "Zero-shot classification, retrieval, weak labels, image encoder for downstream heads",
  strengths: [
    "Flexible label definitions via text prompts",
    "Searchable cohorts (text → images)",
    "Learns from existing reports without manual labeling",
    "Image encoder is reusable like an SSL encoder"
  ],
  limits: [
    "Depends on report/caption quality and privacy-constrained data",
    "Zero-shot is prompt-sensitive and often below supervised probes",
    "Typically captures coarse findings better than fine quantitative detail",
    "Fewer 3D models, mostly CT"
  ],
  radiomicsFit: 2,
  keyConcepts: [
    "vlm",
    "contrastive-learning",
    "zero-shot",
    "retrieval",
    "latent-space",
    "multimodal-fusion"
  ],
  keyPapers: ["clip", "biomedclip", "chexzero", "conch", "ct-rate", "merlin"],
  intro: "A vision–language model has an **image encoder** and a **text encoder** trained jointly so that an image and its caption or report are close in a shared [[latent-space]] ([[contrastive-learning]]). This enables [[zero-shot]] classification with text prompts and [[retrieval]]. In medicine the pairs come from PubMed figures (BiomedCLIP), chest X-ray reports (CheXzero, BioViL-T), pathology captions (CONCH) or 3D CT with reports (CT-CLIP, Merlin).",
  radiomicsNote: "Use the image encoder as an embedding extractor, and text prompts to create interpretable 'concept scores' (e.g. spiculation, necrosis) as extra features or for cohort audit."
},
{
  id: "vllm",
  order: 3,
  core: true,
  name: "Vision large language models (VLLMs)",
  short: "VLLMs",
  icon: "✎",
  tagline: "Look at the image, then talk about it.",
  summary: "A vision encoder plus a projector plus a large language model. Instruction-tuned to answer questions, describe findings and draft reports, with free-text output.",
  howItWorks: [
    {
      title: "1 · Vision encoder",
      text: "A pretrained encoder (often CLIP/SigLIP/ViT, sometimes a 3D ViT) converts the image into visual features."
    },
    {
      title: "2 · Projector",
      text: "A [[projector]] maps those features to tokens in the LLM's input space ([[multimodal-fusion]])."
    },
    {
      title: "3 · LLM decoder",
      text: "The [[llm]] reads image tokens + the text prompt and generates an answer autoregressively."
    },
    {
      title: "4 · Tuning",
      text: "Stage 1 aligns the projector on captions; stage 2 uses [[instruction-tuning]] (often with [[peft|LoRA]]) on medical Q&A or reports."
    }
  ],
  arch: [
    ["Image / volume", "Text prompt"],
    ["Vision encoder", "Tokenizer"],
    ["Projector"],
    ["LLM decoder"],
    ["Generated text"]
  ],
  diagram: {
    src: "assets/diagrams/family-vllm.svg",
    alt: "A vision encoder and a projector turn an image into visual tokens; together with the tokenized text prompt they enter an LLM decoder that generates a text answer or report.",
    caption: "Vision encoder, [[projector]] and [[llm|LLM]]. Training: projector alignment, then [[instruction-tuning]]."
  },
  input: "Image(s) or volume + text prompt",
  objective: "Next-token prediction on instruction/answer or report text",
  output: "Free text (answers, reports, structured JSON)",
  labels: "Instruction / report text",
  typicalUse: "Visual question answering, report drafting, structured extraction, clinician-facing assistants",
  strengths: [
    "Natural-language interface and explanations",
    "Can combine image with clinical context in the prompt",
    "Report generation and structured extraction",
    "Fast-moving, with open medical models (MedGemma, RadFM, LLaVA-Med)"
  ],
  limits: [
    "[[hallucination|Hallucinations]] and weak quantitative reliability",
    "Heavy compute and memory, especially for 3D",
    "Hard to turn into reproducible numeric features",
    "Evaluation and governance are immature"
  ],
  radiomicsFit: 1,
  keyConcepts: [
    "vllm",
    "llm",
    "projector",
    "instruction-tuning",
    "peft",
    "hallucination",
    "multimodal-fusion"
  ],
  keyPapers: ["llava", "llava-med", "radfm", "medgemma", "m3d", "chexagent"],
  intro: "A vision large language model connects a vision encoder to a [[llm|large language model]] through a [[projector]]. After alignment and [[instruction-tuning]] it can answer questions about an image, describe findings, or draft a report. The output is generated text rather than an embedding, so these models are the most flexible interface — and the most exposed to [[hallucination]].",
  radiomicsNote: "Best as an assistant around the pipeline (report parsing, structured extraction, QC, cohort exploration), not as the source of quantitative features."
},
{
  id: "seg",
  order: 4,
  core: false,
  name: "Adjacent: promptable segmentation models",
  short: "Segmentation FMs",
  icon: "▦",
  tagline: "Produce the ROI that radiomics starts from.",
  summary: "SAM-lineage and universal segmentation models. They are not one of the three main families, but they often sit upstream of radiomics to create or refine masks.",
  howItWorks: [
    {
      title: "1 · Encode once",
      text: "A heavy image encoder embeds the whole image/volume."
    },
    {
      title: "2 · Prompt",
      text: "A click, box or rough mask is encoded by a light prompt encoder."
    },
    {
      title: "3 · Decode",
      text: "A mask decoder combines both and outputs a mask in milliseconds."
    }
  ],
  arch: [
    ["Image / volume", "Prompt (click / box)"],
    ["Image encoder", "Prompt encoder"],
    ["Mask decoder"],
    ["Mask"]
  ],
  input: "Image / volume + prompt",
  objective: "Supervised mask prediction (Dice + cross-entropy / focal)",
  output: "Segmentation mask",
  labels: "Masks (large, multi-source)",
  typicalUse: "ROI generation, interactive annotation, mask refinement",
  strengths: [
    "Dramatically cheaper than manual delineation",
    "Interactive correction",
    "Several 3D options"
  ],
  limits: [
    "Boundary quality varies by modality",
    "Not self-supervised: trained on mask datasets",
    "Radiomic features can be sensitive to boundary differences"
  ],
  radiomicsFit: 3,
  keyConcepts: ["promptable-segmentation", "icc", "radiomics"],
  keyPapers: ["sam", "medsam", "sam-med3d", "vista3d"],
  intro: "Segmentation foundation models take an image and a prompt (click, box) and return a mask ([[promptable-segmentation]]). They are included here because the ROI is the first step of any radiomics pipeline and feature stability depends on it ([[icc]]).",
  radiomicsNote: "Upstream tool: generate masks from boxes or seed points, then test feature stability against expert masks."
}
];
