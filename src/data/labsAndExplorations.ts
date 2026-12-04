import type { AdditionalProjectItem } from './types';

export type PortfolioFilter =
  | 'All'
  | 'Full Stack'
  | 'Applied AI'
  | 'Distributed Systems'
  | 'Cloud & DevOps'
  | 'Client & Academic'
  | 'Experiments';

export const portfolioFilterOptions: PortfolioFilter[] = [
  'All',
  'Full Stack',
  'Applied AI',
  'Distributed Systems',
  'Cloud & DevOps',
  'Client & Academic',
  'Experiments',
];

export interface FlagshipShowcaseMeta {
  slug: 'relaymark' | 'ai-travel-agent';
  editorialNumber: string;
  originLabel: string;
  licenseNote: string;
  filters: PortfolioFilter[];
  previewKind: 'architecture-illustration' | 'genuine-telemetry';
  previewCaption: string;
  previewImageSrc?: string;
  previewImageAlt?: string;
  previewImageWidth?: number;
  previewImageHeight?: number;
  metricSummary: string;
  demoDisclaimer?: string;
}

export const flagshipShowcaseMeta: Record<'relaymark' | 'ai-travel-agent', FlagshipShowcaseMeta> = {
  relaymark: {
    slug: 'relaymark',
    editorialNumber: '01',
    originLabel: 'Original Engineering Product',
    licenseNote: 'Independently engineered · Architecture diagram from repository design',
    filters: ['Full Stack', 'Applied AI', 'Distributed Systems', 'Cloud & DevOps'],
    previewKind: 'architecture-illustration',
    previewCaption: 'Architecture Illustration · Relaymark Multi-Tenant & MCP Topology',
    metricSummary: '443 integration tests (93.67% coverage) · 4.1 ms p50 local k6 load profile',
    demoDisclaimer:
      'Public Vercel demo uses bundled sample data and simulated workflows.',
  },
  'ai-travel-agent': {
    slug: 'ai-travel-agent',
    editorialNumber: '02',
    originLabel: 'Original Engineering Product',
    licenseNote: 'MIT code · CC BY-SA 4.0 Wikivoyage · OSM / Open-Meteo / Frankfurter attribution',
    filters: ['Full Stack', 'Applied AI', 'Cloud & DevOps'],
    previewKind: 'genuine-telemetry',
    previewCaption:
      'Genuine Repository Capture · docs/images/eval-scores.png (Grafana Evaluation Snapshot)',
    previewImageSrc: '/assets/ai-travel-agent/eval-scores.png',
    previewImageAlt:
      'Grafana evaluation scores dashboard screenshot from the AI Travel Agent repository',
    previewImageWidth: 698,
    previewImageHeight: 309,
    metricSummary: '0.84 Recall@5 (Hybrid + Rerank, 29 queries) · 8 retrieval modes evaluated',
    demoDisclaimer:
      'Lightweight Vercel/Render/Neon demo runs SQL FTS; synthetic flights & hotels only.',
  },
};

export interface LabExplorationItem {
  id: 'claude-api' | 'ai-banking-app' | 'andreas-ecommerce' | 'ckad-journey';
  editorialNumber: string;
  name: string;
  originType:
    | 'Self-Directed Learning Lab'
    | 'Guided Implementation'
    | 'Guided Learning Project'
    | 'Certification Practice Repository';
  categoryLabel: string;
  filters: PortfolioFilter[];
  description: string;
  technologies: string[];
  learningObjectives: string[];
  repoUrl: string;
  verifiedDemoUrl?: string;
  demoNote: string;
  licenseAndAttribution: string;
  visualType: 'illustration' | 'genuine-screenshot';
  visualCaption: string;
  screenshotSrc?: string;
  screenshotAlt?: string;
  screenshotWidth?: number;
  screenshotHeight?: number;
}

export const labsAndExplorationsData: LabExplorationItem[] = [
  {
    id: 'claude-api',
    editorialNumber: '03',
    name: 'Claude API',
    originType: 'Self-Directed Learning Lab',
    categoryLabel: 'Applied AI · LLM Engineering Reference',
    filters: ['Applied AI', 'Experiments'],
    description:
      'Hands-on Python and Jupyter Notebook exploration (001–020) walking through Anthropic Claude API fundamentals through structured tool streaming, prompt evaluation, hybrid RAG, prompt caching, and AWS Bedrock parity.',
    technologies: ['Python', 'Jupyter Notebook', 'Anthropic Claude API', 'BM25', 'Embeddings', 'AWS Bedrock'],
    learningObjectives: [
      'System prompt shaping, temperature determinism, and systematic prompt evaluations (005_prompt_evals)',
      'Synchronous & streaming tool-use loops, built-in text editor, and web search integrations',
      'Chunking strategies, vector embeddings paired with BM25 hybrid retrieval, multimodal inputs, and prompt caching',
    ],
    repoUrl: 'https://github.com/AndreasPr/Claude-API',
    demoNote: 'Notebook & CLI reference repository; no hosted web deployment.',
    licenseAndAttribution:
      'Self-directed personal reference notebooks (no separate license file in repo); built against Anthropic Claude SDK and AWS Bedrock.',
    visualType: 'illustration',
    visualCaption: 'Architecture Illustration · 20-Notebook Progression & Bedrock CLI Flow',
  },
  {
    id: 'ai-banking-app',
    editorialNumber: '04',
    name: 'AI Banking App',
    originType: 'Guided Implementation',
    categoryLabel: 'Full-Stack Fintech · Sandbox Integrations',
    filters: ['Full Stack', 'Experiments'],
    description:
      'Guided full-stack fintech application built with Next.js 14 and TypeScript integrating Plaid Link sandbox bank connections, Dwolla ACH fund transfers, Appwrite persistence, and three-tier Sentry monitoring.',
    technologies: [
      'Next.js 14',
      'TypeScript',
      'Tailwind CSS',
      'Appwrite',
      'Plaid Link',
      'Dwolla ACH',
      'Sentry',
      'Zod',
    ],
    learningObjectives: [
      'End-to-end TypeScript Server Actions & Zod form validation across financial transfer flows',
      'Third-party sandbox OAuth & ACH orchestration via Plaid Link and Dwolla APIs',
      'Client, server, and edge runtime instrumentation with Sentry session replay',
    ],
    repoUrl: 'https://github.com/AndreasPr/AI-Banking-App',
    verifiedDemoUrl: 'https://ai-banking-app-rho.vercel.app/',
    demoNote: 'Verified live Vercel preview using Plaid/Dwolla sandbox credentials (no real money moved).',
    licenseAndAttribution:
      'Guided modern Next.js fintech architecture implementation (no separate license file in repo); uses Plaid/Dwolla sandbox environments.',
    visualType: 'illustration',
    visualCaption: 'Architecture Illustration · Next.js App Router, Appwrite & Plaid/Dwolla Sandbox',
  },
  {
    id: 'andreas-ecommerce',
    editorialNumber: '05',
    name: 'E-commerce Application',
    originType: 'Guided Learning Project',
    categoryLabel: 'Full-Stack Web · MERN Storefront',
    filters: ['Full Stack', 'Experiments'],
    description:
      'Early full-stack single-page storefront built with React, Redux-Saga, Express, and MongoDB featuring Google sign-in, JWT auth, Stripe/PayPal checkout flows, i18next translation, and CircleCI checks.',
    technologies: [
      'React',
      'Redux-Saga',
      'Node.js',
      'Express',
      'MongoDB',
      'Stripe',
      'PayPal',
      'CircleCI',
    ],
    learningObjectives: [
      'Client state orchestration with Redux-Saga, React Router, error boundaries, and PWA packaging',
      'JWT session flows alongside Google OAuth sign-in and multi-language i18next support',
      'Integrating payment gateway webhooks/checkouts (Stripe & PayPal) with Express & CircleCI',
    ],
    repoUrl: 'https://github.com/AndreasPr/andreas-ecommerce',
    demoNote: 'Legacy Heroku demo offline (HTTP 404); repository screenshots preserved below.',
    licenseAndAttribution:
      'Guided Create React App & MERN learning project (no separate license file in repo); credit to course-era ecommerce reference patterns.',
    visualType: 'genuine-screenshot',
    visualCaption: 'Genuine Repository Screenshot · photo1.PNG (Andreas. Storefront Categories)',
    screenshotSrc: '/assets/ecommerce-preview.webp',
    screenshotAlt:
      'Original storefront category grid screenshot from the AndreasPr/andreas-ecommerce repository',
    screenshotWidth: 1024,
    screenshotHeight: 444,
  },
  {
    id: 'ckad-journey',
    editorialNumber: '06',
    name: 'CKAD Journey',
    originType: 'Certification Practice Repository',
    categoryLabel: 'Cloud & DevOps · CNCF Kubernetes Prep',
    filters: ['Cloud & DevOps', 'Distributed Systems', 'Experiments'],
    description:
      'Topic-by-topic CNCF Certified Kubernetes Application Developer (CKAD) preparation repository containing hands-on YAML manifests, imperative kubectl references, Helm charts, Kustomize overlays, probes, and network policies.',
    technologies: ['Kubernetes', 'Docker', 'Helm', 'Kustomize', 'YAML', 'kubectl'],
    learningObjectives: [
      'Deployment lifecycle strategies (RollingUpdate, Recreate), resource quotas, and affinity/taint scheduling',
      'Multi-container Pod architectures (Sidecar, Init, Ambassador, Adapter) and readiness/liveness probes',
      'Cluster security & networking via SecurityContexts, ServiceAccounts, RBAC awareness, and NetworkPolicies',
    ],
    repoUrl: 'https://github.com/AndreasPr/ckad-journey',
    demoNote: 'Exam preparation & YAML manifest reference; designed for local kind/minikube practice.',
    licenseAndAttribution:
      'Personal certification study artifacts for the CNCF Certified Kubernetes Application Developer (CKAD) curriculum (no separate license file in repo).',
    visualType: 'illustration',
    visualCaption: 'Architecture Illustration · Kubernetes Scheduling, Networking & Packaging Domains',
  },
];

/**
 * Four additional nonblank projects integrated from the approved LinkedIn Projects export.
 * Client consulting engagements (Cognity S.A.) preserve confidential client descriptions cleanly
 * without inventing client names, repositories, metrics, screenshots, or demos.
 */
export const additionalProjectsData: AdditionalProjectItem[] = [
  {
    id: 'salesforce-marine-bunkers',
    editorialNumber: '07',
    title: 'Salesforce - Marine Bunkers & Lubricants Consulting Company',
    categoryLabel: 'Enterprise CRM · ERP-to-Service Cloud Integration',
    provenanceLabel: 'Professional Engagement (Cognity S.A.)',
    period: 'Dec 2019 – Mar 2020',
    startedOn: 'Dec 2019',
    finishedOn: 'Mar 2020',
    summary:
      'Salesforce implementation for a marine fuels & lubricants consulting client integrating SAP with Salesforce Service Cloud via automated data migration and scheduled batch processing.',
    description:
      'Salesforce implementation for Marine Company to integrate SAP to Salesforce Service Cloud. Created data migration strategies and solutions for the automated migration of complex datasets from one system to another while maintaining data integrity; designed and built critical business processes and workflows on the Salesforce platform; and created a Batch Scheduler to run on-demand processes at scheduled times to satisfy business requirements.',
    technologies: ['Salesforce Service Cloud', 'SAP Integration', 'Apex Batch Scheduler', 'Data Migration'],
    url: null,
    clientConfidentialityNote:
      'Presented as a professional engagement example from Cognity S.A.; client name and proprietary artifacts omitted.',
    relatedExperienceId: 'cognity-salesforce',
  },
  {
    id: 'salesforce-national-insurance',
    editorialNumber: '08',
    title: 'Salesforce – National Insurance Company',
    categoryLabel: 'Enterprise CRM · Workflows & Analytics Reporting',
    provenanceLabel: 'Professional Engagement (Cognity S.A.)',
    period: 'Nov 2019 – Feb 2020',
    startedOn: 'Nov 2019',
    finishedOn: 'Feb 2020',
    summary:
      'Salesforce CRM productivity engagement deriving technical user stories, custom fields, validation rules, and executive reports/dashboards.',
    description:
      'Salesforce implementation for the National Insurance Company of Greece in order to increase operational productivity. Created well-formed user stories derived from business requirements alongside stakeholder presentations; performed impact analysis on schema changes; implemented custom fields and validation rules; and authored operational reports and dashboards.',
    technologies: ['Salesforce CRM', 'Business Analysis', 'Validation Rules', 'Reports & Dashboards'],
    url: null,
    clientConfidentialityNote:
      'Presented as a professional engagement example from Cognity S.A.; no internal screens or confidential data exposed.',
    relatedExperienceId: 'cognity-salesforce',
  },
  {
    id: 'ziphost-web-hosting',
    editorialNumber: '09',
    title: 'Web Hosting Services - ziphost.gr',
    categoryLabel: 'Full-Stack Web · Hosting Portal & Control Panel',
    provenanceLabel: 'Web Engineering Engagement',
    period: 'Jun 2019 – Aug 2019',
    startedOn: 'Jun 2019',
    finishedOn: 'Aug 2019',
    summary:
      'Official customer portal for ZipHost (shared, reseller & VPS hosting) with Plesk control panel integration, MySQL order persistence, and browser caching.',
    description:
      'ZipHost is a web hosting provider offering shared, reseller, and VPS hosting services. Developed and designed the official website allowing clients to navigate and purchase hosting plans; integrated the Plesk control panel to streamline server and website administration; and incorporated persistent MySQL order storage, security hardening, and browser caching.',
    technologies: ['PHP', 'JavaScript', 'jQuery', 'HTML', 'CSS', 'Bootstrap', 'MySQL', 'Plesk', 'Caching'],
    url: 'https://ziphost.gr/',
  },
  {
    id: 'heart-disease-prediction-system',
    editorialNumber: '10',
    title: 'Heart Disease Prediction System',
    categoryLabel: 'Applied Machine Learning · B.S. Thesis',
    provenanceLabel: 'Academic Thesis Project (University of Piraeus)',
    period: 'Feb 2019 – Aug 2019',
    startedOn: 'Feb 2019',
    finishedOn: 'Aug 2019',
    summary:
      'University of Piraeus Bachelor’s Thesis focused on designing, developing, and evaluating a cardiovascular disease prediction system using machine learning algorithms.',
    description:
      "Bachelor's Thesis for the Department of Digital Systems at the University of Piraeus focused on the design, development, and testing of a prediction system for cardiovascular diseases by utilizing machine learning algorithms.",
    technologies: ['Machine Learning', 'Cardiovascular Risk Prediction', 'Model Evaluation', 'B.S. Thesis'],
    url: null,
    relatedEducationId: 'unipi-bs',
  },
];
