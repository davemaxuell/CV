import { Experience, Project, Publication, EducationItem, RecognitionItem, SkillCategory } from '../types';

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
  aboutPoints: [
    {
      label: "Education",
      text: "Bachelor's candidate in Robotics & Electronics at BUFS (double majors in Computer Science and Finance & Economics; GPA 4.25 / 4.50; expected February 2027).",
      avatarContext: "education:bufs"
    },
    {
      label: "Scholarships",
      text: "Granted the Global Korea Scholarship (GKS-U) in February 2022; recipient of the Busan Foreign Student Scholarship (2024) and the Daewoong Foundation Global Scholarship Program (GSP) 2025 Scholarship.",
      avatarContext: "recognition"
    },
    {
      label: "Languages",
      text: "Indonesian (Native), Korean (TOPIK Level 6 — 263/300), and English (TOEIC 955 / IELTS 7.5).",
      avatarContext: "skill:human-languages"
    },
    {
      label: "Understands",
      text: "Machine Learning, Deep Learning, Transformers (RoPE/SwiGLU), LM pretraining from scratch, SFT (LoRA/QLoRA, DAgger), preference & RL post-training (DPO, GRPO, PRM), VLM & multi-vector document retrieval (ColQwen), hybrid RAG & evaluation (BM25/BGE-M3, reranking, RAGAS), LLM-as-a-Judge, tool-calling AI agents & inference serving, and VLA/VLN.",
      avatarContext: "skills"
    },
    {
      label: "Experimenting",
      text: "Neural Architecture Search, CFPO, and Decision Models.",
      avatarContext: "about"
    },
    {
      label: "Core Stack",
      text: "Python, PyTorch, Hugging Face, vLLM, CUDA, LangChain/LangGraph, FastAPI, Qdrant, and PostgreSQL/pgvector.",
      avatarContext: "tech-stack"
    },
    {
      label: "Interests",
      text: "VLN, Spatial Understanding, and Foundation Models for MLLMs.",
      avatarContext: "about"
    }
  ],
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

export const projects: Project[] = [
  {
    id: "cheongeum-voice-agent",
    title: "Cheongeum (청음) — Voice AI Public-Service Agent",
    subtitle: "Self-web-surfing voice AI assistant for digitally underprivileged users",
    affiliation: "Team Hunmin-Cheongeum",
    period: "Nov. 2026 – Present",
    description: "Built a voice-first desktop and web AI assistant (TypeScript, React, Electron) helping visually impaired users and newcomers navigate Korean public-service websites in Korean, English, Chinese, and Japanese.",
    snapshots: [
      {
        src: "/projects/cheongeum-architecture.webp",
        label: "Architecture",
        alt: "Cheongeum six-stage voice-first AI agent architecture diagram from voice input and intent analysis to web execution, welfare RAG, and safety verification",
        fit: "contain"
      },
      {
        src: "/projects/cheongeum-workflow.webp",
        label: "Voice Flow",
        alt: "Seven-step Bokjiro Korean voice application walkthrough showing speech request, address correction, identity verification handoff, and submission confirmation",
        fit: "contain"
      }
    ],
    summaryPoints: [
      "Voice-first desktop and web assistant (TypeScript, React, Electron) helping visually impaired users and newcomers navigate Korean public services in KO, EN, ZH, and JA.",
      "Connects OpenAI gpt-live-1.1 voice, Stagehand v4 + Playwright browser control, 461+ Korean welfare APIs, and local PDF/HWPX reading.",
      "Adds screenshot guardrails and explicit user confirmation on sensitive fields so users handle login and final submissions directly."
    ],
    highlights: [
      "Connected OpenAI gpt-live-1.1 for real-time voice conversation and read-aloud, gpt-transcribe for speech-to-text, and text-embedding-3-small for saved notes.",
      "Integrated Stagehand v4 and Playwright browser control with official Korean welfare APIs (461+ programs), local PDF/HWPX file reading, and SQLite/pgvector storage to guide users through forms step by step.",
      "Added screenshot guardrails for sensitive fields so users handle login and final submissions directly."
    ],
    tags: ["Voice AI", "Stagehand v4", "Playwright", "Electron", "pgvector"]
  },
  {
    id: "scg-lm-v2",
    title: "SLM_v2.1 — 46M Language Model",
    subtitle: "SCG-LM V2 pretraining and V2.1 task tuning · Global Innovation Build Challenge V2",
    period: "Sept. – Oct. 2026",
    result: "Bronze (3rd Place) · out of 1,718 participants",
    description: "Won Bronze (Track 01: Foundational LLM Development) among 1,718 participants in Global Innovation Build Challenge V2 with SLM_v2.1. Pretrained a 46.3M-parameter Llama-style decoder from scratch on 45.0B tokens using one H100.",
    snapshots: [
      {
        src: "/projects/slm-results.webp",
        label: "Results",
        alt: "Official SLM V1, V2, and V2.1 benchmark results across HellaSwag, ARC-Easy, PIQA, WinoGrande (52.76% mean) and WikiText-103 perplexity (23.85 base)",
        fit: "contain"
      },
      {
        src: "/projects/slm-training-curve.webp",
        label: "Loss Curve",
        alt: "SCG-LM V2 45.0B-token pretraining cross-entropy loss curve and held-out validation negative log-likelihood on one H100 GPU",
        fit: "contain"
      },
      {
        src: "/projects/slm-pipeline.webp",
        label: "Pipeline",
        alt: "Five-stage SCG-LM pipeline from 22.45B unique tokens and 45.0B-token random-init pretraining to V2.1 task fine-tuning and lm-eval",
        fit: "contain"
      }
    ],
    summaryPoints: [
      "Won Bronze (3rd / 1,718 participants, Track 01: Foundational LLM Development) in Global Innovation Build Challenge V2.",
      "Built a 12-layer 46.3M-parameter Llama decoder (SwiGLU, RoPE, 16K BPE) and pretrained on 45.0B tokens in 31.9h on one H100.",
      "V2 base reached 23.85 WikiText-103 perplexity (vs. 25.52 on V1); task-tuned V2.1 hit 52.76% four-task mean accuracy (HellaSwag 39.15%, ARC-Easy 54.12%, PIQA 65.34%, WinoGrande 52.41%)."
    ],
    highlights: [
      "Designed a 12-layer Llama-style decoder (512 hidden size, SwiGLU, RoPE, 16K byte-level BPE tokenizer) trained from random initialization on 45.0B next-token targets.",
      "Curated 22.5B unique English tokens across DCLM-baseline, FineWeb-Edu, Wikipedia, StackExchange, and Project Gutenberg; completed pretraining in 31.9 hours on one H100.",
      "Pretraining-only V2 base achieved 23.85 WikiText-103 perplexity (vs. 25.52 on V1) and 46.96%–47.12% baseline accuracy.",
      "Task-tuned V2.1 with multiple-choice log-likelihood cross-entropy and auxiliary gold-LM loss (evaluation splits excluded): HellaSwag 39.15%, ARC-Easy 54.12%, PIQA 65.34%, WinoGrande 52.41% (52.76% mean accuracy; 25.46 WikiText-103 perplexity).",
      "Published code, checkpoints, and evaluation records; listed as SLM_v2.1 on Devpost."
    ],
    tags: ["LLM Pretraining", "PyTorch", "SwiGLU / RoPE", "Data Curation"],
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
    description: "Built a VLM-based agent that recognizes Korean handwriting, locates learner errors, and generates feedback, expanding 152 real samples to 5,000 synthetic samples with a Korean-trained OneDM diffusion model.",
    snapshots: [
      {
        src: "/projects/songul-brand.webp",
        label: "SonGul App",
        alt: "SonGul Korean handwriting learning app banner (Learn Korean by hand)",
        fit: "contain"
      }
    ],
    summaryPoints: [
      "Built the SonGul VLM-based agent to recognize Korean handwriting, localize learner errors, and generate corrective feedback.",
      "Expanded 152 real samples to 5,000 synthetic error-injected handwriting images using a Korean-trained OneDM diffusion model.",
      "Paired Qwen SFT for OCR, EXAONE 4.5 GRPO for error detection, and Upstage Solar as LLM-as-Judge (evaluated on CER, Error F1, and Correction Accuracy)."
    ],
    highlights: [
      "Expanded the Korean learner writing dataset from 152 samples to 5,000 synthetic handwritten samples with grammatical errors using a Korean-handwriting-trained OneDM diffusion model.",
      "Trained Qwen with SFT for handwriting recognition, EXAONE 4.5 with GRPO for error detection and classification, and Upstage Solar as LLM-as-Judge and feedback generator (2 H100 and 1 A100 GPUs).",
      "Evaluated recognition, error detection, and correction separately using Character Error Rate (CER), Error F1, and Correction Accuracy."
    ],
    tags: ["VLM", "OneDM Diffusion", "Qwen / EXAONE 4.5", "SFT & GRPO"]
  },
  {
    id: "malpyeong-writing-2026",
    title: "Korean Essay Scoring — AI Malpyeong",
    subtitle: "글쓰기 채점 능력 평가 · Multi-stage post-training pipeline",
    affiliation: "National Institute of Korean Language | Team BUFS_NLP",
    period: "Jul. 2026 – Aug. 2026",
    result: "Top 19 out of 148 model submissions · Official leaderboard",
    description: "Fine-tuned Qwen/Qwen3.5-9B as a score-conditioned Korean essay rationale writer via SFT → DPO distillation from Qwen3.6-35B → GRPO on 2 H100 GPUs.",
    summaryPoints: [
      "Fine-tuned Qwen/Qwen3.5-9B as a score-conditioned Korean essay rationale writer via SFT → DPO distillation (from Qwen3.6-35B) → GRPO on 2 H100 GPUs.",
      "Reached 4.3926 rationale quality across domain fit (4.877), source faithfulness (4.663), specificity (4.070), and score consistency (3.960).",
      "Contributed to Team BUFS_NLP's Top 19 / 148 leaderboard finish (RMSE 0.4690, Spearman 0.6950, LLM-judge 4.4837)."
    ],
    highlights: [
      "Trained Qwen/Qwen3.5-9B through SFT → DPO distillation (from Qwen3.6-35B) → GRPO post-training to generate rationales aligned to content, organization, and expression scores.",
      "Achieved 4.3926 overall rationale quality (4.877 domain fit, 3.960 score consistency, 4.070 specificity, 4.663 source faithfulness).",
      "Contributed to Team BUFS_NLP's top 19 result out of 148 model submissions. Official leaderboard results: RMSE 0.4690, Spearman correlation 0.6950, and LLM-judge score 4.4837."
    ],
    tags: ["SFT → DPO Distillation", "GRPO", "Qwen3.5-9B", "LLM Evaluation"],
    modelUrl: "https://huggingface.co/davemaxuellkr/260814-writer-model",
    leaderboardUrl: "https://kli.korean.go.kr/benchmark/taskOrdtm/taskLeaderBoard.do?taskOrdtmId=205&clCd=ING_TASK&subMenuId=sub04"
  },
  {
    id: "pharmaagent-os",
    title: "PharmaAgent OS",
    subtitle: "Bilingual regulatory data modeling workspace & LangGraph hybrid RAG",
    affiliation: "Daewoong Foundation Global Scholarship Program | AI & Design Thinking",
    period: "Sept. 2026",
    description: "Built an evidence-first bilingual (EN/KO) regulatory intelligence workspace with Next.js, FastAPI, PostgreSQL/pgvector, and LangGraph hybrid RAG across 767 U.S. FDA warning letters.",
    snapshots: [
      {
        src: "/projects/pharmaagent-chat.webp",
        label: "RAG Chat",
        alt: "PharmaAgent OS bilingual desktop workspace showing FDA evidence RAG chat interface",
        fit: "cover"
      },
      {
        src: "/projects/pharmaagent-trends.webp",
        label: "GMP Trends",
        alt: "PharmaAgent OS regulatory signal board tracking recurring FDA GMP themes such as Laboratory Controls and Quality Unit Oversight",
        fit: "cover"
      },
      {
        src: "/projects/pharmaagent-fda.webp",
        label: "FDA Sources",
        alt: "PharmaAgent OS searchable evidence library indexing 767 U.S. FDA drug warning letters",
        fit: "cover"
      }
    ],
    summaryPoints: [
      "Built an evidence-first bilingual (EN/KO) regulatory intelligence workspace using Next.js, FastAPI, and PostgreSQL/pgvector.",
      "Structured 767 U.S. FDA drug warning letters and recurring GMP themes for auditable QA review.",
      "Integrated OpenAI document/chat profiles with embeddings and LangGraph hybrid RAG for cited regulatory answers."
    ],
    highlights: [
      "Structured U.S. FDA drug warning letters and GMP trends for evidence-grounded regulatory review.",
      "Integrated OpenAI chat/document profiles with embeddings and LangGraph hybrid RAG across 767 FDA letters."
    ],
    tags: ["Next.js", "FastAPI", "LangGraph", "PostgreSQL / pgvector"],
    liveUrl: "https://pharmaagent-os-ochre.vercel.app/",
    repositoryUrl: "https://github.com/its-davemaxuell/daewoong-PharmaAgentOS"
  },
  {
    id: "lightweight-rag",
    title: "Lightweight Multilingual RAG Chatbot",
    subtitle: "Low-latency Assistance for Foreign Residents",
    affiliation: "KIRD Real Challenge Program",
    period: "Jun. 2025 – Sept. 2025",
    description: "Developed a lightweight multilingual RAG chatbot for foreign residents, implementing the full workflow from document extraction and retrieval to response generation and evaluation.",
    summaryPoints: [
      "Built a low-latency multilingual RAG chatbot for foreign residents using compact quantized embeddings on CPU edge servers.",
      "Implemented end-to-end document extraction, hybrid BM25 + dense retrieval, and grounded response generation.",
      "Evaluated answer helpfulness and clarity with international resident user groups via blind assessment."
    ],
    highlights: [
      "Implemented compact quantized embeddings for rapid CPU-inference edge servers.",
      "Connected document parsing, hybrid BM25 and dense retrieval, and answer generation in one workflow.",
      "Evaluated the chatbot with international resident user groups using a blind assessment."
    ],
    tags: ["Lightweight LLM", "Quantization", "RAG", "Public Service"]
  },
  {
    id: "korea-tourism-analytics",
    title: "Factors Affecting Korea's Tourism Industry",
    subtitle: "Macro & search-trend data modeling · 7-model ML/DL benchmark",
    affiliation: "Data Analysis & Modeling Project",
    period: "May 2025 – Jun. 2025",
    description: "Performed correlation and lag analysis across exchange rates, presidential statements, search volume, and international tourist arrivals, benchmarking seven statistical, ML, and deep learning models.",
    snapshots: [
      {
        src: "/projects/tourism-forecasts.webp",
        label: "Holdout Forecasts",
        alt: "One-month-ahead Korea tourism arrival holdout forecasts comparing observed arrivals, benchmark models, and seasonal naive across full and recovery periods",
        fit: "contain"
      },
      {
        src: "/projects/tourism-history.webp",
        label: "Arrivals History",
        alt: "Korea tourism-purpose arrivals time series from 2015 to 2025 highlighting the 2020–2022 pandemic structural break",
        fit: "contain"
      }
    ],
    summaryPoints: [
      "Analyzed correlation and lag effects across exchange rates, geopolitical statements, search volume, and international tourist arrivals.",
      "Benchmarked 7 models: SARIMAX, XGBoost, LSTM, OLS, VAR, ARIMA residual analysis, and Anomaly Transformer.",
      "Isolated shock volatility across pandemic structural breaks and currency swings on one-month-ahead holdout forecasts."
    ],
    highlights: [
      "Benchmarked SARIMAX, XGBoost, LSTM, OLS, VAR, ARIMA residual analysis, and Anomaly Transformer.",
      "Isolated shock volatility in geopolitical events and currency fluctuations with high statistical confidence."
    ],
    tags: ["Time-Series", "LSTM", "Anomaly Transformer", "SARIMAX", "XGBoost"],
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
    issuer: "GIBC Organizing Team · 1,718 participants",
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
    badge: "Top 19 out of 148 model submissions on the leaderboard",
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

export const languageSkills: RecognitionItem[] = [
  {
    id: "rec-indonesian",
    title: "Indonesian — Native",
    issuer: "Native language",
    year: "Native"
  },
  {
    id: "rec-topik",
    title: "Korean — TOPIK Level 6 (263 / 300 points)",
    issuer: "National Institute for International Education",
    year: "2024"
  },
  {
    id: "rec-toeic",
    title: "English — TOEIC 955 / 990",
    issuer: "ETS",
    year: "2026"
  },
  {
    id: "rec-ielts",
    title: "English — IELTS Academic 7.5",
    issuer: "British Council",
    year: "2021"
  }
];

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
