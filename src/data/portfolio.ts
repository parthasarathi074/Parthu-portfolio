export interface ProjectItem {
  id: string;
  title: string;
  category: 'agentic' | 'analytics' | 'ml';
  categoryLabel: string;
  repoUrl: string;
  liveUrl?: string;
  summary: string;
  problem: string;
  features: string[];
  stack: string[];
  methods: string[];
}

export interface SkillNode {
  name: string;
  description: string;
  appliedIn: string;
}

export interface SkillCategory {
  id: string;
  label: string;
  skills: SkillNode[];
}

export interface TimelineEntry {
  id: string;
  type: 'verified' | 'placeholder';
  badge: string;
  title: string;
  subtitle: string;
  detail: string;
}

export const OWNER = {
  name: 'Nitturi Partha Sarathi Reddy',
  subtitle: 'Engineering Intelligence. Building the Future.',
  closingLine: 'THE FORCE IS STRONG WITH THIS DEVELOPER.',
  githubUrl: 'https://github.com/parthasarathi074',
  linkedinUrl: 'https://www.linkedin.com/in/partha-sarathi-b92b88328/',
  email: 'nitturu.parthu1205@gmail.com',
  // Optional: place a licensed GLB model at public/models/darth-vader.glb and set true
  useCustomVaderModel: false,
  customVaderModelPath: '/models/darth-vader.glb',
  roles: [
    'Software Engineer / Python Developer',
    'AI/ML Engineer',
    'AI Agent Engineer',
    'Data Analyst'
  ]
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'sentinelagent',
    title: 'SentinelAgent',
    category: 'agentic',
    categoryLabel: 'Agentic AI Security',
    repoUrl: 'https://github.com/parthasarathi074/sentinelagent',
    summary:
      'Runtime security layer for multi-agent systems featuring edge authentication, authorization, event logging, micro-batch detection, and policy-driven quarantine.',
    problem:
      'Multi-agent systems exchange autonomous requests and tool calls at runtime, creating a need for unified edge authentication, policy enforcement, observability, and automated isolation of misbehaving agents.',
    features: [
      'Edge authentication and authorization enforcement for multi-agent traffic',
      'Structured runtime event logging across agent interactions',
      'Micro-batch anomaly detection pipeline',
      'Policy-driven quarantine controls to isolate misbehaving agents'
    ],
    stack: ['Python', 'TypeScript', 'Multi-Agent Systems', 'Policy Engine', 'Event Logging'],
    methods: [
      'Edge access control and authorization checks',
      'Structured runtime telemetry and event auditing',
      'Micro-batch inspection and policy-driven quarantine'
    ]
  },
  {
    id: 'aquapredict',
    title: 'AquaPredict',
    category: 'analytics',
    categoryLabel: 'Predictive Analytics',
    repoUrl: 'https://github.com/parthasarathi074/aquapredict',
    summary:
      'Predictive analytics platform for water data that pairs TypeScript application logic and data visualization with PostgreSQL processing to model aquatic trends.',
    problem:
      'Analyzing environmental water datasets requires combining structured database processing with clear predictive workflows and visual exploration to surface aquatic trends.',
    features: [
      'TypeScript application architecture paired with PostgreSQL and PL/pgSQL processing',
      'Aquatic trend modeling workflows on structured water datasets',
      'Interactive data visualization views for monitoring environmental patterns'
    ],
    stack: ['TypeScript', 'PostgreSQL', 'PL/pgSQL', 'Data Visualization', 'Predictive Modeling'],
    methods: [
      'Relational data processing with PostgreSQL and PL/pgSQL',
      'Structured predictive trend modeling on water datasets',
      'Interactive visual reporting of environmental patterns'
    ]
  },
  {
    id: 'stock-insight-engine',
    title: 'Stock Insight Engine',
    category: 'analytics',
    categoryLabel: 'Financial Analytics',
    repoUrl: 'https://github.com/parthasarathi074/stock-insight-engine',
    summary:
      'TypeScript engine designed to visualize financial market data, evaluate market trends, and support investment decision-making.',
    problem:
      'Interpreting fast-moving market data requires a structured interface that transforms raw price signals into clear trend evaluations and visual insights.',
    features: [
      'Interactive financial market data visualization engine',
      'Trend evaluation workflows for tracking market behavior',
      'Decision-support interface built with TypeScript'
    ],
    stack: ['TypeScript', 'Financial Analytics', 'Data Visualization', 'Trend Evaluation'],
    methods: [
      'Modular TypeScript data transformation and charting',
      'Market trend evaluation and comparative visual analysis',
      'Decision-support UI workflow design'
    ]
  },
  {
    id: 'movie-recommendations',
    title: 'Movie Recommendations & User Preferences (Big Data)',
    category: 'ml',
    categoryLabel: 'Big Data & ML',
    repoUrl:
      'https://github.com/parthasarathi074/-Movie-Recommendations-and-User-Preferences-Using-Big-Data',
    summary:
      'Recommendation engine analyzing user preferences and viewing patterns on large datasets to provide personalized suggestions with accuracy evaluation metrics.',
    problem:
      'Delivering relevant recommendations at scale requires processing large viewing-history datasets, modeling user preferences, and validating output quality with quantitative evaluation.',
    features: [
      'Analyzes user preferences and viewing patterns across large movie datasets',
      'Generates personalized movie recommendations',
      'Includes quantitative accuracy evaluation metrics in Jupyter Notebooks'
    ],
    stack: ['Python', 'Jupyter Notebook', 'Recommendation Systems', 'Big Data', 'Evaluation Metrics'],
    methods: [
      'Large-scale preference and viewing-pattern preprocessing',
      'Collaborative and preference-driven recommendation modeling',
      'Quantitative evaluation workflows in Jupyter Notebooks'
    ]
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'swe',
    label: 'Software Engineering',
    skills: [
      {
        name: 'Python',
        description: 'Primary language for backend APIs, AI/ML pipelines, and multi-agent tooling.',
        appliedIn: 'SentinelAgent, Movie Recommendations, FastAPI services'
      },
      {
        name: 'Java',
        description: 'Object-oriented systems programming and algorithmic engineering fundamentals.',
        appliedIn: 'Core software engineering & backend problem solving'
      },
      {
        name: 'FastAPI',
        description: 'Asynchronous Python framework for typed REST APIs and ML model serving.',
        appliedIn: 'AI inference backends and structured web APIs'
      },
      {
        name: 'Docker',
        description: 'Containerized workflows for reproducible development and clean deployments.',
        appliedIn: 'Service isolation for Python, TypeScript, and PostgreSQL stacks'
      },
      {
        name: 'REST APIs',
        description: 'Clean HTTP interface design with validation and predictable error contracts.',
        appliedIn: 'Full-stack analytical dashboards and agent services'
      },
      {
        name: 'Git & GitHub',
        description: 'Version control, branching workflows, and public open-source repositories.',
        appliedIn: 'All public projects at github.com/parthasarathi074'
      }
    ]
  },
  {
    id: 'aiml',
    label: 'AI / Machine Learning',
    skills: [
      {
        name: 'Scikit-learn',
        description: 'Classical machine learning pipelines, feature engineering, and validation.',
        appliedIn: 'Predictive modeling and recommendation evaluation'
      },
      {
        name: 'Pandas',
        description: 'Structured tabular data manipulation, cleaning, and exploratory analysis.',
        appliedIn: 'Large-scale dataset preprocessing'
      },
      {
        name: 'NumPy',
        description: 'Vectorized numerical arrays and matrix computations for ML models.',
        appliedIn: 'Similarity scoring and numerical modeling'
      },
      {
        name: 'Model Training',
        description: 'Iterative model experimentation, tuning, and validation workflows.',
        appliedIn: 'Predictive analytics and personalized recommendations'
      },
      {
        name: 'Preprocessing',
        description: 'Data cleaning, normalization, encoding, and schema validation.',
        appliedIn: 'Production-ready ML data ingestion'
      },
      {
        name: 'Evaluation',
        description: 'Structured accuracy metrics and diagnostic performance checks.',
        appliedIn: 'Movie Recommendations evaluation benchmarks'
      }
    ]
  },
  {
    id: 'agentic',
    label: 'Agentic AI',
    skills: [
      {
        name: 'LLM APIs',
        description: 'Integrating foundation models into reliable software systems.',
        appliedIn: 'Agent reasoning and automated analytical workflows'
      },
      {
        name: 'LangChain',
        description: 'Composable prompt, retrieval, and tool orchestration pipelines.',
        appliedIn: 'LLM application workflows'
      },
      {
        name: 'LangGraph',
        description: 'Stateful multi-actor graph execution for controllable AI agents.',
        appliedIn: 'Multi-agent routing and deterministic state management'
      },
      {
        name: 'RAG',
        description: 'Retrieval-Augmented Generation grounding responses in verified documents.',
        appliedIn: 'Knowledge-backed assistant workflows'
      },
      {
        name: 'Tool Calling',
        description: 'Typed function execution connecting LLMs to APIs and databases.',
        appliedIn: 'Action-capable agent architectures'
      },
      {
        name: 'Agent Evaluation',
        description: 'Runtime observability, policy enforcement, and anomaly quarantine.',
        appliedIn: 'SentinelAgent multi-agent security layer'
      }
    ]
  },
  {
    id: 'data',
    label: 'Data Analytics',
    skills: [
      {
        name: 'SQL',
        description: 'Relational modeling, PostgreSQL / PL/pgSQL processing, and analytical queries.',
        appliedIn: 'AquaPredict aquatic trend processing'
      },
      {
        name: 'Excel',
        description: 'Structured spreadsheet modeling and exploratory reporting.',
        appliedIn: 'Data validation and business analysis'
      },
      {
        name: 'Power BI',
        description: 'Interactive executive dashboards and KPI visual reporting.',
        appliedIn: 'Decision-support visual analytics'
      },
      {
        name: 'Data Visualization',
        description: 'Interactive visual storytelling for financial and environmental datasets.',
        appliedIn: 'Stock Insight Engine and AquaPredict'
      }
    ]
  }
];

export const TIMELINE_ITEMS: TimelineEntry[] = [
  {
    id: 'tl-sentinel',
    type: 'verified',
    badge: 'Verified GitHub Project',
    title: 'SentinelAgent — Multi-Agent Runtime Security',
    subtitle: 'github.com/parthasarathi074/sentinelagent',
    detail:
      'Built a runtime security layer for multi-agent systems featuring edge authentication, authorization, event logging, micro-batch detection, and policy-driven quarantine.'
  },
  {
    id: 'tl-aqua',
    type: 'verified',
    badge: 'Verified GitHub Project',
    title: 'AquaPredict — Predictive Water Analytics Platform',
    subtitle: 'github.com/parthasarathi074/aquapredict',
    detail:
      'Paired TypeScript application logic and data visualization with PostgreSQL/PL/pgSQL processing to model aquatic trends.'
  },
  {
    id: 'tl-stock',
    type: 'verified',
    badge: 'Verified GitHub Project',
    title: 'Stock Insight Engine — Financial Trend Platform',
    subtitle: 'github.com/parthasarathi074/stock-insight-engine',
    detail:
      'Engineered a TypeScript engine to visualize financial market data, evaluate market trends, and support investment decision-making.'
  },
  {
    id: 'tl-movies',
    type: 'verified',
    badge: 'Verified GitHub Project',
    title: 'Movie Recommendations & User Preferences (Big Data)',
    subtitle: 'github.com/parthasarathi074/-Movie-Recommendations-and-User-Preferences-Using-Big-Data',
    detail:
      'Developed a recommendation engine analyzing user preferences and viewing patterns on large datasets with accuracy evaluation metrics.'
  },
  {
    id: 'tl-edu',
    type: 'placeholder',
    badge: 'Editable Placeholder — Education',
    title: '[Add Your Degree & Institution]',
    subtitle: '[Start Year – Graduation Year] · Edit in src/data/portfolio.ts',
    detail:
      'Replace this placeholder with your verified university, degree, and graduation timeline.'
  },
  {
    id: 'tl-intern',
    type: 'placeholder',
    badge: 'Editable Placeholder — Internships',
    title: '[Add Verified Internship or Engineering Experience]',
    subtitle: '[Organization · Dates] · Edit in src/data/portfolio.ts',
    detail: 'Insert verified internships or roles here. Remove this item if not applicable.'
  },
  {
    id: 'tl-certs',
    type: 'placeholder',
    badge: 'Editable Placeholder — Certifications & Achievements',
    title: '[Add Verified Certifications or Awards]',
    subtitle: '[Issuer · Year] · Edit in src/data/portfolio.ts',
    detail: 'Add verified technical certifications, competition placements, or awards here.'
  }
];
