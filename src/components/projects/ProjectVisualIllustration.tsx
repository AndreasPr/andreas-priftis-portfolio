import { useState } from 'react';
import { BrandIcon } from '@/src/components/ui/BrandIcon';
import { cn } from '@/src/lib/utils';

export type IllustrationId =
  | 'relaymark'
  | 'claude-api'
  | 'ai-banking-app'
  | 'ckad-journey';

interface ArchitectureIllustrationProps {
  id: IllustrationId;
  caption: string;
  className?: string;
}

const diagramNodes: Record<
  IllustrationId,
  Array<{ label: string; sub: string; layer: string; brands?: string[] }>
> = {
  relaymark: [
    { layer: 'Surface', label: 'Next.js & MCP', sub: 'Workspaces + AI Tools', brands: ['Next.js', 'MCP'] },
    { layer: 'Gateway', label: 'FastAPI Core', sub: 'RBAC + Rate Limit', brands: ['FastAPI'] },
    { layer: 'Cache / DB', label: 'Redis + Postgres', sub: 'Fallback & Lifecycle', brands: ['Redis', 'PostgreSQL'] },
    { layer: 'Async AI', label: 'Kafka + Triage', sub: 'Clicks & Abuse Queue', brands: ['Kafka'] },
  ],
  'claude-api': [
    { layer: 'Notebooks', label: '001–006 Core', sub: 'Prompts & Evals', brands: ['Jupyter', 'Claude'] },
    { layer: 'Agents', label: '007–010 Tools', sub: 'Streaming & Search', brands: ['Claude', 'MCP'] },
    { layer: 'Retrieval', label: 'Hybrid RAG', sub: 'Vectors + BM25', brands: ['Python'] },
    { layer: 'Runtime', label: 'Caching & Bedrock', sub: 'CLI & Cloud Endpoint', brands: ['AWS'] },
  ],
  'ai-banking-app': [
    { layer: 'Client', label: 'Next.js 14 UI', sub: 'Radix + Chart.js', brands: ['Next.js', 'TypeScript'] },
    { layer: 'Actions', label: 'Zod Server Layer', sub: 'Validated Mutations', brands: ['Zod'] },
    { layer: 'Fintech', label: 'Plaid + Dwolla', sub: 'Sandbox Link & ACH' },
    { layer: 'BaaS / Ops', label: 'Appwrite + Sentry', sub: 'Auth, DB & Replay', brands: ['Appwrite', 'Sentry'] },
  ],
  'ckad-journey': [
    { layer: 'Workloads', label: 'Pods & Deployments', sub: 'Rolling / Recreate', brands: ['Kubernetes'] },
    { layer: 'Scheduling', label: 'Affinity & Taints', sub: 'Multi-Container Pods', brands: ['Docker'] },
    { layer: 'Security', label: 'NetPol & RBAC', sub: 'Probes & Secrets', brands: ['YAML'] },
    { layer: 'Packaging', label: 'Helm & Kustomize', sub: 'Overlay Manifests', brands: ['Helm'] },
  ],
};

export function ArchitectureIllustration({
  id,
  caption,
  className,
}: ArchitectureIllustrationProps) {
  const nodes = diagramNodes[id];

  return (
    <div
      className={cn(
        'overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0B0B0E]',
        className
      )}
    >
      <div className="bg-subtle-grid p-5 sm:p-6">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 items-stretch">
          {nodes.map((node, idx) => (
            <div
              key={node.label}
              className="relative rounded-xl border border-white/[0.08] bg-[#111114]/95 p-3.5 flex flex-col justify-between gap-2"
            >
              <div className="flex items-center justify-between gap-1">
                <span className="font-mono text-[10px] text-[#8B5CF6]">{node.layer}</span>
                <div className="flex items-center gap-1">
                  {node.brands?.map((brand) => (
                    <BrandIcon key={brand} name={brand} size={13} />
                  ))}
                  <span className="font-mono text-[10px] text-[#71717A] tabular-nums">
                    0{idx + 1}
                  </span>
                </div>
              </div>
              <div>
                <p className="text-xs sm:text-sm font-semibold text-[#F5F5F7] leading-snug">
                  {node.label}
                </p>
                <p className="mt-0.5 text-[11px] text-[#A1A1AA] leading-snug">{node.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-white/[0.07] bg-[#111114] px-4 py-2.5">
        <p className="font-mono text-[11px] text-[#A1A1AA] truncate">{caption}</p>
      </div>
    </div>
  );
}

interface GenuineProjectImageProps {
  src: string;
  alt: string;
  caption: string;
  width?: number;
  height?: number;
  className?: string;
}

export function GenuineProjectImage({
  src,
  alt,
  caption,
  width,
  height,
  className,
}: GenuineProjectImageProps) {
  const [failed, setFailed] = useState(false);

  return (
    <figure
      className={cn(
        'overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0B0B0E]',
        className
      )}
    >
      <div className="overflow-hidden bg-[#08080A] p-3">
        {failed ? (
          <div className="flex h-48 items-center justify-center rounded-xl border border-white/[0.06] bg-[#111114] p-4 text-center text-xs text-[#A1A1AA]">
            Repository visual unavailable ({alt})
          </div>
        ) : (
          <img
            src={src}
            alt={alt}
            width={width}
            height={height}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="h-48 sm:h-56 w-full object-contain rounded-lg transition-transform duration-300 ease-out group-hover:scale-[1.015]"
          />
        )}
      </div>
      <figcaption className="border-t border-white/[0.07] bg-[#111114] px-4 py-2.5">
        <p className="font-mono text-[11px] text-[#A1A1AA] truncate">{caption}</p>
      </figcaption>
    </figure>
  );
}
