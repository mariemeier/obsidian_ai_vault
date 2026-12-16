/* Q&A — generated from content/qa/*.md. */
(window.KB = window.KB || {}).qa = [
{
  id: "add-content",
  cat: "Practice",
  q: "How do I add a new model, paper, question or concept to this knowledge base?",
  families: [],
  models: [],
  papers: [],
  concepts: [],
  a: "Edit the corresponding file in the `data/` folder: add one object to `models.js`, `papers.js`, `qa.js` or `concepts.js`. Cross-links, search, filters, glossary lists and the comparison table update automatically. The About page has templates and a data-consistency check.",
  more: "Use `[[concept-id]]`, `[[model-id]]` and `[[paper-id]]` inside any text field to create links."
},
{
  id: "contrastive-quick",
  cat: "Basics",
  q: "What is contrastive learning, in one paragraph?",
  families: ["ssl", "vlm"],
  models: ["fmcib", "clip", "biomedclip", "ct-clip"],
  papers: ["simclr", "clip"],
  concepts: ["contrastive-learning", "latent-space"],
  a: "[[contrastive-learning|Contrastive learning]] trains an encoder so that matching pairs end up close in the [[latent-space]] and non-matching pairs are far apart. In SSL the pair is two augmented views of the same image; in VLMs it is an image and its caption or report.",
  more: "The loss (InfoNCE) asks: among all items in the batch, which one is my partner? Augmentations define invariances, so for CT choose them carefully. [[simclr]] and [[clip]] are the two reference papers."
},
{
  id: "embedding-meaning",
  cat: "Basics",
  q: "What does an embedding actually represent?",
  families: ["ssl", "vlm"],
  models: ["dinov2", "fmcib"],
  papers: [],
  concepts: ["embedding", "latent-space", "domain-shift"],
  a: "An [[embedding]] is a vector in the [[latent-space]] that summarizes what the encoder considers relevant about the input. Its individual dimensions have no human meaning; what matters is that similar inputs are close.",
  more: "Sanity check: visualize embeddings with UMAP, coloured by scanner and by outcome. If the structure follows the scanner, you have a [[domain-shift]] problem."
},
{
  id: "first-experiment",
  cat: "Practice",
  q: "What would be a good first radiomics experiment?",
  families: ["ssl"],
  models: ["fmcib", "ct-fm"],
  papers: ["fmcib", "pyradiomics"],
  concepts: ["radiomics", "icc"],
  a: "Pick one CT dataset with a clear endpoint. Compute a PyRadiomics baseline. Add two embedding extractors (e.g. [[fmcib]] and [[ct-fm]]) on the same ROIs, with a regularized head and nested cross-validation. Finally, run a robustness analysis with perturbed seed points or masks.",
  more: "Use the experiment checklist on the Radiomics applications page to track the steps."
},
{
  id: "frozen-vs-ft",
  cat: "Practice",
  q: "Frozen encoder, linear probe or fine-tuning: how do I choose?",
  families: ["ssl", "vlm"],
  models: ["retfound", "dinov2", "fmcib"],
  papers: ["mae", "dinov2"],
  concepts: ["frozen-encoder", "linear-probe", "fine-tuning", "peft"],
  a: "Start with a [[frozen-encoder]] and a [[linear-probe]]: it is cheap, reproducible and hard to overfit. Move to [[fine-tuning]] (or [[peft|LoRA]]) only if the frozen baseline is clearly insufficient and you have enough labeled data and an external validation set.",
  more: "MAE-style models such as [[retfound]] often benefit more from fine-tuning than DINO-style models, whose frozen features are usually strong."
},
{
  id: "interpretability",
  cat: "Radiomics",
  q: "How can I make embeddings more interpretable?",
  families: ["vlm", "ssl"],
  models: ["biomedclip", "merlin", "ct-clip"],
  papers: [],
  concepts: ["zero-shot", "retrieval"],
  a: "Three options: (1) use VLM **concept scores** from text prompts ([[zero-shot]]); (2) show **nearest neighbours** via [[retrieval]]; (3) combine embeddings with a few handcrafted or clinical variables so the model has understandable components.",
  more: "Saliency maps are available for ViTs and CNNs, but should be treated as a sanity check rather than as an explanation."
},
{
  id: "multimodal-fusion-how",
  cat: "Practice",
  q: "What does multimodal fusion mean in practice?",
  families: ["vlm", "vllm"],
  models: ["llava-med", "merlin"],
  papers: ["llava"],
  concepts: ["multimodal-fusion", "projector"],
  a: "[[multimodal-fusion|Multimodal fusion]] means combining several information sources. For a radiomics model the simplest and most robust form is **late fusion**: concatenate image embeddings with clinical variables and fit a regularized model. In VLLMs the fusion is done by a [[projector]] that feeds image tokens to the LLM.",
  more: "Early fusion needs aligned raw inputs and more data; cross-attention fusion needs a large pretrained system."
},
{
  id: "open-models",
  cat: "Models",
  q: "Which models are fully open, and which are gated or closed?",
  families: ["ssl", "vlm", "vllm"],
  models: ["dinov2", "uni", "med-palm-m"],
  papers: [],
  concepts: [],
  a: "Fully open code and weights include [[dinov2]], [[biomedclip]], [[fmcib]], [[ct-fm]], [[merlin]], [[radfm]], [[medsam]]. **Gated** (request access, often non-commercial) include [[uni]], [[virchow2]], [[conch]], [[medgemma]], [[medsiglip]]. **Closed:** [[med-palm-m]].",
  more: "'Open' does not imply 'free for any use': read the licence on the model card (non-commercial and research-only terms are common)."
},
{
  id: "pipeline-integration",
  cat: "Radiomics",
  q: "Where do foundation models plug into a radiomics pipeline?",
  families: ["ssl", "vlm", "vllm", "seg"],
  models: ["medsam", "fmcib", "medgemma"],
  papers: ["lambin2012"],
  concepts: ["radiomics"],
  a: "At three places: **ROI generation** (promptable segmentation), **feature extraction** (SSL / VLM embeddings or concept scores) and **annotation / report parsing** (VLLM). The Radiomics applications page shows each step with the effect of each family.",
  more: "The most direct experiment is feature extraction, since it can be tested by swapping a single block of the pipeline."
},
{
  id: "radiomics-replace",
  cat: "Radiomics",
  q: "Can foundation-model embeddings replace handcrafted radiomics?",
  families: ["ssl"],
  models: ["fmcib", "ct-fm"],
  papers: ["fmcib", "pyradiomics"],
  concepts: ["radiomics", "ibsi", "embedding"],
  a: "They can **complement or replace** them, with trade-offs: embeddings often perform better with small data and capture more complex patterns, but lose interpretability and standardization ([[ibsi]]). A pragmatic design is to compute both on the same ROIs and compare, and to test a hybrid.",
  more: "[[fmcib]] reports improvements over handcrafted features and over training from scratch for several cancer-imaging tasks, especially with limited labels. Treat such results as hypotheses for your cohort, and re-test."
},
{
  id: "risks",
  cat: "Practice",
  q: "What are the main pitfalls when using foundation models?",
  families: ["ssl", "vlm", "vllm"],
  models: [],
  papers: ["fairmedfm", "zhang-metaxas"],
  concepts: ["data-leakage", "domain-shift", "hallucination"],
  a: "(1) [[data-leakage|Pretraining leakage]] between model data and your test set; (2) [[domain-shift]] across scanners and sites; (3) preprocessing mismatch with the model's training; (4) [[hallucination]] in generative models; (5) licence limits; (6) performance reported on curated benchmarks that does not transfer.",
  more: "[[fairmedfm]] shows how models behave differently across subgroups and datasets."
},
{
  id: "robustness",
  cat: "Radiomics",
  q: "How do I test the robustness of embeddings like radiomic features?",
  families: ["ssl", "seg"],
  models: ["fmcib", "medsam"],
  papers: ["pyradiomics", "orlhac2018"],
  concepts: ["icc", "harmonization", "domain-shift"],
  a: "Use the same logic as feature-level [[icc]] filtering: perturb the ROI (re-segmentation, expert vs automatic mask, shifted seed points, different crops), re-compute embeddings, and measure agreement. Keep only the dimensions or summary scores that are reproducible, and test across scanners ([[harmonization]]).",
  more: "If you plan to substitute automatic masks for expert masks, test with both feature-level ICC and downstream endpoint performance."
},
{
  id: "three-families",
  cat: "Basics",
  q: "How do the three families differ?",
  families: ["ssl", "vlm", "vllm"],
  models: ["dinov2", "biomedclip", "medgemma"],
  papers: [],
  concepts: ["self-supervised-learning", "vlm", "vllm"],
  a: "**SSL encoders** learn from images alone and output embeddings. **VLMs** learn from image–text pairs and output embeddings in a shared image–text space. **VLLMs** attach a language model and generate free text. Moving from SSL to VLM to VLLM adds more flexibility (text prompts, then conversation) at the cost of more compute and, for VLLMs, less reliable numeric output.",
  more: "Use the Families page for a side-by-side table and a small decision helper."
},
{
  id: "vllm-radiomics",
  cat: "Radiomics",
  q: "Is a VLLM useful for radiomics?",
  families: ["vllm"],
  models: ["medgemma", "radfm", "m3d-lamed"],
  papers: ["llava-med"],
  concepts: ["vllm", "hallucination", "peft"],
  a: "Rarely as a feature extractor, because text output is non-deterministic and numerically unreliable. It is useful as an **assistant**: parse reports into structured fields, draft descriptions for review, or explore cohorts. Always verify against a reference because of [[hallucination]].",
  more: "Open candidates: [[medgemma]] (fine-tunable with LoRA), [[radfm]] and [[m3d-lamed]] for 3D."
},
{
  id: "vlm-without-text",
  cat: "Basics",
  q: "Can you use a VLM without text? If yes, how do image-encoder embeddings from a VLM differ from those of a self-supervised vision encoder?",
  families: ["ssl", "vlm"],
  models: ["biomedclip", "biovil-t", "dinov2", "chexzero"],
  papers: ["clip", "biovil"],
  concepts: [
    "vlm",
    "embedding",
    "contrastive-learning",
    "frozen-encoder",
    "self-supervised-learning",
    "domain-shift",
    "zero-shot"
  ],
  a: "**Yes.** At inference you can use only the **image encoder** as a [[frozen-encoder]] and ignore the text tower. That is standard for feature extraction and [[linear-probe|linear probing]] (e.g. [[biomedclip]], [[biovil-t]], [[chexzero]]).\n\nThe difference is in **what the embedding was trained to mean**:\n\n- **VLM image encoder**: trained with [[contrastive-learning]] so image vectors align with **captions or reports** in a shared [[latent-space]]. The image tower is pushed toward semantics that co-occur with text—often coarse, reportable findings—not only toward an internal vision pretext task.\n- **SSL vision encoder**: trained from **images alone** ([[self-supervised-learning]]: augmented views, self-distillation, masking). Invariances come from augmentations and architecture, not from pairing with language.\n\nSo both outputs are numeric [[embedding|embeddings]], but the geometry, robustness and what counts as “similar” can differ. For radiomics, treat them as **competing feature extractors**: same ROI preprocessing, compare on your endpoint, and watch [[domain-shift]] and stability ([[icc]])—do not assume one replaces the other without ablation.",
  more: "You only need text at inference if you want **[[zero-shot]] concept scores** or retrieval (compare the image embedding to text prompts). For pure prediction from ROI features, SSL and VLM image towers are both valid; many studies still benchmark against an SSL baseline such as [[dinov2]]. See [[clip]] and [[biovil]] for how the dual-encoder recipe differs from image-only SSL."
},
{
  id: "what-is-fm",
  cat: "Basics",
  q: "What is a foundation model in medical imaging?",
  families: ["ssl", "vlm", "vllm"],
  models: [],
  papers: ["bommasani2021", "zhang-metaxas"],
  concepts: ["foundation-model", "frozen-encoder", "fine-tuning"],
  a: "A [[foundation-model|foundation model]] is pretrained once on large and diverse data, usually without task-specific labels, then reused for many tasks: as a [[frozen-encoder]] that produces [[embedding|embeddings]], or after [[fine-tuning]]. In this knowledge base there are three families: [[self-supervised-learning|self-supervised vision encoders]], [[vlm|vision–language models]] and [[vllm|vision large language models]].",
  more: "The key idea is amortization: pretraining is expensive and done by a few groups; downstream experiments become cheap and need fewer labeled cases. [[bommasani2021]] introduced the term; [[zhang-metaxas]] discuss the medical-imaging-specific challenges."
},
{
  id: "which-3d",
  cat: "Models",
  q: "Which models handle 3D CT/MRI natively?",
  families: ["ssl", "vlm", "vllm", "seg"],
  models: ["fmcib", "ct-fm", "ct-clip", "merlin", "radfm", "m3d-lamed"],
  papers: [],
  concepts: [],
  a: "SSL: [[fmcib]], [[ct-fm]], [[swinunetr-ssl]]. VLM: [[ct-clip]], [[merlin]]. VLLM: [[radfm]], [[m3d-lamed]], [[ct-chat]]. Segmentation: [[sam-med3d]], [[vista3d]]. Almost all focus on CT; MRI coverage is still thin.",
  more: "Open the model database and filter on '3D' to compare them."
},
{
  id: "which-family-when",
  cat: "Basics",
  q: "Which family should I use for which problem?",
  families: ["ssl", "vlm", "vllm", "seg"],
  models: ["fmcib", "ct-clip", "medgemma", "medsam"],
  papers: [],
  concepts: ["radiomics"],
  a: "Need numeric features for a prediction model → **SSL encoder** (or the image tower of a VLM). Need text-defined concepts, retrieval or cohort search → **VLM**. Need explanations, question answering, report drafting or extraction → **VLLM**. Need a mask → **promptable segmentation**.",
  more: "In practice the combination is common: segmentation model → ROI, SSL encoder → embedding, VLM → concept scores for interpretability, VLLM → report/structured-extraction front-end."
},
{
  id: "zero-shot-trust",
  cat: "Basics",
  q: "How reliable is zero-shot classification?",
  families: ["vlm"],
  models: ["chexzero", "biomedclip", "ct-clip"],
  papers: ["chexzero", "clip"],
  concepts: ["zero-shot", "retrieval"],
  a: "[[zero-shot|Zero-shot]] results can be impressive for common findings (e.g. [[chexzero]]), but depend on prompt wording and are usually below a supervised [[linear-probe]]. Use zero-shot for screening, retrieval or hypothesis generation, not as the final endpoint.",
  more: "Report all prompts tried, calibrate scores on a validation split, and validate every concept against expert labels before using it as a feature."
}
];
