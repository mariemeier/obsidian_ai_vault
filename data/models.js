/* Model database — generated from content/models/*.md. */
(window.KB = window.KB || {}).models = [
{
  id: "biomedclip",
  name: "BiomedCLIP",
  family: "vlm",
  year: 2023,
  org: "Microsoft Research",
  dims: "2D",
  modality: ["Multi"],
  domain: ["Biomedical figures: radiology, pathology, microscopy, charts"],
  params: "ViT-B/16 + PubMedBERT (~200M)",
  summary: "CLIP-style model pretrained on 15 million PubMed Central figure–caption pairs, covering many biomedical image types.",
  arch: [
    ["Figure", "Caption"],
    ["ViT-B/16", "PubMedBERT text encoder"],
    ["Shared latent space"],
    ["Contrastive loss"]
  ],
  training: {
    strategy: "OpenCLIP-style [[contrastive-learning]] with PubMedBERT text encoder on PMC-15M figure–caption pairs.",
    pretrainingTask: "Maximize similarity between matched figure and caption embeddings in a shared latent space.",
    loss: "Symmetric image–text InfoNCE (CLIP loss)",
    objective: "Symmetric image–text InfoNCE (CLIP loss)",
    data: "PMC-15M (15M figure–caption pairs)"
  },
  benchmarks: [
    {
      task: "PMC-15M held-out validation retrieval",
      dataset: "PMC-15M validation split",
      metric: "image-to-text R@1 (%)",
      value: "89.36",
      baseline: "OpenAI CLIP ViT-B/16 (WIT-400M)",
      baselineValue: "11.65",
      setting: "BiomedCLIP ViT-B/16-448-PMB/256 (Table 6)",
      source: {
        paper: "biomedclip",
        loc: "Table 6"
      }
    }
  ],
  concepts: [
    "contrastive-learning",
    "zero-shot",
    "retrieval",
    "latent-space",
    "embedding",
    "vlm",
    "vision-transformer",
    "frozen-encoder"
  ],
  access: "open",
  license: "MIT",
  links: {
    weights: "https://huggingface.co/microsoft/BiomedCLIP-PubMedBERT_256-vit_base_patch16_224"
  },
  papers: ["biomedclip"],
  applications: [
    "Zero-shot classification across image types",
    "Cross-modal retrieval",
    "General-purpose biomedical 2D encoder"
  ],
  radiomics: {
    score: 2,
    text: "Cheap 2D baseline: use slice or key-slice embeddings of the ROI, or zero-shot text prompts to score concepts for cohort audit."
  },
  related: [
    {
      id: "clip",
      why: "Base recipe"
    },
    {
      id: "llava-med",
      why: "Uses PMC-15M captions for its alignment stage"
    },
    {
      id: "medsiglip",
      why: "Newer medical vision–language encoder"
    }
  ],
  caveats: "Figures are not raw clinical scans; performance on volumetric CT/MRI slices must be tested."
},
{
  id: "biomedgpt",
  name: "BiomedGPT",
  family: "vllm",
  year: 2024,
  org: "Lehigh Univ. / collaborators",
  dims: "2D",
  modality: ["Multi"],
  domain: ["Unified biomedical vision-language-text tasks"],
  params: "33M / 93M / 182M (S/M/B)",
  summary: "Lightweight unified generative model that treats many biomedical vision, language and vision–language tasks as sequence generation.",
  arch: [
    ["Image", "Text instruction"],
    ["Image tokenizer", "Text tokenizer"],
    ["Unified encoder–decoder Transformer"],
    ["Generated tokens (text / boxes / answers)"]
  ],
  training: {
    strategy: "Multi-task pretraining and [[instruction-tuning|instruction-style tuning]] in an OFA-like unified sequence-to-sequence framework.",
    pretrainingTask: "Sequence-to-sequence next-token prediction",
    loss: "Sequence-to-sequence next-token prediction",
    objective: "Sequence-to-sequence next-token prediction",
    data: "Multi-source biomedical image–text corpora"
  },
  concepts: ["multimodal-fusion", "instruction-tuning", "vllm", "fine-tuning"],
  access: "open",
  license: "Non-commercial / academic",
  links: {
    code: "https://github.com/taokz/BiomedGPT"
  },
  benchmarks: [],
  papers: ["biomedgpt"],
  applications: [
    "Image captioning and VQA",
    "Report generation",
    "Multi-task biomedical text tasks"
  ],
  radiomics: {
    score: 0,
    text: "Small and easy to run; useful for quick experiments with generative biomedical models."
  },
  related: [{
      id: "llava-med",
      why: "Alternative generalist biomedical model"
    }],
  caveats: "Small models, 2D, academic licence."
},
{
  id: "biovil-t",
  name: "BioViL-T",
  family: "vlm",
  year: 2023,
  org: "Microsoft Health Futures",
  dims: "2D",
  modality: ["X-ray"],
  domain: ["Chest X-ray with prior images + reports"],
  params: "ResNet-50 + temporal fusion + CXR-BERT",
  summary: "Chest X-ray vision–language model that uses the prior study as extra context, aligning findings with their temporal changes.",
  arch: [
    ["Current X-ray + prior X-ray", "Report"],
    ["CNN + temporal fusion", "CXR-BERT"],
    ["Shared latent space"],
    ["Contrastive + masked LM loss"]
  ],
  training: {
    strategy: "[[contrastive-learning|Contrastive]] alignment of (current, prior) image pairs with report text, plus language-modeling objectives that exploit temporal references.",
    pretrainingTask: "Contrastive + masked language modeling",
    loss: "Contrastive + masked language modeling",
    objective: "Contrastive + masked language modeling",
    data: "MIMIC-CXR image sequences and reports"
  },
  concepts: [
    "contrastive-learning",
    "zero-shot",
    "embedding",
    "vlm",
    "multimodal-fusion"
  ],
  access: "open",
  license: "MIT",
  links: {
    weights: "https://huggingface.co/microsoft/BiomedVLP-BioViL-T"
  },
  benchmarks: [],
  papers: ["biovil-t", "biovil"],
  applications: [
    "Phrase grounding and report-aware progression analysis",
    "Temporal classification of findings"
  ],
  radiomics: {
    score: 1,
    text: "A model of how to include longitudinal context, relevant for response-assessment studies."
  },
  related: [
    {
      id: "rad-dino",
      why: "Image-only SSL alternative"
    },
    {
      id: "chexzero",
      why: "CLIP-style alternative"
    },
    {
      id: "chexagent",
      why: "Generative CXR counterpart"
    }
  ],
  caveats: "Chest X-ray only."
},
{
  id: "chexagent",
  name: "CheXagent",
  family: "vllm",
  year: 2024,
  org: "Stanford AIMI",
  dims: "2D",
  modality: ["X-ray"],
  domain: ["Chest X-ray interpretation"],
  params: "~8B (vision encoder + bridge + LLM)",
  summary: "Instruction-tuned vision–language foundation model for chest X-rays, with the CheXinstruct and CheXbench resources.",
  arch: [
    ["Chest X-ray", "Prompt"],
    ["Vision encoder", "Tokenizer"],
    ["Vision–language bridge"],
    ["Clinical LLM"],
    ["Findings / answer"]
  ],
  training: {
    strategy: "Pretrain the clinical LLM, train vision encoder and bridge, then [[instruction-tuning]] on a large chest-X-ray instruction set.",
    pretrainingTask: "Next-token prediction",
    loss: "Next-token prediction",
    objective: "Next-token prediction",
    data: "CheXinstruct (millions of instruction pairs)"
  },
  concepts: [
    "multimodal-fusion",
    "projector",
    "instruction-tuning",
    "llm",
    "vllm",
    "hallucination"
  ],
  access: "open",
  license: "Research use (see model card)",
  links: {
    weights: "https://huggingface.co/StanfordAIMI/CheXagent-8b"
  },
  benchmarks: [],
  papers: ["chexagent"],
  applications: [
    "CXR report and finding generation",
    "Visual Q&A",
    "Temporal comparison"
  ],
  radiomics: {
    score: 0,
    text: "CXR only; mainly an example of a domain-specific instruction-tuned model."
  },
  related: [
    {
      id: "biovil-t",
      why: "Contrastive CXR counterpart"
    },
    {
      id: "rad-dino",
      why: "Image-only CXR encoder"
    }
  ],
  caveats: "Research use; hallucination risk."
},
{
  id: "chexzero",
  name: "CheXzero",
  family: "vlm",
  year: 2022,
  org: "Stanford / Harvard",
  dims: "2D",
  modality: ["X-ray"],
  domain: ["Chest X-ray"],
  params: "CLIP ViT-B/32 fine-tuned",
  summary: "Showed that a CLIP-style model trained on unannotated X-ray reports can detect pathologies zero-shot at a level comparable to radiologists on several findings.",
  arch: [
    ["Chest X-ray", "Report impression"],
    ["ViT image encoder", "Text encoder"],
    ["Shared latent space"],
    ["Contrastive loss"]
  ],
  training: {
    strategy: "CLIP-style [[contrastive-learning]] on chest X-ray / report pairs, then [[zero-shot]] prompt scoring.",
    pretrainingTask: "Align image and text embeddings for paired MIMIC-CXR studies and report impressions.",
    loss: "Symmetric image–text contrastive (InfoNCE) loss",
    objective: "Symmetric image–text contrastive (InfoNCE) loss",
    data: "MIMIC-CXR image–report pairs"
  },
  benchmarks: [
    {
      task: "Mean CheXpert pathology classification",
      dataset: "CheXpert",
      metric: "mean AUC",
      value: "0.889",
      setting: "Zero-shot (no chest labels used in training)",
      source: {
        paper: "chexzero",
        loc: "Table 1"
      }
    },
    {
      task: "Pleural effusion detection",
      dataset: "CheXpert",
      metric: "AUC",
      value: "0.932",
      baseline: "MoCo-CXR (1% labels)",
      baselineValue: "0.885",
      setting: "Zero-shot vs label-efficient baseline (Table 3)",
      source: {
        paper: "chexzero",
        loc: "Table 3"
      }
    }
  ],
  concepts: ["contrastive-learning", "zero-shot", "embedding", "vlm"],
  access: "open",
  license: "Open (see repository)",
  links: {
    code: "https://github.com/rajpurkarlab/CheXzero"
  },
  papers: ["chexzero"],
  applications: [
    "Zero-shot multi-label chest X-ray classification",
    "Detection of unseen pathologies via prompts"
  ],
  radiomics: {
    score: 0,
    text: "Conceptual template for using text prompts as label definitions."
  },
  related: [
    {
      id: "medclip",
      why: "Alternative CXR VLM"
    },
    {
      id: "biovil-t",
      why: "Alternative CXR VLM"
    }
  ],
  caveats: "Chest X-ray only; prompt design matters."
},
{
  id: "clip",
  name: "CLIP",
  family: "vlm",
  year: 2021,
  org: "OpenAI",
  dims: "2D",
  modality: ["General"],
  domain: ["General-purpose (natural images)"],
  params: "ResNet / ViT image tower + Transformer text tower",
  summary: "The blueprint of vision–language dual encoders: align images and captions in one space with a contrastive loss.",
  arch: [
    ["Image", "Caption"],
    ["Image encoder", "Text encoder"],
    ["Shared latent space"],
    ["Symmetric InfoNCE over batch"]
  ],
  training: {
    strategy: "Batch-wise [[contrastive-learning]]: each image must pick its own caption among all captions in the batch, and vice versa.",
    pretrainingTask: "Symmetric InfoNCE",
    loss: "Symmetric InfoNCE",
    objective: "Symmetric InfoNCE",
    data: "~400M web image–text pairs"
  },
  concepts: [
    "contrastive-learning",
    "zero-shot",
    "latent-space",
    "embedding",
    "retrieval",
    "vlm",
    "vision-transformer"
  ],
  access: "open",
  license: "MIT",
  links: {
    code: "https://github.com/openai/CLIP"
  },
  benchmarks: [],
  papers: ["clip"],
  applications: [
    "Zero-shot classification by text prompts",
    "Initialization of medical CLIP variants and VLLM vision towers"
  ],
  radiomics: {
    score: 0,
    text: "Not medical, but the concept to understand: it explains how every medical CLIP-style model below works."
  },
  related: [
    {
      id: "biomedclip",
      why: "CLIP recipe on PubMed figures"
    },
    {
      id: "pubmedclip",
      why: "CLIP fine-tuned on radiology"
    },
    {
      id: "medsiglip",
      why: "Sigmoid-loss successor, medical-tuned"
    }
  ],
  caveats: "Natural-image domain only."
},
{
  id: "conch",
  name: "CONCH",
  family: "vlm",
  year: 2024,
  org: "Mahmood Lab (Harvard / BWH)",
  dims: "2D",
  modality: ["Pathology"],
  domain: ["Computational pathology"],
  params: "ViT-B/16 + text Transformer (CoCa-style)",
  summary: "Pathology vision–language model trained with both contrastive and captioning objectives on over a million image–caption pairs.",
  arch: [
    ["Pathology image", "Caption"],
    ["ViT image encoder", "Text encoder"],
    ["Contrastive alignment"],
    ["+ caption decoder (CoCa)"]
  ],
  training: {
    strategy: "CoCa-style: [[contrastive-learning|contrastive]] image–text alignment plus an autoregressive captioning loss.",
    pretrainingTask: "Contrastive + captioning",
    loss: "Contrastive + captioning",
    objective: "Contrastive + captioning",
    data: "~1.17M pathology image–caption pairs"
  },
  concepts: [
    "contrastive-learning",
    "zero-shot",
    "retrieval",
    "embedding",
    "vlm",
    "vision-transformer"
  ],
  access: "gated",
  license: "CC-BY-NC-ND 4.0 (request access)",
  links: {
    code: "https://github.com/mahmoodlab/CONCH",
    weights: "https://huggingface.co/MahmoodLab/CONCH"
  },
  benchmarks: [],
  papers: ["conch"],
  applications: [
    "Zero-shot slide and tile classification",
    "Image–text retrieval",
    "Segmentation and captioning"
  ],
  radiomics: {
    score: 0,
    text: "Pathology. Illustrates a VLM combining contrastive and generative training."
  },
  related: [
    {
      id: "uni",
      why: "Vision-only counterpart from the same lab"
    },
    {
      id: "plip",
      why: "Smaller pathology VLM"
    }
  ],
  caveats: "Gated weights, non-commercial licence."
},
{
  id: "ct-chat",
  name: "CT-CHAT",
  family: "vllm",
  year: 2024,
  org: "Bern / TUM / collaborators",
  dims: "3D",
  modality: ["CT"],
  domain: ["Chest CT dialogue"],
  params: "CT-CLIP encoder + Llama-based LLM",
  summary: "Chat model for 3D chest CT built by connecting the CT-CLIP vision encoder to an LLM, trained on a large synthetic Q&A set derived from CT-RATE.",
  arch: [
    ["3D chest CT", "Question"],
    ["CT-CLIP image encoder", "Tokenizer"],
    ["Projector"],
    ["Llama LLM"],
    ["Answer"]
  ],
  training: {
    strategy: "Connect the pretrained CT-CLIP encoder to an LLM and [[instruction-tuning|instruction-tune]] on question–answer pairs generated from CT-RATE reports.",
    pretrainingTask: "Next-token prediction",
    loss: "Next-token prediction",
    objective: "Next-token prediction",
    data: "CT-RATE-derived Q&A (millions of pairs)"
  },
  concepts: [
    "multimodal-fusion",
    "projector",
    "instruction-tuning",
    "llm",
    "vllm",
    "hallucination"
  ],
  access: "open",
  license: "Non-commercial (see repository)",
  links: {
    code: "https://github.com/ibrahimethemhamamci/CT-CHAT"
  },
  benchmarks: [],
  papers: ["ct-rate"],
  applications: ["Chest-CT visual question answering", "Report-style summaries"],
  radiomics: {
    score: 1,
    text: "Interface layer on top of a 3D chest-CT encoder; handy for cohort exploration."
  },
  related: [
    {
      id: "ct-clip",
      why: "Its vision encoder"
    },
    {
      id: "radfm",
      why: "Generalist alternative"
    },
    {
      id: "m3d-lamed",
      why: "Alternative 3D VLLM"
    }
  ],
  caveats: "Synthetic Q&A; chest CT only."
},
{
  id: "ct-clip",
  name: "CT-CLIP",
  family: "vlm",
  year: 2024,
  org: "Bern / TUM / collaborators",
  dims: "3D",
  modality: ["CT"],
  domain: ["Non-contrast chest CT + radiology reports"],
  params: "3D ViT-style image encoder + CXR-BERT",
  summary: "CLIP for 3D chest CT: aligns whole volumes with report text, enabling zero-shot detection of many abnormalities.",
  arch: [
    ["3D chest CT", "Report"],
    ["3D image encoder (CT-ViT)", "CXR-BERT"],
    ["Shared latent space"],
    ["Contrastive loss"]
  ],
  training: {
    strategy: "3D [[contrastive-learning]] between chest CT volumes and paired radiology report text (CT-RATE).",
    pretrainingTask: "Pull volume and report embeddings together for paired CT-RATE studies; repel mismatched pairs.",
    loss: "Cosine similarity contrastive loss (CLIP-style)",
    objective: "Cosine similarity contrastive loss (CLIP-style)",
    data: "CT-RATE: ~25k chest CT volumes with reports"
  },
  benchmarks: [
    {
      task: "Pleural effusion detection",
      dataset: "CT-RATE internal validation",
      metric: "AUROC",
      value: "0.92",
      baseline: "Supervised (baseline)",
      baselineValue: "0.71",
      setting: "Zero-shot CT-CLIP (prompt 7; vs supervised baseline)",
      source: {
        paper: "ct-rate",
        loc: "Figure 5a (internal validation)"
      }
    }
  ],
  concepts: [
    "contrastive-learning",
    "zero-shot",
    "retrieval",
    "embedding",
    "vlm",
    "multimodal-fusion"
  ],
  access: "open",
  license: "Non-commercial (CC BY-NC-SA)",
  links: {
    code: "https://github.com/ibrahimethemhamamci/CT-CLIP",
    weights: "https://huggingface.co/datasets/ibrahimhamamci/CT-RATE"
  },
  papers: ["ct-rate"],
  applications: [
    "Zero-shot detection of chest CT abnormalities",
    "3D image–report retrieval"
  ],
  radiomics: {
    score: 2,
    text: "Natural 3D chest-CT encoder + text probe; useful for cohort audit and as an embedding extractor for thoracic studies."
  },
  related: [
    {
      id: "ct-chat",
      why: "Chat model built on this encoder"
    },
    {
      id: "merlin",
      why: "Abdominal-CT 3D VLM"
    },
    {
      id: "fmcib",
      why: "Vision-only 3D CT alternative"
    }
  ],
  caveats: "Chest CT only; dataset licence is non-commercial."
},
{
  id: "ct-fm",
  name: "CT-FM",
  family: "ssl",
  year: 2025,
  org: "Harvard AIM Lab / Brigham and Women's",
  dims: "3D",
  modality: ["CT"],
  domain: ["Whole-body CT"],
  params: "3D SegResNet-style encoder",
  summary: "Large-scale contrastively pretrained 3D CT encoder evaluated on segmentation, triage, retrieval and semantic-understanding tasks.",
  arch: [
    ["3D CT volume"],
    ["Augmented crops"],
    ["3D encoder"],
    ["Contrastive objective"],
    ["Volume / region embeddings"]
  ],
  training: {
    strategy: "Label-agnostic 3D [[contrastive-learning|contrastive]] pretraining on public chest CT, then frozen or fine-tuned downstream use.",
    pretrainingTask: "Match augmented 3D crops from the same volume as positives; contrast with other volumes in the batch.",
    loss: "NT-Xent / SimCLR-style contrastive loss",
    objective: "NT-Xent / SimCLR-style contrastive loss",
    data: "~148,000 CT scans (Imaging Data Commons)"
  },
  benchmarks: [
    {
      task: "Whole-body organ / structure segmentation (TotalSegmentator)",
      dataset: "TotalSegmentator (Merlin split)",
      metric: "mean Dice",
      value: "0.9058",
      baseline: "Architectural baseline (same split)",
      baselineValue: "0.9017",
      setting: "CT-FM pretrained encoder + segmentation head (vs Merlin 0.862 on same comparison)",
      source: {
        paper: "ctfm",
        loc: "Figure 2 (main text)"
      }
    }
  ],
  concepts: [
    "self-supervised-learning",
    "contrastive-learning",
    "embedding",
    "frozen-encoder",
    "fine-tuning"
  ],
  access: "open",
  license: "Open weights (see model card)",
  links: {
    code: "https://github.com/project-lighter/CT-FM"
  },
  papers: ["ctfm"],
  applications: [
    "Whole-body and tumor segmentation",
    "Head-CT triage",
    "Retrieval of similar scans"
  ],
  radiomics: {
    score: 3,
    text: "Candidate 3D CT encoder for lesion or organ embeddings; compare directly with FMCIB and handcrafted features on your cohort."
  },
  related: [
    {
      id: "fmcib",
      why: "Lesion-centred predecessor"
    },
    {
      id: "swinunetr-ssl",
      why: "Earlier 3D CT SSL"
    }
  ],
  caveats: "Verify exact pretraining data sources for [[data-leakage|leakage]] against your evaluation cohort."
},
{
  id: "dinov2",
  name: "DINOv2",
  family: "ssl",
  year: 2023,
  org: "Meta AI",
  dims: "2D",
  modality: ["General"],
  domain: ["General-purpose (natural images)"],
  params: "ViT-S/B/L/g (21M – 1.1B)",
  summary: "General-purpose self-supervised ViT whose frozen features are strong on many tasks; the recipe behind several medical encoders.",
  arch: [
    ["Image crops"],
    ["ViT (patch tokens)"],
    ["Student ⇄ EMA teacher"],
    ["CLS + patch embeddings"]
  ],
  training: {
    strategy: "[[self-distillation]] with an image-level (DINO) and a patch-level (iBOT) objective on a curated dataset.",
    pretrainingTask: "DINO + iBOT + KoLeo regularizer",
    loss: "DINO + iBOT + KoLeo regularizer",
    objective: "DINO + iBOT + KoLeo regularizer",
    data: "LVD-142M curated natural images"
  },
  concepts: [
    "self-supervised-learning",
    "self-distillation",
    "masked-image-modeling",
    "vision-transformer",
    "embedding",
    "frozen-encoder",
    "linear-probe"
  ],
  access: "open",
  license: "Apache-2.0",
  links: {
    code: "https://github.com/facebookresearch/dinov2"
  },
  benchmarks: [],
  papers: ["dinov2", "dino"],
  applications: [
    "Frozen feature extractor for 2D slices or ROI crops",
    "Backbone that domain-specific encoders build on (RAD-DINO, UNI, Virchow2)"
  ],
  radiomics: {
    score: 2,
    text: "A strong generic baseline: run it on 2D slices or tri-planar crops of the ROI. Any medical encoder should be compared against it."
  },
  related: [
    {
      id: "rad-dino",
      why: "Same recipe, trained on chest X-rays"
    },
    {
      id: "uni",
      why: "Same recipe, trained on pathology"
    },
    {
      id: "retfound",
      why: "Alternative SSL recipe (masked reconstruction)"
    }
  ],
  archNote: "Smaller ViTs are distilled from the giant ViT-g model.",
  caveats: "Trained on natural images only; 3D data must be handled slice-wise or as multi-planar views."
},
{
  id: "fmcib",
  name: "FMCIB (Cancer Imaging Biomarker FM)",
  family: "ssl",
  year: 2024,
  org: "Harvard AIM Lab / Brigham and Women's",
  dims: "3D",
  modality: ["CT"],
  domain: ["Oncology CT lesions"],
  params: "3D ResNet-50",
  summary: "Contrastively pretrained 3D encoder that turns a lesion-centred CT patch into an embedding, designed explicitly as an alternative to handcrafted radiomics.",
  arch: [
    ["CT volume + lesion seed point"],
    ["Crop 3D patch around lesion"],
    ["3D ResNet-50 encoder"],
    ["Lesion embedding"],
    ["Linear / logistic / Cox model"]
  ],
  training: {
    strategy: "SimCLR-style [[contrastive-learning]] on 3D lesion patches (two augmented views per lesion).",
    pretrainingTask: "Pull together embeddings of two augmented crops from the same lesion; push apart different lesions.",
    loss: "InfoNCE (NT-Xent) contrastive loss",
    objective: "InfoNCE (NT-Xent) contrastive loss",
    data: "11,467 annotated CT lesions (DeepLesion)"
  },
  benchmarks: [
    {
      task: "Lung nodule malignancy prediction (use case 2)",
      dataset: "LUNA16 test subset (n = 170)",
      metric: "AUC",
      value: "0.944",
      baseline: "Med3D (fine-tuned)",
      baselineValue: "0.917",
      setting: "Fine-tuned foundation model, 100% training labels",
      source: {
        paper: "fmcib",
        loc: "Fig. 2e,f (main text)"
      }
    },
    {
      task: "2-year overall survival classification (NSCLC)",
      dataset: "LUNG1 (n = 420)",
      metric: "AUC",
      value: "0.638",
      setting: "Frozen encoder features + linear classifier (Foundation features)",
      source: {
        paper: "fmcib",
        loc: "Fig. 3a"
      }
    }
  ],
  concepts: [
    "self-supervised-learning",
    "contrastive-learning",
    "embedding",
    "frozen-encoder",
    "linear-probe",
    "radiomics",
    "icc"
  ],
  access: "open",
  license: "Open (see repository)",
  links: {
    code: "https://github.com/AIM-Harvard/foundation-cancer-image-biomarker"
  },
  papers: ["fmcib"],
  applications: [
    "Lung nodule malignancy",
    "Treatment-response and survival modeling",
    "Alternative / complement to PyRadiomics features"
  ],
  radiomics: {
    score: 3,
    text: "The most direct fit for radiomics experiments: seed point or box → patch → embedding. Because it only needs a lesion centre, a centre derived from a bidimensional (RECIST-style) measurement might replace a full mask (to be tested for stability, see [[icc]])."
  },
  related: [
    {
      id: "ct-fm",
      why: "Newer, larger-scale CT foundation model from the same group"
    },
    {
      id: "swinunetr-ssl",
      why: "Another 3D CT SSL encoder"
    },
    {
      id: "merlin",
      why: "3D CT embeddings supervised by text"
    }
  ],
  caveats: "Pretrained on CT lesions (DeepLesion); other modalities and sites need validation (see [[domain-shift]])."
},
{
  id: "gigapath",
  name: "Prov-GigaPath",
  family: "ssl",
  year: 2024,
  org: "Providence / Microsoft Research / UW",
  dims: "2D",
  modality: ["Pathology"],
  domain: ["Computational pathology"],
  params: "Tile encoder ViT-g/14 + LongNet slide encoder",
  summary: "Whole-slide foundation model: a DINOv2 tile encoder plus a LongNet slide encoder that models the whole slide as a very long token sequence.",
  arch: [
    ["Whole-slide image"],
    ["Tiles"],
    ["ViT-g tile encoder"],
    ["Tile embedding sequence"],
    ["LongNet slide encoder (MAE-style)"],
    ["Slide embedding"]
  ],
  training: {
    strategy: "Tile encoder with DINOv2 [[self-distillation]]; slide encoder pretrained with [[masked-image-modeling|masked autoencoding]] using dilated attention over thousands of tiles.",
    pretrainingTask: "DINOv2 (tiles) + masked autoencoding (slides)",
    loss: "DINOv2 (tiles) + masked autoencoding (slides)",
    objective: "DINOv2 (tiles) + masked autoencoding (slides)",
    data: "~1.3B tiles from ~171k slides (Providence)"
  },
  concepts: [
    "self-supervised-learning",
    "self-distillation",
    "masked-image-modeling",
    "vision-transformer",
    "embedding",
    "mil"
  ],
  access: "gated",
  license: "See Hugging Face card (gated)",
  links: {
    code: "https://github.com/prov-gigapath/prov-gigapath",
    weights: "https://huggingface.co/prov-gigapath/prov-gigapath"
  },
  benchmarks: [],
  papers: ["gigapath"],
  applications: [
    "Slide-level cancer subtyping and mutation prediction",
    "Context modeling across a full slide"
  ],
  radiomics: {
    score: 1,
    text: "Shows how to move from patch embeddings to one embedding per large scan; the same idea applies to long CT/MRI volumes."
  },
  related: [
    {
      id: "uni",
      why: "Tile encoder alternative"
    },
    {
      id: "virchow2",
      why: "Tile encoder alternative"
    }
  ],
  caveats: "Heavy compute for the slide encoder."
},
{
  id: "llava-med",
  name: "LLaVA-Med",
  family: "vllm",
  year: 2023,
  org: "Microsoft Research",
  dims: "2D",
  modality: ["Multi"],
  domain: ["Biomedical images + conversation"],
  params: "LLaVA-style, 7B–13B LLM",
  summary: "LLaVA adapted to biomedicine using GPT-4-generated instruction conversations built from PubMed figure captions.",
  arch: [
    ["Image", "Question"],
    ["Vision encoder (CLIP ViT)", "Tokenizer"],
    ["Projector"],
    ["LLM decoder"],
    ["Answer"]
  ],
  training: {
    strategy: "Two-stage curriculum on PMC captions then GPT-4 synthetic conversations (Stage 1 alignment, Stage 2 [[instruction-tuning]]).",
    pretrainingTask: "Stage 1 — caption-style alignment of vision encoder to LLM; Stage 2 — follow multimodal chat instructions.",
    loss: "Causal next-token prediction on multimodal sequences",
    objective: "Causal next-token prediction on multimodal sequences",
    data: "PMC-15M captions + 60K synthetic instruction conversations (60K-IM)"
  },
  benchmarks: [
    {
      task: "Radiology VQA (closed-set questions)",
      dataset: "VQA-RAD",
      metric: "accuracy (%)",
      value: "87.11",
      baseline: "BiomedCLIP",
      baselineValue: "82.05",
      setting: "Fine-tuned LLaVA-Med (BioMedCLIP vision encoder; Table 4a)",
      source: {
        paper: "llava-med",
        loc: "Table 4a"
      }
    },
    {
      task: "Biomedical visual chat (GPT-4 relative score)",
      dataset: "In-house biomedical visual conversation eval",
      metric: "GPT-4 relative score (%)",
      value: "50.2",
      baseline: "LLaVA (general domain)",
      baselineValue: "49.4",
      setting: "Best 60K-IM model vs general LLaVA (Table 1)",
      source: {
        paper: "llava-med",
        loc: "Table 1"
      }
    }
  ],
  concepts: [
    "multimodal-fusion",
    "projector",
    "instruction-tuning",
    "llm",
    "vllm",
    "hallucination",
    "fine-tuning"
  ],
  access: "open",
  license: "Research use (see repository)",
  links: {
    code: "https://github.com/microsoft/LLaVA-Med"
  },
  papers: ["llava-med", "llava"],
  applications: [
    "Biomedical visual Q&A",
    "Image description",
    "Conversational exploration"
  ],
  radiomics: {
    score: 1,
    text: "Useful for descriptive exploration of images and as a baseline VLLM; not for quantitative features."
  },
  related: [
    {
      id: "biomedclip",
      why: "Shares PMC-15M data source"
    },
    {
      id: "medgemma",
      why: "More recent open medical VLLM"
    },
    {
      id: "biomedgpt",
      why: "Alternative generalist biomedical model"
    }
  ],
  caveats: "Synthetic instructions inherit generator errors; hallucination risk."
},
{
  id: "m3d-lamed",
  name: "M3D-LaMed",
  family: "vllm",
  year: 2024,
  org: "BAAI",
  dims: "3D",
  modality: ["CT"],
  domain: ["3D medical images + text"],
  params: "3D ViT + 7B LLM (Llama-2 / Phi-3)",
  summary: "Open 3D medical multimodal LLM with a dedicated 3D image–text dataset (M3D-Data) and a 3D spatial pooling projector.",
  arch: [
    ["3D CT volume", "Prompt"],
    ["3D ViT (CLIP-pretrained)", "Tokenizer"],
    ["3D spatial pooling projector"],
    ["LLM"],
    ["Answer / report / segmentation tokens"]
  ],
  training: {
    strategy: "Align a 3D ViT with text (contrastive), then [[instruction-tuning]] an LLM across retrieval, report generation, VQA, positioning and segmentation tasks.",
    pretrainingTask: "Contrastive + next-token",
    loss: "Contrastive + next-token",
    objective: "Contrastive + next-token",
    data: "M3D-Data (~120k image–text pairs, ~660k instruction pairs)"
  },
  concepts: [
    "contrastive-learning",
    "multimodal-fusion",
    "projector",
    "instruction-tuning",
    "llm",
    "vllm"
  ],
  access: "open",
  license: "Open (see repository)",
  links: {
    code: "https://github.com/BAAI-DCAI/M3D"
  },
  benchmarks: [],
  papers: ["m3d"],
  applications: [
    "3D VQA and report generation",
    "3D retrieval",
    "Language-guided segmentation"
  ],
  radiomics: {
    score: 1,
    text: "Open 3D-aware VLLM for CT; potential assistant for volume-level descriptions and ROI localization experiments."
  },
  related: [
    {
      id: "radfm",
      why: "Alternative open 3D radiology VLLM"
    },
    {
      id: "ct-chat",
      why: "3D chest-CT chat model"
    }
  ],
  caveats: "Research stage."
},
{
  id: "med-flamingo",
  name: "Med-Flamingo",
  family: "vllm",
  year: 2023,
  org: "Stanford / collaborators",
  dims: "2D",
  modality: ["Multi"],
  domain: ["Few-shot medical VQA"],
  params: "OpenFlamingo-9B",
  summary: "Multimodal few-shot learner: continues pretraining OpenFlamingo on interleaved medical image–text documents for in-context learning.",
  arch: [
    ["Interleaved images + text"],
    ["Vision encoder (CLIP)"],
    ["Perceiver resampler"],
    ["LLM with gated cross-attention"],
    ["Generated text"]
  ],
  training: {
    strategy: "Continued pretraining of OpenFlamingo on paired and interleaved medical documents (publications and textbooks) to support few-shot prompting.",
    pretrainingTask: "Next-token prediction",
    loss: "Next-token prediction",
    objective: "Next-token prediction",
    data: "Medical publications and textbooks (interleaved)"
  },
  concepts: ["multimodal-fusion", "projector", "llm", "vllm", "hallucination"],
  access: "open",
  license: "Research use",
  links: {
    code: "https://github.com/snap-stanford/med-flamingo"
  },
  benchmarks: [],
  papers: ["med-flamingo"],
  applications: ["Few-shot medical VQA", "Rationale generation"],
  radiomics: {
    score: 0,
    text: "Interesting for in-context learning with a few example images."
  },
  related: [
    {
      id: "llava-med",
      why: "Alternative architecture (projector vs cross-attention)"
    }
  ],
  caveats: "Research prototype; evaluation largely VQA-based."
},
{
  id: "med-palm-m",
  name: "Med-PaLM M",
  family: "vllm",
  year: 2023,
  org: "Google Research / DeepMind",
  dims: "2D",
  modality: ["Multi"],
  domain: ["Generalist biomedical AI (imaging, genomics, text)"],
  params: "PaLM-E, up to 562B",
  summary: "Generalist multimodal biomedical model using one set of weights for many tasks. Closed, but an influential capability reference.",
  arch: [
    ["Image / genomic / text input"],
    ["ViT encoder"],
    ["Projection to LLM tokens"],
    ["PaLM LLM"],
    ["Text output"]
  ],
  training: {
    strategy: "Instruction-style [[fine-tuning]] of PaLM-E on MultiMedBench, a benchmark covering radiology, pathology, dermatology and genomics.",
    pretrainingTask: "Next-token prediction",
    loss: "Next-token prediction",
    objective: "Next-token prediction",
    data: "MultiMedBench"
  },
  concepts: ["multimodal-fusion", "instruction-tuning", "fine-tuning", "llm", "vllm"],
  access: "closed",
  license: "Not released",
  links: {},
  benchmarks: [],
  papers: ["med-palm-m"],
  applications: [
    "Generalist biomedical Q&A and report generation (research reference)"
  ],
  radiomics: {
    score: 0,
    text: "Closed; useful only as a benchmark for what generalist models can do."
  },
  related: [{
      id: "medgemma",
      why: "Open Google successor line"
    }],
  caveats: "Weights are not available."
},
{
  id: "medclip",
  name: "MedCLIP",
  family: "vlm",
  year: 2022,
  org: "UIUC / collaborators",
  dims: "2D",
  modality: ["X-ray"],
  domain: ["Chest X-ray + reports (unpaired)"],
  params: "Swin / ViT image encoder + BioClinicalBERT",
  summary: "Decouples images and reports so that unpaired data can be used, with a soft semantic-matching loss to avoid false negatives.",
  arch: [
    ["Chest X-ray", "Report"],
    ["Image encoder", "Text encoder"],
    ["Shared latent space"],
    ["Semantic-matching contrastive loss (UMLS labels)"]
  ],
  training: {
    strategy: "[[contrastive-learning|Contrastive]] learning with soft targets from medical-knowledge-based labels, allowing any image to be matched with any report.",
    pretrainingTask: "Semantic-matching loss",
    loss: "Semantic-matching loss",
    objective: "Semantic-matching loss",
    data: "CheXpert + MIMIC-CXR (unpaired)"
  },
  concepts: ["contrastive-learning", "zero-shot", "embedding", "vlm"],
  access: "open",
  license: "Open (see repository)",
  links: {
    code: "https://github.com/RyanWangZf/MedCLIP"
  },
  benchmarks: [],
  papers: ["medclip"],
  applications: [
    "Zero-shot CXR classification",
    "Image–text retrieval with limited paired data"
  ],
  radiomics: {
    score: 0,
    text: "Interesting for the idea of using knowledge-derived soft labels to handle false negatives in contrastive learning."
  },
  related: [
    {
      id: "chexzero",
      why: "Another CXR CLIP-style model"
    },
    {
      id: "biovil-t",
      why: "CXR vision–language with temporal context"
    }
  ],
  caveats: "Chest X-ray only."
},
{
  id: "medgemma",
  name: "MedGemma",
  family: "vllm",
  year: 2025,
  org: "Google (Health AI Developer Foundations)",
  dims: "2D",
  modality: ["Multi"],
  domain: ["Medical images + text"],
  params: "4B multimodal; 27B text / multimodal variants",
  summary: "Open-weight Gemma-based medical models. The multimodal variant uses MedSigLIP as its vision encoder.",
  arch: [
    ["Medical image", "Prompt"],
    ["MedSigLIP encoder", "Tokenizer"],
    ["Projector"],
    ["Gemma LLM"],
    ["Answer / report"]
  ],
  training: {
    strategy: "Gemma 3 + MedSigLIP vision encoder, multimodal pretraining, then distillation and RL post-training on medical data.",
    pretrainingTask: "Continue Gemma 3 with interleaved medical image–text pairs; surface capabilities via distillation and RL ([[instruction-tuning]]).",
    loss: "Causal next-token prediction (multimodal LM) + RL reward optimization",
    objective: "Causal next-token prediction (multimodal LM) + RL reward optimization",
    data: "De-identified medical image–text and text corpora (see technical report Table 1)"
  },
  benchmarks: [
    {
      task: "USMLE-style medical QA",
      dataset: "MedQA (4-option test set)",
      metric: "accuracy (%)",
      value: "64.4",
      baseline: "Gemma 3 4B",
      baselineValue: "50.7",
      setting: "MedGemma 4B out-of-the-box (Table 3)",
      source: {
        paper: "medgemma",
        loc: "Table 3"
      }
    }
  ],
  concepts: [
    "multimodal-fusion",
    "projector",
    "instruction-tuning",
    "llm",
    "vllm",
    "peft",
    "fine-tuning"
  ],
  access: "gated",
  license: "Health AI Developer Foundations terms (gated)",
  links: {
    weights: "https://huggingface.co/google/medgemma-4b-it"
  },
  papers: ["medgemma"],
  applications: [
    "Radiology and pathology VQA",
    "Report drafting",
    "Base model for task-specific fine-tuning"
  ],
  radiomics: {
    score: 1,
    text: "Practical open VLLM to fine-tune (LoRA) for structured extraction or report drafting around your pipeline."
  },
  related: [
    {
      id: "medsiglip",
      why: "Its vision encoder"
    },
    {
      id: "llava-med",
      why: "Earlier open medical VLLM"
    },
    {
      id: "med-palm-m",
      why: "Closed predecessor line"
    }
  ],
  caveats: "2D, validate before clinical use. Developer-facing, not a medical device."
},
{
  id: "medsam",
  name: "MedSAM",
  family: "seg",
  year: 2024,
  org: "Univ. of Toronto / Vector Institute",
  dims: "2D",
  modality: ["Multi"],
  domain: ["Multi-modality medical segmentation"],
  params: "SAM ViT-B (~93M)",
  summary: "SAM fine-tuned on over a million medical image–mask pairs to segment with a bounding-box prompt.",
  arch: [
    ["Image", "Box prompt"],
    ["ViT image encoder", "Prompt encoder"],
    ["Mask decoder"],
    ["Mask"]
  ],
  training: {
    strategy: "Supervised fine-tuning of SAM with box prompts across modalities ([[promptable-segmentation]]).",
    pretrainingTask: "Dice + cross-entropy",
    loss: "Dice + cross-entropy",
    objective: "Dice + cross-entropy",
    data: "~1.57M image–mask pairs, 10 modalities"
  },
  concepts: ["promptable-segmentation", "vision-transformer", "fine-tuning"],
  access: "open",
  license: "Apache-2.0",
  links: {
    code: "https://github.com/bowang-lab/MedSAM"
  },
  benchmarks: [],
  papers: ["medsam", "sam"],
  applications: ["ROI delineation from boxes", "Annotation acceleration"],
  radiomics: {
    score: 3,
    text: "Generate masks from boxes (e.g. derived from lesion diameters), then check feature stability ([[icc]]) against expert masks."
  },
  related: [
    {
      id: "sam-med3d",
      why: "3D extension of the idea"
    },
    {
      id: "vista3d",
      why: "Supervised 3D alternative"
    }
  ],
  caveats: "2D slice-wise; 3D consistency requires propagation across slices."
},
{
  id: "medsiglip",
  name: "MedSigLIP",
  family: "vlm",
  year: 2025,
  org: "Google (Health AI Developer Foundations)",
  dims: "2D",
  modality: ["Multi"],
  domain: ["Radiology, pathology, dermatology, ophthalmology"],
  params: "~400M image encoder + text encoder",
  summary: "SigLIP encoder adapted to medical images; also serves as the vision encoder of MedGemma.",
  arch: [
    ["Medical image", "Text"],
    ["SigLIP image encoder", "Text encoder"],
    ["Shared latent space"],
    ["Pairwise sigmoid loss"]
  ],
  training: {
    strategy: "Sigmoid-loss [[contrastive-learning|contrastive]] training (SigLIP) adapted to several medical domains.",
    pretrainingTask: "Pairwise sigmoid loss",
    loss: "Pairwise sigmoid loss",
    objective: "Pairwise sigmoid loss",
    data: "De-identified medical image–text data (see MedGemma report)"
  },
  concepts: [
    "contrastive-learning",
    "zero-shot",
    "retrieval",
    "embedding",
    "vlm",
    "vision-transformer",
    "frozen-encoder"
  ],
  access: "gated",
  license: "Health AI Developer Foundations terms (gated)",
  links: {
    weights: "https://huggingface.co/google/medsiglip-448"
  },
  benchmarks: [],
  papers: ["medgemma", "siglip"],
  applications: [
    "Zero-shot and linear-probe classification",
    "Retrieval across modalities",
    "Vision tower for medical VLLMs"
  ],
  radiomics: {
    score: 2,
    text: "Strong, relatively light 2D encoder for slice or key-slice embeddings; also gives zero-shot concept scores."
  },
  related: [
    {
      id: "medgemma",
      why: "VLLM built on this encoder"
    },
    {
      id: "biomedclip",
      why: "Earlier medical CLIP"
    }
  ],
  caveats: "2D, resized input; check terms of use."
},
{
  id: "merlin",
  name: "Merlin",
  family: "vlm",
  year: 2024,
  org: "Stanford AIMI",
  dims: "3D",
  modality: ["CT"],
  domain: ["Abdominal CT + reports + EHR codes"],
  params: "3D ResNet-152-style (I3D) image encoder + Clinical Longformer",
  summary: "3D CT vision–language foundation model trained with diagnosis codes and radiology reports; also offers report generation through a LoRA-tuned LLM.",
  arch: [
    ["3D abdominal CT", "EHR codes + report"],
    ["3D image encoder", "Clinical text encoder"],
    ["Shared latent space"],
    ["Contrastive (+ optional LLM report head)"]
  ],
  training: {
    strategy: "Multi-task 3D CT alignment with radiology reports and structured EHR diagnosis codes (plus optional report-generation head).",
    pretrainingTask: "Contrastive alignment of CT volumes with report text and EHR phecodes in a shared embedding space (multi-task learning).",
    loss: "Image–text and image–EHR contrastive losses (multi-task)",
    objective: "Image–text and image–EHR contrastive losses (multi-task)",
    data: "~15k abdominal CTs with reports and EHR codes"
  },
  benchmarks: [
    {
      task: "Zero-shot finding classification (average over 30 findings)",
      dataset: "Merlin internal clinical evaluation set",
      metric: "average F1",
      value: "0.741",
      baseline: "BioMedCLIP",
      baselineValue: "0.285",
      setting: "Zero-shot prompt-based classification (Table 6)",
      source: {
        paper: "merlin",
        loc: "Table 6"
      }
    },
    {
      task: "Phenotype / phecode classification (aggregate AUROC)",
      dataset: "Internal test set (phecodes with >20 positives)",
      metric: "AUROC (All Phecodes aggregate)",
      value: "0.812",
      baseline: "ResNet152 I3D + EHR",
      baselineValue: "0.798",
      setting: "Merlin I3D MTL 3/1 stem vs best I3D+EHR baseline (Table 4)",
      source: {
        paper: "merlin",
        loc: "Table 4"
      }
    }
  ],
  concepts: [
    "contrastive-learning",
    "embedding",
    "zero-shot",
    "multimodal-fusion",
    "peft",
    "vlm"
  ],
  access: "open",
  license: "MIT",
  links: {
    code: "https://github.com/StanfordMIMI/Merlin"
  },
  papers: ["merlin"],
  applications: [
    "Zero-shot findings and phenotype classification",
    "Cross-modal retrieval",
    "Report generation",
    "Prediction of future disease from CT embeddings"
  ],
  radiomics: {
    score: 3,
    text: "Open 3D CT embedding + text interface for abdominal studies; a strong comparison point against handcrafted radiomics for whole-organ features."
  },
  related: [
    {
      id: "ct-clip",
      why: "Chest-CT counterpart"
    },
    {
      id: "fmcib",
      why: "Vision-only lesion encoder"
    },
    {
      id: "radfm",
      why: "Generative 3D radiology model"
    }
  ],
  caveats: "Abdominal CT focus (note: not chest). Merlin straddles VLM and VLLM because it also has a report-generation head."
},
{
  id: "plip",
  name: "PLIP",
  family: "vlm",
  year: 2023,
  org: "Stanford (Zou lab)",
  dims: "2D",
  modality: ["Pathology"],
  domain: ["Pathology images + social-media captions"],
  params: "CLIP ViT-B/32 fine-tuned",
  summary: "CLIP fine-tuned on pathology images paired with text curated from medical Twitter.",
  arch: [
    ["Pathology image", "Caption"],
    ["ViT image encoder", "Text encoder"],
    ["Shared latent space"],
    ["Contrastive loss"]
  ],
  training: {
    strategy: "[[contrastive-learning|Contrastive]] fine-tuning of CLIP on OpenPath.",
    pretrainingTask: "InfoNCE",
    loss: "InfoNCE",
    objective: "InfoNCE",
    data: "OpenPath: ~200k pathology image–text pairs"
  },
  concepts: [
    "contrastive-learning",
    "zero-shot",
    "retrieval",
    "embedding",
    "vlm",
    "fine-tuning"
  ],
  access: "open",
  license: "Open (see model card)",
  links: {
    weights: "https://huggingface.co/vinid/plip"
  },
  benchmarks: [],
  papers: ["plip"],
  applications: ["Zero-shot tissue classification", "Image and text retrieval"],
  radiomics: {
    score: 0,
    text: "Pathology; mostly of conceptual interest."
  },
  related: [
    {
      id: "conch",
      why: "Larger pathology VLM"
    },
    {
      id: "clip",
      why: "Initialization"
    }
  ],
  caveats: "Social-media captions can be noisy."
},
{
  id: "pubmedclip",
  name: "PubMedCLIP",
  family: "vlm",
  year: 2021,
  org: "Eslami, de Melo, Meinel",
  dims: "2D",
  modality: ["Multi"],
  domain: ["Radiology image–caption pairs"],
  params: "CLIP backbone",
  summary: "CLIP fine-tuned on radiology figures and captions, evaluated mostly for medical visual question answering.",
  arch: [
    ["Radiology image", "Caption"],
    ["CLIP image encoder", "CLIP text encoder"],
    ["Shared latent space"],
    ["Contrastive loss"]
  ],
  training: {
    strategy: "Continue CLIP's [[contrastive-learning|contrastive]] training on a medical image–caption dataset.",
    pretrainingTask: "InfoNCE",
    loss: "InfoNCE",
    objective: "InfoNCE",
    data: "ROCO radiology image–caption pairs"
  },
  concepts: ["contrastive-learning", "zero-shot", "embedding", "vlm", "fine-tuning"],
  access: "open",
  license: "Open (see repository)",
  links: {
    code: "https://github.com/sarahESL/PubMedCLIP"
  },
  benchmarks: [],
  papers: ["pubmedclip"],
  applications: ["Medical VQA encoders", "Small-scale radiology retrieval"],
  radiomics: {
    score: 0,
    text: "Historical stepping stone; prefer BiomedCLIP or newer encoders."
  },
  related: [
    {
      id: "clip",
      why: "Initialization"
    },
    {
      id: "biomedclip",
      why: "Larger-scale successor"
    }
  ],
  caveats: "Small training set compared with newer medical CLIPs."
},
{
  id: "rad-dino",
  name: "RAD-DINO",
  family: "ssl",
  year: 2024,
  org: "Microsoft Health Futures",
  dims: "2D",
  modality: ["X-ray"],
  domain: ["Chest radiography"],
  params: "ViT-B/14 (~86M)",
  summary: "DINOv2 trained purely on chest radiographs, showing that image-only SSL can match or beat text-supervised encoders on many CXR tasks.",
  arch: [
    ["Chest X-ray"],
    ["DINOv2 ViT-B/14"],
    ["CLS + patch embeddings"],
    ["Classifier / segmentation / report-gen heads"]
  ],
  training: {
    strategy: "DINOv2-style [[self-distillation]] on chest radiographs without text supervision.",
    pretrainingTask: "Student–teacher self-distillation with global and local views (DINO) plus masked patch prediction (iBOT).",
    loss: "DINO cross-entropy + iBOT patch loss",
    objective: "DINO cross-entropy + iBOT patch loss",
    data: "~0.9M chest X-rays from several public datasets"
  },
  benchmarks: [
    {
      task: "Chest X-ray finding classification (macro average)",
      dataset: "VinDr-CXR (linear probe, frozen backbone)",
      metric: "mean AUPRC (Agg.)",
      value: "52.8",
      baseline: "BiomedCLIP ViT-B",
      baselineValue: "35.9",
      setting: "Frozen RAD-DINO ViT-B + linear classifier (Table 1a)",
      source: {
        paper: "raddino",
        loc: "Table 1a"
      }
    },
    {
      task: "Pneumothorax segmentation",
      dataset: "CANDID-PTX (linear decoder on frozen encoder)",
      metric: "Dice",
      value: "53.4",
      baseline: "CheXzero (linear head)",
      baselineValue: "21.8",
      setting: "Frozen encoder + linear segmentation head (Table 3)",
      source: {
        paper: "raddino",
        loc: "Table 3"
      }
    }
  ],
  concepts: [
    "self-supervised-learning",
    "self-distillation",
    "vision-transformer",
    "embedding",
    "frozen-encoder",
    "linear-probe"
  ],
  access: "open",
  license: "Research licence (see model card)",
  links: {
    weights: "https://huggingface.co/microsoft/rad-dino"
  },
  papers: ["raddino"],
  applications: [
    "CXR classification and segmentation by linear / light heads",
    "Image encoder inside report-generation systems",
    "Template for training your own modality-specific encoder"
  ],
  radiomics: {
    score: 1,
    text: "Relevant if your cohort is chest radiographs. Mostly useful as proof that a modality-specific image-only recipe works."
  },
  related: [
    {
      id: "dinov2",
      why: "Base recipe and initialization"
    },
    {
      id: "biovil-t",
      why: "Text-supervised alternative for CXR"
    },
    {
      id: "chexzero",
      why: "CLIP-style alternative for CXR"
    }
  ],
  caveats: "Check the licence terms for your use case; coverage is 2D chest only."
},
{
  id: "radfm",
  name: "RadFM",
  family: "vllm",
  year: 2023,
  org: "Shanghai Jiao Tong Univ. / Shanghai AI Lab",
  dims: "2D/3D",
  modality: ["Multi", "CT", "MRI", "X-ray"],
  domain: ["Radiology (2D + 3D)"],
  params: "~14B (3D ViT + perceiver + MedLLaMA-13B)",
  summary: "Open generalist radiology model that accepts 2D and 3D images in a single conversation, trained on the large MedMD dataset.",
  arch: [
    ["2D / 3D scans", "Text"],
    ["3D ViT encoder", "Tokenizer"],
    ["Perceiver projector"],
    ["MedLLaMA-13B"],
    ["Report / answer"]
  ],
  training: {
    strategy: "Visual-conditioned generative pretraining on the MedMD dataset, then [[instruction-tuning]]; a perceiver [[projector]] compresses 3D features into a fixed number of visual tokens.",
    pretrainingTask: "Next-token prediction",
    loss: "Next-token prediction",
    objective: "Next-token prediction",
    data: "MedMD: ~16M 2D/3D medical images with text"
  },
  concepts: [
    "multimodal-fusion",
    "projector",
    "instruction-tuning",
    "llm",
    "vllm",
    "hallucination"
  ],
  access: "open",
  license: "Research use (see repository)",
  links: {
    code: "https://github.com/chaoyi-wu/RadFM"
  },
  benchmarks: [],
  papers: ["radfm"],
  applications: [
    "Radiology VQA and report generation",
    "Diagnosis support with multi-image context",
    "Benchmarks (RadBench)"
  ],
  radiomics: {
    score: 1,
    text: "Candidate for 3D report drafting and structured finding extraction around a radiomics pipeline."
  },
  related: [
    {
      id: "m3d-lamed",
      why: "Open 3D medical VLLM"
    },
    {
      id: "ct-chat",
      why: "3D chest-CT chat model"
    },
    {
      id: "merlin",
      why: "3D CT vision–language foundation model"
    }
  ],
  caveats: "Large model; clinical validation needed."
},
{
  id: "retfound",
  name: "RETFound",
  family: "ssl",
  year: 2023,
  org: "Moorfields Eye Hospital / UCL",
  dims: "2D",
  modality: ["Retina"],
  domain: ["Ophthalmology (colour fundus photographs, OCT)"],
  params: "ViT-L/16 (MAE)",
  summary: "Masked-autoencoder foundation model for the retina, adapted to eye disease and systemic-disease prediction.",
  arch: [
    ["Retinal image"],
    ["Mask ~75% of patches"],
    ["ViT encoder (visible patches)"],
    ["Light decoder → reconstruct"],
    ["Encoder → task head"]
  ],
  training: {
    strategy: "MAE [[masked-image-modeling]] on unlabeled fundus/OCT, then task-specific [[fine-tuning]].",
    pretrainingTask: "Reconstruct randomly masked retinal image patches from visible tokens.",
    loss: "Pixel reconstruction (masked autoencoder)",
    objective: "Pixel reconstruction (masked autoencoder)",
    data: "~1.6M unlabeled retinal images (fundus + OCT)"
  },
  benchmarks: [
    {
      task: "3-year myocardial infarction prediction",
      dataset: "UK Biobank (external; OCT modality)",
      metric: "AUROC",
      value: "0.794",
      setting: "Fine-tuned RETFound on MEH-AlzEye, evaluated externally (main text)",
      source: {
        paper: "retfound",
        loc: "Main text (Results, systemic disease prediction)"
      }
    },
    {
      task: "Ischaemic stroke prediction",
      dataset: "MEH-AlzEye (internal evaluation)",
      metric: "AUROC",
      value: "0.754",
      setting: "Fine-tuned RETFound (ranked first among compared pretraining strategies)",
      source: {
        paper: "retfound",
        loc: "Main text (Results, systemic disease prediction)"
      }
    }
  ],
  concepts: [
    "self-supervised-learning",
    "masked-image-modeling",
    "vision-transformer",
    "fine-tuning",
    "embedding"
  ],
  access: "open",
  license: "Non-commercial (see repository)",
  links: {
    code: "https://github.com/rmaphoh/RETFound_MAE"
  },
  papers: ["retfound"],
  applications: [
    "Diabetic retinopathy / glaucoma grading",
    "Prediction of systemic disease from retinal images"
  ],
  radiomics: {
    score: 1,
    text: "A clean example of MAE + fine-tune with limited labels; transferable design lessons."
  },
  related: [
    {
      id: "dinov2",
      why: "Contrasting SSL recipe (self-distillation)"
    },
    {
      id: "swinunetr-ssl",
      why: "Masked / inpainting pretext in 3D"
    }
  ],
  caveats: "MAE features usually need fine-tuning; linear probes are weaker than for DINO-style encoders."
},
{
  id: "sam-med3d",
  name: "SAM-Med3D",
  family: "seg",
  year: 2023,
  org: "Shanghai AI Lab",
  dims: "3D",
  modality: ["CT", "MRI"],
  domain: ["3D medical segmentation"],
  params: "3D ViT SAM-style",
  summary: "Native 3D promptable segmentation model trained on a large collection of 3D masks.",
  arch: [
    ["3D volume", "3D point prompts"],
    ["3D ViT encoder", "Prompt encoder"],
    ["Mask decoder"],
    ["3D mask"]
  ],
  training: {
    strategy: "Supervised training of a 3D SAM-style model on SA-Med3D-140K.",
    pretrainingTask: "Dice + cross-entropy",
    loss: "Dice + cross-entropy",
    objective: "Dice + cross-entropy",
    data: "SA-Med3D-140K (~22k volumes, ~143k masks)"
  },
  concepts: ["promptable-segmentation", "vision-transformer"],
  access: "open",
  license: "Apache-2.0",
  links: {
    code: "https://github.com/uni-medical/SAM-Med3D"
  },
  benchmarks: [],
  papers: ["sam-med3d"],
  applications: ["3D ROI generation from clicks", "Interactive 3D annotation"],
  radiomics: {
    score: 3,
    text: "Click-based 3D masks for volumetric radiomics; evaluate against expert masks."
  },
  related: [
    {
      id: "medsam",
      why: "2D box-prompted counterpart"
    },
    {
      id: "vista3d",
      why: "3D CT segmentation alternative"
    }
  ],
  caveats: "Accuracy varies by target and modality."
},
{
  id: "swinunetr-ssl",
  name: "Swin UNETR (SSL pretrained)",
  family: "ssl",
  year: 2022,
  org: "NVIDIA / Vanderbilt",
  dims: "3D",
  modality: ["CT"],
  domain: ["3D CT (chest, abdomen)"],
  params: "Swin UNETR encoder (~62M)",
  summary: "3D Swin Transformer encoder pretrained with several self-supervised pretext tasks on thousands of CT volumes; widely used to initialize 3D segmentation.",
  arch: [
    ["3D CT sub-volume"],
    ["Augment: mask / rotate"],
    ["Swin Transformer encoder"],
    ["Inpainting + rotation + contrastive heads"],
    ["Encoder → segmentation decoder"]
  ],
  training: {
    strategy: "Multi-task SSL: masked volume inpainting, 3D rotation prediction and [[contrastive-learning|contrastive coding]], pretrained on public CT datasets.",
    pretrainingTask: "Reconstruction + rotation + contrastive",
    loss: "Reconstruction + rotation + contrastive",
    objective: "Reconstruction + rotation + contrastive",
    data: "5,050 public CT volumes"
  },
  concepts: [
    "self-supervised-learning",
    "contrastive-learning",
    "masked-image-modeling",
    "vision-transformer",
    "fine-tuning"
  ],
  access: "open",
  license: "Apache-2.0 (MONAI)",
  links: {
    code: "https://github.com/Project-MONAI/research-contributions/tree/main/SwinUNETR"
  },
  benchmarks: [],
  papers: ["swinunetr-ssl"],
  applications: [
    "Initialization for 3D organ and tumor segmentation",
    "Encoder features from the bottleneck as volume embeddings"
  ],
  radiomics: {
    score: 2,
    text: "Good 3D initialization if you train your own segmentation, and a source of bottleneck features for lesion patches."
  },
  related: [
    {
      id: "ct-fm",
      why: "Larger-scale 3D CT SSL"
    },
    {
      id: "fmcib",
      why: "Lesion-centred contrastive encoder"
    },
    {
      id: "vista3d",
      why: "Supervised 3D segmentation alternative"
    }
  ],
  caveats: "Smaller pretraining set than recent CT foundation models."
},
{
  id: "uni",
  name: "UNI",
  family: "ssl",
  year: 2024,
  org: "Mahmood Lab (Harvard / BWH)",
  dims: "2D",
  modality: ["Pathology"],
  domain: ["Computational pathology (H&E whole-slide images)"],
  params: "ViT-L/16 (~300M)",
  summary: "General-purpose pathology encoder trained on >100k H&E slides; tile embeddings feed MIL aggregators for slide-level tasks.",
  arch: [
    ["Whole-slide image"],
    ["Tiles (e.g. 256×256 px)"],
    ["ViT-L tile encoder"],
    ["Tile embeddings"],
    ["MIL aggregator → slide prediction"]
  ],
  training: {
    strategy: "DINOv2-style [[self-distillation]] on pathology tiles from the Mass-100K slide collection.",
    pretrainingTask: "Student–teacher self-distillation with global/local views plus masked tile modeling (DINO + iBOT) on H&E patches.",
    loss: "DINO + iBOT (DINOv2 objective)",
    objective: "DINO + iBOT (DINOv2 objective)",
    data: "Mass-100K: >100M tiles from >100k slides"
  },
  benchmarks: [],
  concepts: [
    "self-supervised-learning",
    "self-distillation",
    "vision-transformer",
    "embedding",
    "frozen-encoder",
    "mil",
    "linear-probe"
  ],
  access: "gated",
  license: "CC-BY-NC-ND 4.0 (request access)",
  links: {
    code: "https://github.com/mahmoodlab/UNI",
    weights: "https://huggingface.co/MahmoodLab/UNI"
  },
  papers: ["uni"],
  applications: [
    "Slide classification and cancer subtyping",
    "Biomarker / mutation prediction from H&E",
    "Retrieval and few-shot learning on tiles"
  ],
  radiomics: {
    score: 1,
    text: "Not radiology, but a reference for the encoder + MIL pattern and for radio-pathomics fusion studies."
  },
  related: [
    {
      id: "virchow2",
      why: "Competing pathology SSL encoder"
    },
    {
      id: "gigapath",
      why: "Adds a slide-level encoder on top of tile embeddings"
    },
    {
      id: "conch",
      why: "Text-aligned pathology counterpart from the same lab"
    }
  ],
  caveats: "Gated weights, non-commercial licence."
},
{
  id: "virchow2",
  name: "Virchow2",
  family: "ssl",
  year: 2024,
  org: "Paige / Microsoft Research",
  dims: "2D",
  modality: ["Pathology"],
  domain: ["Computational pathology"],
  params: "ViT-H/14 (~632M); Virchow2G ~1.9B",
  summary: "Large pathology foundation model trained on millions of slides at mixed magnifications; successor of Virchow.",
  arch: [
    ["Whole-slide image"],
    ["Tiles at mixed magnification"],
    ["ViT-H encoder"],
    ["Tile embeddings"],
    ["Aggregator + task head"]
  ],
  training: {
    strategy: "Scaled DINOv2-style [[self-distillation]] on mixed-magnification H&E and IHC whole-slide tiles.",
    pretrainingTask: "Self-distillation with pathology-tailored augmentations (ECT, KDE regularizer) on multi-magnification tiles.",
    loss: "DINOv2 student–teacher + KoLeo/KDE regularization",
    objective: "DINOv2 student–teacher + KoLeo/KDE regularization",
    data: "~3.1M whole-slide images, mixed magnification"
  },
  benchmarks: [
    {
      task: "Out-of-distribution tile-level classification (average weighted F1)",
      dataset: "CRC, MHIST, PCam, WILDS, TILS, DLBCL, MIDOG benchmarks",
      metric: "weighted F1 (average)",
      value: "0.885",
      baseline: "UNI",
      baselineValue: "0.866",
      setting: "Frozen Virchow 2 tile encoder + linear probe (Table 3)",
      source: {
        paper: "virchow2",
        loc: "Table 3"
      }
    }
  ],
  concepts: [
    "self-supervised-learning",
    "self-distillation",
    "vision-transformer",
    "embedding",
    "frozen-encoder",
    "mil"
  ],
  access: "gated",
  license: "CC-BY-NC-ND 4.0 (request access)",
  links: {
    weights: "https://huggingface.co/paige-ai/Virchow2"
  },
  papers: ["virchow2", "virchow"],
  applications: [
    "Pan-cancer detection",
    "Biomarker prediction from H&E",
    "Slide-level aggregation pipelines"
  ],
  radiomics: {
    score: 1,
    text: "Useful as a scaling reference: how data volume and mixed resolution change features."
  },
  related: [
    {
      id: "uni",
      why: "Peer pathology encoder"
    },
    {
      id: "gigapath",
      why: "Peer pathology encoder with slide-level modeling"
    }
  ],
  caveats: "Gated weights, non-commercial licence."
},
{
  id: "vista3d",
  name: "VISTA3D",
  family: "seg",
  year: 2024,
  org: "NVIDIA",
  dims: "3D",
  modality: ["CT"],
  domain: ["3D CT segmentation (127 classes) with interactive refinement"],
  params: "SegResNet-based",
  summary: "Foundation model for 3D CT segmentation combining automatic class segmentation with point-click interactive refinement.",
  arch: [
    ["3D CT", "Class / point prompts"],
    ["3D encoder"],
    ["Class head + point-prompt head"],
    ["Mask"]
  ],
  training: {
    strategy: "Supervised training on many annotated datasets plus supervoxel-based zero-shot interaction.",
    pretrainingTask: "Dice + cross-entropy",
    loss: "Dice + cross-entropy",
    objective: "Dice + cross-entropy",
    data: "Multi-source annotated 3D CT"
  },
  concepts: ["promptable-segmentation"],
  access: "open",
  license: "Code Apache-2.0; weights under NVIDIA licence (check card)",
  links: {
    code: "https://github.com/Project-MONAI/VISTA"
  },
  benchmarks: [],
  papers: ["vista3d"],
  applications: ["Automatic multi-organ segmentation", "Interactive tumor refinement"],
  radiomics: {
    score: 3,
    text: "Automatic organ masks and click-refinement in MONAI; practical for building standardised ROI definitions."
  },
  related: [
    {
      id: "sam-med3d",
      why: "Alternative 3D promptable model"
    },
    {
      id: "swinunetr-ssl",
      why: "Pretrained 3D encoder"
    }
  ],
  caveats: "Check the weight licence for your use case."
}
];
