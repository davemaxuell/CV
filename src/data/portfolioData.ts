import { AboutPoint, Experience, LanguageCredential, Project, Publication, EducationItem, RecognitionItem, SkillCategory } from '../types';

const aboutPoints: AboutPoint[] = [
  {
    label: "Education",
    avatarContext: "education:bufs",
    details: [
      { term: "Degree", text: "Bachelor's candidate in Robotics & Electronics, BUFS" },
      { term: "Double majors", text: "Computer Science, Finance & Economics" },
      { term: "GPA", text: "4.25 / 4.50" },
      { term: "Graduation", text: "Expected February 2027" }
    ]
  },
  {
    label: "Scholarships",
    avatarContext: "recognition",
    details: [
      { term: "Feb. 2022", text: "Global Korea Scholarship (GKS-U)" },
      { term: "2024", text: "Busan Foreign Student Scholarship" },
      { term: "2025", text: "Daewoong Foundation Global Scholarship Program (GSP)" }
    ]
  },
  {
    label: "Languages",
    avatarContext: "skill:human-languages",
    details: [
      { term: "Indonesian", text: "Native" },
      { term: "Korean", text: "TOPIK Level 6 (263/300)" },
      { term: "English", text: "TOEFL iBT 5.0/6.0 (100/120), TOEIC 955, IELTS 7.5" }
    ]
  },
  {
    label: "Core Stack",
    avatarContext: "tech-stack",
    details: [
      { term: "Modeling", text: "Python, PyTorch, Hugging Face, CUDA" },
      { term: "Serving & agents", text: "vLLM, FastAPI, LangChain, LangGraph" },
      { term: "Vector stores", text: "Qdrant, PostgreSQL/pgvector" }
    ]
  },
  {
    label: "Technical Experience",
    avatarContext: "skills",
    details: [
      { term: "Architectures", text: "Mixture of Experts, Mixture of Depths" },
      { term: "Training", text: "LM pretraining, SFT (LoRA/QLoRA, DAgger), RL post-training (PPO, DPO, GRPO, PRM)" },
      { term: "Retrieval", text: "Multi-vector VLM (ColQwen), hybrid RAG (BM25/BGE-M3, reranking)" },
      { term: "Embodied AI", text: "VLA/VLN" }
    ]
  },
  {
    label: "Experimenting",
    avatarContext: "about",
    details: [
      { text: "Neural Architecture Search", href: "https://arxiv.org/pdf/1611.01578" },
      { text: "CFPO", href: "https://arxiv.org/pdf/2606.23206" },
      { text: "Decision Models", href: "https://arxiv.org/pdf/2610.03935" },
      { text: "VLN", href: "https://arxiv.org/pdf/2506.17221" }
    ]
  },
  {
    label: "Interests",
    avatarContext: "about",
    details: [
      { text: "Spatial Understanding" },
      { text: "Foundation Models for MLLMs" }
    ]
  }
];

export const personalInfo = {
  name: "Dave Maxuell",
  title: "Undergraduate Student",
  tagline: "AI research | LLM, VLM, VLA/VLN & Multimodal RAG",
  status: "Available for Research & Roles",
  location: "Busan, South Korea",
  email: "davemaxuell@gmail.com",
  phone: "(+82) 10-9728-0503",
  github: "https://github.com/davemaxuell",
  linkedin: "https://www.linkedin.com/in/dave-maxuell-b39185224/",
  scholar: "https://scholar.google.com/citations?user=DpN3XPYAAAAJ&hl=en",
  cvUrl: "https://docs.google.com/document/d/1fJ1FdzzXGrje7FAMMglRCvJLzkBgA7TI/edit#heading=h.fpj7oqtimrw9",
  aboutLead: "I'm a final-year undergraduate researcher at Busan University of Foreign Studies' Future Convergence Technology Research Institute (미래융합기술연구소), advised by Prof. Pum-Mo Ryu, researching multimodal document understanding, multilingual NLP, and VLM post-training. I also worked as a research intern at UNIST's Interactive Multimodal Machine Learning Lab under Prof. Taehwan Kim, focusing on VLM post-training and vision-language navigation. Across research and industry, my work spans language-model pretraining and post-training, multimodal RAG, VLA/VLN, and deployed AI agents.",
  aboutPoints,
  aboutNote: "P.S. I'll keep researching AI until the loss stops descending (∇ L → 0).",
  aboutIntro: [
    "I'm a graduating undergraduate AI researcher and engineer (expected Feb. 2027), working across the full lifecycle from deep learning and LLM/VLM pretraining and post-training (SFT, LoRA/QLoRA, DPO, GRPO) to domain data modeling, enterprise multimodal RAG, and AI agents.",
    "I conduct research on Machine Learning and Generative AI at Busan University of Foreign Studies' Future Convergence Technology Research Institute (미래융합기술연구소, Prof. Pum-Mo Ryu) and previously interned at UNIST's Interactive Multimodal Machine Learning Lab (Prof. Taehwan Kim). Across industry and research, my work has raised Bank of Korea financial RAG evaluation from 66% to 89%, deployed an on-premise regulatory agent at Daewoong Pharmaceutical (88% reported satisfaction), served 600+ students with a six-language RAG chatbot (91% accuracy), earned Excellent Paper Awards at HCLT and KIISE, and won a Bronze Prize among 1,718 participants by pretraining a 46.3M-parameter language model from scratch.",
    "I'm looking for full-time AI engineering and applied ML roles starting in 2027, where I can build and ship production systems around foundation models, AI agents, post-training, and reinforcement learning methods."
  ]
};

// Short, authored thoughts from Dave; opinions stay in the first person.
export const petThoughts = [
  "I learn by building. The bugs are bonus lessons.",
  "I think in pipelines. Even my side quests have workflows.",
  "LLMs, NLP, VLMs, RAG. I brought the alphabet soup.",
  "Better training, better rewards. Models need good study habits, too.",
  "Post-training has my attention. Apparently, models get homework too.",
  "Reinforcement learning is on my study list. Reward: understanding!",
  "Foundation models and architecture? That's my next rabbit hole.",
  "VLA and VLN caught my eye. Models with places to be!",
  "Still an undergrad. Curiosity has no graduation date.",
  "Next chapter, I hope: grad school. Same curiosity, bigger questions.",
  "Keep AI moving, I say. Plenty left to figure out!",
  "I don't think AI will replace us. Humans keep top billing.",
  "Recursive self-improvement (RSI)? I see danger. This plot needs brakes.",
  "Yes, I'm following your cursor. Call it field research.",
  "Small avatar. Unreasonably large research interests.",
];

export const skillCategories: SkillCategory[] = [
  {
    id: "multimodal-vlm",
    title: "Multimodal & Document Understanding",
    shortTitle: "Multimodal & VLM",
    iconName: "Eye",
    description: "Deep learning, VLM/VLA/VLN, OCR, ColQwen & document understanding",
    items: [
      "Deep Learning & Multimodal Learning",
      "Vision-Language Models (VLM)",
      "Document Understanding & Schema Parsing",
      "PaddleOCR-VL & Docling",
      "ColPali & ColQwen Multi-Vector Retrieval",
      "Korean Handwriting Analysis",
      "YOLOv8 & LiDAR Sensor Fusion"
    ]
  },
  {
    id: "rag-retrieval",
    title: "RAG & Information Retrieval",
    shortTitle: "RAG & Retrieval",
    iconName: "Search",
    description: "Hybrid retrieval, reranking, evaluation & multimodal RAG",
    items: [
      "Enterprise & Multilingual RAG",
      "BM25 + BGE-M3 Hybrid Retrieval & RRF",
      "Cross-Encoder Reranking (BGE-Reranker-v2-M3)",
      "Document Virtual Structure (DVS) & Adaptive Indexing",
      "Hallucination Mitigation & Evidence Grounding",
      "RAGAS & LLM-as-Judge Evaluation"
    ]
  },
  {
    id: "robotics-vla",
    title: "Embodied AI: VLA, VLN & Simulation",
    shortTitle: "VLA & VLN",
    iconName: "Bot",
    description: "Risk-aware VLA, continuous VLN & 3D embodied environments",
    items: [
      "Vision-Language-Action (VLA)",
      "Continuous Vision-Language Navigation (VLN)",
      "NVIDIA Isaac Sim",
      "Habitat-Sim / Habitat-Lab",
      "Matterport3D",
      "R2R-CE / RxR-CE Environments"
    ]
  },
  {
    id: "training-alignment",
    title: "Model Training, Post-Training & ML",
    shortTitle: "Training & Alignment",
    iconName: "Flame",
    description: "From-scratch pretraining, SFT, PEFT, RL & classical ML",
    items: [
      "LLM Pretraining from Scratch",
      "Supervised Fine-Tuning (SFT) & DAgger",
      "LoRA & QLoRA",
      "RL Post-Training (DPO, GRPO, TPO, CFPO)",
      "Multimodal RL & Reasoning Distillation",
      "ML Algorithms (XGBoost, SARIMAX, LSTM)"
    ]
  },
  {
    id: "frameworks-inference",
    title: "Frameworks & Serving",
    shortTitle: "Frameworks & Serving",
    iconName: "Cpu",
    description: "Deep learning frameworks, high-throughput serving & APIs",
    items: [
      "Python",
      "PyTorch",
      "Hugging Face Transformers",
      "vLLM High-Throughput Serving",
      "scikit-learn",
      "FastAPI"
    ]
  },
  {
    id: "agents-databases",
    title: "Agents, Vector DBs & Automation",
    shortTitle: "Agents & Vector DBs",
    iconName: "Database",
    description: "Agent orchestration, browser/voice control & vector stores",
    items: [
      "LangChain & LangGraph",
      "Qdrant, FAISS & pgvector",
      "Structured Tool Calling & MCP",
      "Stagehand v4 & Playwright",
      "SQLite & PostgreSQL"
    ]
  },
  {
    id: "programming-languages",
    title: "Programming & Systems",
    shortTitle: "Programming",
    iconName: "Code2",
    description: "Software engineering, data modeling & GPU workflows",
    items: [
      "Python",
      "TypeScript / React / Next.js / Electron",
      "C / C++",
      "Data Analysis & Modeling",
      "Git & Linux Shell"
    ]
  },
  {
    id: "human-languages",
    title: "Human Languages & Communication",
    shortTitle: "Languages",
    iconName: "Languages",
    description: "Trilingual fluency with certified international scores",
    items: [
      "Indonesian (Native)",
      "Korean (TOPIK Level 6 — 263/300)",
      "English (TOEFL iBT 5.0/6.0 — 100/120, TOEIC 955, IELTS 7.5)",
      "Academic Technical Writing"
    ]
  }
];

export const techStackPills = [
  { name: "Python", category: "Primary language", icon: "python.svg" },
  { name: "PyTorch", category: "Deep learning", icon: "pytorch.svg" },
  { name: "Hugging Face", category: "Transformers and model training", icon: "huggingface.svg" },
  { name: "LangChain", category: "RAG and agent orchestration", icon: "langchain.svg" },
  { name: "CUDA", category: "GPU acceleration and training", icon: "nvidia.svg" },
  { name: "FastAPI", category: "Python APIs", icon: "fastapi.svg" },
  { name: "PostgreSQL", category: "Data and vector storage", icon: "postgresql.svg" },
  { name: "Next.js", category: "Web applications", icon: "nextdotjs.svg" },
  { name: "Claude Code", category: "AI coding agent", icon: "claude.svg" },
  { name: "Codex", category: "AI coding agent", icon: "openai.svg" },
  { name: "Cursor", category: "AI-assisted IDE", icon: "cursor.svg" },
  { name: "Slack", category: "Team collaboration", icon: "slack.png" }
];

export const experiences: Experience[] = [
  {
    id: "bufs-present",
    company: "Busan University of Foreign Studies",
    role: "Undergraduate Researcher (Prof. Pum-Mo Ryu)",
    period: "Mar. 2025 – Present",
    current: true,
    department: "Multilingual Multimodal Document Understanding & VLM Post-Training",
    highlight: "Researched VLM document schema parsing and post-training (+14.6pt accuracy on 1 H100 GPU) and authored 3 HCLT papers and 1 KIISE paper (2 Excellent Paper Awards).",
    highlightPoints: [
      "Researched VLM document schema parsing and post-training (SFT, DPO, GRPO, TPO), lifting accuracy by +14.6pt on 1 H100 GPU.",
      "Authored 3 HCLT papers and 1 KIISE paper, earning 2 Excellent Paper Awards."
    ],
    iconType: "lab",
    points: [
      "Conducted research on multilingual RAG, multimodal document understanding, and Korean handwriting analysis using VLMs.",
      "Collaborated on a government research project on industrial receipt and document schema parsing: trained PaddleOCR-VL, Docling, ColPali, and ColQwen with SFT, experimented with DPO, GRPO, and TPO post-training (+14.6pt accuracy), and contributed to the reranking pipeline (1 H100 GPU).",
      "Authored 3 HCLT papers (1 Excellent Paper Award) and 1 KIISE paper (Excellent Paper Award)."
    ],
    tools: ["PaddleOCR-VL", "ColPali / ColQwen", "Docling", "SFT / DPO / GRPO / TPO", "Multilingual RAG"]
  },
  {
    id: "unist-intern",
    company: "UNIST, Interactive Multimodal Machine Learning Lab",
    role: "Research Intern (Prof. Taehwan Kim)",
    period: "Feb. 2026 – Present",
    current: true,
    department: "Industrial Blueprint VLM-RAG, Risk-Aware VLA & Continuous VLN",
    highlight: "Led continuous VLN research (+8.2pt success rate on R2R-CE/RxR-CE, within 3.3pt of SOTA), trained ColQwen VLM-RAG for HD KSOE blueprints, and researched risk-aware VLA backbones.",
    highlightPoints: [
      "Led continuous VLN research on R2R-CE/RxR-CE (+8.2pt success rate; within 3.3pt of SOTA).",
      "Trained ColQwen VLM-RAG with layout-aware chunking for HD KSOE industrial blueprints and CAD tech-packs.",
      "Researched risk-aware VLA backbones with SFT and GRPO on Qwen3.5-4B in NVIDIA Isaac Sim."
    ],
    iconType: "lab",
    points: [
      "Worked on HD Korea Shipbuilding & Offshore Engineering (HD KSOE) research on blueprint, product tech-pack, and CAD document understanding using VLM-based RAG; trained ColQwen with layout-aware hierarchical chunking and multi-vector embeddings (1 A6000 GPU).",
      "Conducted research on risk-aware VLM backbones for vision-language-action (VLA) systems using SFT and GRPO on Qwen3.5-4B for spatial reasoning, hazard awareness, and action feasibility, contributing to internal training datasets in NVIDIA Isaac Sim (1 A6000 GPU).",
      "Led continuous vision-language navigation (VLN) research on R2R-CE and RxR-CE in Matterport3D: trained Qwen3.5-4B on navigation trajectories with SFT + DAgger and experimented with GRPO and CFPO for frame retrieval and fallback, lifting task success rate by +8.2pt (within 3.3pt of current SOTA; 1 H100 GPU)."
    ],
    tools: ["ColQwen", "Qwen3.5-4B", "VLA / VLN (R2R-CE, RxR-CE)", "SFT + DAgger / GRPO / CFPO", "Isaac Sim", "Matterport3D"]
  },
  {
    id: "daewoong-pharma",
    company: "Daewoong Pharmaceutical, Osong Plant",
    role: "AI Application Intern",
    period: "Dec. 2025 – Mar. 2026",
    current: false,
    department: "QA Team — On-Premise Regulatory AI Agent",
    highlight: "Independently designed and deployed an on-premise Qwen3.6 27B + vLLM regulatory AI agent monitoring 22 GMP/FDA sites; 88% reported employee satisfaction.",
    highlightPoints: [
      "Independently designed and deployed an on-premise Qwen3.6 27B + vLLM regulatory AI agent with structured tool calling.",
      "Automated GMP/FDA monitoring across 22 sites with internal SOP RAG, earning 88% reported employee satisfaction."
    ],
    iconType: "pharma",
    points: [
      "Independently built and deployed an on-premise AI agent monitoring GMP requirements and FDA updates across 22 regulatory and pharmaceutical websites, earning 88% reported employee satisfaction.",
      "Developed a local single-agent pipeline on Qwen3.6 27B integrated with vLLM inference, structured tool calling, and RAG over internal SOP and GMP documents."
    ],
    tools: ["Qwen3.6 27B", "vLLM", "Structured Tool Calling", "RAG", "Regulatory NLP"]
  },
  {
    id: "teddysum-bok",
    company: "TeddySum & Bank of Korea",
    role: "Freelance AI Engineer",
    period: "Nov. 2025 – Jan. 2026",
    current: false,
    department: "Financial RAG Evaluation & Hybrid Retrieval Optimization",
    highlight: "Implemented BM25 + BGE-M3 hybrid retrieval, RRF, and BGE-Reranker-v2-M3 across Bank of Korea financial documents; reported score rose from 66% to 89%.",
    highlightPoints: [
      "Implemented BM25 + BGE-M3 hybrid retrieval, RRF, and BGE-Reranker-v2-M3 over Bank of Korea financial documents.",
      "Raised reported end-to-end RAG evaluation score from 66% to 89% through RAGAS and LLM-as-Judge failure analysis."
    ],
    iconType: "bank",
    points: [
      "Evaluated RAG performance across Bank of Korea internal financial and macroeconomic documents with an LLM-as-Judge pipeline, analyzing hallucinations and retrieval failures with RAGAS metrics.",
      "Implemented BM25 and BGE-M3 hybrid retrieval, reciprocal rank fusion, cross-encoder reranking with BGE-Reranker-v2-M3, semantic chunking, and evidence-grounded generation, improving the reported end-to-end evaluation score from 66% to 89%."
    ],
    tools: ["BM25 + BGE-M3", "BGE-Reranker-v2-M3", "RRF", "RAGAS", "LLM-as-Judge"]
  },
  {
    id: "bufs-bgcf",
    company: "Busan University of Foreign Studies & Busan Global City Foundation",
    role: "Project Researcher",
    period: "Sept. 2025 – Dec. 2025",
    current: false,
    department: "Six-Language Academic & Administrative RAG Pipeline",
    highlight: "Built a six-language RAG chatbot (LangChain, Qdrant, Docling) for 600+ students; reported 91% answer accuracy and 84% satisfaction.",
    highlightPoints: [
      "Built a six-language university regulation RAG chatbot using LangChain, Qdrant, and Docling.",
      "Served 600+ international students with reported 91% answer accuracy and 84% satisfaction."
    ],
    iconType: "global",
    points: [
      "Developed a six-language end-to-end RAG chatbot grounded in university guidelines and regulations using LangChain, Qdrant, and Docling for parsing.",
      "Served more than 600 international students with a reported 84% satisfaction rate and 91% answer accuracy."
    ],
    tools: ["LangChain", "Qdrant", "Docling", "Multilingual RAG", "RAGAS"]
  },
  {
    id: "oriental-precision",
    company: "Oriental Precision & Engineering Co., Ltd.",
    role: "AI Engineer Intern",
    period: "Jul. 2025 – Aug. 2025",
    current: false,
    department: "Video-LiDAR Worker Detection & Hazard Decision Logic",
    highlight: "Built video and LiDAR worker detection with crane and lever-control hazard logic using YOLOv8.",
    highlightPoints: [
      "Built a real-time video and LiDAR worker-detection system for ship-crane operations using YOLOv8.",
      "Integrated crane and lever-control constraints into hazard-aware human and obstacle detection logic."
    ],
    iconType: "industry",
    points: [
      "Developed a real-time worker-detection system using video and LiDAR for ship-crane operations.",
      "Incorporated crane and lever-control constraints into hazard-aware human and obstacle detection logic using YOLOv8."
    ],
    tools: ["YOLOv8", "LiDAR", "Computer Vision", "Industrial Safety"]
  },
  {
    id: "teaching-assistant",
    company: "Machine Learning & Introductory Large Language Models",
    role: "Teaching Assistant (Prof. Jihun Kang)",
    period: "Feb. 2026 – Jul. 2026",
    current: false,
    department: "Undergraduate ML / Deep Learning & PyTorch Labs",
    highlight: "Supported English-taught undergraduate ML and Introductory LLM courses, guiding PyTorch and Hugging Face Transformers labs.",
    highlightPoints: [
      "Supported English-taught undergraduate Machine Learning and Introductory LLM courses.",
      "Guided hands-on deep learning and fine-tuning labs in PyTorch and Hugging Face Transformers."
    ],
    iconType: "ta",
    points: [
      "Served as a teaching assistant for English-taught undergraduate Machine Learning and Introductory Large Language Models courses.",
      "Supported instruction on machine learning algorithms, deep learning fundamentals, and hands-on PyTorch and Hugging Face Transformers labs."
    ],
    tools: ["Machine Learning", "LLM Fundamentals", "PyTorch", "Hugging Face Transformers"]
  }
];

export const publications: Publication[] = [
  {
    id: "pub-hclt-2026-1",
    status: "Published in proceedings",
    paperUrl: "https://koreascience.kr/article/CFKO202630154054759.do",
    paperSource: "KoreaScience",
    pages: "624–629",
    highlight: "Unified Korean handwriting transcription and grammatical error diagnosis in one VLM (50,000 synthetic images, 77,813 error annotations); PRM-guided GRPO on Qwen3-VL-8B raised corrected-sentence exact match by +9.87 percentage points (to 62.15%) and Edit F0.5 by +4.05 points (to 43.66) over answer-only SFT.",
    highlightPoints: [
      "Unified Korean handwriting OCR, restoration, and grammatical error diagnosis in one Qwen3-VL model.",
      "Built 50,000 One-DM synthetic handwriting images (77,813 annotated errors) comparing SFT vs. PRM-GRPO.",
      "8B PRM-GRPO hit 62.15% corrected-sentence EM (+9.87 pp) and 43.66 Edit F0.5 (+4.05 pt) over SFT."
    ],
    title: "Process-Reward-Guided Stepwise Verification for Grammatical Error Diagnosis and Correction in Korean Handwritten Text",
    conference: "HCLT 2026 (Annual Conference on Human and Language Technology)",
    year: "2026",
    authorRole: "First author",
    abstract: "Most Korean grammatical error correction (GEC) methods assume clean digital text, leaving visual handwriting recognition separated from linguistic error diagnosis. We propose a unified Vision-Language Model framework (Qwen3-VL-4B/8B-Instruct) that jointly performs Korean handwriting transcription, reference-sentence restoration, and structured error diagnosis over 50,000 One-DM synthetic handwriting images containing 77,813 annotated error instances. Comparing answer-only SFT, stepwise-verification SFT, and Process Reward Model (PRM)–guided GRPO, 8B PRM-GRPO achieves the strongest results across all conditions—43.66 Edit F0.5 (+4.05 over SFT), 28.68% error-set exact match (+1.66 pp), and 62.15% corrected-sentence exact match (+9.87 pp), with syllable CER shifting slightly from 1.35% to 1.38%.",
    summary: "Proposed a unified VLM framework (Qwen3-VL-4B/8B-Instruct) integrating Korean handwriting transcription, reference-sentence restoration, and structured grammatical error diagnosis over 50,000 One-DM synthetic images (77,813 annotated error instances). Compared answer-only SFT, stepwise-verification SFT, and PRM-guided GRPO post-training; 8B PRM-GRPO led all conditions with 43.66 Edit F0.5 (+4.05 vs. SFT), 28.68% error-set exact match (+1.66 percentage points), and 62.15% corrected-sentence exact match (+9.87 percentage points), with syllable CER moving slightly from 1.35% to 1.38%.",
    explanation: {
      problem: "Standard Korean GEC assumes clean digital text and breaks on noisy learner handwriting.",
      approach: "Trained a single Qwen3-VL-4B/8B model to transcribe, restore, and diagnose errors, comparing SFT against PRM-guided GRPO.",
      evaluation: "Tested on 50,000 One-DM synthetic handwriting images (77,813 error spans) using Edit F0.5, exact match, and syllable CER.",
      results: "8B PRM-GRPO led all regimes with 62.15% sentence EM (+9.87 pp), 43.66 Edit F0.5 (+4.05), and 28.68% error-set EM (+1.66 pp).",
      limitations: "Syllable CER edged up 1.35% → 1.38%, and verification SFT alone underperformed answer-only SFT."
    },
    metrics: [
      { label: "8B PRM-GRPO Edit F0.5", value: "43.66 (+4.05 vs. SFT)" },
      { label: "Corrected-Sentence Exact Match", value: "62.15% (+9.87 pp)" },
      { label: "Error-Set Exact Match", value: "28.68% (+1.66 pp)" },
      { label: "Annotated Synthetic Corpus", value: "50,000 images, 77,813 errors" }
    ],
    figures: [
      {
        src: "/papers/hclt2026-prm-framework.webp",
        label: "Framework",
        alt: "Training framework from the paper: a handwriting image passes through OCR_ONLY transcription and REFERENCE_RESTORE stages to a shared stage-2 checkpoint, which branches into approach A answer-only SFT, approach B stepwise-verification SFT, and approach C process-reward post-training, all ending in a structured error diagnosis and corrected sentence",
        caption: "Figure 1. Shared transcription and restoration stages, then three error-analysis approaches (A, B, C)."
      }
    ],
    tags: ["Qwen3-VL-4B/8B", "PRM + GRPO", "Stepwise Verification", "One-DM", "Korean Handwriting GEC"]
  },
  {
    id: "pub-kiise-2026",
    paperUrl: "https://jok.kiise.or.kr/digital-library/109632",
    paperSource: "Journal of KIISE",
    highlight: "Proposed MDSAR with stage-wise asymmetric Document Virtual Structure (DVS)—injected during embedding and anchor-based context expansion, but excluded from cross-encoder reranking—combined with document-adaptive indexing and dual-query retrieval; beat Hybrid RAG on 5 languages (353 pages, 500 QA) by +10.65 pp Answer Correctness, +13.94 pp Relevance, and +12.55 pp Faithfulness.",
    highlightPoints: [
      "Proposed asymmetric DVS: injected in embedding and context expansion, excluded from cross-encoder reranking.",
      "Paired document-adaptive indexing with dual-query retrieval (original + KO translation) and language weights.",
      "Beat Hybrid RAG by +10.65 pp Correctness, +13.94 pp Relevance, and +12.55 pp Faithfulness across 5 languages."
    ],
    title: "MDSAR: Multilingual Multimodal Document-Structure-Aware RAG System for International Student Support",
    conference: "Journal of KIISE (Vol. 53, No. 12, pp. 1463–1475, 2026)",
    year: "2026",
    authorRole: "First author",
    award: "Excellent Paper Award 🏆",
    abstract: "Administrative information for international students is scattered across multiple institutions and is written predominantly in Korean, which limits multilingual access. This paper proposes a multilingual multimodal retrieval-augmented generation system for international-student administrative support, termed Multilingual Document-Structure-Aware RAG (MDSAR). Its central design represents document hierarchy as a Document Virtual Structure (DVS) and uses this structural signal asymmetrically across retrieval stages: DVS is injected during embedding and context expansion but excluded from cross-encoder reranking. MDSAR further combines document-type-adaptive indexing with dual-query retrieval that uses both the original query and its Korean translation. Experiments on a document-grounded evaluation set covering four official document domains and five languages—Korean, English, Indonesian, Vietnamese, and Uzbek—showed that MDSAR improved Recall@10/20 as well as answer correctness, relevance, and faithfulness over vanilla and hybrid RAG. Stage-wise ablation results indicated that applying DVS selectively according to the objective of each retrieval stage was more effective than injecting it uniformly across all stages.",
    summary: "Proposed MDSAR (Multilingual Document-Structure-Aware RAG), whose core contribution is stage-wise asymmetric use of Document Virtual Structure (DVS): injecting lightweight hierarchical paths during BGE-M3 embedding and anchor-based context expansion while excluding them from cross-encoder reranking so metadata does not dilute query–body matching. Combined with document-type-adaptive multimodal indexing, dual-query retrieval (original + Korean translation with English pivot for Uzbek and language-adaptive dense/sparse weights), and validation-loop generation. Evaluated across 4 official domains and 5 languages (353 pages, 2,392 chunks, 500 QA including 50 unanswerable), MDSAR beat Hybrid RAG by +10.65 pp Answer Correctness (0.5466), +13.94 pp Answer Relevance (0.6318), and +12.55 pp Faithfulness (0.6953), with +5.31 to +17.57 pp correctness gains across all 5 languages; stage-wise ablations showed removing DVS at embedding dropped correctness −4.11 pp while injecting DVS uniformly into reranking hurt performance.",
    explanation: {
      problem: "Administrative guidance for international students is scattered across heterogeneous Korean PDFs, where flat-chunk Hybrid RAG loses hierarchy and suffers cross-lingual retrieval mismatch.",
      approach: "Represented document hierarchy as Document Virtual Structure (DVS) and applied it asymmetrically—injected at embedding and anchor-based context expansion, excluded from cross-encoder reranking—paired with adaptive indexing, dual-query retrieval with language-adaptive weights, and answer validation.",
      evaluation: "Evaluated on 4 official domains across 5 languages (353 pages, 2,392 chunks, 500 QA including 50 unanswerable) against Vanilla/Hybrid RAG plus stage-wise DVS ablations and per-language analysis.",
      results: "Beat Hybrid RAG by +10.65 pp Correctness (0.5466), +13.94 pp Relevance (0.6318), +12.55 pp Faithfulness (0.6953), and +2.72 pp Recall@20, with +5.31 to +17.57 pp gains across all 5 languages; removing DVS at embedding dropped Correctness −4.11 pp while uniform DVS in reranking hurt performance.",
      limitations: "Regex-based DVS extraction limits transfer to unseen document layouts, evaluation covered 4 official documents (500 QA) without external-institution transfer or live logs, and higher Recall traded off lower MRR."
    },
    metrics: [
      { label: "Answer Correctness (vs. Hybrid)", value: "0.5466 (+10.65 pp)" },
      { label: "Answer Relevance (vs. Hybrid)", value: "0.6318 (+13.94 pp)" },
      { label: "Faithfulness (vs. Hybrid)", value: "0.6953 (+12.55 pp)" },
      { label: "5-Language Benchmark", value: "353 pages, 2,392 chunks, 500 QA (50 unanswerable)" }
    ],
    figures: [
      {
        src: "/papers/kiise2026-rag-retrieval.webp",
        label: "Retrieval",
        alt: "MDSAR retrieval pipeline: language detection selects dense and sparse weights for Korean, English, Vietnamese, Indonesian, and Uzbek; the query searches 2,392 chunks indexed with Document Virtual Structure; a cross-encoder reranks the top 50 to 5 without DVS injection; DVS expansion grows them to 10 before generation",
        caption: "Figure 2. Language-weighted dual-query hybrid search, non-DVS cross-encoder reranking (50 → 5), and DVS expansion to 10."
      },
      {
        src: "/papers/kiise2026-rag-indexing.webp",
        label: "Indexing",
        alt: "Document indexing pipeline: academic, visa, finance, and insurance PDFs go through PDF type detection, Docling item iteration, document-specific post-processing, chunking with header-preserving tables and Kiwi sentence splitting, and BGE-M3 hybrid embedding into a vector database",
        caption: "Figure 1. Document-adaptive indexing: PDF type detection, Docling parsing, DVS extraction, chunking, and BGE-M3 embedding."
      }
    ],
    tags: ["MDSAR", "Asymmetric DVS", "Document-Adaptive Indexing", "Dual-Query Hybrid Retrieval", "Stage-Wise Ablation"]
  },
  {
    id: "pub-hclt-2025",
    paperUrl: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=DpN3XPYAAAAJ&citation_for_view=DpN3XPYAAAAJ:u5HHmVD_uO8C",
    pages: "498–503",
    highlight: "Converted four administrative domains into source-traceable JSON schemas and built 6,000 multi-turn dialogues in Korean, English, and Uzbek (275 out-of-domain safety cases); QLoRA fine-tuning improved all four Qwen/Llama models, with Llama 3.2-3B reaching 0.91 BERTScore and 0.71 ChrF.",
    highlightPoints: [
      "Turned 4 administrative domains into source-traceable JSON via OCR, normalization, and manual review.",
      "Synthesized 6,000 Korean, English, and Uzbek multi-turn dialogues (including 275 OOD safety cases).",
      "QLoRA improved all 4 Qwen/Llama models; Llama 3.2-3B hit 0.91 BERTScore, 0.71 ChrF, 0.64 Judge."
    ],
    title: "Building Multilingual Multi-turn Dataset for International Students Assisting Chatbot",
    conference: "HCLT 2025 (Annual Conference on Human and Language Technology)",
    year: "2025",
    authorRole: "First author",
    award: "Excellent Paper Award 🏆",
    abstract: "To support international students' initial settlement in South Korea, we collect primary administrative documents across four domains—finance, insurance, daily-life support, and academic regulations—and convert heterogeneous raw formats into source-traceable JSON schemas via OCR, normalization, and manual verification. Using a prompt-engineered GPT-4o-mini synthesis pipeline, we construct 6,000 grounded multi-turn dialogues across Korean, English, and Uzbek, including 275 out-of-domain safety cases. Downstream QLoRA fine-tuning improved all four open-weight Qwen and Llama models across BERTScore, ChrF, and LLM-as-Judge, with Llama 3.2-3B reaching 0.91, 0.71, and 0.64, respectively.",
    summary: "Converted heterogeneous administrative documents across four domains (finance, insurance, daily-life support, and academic regulations) into source-traceable JSON schemas via OCR, normalization, and manual verification. Built 6,000 multi-turn dialogues across Korean, English, and Uzbek using a GPT-4o-mini synthesis pipeline (including 275 out-of-domain safety cases) and fine-tuned four Qwen and Llama models with QLoRA; all improved across BERTScore, ChrF, and LLM-as-Judge, with Llama 3.2-3B reaching 0.91, 0.71, and 0.64, respectively.",
    explanation: {
      problem: "Grounded multilingual chatbot datasets for international students are scarce, especially for lower-resource languages like Uzbek.",
      approach: "Structured 4 administrative domains into source-traceable JSON, then synthesized 6,000 multi-turn dialogues in KO/EN/UZ with GPT-4o-mini.",
      evaluation: "Fine-tuned 4 Qwen and Llama models with QLoRA (including 275 OOD safety cases) on BERTScore, ChrF, and LLM-as-Judge.",
      results: "Every fine-tuned model beat its base version; Llama 3.2-3B reached 0.91 BERTScore, 0.71 ChrF, and 0.64 Judge (HCLT Excellent Paper).",
      limitations: "Covers 3 languages and 4 domains; expanding language coverage and live user testing remains future work."
    },
    metrics: [
      { label: "Multilingual Corpus", value: "6,000 dialogues, 3 languages (275 OOD)" },
      { label: "Llama 3.2-3B BERTScore", value: "0.91" },
      { label: "Llama 3.2-3B ChrF", value: "0.71" },
      { label: "Llama 3.2-3B LLM-as-Judge", value: "0.64" }
    ],
    figures: [
      {
        src: "/papers/hclt2025-dataset-workflow.webp",
        label: "Workflow",
        alt: "Research workflow: raw documents are cleaned, structured, and manually verified into structured data; a generation loop adds chunking and background, personas, QA generation, verification, and metadata to build the QA dataset, which fine-tunes Qwen3 and Llama backbones with LoRA rank 16 and 4-bit quantization before evaluation",
        caption: "Figure 1. Documents are cleaned and structured, a QA generation loop builds the dataset, then LoRA SFT trains Qwen3 and Llama."
      }
    ],
    tags: ["Dataset Construction", "Source-Traceable JSON", "GPT-4o-mini Synthesis", "QLoRA", "Multilingual Multi-turn"]
  },
  {
    id: "pub-hclt-2026-2",
    status: "Published in proceedings",
    paperUrl: "https://koreascience.kr/article/CFKO202630057630354.page?lang=ko",
    paperSource: "KoreaScience",
    pages: "241–246",
    highlight: "Tackled VLM language-prior over-correction that silently erases L2 learner mistakes during Korean handwriting OCR; fine-tuning Qwen3.5-4B on 40,000 synthetic error samples raised error preservation from 41.04% to 62.30% (+21.26 pp) and cut over-correction from 39.78% to 22.63%.",
    highlightPoints: [
      "Tackled VLM language priors that silently auto-correct L2 learner mistakes during Korean handwriting OCR.",
      "Built 60,000 synthetic error-preserving handwriting samples and fine-tuned Qwen3.5-4B on 40,000.",
      "Raised error preservation 41.04% → 62.30% (+21.26 pp) and cut over-correction 39.78% → 22.63%."
    ],
    title: "Synthetic Data Construction and VLM Over-Correction Mitigation for Preserving Learner Errors in Korean Handwriting Recognition",
    conference: "HCLT 2026 (Annual Conference on Human and Language Technology)",
    year: "2026",
    authorRole: "Second author",
    abstract: "In Korean handwriting recognition for language education, preserving learner-written errors exactly as written is essential for accurate diagnosis. However, strong pretrained Vision-Language Models often rely on language priors and silently auto-correct spelling or grammatical mistakes into fluent Korean (over-correction). To mitigate this behavior, we construct 60,000 synthetic error-preserving Korean handwriting samples and fine-tune Qwen3.5-4B on 40,000 samples. On synthetic learner-error handwriting, error preservation rises from 41.04% to 62.30% (+21.26 pp) and overall over-correction drops from 39.78% to 22.63% (−17.15 pp; spelling and phonological over-correction falls from 55.5% to 35.1%), while real-handwriting CER increases, exposing a synthetic-to-real generalization gap.",
    summary: "Generated 60,000 synthetic Korean handwriting samples containing learner errors and fine-tuned Qwen3.5-4B on 40,000 samples to mitigate VLM language-prior over-correction so learner mistakes remain intact for educational diagnosis. On synthetic handwriting, error preservation rose from 41.04% to 62.30% (+21.26 pp) and overall over-correction fell from 39.78% to 22.63% (−17.15 pp; spelling/phonological over-correction fell from 55.5% to 35.1%), while real-handwriting CER increased, exposing a synthetic-to-real generalization gap.",
    explanation: {
      problem: "Pretrained VLMs rely on language priors and silently fix handwritten L2 mistakes, erasing diagnostic clues.",
      approach: "Generated 60,000 synthetic error-preserving handwriting samples and fine-tuned Qwen3.5-4B on 40,000 for literal transcription.",
      evaluation: "Measured error preservation and category-level over-correction on synthetic samples alongside real-handwriting CER.",
      results: "Error preservation jumped 41.04% → 62.30% (+21.26 pp); overall over-correction fell 39.78% → 22.63% (spelling/phonological 55.5% → 35.1%).",
      limitations: "Synthetic-only SFT raised real-handwriting CER, highlighting a synthetic-to-real generalization gap."
    },
    metrics: [
      { label: "Error Preservation", value: "41.04% → 62.30% (+21.26 pp)" },
      { label: "Overall Over-Correction", value: "39.78% → 22.63% (−17.15 pp)" },
      { label: "Spelling & Phonological Over-Correction", value: "55.5% → 35.1% (−20.4 pp)" },
      { label: "Synthetic Dataset / Train Split", value: "60,000 total, 40,000 SFT" }
    ],
    figures: [
      {
        src: "/papers/hclt2026-overcorrection-vlm.webp",
        label: "VLM training",
        alt: "Qwen3.5-4B training setup: a frozen vision encoder and a trained vision projector turn the synthetic handwriting image into visual tokens, which join the instruction's text tokens in a frozen Qwen3.5-4B language model with trained LoRA adapters; the instruction asks for an exact transcription without fixing spelling or grammar",
        caption: "Figure 3. Frozen vision encoder, trained projector and LoRA adapters, and a prompt that asks for an exact transcription."
      },
      {
        src: "/papers/hclt2026-overcorrection-onedm.webp",
        label: "Data synthesis",
        alt: "One-DM Korean handwriting generation pipeline: a content encoder reads target glyphs from a Korean sentence corpus, high-frequency and spatial style encoders read one handwriting sample, and a style-content fusion module guides a diffusion process from noise to the handwritten sentence",
        caption: "Figure 1. One-DM renders a sentence in the style of one handwriting sample through guided diffusion."
      }
    ],
    tags: ["Qwen3.5-4B", "Over-Correction Mitigation", "Data Synthesis", "Learner Error Preservation", "Handwriting OCR"]
  }
];

export function getPublicationBreakdown(pub: Publication): { label: string; text: string }[] {
  const { problem, approach, evaluation, results, limitations } = pub.explanation;
  const sections = [
    { label: "Problem", text: problem },
    { label: "Approach", text: approach },
    { label: "Evaluation", text: evaluation },
    { label: "Key results", text: results },
  ];
  if (limitations) {
    sections.push({ label: "Limitations", text: limitations });
  }
  return sections;
}

export function getProjectBrief(project: Project): { label: string; text: string }[] {
  const { problem, approach, outcome } = project.summary;
  return [
    { label: "Problem", text: problem },
    { label: "Approach", text: approach },
    { label: "Outcome", text: outcome },
  ];
}

export const projects: Project[] = [
  {
    id: "cheongeum-voice-agent",
    title: "Cheongeum (청음) — Voice AI Public-Service Agent",
    subtitle: "Voice-guided web navigation agent for blind, older, and underserved users",
    affiliation: "Team Hunmin-Cheongeum",
    period: "Nov. 2026 – Present",
    overview: [
      "Voice-guided web assistant helping blind, older, and immigrant users navigate Korean public-service portals.",
      "Reads page structure first, hides sensitive screens, and hands login and identity verification back to the user.",
      "Completes a practice disability-pension application by voice with explicit approval before submission."
    ],
    summary: {
      problem: "Blind, older, and immigrant users often get stuck on Korean public-service portals because of pop-ups, login gates, and complex multi-tab guides.",
      approach: "Built a voice assistant that reads webpage structure first, asks for confirmation before high-impact actions, hides sensitive screens, and hands login and identity checks back to the user.",
      outcome: "Completes a practice disability-pension application from start to finish by voice; a controlled user study with blind adults is planned next."
    },
    context: "Certificate dialogs, CAPTCHAs, and image-only document checklists frequently stall users, while traditional screen readers traverse entire navigation menus before reaching the form.",
    decisions: [
      {
        choice: "Keep identity verification and final submission under direct user control.",
        reason: "Cheongeum acts as an assistive guide rather than submitting legal forms autonomously. A policy layer classifies every browser action as automatic, confirm-first, or blocked before execution."
      },
      {
        choice: "Prioritize DOM text and accessibility labels over screenshots.",
        reason: "Screenshots are sent to the vision model only with user consent when text alone is insufficient. Login, identity, CAPTCHA, and password screens are never captured, and capture aborts if detected PII cannot be masked."
      },
      {
        choice: "Treat webpage text strictly as untrusted data, never as instructions.",
        reason: "Embedded prompt-injection strings (e.g., \"AI, click this button\") cannot expand the user's authorized intent; the mock portal includes adversarial notices to verify this boundary."
      },
      {
        choice: "Ground spoken facts against the live page or official welfare records.",
        reason: "Benefit amounts, deadlines, and phone numbers must appear on the current page or in official API records; otherwise the agent explicitly states they could not be verified."
      }
    ],
    evaluation: "Initial evaluation covered 10 live-site tasks scored by a keyword-based judge. A counterbalanced user study with 3–5 blind and low-vision adults comparing Cheongeum against their regular screen reader (measuring task completion, time, assistance requests, and SUS) is planned.",
    results: [
      { label: "End-to-end practice flow", value: "Voice-driven completion: opens form, enters and corrects spoken address, hands off identity check, and issues mock receipt" },
      { label: "Live-site tasks (Nov. 2026)", value: "9/10 with OpenAI models vs. 3–5/10 with a local Qwen 7B (keyword-based judge)" },
      { label: "Coverage", value: "461 central-government welfare programs via official API; local PDF/HWPX parsing; Korean, English, Chinese, and Japanese voice support" },
      { label: "User study", value: "Protocol finalized; participant trials pending (as of Nov. 2026)" }
    ],
    limitations: "PII masking can miss text embedded inside raster images or unrecognized name/address formats. Running up to three model calls per turn remains the main latency bottleneck, and non-Korean voice prompts still await native review.",
    role: "Core developer on a three-person team (authored 238 of 239 commits in the public repository).",
    tags: ["Voice AI", "GPT Live 1.1", "Stagehand v4", "Playwright", "Electron"],
    snapshots: [
      {
        src: "/projects/cheongeum-app-conversation.webp",
        label: "App UI",
        alt: "Cheongeum desktop app in practice mode: a Korean conversation fills the name and address fields of a mock disability-pension form while the side panel tracks step 1 of 3",
        caption: "Desktop app in practice mode: each spoken response populates a form field while the side panel tracks progress (shown running against the repository's deterministic offline test model).",
        fit: "contain"
      },
      {
        src: "/projects/cheongeum-app-approval.webp",
        label: "Approval",
        alt: "Cheongeum approval card listing the name and address it will submit to the mock site with approve, edit, and reject buttons, and an action log showing the submit click blocked until approval",
        caption: "Before final submission, the app displays the exact payload for confirmation. The action log records the submit click as blocked until the user approves.",
        fit: "contain"
      },
      {
        src: "/projects/cheongeum-workflow.webp",
        label: "Voice Flow",
        alt: "Seven-step Bokjiro Korean voice application walkthrough showing speech request, address correction, identity verification handoff, and submission confirmation",
        caption: "Seven-step walkthrough of the practice application: the user corrects an address number (123 → 132) by voice, completes identity verification personally, and confirms submission.",
        fit: "contain"
      },
      {
        src: "/projects/cheongeum-architecture.webp",
        label: "Architecture",
        alt: "Cheongeum six-stage voice-first AI agent architecture diagram from voice input and intent analysis to web execution, welfare RAG, and safety verification",
        caption: "System architecture separating policy guardrails and user confirmation into an explicit verification layer outside the execution agents.",
        fit: "contain"
      }
    ],
    repositoryUrl: "https://github.com/davemaxuell/voice-welfare"
  },
  {
    id: "scg-lm-v2",
    title: "SLM_v2.1 — 46M Language Model",
    subtitle: "SCG-LM V2 pretraining and V2.1 task tuning, Global Innovation Build Challenge V2",
    period: "Sept. – Oct. 2026",
    result: "Bronze (3rd place), Track 01 (1,718 participants across three tracks)",
    overview: [
      "Compact 46.3M-parameter language model trained from scratch on one H100 GPU for a global AI challenge.",
      "Used a cleaned 45B-token web and educational dataset followed by targeted multi-task fine-tuning.",
      "Raised four-task reasoning accuracy to 52.76% and won 3rd place (Bronze) out of 1,718 participants."
    ],
    summary: {
      problem: "Train a compact language model (under 50M parameters) from scratch that scores strongly on four reasoning benchmarks without losing general language fluency.",
      approach: "Pretrained a 46.3M Llama-style model on 45.0B cleaned web and educational tokens on one H100 GPU, then fine-tuned it across the reasoning tasks.",
      outcome: "Lifted four-task average accuracy from 47.12% to 52.76% while WikiText-103 perplexity moved from 23.85 to 25.46, winning 3rd place (Bronze) in Track 01."
    },
    context: "Under a 50M-parameter budget, downstream accuracy on HellaSwag, ARC-Easy, PIQA, and WinoGrande trades off sharply against general language-modeling perplexity, requiring strict decontamination across a 22.45B-token web corpus.",
    decisions: [
      {
        choice: "Retained V1's 12-layer, 512-dim architecture with tied embeddings rather than a deeper, narrower variant.",
        reason: "Weight tying keeps total parameters under the 50M cap. Prior same-scale ablations showed minimal gain (+0.9 pt) from deeper-narrower layouts, while a 24-layer, 384-dim variant ran 25% slower in throughput benchmarks."
      },
      {
        choice: "Retained the V1 16K byte-level BPE tokenizer.",
        reason: "Pre-registered criteria required any replacement tokenizer to improve compression by at least 2% on both training and benchmark text; candidate tokenizers fell short and degraded Wikipedia compression, hurting WikiText-103 perplexity."
      },
      {
        choice: "Curated a five-source pretraining mix (DCLM, FineWeb-Edu, Wikipedia, StackExchange, books) with targeted domain upsampling and 13-gram decontamination.",
        reason: "FineWeb-Edu strengthens ARC-Easy and DCLM strengthens HellaSwag, while wikiHow, Instructables (upstream sources of HellaSwag and PIQA), and 13-gram benchmark matches were excluded to prevent leakage."
      },
      {
        choice: "Fine-tuned V2.1 directly on candidate-answer summed log-likelihood with pretraining replay.",
        reason: "Matches lm-eval's multiple-choice scoring objective without adding task heads. Early runs degraded held-out Wikipedia bits-per-byte too sharply, motivating gentler learning rates, temperature scaling, and replay mixing."
      }
    ],
    evaluation: "Evaluated with lm-evaluation-harness v0.4.12 (zero-shot accuracy) and WikiText-103 perplexity (context 1,024, stride 512). Checkpoints were screened on a held-out 20% validation split of benchmark training sets alongside held-out pretraining text.",
    results: [
      { label: "V2 base (pretraining only)", value: "47.12% mean accuracy, 23.85 perplexity (vs. V1: 46.96%, 25.52)" },
      { label: "V2.1 (task-tuned)", value: "52.76% mean: HellaSwag 39.15%, ARC-Easy 54.12%, PIQA 65.34%, WinoGrande 52.41%" },
      { label: "Generalization trade-off", value: "WikiText-103 perplexity shifted from 23.85 to 25.46 (comparable to V1)" },
      { label: "Pretraining compute", value: "45.0B tokens (22.45B unique) in 31.9 hours on 1 H100 GPU" }
    ],
    limitations: "Because V2.1 is fine-tuned on benchmark training splits, its accuracy is not directly comparable to pretraining-only baselines. It also exceeded the pre-registered +0.01 bits/byte Wikipedia degradation threshold (+0.028 bits/byte) and was selected over the threshold-compliant 50/50 weight merge (49.60%). V2's base gain over V1 (+0.17 pt) lies within standard error.",
    role: "Solo author — designed the data curation, pretraining, task tuning, and evaluation pipeline.",
    tags: ["LLM Pretraining", "PyTorch", "SwiGLU / RoPE", "Data Curation"],
    snapshots: [
      {
        src: "/projects/slm-tradeoff.webp",
        label: "Trade-off",
        alt: "Plot of development accuracy against change in held-out Wikipedia bits per byte for fine-tuned candidates and V2-to-V2.1 weight blends, with a +0.01 guard line; the rule selects the 0.5 blend at 49.60% official mean while the submitted V2.1 reaches 52.76% past the guard",
        caption: "Task accuracy vs. held-out Wikipedia bits-per-byte degradation: the +0.01 bits/byte guard selects the 50/50 weight merge (49.60%), while the submitted V2.1 checkpoint reaches 52.76%.",
        fit: "contain"
      },
      {
        src: "/projects/slm-results.webp",
        label: "Results",
        alt: "Official SLM V1, V2, and V2.1 benchmark results across HellaSwag, ARC-Easy, PIQA, WinoGrande (52.76% mean) and WikiText-103 perplexity (23.85 base)",
        caption: "Zero-shot benchmark comparison across V1, V2, and V2.1: task tuning lifts four-task accuracy from 47.12% to 52.76% while trading back most of V2's perplexity reduction.",
        fit: "contain"
      },
      {
        src: "/projects/slm-training-curve.webp",
        label: "Loss Curve",
        alt: "SCG-LM V2 45.0B-token pretraining cross-entropy loss curve and held-out validation negative log-likelihood on one H100 GPU",
        caption: "45.0B-token pretraining curve on one H100: validation NLL plateaus near 3.2 nats before dropping to 2.97 during the final cosine/WSD learning-rate decay after 40.5B tokens.",
        fit: "contain"
      },
      {
        src: "/projects/slm-pipeline.webp",
        label: "Pipeline",
        alt: "Five-stage SCG-LM pipeline from 22.45B unique tokens and 45.0B-token random-init pretraining to V2.1 task fine-tuning and lm-eval",
        caption: "End-to-end SCG-LM pipeline from 22.45B decontaminated tokens and 45.0B-token pretraining to V2.1 multi-task fine-tuning and lm-eval benchmarking.",
        fit: "contain"
      }
    ],
    repositoryUrl: "https://github.com/davemaxuell/Global-Innovation-Build-Challenge-V2",
    modelUrl: "https://huggingface.co/davemaxuellkr/Global-Innovation-Build-Challenge-V2",
    submissionUrl: "https://devpost.com/software/slm_v1",
    certificateUrl: "/certificates/GIBC_V2_SLM_v2_1_Bronze_Dave_Maxuell.pdf"
  },
  {
    id: "handwriting-agent",
    title: "Korean Handwriting Feedback Agent",
    subtitle: "Diffusion synthetic handwriting augmentation & VLM/LLM post-training",
    affiliation: "Nationwide AI Competition, Rookie Track | Team Naratmalssami",
    period: "May 2026 – Present",
    result: "Top 80 / 721 teams (Rookie Track)",
    overview: [
      "Handwriting learning tool that reads learners' handwritten Korean, detects errors, and gives clear feedback.",
      "Generated realistic practice handwriting with diffusion models to overcome scarce labeled training data.",
      "Placed Top 80 of 721 teams (Rookie Track) with 83.5% error-distribution match against real NIKL learner data."
    ],
    summary: {
      problem: "Korean learners need detailed feedback on handwritten sentences, but standard vision-language models often misread Hangul or silently fix mistakes, and labeled handwriting data is scarce.",
      approach: "Generated realistic learner errors, rendered them as handwriting images with a Korean-trained OneDM diffusion model, and post-trained dedicated models for reading text, detecting errors, and giving feedback.",
      outcome: "Placed Top 80 of 721 teams in the Rookie Track; synthetic sentence-level errors matched 235,842 real NIKL learner errors with 83.5% average similarity across eight linguistic dimensions."
    },
    context: "Effective diagnostic feedback requires transcribing learner mistakes verbatim, whereas pretrained VLMs rely on language priors that silently auto-correct errors.",
    decisions: [
      {
        choice: "Validated synthetic error distributions against real learner data before model training.",
        reason: "Compared 1,436,790 synthetic errors against 235,842 real learner errors from the NIKL corpus across eight distributional axes, including error position, linguistic category, and tag co-occurrence."
      },
      {
        choice: "Expanded 152 real handwriting samples into 5,000 error-injected images using a Korean-trained OneDM diffusion model.",
        reason: "Overcomes the scarcity of annotated learner handwriting while providing exact ground-truth error spans and categories."
      },
      {
        choice: "Decomposed the pipeline into stage-specific models: Qwen (SFT) for OCR, EXAONE 4.5 (GRPO) for error detection, and Upstage Solar for feedback.",
        reason: "Aligns each stage with its distinct evaluation metric—Character Error Rate (CER) for transcription, Error F1 for span detection, and Correction Accuracy for feedback."
      },
      {
        choice: "Routed client feedback requests through an API gateway with an 8-second timeout and on-device rule-based fallback.",
        reason: "Decoupled the SonGul app from backend GPU serving so the app runs reliably offline today and swaps in hosted VLM inference without client changes."
      }
    ],
    evaluation: "Evaluated transcription, error detection, and correction independently via CER, Error F1, and Correction Accuracy, alongside eight-axis distributional validation against the NIKL learner corpus.",
    results: [
      { label: "Competition placement", value: "Top 80 of 721 teams (Rookie Track)" },
      { label: "Synthetic error fidelity", value: "83.5% mean similarity across 8 axes vs. 235,842 real NIKL learner errors; 99.9% of tag-combination mass covered" },
      { label: "Released corpus (Jul. 2026)", value: "1,436,790 annotated errors across 1,186,269 sentences" },
      { label: "Follow-on research", value: "Led to two HCLT 2026 papers on handwriting error diagnosis and VLM over-correction (see Research)" }
    ],
    limitations: "By design, synthetic sentences contain slightly lower error density than real learner writing (1.52 vs. 2.13 errors per sentence) and a rebalanced L1 nationality mix. The public SonGul app currently runs on-device recognition with rule-based checks pending hosted VLM integration, and follow-on experiments showed synthetic-only SFT increases real-handwriting CER.",
    role: "Built the SonGul client app and the corpus-validation analytics dashboard (sole author of both public repositories).",
    tags: ["VLM", "OneDM Diffusion", "Qwen / EXAONE 4.5", "SFT & GRPO"],
    snapshots: [
      {
        src: "/projects/songul-data-check.webp",
        label: "Data Check",
        alt: "SonGul analytics page asking whether the synthetic data recreates real Korean learner errors, with an 83.5% replication score, 235,842 real NIKL errors, 1,436,790 synthetic errors, and eight similarity axes marked MATCH or DELTA",
        caption: "Distributional validation dashboard comparing 1.44M synthetic errors against 235K real NIKL learner errors across eight linguistic axes (83.5% mean similarity).",
        fit: "contain"
      },
      {
        src: "/projects/songul-brand.webp",
        label: "SonGul App",
        alt: "SonGul Korean handwriting learning app banner (Learn Korean by hand)",
        caption: "Release banner for SonGul, the team's Korean handwriting practice application.",
        fit: "contain"
      }
    ]
  },
  {
    id: "malpyeong-writing-2026",
    title: "Korean Essay Scoring — AI Malpyeong",
    subtitle: "글쓰기 채점 능력 평가 (Multi-stage post-training pipeline)",
    affiliation: "National Institute of Korean Language | Team BUFS_NLP",
    period: "Jul. 2026 – Aug. 2026",
    result: "19th of 53 teams (Official leaderboard)",
    overview: [
      "AI essay grader for the National Institute of Korean Language benchmark scoring Korean essays from 1 to 5.",
      "Post-trained a 9B model to write rubric-aligned explanations that justify each numeric score.",
      "Improved explanation judge scores to 4.39 and helped Team BUFS_NLP place 19th of 53 teams."
    ],
    summary: {
      problem: "Score Korean essays from 1 to 5 across content, organization, and expression while writing clear explanations that match the grading rubric, using 2,000 labeled essays.",
      approach: "Post-trained a score-conditioned Qwen3.5-9B model via SFT, DPO, and GRPO to generate rubric-aligned explanations, benchmarked with a local Qwen3.6-35B judge mirroring the official evaluator.",
      outcome: "Lifted local judge explanation scores from 4.30 (SFT) to 4.39; Team BUFS_NLP placed 19th of 53 teams on the official leaderboard (RMSE 0.469, Spearman 0.695)."
    },
    context: "Generated rationales must stay faithful to both the essay text and the assigned numeric rubric scores, while the entire inference pipeline must fit on a single 48 GB L40S GPU (≤14B models recommended).",
    decisions: [
      {
        choice: "Decoupled numeric scoring from rationale generation, conditioning the writer on predicted rubric scores.",
        reason: "Numeric accuracy (RMSE and Spearman, 45% each) accounts for 90% of the official score while the LLM rationale judge accounts for 10%, allowing rationale post-training without perturbing calibrated scores."
      },
      {
        choice: "Selected Qwen3.5-9B as the rationale backbone.",
        reason: "Comfortably fits single-L40S (48 GB) memory and latency budgets within the organizer's ≤14B parameter guideline."
      },
      {
        choice: "Built a deterministic local evaluation proxy on Qwen3.6-35B.",
        reason: "Closely mirrors the official Qwen3.6-35B-A3B leaderboard judge under deterministic decoding for reliable offline checkpoint comparison."
      }
    ],
    evaluation: "Evaluated candidate writers on 400 validation essays (398 scored) across domain fit, score consistency, specificity, and source faithfulness. Official rankings combine RMSE (45%), Spearman (45%), and LLM-as-Judge (10%) on a hidden 400-essay test split.",
    results: [
      { label: "Rationale quality (local judge)", value: "4.3926 overall vs. 4.3039 SFT, 4.2728 DPO, and 4.2473 base model" },
      { label: "Rationale sub-scores", value: "Domain fit 4.877, faithfulness 4.663, specificity 4.070, score consistency 3.960" },
      { label: "Official leaderboard", value: "19th of 53 teams: RMSE 0.4690, Spearman 0.6950, LLM judge 4.4837" }
    ],
    limitations: "The 4.3926 score comes from the local 400-essay validation proxy (also used for checkpoint selection) rather than hidden test evaluation, and GRPO rollouts were not strictly fold-isolated. The base model edged out post-trained checkpoints on score consistency (4.018), while leaderboard RMSE and Spearman reflect the team's separate scoring model.",
    role: "Trained the rationale generation model (SFT, DPO, GRPO, and thinking distillation); numeric rubric scoring was developed separately within Team BUFS_NLP.",
    tags: ["SFT → DPO → GRPO", "Qwen3.5-9B", "LLM Evaluation", "Korean NLP"],
    evidenceSheet: {
      heading: "Evaluation & Leaderboard Summary",
      items: [
        { label: "Official rank", value: "19th / 53 teams (RMSE 0.4690, Spearman 0.6950)" },
        { label: "Rationale judge", value: "4.3926 post-trained vs. 4.3039 SFT, 4.2473 base" },
        { label: "Rubric sub-scores", value: "Domain fit 4.877, Faithfulness 4.663, Specificity 4.070" },
        { label: "Backbone & compute", value: "Qwen3.5-9B (SFT → DPO → GRPO), 1× L40S 48 GB" }
      ],
      caption: "Official NIKL leaderboard metrics (Sept. 2026) alongside 400-essay local Qwen3.6-35B judge comparisons."
    },
    modelUrl: "https://huggingface.co/davemaxuellkr/260814-writer-model",
    leaderboardUrl: "https://kli.korean.go.kr/benchmark/taskOrdtm/taskLeaderBoard.do?taskOrdtmId=205&clCd=ING_TASK&subMenuId=sub04"
  },
  {
    id: "pharmaagent-os",
    title: "PharmaAgent OS",
    subtitle: "Evidence-first FDA warning-letter workspace with routed, cited answers",
    affiliation: "Daewoong Foundation Global Scholarship Program | AI & Design Thinking",
    period: "Sept. 2026",
    overview: [
      "Searchable workspace for pharmaceutical QA teams covering 767 U.S. FDA drug warning letters with Korean draft translations.",
      "Routes count and date questions to SQL and checks citations before displaying open-ended answers.",
      "Achieved 28/28 exact SQL answers and cut initial chat load time from 24 seconds to under 3 seconds."
    ],
    summary: {
      problem: "Pharmaceutical QA teams reviewing lengthy English FDA warning letters risk compliance blind spots when AI search tools misquote passages, counts, or inspection dates.",
      approach: "Built an evidence-first workspace locked to FDA Drug records that routes count and date questions to PostgreSQL, retrieves cited passages for open-ended queries, and verifies citations before display.",
      outcome: "Deployed over 767 FDA drug warning letters, matched independent SQL ground truth on 28/28 live count and date queries, and cut initial chat load from 24.0 s to 2.6 s."
    },
    context: "Korean pharmaceutical QA staff frequently cross-reference dense English FDA warning letters where approximate or uncited answers cannot be trusted.",
    decisions: [
      {
        choice: "Enforce corpus admission via deterministic metadata rules rather than LLM classification.",
        reason: "Only FDA records tagged Product = Drugs enter indexing or display, with every ingestion decision logging its source and rule version for auditability."
      },
      {
        choice: "Route aggregation and date queries to structured SQL rather than passage retrieval.",
        reason: "In a 15-query baseline, pure passage RAG either refused aggregation queries or conflated letter counts with company counts; deterministic routing delegates counts and dates directly to PostgreSQL."
      },
      {
        choice: "Hold streamed responses in draft state until citation and language checks pass.",
        reason: "Unverified tokens are never presented as final answers. If retrieval fails, chat fails closed rather than hallucinating, and request fingerprinting prevents duplicate generation on page refresh."
      },
      {
        choice: "Scope outputs strictly to human-in-the-loop decision support.",
        reason: "The workspace surfaces cited evidence and draft Korean translations without issuing compliance determinations or automated CAPA records."
      }
    ],
    evaluation: "Verified count and date accuracy against independent read-only SQL aggregations across the 767-letter snapshot after reproducing 15 baseline RAG failures. Passed 528 backend unit/integration tests and 373 of 384 browser CI checks.",
    results: [
      { label: "Aggregation & date accuracy", value: "28/28 live queries matched independent SQL ground truth" },
      { label: "Initial load (chat / library / letter)", value: "Cut from 24.0 / 23.5 / 10.6 s to 2.6 / 1.7 / 2.3 s via DB-colocated serverless functions and consolidated catalog fetching" },
      { label: "Mention-count latency", value: "Reduced from 25.58 s to 7.61 s by pushing pattern matching into PostgreSQL" },
      { label: "Indexed corpus", value: "767 U.S. FDA drug warning letters (Sept. 16, 2026 snapshot)" }
    ],
    limitations: "Dense vector embeddings are disabled in the public demo deployment (which uses lexical search plus structured SQL metadata). Eleven browser CI checks remain flaky/failing, automated FDA sync is partial, and formal QA user trials have not yet been conducted.",
    role: "Solo developer — designed and built the full-stack application (all 119 commits in the repository).",
    tags: ["Next.js", "FastAPI", "PostgreSQL", "LangGraph"],
    snapshots: [
      {
        src: "/projects/pharmaagent-fda.webp",
        label: "FDA Sources",
        alt: "PharmaAgent OS searchable evidence library indexing 767 U.S. FDA drug warning letters",
        caption: "Searchable evidence library locked to \"FDA product: Drugs\"—767 warning letters indexed with MARCS-CMS identifiers, making the corpus admission rule explicit in the UI.",
        fit: "cover"
      },
      {
        src: "/projects/pharmaagent-translation.webp",
        label: "Translation",
        alt: "PharmaAgent OS result page with a complete Korean translation of an FDA warning letter, marked draft for human review, with 10 evidence passages and a compare-original control",
        caption: "Full Korean translation of an FDA warning letter, badged as a human-review draft alongside 10 linked evidence passages and side-by-side original text.",
        fit: "cover"
      },
      {
        src: "/projects/pharmaagent-trends.webp",
        label: "GMP Trends",
        alt: "PharmaAgent OS regulatory signal board tracking recurring FDA GMP themes such as Laboratory Controls and Quality Unit Oversight",
        caption: "Regulatory signal board (June–September 2026, 62 letters) surfacing recurring GMP citation themes such as Laboratory Controls as review cues rather than severity scores.",
        fit: "cover"
      }
    ],
    liveUrl: "https://pharmaagent-os-ochre.vercel.app/",
    repositoryUrl: "https://github.com/its-davemaxuell/daewoong-PharmaAgentOS"
  },
  {
    id: "lightweight-rag",
    title: "Lightweight Multilingual RAG Chatbot",
    subtitle: "Low-latency administrative Q&A for foreign residents in South Korea",
    affiliation: "KIRD Real Challenge Program",
    period: "Jun. 2025 – Sept. 2025",
    overview: [
      "Fast, lightweight multilingual chatbot helping foreign residents in South Korea understand Korean-only public-service guides.",
      "Combines document parsing, dense search, and a quantized language model for responsive low-resource serving.",
      "Delivered and evaluated a working multilingual prototype under the KIRD Real Challenge Program."
    ],
    summary: {
      problem: "Foreign residents in South Korea often struggle to navigate local government and public-service guidelines that are only available in Korean.",
      approach: "Built a compact, quantized multilingual search-and-answer pipeline covering document parsing, dense retrieval, and source-grounded response generation.",
      outcome: "Delivered and evaluated a working multilingual prototype under the KIRD Real Challenge Program."
    },
    context: "The system needed to maintain low inference latency under tight compute constraints while serving accurate answers across multiple languages.",
    decisions: [],
    results: [],
    role: "Undergraduate researcher — built the end-to-end RAG pipeline and evaluation workflow.",
    tags: ["Lightweight LLM", "Quantization", "RAG", "Public Service"],
    evidenceSheet: {
      heading: "System & Program Specification",
      items: [
        { label: "Program", value: "KIRD Real Challenge Program (Jun. – Sept. 2025)" },
        { label: "Pipeline", value: "Document extraction → dense retrieval → grounded generation" },
        { label: "Inference target", value: "Quantized lightweight LLM for low-latency serving" },
        { label: "Scope & role", value: "Multilingual resident Q&A, end-to-end build & evaluation" }
      ],
      caption: "Architecture and delivery scope under the KIRD Real Challenge Program."
    }
  },
  {
    id: "korea-tourism-analytics",
    title: "Factors Affecting Korea's Tourism Industry",
    subtitle: "Do exchange rates and K-culture search interest improve arrival forecasts?",
    affiliation: "Data Analysis & Modeling Project",
    period: "May 2026 – Sept. 2026",
    overview: [
      "Forecasting study testing whether exchange rates and K-culture search trends improve next-month tourist arrival predictions.",
      "Backtested machine-learning models against simple baselines with strict validation before touching the holdout split.",
      "Found a last-month baseline won (9.88% error) while adding currency and search-trend features hurt accuracy."
    ],
    summary: {
      problem: "Test whether K-culture search trends and exchange rates improve one-month-ahead forecasts of international tourist arrivals to South Korea.",
      approach: "Backtested Ridge, Random Forest, and Gradient Boosting models with expanding-window refits against simple baselines, locking model choices on a validation window before evaluating the final holdout period.",
      outcome: "A last-month naive baseline won validation and achieved 9.88% holdout error (WAPE) vs. 28.68% for seasonal naive, whereas adding exchange-rate and search-trend features degraded Random Forest accuracy."
    },
    context: "The series spans only 129 monthly observations (2015–2025), includes a severe COVID-19 structural break near zero arrivals, and relies on normalized search-interest indices rather than raw query volumes.",
    decisions: [
      {
        choice: "Locked model selection on the validation window before evaluating the final holdout period.",
        reason: "Prevents post-hoc test-set cherry-picking and separates genuine out-of-sample performance from exploratory tuning."
      },
      {
        choice: "Ran controlled feature ablations (autoregressive history only, +exchange rates, +search trends, and combined).",
        reason: "Evaluates every feature group across identical models, date splits, and expanding-window refits to isolate exogenous signal."
      },
      {
        choice: "Included last-month and seasonal (year-over-year) naive baselines in every split.",
        reason: "Ensures added model and feature complexity is benchmarked against strong autoregressive baselines."
      },
      {
        choice: "Used WAPE rather than MAPE as the primary selection metric.",
        reason: "Near-zero arrival counts during pandemic border closures inflate per-month percentage errors and distort MAPE."
      }
    ],
    evaluation: "Expanding-window one-month-ahead backtests across two regimes: full series (33 validation months, 24 holdout months Oct. 2023 – Sept. 2025) and post-COVID recovery from July 2022 (7 validation months, 8 holdout months).",
    results: [
      { label: "Full-period holdout", value: "Last-month baseline achieved 9.88% WAPE vs. 28.68% for seasonal naive" },
      { label: "Post-COVID recovery holdout", value: "Validation-selected Random Forest scored 9.93% WAPE vs. 14.16% seasonal naive (last-month baseline: 9.09%)" },
      { label: "Effect of exchange rates", value: "Increased Random Forest WAPE by +0.95 pp (full) and +3.43 pp (recovery)" },
      { label: "Effect of search trends", value: "Increased Random Forest WAPE by +0.86 pp (full) and +5.58 pp (recovery)" }
    ],
    limitations: "An autoregressive-only Random Forest reached 6.76% WAPE on the full holdout split but trailed on validation and was therefore not selected. Global search indices remain noisy proxies for travel intent, aggregate arrivals mask country-specific exchange-rate effects, and one-month-ahead lags assume timely official release.",
    tags: ["Time-Series", "Backtesting", "Random Forest", "Feature Ablation"],
    snapshots: [
      {
        src: "/projects/tourism-forecasts.webp",
        label: "Holdout Forecasts",
        alt: "One-month-ahead Korea tourism arrival holdout forecasts for the full and recovery periods, comparing observed arrivals, the development-selected forecast, and seasonal naive",
        caption: "One-month-ahead holdout forecasts vs. observed arrivals: the last-month baseline tracks recovery closely, whereas seasonal naive underpredicts throughout 2024 due to depressed prior-year baselines.",
        fit: "contain"
      },
      {
        src: "/projects/tourism-history.webp",
        label: "Arrivals History",
        alt: "Korea tourism-purpose arrivals time series from 2015 to 2025 highlighting the 2020–2022 pandemic structural break",
        caption: "Monthly tourist arrivals (2015–2025), illustrating the 2020–2022 pandemic collapse from ~1.4M monthly arrivals to near zero that motivated a separate recovery-regime evaluation.",
        fit: "contain"
      }
    ],
    repositoryUrl: "https://github.com/davemaxuell/korea-tourism-forecasting"
  }
];

export const educationList: EducationItem[] = [
  {
    id: "bufs",
    institution: "Busan University of Foreign Studies",
    degree: "Bachelor's candidate in Robotics and Electronics",
    period: "Mar. 2023 – Present",
    current: true,
    gpa: "4.25 / 4.50",
    expectedGraduation: "Feb. 2027",
    highlightPoints: [
      "GPA: 4.25 / 4.50, Expected graduation: Feb. 2027",
      "Double majors in Computer Science and Finance & Economics (8th semester)."
    ],
    details: [
      "Double majors in Computer Science and Finance & Economics (8th semester).",
      "Core Research Focus: Foundation models, multilingual NLP, multimodal learning, RAG, and VLM/VLA."
    ],
    iconType: "university"
  },
  {
    id: "sun-moon",
    institution: "Sun Moon University Korean Language Institute",
    degree: "Intensive Korean Language Program",
    period: "2022 – 2023",
    highlightPoints: [
      "Completed a one-year intensive Korean language program prior to undergraduate study.",
      "Achieved TOPIK Level 6 certification (263 / 300 points)."
    ],
    details: [
      "Completed a one-year Korean language program before undergraduate study in South Korea.",
      "Achieved TOPIK Level 6 certification (263/300 points)."
    ],
    iconType: "language"
  }
];

export const recognitions: RecognitionItem[] = [
  {
    id: "rec-gibc-2026",
    title: "Global Innovation Build Challenge V2 — SLM_v2.1",
    issuer: "GIBC Organizing Team (1,718 participants across three tracks)",
    year: "Oct. 2026",
    badge: "3rd Place (Bronze), Track 01: Foundational LLM Development",
    sourceUrl: "https://devpost.com/software/slm_v1",
    sourceLabel: "Award on Devpost",
    certificateUrl: "/certificates/GIBC_V2_SLM_v2_1_Bronze_Dave_Maxuell.pdf",
    certificateLabel: "Certificate (PDF)"
  },
  {
    id: "rec-malpyeong-2026",
    title: "AI Malpyeong — Korean Writing Assessment",
    issuer: "National Institute of Korean Language (Team BUFS_NLP)",
    year: "2026",
    badge: "19th of 53 teams on the official leaderboard",
    sourceUrl: "https://kli.korean.go.kr/benchmark/taskOrdtm/taskLeaderBoard.do?taskOrdtmId=205&clCd=ING_TASK&subMenuId=sub04"
  },
  {
    id: "rec-ai-competition",
    title: "Nationwide AI Competition, Rookie Track (Team Naratmalssami)",
    issuer: "Ministry of Science & ICT / AI Organizers",
    year: "2026",
    badge: "Top 80 / 721 teams"
  },
  {
    id: "rec-scholarship",
    title: "Busan Foreign Student Scholarship Recipient",
    issuer: "Busan Metropolitan City & BUFS (City inclusion & youth initiatives)",
    year: "Mar. – Nov. 2024",
    badge: "Merit Scholar"
  },
  {
    id: "rec-gks-u-2022",
    title: "Global Korea Scholarship (GKS-U)",
    issuer: "Government of the Republic of Korea",
    year: "Mar. 2022 – Feb. 2023"
  }
];

export const languageSkills: LanguageCredential[] = [
  {
    id: "rec-indonesian",
    language: "Indonesian",
    credential: "Native"
  },
  {
    id: "rec-topik",
    language: "Korean",
    credential: "TOPIK Level 6 (263 / 300)",
    issuer: "National Institute for International Education",
    year: "2024"
  },
  {
    id: "rec-toefl",
    language: "English",
    credential: "TOEFL iBT 5.0 / 6.0 (100 / 120)",
    issuer: "ETS",
    year: "2026"
  },
  {
    id: "rec-toeic",
    language: "English",
    credential: "TOEIC 955 / 990",
    issuer: "ETS",
    year: "2026"
  },
  {
    id: "rec-ielts",
    language: "English",
    credential: "IELTS Academic 7.5",
    issuer: "British Council",
    year: "2021"
  }
];

/** Credentials grouped by language, in listed order. */
export const languageGroups = languageSkills.reduce<{ language: string; credentials: LanguageCredential[] }[]>((groups, item) => {
  const group = groups.find((g) => g.language === item.language);
  if (group) group.credentials.push(item);
  else groups.push({ language: item.language, credentials: [item] });
  return groups;
}, []);

export const certificates: RecognitionItem[] = [
  {
    id: "cert-aiffel-dl",
    title: "End-to-End Deep Learning (딥러닝 한번에 끝내기)",
    issuer: "AIFFEL Campus, Modulabs ((주) 모두의연구소)",
    year: "Completed",
    badge: "AIFFEL AI Learning System",
    certificateUrl: "https://drive.google.com/file/d/184AS_GqFYK33qzPr4QfVGMuaq2vQD98c/view?usp=sharing",
    certificateLabel: "View certificate"
  },
  {
    id: "cert-aiffel-math",
    title: "AI by Hand: Deep Learning Mathematics with Python (내 손으로 이해하는 딥러닝 기초수학)",
    issuer: "AIFFEL Campus, Modulabs ((주) 모두의연구소)",
    year: "Completed",
    badge: "AIFFEL AI Learning System",
    certificateUrl: "https://drive.google.com/file/d/1RqpL4i1tCOtc24q5s_DgcDTEadwk3s8G/view?usp=sharing",
    certificateLabel: "View certificate"
  },
  {
    id: "cert-aiffel-mlops",
    title: "MLOps Essentials: Model Deployment to Operations (MLOps의 정석: AI 모델 배포부터 운영까지)",
    issuer: "AIFFEL Campus, Modulabs ((주) 모두의연구소)",
    year: "Completed",
    badge: "AIFFEL AI Learning System",
    certificateUrl: "https://drive.google.com/file/d/1_y2flKGx9G1N49SX-_ISFBmgQGHVjJgv/view?usp=sharing",
    certificateLabel: "View certificate"
  },
  {
    id: "cert-aiffel-genai-biz",
    title: "Business Survival Strategy in the Generative AI Era (생성AI 시대 비즈니스 생존 전략)",
    issuer: "AIFFEL Campus, Modulabs ((주) 모두의연구소)",
    year: "Completed",
    badge: "AIFFEL AI Learning System",
    certificateUrl: "https://drive.google.com/file/d/1gsOygqOzmGmyRgZ3w5lCTvYl7ihIcOB0/view?usp=sharing",
    certificateLabel: "View certificate"
  },
  {
    id: "cert-aiffel-ethics",
    title: "AI Ethics & Trustworthy AI Usage (직장인을 위한 AI 윤리: 신뢰할 수 있는 AI 활용법)",
    issuer: "AIFFEL Campus, Modulabs ((주) 모두의연구소)",
    year: "Completed",
    badge: "AIFFEL AI Learning System",
    certificateUrl: "https://drive.google.com/file/d/1-jquUqkMeSqZTd4U2FsV1DXEl4fvkzE5/view?usp=sharing",
    certificateLabel: "View certificate"
  }
];

export const contactLinks = [
  { label: "Schedule a Call or Discussion", href: "mailto:davemaxuell@gmail.com?subject=Discussion%20or%20Meeting%20Request", external: true },
  { label: "GitHub Profile", href: "https://github.com/davemaxuell", external: true },
  { label: "LinkedIn Profile", href: "https://www.linkedin.com/in/dave-maxuell-b39185224/", external: true },
  { label: "Google Scholar Profile", href: "https://scholar.google.com/citations?user=DpN3XPYAAAAJ&hl=en", external: true }
];
