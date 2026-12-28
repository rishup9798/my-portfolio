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
  mobileImage?: string;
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
    navLabel: 'AI, ML & Generative AI',
    doorTitle: 'AI / ML & GENERATIVE AI',
    roomHeading: 'AI / ML & GENERATIVE AI',
    description: 'Machine learning platforms and LLM agent products.',
    accentColor: '#4c6fa3',
    doorBaseColor: '#263d60',
    doorHighlightColor: '#365584',
    ambientGlow: 'rgba(38, 61, 96, 0.28)',
    skills: [{ group: 'AI & ML', items: ['Python', 'scikit-learn', 'SHAP', 'Feature Engineering'] },{ group: 'Generative AI', items: ['CrewAI', 'Claude API', 'MCP', 'Prompt Engineering'] },],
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
        image: '/images/projects/model-forge.jpg',
        githubUrl: 'https://github.com/rishup9798/model-forge',
        liveUrl: 'https://model-forge-1.vercel.app/',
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
        architecture: 'React frontend -> FastAPI -> Claude tool use -> Swiggy MCP; Supabase for sign-in.',
        techStack: ['Python', 'FastAPI', 'Claude API', 'MCP', 'React', 'TypeScript', 'Supabase'],
        image: '/images/projects/swiggy-foodpilot.jpg',
        githubUrl: 'https://github.com/rishup9798/swiggy-foodpilot',
        liveUrl: 'https://swiggy-foodpilot.vercel.app/',
      },
      {
        id: 'shopmind-ai',
        title: 'ShopMind AI',
        category: 'MULTI-AGENT RETAIL DEMO',
        shortDesc: 'A storefront and admin console where six AI agents make suggestions that a person approves. Payments are simulated.',
        overview: 'A demonstration retail system with a customer storefront and an admin console.',
        problem:
          'Traditional e-commerce search forces shoppers to manually filter dozens of tabs and compare conflicting specs.',
        solution: 'CrewAI agents behind a FastAPI service and a React front end. Without an API key they run in a labelled demo mode.',
        features: ['Six agents for content, pricing, sentiment, competitors, marketing and inventory', 'Human approval before any record changes', 'Simulated checkout'],
        architecture: 'React + TypeScript -> FastAPI -> CrewAI agents -> PostgreSQL.',
        techStack: ['Python', 'CrewAI', 'FastAPI', 'React', 'TypeScript', 'PostgreSQL', 'Docker'],
        image: '/images/projects/shopmind-ai.jpg',
        mobileImage: '/images/projects/shopmind-mobile.jpg',
        githubUrl: 'https://github.com/rishup9798/ShopMind-AI',
        liveUrl: 'https://shop-mind-ai-five.vercel.app/',
      },
    ],
  },
  {
    id: 'genai-software',
    doorNumber: 2,
    navLabel: 'Full-Stack & Backend',
    doorTitle: 'FULL-STACK & BACKEND ENGINEERING',
    roomHeading: 'FULL-STACK & BACKEND ENGINEERING',
    description: 'APIs, databases, real-time dashboards and apps.',
    accentColor: '#9e475e',
    doorBaseColor: '#584151',
    doorHighlightColor: '#6d4f64',
    ambientGlow: 'rgba(104, 28, 48, 0.28)',
    skills: [{ group: 'Backend', items: ['Node.js', 'Express', 'REST APIs', 'Socket.IO', 'PostgreSQL', 'MongoDB'] },{ group: 'Apps', items: ['React', 'TypeScript', 'Kotlin', 'Jetpack Compose'] },],
    projects: [
      {
        id: 'dhabaqueue',
        title: 'DhabaQueue',
        category: 'REAL-TIME RESTAURANT OPERATIONS',
        shortDesc: 'A queue, table and food-order system that takes customers in over WhatsApp.',
        overview: 'A full-stack restaurant operations app with a live staff dashboard.',
        problem: 'Walk-in customers wait without knowing what happens next, and staff track queues and tables by hand.',
        solution: 'WhatsApp intake, a real-time dashboard, table allocation and order tracking in one system.',
        features: ['AI extraction of name and party size', 'Live queue over Socket.IO', 'Smallest-fit table allocation', 'Staff login with JWT'],
        architecture: 'WhatsApp Cloud API -> Express -> PostgreSQL with Prisma -> Socket.IO -> React dashboard.',
        techStack: ['React', 'Node.js', 'Express', 'PostgreSQL', 'Prisma', 'Socket.IO'],
        image: '/images/projects/dhabaqueue.jpg',
        githubUrl: 'https://github.com/rishup9798/DhabaQueue',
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
        solution: 'A dashboard for shift handovers, carried-forward items and incidents, where the incoming engineer accepts each handover.',
        features: [
          'Live shift dashboard with task and status tracking',
          'Carried-forward item continuity across shift handoffs',
          'Dedicated incident tracking and resolution workflow',
        ],
        architecture: 'React -> Express REST API -> MongoDB.',
        techStack: ['MongoDB', 'Express', 'React', 'Node.js', 'JWT'],
        image: '/images/projects/opshandoff.jpg',
        mobileImage: '/images/projects/opshandoff-mobile.jpg',
        githubUrl: 'https://github.com/rishup9798/OpsHandoff',
      },
      {
        id: 'vexa',
        title: 'VEXA',
        category: 'VOICE-FIRST ANDROID APP',
        shortDesc: 'Speak a task in Hindi, Hinglish or English, send it by SMS and check the reply.',
        overview: 'An Android app, also called Awaaz Se Kaam, for delegating tasks by voice.',
        problem: 'Typing a task, picking a person and following up by hand is slow.',
        solution: 'Speech is turned into a structured task, sent by SMS, and the reply is classified by AI.',
        features: ['Voice task creation', 'Contact matching', 'SMS delegation', 'Done, partial, not done or needs review'],
        architecture: 'Kotlin and Compose app -> speech recognition -> LLM task extraction -> SMS -> reply analysis.',
        techStack: ['Kotlin', 'Jetpack Compose', 'Speech-to-Text', 'LLM', 'SMS'],
        image: '',
        githubUrl: 'https://github.com/rishup9798/VEXA',
      },
    ],
  },
  {
    id: 'cloud-devops',
    doorNumber: 3,
    navLabel: 'Cloud & DevOps',
    doorTitle: 'CLOUD & DEVOPS',
    roomHeading: 'CLOUD & DEVOPS',
    description: 'Infrastructure, delivery pipelines and hosted applications.',
    accentColor: '#899a85',
    doorBaseColor: '#697865',
    doorHighlightColor: '#899a85',
    ambientGlow: 'rgba(137, 154, 133, 0.24)',
    skills: [{ group: 'Cloud', items: ['Azure', 'AKS', 'Azure App Service', 'Azure SQL', 'Terraform'] },{ group: 'Delivery', items: ['Docker', 'Kubernetes', 'Helm', 'GitHub Actions'] },],
    projects: [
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
        image: '',
        githubUrl: 'https://github.com/rishup9798/aks-project',
      },
      {
        id: 'meal-planner',
        title: 'Azure Cloud Meal Planner',
        category: 'CLOUD APPLICATION',
        shortDesc: 'A Flask recipe and weekly meal planner built to run on Azure.',
        overview: 'A web app for recipes, ingredients and weekly plans, deployed through Azure.',
        problem: 'Recipes, ingredients and weekly plans need one shared, hosted place.',
        solution: 'A Flask app and JSON API backed by Azure SQL Database.',
        features: ['Recipes and ingredients', 'Weekly planner', 'REST API', 'GitHub Actions workflow'],
        architecture: 'GitHub -> Azure App Service (Flask) -> Azure SQL Database.',
        techStack: ['Python', 'Flask', 'Azure App Service', 'Azure SQL', 'GitHub Actions'],
        image: '/images/projects/meal-planner.jpg',
        githubUrl: 'https://github.com/rishup9798/meal-planner',
        liveUrl: 'https://meal-planner-rishu-f2d4c7hyawc9gyat.centralindia-01.azurewebsites.net/ui',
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
      'Architecting multi-agent LLM applications (ShopMind AI, Swiggy FoodPilot) and leak-free ML platforms (Model Forge).',
      'Building production-style cloud & Kubernetes automation (Azure AKS with Terraform, Helm, and Prometheus/Grafana).',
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
