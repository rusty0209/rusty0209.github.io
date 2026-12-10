export const profile = {
  name: 'Rusty Parker',
  role: 'Machine Learning Engineer',
  focus: 'Search relevance, ranking & evaluation',
  location: 'San Diego, CA',
  email: 'rusty0209@gmail.com',
  phone: '917-373-5375',
  summary:
    'Machine Learning Engineer with three years building search relevance systems at ServiceNow, where I improved recall by 10% on a production re-ranking epic and invented the Q2Q metric now used to evaluate query rewriting. I work across the full relevance stack: feature vector generation, training models against IR metrics, and integrating LLM rerankers into automated pipelines.',
  thesis:
    'Built increasingly sophisticated ML and GenAI systems to improve ServiceNow AI Search — from relevance labeling and neural reranking, through conversational query understanding and ranking optimization, to production-scale evaluation and mining real user search behavior for new search signals.',
} as const;

export const stats = [
  { value: '10%', label: 'recall gain', detail: 'production re-ranking epic' },
  { value: '30', label: 'tracked projects', detail: '2023 – 2026' },
  { value: '3 yrs', label: 'at ServiceNow', detail: 'platform → search ML' },
  { value: 'Q2Q', label: 'metric author', detail: 'query-rewrite evaluation' },
] as const;

export type Experience = {
  organization: string;
  location: string;
  title: string;
  period: string;
  current?: boolean;
  bullets: string[];
};

export const experience: Experience[] = [
  {
    organization: 'ServiceNow',
    location: 'San Diego, CA',
    title: 'Machine Learning Engineer',
    period: 'Jun 2023 – Sep 28, 2026',
    current: true,
    bullets: [
      'Improved recall by 10% on a popularity-signals boosting epic, applying traditional ML methods to search re-ranking.',
      'Co-led the Query Rewrite project: invented the Q2Q metric and a rewrite microjudge, and executed major prompt-tuning design changes.',
      'Designed a framework automating feature vector generation for search, using Python, GraphQL, and AIS backend POST requests.',
      'Trained ML models to optimize IR metrics (recall, precision, MRR), proving the value of an experimental feature vector set on public IR datasets.',
      'Built a FastAPI REST endpoint serving multiple LLMs via Docker on AWS SageMaker JumpStart; implemented the sliding-window LLM reranker from arXiv:2304.09542.',
      'Curated Router datasets, developed auto-evaluation metrics, and co-designed a unit test framework for end-to-end search components.',
    ],
  },
  {
    organization: 'ServiceNow',
    location: 'San Diego, CA',
    title: 'Associate Software Engineer',
    period: 'Sep 2022 – Jun 2023',
    bullets: [
      'Removed idle caches from the ServiceNow platform layer to improve caching-layer efficiency, with proof of value via JMeter simulations.',
    ],
  },
  {
    organization: 'ServiceNow',
    location: 'Remote',
    title: 'Software Engineering Intern',
    period: 'Jun 2021 – Sep 2021',
    bullets: [
      'Reconfigured the UI with React, REST APIs, SQL, and the ServiceNow UI Framework, making components accessible via the platform and reducing code debt.',
    ],
  },
  {
    organization: 'Cornell University',
    location: 'Ithaca, NY',
    title: 'Undergraduate Research Assistant',
    period: 'Spring 2020 – Spring 2021',
    bullets: [
      'Built a variational quantum algorithm solving nonlinear PDEs in Python/Cirq; collaborated with IBM to run it in Qiskit on their supercomputer.',
    ],
  },
];

export type Education = {
  school: string;
  location?: string;
  program: string;
  period: string;
  note?: string;
};

export const education: Education[] = [
  {
    school: 'Virginia Tech',
    program: 'Applied Agentic AI: Systems Design & Impact',
    period: 'Current',
  },
  {
    school: 'NYU Tandon School of Engineering',
    location: 'Brooklyn, NY',
    program: 'Graduate Studies',
    period: 'Current',
  },
  {
    school: 'Cornell University',
    location: 'Ithaca, NY',
    program: 'B.S. Computer Science',
    period: 'Sep 2018 – May 2022',
    note: "Dean's List · GPA 3.65",
  },
];

export const awards = [
  {
    title: 'Winner, ML Competition',
    year: '2021',
    detail: 'Predicted COVID hospitalization rates across countries from a Kaggle dataset.',
  },
  {
    title: 'NYC crime rate prediction',
    year: '2022',
    detail: 'City-level crime forecasting project.',
  },
  {
    title: 'OCaml Pokemon game with AI opponent',
    year: '2021',
    detail: 'Functional-programming game with an adversarial opponent.',
  },
  {
    title: 'Android ventilator interface',
    year: '2020 – 2021',
    detail: 'Java interface built for The Ventilator Project.',
  },
];

export type Competency = { title: string; items: string[] };

export const competencies: Competency[] = [
  {
    title: 'Search relevance & information retrieval',
    items: [
      'Ranking and re-ranking',
      'Query rewriting',
      'Feature vector generation',
      'IR metrics (recall, precision, MRR)',
      'Offline evaluation',
    ],
  },
  {
    title: 'Applied LLM engineering',
    items: [
      'LLM-based data labeling',
      'LLM reranking',
      'Prompt tuning',
      'LLM-as-judge evaluation',
      'Serving Falcon 180B / Mistral 8x7B / Llama 2 70B',
    ],
  },
  {
    title: 'Machine learning',
    items: [
      'Model training against target metrics',
      'Dataset curation',
      'Auto-evaluation metric design',
      'Traditional ML for re-ranking',
    ],
  },
  {
    title: 'Engineering',
    items: [
      'Python, FastAPI, Docker',
      'AWS SageMaker JumpStart',
      'GraphQL, SQL, REST APIs',
      'Git',
      'Java, JavaScript / React',
    ],
  },
];

export const crossCutting: Competency[] = [
  {
    title: 'ML / data engineering',
    items: [
      'Python data pipelines',
      'JSON / JSONL processing',
      'Pandas',
      'Dataset generation and balancing',
      'Feature engineering',
      'Caching expensive computations',
      'Batch processing',
      'Large-scale experiment management',
    ],
  },
  {
    title: 'ML infrastructure',
    items: [
      'Docker',
      'FastAPI',
      'REST APIs',
      'Swagger / OpenAPI',
      'AWS SageMaker',
      'SageMaker JumpStart',
      'Hugging Face',
      'GPU inference',
      'Model serving',
    ],
  },
  {
    title: 'ServiceNow engineering',
    items: [
      'GlideRecord',
      'GlideAggregate',
      'Script Includes',
      'Background scripts',
      'ServiceNow Search APIs',
      'AI Search search profiles',
      'Knowledge Base / Catalog',
      'GenAI Skills',
      'Search telemetry',
    ],
  },
  {
    title: 'Search / information retrieval',
    items: [
      'BM25',
      'Semantic retrieval',
      'Embeddings',
      'DPR',
      'RRF',
      'Learning-to-rank',
      'Neural reranking',
      'Popularity & freshness signals',
      'Query rewriting & reformulation',
      'Search evaluation',
      'Relevance labeling',
    ],
  },
  {
    title: 'Evaluation',
    items: [
      'Precision / recall',
      'Recall@K / Hit@K',
      'MRR / NDCG',
      'F1 / log loss',
      'LLM-as-a-judge',
      'Ground-truth labeling',
      'Gain / loss analysis',
      'Baseline vs. experiment comparisons',
    ],
  },
];

export const careerArc = [
  {
    year: '2023',
    title: 'Foundations',
    from: 'Software engineering',
    chain: ['Search relevance', 'Embeddings', 'DPR', 'Initial ranking models', 'LLM experimentation'],
  },
  {
    year: '2024',
    title: 'Search ML + GenAI',
    from: 'Learning-to-rank',
    chain: ['Neural reranking', 'LLM relevance labeling', 'AutoEval', 'Conversational query rewriting'],
  },
  {
    year: '2025',
    title: 'Search optimization',
    from: 'Hybrid / RRF ranking',
    chain: ['Ranking signals', 'Popularity & freshness', 'Personalized recommendations', 'Production GenAI labeling'],
  },
  {
    year: '2026',
    title: 'Search intelligence',
    from: 'Multi-source evaluation',
    chain: ['LLM semantic judges', 'Experiment framework', 'Reformulation mining', 'Query / document signal mining'],
  },
] as const;

export const navLinks = [
  { label: 'Work', href: '/work' },
  { label: 'Rank Lab', href: '/rank-lab' },
  { label: 'About', href: '/#about' },
  { label: 'Resume', href: '/resume' },
] as const;