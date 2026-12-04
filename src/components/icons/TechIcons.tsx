import type { ReactElement } from 'react';
import { BrandIcon } from '../ui/BrandIcon';

export type TechIconKey =
  | 'react'
  | 'nextjs'
  | 'typescript'
  | 'javascript'
  | 'tailwind'
  | 'python'
  | 'go'
  | 'fastapi'
  | 'flask'
  | 'rest'
  | 'rag'
  | 'mcp'
  | 'embeddings'
  | 'agents'
  | 'evals'
  | 'postgresql'
  | 'pgvector'
  | 'redis'
  | 'kafka'
  | 'sql'
  | 'aws'
  | 'docker'
  | 'kubernetes'
  | 'terraform'
  | 'github-actions'
  | 'pytest'
  | 'opentelemetry'
  | 'prometheus'
  | 'grafana'
  | 'ai-tools';

const keyToBrandQuery: Record<TechIconKey, string> = {
  react: 'React',
  nextjs: 'Next.js',
  typescript: 'TypeScript',
  javascript: 'JavaScript',
  tailwind: 'Tailwind CSS',
  python: 'Python',
  go: 'Go',
  fastapi: 'FastAPI',
  flask: 'Flask',
  rest: 'REST APIs',
  rag: 'RAG',
  mcp: 'Model Context Protocol',
  embeddings: 'Embeddings',
  agents: 'Agentic systems',
  evals: 'Evaluation frameworks',
  postgresql: 'PostgreSQL',
  pgvector: 'pgvector',
  redis: 'Redis',
  kafka: 'Kafka',
  sql: 'SQL',
  aws: 'AWS',
  docker: 'Docker',
  kubernetes: 'Kubernetes',
  terraform: 'Terraform',
  'github-actions': 'GitHub Actions',
  pytest: 'pytest',
  opentelemetry: 'OpenTelemetry',
  prometheus: 'Prometheus',
  grafana: 'Grafana',
  'ai-tools': 'Claude Code',
};

export function TechIcon({
  name,
  label,
  size = 18,
}: {
  name: TechIconKey;
  label: string;
  size?: number;
}): ReactElement {
  return <BrandIcon name={keyToBrandQuery[name] ?? label} label={label} size={size} />;
}
