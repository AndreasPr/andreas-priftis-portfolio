import { useState, type ReactElement } from 'react';
import {
  Activity,
  ArrowLeftRight,
  Bot,
  Boxes,
  CheckCircle2,
  Code2,
  Cpu,
  Database,
  GitBranch,
  Layers,
  Network,
  Server,
  ShieldCheck,
  Terminal,
  Workflow,
} from 'lucide-react';
import { resolveBrandAsset } from '../../data/brand-assets';

export interface BrandIconProps {
  name: string;
  label?: string;
  size?: number;
  className?: string;
  surfaceMode?: 'dark' | 'light';
}

function getConceptFallbackIcon(normalized: string, className: string): ReactElement {
  if (normalized.includes('pgvector') || normalized.includes('sql') || normalized.includes('alembic')) {
    return <Database className={className} aria-hidden="true" />;
  }
  if (normalized.includes('embedding') || normalized.includes('rag') || normalized.includes('hybrid') || normalized.includes('rerank') || normalized.includes('bm25')) {
    return <Network className={className} aria-hidden="true" />;
  }
  if (normalized.includes('agent') || normalized.includes('tool') || normalized.includes('llm') || normalized.includes('prompt')) {
    return <Bot className={className} aria-hidden="true" />;
  }
  if (normalized.includes('eval') || normalized.includes('check') || normalized.includes('automated testing') || normalized.includes('code review')) {
    return <CheckCircle2 className={className} aria-hidden="true" />;
  }
  if (normalized.includes('guardrail') || normalized.includes('security')) {
    return <ShieldCheck className={className} aria-hidden="true" />;
  }
  if (normalized.includes('observability') || normalized.includes('performance') || normalized.includes('analysis')) {
    return <Activity className={className} aria-hidden="true" />;
  }
  if (normalized.includes('ci/cd') || normalized.includes('batch') || normalized.includes('async') || normalized.includes('event')) {
    return <Workflow className={className} aria-hidden="true" />;
  }
  if (normalized.includes('rest') || normalized.includes('plaid') || normalized.includes('dwolla') || normalized.includes('sse')) {
    return <ArrowLeftRight className={className} aria-hidden="true" />;
  }
  if (normalized.includes('microservice') || normalized.includes('kustomize')) {
    return <Boxes className={className} aria-hidden="true" />;
  }
  if (normalized.includes('kubectl') || normalized.includes('debug')) {
    return <Terminal className={className} aria-hidden="true" />;
  }
  if (normalized.includes('cache') || normalized.includes('infrastructure')) {
    return <Server className={className} aria-hidden="true" />;
  }
  if (normalized.includes('system design') || normalized.includes('pattern')) {
    return <Layers className={className} aria-hidden="true" />;
  }
  if (normalized.includes('git')) {
    return <GitBranch className={className} aria-hidden="true" />;
  }
  if (normalized.includes('ml') || normalized.includes('machine learning') || normalized.includes('ai')) {
    return <Cpu className={className} aria-hidden="true" />;
  }
  return <Code2 className={className} aria-hidden="true" />;
}

export function BrandIcon({
  name,
  label,
  size = 18,
  className = '',
  surfaceMode = 'dark',
}: BrandIconProps): ReactElement {
  const [failed, setFailed] = useState(false);
  const entry = resolveBrandAsset(name);
  const displayLabel = label ?? entry?.displayName ?? name;
  const src =
    surfaceMode === 'light' && entry?.lightThemeSrc
      ? entry.lightThemeSrc
      : entry?.localPath ?? null;

  if (entry && entry.status === 'verified' && src && !failed) {
    const needsPlate = Boolean(entry.needsLightPlate) && surfaceMode === 'dark';
    const platePad = size >= 24 ? 'p-1' : 'p-[2px]';
    const boxSize = needsPlate ? size + 4 : size;

    return (
      <span
        className={`inline-flex shrink-0 items-center justify-center ${
          needsPlate
            ? `rounded-[5px] bg-[#F5F5F7] ${platePad} ring-1 ring-black/10`
            : entry.darkCircleBorder
              ? 'rounded-full ring-1 ring-white/20'
              : ''
        } ${className}`}
        style={needsPlate ? { width: boxSize, height: boxSize } : undefined}
        title={displayLabel}
      >
        <img
          src={src}
          alt={entry.alt}
          width={size}
          height={size}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
          className="block shrink-0 object-contain select-none"
          style={{ width: size, height: size }}
        />
      </span>
    );
  }

  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center text-[#A1A1AA] ${className}`}
      title={displayLabel}
      role="img"
      aria-label={`${displayLabel} icon`}
    >
      {getConceptFallbackIcon(
        name.toLowerCase(),
        size <= 16 ? 'h-3.5 w-3.5' : size <= 20 ? 'h-4 w-4' : 'h-5 w-5',
      )}
    </span>
  );
}
