import type { ImportedCredentialRecord } from './types';

export type CredentialCategoryFilter =
  | 'All'
  | 'Earned Certifications'
  | 'Courses, Badges & Training'
  | 'Anthropic Academy'
  | 'Hands-On Learning'
  | 'In Progress';

export const credentialFilterOptions: CredentialCategoryFilter[] = [
  'All',
  'Earned Certifications',
  'Courses, Badges & Training',
  'Anthropic Academy',
  'Hands-On Learning',
  'In Progress',
];

export interface EarnedCertificationCard {
  id: string;
  title: string;
  issuer: string;
  tier: 'Professional' | 'Associate';
  domain: string;
  startedOn: string;
  finishedOn: string | null;
  validityNote: string;
  description: string;
  competencies: string[];
}

export const earnedCertificationsList: EarnedCertificationCard[] = [
  {
    id: 'aws-sa-pro',
    title: 'AWS Certified Solutions Architect – Professional',
    issuer: 'Amazon Web Services (AWS)',
    tier: 'Professional',
    domain: 'Enterprise Cloud Architecture',
    startedOn: 'Feb 2023',
    finishedOn: null,
    validityNote: 'Issued Feb 2023 · Export omits end date; active renewal status not inferred',
    description:
      'Advanced credential validating complex multi-account cloud architecture, migration planning, fault-tolerant distributed workloads, and cost/performance governance on AWS.',
    competencies: [
      'Multi-account organizational design, IAM boundaries, and hybrid networking',
      'High availability, disaster recovery, and resilient distributed data tiers',
      'Continuous workload cost optimization and architectural trade-off evaluation',
    ],
  },
  {
    id: 'aws-cloudops-assoc',
    title: 'AWS Certified CloudOps Engineer – Associate',
    issuer: 'Amazon Web Services (AWS)',
    tier: 'Associate',
    domain: 'Cloud Operations & Reliability',
    startedOn: 'Feb 2026',
    finishedOn: 'Feb 2029',
    validityNote: 'Active credential window: Feb 2026 – Feb 2029',
    description:
      'Operational credential covering production monitoring, alerting, automated remediation, compliance auditing, and availability engineering across AWS environments.',
    competencies: [
      'Telemetry collection, alert thresholds, and root-cause operational diagnostics',
      'Infrastructure automation, backup validation, and operational governance',
    ],
  },
  {
    id: 'aws-dev-assoc',
    title: 'AWS Certified Developer – Associate',
    issuer: 'Amazon Web Services (AWS)',
    tier: 'Associate',
    domain: 'Cloud-Native Engineering',
    startedOn: 'Dec 2022',
    finishedOn: null,
    validityNote: 'Issued Dec 2022 · Export omits end date; active renewal status not inferred',
    description:
      'Engineering credential focused on building, testing, securing, and deploying cloud-native applications, serverless APIs, caching layers, and CI/CD workflows.',
    competencies: [
      'Event-driven and API-backed application architectures with managed caching',
      'Automated build/deploy pipelines, structured logging, and distributed tracing',
    ],
  },
  {
    id: 'aws-sa-assoc',
    title: 'AWS Certified Solutions Architect – Associate',
    issuer: 'Amazon Web Services (AWS)',
    tier: 'Associate',
    domain: 'Cloud Infrastructure Design',
    startedOn: 'Jun 2021',
    finishedOn: null,
    validityNote: 'Issued Jun 2021 · Export omits end date; active renewal status not inferred',
    description:
      'Foundational architecture credential demonstrating the ability to design secure, resilient, and cost-conscious compute, storage, and VPC networking solutions on AWS.',
    competencies: [
      'Decoupled compute, managed relational/NoSQL data, and object storage patterns',
      'VPC subnetting, routing, least-privilege IAM, and TLS boundaries',
    ],
  },
];

/**
 * Complete 33 nonblank credentials, prep courses, knowledge badges, workshops, and language
 * qualifications integrated from the approved LinkedIn Certifications export.
 * Null fields (finishedOn, licenseNumber, INFOCOM issuer) are preserved cleanly and omitted in UI.
 */
export const importedCredentialsList: ImportedCredentialRecord[] = [
  {
    id: 'li-cert-aws-cloudops-assoc',
    name: 'AWS Certified CloudOps Engineer - Associate',
    issuer: 'Amazon Web Services (AWS)',
    startedOn: 'Feb 2026',
    finishedOn: 'Feb 2029',
    licenseNumber: null,
    category: 'Proctored AWS Certification',
    isProctoredVendorCertification: true,
    linkedShowcaseId: 'aws-cloudops-assoc',
  },
  {
    id: 'li-cert-databricks-aws-architect',
    name: 'AWS Databricks Platform Architect',
    issuer: 'Databricks',
    startedOn: 'Nov 2025',
    finishedOn: null,
    licenseNumber: null,
    category: 'Technical Courses & Exam Prep',
    isProctoredVendorCertification: false,
  },
  {
    id: 'li-cert-aws-badge-architecting',
    name: 'Architecting Knowledge Badge Assessment',
    issuer: 'Amazon Web Services (AWS)',
    startedOn: 'Mar 2024',
    finishedOn: null,
    licenseNumber: null,
    category: 'AWS Knowledge Badges',
    isProctoredVendorCertification: false,
  },
  {
    id: 'li-cert-aws-badge-compute',
    name: 'Compute Knowledge Badge Assessment',
    issuer: 'Amazon Web Services (AWS)',
    startedOn: 'Mar 2024',
    finishedOn: null,
    licenseNumber: null,
    category: 'AWS Knowledge Badges',
    isProctoredVendorCertification: false,
  },
  {
    id: 'li-cert-aws-cloud-quest',
    name: 'AWS Cloud Quest: Cloud Practitioner',
    issuer: 'Amazon Web Services (AWS)',
    startedOn: 'Mar 2023',
    finishedOn: null,
    licenseNumber: null,
    category: 'Technical Courses & Exam Prep',
    isProctoredVendorCertification: false,
  },
  {
    id: 'li-cert-aws-cp-essentials-day',
    name: 'AWS Cloud Practitioner Essentials Day',
    issuer: 'Amazon Web Services (AWS)',
    startedOn: 'Mar 2023',
    finishedOn: null,
    licenseNumber: null,
    category: 'Technical Courses & Exam Prep',
    isProctoredVendorCertification: false,
  },
  {
    id: 'li-cert-aws-sa-pro',
    name: 'AWS Certified Solutions Architect - Professional',
    issuer: 'Amazon Web Services (AWS)',
    startedOn: 'Feb 2023',
    finishedOn: null,
    licenseNumber: null,
    category: 'Proctored AWS Certification',
    isProctoredVendorCertification: true,
    linkedShowcaseId: 'aws-sa-pro',
  },
  {
    id: 'li-cert-udemy-sa-pro-prep',
    name: 'Ultimate AWS Certified Solutions Architect Professional',
    issuer: 'Udemy',
    startedOn: 'Jan 2023',
    finishedOn: null,
    licenseNumber: null,
    category: 'Technical Courses & Exam Prep',
    isProctoredVendorCertification: false,
  },
  {
    id: 'li-cert-aws-dev-assoc',
    name: 'AWS Certified Developer - Associate',
    issuer: 'Amazon Web Services (AWS)',
    startedOn: 'Dec 2022',
    finishedOn: null,
    licenseNumber: null,
    category: 'Proctored AWS Certification',
    isProctoredVendorCertification: true,
    linkedShowcaseId: 'aws-dev-assoc',
  },
  {
    id: 'li-cert-udemy-java-17',
    name: 'Java Programming Masterclass updated to Java 17',
    issuer: 'Udemy',
    startedOn: 'Dec 2022',
    finishedOn: null,
    licenseNumber: null,
    category: 'Technical Courses & Exam Prep',
    isProctoredVendorCertification: false,
  },
  {
    id: 'li-cert-udemy-dev-assoc-prep',
    name: 'Ultimate AWS Certified Developer Associate 2022',
    issuer: 'Udemy',
    startedOn: 'Apr 2022',
    finishedOn: null,
    licenseNumber: null,
    category: 'Technical Courses & Exam Prep',
    isProctoredVendorCertification: false,
  },
  {
    id: 'li-cert-aws-sa-assoc',
    name: 'AWS Certified Solutions Architect - Associate',
    issuer: 'Amazon Web Services (AWS)',
    startedOn: 'Jun 2021',
    finishedOn: null,
    licenseNumber: null,
    category: 'Proctored AWS Certification',
    isProctoredVendorCertification: true,
    linkedShowcaseId: 'aws-sa-assoc',
  },
  {
    id: 'li-cert-udemy-spring-boot',
    name: 'Spring Boot Microservices',
    issuer: 'Udemy',
    startedOn: 'Nov 2020',
    finishedOn: null,
    licenseNumber: null,
    category: 'Technical Courses & Exam Prep',
    isProctoredVendorCertification: false,
  },
  {
    id: 'li-cert-google-digital-workshop',
    name: 'Google Digital Workshop',
    issuer: 'Google',
    startedOn: 'Jul 2018',
    finishedOn: null,
    licenseNumber: null,
    category: 'Workshops, Business & Digital Marketing',
    isProctoredVendorCertification: false,
  },
  {
    id: 'li-cert-bitdegree-finance',
    name: 'Online Finance Video Courses: How to Master Business Finance',
    issuer: 'BitDegree',
    startedOn: 'Jul 2018',
    finishedOn: null,
    licenseNumber: null,
    category: 'Workshops, Business & Digital Marketing',
    isProctoredVendorCertification: false,
  },
  {
    id: 'li-cert-profit-point-trading',
    name: 'First Steps To Trading Success',
    issuer: 'Profit Point',
    startedOn: 'Jul 2018',
    finishedOn: null,
    licenseNumber: null,
    category: 'Workshops, Business & Digital Marketing',
    isProctoredVendorCertification: false,
  },
  {
    id: 'li-cert-udemy-time-management',
    name: 'Time Management for Entrepreneurs',
    issuer: 'Udemy',
    startedOn: 'May 2018',
    finishedOn: null,
    licenseNumber: null,
    category: 'Workshops, Business & Digital Marketing',
    isProctoredVendorCertification: false,
  },
  {
    id: 'li-cert-orange-grove-bd',
    name: 'Business Development for tech start-ups',
    issuer: 'Orange Grove Athens',
    startedOn: 'Mar 2018',
    finishedOn: null,
    licenseNumber: null,
    category: 'Workshops, Business & Digital Marketing',
    isProctoredVendorCertification: false,
  },
  {
    id: 'li-cert-udemy-buffer',
    name: 'Social Media Management Tool: Buffer',
    issuer: 'Udemy',
    startedOn: 'Mar 2018',
    finishedOn: null,
    licenseNumber: null,
    category: 'Workshops, Business & Digital Marketing',
    isProctoredVendorCertification: false,
  },
  {
    id: 'li-cert-keak-tourism-marketing',
    name: 'Tourism Marketing',
    issuer: 'KEAK',
    startedOn: 'Dec 2017',
    finishedOn: null,
    licenseNumber: null,
    category: 'Workshops, Business & Digital Marketing',
    isProctoredVendorCertification: false,
  },
  {
    id: 'li-cert-aiesec-youth-today',
    name: 'Youth Today - Explore Your Career',
    issuer: 'AIESEC',
    startedOn: 'Nov 2017',
    finishedOn: null,
    licenseNumber: null,
    category: 'Workshops, Business & Digital Marketing',
    isProctoredVendorCertification: false,
  },
  {
    id: 'li-cert-udemy-presentation-impact',
    name: 'How to Easily Structure your Presentation for Impact',
    issuer: 'Udemy',
    startedOn: 'Aug 2017',
    finishedOn: null,
    licenseNumber: null,
    category: 'Workshops, Business & Digital Marketing',
    isProctoredVendorCertification: false,
  },
  {
    id: 'li-cert-udemy-google-remarketing',
    name: 'Google Remarketing: Learn To Retarget Your Customers',
    issuer: 'Udemy',
    startedOn: 'Aug 2017',
    finishedOn: null,
    licenseNumber: null,
    category: 'Workshops, Business & Digital Marketing',
    isProctoredVendorCertification: false,
  },
  {
    id: 'li-cert-datacamp-python',
    name: 'Intro to Python for Data Science Course',
    issuer: 'DataCamp',
    startedOn: 'Jul 2017',
    finishedOn: null,
    licenseNumber: null,
    category: 'Technical Courses & Exam Prep',
    isProctoredVendorCertification: false,
  },
  {
    id: 'li-cert-innovathens-samsung-service',
    name: 'Samsung Service Lab for mobile phones',
    issuer: 'INNOVATHENS Technopolis City of Athens',
    startedOn: 'Jul 2017',
    finishedOn: null,
    licenseNumber: null,
    category: 'Workshops, Business & Digital Marketing',
    isProctoredVendorCertification: false,
  },
  {
    id: 'li-cert-innovathens-presentation',
    name: 'Presentation & Communication Skills - Thinking positively',
    issuer: 'INNOVATHENS Technopolis City of Athens',
    startedOn: 'Jun 2017',
    finishedOn: null,
    licenseNumber: null,
    category: 'Workshops, Business & Digital Marketing',
    isProctoredVendorCertification: false,
  },
  {
    id: 'li-cert-infocom',
    name: 'INFOCOM - Mobile Connected World',
    issuer: null,
    startedOn: 'May 2017',
    finishedOn: null,
    licenseNumber: null,
    category: 'Workshops, Business & Digital Marketing',
    isProctoredVendorCertification: false,
  },
  {
    id: 'li-cert-peempip-mentoring',
    name: 'Professional Development Webinar entitled Mentoring & Networking',
    issuer:
      'Panhellenic Association of Professional Translation Graduates of the Ionian University (PEEMPIP)',
    startedOn: 'Apr 2017',
    finishedOn: null,
    licenseNumber: null,
    category: 'Workshops, Business & Digital Marketing',
    isProctoredVendorCertification: false,
  },
  {
    id: 'li-cert-hoteltech',
    name: 'Hotel Tech',
    issuer: 'HOTELTechSystems',
    startedOn: 'Feb 2017',
    finishedOn: null,
    licenseNumber: null,
    category: 'Workshops, Business & Digital Marketing',
    isProctoredVendorCertification: false,
  },
  {
    id: 'li-cert-innovathens-market-yourself',
    name: 'Market Yourself-Samsung Labs',
    issuer: 'INNOVATHENS Technopolis City of Athens',
    startedOn: 'Feb 2017',
    finishedOn: null,
    licenseNumber: null,
    category: 'Workshops, Business & Digital Marketing',
    isProctoredVendorCertification: false,
  },
  {
    id: 'li-cert-google-greek-tourism',
    name: 'Grow Greek Tourism Online',
    issuer: 'Google',
    startedOn: 'Dec 2016',
    finishedOn: null,
    licenseNumber: null,
    category: 'Workshops, Business & Digital Marketing',
    isProctoredVendorCertification: false,
  },
  {
    id: 'li-cert-michigan-ecpe',
    name: 'Certificate of Proficiency in English',
    issuer: 'University of Michigan',
    startedOn: 'Dec 2014',
    finishedOn: null,
    licenseNumber: null,
    category: 'Language Qualifications',
    isProctoredVendorCertification: false,
  },
  {
    id: 'li-cert-michigan-ecce',
    name: 'Certification of Competency in English',
    issuer: 'University of Michigan',
    startedOn: 'May 2012',
    finishedOn: null,
    licenseNumber: null,
    category: 'Language Qualifications',
    isProctoredVendorCertification: false,
  },
];

export interface AnthropicCourseItem {
  id: string;
  title: string;
  issuer: string;
  credentialType: 'Course-Completion Track (Not a Vendor Certification)';
  completionStatus: string;
  summary: string;
  relatedProjectLink?: { label: string; to: string };
}

export const anthropicAcademyCourses: AnthropicCourseItem[] = [
  {
    id: 'claude-code-in-action',
    title: 'Claude Code in Action',
    issuer: 'Anthropic Academy (Separately Approved · Absent from LinkedIn CSV)',
    credentialType: 'Course-Completion Track (Not a Vendor Certification)',
    completionStatus:
      'Retained from separately approved profile records; absent from selected LinkedIn CSV export.',
    summary:
      'Covers practical agentic coding workflows, codebase navigation, test-driven iteration loops, and constrained tool permissions.',
  },
  {
    id: 'intro-to-mcp',
    title: 'Introduction to Model Context Protocol',
    issuer: 'Anthropic Academy (Separately Approved · Absent from LinkedIn CSV)',
    credentialType: 'Course-Completion Track (Not a Vendor Certification)',
    completionStatus:
      'Retained from separately approved profile records; absent from selected LinkedIn CSV export.',
    summary:
      'Focuses on exposing typed tools, structured schemas, and read/write authorization boundaries over the Model Context Protocol (applied directly in Relaymark).',
    relatedProjectLink: { label: 'Inspect Relaymark MCP Layer', to: '/projects/relaymark' },
  },
  {
    id: 'building-with-claude-api',
    title: 'Building with the Claude API',
    issuer: 'Anthropic Academy (Separately Approved · Absent from LinkedIn CSV)',
    credentialType: 'Course-Completion Track (Not a Vendor Certification)',
    completionStatus:
      'Retained from separately approved profile records; absent from selected LinkedIn CSV export.',
    summary:
      'Covers prompting mechanics, structured outputs, streaming tool calls, prompt evaluation, retrieval workflows, and caching (explored in AndreasPr/Claude-API).',
    relatedProjectLink: { label: 'View Claude-API Lab', to: '/projects' },
  },
  {
    id: 'claude-with-amazon-bedrock',
    title: 'Claude with Amazon Bedrock',
    issuer: 'Anthropic Academy (Separately Approved · Absent from LinkedIn CSV)',
    credentialType: 'Course-Completion Track (Not a Vendor Certification)',
    completionStatus:
      'Retained from separately approved profile records; absent from selected LinkedIn CSV export.',
    summary:
      'Examines calling Claude models through managed AWS Bedrock endpoints, IAM access controls, and production inference patterns.',
  },
];

export interface HandsOnLearningItem {
  id: string;
  title: string;
  platformOrContext: string;
  focus: string;
  practiceHighlights: string[];
  link?: { label: string; to: string; external?: boolean };
}

export const handsOnLearningItems: HandsOnLearningItem[] = [
  {
    id: 'kodekloud-linux',
    title: 'Linux Administration Labs — KodeKloud',
    platformOrContext: 'KodeKloud · Systems Administration',
    focus:
      'Hands-on practice across process management, filesystem permissions, networking diagnostics, systemd services, and shell troubleshooting.',
    practiceHighlights: [
      'Service configuration, journald inspection, and port/socket debugging',
      'User/permission boundaries, storage mounting, and bash automation',
    ],
  },
  {
    id: 'kodekloud-terraform',
    title: 'Terraform Labs — KodeKloud',
    platformOrContext: 'KodeKloud · Infrastructure as Code',
    focus:
      'Practical lab exercises designing declarative infrastructure modules, managing state locking, and running static security/lint checks.',
    practiceHighlights: [
      'Reusable module composition, variable validation, and state workflows',
      'Applied in Relaymark and AI Travel Agent via terraform validate, TFLint, and Checkov',
    ],
  },
  {
    id: 'k8s-ckad-practice',
    title: 'Kubernetes and CKAD practice',
    platformOrContext: 'ckad-journey Repository · Local kind Clusters',
    focus:
      'Topic-by-topic manifest authoring covering scheduling, multi-container Pod patterns, NetworkPolicies, SecurityContexts, Helm, and Kustomize.',
    practiceHighlights: [
      'Imperative kubectl workflows, readiness/liveness probes, and resource limits',
      'Local kind cluster chaos testing and Kubernetes deployment overlays',
    ],
    link: { label: 'View ckad-journey', to: 'https://github.com/AndreasPr/ckad-journey', external: true },
  },
  {
    id: 'applied-ai-experiments',
    title: 'Applied AI experiments',
    platformOrContext: 'AI Travel Agent · Relaymark · Claude-API',
    focus:
      'Building grounded RAG systems, hybrid search + reranking benchmarks, heuristic + LLM abuse triage, and MCP tool servers.',
    practiceHighlights: [
      '29-query retrieval benchmarking across Vector, BM25, FTS, RRF, and reranking',
      'Schema-validated model outputs paired with deterministic post-generation validators',
    ],
    link: { label: 'Inspect AI Case Studies', to: '/projects' },
  },
  {
    id: 'dsa-practice',
    title: 'Data Structures and Algorithms',
    platformOrContext: 'Core Computer Science Foundations',
    focus:
      'Continuous problem solving across trees, graphs, dynamic programming, concurrency primitives, indexing structures, and complexity analysis.',
    practiceHighlights: [
      'Graph traversal, bounded retry/backoff logic, and algorithmic trade-off analysis',
      'Clean Python and TypeScript problem-solving fluency for technical interviews',
    ],
  },
  {
    id: 'system-design-architecture',
    title: 'System Design and Software Architecture',
    platformOrContext: 'Distributed Systems & Architecture Studies',
    focus:
      'Working through cache consistency, event-driven decoupling, idempotency, multi-tenancy, optimistic locking, and observability architecture.',
    practiceHighlights: [
      'Documented Architecture Decision Records (ADRs) and threat models in flagship projects',
      'Failure-mode analysis covering broker stalls, Redis circuit breakers, and backpressure',
    ],
  },
];

export interface PendingCredentialItem {
  id: string;
  title: string;
  issuer: string;
  statusLabel: 'In Progress';
  focusSummary: string;
  supportingWork: string;
}

export const inProgressCredentials: PendingCredentialItem[] = [
  {
    id: 'pending-terraform-associate',
    title: 'HashiCorp Terraform Associate',
    issuer: 'HashiCorp (Separately Approved · Absent from LinkedIn CSV)',
    statusLabel: 'In Progress',
    focusSummary:
      'Preparing for certification while actively authoring and validating Terraform VPC, RDS, ElastiCache, and container orchestration modules across Relaymark and AI Travel Agent.',
    supportingWork:
      'Supported by KodeKloud Terraform Labs and automated TFLint / Checkov CI validation checks.',
  },
  {
    id: 'pending-ckad',
    title: 'Certified Kubernetes Application Developer (CKAD)',
    issuer: 'Cloud Native Computing Foundation (CNCF)',
    statusLabel: 'In Progress',
    focusSummary:
      'Actively preparing for the hands-on CNCF exam covering container design, multi-container Pods, deployment strategies, observability probes, and cluster security.',
    supportingWork:
      'Backed by structured manifests, Helm/Kustomize exercises, and chaos scripts in AndreasPr/ckad-journey.',
  },
  {
    id: 'pending-nvidia-ai-infra',
    title: 'NVIDIA AI Infrastructure and Operations',
    issuer: 'NVIDIA',
    statusLabel: 'In Progress',
    focusSummary:
      'Studying GPU infrastructure fundamentals, accelerated compute provisioning, AI workload scheduling, and operational observability.',
    supportingWork:
      'Complements cloud architecture background with hardware-aware AI deployment operations.',
  },
];
