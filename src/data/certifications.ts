import type { CertificationItem } from './types';

export const certificationsData: CertificationItem[] = [
  {
    id: 'aws-sa-pro',
    title: 'AWS Certified Solutions Architect – Professional',
    issuer: 'Amazon Web Services',
    level: 'Professional',
    domain: 'Cloud Architecture',
    focusAreas: [
      'Multi-account enterprise cloud architecture',
      'High availability, fault tolerance, and disaster recovery',
      'Distributed workload cost and performance optimization',
    ],
  },
  {
    id: 'aws-sa-assoc',
    title: 'AWS Certified Solutions Architect – Associate',
    issuer: 'Amazon Web Services',
    level: 'Associate',
    domain: 'Cloud Architecture',
    focusAreas: [
      'Resilient compute, storage, and VPC networking design',
      'IAM boundaries and secure cloud primitives',
    ],
  },
  {
    id: 'aws-dev-assoc',
    title: 'AWS Certified Developer – Associate',
    issuer: 'Amazon Web Services',
    level: 'Associate',
    domain: 'Cloud Architecture',
    focusAreas: [
      'Cloud-native application development and CI/CD pipelines',
      'Serverless APIs, caching, and instrumentation',
    ],
  },
  {
    id: 'aws-cloudops-assoc',
    title: 'AWS Certified CloudOps Engineer – Associate',
    issuer: 'Amazon Web Services',
    level: 'Associate',
    domain: 'Cloud Architecture',
    focusAreas: [
      'Operational monitoring, logging, and reliability automation',
      'Production incident triage and governance controls',
    ],
  },
  {
    id: 'terraform-assoc',
    title: 'HashiCorp Terraform Associate (In Progress)',
    issuer: 'HashiCorp',
    level: 'In Progress',
    domain: 'Infrastructure as Code',
    focusAreas: [
      'Declarative infrastructure provisioning and state management',
      'Reusable modules and automated TFLint / Checkov validation',
    ],
  },
  {
    id: 'anthropic-academy',
    title: 'Anthropic Academy Training',
    issuer: 'Anthropic',
    level: 'Training Credential',
    domain: 'Applied AI',
    focusAreas: [
      'Claude API patterns and prompt engineering',
      'Tool use, agentic workflows, and evaluation methodology',
    ],
  },
];
