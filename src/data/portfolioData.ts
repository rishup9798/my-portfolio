export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  shortDesc: string;
  overview: string;
  problem: string;
  solution: string;
  features: string[];
  architecture: string;
  techStack: string[];
  image: string;
  githubUrl: string;
  liveUrl?: string;
}

export interface DomainRoomData {
  id: 'ai-ml' | 'genai-software' | 'cloud-devops';
  doorNumber: number;
  navLabel: string;
  doorTitle: string;
  roomHeading: string;
  description: string;
  accentColor: string;
  doorBaseColor: string;
  doorHighlightColor: string;
  ambientGlow: string;
  skills: {
    group: string;
    items: string[];
  }[];
  projects: ProjectItem[];
}

export interface TimelineEntry {
  year: string;
  period: string;
  role: string;
  subtitle: string;
  bullets: string[];
}

export const ROLES = [
  'AI/ML Developer',
  'Generative AI Developer',
  'Full-Stack Developer',
  'Backend Developer',
  'Cloud & DevOps Engineer',
];

export const DOMAINS: DomainRoomData[] = [
  {
    id: 'ai-ml',
    doorNumber: 1,
    navLabel: 'AI & Machine Learning',
    doorTitle: 'AI & MACHINE LEARNING',
    roomHeading: 'AI & MACHINE LEARNING',
    description:
      'Building data-driven systems that learn from patterns, generate predictions, and make complex information easier to understand.',
    accentColor: '#4c6fa3',
    doorBaseColor: '#263d60',
    doorHighlightColor: '#365584',
    ambientGlow: 'rgba(38, 61, 96, 0.28)',
    skills: [
      {
        group: 'Core & Modeling',
        items: ['Python', 'Machine Learning', 'Deep Learning', 'Scikit-learn', 'XGBoost', 'LightGBM', 'CatBoost'],
      },
      {
        group: 'Data & Explainability',
        items: ['Pandas', 'NumPy', 'Model Training', 'Model Evaluation', 'Explainable AI', 'SHAP', 'Data Analysis', 'Predictive Analytics'],
      },
    ],
    projects: [
      {
        id: 'model-forge',
        title: 'Model Forge',
        category: 'NO-CODE ML & RESEARCH STUDIO',
        shortDesc:
          'A no-code web platform for leak-free tabular ML workflows — guiding data checks, cleaning, preprocessing, model training, SHAP explainability, and downloadable reports.',
        overview:
          'Model Forge (ResearchAI Studio) empowers researchers and analysts to upload tabular datasets, select prediction targets, and run reproducible, leak-free ML experiments end-to-end.',
        problem:
          'Academic and applied ML experiments often suffer from data leakage during preprocessing, fragmented evaluation scripts, and opaque black-box predictions.',
        solution:
          'Every preprocessing and scaling step is strictly fitted on training splits only, paired with multi-model benchmarking, statistical tests, SHAP explainability, and a bibliometric module for Scopus/PubMed/WoS exports.',
        features: [
          'Leak-free train-only preprocessing & automated data quality checks',
          'Multi-algorithm training & evaluation (Scikit-learn, XGBoost, LightGBM, CatBoost)',
          'SHAP feature attribution & explainable AI visualizations',
          'Downloadable research reports & bibliometric publication analysis',
        ],
        architecture:
          'Modular Python ML pipeline separating ingestion, split-safe transformers, model registry, SHAP explainer, and interactive web studio.',
        techStack: ['Python', 'Scikit-learn', 'XGBoost', 'LightGBM', 'CatBoost', 'SHAP', 'Pandas', 'NumPy'],
        image: '/images/projects/model-forge.png',
        githubUrl: 'https://github.com/rishup9798/model-forge',
      },
      {
        id: 'drowsiness-detector',
        title: 'Drowsiness & Head-Nod Detector',
        category: 'COMPUTER VISION & SAFETY AI',
        shortDesc:
          'Real-time driver and student drowsiness detection using OpenCV and dlib 68-landmark facial tracking, EAR, head-nod drift, PERCLOS metrics, and instant alerts.',
        overview:
          'A real-time computer vision safety system that monitors eye closure and head posture via standard webcam feeds to catch fatigue early.',
        problem:
          'Micro-sleeps and gradual head nods occur within seconds, requiring low-latency facial geometry tracking that works reliably without specialized hardware.',
        solution:
          'Combines 68-point dlib facial landmark detection with Eye Aspect Ratio (EAR), nose-tip vertical drift for head-nod detection, and a rolling 60-second PERCLOS window, triggering audible alarms and Twilio WhatsApp/Email alerts.',
        features: [
          'Eye Aspect Ratio (EAR) blink & prolonged closure detection',
          'Nose-tip vertical drift tracking for forward head-nod detection',
          'Rolling 60-second PERCLOS fatigue metric',
          'Audible alarm (Pygame) plus automated Twilio WhatsApp & email alerts',
        ],
        architecture:
          'OpenCV frame capture -> dlib 68-landmark predictor -> EAR & pose geometry engine -> temporal PERCLOS state machine -> multi-channel alert dispatcher.',
        techStack: ['Python', 'OpenCV', 'dlib', 'NumPy', 'Twilio', 'Pygame'],
        image: '/images/projects/drowsiness-detector.png',
        githubUrl: 'https://github.com/rishup9798/drowsiness_detector',
      },
      {
        id: 'ai-job-predictor',
        title: 'AI Job Predictor',
        category: 'PREDICTIVE ANALYTICS & WEB APP',
        shortDesc:
          'Predictive career-role and job-market matching application built with Next.js and machine learning feature pipelines to map candidate skills to target roles.',
        overview:
          'An interactive predictive analytics web app that evaluates candidate skill profiles and recommends high-fit career trajectories.',
        problem:
          'Students and early-career engineers struggle to translate diverse technical skills into clear, data-backed role targets.',
        solution:
          'Structured skill-vector scoring and predictive modeling wrapped in a fast, responsive Next.js interface.',
        features: [
          'Interactive skill and background assessment flow',
          'Predictive role matching and readiness indicators',
          'Clean Next.js App Router architecture',
        ],
        architecture:
          'Next.js frontend client -> structured feature normalization -> predictive role-scoring engine.',
        techStack: ['Python', 'Machine Learning', 'Predictive Analytics', 'Next.js', 'TypeScript'],
        image: '/images/projects/ai-job-predictor.png',
        githubUrl: 'https://github.com/rishup9798/ai-job-predictor',
      },
    ],
  },
  {
    id: 'genai-software',
    doorNumber: 2,
    navLabel: 'Generative AI & Software',
    doorTitle: 'GENERATIVE AI & SOFTWARE DEVELOPMENT',
    roomHeading: 'GENERATIVE AI & SOFTWARE DEVELOPMENT',
    description:
      'Creating intelligent applications that combine LLMs, AI agents, APIs, and modern software engineering.',
    accentColor: '#9e475e',
    doorBaseColor: '#584151',
    doorHighlightColor: '#6d4f64',
    ambientGlow: 'rgba(104, 28, 48, 0.28)',
    skills: [
      {
        group: 'Generative AI & Agents',
        items: ['Generative AI', 'LLMs', 'Agentic AI', 'AI Agents', 'LangChain', 'CrewAI', 'Prompt Engineering', 'Structured Outputs'],
      },
      {
        group: 'Full-Stack & APIs',
        items: ['Python', 'FastAPI', 'React', 'Next.js', 'JavaScript', 'TypeScript', 'Node.js', 'REST APIs', 'PostgreSQL', 'MongoDB'],
      },
    ],
    projects: [
      {
        id: 'shopmind-ai',
        title: 'ShopMind AI',
        category: 'AGENTIC COMMERCE PLATFORM',
        shortDesc:
          'Multi-agent AI shopping assistant and product intelligence platform combining LLM agent orchestration, FastAPI backend, and a modern React interface.',
        overview:
          'ShopMind AI is an agentic commerce assistant that reasons across user intent, product constraints, and comparisons to deliver curated shopping intelligence.',
        problem:
          'Traditional e-commerce search forces shoppers to manually filter dozens of tabs and compare conflicting specs.',
        solution:
          'Orchestrates specialized AI agents behind a FastAPI service and React/TypeScript frontend to synthesize recommendations, compare trade-offs, and guide purchasing decisions.',
        features: [
          'Multi-agent reasoning for intent parsing and product comparison',
          'FastAPI backend with structured REST APIs and container-ready setup',
          'Responsive React & TypeScript storefront experience',
        ],
        architecture:
          'React + TypeScript client -> FastAPI orchestration gateway -> Agentic LLM workflow & product intelligence layer.',
        techStack: ['Python', 'FastAPI', 'Agentic AI', 'LangChain', 'React', 'TypeScript', 'PostgreSQL'],
        image: '/images/projects/shopmind-ai.png',
        githubUrl: 'https://github.com/rishup9798/ShopMind-AI',
      },
      {
        id: 'swiggy-foodpilot',
        title: 'Swiggy FoodPilot',
        category: 'MCP AI FOOD CONCIERGE',
        shortDesc:
          'Personal AI food concierge powered by Swiggy’s Model Context Protocol (MCP) that curates restaurant options from cravings and handles checkout conversationally.',
        overview:
          'FoodPilot replaces endless menu scrolling with a conversational AI concierge connected to Swiggy’s Model Context Protocol.',
        problem:
          'Decision fatigue on food delivery apps: hundreds of listings force users to manually compare ratings, prices, and delivery times.',
        solution:
          'Uses MCP tool-calling to query live restaurant options from natural language cravings, remember delivery addresses, and streamline the checkout flow.',
        features: [
          'Natural-language craving discovery powered by Swiggy MCP',
          'Context-aware address memory and curated shortlists',
          'End-to-end conversational checkout experience deployed live',
        ],
        architecture:
          'Conversational frontend -> LLM tool-use orchestrator -> Swiggy MCP server integration.',
        techStack: ['Generative AI', 'LLMs', 'AI Agents', 'TypeScript', 'Next.js', 'REST APIs'],
        image: '/images/projects/swiggy-foodpilot.png',
        githubUrl: 'https://github.com/rishup9798/swiggy-foodpilot',
        liveUrl: 'https://swiggy-foodpilot.vercel.app/',
      },
      {
        id: 'meeting-summarizer',
        title: 'MeetingSummarizer',
        category: 'STRUCTURED LLM WORKFLOW',
        shortDesc:
          'Paste a messy meeting transcript and receive a clean, structured summary with key decisions and action items using LangChain, Gemini, and Pydantic.',
        overview:
          'MeetingSummarizer turns unstructured, noisy meeting transcripts into reliable, schema-validated summaries and action trackers.',
        problem:
          'Long raw transcripts bury critical decisions and owner action items in conversational filler.',
        solution:
          'Pairs Gemini LLM reasoning with LangChain and strict Pydantic output schemas so every summary guarantees structured decisions, owners, and next steps.',
        features: [
          'Schema-enforced structured outputs via Pydantic',
          'Decision extraction and actionable follow-up breakdown',
          'Clean interactive Streamlit interface for instant transcript processing',
        ],
        architecture:
          'Streamlit UI -> LangChain prompt pipeline -> Gemini model -> Pydantic structured output validator.',
        techStack: ['Python', 'LangChain', 'LLMs', 'Structured Outputs', 'Prompt Engineering'],
        image: '/images/projects/meeting-summarizer.png',
        githubUrl: 'https://github.com/rishup9798/MeetingSummarizer',
      },
    ],
  },
  {
    id: 'cloud-devops',
    doorNumber: 3,
    navLabel: 'Cloud & DevOps',
    doorTitle: 'CLOUD & DEVOPS',
    roomHeading: 'CLOUD & DEVOPS',
    description:
      'Building, deploying, and operating scalable applications with modern cloud infrastructure and automation.',
    accentColor: '#899a85',
    doorBaseColor: '#697865',
    doorHighlightColor: '#899a85',
    ambientGlow: 'rgba(137, 154, 133, 0.24)',
    skills: [
      {
        group: 'Cloud & Containers',
        items: ['AWS', 'Microsoft Azure', 'Docker', 'Docker Compose', 'Kubernetes', 'Minikube', 'Linux'],
      },
      {
        group: 'IaC, CI/CD & Observability',
        items: ['Terraform', 'Helm', 'CI/CD', 'GitHub Actions', 'Prometheus', 'Grafana', 'Cloud Deployment', 'Infrastructure Automation'],
      },
    ],
    projects: [
      {
        id: 'self-healing-k8s',
        title: 'Self-Healing Kubernetes Platform',
        category: 'AUTONOMOUS K8S RECOVERY',
        shortDesc:
          'Production-style Kubernetes platform that detects failing pods and bad releases, automatically rolls back unhealthy deployments with cooldowns, and measures recovery.',
        overview:
          'Goes beyond native Kubernetes pod restarts by detecting bad application releases, executing safe automated rollbacks, and measuring recovery latency.',
        problem:
          'Kubernetes restarts crashed pods natively, but it does not automatically decide when an entire release is unhealthy or prevent rollback thrashing.',
        solution:
          'Implements custom release-health evaluation with failure thresholds, cooldown windows, and attempt limits, paired with Prometheus/Grafana metrics and alerting.',
        features: [
          'Automated bad-release detection and rollback orchestration',
          'Cooldown timers and attempt limits to prevent automation thrashing',
          'Recovery-time measurement (MTTR) and real-time alerting',
        ],
        architecture:
          'Kubernetes cluster workloads -> health & metric probes -> autonomous rollback controller -> Prometheus/Grafana & alert hooks.',
        techStack: ['Kubernetes', 'Docker', 'Prometheus', 'Grafana', 'Linux', 'Infrastructure Automation'],
        image: '/images/projects/self-healing-k8s.png',
        githubUrl: 'https://github.com/rishup9798',
      },
      {
        id: 'aks-project',
        title: 'AKS Production-Grade Project',
        category: 'AZURE KUBERNETES & IAC',
        shortDesc:
          'Full DevOps stack on Microsoft Azure: Terraform provisions the AKS infrastructure, Helm deploys the app, GitHub Actions automates CI/CD, and Prometheus/Grafana observe it.',
        overview:
          'An end-to-end cloud-native infrastructure blueprint on Azure Kubernetes Service built with reproducible Infrastructure as Code and automated delivery.',
        problem:
          'Manual cloud cluster provisioning and ad-hoc deployments create configuration drift and blind spots in production observability.',
        solution:
          'Codifies Azure networking and AKS resources in Terraform, packages workloads with Helm charts, automates build/deploy via GitHub Actions, and instruments clusters with Prometheus & Grafana.',
        features: [
          'Terraform Infrastructure as Code for Azure & AKS',
          'Parameterized Helm chart deployments',
          'Automated GitHub Actions CI/CD pipeline',
          'Full Prometheus & Grafana cluster observability',
        ],
        architecture:
          'GitHub Actions CI/CD -> Container Registry -> Terraform-provisioned AKS -> Helm release -> Prometheus & Grafana.',
        techStack: ['Microsoft Azure', 'Kubernetes', 'Terraform', 'Helm', 'GitHub Actions', 'Prometheus', 'Grafana'],
        image: '/images/projects/aks-project.png',
        githubUrl: 'https://github.com/rishup9798/aks-project',
      },
      {
        id: 'opshandoff',
        title: 'OpsHandoff',
        category: 'INCIDENT & SHIFT OPERATIONS',
        shortDesc:
          'Engineering shift-handoff and incident coordination platform with live task tracking, carried-forward items, and incident timelines for reliability teams.',
        overview:
          'OpsHandoff gives DevOps and on-call engineering teams a structured workspace to hand off active tasks, unresolved incidents, and operational context between shifts.',
        problem:
          'Critical context gets lost across chat threads during shift transitions, leading to dropped follow-ups and slower incident resolution.',
        solution:
          'Provides a dedicated dashboard for shift tasks, carried-forward items, and incident logs with containerized deployment support.',
        features: [
          'Live shift dashboard with task and status tracking',
          'Carried-forward item continuity across shift handoffs',
          'Dedicated incident tracking and resolution workflow',
        ],
        architecture:
          'React dashboard -> Node.js / REST API service -> PostgreSQL persistence -> Dockerized deployment.',
        techStack: ['Docker', 'Docker Compose', 'CI/CD', 'React', 'Node.js', 'PostgreSQL'],
        image: '/images/projects/opshandoff.png',
        githubUrl: 'https://github.com/rishup9798/OpsHandoff',
      },
    ],
  },
];

export const STORY_TIMELINE: TimelineEntry[] = [
  {
    year: '2026',
    period: 'CURRENT · FINAL SEMESTER',
    role: 'AI/ML, GenAI & Full-Stack Builder',
    subtitle: 'B.Tech CSE Final Semester · Seeking Software Development Opportunity',
    bullets: [
      'Architecting multi-agent LLM applications (ShopMind AI, Swiggy FoodPilot, MeetingSummarizer) and leak-free ML platforms (Model Forge).',
      'Building production-style cloud & Kubernetes automation (Self-Healing K8s, Azure AKS with Terraform, Helm, and Prometheus/Grafana).',
      'Actively seeking full-time Software Development / AI Engineering opportunities where ownership and systems thinking matter.',
    ],
  },
  {
    year: '2026',
    period: 'FEB 2026 – MAR 2026',
    role: 'Event Safety Coordinator (Freelance)',
    subtitle: 'Marsh McLennan · Ampin Energy · Voltas (National Safety Month)',
    bullets: [
      'Coordinated on-ground safety operations and crowd management across 3 corporate events with 150+ attendees each.',
      'Partnered with venue leads to enforce real-time safety protocols, run interactive demonstrations, and maintain composure under pressure.',
    ],
  },
  {
    year: '2025',
    period: '2025 · SPECIALIZATION',
    role: 'Generative AI, Cloud & Data Systems',
    subtitle: 'NPTEL (IIT Hyderabad) · Udemy GenAI · Cloud & BI Projects',
    bullets: [
      'Completed Privacy & Security in Online Social Media (NPTEL · IIT Hyderabad) and Master Generative AI & AI Tools.',
      'Built computer vision safety systems (Drowsiness & Head-Nod Detector) and interactive Power BI analytics dashboards.',
    ],
  },
  {
    year: '2023',
    period: 'AUG 2023 – PRESENT',
    role: 'B.Tech in Computer Science & Engineering',
    subtitle: 'Lovely Professional University, Phagwara',
    bullets: [
      'Built strong foundations in Data Structures & Algorithms (C++/Java), Operating Systems, DBMS, and Computer Networks.',
      'Earned freeCodeCamp Responsive Web Design certification (Nov 2023) and shipped early DSA & web projects.',
    ],
  },
  {
    year: '2023',
    period: 'APR 2022 – MAR 2023',
    role: 'Higher Secondary (Class XII)',
    subtitle: 'Mar Gregorian Higher Secondary School, Bokaro',
    bullets: [
      'Completed Class XII with 79%, establishing the analytical and mathematical foundation for Computer Science.',
    ],
  },
];
