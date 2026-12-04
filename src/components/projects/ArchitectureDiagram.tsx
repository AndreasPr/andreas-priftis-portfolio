import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import type { ProjectArchitectureEdge, ProjectArchitectureNode } from '@/src/data/types';
import { cn } from '@/src/lib/utils';

interface ArchitectureDiagramProps {
  title: string;
  summary: string;
  nodes: ProjectArchitectureNode[];
  edges: ProjectArchitectureEdge[];
}

const layerLabel: Record<ProjectArchitectureNode['layer'], string> = {
  client: 'Client Interface',
  api: 'Application Runtime',
  ai: 'AI & Retrieval',
  data: 'Persistence & Cache',
  infra: 'Async & Evaluation',
};

export function ArchitectureDiagram({
  title,
  summary,
  nodes,
  edges,
}: ArchitectureDiagramProps) {
  const [selectedId, setSelectedId] = useState<string>(nodes[0]?.id ?? '');
  const prefersReduced = useReducedMotion();

  const selectedNode = nodes.find((n) => n.id === selectedId) ?? nodes[0];
  const connectedEdges = edges.filter(
    (e) => e.from === selectedNode?.id || e.to === selectedNode?.id
  );

  return (
    <div className="rounded-2xl border border-white/[0.08] bg-[#111114] p-6 sm:p-8 space-y-6">
      <div className="space-y-2">
        <p className="font-mono text-xs text-[#8B5CF6]">System Architecture</p>
        <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#F5F5F7]">
          {title}
        </h3>
        <p className="text-sm text-[#A1A1AA] leading-relaxed max-w-3xl">{summary}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div
          className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3"
          role="list"
          aria-label={`${title} architecture nodes`}
        >
          {nodes.map((node, index) => {
            const isSelected = node.id === selectedNode?.id;
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => setSelectedId(node.id)}
                className={cn(
                  'rounded-xl border p-4 text-left transition-all duration-150 cursor-pointer active:scale-[0.99]',
                  isSelected
                    ? 'border-[#8B5CF6]/70 bg-[#18181D] shadow-[0_0_28px_-12px_rgba(139,92,246,0.5)]'
                    : 'border-white/[0.08] bg-[#0B0B0E] hover:border-white/[0.18]'
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] text-[#A1A1AA] tabular-nums">
                    0{index + 1} · {layerLabel[node.layer]}
                  </span>
                </div>
                <p className="mt-1.5 text-sm font-semibold text-[#F5F5F7]">{node.label}</p>
                <p className="mt-1 text-xs text-[#A1A1AA] leading-relaxed">{node.detail}</p>
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-5 rounded-xl border border-white/[0.08] bg-[#0B0B0E] p-5 min-h-[240px]">
          <AnimatePresence mode="wait" initial={false}>
            {selectedNode ? (
              <motion.div
                key={selectedNode.id}
                initial={prefersReduced ? false : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -3 }}
                transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-4"
              >
                <div>
                  <p className="font-mono text-xs text-[#8B5CF6]">
                    Selected Component · {layerLabel[selectedNode.layer]}
                  </p>
                  <h4 className="mt-1 text-lg font-semibold text-[#F5F5F7]">
                    {selectedNode.label}
                  </h4>
                  <p className="mt-1.5 text-sm text-[#A1A1AA] leading-relaxed">
                    {selectedNode.detail}
                  </p>
                </div>

                <div className="pt-3 border-t border-white/[0.07] space-y-2.5">
                  <p className="font-mono text-xs text-[#A1A1AA]">Data &amp; Control Flows</p>
                  {connectedEdges.length === 0 ? (
                    <p className="text-xs text-[#A1A1AA]">No direct edges recorded.</p>
                  ) : (
                    <ul className="space-y-2">
                      {connectedEdges.map((edge, idx) => {
                        const fromNode = nodes.find((n) => n.id === edge.from);
                        const toNode = nodes.find((n) => n.id === edge.to);
                        return (
                          <li
                            key={`${edge.from}-${edge.to}-${idx}`}
                            className="rounded-lg border border-white/[0.06] bg-[#111114] px-3 py-2 text-xs"
                          >
                            <span className="text-[#F5F5F7] font-medium">
                              {fromNode?.label} → {toNode?.label}
                            </span>
                            <span className="block mt-0.5 font-mono text-[11px] text-[#8B5CF6]">
                              {edge.label}
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
