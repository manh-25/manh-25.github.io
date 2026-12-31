/* =========================================================================
   All site content lives here. Edit this file to update the portfolio;
   the pages render themselves from it (see main.js).
   ========================================================================= */

const SITE = {
  name: { first: "Tran Thi", last: "Minh Anh" },
  // Name as it appears in author lists; used to highlight you in publications.
  authorAliases: ["Anh Thi Minh Tran", "Tran Thi Minh Anh", "Anh TTM", "Thi Minh Anh, T."],
  role: "Undergraduate Research Assistant",
  affiliation: ["AiTA Lab, Faculty of Information Technology", "FPT University, Ho Chi Minh City, Vietnam"],
  degree: "B.Sc. in Artificial Intelligence, FPT University (2023 – 2026)",
  photo: "assets/img/profile.jpg",

  bio: [
    "I build deep learning models for <strong>biological sequences</strong> and <strong>speech</strong>. At AiTA Lab, FPT University, I work with DNA and protein foundation models on splice-site prediction and missense-variant pathogenicity, and with self-supervised speech encoders on speaker verification for Vietnamese, a tonal language.",
    "I got into research through biomedicine. In high school I spent three years on piperine nanoliposomes against cancer cells, which led to two journal papers and a national science fair prize. These days I combine that interest in biology with machine learning, and I care most about models that still work under class imbalance, distribution shift and scarce labels.",
  ],

  interests: [
    { title: "Computational Biology & Bioinformatics",
      text: "Frozen embeddings from Nucleotide Transformer and ESM for splice-site prediction and missense-variant pathogenicity." },
    { title: "Speech & Speaker Verification",
      text: "Fusing self-supervised speech embeddings with spectral and prosodic cues for Vietnamese speaker verification." },
    { title: "Robust Multimodal Learning",
      text: "Cross-attention fusion, ensemble learning and imbalance-aware training that hold up on out-of-distribution test sets." },
  ],

  links: {
    email: "tranthiminhanh25@gmail.com",
    github: "https://github.com/manh-25",
    // Fill these in to show the icons; leave empty to hide them.
    linkedin: "",
    scholar: "https://scholar.google.com/citations?user=PnIdM9IAAAAJ",
    orcid: "https://orcid.org/0009-0004-5477-7808",
    lab: "https://aita-lab.github.io/member/ttmanh",
  },

  /* ---------------------------------------------------------------- News */
  news: [
    { date: "Dec 2026", text: "Defended my capstone thesis <em>TriMVPP: Multi-modal Approach for Missense Variant Pathogenicity Prediction on Human Genome</em> as team leader." },
    { date: "Dec 2026", text: "Won <strong>Second Prize, IT Track</strong>, at the FPT University Research Festival Fall 2026." },
    { date: "Nov 2026", text: "Team <strong>ForCells</strong> was named one of the <strong>Top 15 Outstanding Teams</strong> at the Stem Cell Innovation Contest 2026 (Stem Cell Institute, VNUHCM – University of Science)." },
    { date: "Nov 2026", text: "Our paper on multimodal fusion of DNA and protein foundation models for missense-variant pathogenicity was accepted at <strong>TAIMMA 2027</strong>, Kyoto, Japan." },
    { date: "Nov 2026", text: "<strong>V-FUSE</strong>, our Vietnamese speaker verification model, was accepted and presented at <strong>EAI FISAT 2026</strong> (Springer), Ho Chi Minh City, Vietnam." },
    { date: "Oct 2026", text: "Our papers <strong>IHNSplice</strong> and <strong>HDS-ViSPSV</strong> were accepted and presented at <strong>ATC 2026</strong>, Quy Nhon, Vietnam." },
    { date: "Aug 2026", text: "Won <strong>First Prize, IT Track</strong>, at the FPT University Research Festival Summer 2026 with <strong>V-FUSE</strong>." },
    { date: "May 2026", text: "Our benchmark of DNA foundation models for splice-site prediction was published at <strong>ECTI-CON 2026</strong> (IEEE), Chonburi, Thailand." },
    { date: "Dec 2025", text: "Finished my on-the-job training at <strong>Amazon Web Services</strong> (First Cloud Journey), where I built the frontend of the <em>AgreeMe</em> AI contract assistant." },
    { date: "Sep 2025", text: "Joined the <a href=\"https://aita-lab.github.io/\" target=\"_blank\" rel=\"noopener\">AI Technology and Application Research Lab (AiTA Lab)</a> at FPT University as an Undergraduate Research Assistant." },
    { date: "Sep 2025", text: "Received the <strong>Top 100 Student Achievement Award</strong> (Summer 2025) from FPT University." },
  ],

  /* -------------------------------------------------------- Publications
     role: "first" | "co"   presenter: true/false   selected: show on home page */
  publications: [
    {
      id: "tran2026ihnsplice",
      year: 2026, abbr: "ATC", selected: true, role: "first", presenter: true,
      title: "IHNSplice: Improving Robustness of Splice Site Prediction Under Class Imbalance via Nucleotide Transformer Embeddings and Multi-Distribution Ensemble Learning",
      authors: ["Anh Thi Minh Tran", "Quan Trung Do", "Dung Tri Nguyen", "Dat Huu Ngo", "Nguyen Doan Hieu Nguyen", "Duc Ngoc Minh Dang"],
      venue: "2026 International Conference on Advanced Technologies for Communications (ATC 2026)",
      venueShort: "ATC 2026, Quy Nhon, Vietnam",
      status: "Accepted & presented",
      pdf: "assets/pdf/IHNSplice_ATC2026.pdf",
      code: "https://github.com/36JungKwan/IHNSplice",
      abstract: "Splice site prediction is a fundamental task in computational genomics, yet accurate identification of splice junctions remains challenging due to complex sequence patterns and the extreme class imbalance inherent in genomic data. Although recent deep learning and foundation-model-based approaches have achieved strong performance, many suffer degradation under highly imbalanced conditions and often require computationally expensive full-model fine-tuning. To address these limitations, we propose IHNSplice, an imbalance-aware splice site prediction framework that combines the Nucleotide Transformer as a feature extractor with hard negative sampling, lightweight multilayer perceptron classification, and ensemble learning across multiple training distributions. We evaluate the framework on GENCODE and GTEx datasets under five Negative:Donor:Acceptor testing ratios, ranging from balanced condition (1:1:1) to extreme imbalance (100:1:1). Results demonstrate that IHNSplice consistently outperforms or performs comparably to current state-of-the-art methods, including SpliceAI, MMSplice, SPLAM, MaxEntScan, and SpliceTransformer. As class imbalance becomes more severe, the proposed framework maintains its effectiveness, whereas competing methods suffer substantial declines in performance.",
      bibtex: `@inproceedings{tran2026ihnsplice,
  title     = {IHNSplice: Improving Robustness of Splice Site Prediction Under Class Imbalance via Nucleotide Transformer Embeddings and Multi-Distribution Ensemble Learning},
  author    = {Tran, Anh Thi Minh and Do, Quan Trung and Nguyen, Dung Tri and Ngo, Dat Huu and Nguyen, Nguyen Doan Hieu and Dang, Duc Ngoc Minh},
  booktitle = {2026 International Conference on Advanced Technologies for Communications (ATC)},
  address   = {Quy Nhon, Vietnam},
  year      = {2026}
}`,
    },
    {
      id: "do2027multimodal",
      year: 2027, abbr: "TAIMMA", selected: true, role: "co",
      title: "Multimodal Fusion of DNA and Protein Foundation Models with Biological Features for Missense Variant Pathogenicity Prediction",
      authors: ["Quan Trung Do", "Anh Thi Minh Tran", "Dat Huu Ngo", "Dung Tri Nguyen", "Nguyen Doan Hieu Nguyen", "Duc Ngoc Minh Dang"],
      venue: "The First International Conference on Transformative Applied Informatics and Mixed-Methods Analytics (TAIMMA 2027)",
      venueShort: "TAIMMA 2027, Kyoto, Japan",
      status: "Accepted",
      pdf: "assets/pdf/MissenseFusion_TAIMMA2027.pdf",
      code: "https://github.com/36JungKwan/Missense_variant_pathogenicity_prediction",
      abstract: "Missense variant pathogenicity prediction is challenging because the effect of a variant depends on its nucleotide and amino acid context, while curated labels remain limited. Recent DNA and protein foundation models provide complementary sequence representations, but their relative contributions and value when combined with biological annotations remain unclear. In this study, we combine frozen DNA and protein foundation model representations with conservation and allele frequency features for missense pathogenicity prediction. Each variant is represented using a 601-nucleotide DNA window and a 101-amino-acid protein window centered on the variant. We evaluate two DNA models, NTv1 and NTv3, two protein models, ESM-1v and ESMC, and three fusion strategies on three held-out evaluation sets. The results indicate that protein representations provide more predictive information than DNA representations, while combining DNA and protein provides a smaller additional gain. The largest improvement is obtained after incorporating the biological features. Compared with five established predictors, the full models achieve higher MCC across all three evaluation sets.",
      bibtex: `@inproceedings{do2027multimodal,
  title     = {Multimodal Fusion of DNA and Protein Foundation Models with Biological Features for Missense Variant Pathogenicity Prediction},
  author    = {Do, Quan Trung and Tran, Anh Thi Minh and Ngo, Dat Huu and Nguyen, Dung Tri and Nguyen, Nguyen Doan Hieu and Dang, Duc Ngoc Minh},
  booktitle = {Proceedings of the First International Conference on Transformative Applied Informatics and Mixed-Methods Analytics (TAIMMA)},
  address   = {Kyoto, Japan},
  year      = {2027}
}`,
    },
    {
      id: "ngo2026vfuse",
      year: 2026, abbr: "EAI FISAT", selected: true, role: "co",
      title: "V-FUSE: Dynamic Gating Fusion of Multi-layer Self-Supervised Embeddings and Spectral Features for Vietnamese Speaker Verification",
      authors: ["Dat Huu Ngo", "Quan Trung Do", "Anh Thi Minh Tran", "Dung Tri Nguyen", "Quang Huynh Thien Nguyen", "Anh Ha Vu"],
      venue: "EAI International Conference on Future Intelligent Systems and Applied Technologies (EAI FISAT 2026), Springer, Ho Chi Minh City, Vietnam",
      venueShort: "EAI FISAT 2026 (Springer), Ho Chi Minh City, Vietnam",
      status: "Accepted & presented",
      award: "First Prize, IT Track, FPT University Research Festival Summer 2026",
      pdf: "assets/pdf/V-FUSE_EAI_FISAT2026.pdf",
      code: "https://github.com/manh-25/SpeechVeri_MultiFeatures",
      abstract: "Speaker verification in real-world environments is challenged by noise, channel variability, and the loss of tonal cues in deep self-supervised representations. This paper presents V-FUSE, a hybrid dual-stream architecture for Vietnamese speaker verification. One stream uses WavLM Base Plus with Layer Attention Pooling to combine speaker-discriminative information from multiple hidden states, while the parallel stream processes raw Filterbank features through an ECAPA-TDNN-based acoustic encoder to preserve localized tonal energy patterns. Both streams are integrated by an embedding-level dynamic non-linear gating mechanism that adaptively balances global contextual information and fine-grained spectral detail. Evaluations on Vietnamese datasets, including VoxVietnam, VSASV, and Vietnam-Celeb, show that V-FUSE achieves competitive performance, with the best configuration reaching an equal error rate of 2.99% and a minimum detection cost function of 0.203 on the Vietnamese test set.",
      bibtex: `@inproceedings{ngo2026vfuse,
  title     = {V-FUSE: Dynamic Gating Fusion of Multi-layer Self-Supervised Embeddings and Spectral Features for Vietnamese Speaker Verification},
  author    = {Ngo, Dat Huu and Do, Quan Trung and Tran, Anh Thi Minh and Nguyen, Dung Tri and Nguyen, Quang Huynh Thien and Vu, Anh Ha},
  booktitle = {EAI International Conference on Future Intelligent Systems and Applied Technologies (FISAT)},
  publisher = {Springer},
  address   = {Ho Chi Minh City, Vietnam},
  year      = {2026}
}`,
    },
    {
      id: "do2026hdsvispsv",
      year: 2026, abbr: "ATC", selected: false, role: "co", lead: true,
      myRole: "Team leader. Led the data work: a WhisperX-based language-filtering and segmentation pipeline and a 258,168-utterance Vietnamese training corpus.",
      title: "HDS-ViSPSV: A Hybrid Dual-Stream Approach to Vietnamese Speaker Verification Using Spectral and Prosodic Features",
      authors: ["Quan Trung Do", "Dat Huu Ngo", "Anh Thi Minh Tran", "Dung Tri Nguyen", "Quang Huynh Thien Nguyen", "Trung Nguyen Quoc"],
      venue: "2026 International Conference on Advanced Technologies for Communications (ATC 2026)",
      venueShort: "ATC 2026, Quy Nhon, Vietnam",
      status: "Accepted & presented",
      pdf: "assets/pdf/HDS-ViSPSV_ATC2026.pdf",
      code: "https://github.com/36JungKwan/SpeakerVeri_ECAPA",
      abstract: "This paper investigates text-independent speaker verification (SV) for Vietnamese, a tonal language where standard spectral representations often miss crucial fundamental frequency and prosodic variations. Additionally, duration mismatch frequently degrades SV performance on short utterances. To address these challenges, we propose the Hybrid Dual-Stream Vietnamese Spectral and Prosodic Speaker Verification (HDS-ViSPSV) framework, which integrates ECAPA-TDNN global spectral representations with fine-grained acoustic cues (mel-frequency band energies and fundamental frequency) via multiple fusion strategies. Experiments reveal that integrating these otherwise inadequate standalone prosodic features with deep spectral features significantly improves accuracy. Under unconstrained conditions, a Concatenation variant achieves an Equal Error Rate (EER) of 2.86% on a pure Vietnamese subset. Crucially, a dynamic Cross-Attention mechanism provides high stability against duration constraints, maintaining an EER of 4.25% even on severely truncated 3-second utterances.",
      bibtex: `@inproceedings{do2026hdsvispsv,
  title     = {HDS-ViSPSV: A Hybrid Dual-Stream Approach to Vietnamese Speaker Verification Using Spectral and Prosodic Features},
  author    = {Do, Quan Trung and Ngo, Dat Huu and Tran, Anh Thi Minh and Nguyen, Dung Tri and Nguyen, Quang Huynh Thien and Nguyen Quoc, Trung},
  booktitle = {2026 International Conference on Advanced Technologies for Communications (ATC)},
  address   = {Quy Nhon, Vietnam},
  year      = {2026}
}`,
    },
    {
      id: "nguyen2026benchmarking",
      year: 2026, abbr: "ECTI-CON", selected: false, role: "co",
      title: "Benchmarking DNA Foundation Models for Splice Site Prediction Across Varying Context Lengths",
      authors: ["Dung Tri Nguyen", "Anh Thi Minh Tran", "Quan Trung Do", "Dat Huu Ngo", "Nguyen Doan Hieu Nguyen", "Duc Ngoc Minh Dang"],
      venue: "23rd International Conference on Electrical Engineering/Electronics, Computer, Telecommunication, and Information Technology (ECTI-CON 2026), IEEE, pp. 662–667",
      venueShort: "ECTI-CON 2026 (IEEE), Chonburi, Thailand",
      status: "Published",
      pdf: "assets/pdf/DNA-FM-Benchmark_ECTI-CON2026.pdf",
      code: "https://github.com/Lan0-NTD/Splice_FMs_seq_lengths",
      url: "https://ieeexplore.ieee.org/abstract/document/11608505/",
      abstract: "Accurate identification of splice sites is essential for understanding gene regulation and transcript diversity in the human genome. Although recent DNA foundation models have shown strong performance on sequence analysis tasks, their effectiveness for splice site prediction under varying genomic context lengths remains underexplored. In this study, we benchmark three representative DNA foundation models, DNABERT-2, HyenaDNA, and the Nucleotide Transformer, for splice site prediction. Using embeddings extracted from pretrained models, we train lightweight classifiers and evaluate performance across five genomic window sizes ranging from 300 to 10,000 base pairs on the GENCODE dataset, with additional evaluation on the independent GTEx test set. Results show that the Nucleotide Transformer consistently achieves the strongest performance, with the Nucleotide Transformer 500M human-ref model reaching MCC of 0.8782 on the GENCODE test set using a 2,000 bp window, and MCC of 0.8720 on the GTEx test set at a 600 bp window.",
      bibtex: `@inproceedings{nguyen2026benchmarking,
  title     = {Benchmarking DNA Foundation Models for Splice Site Prediction Across Varying Context Lengths},
  author    = {Nguyen, Dung Tri and Tran, Anh Thi Minh and Do, Quan Trung and Ngo, Dat Huu and Nguyen, Nguyen Doan Hieu and Dang, Duc Ngoc Minh},
  booktitle = {2026 23rd International Conference on Electrical Engineering/Electronics, Computer, Telecommunications and Information Technology (ECTI-CON)},
  volume    = {1},
  pages     = {662--667},
  publisher = {IEEE},
  address   = {Chonburi, Thailand},
  year      = {2026}
}`,
    },
    {
      id: "thao2021improved",
      year: 2021, abbr: "NPC", selected: false, role: "co",
      title: "The Improved Anticancer Activities of Piperine Nanoliposomes Conjugated CD133 Monoclonal Antibody Against NTERA-2 Cancer Stem Cells",
      authors: ["Thao DT", "Minh LN", "Anh TTM", "Thi Nga N", "Hue PTK", "Van Kiem P"],
      venue: "Natural Product Communications, 16(2), 2021",
      venueShort: "Natural Product Communications, 2021",
      status: "Published",
      url: "https://doi.org/10.1177/1934578X21998184",
      bibtex: `@article{thao2021improved,
  title   = {The Improved Anticancer Activities of Piperine Nanoliposomes Conjugated CD133 Monoclonal Antibody Against NTERA-2 Cancer Stem Cells},
  author  = {Thao, D. T. and Minh, L. N. and Anh, T. T. M. and Nga, N. Thi and Hue, P. T. K. and Kiem, P. Van},
  journal = {Natural Product Communications},
  volume  = {16},
  number  = {2},
  year    = {2021},
  doi     = {10.1177/1934578X21998184}
}`,
    },
    {
      id: "minh2021production",
      year: 2021, abbr: "VJB", selected: false, role: "co",
      title: "Production of Nanoliposomes with Piperine from Black Pepper (Piper nigrum) and Its Improved Growth Inhibitory Activity on Colorectal Cancer Cells",
      authors: ["Nhat Minh, L.", "Thi Minh Anh, T.", "Van Loc, T.", "Thi Kim Hue, P.", "Thi Thao, D."],
      venue: "Vietnam Journal of Biotechnology, 18(4), 671–678, 2021",
      venueShort: "Vietnam Journal of Biotechnology, 2021",
      status: "Published",
      url: "https://doi.org/10.15625/1811-4989/18/4/16086",
      bibtex: `@article{minh2021production,
  title   = {Production of nanoliposomes with piperine from black pepper (Piper nigrum) and its improved growth inhibitory activity on colorectal cancer cells},
  author  = {Nhat Minh, L. and Thi Minh Anh, T. and Van Loc, T. and Thi Kim Hue, P. and Thi Thao, D.},
  journal = {Vietnam Journal of Biotechnology},
  volume  = {18},
  number  = {4},
  pages   = {671--678},
  year    = {2021},
  doi     = {10.15625/1811-4989/18/4/16086}
}`,
    },
  ],

  /* ------------------------------------------------------------ Projects */
  projects: [
    {
      title: "TriMVPP: Tri-Modal Variant Pathogenicity Predictor",
      kind: "Capstone thesis", role: "Team leader", date: "Jul 2026 – Dec 2026",
      tags: ["Bioinformatics", "Multimodal", "Cross-attention", "Web deployment"],
      summary: "A predictor of whether a missense variant causes disease. It fuses DNA embeddings (NTv1-500M), protein embeddings (ESM-1b 650M) and 28 biological features with three-way cross-attention.",
      bullets: [
        "Ranked first of 21 methods on all five metrics on the Held-out Test and ClinVar HQ sets (MCC 0.837 and 0.881), and third on ProteinGym (MCC 0.681)",
        "Chose the design from 31 fusion and classifier configurations, with training, validation and test variants on different chromosomes so no test data leaks into training",
        "Deployed as a web system for single-variant and batch prediction, with integrated-gradients attributions and attention maps",
        "Supervised by Assoc. Prof. Duc Ngoc Minh Dang and Dr. Tien Huu Do, in collaboration with the Computational Biology & Bioinformatics Lab, Sungkyunkwan University",
      ],
      links: {},
    },
    {
      title: "TrekLink: Off-Grid Communication Mesh",
      kind: "Project", role: "Developer", date: "Jan 2026 – Present",
      tags: ["Mesh networking", "LoRa", "Meshtastic"],
      summary: "An off-grid communication mesh built on Meshtastic, for keeping in touch where there is no cellular or internet coverage.",
      bullets: [],
      links: {},
    },
    {
      title: "AgreeMe: AI Smart Contract Assistant",
      kind: "AWS First Cloud Journey 2025", role: "Frontend developer", date: "Sep 2025 – Dec 2025",
      tags: ["GenAI", "RAG", "AWS Serverless", "React"],
      summary: "A serverless legal assistant on AWS that helps people who are not lawyers look up Vietnamese legal provisions, draft contracts from templates and check uploaded contracts for risk.",
      bullets: [
        "Legal Q&A with cited articles through retrieval-augmented generation on Amazon Bedrock (Claude 3 Haiku / Sonnet)",
        "Contract drafting exported to .txt or .docx, and risk analysis of .pdf and .docx files with Low / Medium / High ratings and suggested edits",
        "Stack: React (Vite) on Amplify, Cognito, API Gateway + Lambda, DynamoDB, S3",
      ],
      links: { code: "https://github.com/manh-25/TEEJ---AGREEME" },
    },
    {
      title: "ProjectStock: AI-Powered Stock Analysis & Forecasting",
      kind: "Course project", role: "Developer", date: "May 2025 – Jul 2025",
      tags: ["Time series", "LLM", "XAI", "Streamlit"],
      summary: "A Streamlit app that analyses and forecasts Vietnamese and global stocks, crypto, gold and FX, and asks a local LLM to read the news and financial reports.",
      bullets: [
        "Forecasting with ARIMA, LSTM and Transformer models that users can retrain on the latest data",
        "Technical indicators (SMA, EMA, Bollinger, RSI, MACD, …) and explanations with SHAP, LIME and attention",
        "Buy / hold / sell advice from an Ollama LLM that combines price, headline sentiment and financial reports",
      ],
      links: { code: "https://github.com/Lan0-NTD/ProjectStock" },
    },
    {
      title: "Plant Leaf Disease Detection with SAM2",
      kind: "Research project", role: "Developer", date: "Jan 2025",
      tags: ["Computer vision", "Segmentation"],
      summary: "Classifying leaf diseases across 24 plant species and 71 diseases with a SAM2-based model.",
      bullets: [
        "Collected a leaf-disease dataset covering 24 species and 71 diseases",
        "Reached up to 96% accuracy, compared against Cas-ViT, ResNet-101 and SimCLRv1",
      ],
      links: {},
    },
    {
      title: "Intruder Detection",
      kind: "Course project", role: "Developer", date: "2024",
      tags: ["Object detection", "YOLO", "Desktop app"],
      summary: "Real-time intruder detection on video streams with a desktop interface.",
      bullets: [
        "Collected and labelled video data with Roboflow, then trained a YOLOv11 detector",
        "Preprocessed the video stream with OpenCV and imutils; built the UI with PyQt6",
      ],
      links: {},
    },
  ],

  /* ------------------------------------------------------------------ CV */
  education: [
    {
      school: "FPT University, Ho Chi Minh City", degree: "B.Sc. in Artificial Intelligence", date: "2023 – 2026",
      details: [
        "FPTU1000 Scholarship: highest-rank, 100% tuition scholarship for students with outstanding talent",
        "Thesis: <em>Multi-modal Approach for Missense Variant Pathogenicity Prediction on Human Genome</em> (team leader)",
        "Selected coursework: Deep Learning, Machine Learning, Speech Processing, Natural Language Processing, Text Mining, Computer Vision, Reinforcement Learning, Statistics & Probability",
      ],
    },
  ],

  experience: [
    {
      title: "Undergraduate Research Assistant", org: "AI Technology and Application Research Lab (AiTA Lab), FPT University · Director: Assoc. Prof. Duc Ngoc Minh Dang", date: "Sep 2025 – Present",
      details: [
        "Research on DNA and protein foundation models for splice-site and missense-variant prediction, and on Vietnamese speaker verification",
        "5 papers (2026–2027): first author and presenter of IHNSplice (ATC 2026); co-author at TAIMMA 2027, EAI FISAT 2026, ATC 2026 and ECTI-CON 2026",
      ],
    },
    {
      title: "On-the-Job Training: Cloud & AI", org: "Amazon Web Services Vietnam, First Cloud Journey", date: "Sep 2025 – Dec 2025",
      details: [
        "Frontend developer in a 4-person team that built AgreeMe, a serverless GenAI contract assistant on AWS (Bedrock, Lambda, Cognito, DynamoDB, Amplify)",
      ],
    },
    {
      title: "Student Researcher: Translational Medicine", org: "High-school research", date: "2020 – 2023",
      details: [
        "Studied piperine nanoliposomes against colorectal cancer cells and NTERA-2 cancer stem cells; co-authored 2 journal papers",
        "Second Prize, Vietnam National Secondary Student Science and Engineering Fair 2021",
      ],
    },
  ],

  /* --------------------------------------------------------------- Awards
     kind: "prize" | "honor" | "scholarship"  (sets the label on the Awards page) */
  awards: [
    { year: 2026, date: "Dec 2026", kind: "prize", title: "Second Prize, IT Track", org: "FPT University HCMC Research Festival, Fall 2026" },
    { year: 2026, date: "Nov 2026", kind: "prize", title: "Top 15 Outstanding Teams", org: "Stem Cell Innovation Contest 2026, Stem Cell Institute, VNUHCM – University of Science", note: "Team ForCells" },
    { year: 2026, date: "Aug 2026", kind: "prize", title: "First Prize, IT Track", org: "FPT University HCMC Research Festival, Summer 2026", note: "For V-FUSE, Vietnamese speaker verification" },
    { year: 2026, date: "2026", kind: "honor", title: "Honorable Student", org: "FPT University, Spring 2026 and Summer 2026" },
    { year: 2025, date: "Sep 2025", kind: "honor", title: "Top 100 Student Achievement Award", org: "FPT University, Summer 2025" },
    { year: 2025, date: "2025", kind: "honor", title: "Excellent Student", org: "FPT University, Spring 2025 and Summer 2025" },
    { year: 2024, date: "2024", kind: "honor", title: "Excellent Student", org: "FPT University, Fall 2024" },
    { year: 2024, date: "2024", kind: "honor", title: "Honorable Student", org: "FPT University, Spring 2024 and Summer 2024" },
    { year: 2023, date: "Aug 2023", kind: "scholarship", title: "FPTU1000 Scholarship (100%)", org: "FPT University", note: "Highest-rank, full-tuition scholarship for students with outstanding talent" },
    { year: 2021, date: "Mar 2021", kind: "prize", title: "Second Prize, Translational Medical Sciences", org: "Vietnam National Secondary Student Science and Engineering Fair (ViSEF)" },
  ],

  certificates: [
    { title: "IBM AI Enterprise Workflow Specialization", org: "IBM · Coursera", date: "Feb 2026" },
    { title: "Project Management Principles and Practices Specialization", org: "University of California, Irvine · Coursera", date: "Jan 2026" },
    { title: "Natural Language Processing Specialization", org: "DeepLearning.AI · Coursera", date: "Dec 2025" },
    { title: "IBM Full Stack Software Developer Professional Certificate", org: "IBM · Coursera", date: "Mar 2025" },
    { title: "AI Foundations for Everyone Specialization", org: "IBM · Coursera", date: "Mar 2025" },
    { title: "Ethics in the Age of AI Specialization", org: "LearnQuest · Coursera", date: "Nov 2024" },
    { title: "Software Development Lifecycle Specialization", org: "University of Minnesota · Coursera", date: "Nov 2024" },
    { title: "Academic Skills for University Success Specialization", org: "The University of Sydney · Coursera", date: "Mar 2024" },
  ],

  skills: [
    { group: "Languages", items: ["Python", "SQL", "JavaScript"] },
    { group: "ML / DL", items: ["PyTorch", "TensorFlow / Keras", "Hugging Face Transformers", "scikit-learn", "XGBoost / LightGBM", "pandas", "NumPy"] },
    { group: "Models", items: ["Nucleotide Transformer", "ESM", "DNABERT-2", "HyenaDNA", "WavLM", "ECAPA-TDNN", "WhisperX", "YOLO", "SAM2"] },
    { group: "Tools", items: ["Streamlit", "React", "AWS (Bedrock, Lambda, Cognito, DynamoDB, Amplify)", "Ollama", "Git", "Roboflow"] },
    { group: "Spoken", items: ["Vietnamese (native)", "English", "Japanese (elementary)"] },
  ],
};
