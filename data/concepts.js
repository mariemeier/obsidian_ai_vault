/* Glossary / concepts — generated from content/concepts/*.md. Edit Markdown, then npm run build. */
(window.KB = window.KB || {}).concepts = [
{
  id: "contrastive-learning",
  term: "Contrastive learning",
  short: "Train an encoder so that matching pairs (two views of one image, or an image and its caption) end up close in latent space and non-matching pairs end up far apart.",
  related: [
    "latent-space",
    "embedding",
    "self-supervised-learning",
    "zero-shot",
    "vlm"
  ],
  families: ["ssl", "vlm"],
  papers: ["simclr", "clip", "siglip"],
  diagram: {
    src: "assets/diagrams/concept-contrastive-learning.svg",
    alt: "Left: positive pairs are two views of one image or an image and its report; negatives are other items in the batch. Right: in the latent space the anchor is pulled towards its positive and pushed away from the negatives.",
    caption: "Where positive and negative pairs come from, and what the loss does in the latent space."
  },
  long: "Contrastive learning shapes the [[latent-space]] with pairs. A 'positive' pair should be close, 'negatives' should be far. The usual loss is InfoNCE: for each item in a batch, identify its true partner among all other items.\n\n- **Vision-only SSL**: positives are two augmentations of the same image (SimCLR, MoCo). The augmentations decide what the model becomes invariant to, so for CT you must be careful with intensity and crop augmentations.\n- **Vision–language**: positives are an image and its caption or report (CLIP, BiomedCLIP, CT-CLIP). Negatives are the other captions in the batch.\n\nPractical notes: classic contrastive training likes large batches (many negatives). SigLIP replaces the softmax with a pairwise sigmoid loss, which relaxes this. Use the 'Models using it' list below to see which models in this knowledge base are trained this way."
},
{
  id: "data-leakage",
  term: "Pretraining data leakage",
  short: "When your test data (or its reports/images) was already seen during the foundation model's pretraining, inflating results.",
  related: ["domain-shift", "radiomics"],
  families: ["ssl", "vlm", "vllm"],
  papers: [],
  long: "Public datasets such as MIMIC-CXR, TCIA collections, DeepLesion or TCGA are widely used for pretraining. If your evaluation cohort overlaps, performance estimates are optimistic. Check each model's pretraining sources, prefer held-out institutional data for final validation, and report the overlap risk."
},
{
  id: "domain-shift",
  term: "Domain shift",
  short: "A mismatch between the data a model was trained on and the data it is applied to (scanner, protocol, population, modality).",
  related: ["harmonization", "icc", "fine-tuning", "data-leakage"],
  families: ["ssl", "vlm", "vllm"],
  papers: ["fairmedfm"],
  long: "Foundation models reduce but do not remove domain shift. Typical triggers: different CT reconstruction kernel, MRI sequence, contrast phase, hospital, or population. Mitigations: harmonization, test-time normalization, fine-tuning, and always external validation."
},
{
  id: "embedding",
  term: "Embedding",
  short: "A fixed-length vector that summarizes an image, patch, volume or text. Similar content gives nearby vectors.",
  related: ["latent-space", "frozen-encoder", "linear-probe", "radiomics"],
  families: ["ssl", "vlm", "vllm"],
  papers: [],
  long: "An embedding is the output of an encoder: for example a 768-dimensional vector for a CT lesion patch. It lives in the [[latent-space]]. Embeddings can be fed to a simple classifier or survival model, compared with cosine similarity for retrieval, or compared with text embeddings in a [[vlm|vision–language model]].\n\nFor radiomics, an embedding plays the role that the hundreds of handcrafted features (shape, first-order, texture) play in a classical pipeline — with two differences: dimensions have no direct clinical meaning, and the vector depends on the pretrained model and its preprocessing. That is why robustness checks ([[icc]]) matter."
},
{
  id: "encoder-network",
  term: "Encoder",
  short: "The network (CNN or Transformer) that maps raw input to an embedding.",
  related: ["embedding", "vision-transformer", "frozen-encoder"],
  families: ["ssl", "vlm", "vllm"],
  papers: [],
  long: "Encoders are the reusable part of most foundation models. In a dual-encoder [[vlm|VLM]] there is an image encoder and a text encoder; in a [[vllm|VLLM]] the vision encoder feeds a language model through a [[projector]]."
},
{
  id: "fine-tuning",
  term: "Fine-tuning",
  short: "Continue training a pretrained model on your own labeled data, updating some or all weights.",
  related: ["frozen-encoder", "peft", "linear-probe", "domain-shift"],
  families: ["ssl", "vlm", "vllm"],
  papers: [],
  long: "Full fine-tuning updates every weight; it can reach the best accuracy but needs more labeled data, careful learning rates, and risks overfitting and forgetting. Intermediate options: unfreeze only the last blocks, or use [[peft|parameter-efficient fine-tuning]] (LoRA).\n\nRule of thumb for small radiomics cohorts: start with a [[frozen-encoder]] + [[linear-probe]], and only fine-tune if the gap to a strong baseline justifies it and you can validate externally."
},
{
  id: "foundation-model",
  term: "Foundation model",
  short: "A large model pretrained on broad data (usually without task-specific labels) that can be adapted to many downstream tasks.",
  related: ["self-supervised-learning", "embedding", "fine-tuning", "frozen-encoder"],
  families: ["ssl", "vlm", "vllm"],
  papers: ["bommasani2021"],
  long: "A foundation model is pretrained once on very large, diverse data and then reused for many tasks, either as a fixed feature extractor ([[frozen-encoder]]) or after adaptation ([[fine-tuning]]).\n\nIn this knowledge base three families are covered: [[self-supervised-learning|self-supervised vision encoders]], [[vlm|vision–language models]] and [[vllm|vision large language models]]. Promptable segmentation models are listed as an adjacent family because they are often used upstream of radiomics.\n\nWhat makes a model 'foundational' is less its size than the reuse pattern: one expensive pretraining, many cheap downstream experiments."
},
{
  id: "frozen-encoder",
  term: "Frozen encoder",
  short: "Use a pretrained encoder as a fixed feature extractor: its weights are not updated; only a small head is trained on your data.",
  related: ["linear-probe", "fine-tuning", "embedding", "peft"],
  families: ["ssl", "vlm"],
  papers: [],
  long: "With a frozen encoder you run every image once to obtain [[embedding|embeddings]], then train a light model (logistic regression, MLP, Cox model) on top. Advantages: tiny compute, no catastrophic forgetting, almost no overfitting on small cohorts, and reproducible features that can be cached.\n\nLimitation: if your modality or task differs a lot from the pretraining data, a frozen encoder cannot adapt; consider [[fine-tuning]] or [[peft|parameter-efficient tuning]]. The evaluation protocol that measures the quality of a frozen encoder is the [[linear-probe]]."
},
{
  id: "hallucination",
  term: "Hallucination",
  short: "Fluent but unsupported output: a VLLM describes findings that are not in the image.",
  related: ["vllm", "instruction-tuning"],
  families: ["vllm"],
  papers: [],
  long: "Because VLLMs generate text from a language prior, they can invent findings, measurements or comparisons. For quantitative work, never use free-text output as ground truth; use VLLMs for drafting, exploration, or structured extraction that is verified against a reference."
},
{
  id: "harmonization",
  term: "Harmonization (ComBat)",
  short: "Statistical correction of feature differences caused by scanner, site or protocol rather than biology.",
  related: ["domain-shift", "radiomics", "icc"],
  families: ["ssl", "vlm"],
  papers: ["orlhac2018"],
  long: "ComBat and related methods estimate and remove site effects from feature matrices. The same idea can be applied to embeddings, but check that the biology you care about is not removed along with site effects, and fit the correction only on training data."
},
{
  id: "ibsi",
  term: "IBSI",
  short: "Image Biomarker Standardisation Initiative: reference definitions and values for radiomic features so that software implementations agree.",
  related: ["radiomics", "harmonization", "icc"],
  families: ["ssl", "seg"],
  papers: ["ibsi", "pyradiomics"],
  long: "IBSI defines features, preprocessing (resampling, discretisation) and reporting guidelines, with reference datasets to check software. PyRadiomics is largely IBSI-compliant. Foundation-model embeddings have no equivalent standard yet, so document the model version, preprocessing and input size for every experiment."
},
{
  id: "icc",
  term: "ICC / feature robustness",
  short: "Intraclass correlation: a measure of how reproducible a feature is under perturbation (re-segmentation, rescan, different reader).",
  related: ["radiomics", "harmonization", "promptable-segmentation", "domain-shift"],
  families: ["ssl", "seg"],
  papers: ["pyradiomics"],
  long: "In radiomics, features are commonly filtered by ICC across segmentations (e.g. expert vs. automatic mask) or test–retest scans. The same protocol can test whether foundation-model embeddings are stable: compute embeddings under perturbed masks/crops, shifted seed points and scanner changes, and keep only dimensions (or summaries) that stay reproducible."
},
{
  id: "instruction-tuning",
  term: "Instruction tuning",
  short: "Fine-tune a model on (instruction, input, answer) examples so that it follows prompts and answers in a helpful format.",
  related: ["vllm", "projector", "hallucination"],
  families: ["vllm"],
  papers: ["llava", "llava-med"],
  long: "For medical VLLMs the instruction data is often **synthetic**: for example LLaVA-Med uses GPT-4 to turn PubMed figure captions into multi-turn conversations. That is cheap and scalable, but inherits the biases and errors of the generator model — a reason to evaluate on expert-curated benchmarks."
},
{
  id: "latent-space",
  term: "Latent space",
  short: "The learned high-dimensional space where embeddings live. Distances and directions in it encode learned notions of similarity.",
  related: ["embedding", "contrastive-learning", "zero-shot", "domain-shift"],
  families: ["ssl", "vlm"],
  papers: [],
  long: "'Latent' means not directly observed: the axes are learned, not defined by humans. The geometry is what matters — neighbouring points correspond to images the model considers similar.\n\nIn a [[vlm|vision–language model]] images and text share one latent space, which is what makes [[zero-shot]] classification possible: embed the sentence 'spiculated nodule' and find the closest images, or the closest sentence to an image.\n\nUseful sanity checks: project embeddings with UMAP/PCA and colour by scanner, site or acquisition protocol. If points cluster by scanner rather than by biology, expect [[domain-shift]] problems."
},
{
  id: "linear-probe",
  term: "Linear probe",
  short: "Train only a linear classifier on top of frozen embeddings to measure how good the representation is.",
  related: ["frozen-encoder", "embedding", "fine-tuning"],
  families: ["ssl", "vlm"],
  papers: ["dinov2"],
  long: "A linear probe is both an evaluation protocol and a very practical baseline: if a logistic regression on frozen embeddings already works, you probably do not need heavier adaptation. It is also the fairest way to compare encoders because the head contributes little."
},
{
  id: "llm",
  term: "Large language model (LLM)",
  short: "An autoregressive Transformer pretrained on text to predict the next token; the 'brain' of a VLLM.",
  related: ["vllm", "projector", "instruction-tuning"],
  families: ["vllm"],
  papers: [],
  long: "LLMs such as Llama, Mistral or Gemma generate text token by token. In a [[vllm|VLLM]] they receive image tokens (via a [[projector]]) alongside the user's text prompt."
},
{
  id: "masked-image-modeling",
  term: "Masked image modeling",
  short: "Hide a large fraction of image patches and train the model to reconstruct them; the encoder must learn anatomy and texture to succeed.",
  related: ["self-supervised-learning", "vision-transformer", "fine-tuning"],
  families: ["ssl"],
  papers: ["mae"],
  long: "In a Masked Autoencoder (MAE) about 75% of patches are masked. The encoder only sees visible patches (cheap), a light decoder reconstructs the missing pixels, and after pretraining the decoder is discarded.\n\nIt scales well to 3D volumes where contrastive negatives are expensive, and is used by RETFound and by the slide encoder of Prov-GigaPath. Features usually benefit more from [[fine-tuning]] than from a pure [[linear-probe]]."
},
{
  id: "mil",
  term: "Multiple instance learning (MIL)",
  short: "Learn a slide- or volume-level prediction from many tile- or patch-level embeddings with only a global label.",
  related: ["embedding", "frozen-encoder"],
  families: ["ssl"],
  papers: ["uni"],
  long: "Whole-slide images are too large to encode at once, so they are cut into thousands of tiles. A pathology encoder (UNI, Virchow2) embeds each tile and an aggregator (attention-MIL, transformer) pools them into a slide-level prediction. The same idea applies to large CT volumes tiled into sub-volumes."
},
{
  id: "multimodal-fusion",
  term: "Multimodal fusion",
  short: "Combining information from several modalities (images, text, tabular clinical data, genomics) in one model.",
  related: ["projector", "vllm", "embedding"],
  families: ["vlm", "vllm"],
  papers: [],
  long: "Common strategies:\n\n- **Early fusion**: concatenate inputs or low-level features before modeling.\n- **Late fusion**: model each modality separately and combine predictions or embeddings (e.g. concatenate an image [[embedding]] with age, stage and lab values, then fit a Cox model).\n- **Cross-attention / token fusion**: a [[projector]] turns image features into tokens that a language model attends to, as in [[vllm|VLLMs]].\n\nFor small radiomics cohorts, late fusion of frozen embeddings with clinical variables is usually the most robust starting point."
},
{
  id: "peft",
  term: "Parameter-efficient fine-tuning (LoRA)",
  short: "Adapt a large model by training a small number of added parameters (e.g. low-rank adapters) while the base weights stay frozen.",
  related: ["fine-tuning", "frozen-encoder", "vllm"],
  families: ["vllm"],
  papers: ["lora"],
  long: "LoRA inserts small low-rank matrices into attention/linear layers and trains only those. Storage per task is tiny and the base model is untouched. It is the standard way to specialise a [[vllm|VLLM]] (e.g. Merlin's report generation uses a LoRA-tuned LLM) without retraining billions of parameters."
},
{
  id: "projector",
  term: "Projector (vision–language connector)",
  short: "A small network (linear layer, MLP, Q-Former or perceiver) that translates vision-encoder features into tokens an LLM can read.",
  related: ["vllm", "multimodal-fusion", "instruction-tuning"],
  families: ["vllm"],
  papers: ["llava"],
  diagram: {
    src: "assets/diagrams/concept-projector.svg",
    alt: "N patch features from the vision encoder enter the projector, which outputs M visual tokens in the LLM embedding dimension; they are concatenated with the prompt tokens and fed to the LLM decoder.",
    caption: "The projector turns N patch features into M tokens the LLM can read."
  },
  long: "The projector is the bridge in a [[vllm|VLLM]]. Typical alignment training first updates only the projector (with encoder and LLM frozen) on image–caption pairs, and then the LLM is updated in an [[instruction-tuning]] stage. Perceiver-style projectors compress many visual tokens into a fixed number, which is critical for 3D volumes."
},
{
  id: "promptable-segmentation",
  term: "Promptable segmentation",
  short: "Segmentation guided by a user prompt (click, box, rough mask) rather than a fixed list of classes — the SAM paradigm.",
  related: ["radiomics", "icc", "vision-transformer"],
  families: ["seg"],
  papers: ["sam", "medsam"],
  long: "SAM-style models separate a heavy image encoder from a light prompt encoder + mask decoder: the image is encoded once, then many prompts are decoded quickly. Medical adaptations (MedSAM, SAM-Med3D) retrain on masks from many modalities.\n\nIn radiomics they help generate or refine the ROI. Always measure how much feature values change relative to expert masks ([[icc]]) before substituting one for the other."
},
{
  id: "radiomics",
  term: "Radiomics",
  short: "High-throughput extraction of quantitative features from medical images to predict clinical endpoints.",
  related: ["ibsi", "icc", "harmonization", "embedding"],
  families: ["ssl", "vlm", "vllm", "seg"],
  papers: ["lambin2012", "pyradiomics"],
  long: "Classical radiomics: segment a region of interest, compute standardized handcrafted features (shape, intensity, texture — see [[ibsi]]) with tools like PyRadiomics, select stable features ([[icc]], [[harmonization]]), and fit a statistical or machine-learning model.\n\n'Deep radiomics' replaces or augments the handcrafted features with [[embedding|embeddings]] from a pretrained model. See the Radiomics applications section for concrete integration patterns for each family."
},
{
  id: "retrieval",
  term: "Image–text retrieval",
  short: "Find the most similar images (or reports) to a query image or sentence by comparing embeddings.",
  related: ["zero-shot", "latent-space", "vlm"],
  families: ["vlm"],
  papers: ["biomedclip"],
  long: "Because a [[vlm|VLM]] puts images and text in one [[latent-space]], you can search a cohort with a sentence ('cavitating lung lesion') or find look-alike cases for an image. For radiomics this is a cheap way to audit a cohort, find mislabeled cases, and explain predictions by showing nearest neighbours."
},
{
  id: "self-distillation",
  term: "Self-distillation (DINO-style)",
  short: "A student network is trained to match the output of a slowly updated teacher copy of itself, seeing different crops of the same image — no negatives needed.",
  related: ["self-supervised-learning", "vision-transformer", "linear-probe"],
  families: ["ssl"],
  papers: ["dino", "dinov2"],
  long: "In DINO / DINOv2 the teacher is an exponential moving average of the student. Both see different crops of the same image; the student must predict the teacher's output distribution. Collapse is avoided through centering and sharpening rather than negatives.\n\nDINOv2 adds a patch-level (iBOT-style) objective and large curated data. The resulting features are strong for linear probing and dense tasks, which is why many medical encoders (RAD-DINO, UNI, Virchow2, Prov-GigaPath) reuse the recipe."
},
{
  id: "self-supervised-learning",
  term: "Self-supervised learning (SSL)",
  short: "Learning representations from unlabeled data by solving a pretext task built from the data itself (e.g. matching two views, reconstructing masked patches).",
  related: [
    "contrastive-learning",
    "self-distillation",
    "masked-image-modeling",
    "embedding"
  ],
  families: ["ssl"],
  papers: ["simclr", "dino", "mae"],
  long: "SSL removes the need for manual labels during pretraining: the supervisory signal is derived from the data. In imaging, the dominant recipes are:\n\n- [[contrastive-learning]]: pull together two augmented views of the same image (SimCLR, MoCo).\n- [[self-distillation]]: a student network matches a slowly updated teacher (DINO, DINOv2).\n- [[masked-image-modeling]]: hide patches and reconstruct them (MAE).\n\nThe output is an [[encoder-network|encoder]] that maps an image to an [[embedding]]. This is attractive in medicine because unlabeled scans are abundant while expert annotations are scarce."
},
{
  id: "vision-transformer",
  term: "Vision Transformer (ViT)",
  short: "A Transformer that splits an image into patches, embeds them as tokens and processes them with self-attention.",
  related: ["encoder-network", "self-distillation", "masked-image-modeling"],
  families: ["ssl", "vlm", "vllm"],
  papers: ["vit"],
  long: "ViTs have become the default backbone for foundation models. Image → patch tokens (+ position information) → stack of attention blocks → a [CLS] token or pooled patch tokens as the [[embedding]]. Costs grow with the number of tokens, which is why 3D volumes use hierarchical or windowed variants (Swin) or sub-volumes."
},
{
  id: "vllm",
  term: "Vision large language model (VLLM)",
  short: "A large language model that can also read images: a vision encoder feeds tokens into an LLM that generates text answers or reports.",
  related: ["projector", "instruction-tuning", "hallucination", "vlm", "llm"],
  families: ["vllm"],
  papers: ["llava", "llava-med"],
  long: "A VLLM (often called a multimodal LLM) combines a vision encoder, a [[projector]], and an LLM decoder. It is trained with [[instruction-tuning]] on image–question–answer data, so it can answer questions, describe findings, and draft reports.\n\nFor radiomics, VLLMs are less suited to producing quantitative features, and more suited to report drafting, structured extraction, cohort exploration and clinician-facing interfaces. Their main risk is [[hallucination]]."
},
{
  id: "vlm",
  term: "Vision–language model (VLM)",
  short: "A model that aligns images and text in one embedding space, typically with two encoders trained contrastively (CLIP-style).",
  related: ["contrastive-learning", "zero-shot", "retrieval", "vllm"],
  families: ["vlm"],
  papers: ["clip"],
  long: "In this knowledge base 'VLM' means the **contrastive dual-encoder** family: an image encoder and a text encoder trained so that matching image–caption pairs are close in a shared [[latent-space]]. They produce embeddings (not free text) and enable [[zero-shot]] classification and [[retrieval]].\n\nGenerative models that produce text are covered by [[vllm|VLLMs]]. Some systems (Merlin, CoCa-based CONCH) mix both ideas."
},
{
  id: "zero-shot",
  term: "Zero-shot learning",
  short: "Make predictions for categories the model was never explicitly trained on, by describing them in text.",
  related: ["vlm", "contrastive-learning", "latent-space", "retrieval"],
  families: ["vlm"],
  papers: ["clip", "chexzero"],
  long: "With a [[vlm|vision–language model]] you embed text prompts such as 'chest X-ray with pneumothorax' and 'normal chest X-ray' and classify an image by whichever prompt is closest in the shared [[latent-space]]. No task-specific labels are used.\n\nCaveats: results are sensitive to prompt wording, calibration is often poor, and zero-shot accuracy typically lags a supervised [[linear-probe]] on the same task. It is best used for screening, retrieval, and hypothesis generation, and rarely as the final clinical endpoint."
}
];
