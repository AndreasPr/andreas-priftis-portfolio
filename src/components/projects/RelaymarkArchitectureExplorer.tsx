import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Maximize2, Minimize2, X } from 'lucide-react';
import {
  relaymarkCaseStudy,
  type RelaymarkArchitectureFlow,
} from '@/src/data/relaymarkCaseStudy';
import { BrandIcon } from '@/src/components/ui/BrandIcon';
import { useMotionCapabilities } from '@/src/lib/motion';
import { cn } from '@/src/lib/utils';

function getRelaymarkNodeBrand(nodeId: string): string | null {
  switch (nodeId) {
    case 'clients':
      return 'Next.js';
    case 'mcp-srv':
    case 'mcp-tools':
    case 'agent-client':
      return 'MCP';
    case 'fastapi-core':
    case 'api-authz':
      return 'FastAPI';
    case 'redis':
    case 'redis-sf':
      return 'Redis';
    case 'postgres':
    case 'pg-tx':
    case 'lifecycle-pg':
    case 'analytics-pg':
    case 'pg-isolated':
      return 'PostgreSQL';
    case 'workers':
    case 'stream-bus':
      return 'Kafka';
    default:
      return null;
  }
}

export function RelaymarkArchitectureExplorer() {
  const flows = relaymarkCaseStudy.architectureFlows;
  const [activeFlowId, setActiveFlowId] = useState<RelaymarkArchitectureFlow['id']>(
    flows[0].id
  );
  const [selectedNodeId, setSelectedNodeId] = useState<string>(flows[0].nodes[0].id);
  const [expanded, setExpanded] = useState(false);

  const { prefersReducedMotion, allowDecorativeMotion } = useMotionCapabilities();

  const activeFlow = flows.find((f) => f.id === activeFlowId) ?? flows[0];
  const selectedNode =
    activeFlow.nodes.find((n) => n.id === selectedNodeId) ?? activeFlow.nodes[0];

  useEffect(() => {
    setSelectedNodeId(activeFlow.nodes[0].id);
  }, [activeFlow]);

  useEffect(() => {
    if (!expanded) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setExpanded(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [expanded]);

  const diagramBody = (isModal: boolean) => {
    const incomingEdges = activeFlow.edges.filter((e) => e.to === selectedNode.id);
    const outgoingEdges = activeFlow.edges.filter((e) => e.from === selectedNode.id);

    return (
      <div className="space-y-6">
        {/* Flow selector tabs + Expand control */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div
            role="tablist"
            aria-label="Relaymark architecture diagrams"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-white/[0.08] bg-[#08080A] p-1"
          >
            {flows.map((flow, idx) => {
              const selected = flow.id === activeFlow.id;
              return (
                <button
                  key={flow.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveFlowId(flow.id)}
                  className={cn(
                    'px-3 py-1.5 text-xs rounded-lg transition-colors cursor-pointer whitespace-nowrap',
                    selected
                      ? 'bg-[#18181D] text-[#F5F5F7] font-medium'
                      : 'text-[#A1A1AA] hover:text-[#F5F5F7]'
                  )}
                >
                  <span className="font-mono text-[11px] text-[#8B5CF6] mr-1.5 tabular-nums">
                    0{idx + 1}
                  </span>
                  <span>{flow.title.replace(' Flow', '').replace(' Pipeline', '')}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
            aria-label={isModal ? 'Close expanded diagram' : 'Expand diagram'}
            className="inline-flex h-9 items-center gap-2 rounded-lg border border-white/[0.1] bg-[#18181D] px-3.5 text-xs font-medium text-[#F5F5F7] hover:border-white/[0.2] transition-colors cursor-pointer shrink-0 self-start sm:self-auto"
          >
            {isModal ? (
              <>
                <Minimize2 className="h-3.5 w-3.5 text-[#8B5CF6]" />
                <span>Collapse</span>
              </>
            ) : (
              <>
                <Maximize2 className="h-3.5 w-3.5 text-[#8B5CF6]" />
                <span>Expand Diagram</span>
              </>
            )}
          </button>
        </div>

        {/* Active flow summary */}
        <div className="space-y-1.5">
          <h3 className="text-xl sm:text-2xl font-semibold text-[#F5F5F7]">
            {activeFlow.title}
          </h3>
          <p className="text-sm text-[#A1A1AA] leading-relaxed max-w-3xl">
            {activeFlow.description}
          </p>
        </div>

        {/* Accessible SVG + Interactive Node Flow */}
        <div className="rounded-2xl border border-white/[0.08] bg-[#08080A] p-4 sm:p-6 overflow-x-auto">
          <div className="min-w-[640px]">
            <svg
              viewBox={`0 0 ${activeFlow.nodes.length * 190} 116`}
              className="w-full h-28"
              role="img"
              aria-label={`${activeFlow.title} flow diagram`}
            >
              {activeFlow.nodes.map((node, index) => {
                const x = index * 190 + 8;
                const width = 156;
                const isSelected = node.id === selectedNode.id;
                const hasNext = index < activeFlow.nodes.length - 1;
                const edgeLabel = activeFlow.edges[index]?.protocol;

                return (
                  <g key={node.id}>
                    {hasNext ? (
                      <>
                        <line
                          x1={x + width}
                          y1={56}
                          x2={x + 190}
                          y2={56}
                          stroke="rgba(139, 92, 246, 0.5)"
                          strokeWidth="1.5"
                        />
                        {allowDecorativeMotion ? (
                          <motion.circle
                            cx={x + width + 4}
                            cy={56}
                            r="2.4"
                            fill="#A78BFA"
                            animate={{ cx: [x + width + 2, x + 188] }}
                            transition={{
                              duration: 1.7,
                              delay: index * 0.25,
                              repeat: Infinity,
                              ease: 'linear',
                            }}
                          />
                        ) : null}
                        {edgeLabel ? (
                          <text
                            x={x + width + 17}
                            y={42}
                            textAnchor="middle"
                            fill="#A1A1AA"
                            fontSize="8.5"
                            fontFamily="monospace"
                          >
                            {edgeLabel.slice(0, 14)}
                          </text>
                        ) : null}
                      </>
                    ) : null}

                    <g
                      role="button"
                      tabIndex={0}
                      aria-label={`Inspect ${node.label}`}
                      onClick={() => setSelectedNodeId(node.id)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedNodeId(node.id);
                        }
                      }}
                      className="cursor-pointer focus:outline-none"
                    >
                      <rect
                        x={x}
                        y={22}
                        width={width}
                        height={68}
                        rx={12}
                        fill={isSelected ? '#18181D' : '#111114'}
                        stroke={isSelected ? '#8B5CF6' : 'rgba(255,255,255,0.14)'}
                        strokeWidth={isSelected ? '1.6' : '1'}
                      />
                      <text
                        x={x + 12}
                        y={42}
                        fill="#8B5CF6"
                        fontSize="9"
                        fontFamily="monospace"
                      >
                        {node.layer}
                      </text>
                      <text
                        x={x + 12}
                        y={62}
                        fill="#F5F5F7"
                        fontSize="11"
                        fontWeight="600"
                        fontFamily="sans-serif"
                      >
                        {node.label.length > 21
                          ? `${node.label.slice(0, 20)}…`
                          : node.label}
                      </text>
                    </g>
                  </g>
                );
              })}
            </svg>
          </div>
          <p className="mt-2 font-mono text-[11px] text-[#A1A1AA]">
            Select any component below or inside the diagram to inspect its runtime mechanism and failure behavior.
          </p>
        </div>

        {/* Component Selector Grid + Inspector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {activeFlow.nodes.map((node, index) => {
              const isSelected = node.id === selectedNode.id;
              const nodeBrand = getRelaymarkNodeBrand(node.id);
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => setSelectedNodeId(node.id)}
                  className={cn(
                    'rounded-xl border p-4 text-left transition-all duration-150 cursor-pointer',
                    isSelected
                      ? 'border-[#8B5CF6]/75 bg-[#18181D] shadow-[0_0_24px_-10px_rgba(139,92,246,0.5)]'
                      : 'border-white/[0.08] bg-[#0B0B0E] hover:border-white/[0.18]'
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] text-[#8B5CF6] tabular-nums">
                      0{index + 1} · {node.layer}
                    </span>
                    {nodeBrand ? <BrandIcon name={nodeBrand} size={14} /> : null}
                  </div>
                  <p className="mt-1 text-sm font-semibold text-[#F5F5F7]">{node.label}</p>
                  <p className="mt-1 text-xs text-[#A1A1AA] leading-relaxed">
                    {node.summary}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Detailed Component Inspector */}
          <div className="lg:col-span-5 rounded-2xl border border-white/[0.08] bg-[#0B0B0E] p-5 sm:p-6 min-h-[260px]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={`${activeFlow.id}-${selectedNode.id}`}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -3 }}
                transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-mono text-xs text-[#8B5CF6]">
                      Component Inspector · {selectedNode.layer}
                    </p>
                    {getRelaymarkNodeBrand(selectedNode.id) ? (
                      <BrandIcon name={getRelaymarkNodeBrand(selectedNode.id)!} size={18} />
                    ) : null}
                  </div>
                  <h4 className="mt-1 text-lg font-semibold text-[#F5F5F7]">
                    {selectedNode.label}
                  </h4>
                  <p className="mt-1 text-xs sm:text-sm text-[#D4D4D8] leading-relaxed">
                    {selectedNode.summary}
                  </p>
                </div>

                <div className="space-y-3 border-t border-white/[0.07] pt-4 text-xs leading-relaxed">
                  <div>
                    <p className="font-mono text-[#A1A1AA]">Runtime Mechanism</p>
                    <p className="mt-0.5 text-[#D4D4D8]">{selectedNode.mechanism}</p>
                  </div>
                  <div>
                    <p className="font-mono text-[#A1A1AA]">Failure &amp; Fallback Behavior</p>
                    <p className="mt-0.5 text-[#D4D4D8]">{selectedNode.failureBehavior}</p>
                  </div>
                </div>

                {incomingEdges.length > 0 || outgoingEdges.length > 0 ? (
                  <div className="border-t border-white/[0.07] pt-3 space-y-1.5">
                    <p className="font-mono text-[11px] text-[#A1A1AA]">Connected Edges</p>
                    <ul className="space-y-1 text-xs text-[#D4D4D8]">
                      {incomingEdges.map((edge) => {
                        const fromLabel =
                          activeFlow.nodes.find((n) => n.id === edge.from)?.label ?? edge.from;
                        return (
                          <li key={`in-${edge.from}`}>
                            <span className="text-[#A1A1AA]">In:</span> {fromLabel} →{' '}
                            <span className="font-mono text-[#8B5CF6]">{edge.protocol}</span>
                          </li>
                        );
                      })}
                      {outgoingEdges.map((edge) => {
                        const toLabel =
                          activeFlow.nodes.find((n) => n.id === edge.to)?.label ?? edge.to;
                        return (
                          <li key={`out-${edge.to}`}>
                            <span className="text-[#A1A1AA]">Out:</span> {toLabel} →{' '}
                            <span className="font-mono text-[#8B5CF6]">{edge.protocol}</span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ) : null}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    );
  };

  return (
    <>
      <div className="rounded-3xl border border-white/[0.08] bg-[#111114] p-6 sm:p-8">
        {diagramBody(false)}
      </div>

      {/* Expanded modal diagram view */}
      <AnimatePresence>
        {expanded ? (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Expanded Relaymark architecture diagram"
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-sm p-4 sm:p-8"
            onClick={() => setExpanded(false)}
          >
            <div
              className="mx-auto max-w-6xl rounded-3xl border border-white/[0.12] bg-[#111114] p-6 sm:p-8 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mb-4 flex items-center justify-between border-b border-white/[0.08] pb-4">
                <span className="font-mono text-xs text-[#8B5CF6]">
                  Expanded Architecture Inspector
                </span>
                <button
                  type="button"
                  onClick={() => setExpanded(false)}
                  aria-label="Close expanded diagram"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#A1A1AA] hover:bg-white/[0.06] hover:text-[#F5F5F7] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              {diagramBody(true)}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
