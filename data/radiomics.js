/* Radiomics — generated from content/radiomics.md. */
(window.KB = window.KB || {}).radiomics = {
  intro: "A classical radiomics pipeline is: image → ROI → handcrafted features → selection → model → validation. Foundation models can enter at several points. Click a step to see what changes with each family.",
  steps: [
    {
      id: "data",
      title: "Data and QC",
      icon: "1",
      classical: "Standardize DICOM, spacing, intensity, and acquisition metadata; exclude artefacts.",
      ssl: "Match the model's expected spacing, orientation, HU window and input size exactly; log the preprocessing as part of the feature definition.",
      vlm: "Same as SSL for the image tower; keep any text (reports) de-identified and check language and template differences.",
      vllm: "Can help to QC DICOM tags or reports, but treat the output as suggestions that must be verified.",
      seg: "No change.",
      tip: "Preprocessing mismatches are a more common failure than model choice."
    },
    {
      id: "roi",
      title: "ROI definition",
      icon: "2",
      classical: "Expert or semi-automatic segmentation of the lesion or organ.",
      ssl: "Many encoders need only a **seed point or box**: FMCIB uses a lesion-centred patch rather than a full mask. Pathology encoders work on tiles without ROI.",
      vlm: "Limited: text-guided localization exists but is not reliable for delineation. Use the image encoder on a cropped ROI.",
      vllm: "Can describe the region but is not a reliable segmenter. Some 3D VLLMs (M3D) include segmentation, but validate carefully.",
      seg: "Promptable models ([[medsam]], [[sam-med3d]], [[vista3d]]) generate or refine masks from boxes or clicks. Test the downstream feature stability ([[icc]]) when replacing expert masks.",
      tip: "Test sensitivity to ROI by shifting the seed point and dilating or eroding masks."
    },
    {
      id: "features",
      title: "Feature extraction",
      icon: "3",
      classical: "Compute IBSI-compliant shape, first-order and texture features (PyRadiomics).",
      ssl: "Run the [[frozen-encoder]] on the ROI crop to get an [[embedding]] (e.g. [[fmcib]], [[ct-fm]]), possibly averaged over multi-crop or multi-slice views.",
      vlm: "Image-encoder embeddings plus **zero-shot concept scores**: cosine similarity with prompts such as 'spiculated margin' or 'necrosis' ([[zero-shot]]).",
      vllm: "Generate structured descriptors (JSON) from images or reports. Not reproducible numeric features; use as annotations to verify.",
      seg: "Mask quality determines classical features: shape features are especially sensitive.",
      tip: "Always compare against the handcrafted PyRadiomics baseline on the same ROI."
    },
    {
      id: "selection",
      title: "Selection and harmonization",
      icon: "4",
      classical: "Filter by [[icc]] / correlation, harmonize with ComBat, reduce dimensionality.",
      ssl: "Embeddings are high-dimensional (hundreds to thousands) but cohorts are small: use PCA, strong regularization, or pooling. Test dimension stability under perturbation.",
      vlm: "Same as SSL; concept scores are low-dimensional and easier to select.",
      vllm: "Selection acts on extracted fields (e.g. keep only well-defined categorical outputs).",
      seg: "Compare ICC of features computed with different masks.",
      tip: "Fit harmonization and PCA on training data only, to avoid leakage."
    },
    {
      id: "model",
      title: "Modeling",
      icon: "5",
      classical: "Logistic regression, elastic net, random forests, Cox models.",
      ssl: "Light heads on frozen embeddings ([[linear-probe]]), Cox models for survival, or MIL for large volumes ([[mil]]).",
      vlm: "Combine image embeddings with clinical data (late [[multimodal-fusion|fusion]]); use text-based concept scores as interpretable covariates.",
      vllm: "Use only as a front-end that collects or normalizes variables fed into a conventional model.",
      seg: "Segmentation volume and shape can be features too.",
      tip: "Start with the simplest head; fine-tune only if the gap justifies it."
    },
    {
      id: "validation",
      title: "Validation and reporting",
      icon: "6",
      classical: "External validation, calibration, stability and reproducibility, reporting guidelines.",
      ssl: "Check [[data-leakage|pretraining overlap]], scanner effects ([[domain-shift]]), and calibrate. Add saliency or nearest-neighbour examples as sanity checks.",
      vlm: "Use [[retrieval]] to inspect nearest neighbours for each prediction; report prompts used.",
      vllm: "Measure hallucination against reference annotations; do not use free text as ground truth ([[hallucination]]).",
      seg: "Report the segmentation source and its agreement with expert masks.",
      tip: "Report model name, version, weights hash, preprocessing and prompts."
    }
  ],
  patterns: [
    {
      id: "p-embed",
      name: "Frozen-encoder embeddings as features",
      family: "ssl",
      idea: "Crop the ROI, embed with a pretrained encoder, train a simple model on top.",
      steps: [
        "Define ROI or seed point",
        "Crop and preprocess as the model expects",
        "Extract embeddings once, cache them",
        "Fit a regularized head and validate externally"
      ],
      models: ["fmcib", "ct-fm", "dinov2", "swinunetr-ssl"],
      pros: [
        "Cheap and reproducible",
        "Works with small cohorts",
        "Direct drop-in for handcrafted features"
      ],
      cons: [
        "Embeddings are not interpretable",
        "Sensitive to preprocessing and ROI placement",
        "Needs a stability analysis"
      ],
      more: "Concrete first experiment: compute PyRadiomics and FMCIB features on the same lesions, fit the same penalized model on each, and compare cross-validated performance and stability under perturbed seed points."
    },
    {
      id: "p-hybrid",
      name: "Hybrid: handcrafted + embeddings",
      family: "ssl",
      idea: "Concatenate IBSI features with embeddings (or PCA components) in one model.",
      steps: [
        "Compute both feature sets on identical ROIs",
        "Scale and reduce the embeddings",
        "Fit with separate penalties per block",
        "Report ablations"
      ],
      models: ["fmcib", "ct-fm"],
      pros: [
        "Retains interpretable features",
        "Often more robust than either alone"
      ],
      cons: ["More hyperparameters", "Risk of overfitting in small cohorts"],
      more: "Use nested cross-validation; fit scalers, PCA and harmonization inside the training folds only."
    },
    {
      id: "p-concepts",
      name: "Zero-shot concept scores",
      family: "vlm",
      idea: "Turn text prompts into interpretable numeric covariates by measuring image–text similarity.",
      steps: [
        "Write a controlled prompt set (e.g. margin, necrosis, cavitation)",
        "Embed ROI crops and prompts",
        "Compute similarities as features",
        "Validate each concept against expert annotations"
      ],
      models: ["biomedclip", "medsiglip", "ct-clip", "merlin"],
      pros: [
        "Interpretable features",
        "No extra labels for the concept definitions"
      ],
      cons: [
        "Prompt sensitivity",
        "Poor calibration",
        "Zero-shot concept scores may not map to real radiological signs without validation"
      ],
      more: "Treat prompts as hyperparameters chosen on a training split; report all prompts tried."
    },
    {
      id: "p-retrieval",
      name: "Cohort audit via retrieval",
      family: "vlm",
      idea: "Use image–text or image–image similarity to search your cohort, find outliers, mislabeled cases and nearest neighbours.",
      steps: [
        "Embed all cases",
        "Query by sentence or example",
        "Review neighbours and outliers",
        "Fix labels or exclude"
      ],
      models: ["biomedclip", "ct-clip", "merlin", "ct-fm"],
      pros: ["Fast exploratory insight", "Helps to explain predictions"],
      cons: ["Not a quantitative endpoint"],
      more: "Also a cheap way to detect scanner or site clusters before modeling."
    },
    {
      id: "p-seg",
      name: "Foundation-assisted ROI generation",
      family: "seg",
      idea: "Generate masks from boxes or clicks, then compute radiomics as usual.",
      steps: [
        "Create box/click prompts (e.g. from lesion diameters)",
        "Generate masks",
        "Review and correct",
        "Quantify feature agreement against expert masks"
      ],
      models: ["medsam", "sam-med3d", "vista3d"],
      pros: ["Scales to large cohorts", "Interactive correction"],
      cons: [
        "Boundary errors propagate into shape/texture features",
        "Must test stability"
      ],
      more: "For a replacement test, compute ICC of each feature between expert and automatic masks and filter low-ICC features."
    },
    {
      id: "p-vllm",
      name: "VLLM as assistant (report parsing and drafting)",
      family: "vllm",
      idea: "Use a multimodal LLM to extract structured fields from reports or draft descriptions that a human verifies.",
      steps: [
        "Define a strict schema",
        "Prompt (or LoRA-tune) the model",
        "Validate against a reference subset",
        "Use only verified fields downstream"
      ],
      models: ["medgemma", "radfm", "llava-med", "m3d-lamed"],
      pros: ["Handles unstructured text", "Fast cohort annotation"],
      cons: [
        "[[hallucination|Hallucination]]",
        "Non-deterministic output",
        "Heavy compute"
      ],
      more: "Measure agreement with a gold standard and report error types."
    }
  ],
  finder: {
    needs: [
      {
        id: "embeddings",
        label: "Embeddings / features for prediction",
        families: ["ssl", "vlm"]
      },
      {
        id: "zeroshot",
        label: "Text-driven concept scores / retrieval",
        families: ["vlm"]
      },
      {
        id: "segmentation",
        label: "ROI / mask generation",
        families: ["seg"]
      },
      {
        id: "text",
        label: "Question answering / report drafting",
        families: ["vllm"]
      }
    ]
  },
  checklist: [
    {
      id: "c1",
      text: "Define the endpoint, cohort and ROI source (expert mask / auto mask / seed point)."
    },
    {
      id: "c2",
      text: "Compute a handcrafted PyRadiomics baseline (IBSI-compliant) on the same ROIs."
    },
    {
      id: "c3",
      text: "Pick 2–3 candidate encoders matching your modality and dimensionality (see the model finder)."
    },
    {
      id: "c4",
      text: "Record preprocessing exactly as each model expects (spacing, window, input size)."
    },
    {
      id: "c5",
      text: "Check pretraining data overlap with your cohort (pretraining leakage)."
    },
    {
      id: "c6",
      text: "Extract and cache embeddings; fit simple heads with nested cross-validation."
    },
    {
      id: "c7",
      text: "Test robustness: perturb the ROI/seed point, change masks, compute ICC."
    },
    {
      id: "c8",
      text: "Evaluate on an external or held-out site; check calibration."
    },
    {
      id: "c9",
      text: "Document model name, version, weights, prompts and licence."
    }
  ]
};
