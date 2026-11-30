import { AboutPoint, Experience, LanguageCredential, Project, Publication, EducationItem, RecognitionItem, SkillCategory } from '../types';

const aboutPoints: AboutPoint[] = [
  {
    label: "Education",
    avatarContext: "education:bufs",
    details: [
      { term: "Degree", text: "Bachelor's candidate in Robotics & Electronics, BUFS" },
      { term: "Double majors", text: "Computer Science; Finance & Economics" },
      { term: "GPA", text: "4.25 / 4.50" },
      { term: "Graduation", text: "expected February 2027" }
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
      { term: "English", text: "TOEIC 955 · IELTS 7.5" }
    ]
  },
  {
    label: "Core Stack",
    avatarContext: "tech-stack",
    details: [
      { term: "Modeling", text: "Python, PyTorch, Hugging Face, CUDA" },
      { term: "Serving & agents", text: "vLLM, FastAPI, LangChain/LangGraph" },
      { term: "Retrieval stores", text: "Qdrant, PostgreSQL/pgvector" }
    ]
  },
  {
    label: "Understands",
    avatarContext: "skills",
    details: [
      { term: "Foundations", text: "Machine Learning, Deep Learning, Transformers (RoPE/SwiGLU)" },
      { term: "Training", text: "LM pretraining from scratch, SFT (LoRA/QLoRA, DAgger), preference & RL post-training (DPO, GRPO, PRM)" },
      { term: "Retrieval", text: "VLM & multi-vector document retrieval (ColQwen), hybrid RAG (BM25/BGE-M3, reranking)" },
      { term: "Evaluation", text: "RAGAS, LLM-as-a-Judge" },
      { term: "Agents", text: "tool-calling AI agents, inference serving" },
      { term: "Embodied AI", text: "VLA/VLN" }
    ]
  },
  {
    label: "Experimenting",
    avatarContext: "about",
    details: [
      { text: "Neural Architecture Search" },
      { text: "CFPO" },
      { text: "Decision Models" }
    ]
  },
  {
    label: "Interests",
    avatarContext: "about",
    details: [
      { text: "VLN" },
      { text: "Spatial Understanding" },
      { text: "Foundation Models for MLLMs" }
    ]
  }
];

export const personalInfo = {
  name: "Dave Maxuell",
  title: "Undergraduate Student",
  tagline: "AI research · LLM, VLM, VLA/VLN & Multimodal RAG",
  status: "Available for Research & Roles",
  location: "Busan, South Korea",
  email: "davemaxuell@gmail.com",
  phone: "(+82) 10-9728-0503",
  github: "https://github.com/davemaxuell",
  linkedin: "https://www.linkedin.com/in/dave-maxuell-b39185224/",
  scholar: "https://scholar.google.com/citations?user=DpN3XPYAAAAJ&hl=en",
  cvUrl: "https://docs.google.com/document/d/1fJ1FdzzXGrje7FAMMglRCvJLzkBgA7TI/edit#heading=h.fpj7oqtimrw9",
  aboutLead: "I'm a graduating undergraduate researcher at Busan University of Foreign Studies' Future Convergence Technology Research Institute (미래융합기술연구소), advised by Prof. Pum-Mo Ryu, where I broadly research Machine Learning, NLP, and transformer-based AI. In my final year, I also worked as a research intern at UNIST's Interactive Multimodal Machine Learning Lab, advised by Prof. Taehwan Kim, focusing on post-training and Vision-Language Navigation models. Throughout my undergrad, my work has spanned LLM pretraining and post-training, multimodal RAG, VLA/VLN, and production AI agents.",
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
      "English (TOEIC 955 / IELTS 7.5)",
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
    highlight: "Researched VLM document schema parsing and post-training (+14.6pt accuracy on 1 H100 GPU) and produced 3 HCLT and 1 KIISE papers (2 Excellent Paper Awards).",
    highlightPoints: [
      "Researched VLM document schema parsing and post-training (SFT, DPO, GRPO, TPO), lifting accuracy by +14.6pt on 1 H100 GPU.",
      "Produced 3 HCLT papers and 1 KIISE paper, earning 2 Excellent Paper Awards."
    ],
    iconType: "lab",
    points: [
      "Conducted research on multilingual RAG, multimodal document understanding, and Korean handwriting analysis using VLMs.",
      "Collaborated on a government research project on industrial receipt and document schema parsing: trained PaddleOCR-VL, Docling, ColPali, and ColQwen with SFT, experimented with DPO, GRPO, and TPO post-training (+14.6pt accuracy), and contributed to the reranking pipeline (1 H100 GPU).",
      "Produced 3 HCLT papers (including 1 Excellent Paper Award) and 1 KIISE Excellent Paper Award."
    ],
    tools: ["PaddleOCR-VL", "ColPali / ColQwen", "Docling", "SFT / DPO / GRPO / TPO", "Multilingual RAG"]
  },
  {
    id: "unist-intern",
    company: "UNIST, Interactive Multimodal Machine Learning Lab",
    role: "Research Intern (Prof. Taehwan Kim)",
    period: "Feb. 2026 – Present",
    current: true,
    department: "Industrial Blueprint VLM-RAG, Risk-Aware VLA & Continuous VLN Lead",
    highlight: "Led continuous VLN research (+8.2pt success rate on R2R-CE/RxR-CE, 3.3pt off SOTA), trained ColQwen VLM-RAG for HD KSOE blueprints, and researched risk-aware VLA backbones.",
    highlightPoints: [
      "Led continuous VLN research on R2R-CE/RxR-CE (+8.2pt success rate; within 3.3pt of SOTA).",
      "Trained ColQwen VLM-RAG with layout-aware chunking for HD KSOE industrial blueprints and CAD tech-packs.",
      "Researched risk-aware VLA backbones with SFT and GRPO on Qwen3.5-4B in NVIDIA Isaac Sim."
    ],
    iconType: "lab",
    points: [
      "Worked on HD Korea Shipbuilding & Offshore Engineering (HD KSOE) research on blueprint, product tech-pack, and CAD document understanding using VLM-based RAG; trained ColQwen with layout-aware hierarchical chunking and multi-vector embeddings (1 A6000 GPU).",
      "Conducted research on risk-aware VLM backbones for vision-language-action (VLA) systems using SFT and GRPO on Qwen3.5-4B for spatial reasoning, hazard awareness, and action feasibility, contributing to internal training datasets in NVIDIA Isaac Sim (1 A6000 GPU).",
      "Initiated continuous visual-language navigation (VLN) research on R2R-CE and RxR-CE in Matterport3D: trained Qwen3.5-4B on navigation frames using SFT + DAgger pre-training and experimented with GRPO and CFPO for frame retrieval and fallback, increasing task success rate by +8.2pt (within 3.3pt of current SOTA; 1 H100 GPU)."
    ],
    tools: ["ColQwen", "Qwen3.5-4B", "VLA / VLN (R2R-CE, RxR-CE)", "SFT + DAgger / GRPO / CFPO", "Isaac Sim", "Matterport3D"]
  },
  {
    id: "daewoong-pharma",
    company: "Daewoong Pharmaceutical, Osong Plant",
    role: "AI Application Intern",
    period: "Dec. 2025 – Mar. 2026",
    current: false,
    department: "QA Team · Solo On-Premise Regulatory AI Agent",
    highlight: "Solo-designed and deployed an on-premise Qwen3.6 27B + vLLM regulatory AI agent monitoring 22 GMP/FDA sites; reported 88% employee satisfaction.",
    highlightPoints: [
      "Solo-designed and deployed an on-premise Qwen3.6 27B + vLLM regulatory AI agent with structured tool calling.",
      "Automated GMP/FDA monitoring across 22 sites with internal SOP RAG; reported 88% employee satisfaction."
    ],
    iconType: "pharma",
    points: [
      "Built an automated local AI agent monitoring GMP requirements and FDA-related updates across 22 regulatory and pharmaceutical news websites, receiving a reported employee satisfaction rate of 88%.",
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
      { label: "Annotated Synthetic Corpus", value: "50,000 images · 77,813 errors" }
    ],
    figures: [
      {
        src: "/papers/hclt2026-prm-framework.webp",
        label: "Framework",
        alt: "Training framework from the paper: a handwriting image passes through OCR_ONLY transcription and REFERENCE_RESTORE stages to a shared stage-2 checkpoint, which branches into approach A answer-only SFT, approach B stepwise-verification SFT, and approach C process-reward post-training, all ending in a structured error diagnosis and corrected sentence",
        caption: "Figure 1 of the paper. One VLM first learns to transcribe the handwriting exactly and to restore the reference sentence. Three error-analysis approaches then branch from that shared checkpoint: answer-only SFT (A), stepwise-verification SFT (B), and process-reward post-training (C)."
      }
    ],
    tags: ["Qwen3-VL-4B/8B", "PRM + GRPO", "Stepwise Verification", "One-DM", "Korean Handwriting GEC"]
  },
  {
    id: "pub-kiise-2026",
    highlight: "Architected a five-stage multilingual multimodal RAG pipeline with Document Virtual Structure (DVS) and answer validation; outperformed the Hybrid RAG baseline on a five-language benchmark (353 pages, 500 QA pairs) by +10.46 pp Answer Correctness, +12.15 pp Relevance, and +11.65 pp Faithfulness.",
    highlightPoints: [
      "Built a 5-stage multilingual multimodal RAG pipeline with Document Virtual Structure (DVS) and answer validation.",
      "Created a 5-language benchmark (353 pages, 2,392 chunks, 500 QA with 50 unanswerable) plus DVS ablations.",
      "Beat Hybrid RAG by +10.46 pp Answer Correctness, +12.15 pp Relevance, and +11.65 pp Faithfulness."
    ],
    title: "Multilingual Multimodal RAG System for International Student Support",
    conference: "KIISE 2026 (Korea Institute of Information Scientists and Engineers)",
    year: "2026",
    authorRole: "First author",
    award: "Excellent Paper Award 🏆",
    abstract: "International students rely on dense, heterogeneous university handbooks and administrative regulations across multiple languages, where flat-chunk Hybrid RAG fragments hierarchical context and hallucinates on unsupported queries. We present a five-stage multilingual multimodal RAG system integrating document-adaptive indexing, Document Virtual Structure (DVS), dual-query hybrid retrieval, cross-encoder reranking, and answer validation. Evaluated on a five-language benchmark (353 pages, 2,392 chunks, 500 QA pairs including 50 unanswerable cases) alongside DVS component ablations, our system outperforms the Hybrid RAG baseline by +10.46 pp in Answer Correctness, +12.15 pp in Answer Relevance, and +11.65 pp in Faithfulness.",
    summary: "Developed a multilingual multimodal RAG system combining document-adaptive indexing, Document Virtual Structure (DVS), dual-query hybrid retrieval, cross-encoder reranking, and answer validation. Evaluated on a five-language benchmark covering 353 pages, 2,392 chunks, and 500 QA pairs (50 unanswerable), outperforming the Hybrid RAG baseline by +10.46 percentage points in Answer Correctness, +12.15 in Answer Relevance, and +11.65 in Faithfulness, alongside DVS component ablation studies.",
    explanation: {
      problem: "Flat-chunk Hybrid RAG fragments multilingual university handbooks and hallucinates on unsupported policy questions.",
      approach: "Combined document-adaptive indexing, Document Virtual Structure (DVS), dual-query retrieval, cross-encoder reranking, and answer validation.",
      evaluation: "Benchmarked across 5 languages (353 pages, 2,392 chunks, 500 QA including 50 unanswerable) with DVS ablations.",
      results: "Outperformed Hybrid RAG by +10.46 pp Correctness, +12.15 pp Relevance, and +11.65 pp Faithfulness (KIISE Excellent Paper)."
    },
    metrics: [
      { label: "Answer Correctness (vs. Hybrid RAG)", value: "+10.46 pp" },
      { label: "Answer Relevance (vs. Hybrid RAG)", value: "+12.15 pp" },
      { label: "Faithfulness (vs. Hybrid RAG)", value: "+11.65 pp" },
      { label: "5-Language Benchmark", value: "353 pages · 2,392 chunks · 500 QA (50 unanswerable)" }
    ],
    figures: [
      {
        src: "/papers/kiise2026-rag-retrieval.webp",
        label: "Retrieval",
        alt: "MDSAR retrieval pipeline: language detection selects dense and sparse weights for Korean, English, Vietnamese, Indonesian, and Uzbek; the query searches 2,392 chunks indexed with Document Virtual Structure; a cross-encoder reranks the top 50 to 5; DVS expansion grows them to 10 before generation",
        caption: "Figure 2 of the paper. The query's language sets the dense-to-sparse weighting, from 0.7:0.3 for Korean to 0.85:0.15 for Uzbek, and the original and Korean-translated queries search 2,392 chunks in parallel. A cross-encoder reranks the top 50 to 5, and Document Virtual Structure (DVS) expansion grows them to 10 before generation."
      },
      {
        src: "/papers/kiise2026-rag-indexing.webp",
        label: "Indexing",
        alt: "Document indexing pipeline: academic, visa, finance, and insurance PDFs go through PDF type detection, Docling item iteration, document-specific post-processing, chunking with header-preserving tables and Kiwi sentence splitting, and BGE-M3 hybrid embedding into a vector database",
        caption: "Figure 1 of the paper. Scanned and digital PDFs take different Docling paths, and a VLM turns complex tables and figures into chunks. Each document type gets its own clean-up before header-preserving chunking and BGE-M3 dense and sparse embedding."
      }
    ],
    tags: ["Multimodal RAG", "Document Virtual Structure (DVS)", "Dual-Query Hybrid Retrieval", "Cross-Encoder Reranking", "Ablation Study"]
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
      { label: "Multilingual Corpus", value: "6,000 dialogues · 3 languages (275 OOD)" },
      { label: "Llama 3.2-3B BERTScore", value: "0.91" },
      { label: "Llama 3.2-3B ChrF", value: "0.71" },
      { label: "Llama 3.2-3B LLM-as-Judge", value: "0.64" }
    ],
    figures: [
      {
        src: "/papers/hclt2025-dataset-workflow.webp",
        label: "Workflow",
        alt: "Research workflow: raw documents are cleaned, structured, and manually verified into structured data; a generation loop adds chunking and background, personas, QA generation, verification, and metadata to build the QA dataset, which fine-tunes Qwen3 and Llama backbones with LoRA rank 16 and 4-bit quantization before evaluation",
        caption: "Figure 1 of the paper. Source documents are cleaned, structured, and checked by hand. A generation loop then adds background, personas, question-answer generation, verification, and metadata, and the resulting dataset fine-tunes Qwen3 and Llama with LoRA (rank 16) and 4-bit quantization."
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
      { label: "Synthetic Dataset / Train Split", value: "60,000 total · 40,000 SFT" }
    ],
    figures: [
      {
        src: "/papers/hclt2026-overcorrection-onedm.webp",
        label: "Data synthesis",
        alt: "One-DM Korean handwriting generation pipeline: a content encoder reads target glyphs from a Korean sentence corpus, high-frequency and spatial style encoders read one handwriting sample, and a style-content fusion module guides a diffusion process from noise to the handwritten sentence",
        caption: "Figure 1 of the paper. One-DM writes a Korean sentence in the style of a single handwriting sample. Content and style encoders feed a fusion module, which guides the diffusion steps from noise to the finished handwriting image."
      },
      {
        src: "/papers/hclt2026-overcorrection-vlm.webp",
        label: "VLM training",
        alt: "Qwen3.5-4B training setup: a frozen vision encoder and a trained vision projector turn the synthetic handwriting image into visual tokens, which join the instruction's text tokens in a frozen Qwen3.5-4B language model with trained LoRA adapters; the instruction asks for an exact transcription without fixing spelling or grammar",
        caption: "Figure 3 of the paper. The vision encoder stays frozen while the projector and LoRA adapters train. The instruction tells the model to transcribe exactly what is written, without fixing spelling or grammar, so learner errors survive."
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
    subtitle: "Self-web-surfing voice AI assistant for digitally underprivileged users",
    affiliation: "Team Hunmin-Cheongeum",
    period: "Nov. 2026 – Present",
    summary: {
      problem: "Blind, older, and immigrant users get stuck on Korean public-service sites at pop-ups, logins, and tabbed guides.",
      approach: "A voice agent that reads page text first, asks before risky clicks, masks screenshots, and hands identity checks to the user.",
      outcome: "A practice disability-pension application runs end to end by voice. The user trial with blind adults is planned, not yet run."
    },
    context: "Certificate pop-ups, access blocks, captchas, and image-only document lists stop these users, and screen readers read every menu before they reach the content.",
    decisions: [
      {
        choice: "Keep identity checks and final submissions with the user.",
        reason: "Cheongeum is defined as an interpreter that helps people finish on their own, not an agent that applies for them. A policy check sorts every click into free, ask first, or refused before the agent acts."
      },
      {
        choice: "Read page text and accessibility labels before using screenshots.",
        reason: "A screenshot goes to the vision model only with consent and only when text is not enough. Login, identity, captcha, and password screens are never captured, and if detected personal data cannot be masked, no screenshot is taken."
      },
      {
        choice: "Treat page text as data, never as instructions.",
        reason: "A page that says \"AI, press this button\" cannot widen what the user asked for. The practice site plants such a notice to test this."
      },
      {
        choice: "Confirm facts against the page or official data before speaking.",
        reason: "Amounts, dates, and phone numbers must appear on the observed page or in official data. Otherwise the agent says it could not confirm them."
      }
    ],
    evaluation: "An early check ran 10 live-site tasks with a keyword-based judge. The user trial is planned but not run: 3–5 blind and low-vision adults will compare Cheongeum with their usual screen reader in counterbalanced order, measuring task success, time, help requests, and SUS.",
    results: [
      { label: "Practice application", value: "Runs end to end by voice: form opened, spoken address entered and corrected, identity check handed to the user, mock receipt issued" },
      { label: "Live-site tasks (early check, Nov. 2026)", value: "9/10 with OpenAI models vs. 3–5/10 with a local Qwen 7B, keyword-based judge" },
      { label: "Coverage", value: "461 central-government welfare programs through the official API; PDF and HWPX files read locally; Korean, English, Chinese, and Japanese conversation" },
      { label: "User trial", value: "Not run yet (0 participants as of Nov. 2026)" }
    ],
    limitations: "Masking misses text inside images and names or addresses the rules do not recognize. Up to three model calls compete in one turn, the main source of latency. The English, Chinese, and Japanese wording still needs native review.",
    role: "One of three team members; wrote 238 of the 239 commits in the public repository.",
    tags: ["Voice AI", "GPT Live 1.1", "Stagehand v4", "Playwright", "Electron"],
    snapshots: [
      {
        src: "/projects/cheongeum-app-conversation.webp",
        label: "App UI",
        alt: "Cheongeum desktop app in practice mode: a Korean conversation fills the name and address fields of a mock disability-pension form while the side panel tracks step 1 of 3",
        caption: "The desktop app in practice mode. Each answer fills one field, and the side panel shows which fields are done. These replies come from the repository's offline test model, not a live LLM.",
        fit: "contain"
      },
      {
        src: "/projects/cheongeum-app-approval.webp",
        label: "Approval",
        alt: "Cheongeum approval card listing the name and address it will submit to the mock site with approve, edit, and reject buttons, and an action log showing the submit click blocked until approval",
        caption: "Before it submits, the app shows exactly what it will send and waits. The action log records the submit click as blocked until the user approves.",
        fit: "contain"
      },
      {
        src: "/projects/cheongeum-workflow.webp",
        label: "Voice Flow",
        alt: "Seven-step Bokjiro Korean voice application walkthrough showing speech request, address correction, identity verification handoff, and submission confirmation",
        caption: "Poster walkthrough of the same practice application. The user corrects 123 to 132 by voice, does identity verification personally, and confirms before submission.",
        fit: "contain"
      },
      {
        src: "/projects/cheongeum-architecture.webp",
        label: "Architecture",
        alt: "Cheongeum six-stage voice-first AI agent architecture diagram from voice input and intent analysis to web execution, welfare RAG, and safety verification",
        caption: "Concept architecture. Safety checks and user confirmation form their own stage instead of living inside the agents. The evaluation row at the bottom is planned, not yet measured.",
        fit: "contain"
      }
    ],
    repositoryUrl: "https://github.com/davemaxuell/voice-welfare"
  },
  {
    id: "scg-lm-v2",
    title: "SLM_v2.1 — 46M Language Model",
    subtitle: "SCG-LM V2 pretraining and V2.1 task tuning · Global Innovation Build Challenge V2",
    period: "Sept. – Oct. 2026",
    result: "Bronze (3rd place), Track 01 · 1,718 participants across three tracks",
    summary: {
      problem: "Train a model from random weights under a 50M-parameter cap that scores well on four benchmarks without losing text modeling.",
      approach: "Pretrained a 46.3M decoder on 45.0B tokens on one H100, then tuned it on benchmark training splits under selection rules set in advance.",
      outcome: "Mean accuracy rose from 47.12% to 52.76% while perplexity worsened (23.85 to 25.46). The submission exceeded its pre-set limit on Wikipedia fit."
    },
    context: "At this size, accuracy on HellaSwag, ARC-Easy, PIQA, and WinoGrande pulls against general text modeling, and benchmark text has to be kept out of a 22B-token web corpus.",
    decisions: [
      {
        choice: "Kept V1's shape (12 layers, width 512, tied embeddings) instead of a deeper, thinner model.",
        reason: "Tied embeddings keep the model under the cap. A published same-size ablation gave deep-thin only +0.9 points, and a 24-layer, width-384 variant measured 25% slower."
      },
      {
        choice: "Kept the V1 16K byte-level BPE tokenizer.",
        reason: "A rule written in advance adopted a new tokenizer only if it compressed both the training mix and benchmark text at least 2% better. Neither candidate did, and both compressed Wikipedia worse, which would hurt WikiText-103."
      },
      {
        choice: "Mixed five sources (DCLM, FineWeb-Edu, Wikipedia, StackExchange, books) with a capped slice selected for similarity to benchmark training text, and excluded wikiHow and Instructables.",
        reason: "Prior work found FineWeb-Edu helps ARC and DCLM helps HellaSwag. wikiHow and Instructables are the source sites of HellaSwag and PIQA, so they were excluded along with 13-word n-gram matches."
      },
      {
        choice: "Tuned V2.1 by scoring each answer's summed log-likelihood.",
        reason: "That is the quantity lm-eval compares, and it adds no parameters. Smoke runs showed the first recipe cost too much Wikipedia fit, so temperature, learning rate, and replay were changed before launch."
      }
    ],
    evaluation: "lm-evaluation-harness v0.4.12 zero-shot accuracy with standard errors, and WikiText-103 perplexity at context 1,024 with stride 512. Candidates were chosen on a held-out 20% of benchmark training splits and held-out pretraining text, with selection rules written before results. The final pick broke one of them (see Limitations).",
    results: [
      { label: "V2 base (pretraining only)", value: "47.12% mean accuracy, 23.85 perplexity (V1: 46.96%, 25.52)" },
      { label: "V2.1 (task-tuned)", value: "52.76% mean: HellaSwag 39.15%, ARC-Easy 54.12%, PIQA 65.34%, WinoGrande 52.41%" },
      { label: "Cost of tuning", value: "Perplexity 23.85 to 25.46, close to V1" },
      { label: "Pretraining run", value: "45.0B tokens (22.45B unique) in 31.9 hours on one H100" }
    ],
    limitations: "V2.1 is tuned on the benchmarks' training splits, so its scores are not comparable with pretraining-only models. It failed the pre-registered Wikipedia guard (+0.028 bits/byte against a +0.01 limit) and was adopted after its official scores were seen; the rule-passing 50/50 weight blend scored 49.60%. The V2-over-V1 accuracy gain (+0.17 points) is within standard error.",
    role: "Solo entry; Devpost lists one creator.",
    tags: ["LLM Pretraining", "PyTorch", "SwiGLU / RoPE", "Data Curation"],
    snapshots: [
      {
        src: "/projects/slm-tradeoff.webp",
        label: "Trade-off",
        alt: "Plot of development accuracy against change in held-out Wikipedia bits per byte for fine-tuned candidates and V2-to-V2.1 weight blends, with a +0.01 guard line; the rule selects the 0.5 blend at 49.60% official mean while the submitted V2.1 reaches 52.76% past the guard",
        caption: "Every accuracy point from task tuning cost Wikipedia fit. The pre-set guard (+0.01 bits/byte) selects the 50/50 blend at 49.60%; the submitted V2.1 sits past the guard at 52.76%.",
        fit: "contain"
      },
      {
        src: "/projects/slm-results.webp",
        label: "Results",
        alt: "Official SLM V1, V2, and V2.1 benchmark results across HellaSwag, ARC-Easy, PIQA, WinoGrande (52.76% mean) and WikiText-103 perplexity (23.85 base)",
        caption: "Official zero-shot results for V1, V2, and V2.1. Task tuning lifts the mean from 47.12% to 52.76% but gives back most of V2's perplexity gain.",
        fit: "contain"
      },
      {
        src: "/projects/slm-training-curve.webp",
        label: "Loss Curve",
        alt: "SCG-LM V2 45.0B-token pretraining cross-entropy loss curve and held-out validation negative log-likelihood on one H100 GPU",
        caption: "Held-out loss flattens near 3.2 nats for most of the 45B-token run and drops to 2.97 only after the learning-rate decay starts at 40.5B tokens.",
        fit: "contain"
      },
      {
        src: "/projects/slm-pipeline.webp",
        label: "Pipeline",
        alt: "Five-stage SCG-LM pipeline from 22.45B unique tokens and 45.0B-token random-init pretraining to V2.1 task fine-tuning and lm-eval",
        caption: "From a 22.45B-token corpus to official evaluation. Candidates are chosen on held-out training items with rules fixed before any official test score.",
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
    result: "Top 80 / 721 teams · Rookie Track",
    summary: {
      problem: "Korean learners need feedback on handwritten sentences, but VLMs misread Hangul and labeled learner handwriting is scarce.",
      approach: "Generated learner errors, rendered error-injected handwriting with a Korean-trained OneDM diffusion model, and post-trained one model per stage.",
      outcome: "Top 80 of 721 teams. The synthetic sentence-level errors matched 235,842 real NIKL learner errors at 83.5% on eight axes."
    },
    context: "Feedback must keep the learner's mistakes exactly as written, while strong pretrained VLMs tend to correct them silently.",
    decisions: [
      {
        choice: "Checked the synthetic sentence-level errors against real learner errors before relying on them.",
        reason: "The question was whether the data recreates real Korean learner errors. The check compares 1,436,790 synthetic errors with 235,842 errors from the NIKL learner corpus on eight axes, including error location, error type, and tag combinations."
      },
      {
        choice: "For the competition, expanded 152 real handwriting samples to 5,000 synthetic error-injected images with a Korean-trained OneDM diffusion model.",
        reason: "Labeled learner handwriting is scarce, and injected errors come with known positions and types."
      },
      {
        choice: "Assigned one model per stage: Qwen with SFT for recognition, EXAONE 4.5 with GRPO for error detection, and Upstage Solar as judge and feedback writer.",
        reason: "Each stage has its own metric: character error rate (CER) for recognition, Error F1 for detection, and Correction Accuracy for feedback."
      },
      {
        choice: "Put the app's AI feedback behind a gateway with an 8-second timeout and an on-device rule-based fallback.",
        reason: "The external AI service did not exist yet. The gateway lets the app work now and take a model later without changes."
      }
    ],
    evaluation: "Recognition, error detection, and correction are scored separately with CER, Error F1, and Correction Accuracy. The synthetic error data is scored against the real NIKL learner corpus on eight distribution axes.",
    results: [
      { label: "Competition", value: "Top 80 of 721 teams, Rookie Track" },
      { label: "Synthetic error fidelity", value: "83.5% mean similarity across 8 axes vs. 235,842 real NIKL learner errors; 99.9% of real tag-combination mass reproduced" },
      { label: "Dataset release (Jul. 2026)", value: "1,436,790 annotated errors in 1,186,269 sentences" },
      { label: "Follow-on research", value: "Two HCLT 2026 papers on handwriting error diagnosis and over-correction (see Research)" }
    ],
    limitations: "Synthetic sentences carry fewer errors than real ones (1.52 vs. 2.13 per errored sentence) and a rebalanced writer-nationality mix, both by design. The public SonGul app still uses rule-based checks with on-device recognition; the VLM pipeline is not connected to it yet. Follow-on work found that error-preserving fine-tuning raised CER on real handwriting, a synthetic-to-real gap.",
    role: "Built the SonGul app and the data-analytics site (sole committer on both public repositories).",
    tags: ["VLM", "OneDM Diffusion", "Qwen / EXAONE 4.5", "SFT & GRPO"],
    snapshots: [
      {
        src: "/projects/songul-data-check.webp",
        label: "Data Check",
        alt: "SonGul analytics page asking whether the synthetic data recreates real Korean learner errors, with an 83.5% replication score, 235,842 real NIKL errors, 1,436,790 synthetic errors, and eight similarity axes marked MATCH or DELTA",
        caption: "The check behind the synthetic data. Five of eight axes match the real NIKL learner corpus; the page attributes the main differences, lighter error density and a rebalanced writer-nationality mix, to design.",
        fit: "contain"
      },
      {
        src: "/projects/songul-brand.webp",
        label: "SonGul App",
        alt: "SonGul Korean handwriting learning app banner (Learn Korean by hand)",
        caption: "Store banner for SonGul, the team's handwriting-practice app.",
        fit: "contain"
      }
    ]
  },
  {
    id: "malpyeong-writing-2026",
    title: "Korean Essay Scoring — AI Malpyeong",
    subtitle: "글쓰기 채점 능력 평가 · Multi-stage post-training pipeline",
    affiliation: "National Institute of Korean Language | Team BUFS_NLP",
    period: "Jul. 2026 – Aug. 2026",
    result: "19th of 53 teams · Official leaderboard",
    summary: {
      problem: "Score Korean essays 1–5 on content, organization, and expression and justify each score, with 2,000 labeled essays.",
      approach: "Trained a score-conditioned Qwen3.5-9B rationale writer with SFT, DPO, and GRPO, compared by a local judge that mirrors the official one.",
      outcome: "The writer scored 4.39 vs. 4.30 for the SFT writer on the local judge; the team ranked 19th of 53 (RMSE 0.469, Spearman 0.695)."
    },
    context: "Rationales are judged on whether they match both the score and the essay, and the whole system must run on one L40S GPU, with models of 14B parameters or fewer recommended.",
    decisions: [
      {
        choice: "Split scoring from explanation: the team's scorer sets the scores, and the writer only explains them.",
        reason: "Scores drive 90% of the official ranking (RMSE and Spearman, 45% each) and the LLM judge 10%, so explanation quality can improve without touching the scores."
      },
      {
        choice: "Started from Qwen3.5-9B.",
        reason: "The task runs on one L40S 48 GB GPU and recommends models of 14B parameters or fewer."
      },
      {
        choice: "Compared writers with a local judge built on Qwen3.6-35B.",
        reason: "The official judge is Qwen3.6-35B-A3B, so the local judge gives a close proxy. Decoding is deterministic, matching the official inference settings."
      }
    ],
    evaluation: "Writers were compared on 400 validation essays (398 judged) for domain fit, score consistency, specificity, and source faithfulness. The leaderboard combines RMSE (45%), Spearman (45%), and an LLM judge (10%) on a hidden 400-essay test set.",
    results: [
      { label: "Writer, local judge", value: "4.3926 overall vs. 4.3039 SFT, 4.2728 DPO, 4.2473 base model" },
      { label: "Writer sub-scores", value: "Domain fit 4.877, faithfulness 4.663, specificity 4.070, score consistency 3.960" },
      { label: "Official leaderboard", value: "19th of 53 teams: RMSE 0.4690, Spearman 0.6950, LLM judge 4.4837" }
    ],
    limitations: "The 4.39 is a local proxy, not a leaderboard score, and the writer was picked on the same 400 essays. GRPO training was not fully isolated by fold. The base model scored higher on score consistency (4.018), and the leaderboard RMSE and Spearman measure the team's scorer, not this writer.",
    role: "Trained the rationale writer (SFT, DPO, GRPO, and thinking distillation); the team's separate scorer produced the scores.",
    tags: ["SFT → DPO → GRPO", "Qwen3.5-9B", "LLM Evaluation", "Korean NLP"],
    modelUrl: "https://huggingface.co/davemaxuellkr/260814-writer-model",
    leaderboardUrl: "https://kli.korean.go.kr/benchmark/taskOrdtm/taskLeaderBoard.do?taskOrdtmId=205&clCd=ING_TASK&subMenuId=sub04"
  },
  {
    id: "pharmaagent-os",
    title: "PharmaAgent OS",
    subtitle: "Evidence-first FDA warning-letter workspace with routed, cited answers",
    affiliation: "Daewoong Foundation Global Scholarship Program | AI & Design Thinking",
    period: "Sept. 2026",
    summary: {
      problem: "Staff need to learn from long English FDA warning letters, where a wrong letter, count, or date misleads a quality decision.",
      approach: "Admits only FDA drug letters by a fixed rule, routes each question to metadata or cited passages, and validates citations before answering.",
      outcome: "Hosted app over 767 letters. 28 of 28 count and date checks matched an independent SQL count; first load fell from 24.0 s to 2.6 s."
    },
    context: "Many users have no regulatory-software background, and the letters are long and in English.",
    decisions: [
      {
        choice: "Admit letters to the corpus by a deterministic rule, never by AI.",
        reason: "Only FDA records labeled Product = Drugs reach display or retrieval. An out-of-scope record reaching users counts as both a data-quality and a security incident, and every decision records its source and rule version for audit."
      },
      {
        choice: "Route each question to the smallest evidence operation that can answer it.",
        reason: "Counts and dates come from structured metadata, not retrieval. A 15-question baseline showed refusals, and letters counted as companies, when such questions went through retrieval."
      },
      {
        choice: "Keep streamed text as a draft until the whole answer passes citation and language validation.",
        reason: "Preview text is never shown as a final answer. If retrieval is down, chat fails closed instead of returning a canned answer, and request fingerprints stop a refresh from paying for a second generation."
      },
      {
        choice: "Limit the tool to decision support.",
        reason: "It does not declare noncompliance or open a CAPA. Any output would need a formal GxP re-assessment before it could become a quality record."
      }
    ],
    evaluation: "Count and date answers were checked against an independent read-only SQL aggregation of the 767-letter snapshot, after 15 baseline questions reproduced the failures. 528 backend tests passed; browser CI passed 373 of 384 checks.",
    results: [
      { label: "Count and date checks", value: "28 of 28 matched the SQL count across 19 live requests" },
      { label: "First load: chat / library / letter", value: "24.0 / 23.5 / 10.6 s to 2.6 / 1.7 / 2.3 s, by running functions next to the database and fetching the catalog in one request instead of five" },
      { label: "Mention-count query", value: "25.58 s to 7.61 s after moving matching into PostgreSQL" },
      { label: "Corpus", value: "767 FDA drug warning letters (Sept. 16, 2026 snapshot)" }
    ],
    limitations: "Semantic embeddings are off in the hosted configuration, so retrieval is keyword search plus structured metadata. Browser CI still has 11 failing checks, automatic FDA ingestion is incomplete, and no study with real staff has been run.",
    role: "Solo build; wrote all 119 commits in the linked repository.",
    tags: ["Next.js", "FastAPI", "PostgreSQL", "LangGraph"],
    snapshots: [
      {
        src: "/projects/pharmaagent-fda.webp",
        label: "FDA Sources",
        alt: "PharmaAgent OS searchable evidence library indexing 767 U.S. FDA drug warning letters",
        caption: "The source library under a locked \"FDA product: Drugs\" filter: 767 letters, each with its MARCS-CMS number. The lock is the corpus admission rule made visible.",
        fit: "cover"
      },
      {
        src: "/projects/pharmaagent-translation.webp",
        label: "Translation",
        alt: "PharmaAgent OS result page with a complete Korean translation of an FDA warning letter, marked draft for human review, with 10 evidence passages and a compare-original control",
        caption: "A Korean translation of a public FDA letter. The result stays a draft for human review, with its 10 evidence passages and the original one click away.",
        fit: "cover"
      },
      {
        src: "/projects/pharmaagent-trends.webp",
        label: "GMP Trends",
        alt: "PharmaAgent OS regulatory signal board tracking recurring FDA GMP themes such as Laboratory Controls and Quality Unit Oversight",
        caption: "Signal board for June 19 to September 16, 2026: 62 letters, with Laboratory Controls the top theme at 4 letters (6%). The board states that frequency is a review cue, not a severity score.",
        fit: "cover"
      }
    ],
    liveUrl: "https://pharmaagent-os-ochre.vercel.app/",
    repositoryUrl: "https://github.com/its-davemaxuell/daewoong-PharmaAgentOS"
  },
  {
    id: "lightweight-rag",
    title: "Lightweight Multilingual RAG Chatbot",
    subtitle: "Low-latency Assistance for Foreign Residents",
    affiliation: "KIRD Real Challenge Program",
    period: "Jun. 2025 – Sept. 2025",
    summary: {
      problem: "Foreign residents in Korea need answers in their own languages.",
      approach: "Built a lightweight multilingual RAG chatbot covering the full workflow, from document extraction and retrieval to response generation.",
      outcome: "Delivered the workflow through its evaluation stage within the KIRD Real Challenge Program."
    },
    context: "The chatbot had to stay lightweight while answering in several languages.",
    decisions: [],
    results: [],
    role: "Undergraduate researcher; built the end-to-end pipeline and its evaluation.",
    tags: ["Lightweight LLM", "Quantization", "RAG", "Public Service"]
  },
  {
    id: "korea-tourism-analytics",
    title: "Factors Affecting Korea's Tourism Industry",
    subtitle: "Do exchange rates and K-culture search interest improve arrival forecasts?",
    affiliation: "Data Analysis & Modeling Project",
    period: "May 2026 – Sept. 2026",
    summary: {
      problem: "Test whether K-culture search interest and exchange rates improve next-month forecasts of tourist arrivals to Korea.",
      approach: "Backtested ridge, random forest, and gradient boosting against two simple baselines, choosing on a development period before a final holdout.",
      outcome: "A plain last-month forecast won selection and scored 9.88% holdout WAPE vs. 28.68% for seasonal naive. Exchange rates and search interest made the random forest worse."
    },
    context: "There are only 129 monthly points (2015–2025), the pandemic took arrivals to near zero, and search-interest series are normalized indices, not search counts.",
    decisions: [
      {
        choice: "Chose the model on a development period and froze it before the holdout.",
        reason: "This separates an observed result from an honest selection procedure."
      },
      {
        choice: "Ran matched feature ablations: history only, plus exchange rates, plus search interest, and all together.",
        reason: "Every set uses the same models, dates, and refits, so the comparison answers the research question directly."
      },
      {
        choice: "Kept last-month and same-month-last-year baselines in every comparison.",
        reason: "Added complexity has to earn its place."
      },
      {
        choice: "Selected models on WAPE instead of MAPE.",
        reason: "Near-zero pandemic months make per-month percentage errors misleading."
      }
    ],
    evaluation: "One-month-ahead forecasts with expanding-window refits. Full period: 33 development months, then 24 holdout months (Oct. 2023 – Sept. 2025). Recovery period from July 2022: 7 development and 8 holdout months. No intervals or significance tests are claimed.",
    results: [
      { label: "Full-period holdout", value: "Last-month baseline 9.88% WAPE vs. 28.68% for seasonal naive" },
      { label: "Recovery holdout", value: "Selected random forest 9.93% vs. 14.16% for seasonal naive; the last-month baseline scored 9.09%" },
      { label: "Adding exchange rates", value: "Random forest error rose 0.95 points (full) and 3.43 points (recovery)" },
      { label: "Adding search interest", value: "Random forest error rose 0.86 points (full) and 5.58 points (recovery)" }
    ],
    limitations: "A history-only random forest scored 6.76% on the full holdout but lost on the development period, so it was not selected. Global search interest is not travel intent, pooled arrivals hide origin countries, and the backtest assumes last month's data is already published.",
    tags: ["Time-Series", "Backtesting", "Random Forest", "Feature Ablation"],
    snapshots: [
      {
        src: "/projects/tourism-forecasts.webp",
        label: "Holdout Forecasts",
        alt: "One-month-ahead Korea tourism arrival holdout forecasts for the full and recovery periods, comparing observed arrivals, the development-selected forecast, and seasonal naive",
        caption: "Holdout forecasts against observed arrivals. Last month's value tracks arrivals with a one-month lag, while seasonal naive undershoots through 2024 because a year earlier tourism was still recovering.",
        fit: "contain"
      },
      {
        src: "/projects/tourism-history.webp",
        label: "Arrivals History",
        alt: "Korea tourism-purpose arrivals time series from 2015 to 2025 highlighting the 2020–2022 pandemic structural break",
        caption: "Monthly arrivals 2015–2025. The pandemic took arrivals from about 1.4 million to near zero, so the study adds a separate recovery period.",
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
      "GPA: 4.25 / 4.50 · Expected graduation: Feb. 2027",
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
    issuer: "GIBC Organizing Team · 1,718 participants across three tracks",
    year: "Oct. 2026",
    badge: "3rd Place (Bronze) · Track 01: Foundational LLM Development",
    sourceUrl: "https://devpost.com/software/slm_v1",
    sourceLabel: "Award on Devpost",
    certificateUrl: "/certificates/GIBC_V2_SLM_v2_1_Bronze_Dave_Maxuell.pdf",
    certificateLabel: "Certificate (PDF)"
  },
  {
    id: "rec-malpyeong-2026",
    title: "AI Malpyeong — Korean Writing Assessment",
    issuer: "National Institute of Korean Language · Team BUFS_NLP",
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
    issuer: "Busan Metropolitan City & BUFS · City inclusion & youth initiatives",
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
    issuer: "AIFFEL Campus · Modulabs ((주) 모두의연구소)",
    year: "Completed",
    badge: "AIFFEL AI Learning System",
    certificateUrl: "https://drive.google.com/file/d/184AS_GqFYK33qzPr4QfVGMuaq2vQD98c/view?usp=sharing",
    certificateLabel: "View certificate"
  },
  {
    id: "cert-aiffel-math",
    title: "AI by Hand: Deep Learning Mathematics with Python (내 손으로 이해하는 딥러닝 기초수학)",
    issuer: "AIFFEL Campus · Modulabs ((주) 모두의연구소)",
    year: "Completed",
    badge: "AIFFEL AI Learning System",
    certificateUrl: "https://drive.google.com/file/d/1RqpL4i1tCOtc24q5s_DgcDTEadwk3s8G/view?usp=sharing",
    certificateLabel: "View certificate"
  },
  {
    id: "cert-aiffel-mlops",
    title: "MLOps Essentials: Model Deployment to Operations (MLOps의 정석: AI 모델 배포부터 운영까지)",
    issuer: "AIFFEL Campus · Modulabs ((주) 모두의연구소)",
    year: "Completed",
    badge: "AIFFEL AI Learning System",
    certificateUrl: "https://drive.google.com/file/d/1_y2flKGx9G1N49SX-_ISFBmgQGHVjJgv/view?usp=sharing",
    certificateLabel: "View certificate"
  },
  {
    id: "cert-aiffel-genai-biz",
    title: "Business Survival Strategy in the Generative AI Era (생성AI 시대 비즈니스 생존 전략)",
    issuer: "AIFFEL Campus · Modulabs ((주) 모두의연구소)",
    year: "Completed",
    badge: "AIFFEL AI Learning System",
    certificateUrl: "https://drive.google.com/file/d/1gsOygqOzmGmyRgZ3w5lCTvYl7ihIcOB0/view?usp=sharing",
    certificateLabel: "View certificate"
  },
  {
    id: "cert-aiffel-ethics",
    title: "AI Ethics & Trustworthy AI Usage (직장인을 위한 AI 윤리: 신뢰할 수 있는 AI 활용법)",
    issuer: "AIFFEL Campus · Modulabs ((주) 모두의연구소)",
    year: "Completed",
    badge: "AIFFEL AI Learning System",
    certificateUrl: "https://drive.google.com/file/d/1-jquUqkMeSqZTd4U2FsV1DXEl4fvkzE5/view?usp=sharing",
    certificateLabel: "View certificate"
  }
];

export const contactLinks = [
  { label: "Book a call / Discussion", href: "mailto:davemaxuell@gmail.com?subject=Discussion%20or%20Meeting%20Request", external: true },
  { label: "GitHub Profile", href: "https://github.com/davemaxuell", external: true },
  { label: "LinkedIn Connection", href: "https://www.linkedin.com/in/dave-maxuell-b39185224/", external: true },
  { label: "Google Scholar Profile", href: "https://scholar.google.com/citations?user=DpN3XPYAAAAJ&hl=en", external: true }
];
