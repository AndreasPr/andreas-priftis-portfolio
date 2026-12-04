import { useState } from 'react';
import { CheckCircle2, GitBranch } from 'lucide-react';
import { BrandIcon } from '@/src/components/ui/BrandIcon';
import { cn } from '@/src/lib/utils';

interface ProjectInteractivePreviewProps {
  slug: 'relaymark' | 'ai-travel-agent';
}

export function ProjectInteractivePreview({ slug }: ProjectInteractivePreviewProps) {
  if (slug === 'relaymark') {
    return <RelaymarkConsolePreview />;
  }
  return <TravelAgentConsolePreview />;
}

function RelaymarkConsolePreview() {
  const [tab, setTab] = useState<'workspaces' | 'abuse' | 'mcp'>('workspaces');

  return (
    <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0D0D10] shadow-2xl">
      {/* Window bar + interactive surface selector */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] bg-[#111114] px-4 py-3">
        <div className="flex items-center gap-2">
          <BrandIcon name="FastAPI" size={16} />
          <span className="font-mono text-xs text-[#F5F5F7]">
            Relaymark Architecture Surface
          </span>
        </div>

        <div className="flex items-center gap-1 rounded-lg bg-[#08080A] p-1 border border-white/[0.06]">
          <button
            type="button"
            onClick={() => setTab('workspaces')}
            className={cn(
              'px-2.5 py-1 text-xs rounded-md transition-colors cursor-pointer whitespace-nowrap',
              tab === 'workspaces'
                ? 'bg-[#18181D] text-[#F5F5F7] font-medium'
                : 'text-[#A1A1AA] hover:text-[#F5F5F7]'
            )}
          >
            Workspaces &amp; RBAC
          </button>
          <button
            type="button"
            onClick={() => setTab('abuse')}
            className={cn(
              'px-2.5 py-1 text-xs rounded-md transition-colors cursor-pointer whitespace-nowrap',
              tab === 'abuse'
                ? 'bg-[#18181D] text-[#F5F5F7] font-medium'
                : 'text-[#A1A1AA] hover:text-[#F5F5F7]'
            )}
          >
            Abuse Review
          </button>
          <button
            type="button"
            onClick={() => setTab('mcp')}
            className={cn(
              'px-2.5 py-1 text-xs rounded-md transition-colors cursor-pointer whitespace-nowrap',
              tab === 'mcp'
                ? 'bg-[#18181D] text-[#F5F5F7] font-medium'
                : 'text-[#A1A1AA] hover:text-[#F5F5F7]'
            )}
          >
            MCP Interface
          </button>
        </div>
      </div>

      {/* Surface body */}
      <div className="p-5 sm:p-6 min-h-[250px]">
        {tab === 'workspaces' ? (
          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs text-[#A1A1AA] border-b border-white/[0.06] pb-3">
              <span>Multi-tenant boundary model</span>
              <span className="font-mono text-[#E4E4E7]">PostgreSQL · Redis fallback</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="rounded-xl border border-white/[0.07] bg-[#111114] p-4">
                <p className="font-mono text-[11px] text-[#8B5CF6]">Tenant Isolation</p>
                <p className="mt-1.5 text-sm font-medium text-[#F5F5F7]">Scoped Workspaces</p>
                <p className="mt-1 text-xs text-[#A1A1AA] leading-relaxed">
                  Links, analytics streams, and review queues isolated per workspace.
                </p>
              </div>
              <div className="rounded-xl border border-white/[0.07] bg-[#111114] p-4">
                <p className="font-mono text-[11px] text-[#8B5CF6]">Access Control</p>
                <p className="mt-1.5 text-sm font-medium text-[#F5F5F7]">Role-Based Permissions</p>
                <p className="mt-1 text-xs text-[#A1A1AA] leading-relaxed">
                  Enforced consistently across REST endpoints and MCP agent operations.
                </p>
              </div>
              <div className="rounded-xl border border-white/[0.07] bg-[#111114] p-4">
                <p className="font-mono text-[11px] text-[#8B5CF6]">Redirect Path</p>
                <p className="mt-1.5 text-sm font-medium text-[#F5F5F7]">Cache Fallback</p>
                <p className="mt-1 text-xs text-[#A1A1AA] leading-relaxed">
                  Redis lookup with deterministic PostgreSQL fallback and Kafka analytics events.
                </p>
              </div>
            </div>
          </div>
        ) : tab === 'abuse' ? (
          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs text-[#A1A1AA] border-b border-white/[0.06] pb-3">
              <span className="inline-flex items-center gap-1.5 text-[#E4E4E7]">
                <BrandIcon name="Kafka" size={14} />
                Asynchronous LLM-Assisted Abuse Workflow
              </span>
              <span className="font-mono">Kafka consumer pipeline</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="rounded-xl border border-white/[0.07] bg-[#111114] p-4 space-y-2">
                <p className="font-mono text-[11px] text-[#A1A1AA]">Step 01 · Async Triage</p>
                <p className="text-sm font-medium text-[#F5F5F7]">
                  Kafka worker classifies destination risk
                </p>
                <p className="text-xs text-[#A1A1AA] leading-relaxed">
                  New or updated targets are queued asynchronously so link creation remains responsive.
                </p>
              </div>
              <div className="rounded-xl border border-white/[0.07] bg-[#111114] p-4 space-y-2">
                <p className="font-mono text-[11px] text-[#A1A1AA]">Step 02 · Operator Decision</p>
                <p className="text-sm font-medium text-[#F5F5F7]">
                  Explicit workspace review queue
                </p>
                <p className="text-xs text-[#A1A1AA] leading-relaxed">
                  Flagged records route to workspace reviewers with classification context for final adjudication.
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs text-[#A1A1AA] border-b border-white/[0.06] pb-3">
              <span className="inline-flex items-center gap-1.5 text-[#E4E4E7]">
                <BrandIcon name="MCP" size={14} />
                Model Context Protocol (MCP) Contract
              </span>
              <span className="font-mono">Automated quality checks</span>
            </div>
            <div className="rounded-xl border border-white/[0.07] bg-[#08080A] p-4 font-mono text-xs leading-relaxed text-[#D4D4D8] overflow-x-auto">
              <div className="text-[#8B5CF6]">mcp_server.tools:</div>
              <div className="mt-1">• workspace.links.create(slug, target_url, role_context)</div>
              <div>• workspace.analytics.summarize(workspace_id, window)</div>
              <div>• workspace.abuse_review.list_flagged(workspace_id)</div>
              <div className="mt-3 text-[#A1A1AA]">
                CI validates schema &amp; behavior parity across Python backend, Next.js frontend, and MCP tools.
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function TravelAgentConsolePreview() {
  const [tab, setTab] = useState<'planner' | 'confirmation' | 'benchmark'>('planner');

  return (
    <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0D0D10] shadow-2xl">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] bg-[#111114] px-4 py-3">
        <div className="flex items-center gap-2">
          <BrandIcon name="PostgreSQL" size={16} />
          <span className="font-mono text-xs text-[#F5F5F7]">
            AI Travel Agent Runtime Surface
          </span>
        </div>

        <div className="flex items-center gap-1 rounded-lg bg-[#08080A] p-1 border border-white/[0.06]">
          <button
            type="button"
            onClick={() => setTab('planner')}
            className={cn(
              'px-2.5 py-1 text-xs rounded-md transition-colors cursor-pointer whitespace-nowrap',
              tab === 'planner'
                ? 'bg-[#18181D] text-[#F5F5F7] font-medium'
                : 'text-[#A1A1AA] hover:text-[#F5F5F7]'
            )}
          >
            Bounded Planner
          </button>
          <button
            type="button"
            onClick={() => setTab('confirmation')}
            className={cn(
              'px-2.5 py-1 text-xs rounded-md transition-colors cursor-pointer whitespace-nowrap',
              tab === 'confirmation'
                ? 'bg-[#18181D] text-[#F5F5F7] font-medium'
                : 'text-[#A1A1AA] hover:text-[#F5F5F7]'
            )}
          >
            Preference Gate
          </button>
          <button
            type="button"
            onClick={() => setTab('benchmark')}
            className={cn(
              'px-2.5 py-1 text-xs rounded-md transition-colors cursor-pointer whitespace-nowrap',
              tab === 'benchmark'
                ? 'bg-[#18181D] text-[#F5F5F7] font-medium'
                : 'text-[#A1A1AA] hover:text-[#F5F5F7]'
            )}
          >
            84% Recall@5 Eval
          </button>
        </div>
      </div>

      <div className="p-5 sm:p-6 min-h-[250px]">
        {tab === 'planner' ? (
          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs text-[#A1A1AA] border-b border-white/[0.06] pb-3">
              <span>FastAPI · PostgreSQL + pgvector</span>
              <span className="font-mono text-[#E4E4E7]">Grounded &amp; Versioned</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="rounded-xl border border-white/[0.07] bg-[#111114] p-4">
                <p className="font-mono text-[11px] text-[#8B5CF6]">Budget Awareness</p>
                <p className="mt-1.5 text-sm font-medium text-[#F5F5F7]">Constraint Validation</p>
                <p className="mt-1 text-xs text-[#A1A1AA] leading-relaxed">
                  Itinerary proposals are validated against budget limits before surfacing to the user.
                </p>
              </div>
              <div className="rounded-xl border border-white/[0.07] bg-[#111114] p-4">
                <p className="font-mono text-[11px] text-[#8B5CF6]">Execution Safety</p>
                <p className="mt-1.5 text-sm font-medium text-[#F5F5F7]">Bounded Tool Calls</p>
                <p className="mt-1 text-xs text-[#A1A1AA] leading-relaxed">
                  Hard iteration caps bound agent tool invocations per turn to prevent runaway loops.
                </p>
              </div>
              <div className="rounded-xl border border-white/[0.07] bg-[#111114] p-4">
                <p className="font-mono text-[11px] text-[#8B5CF6]">Auditability</p>
                <p className="mt-1.5 text-sm font-medium text-[#F5F5F7]">Itinerary Versioning</p>
                <p className="mt-1 text-xs text-[#A1A1AA] leading-relaxed">
                  Each accepted plan revision persists as an explicit version with citation backing.
                </p>
              </div>
            </div>
          </div>
        ) : tab === 'confirmation' ? (
          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs text-[#A1A1AA] border-b border-white/[0.06] pb-3">
              <span className="inline-flex items-center gap-1.5 text-[#E4E4E7]">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#8B5CF6]" />
                Explicit Confirmation for User Preferences
              </span>
              <span className="font-mono inline-flex items-center gap-1">
                <GitBranch className="h-3.5 w-3.5" />
                Version-safe state
              </span>
            </div>
            <div className="rounded-xl border border-white/[0.07] bg-[#111114] p-4 space-y-2">
              <p className="text-sm font-medium text-[#F5F5F7]">
                Why explicit preference confirmation matters
              </p>
              <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
                Instead of silently mutating saved trip criteria from ambiguous chat turns, the
                planner proposes preference updates for explicit user confirmation before generating a
                new itinerary version.
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs text-[#A1A1AA] border-b border-white/[0.06] pb-3">
              <span>Verified Retrieval Benchmark</span>
              <span className="font-mono text-[#E4E4E7]">29 Labeled Queries · 8 Modes</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 tabular-nums">
              <div className="rounded-xl border border-white/[0.07] bg-[#111114] p-4">
                <p className="font-mono text-xs text-[#A1A1AA]">Top Mode</p>
                <p className="mt-1 text-2xl font-semibold text-[#F5F5F7]">84%</p>
                <p className="mt-1 text-xs text-[#8B5CF6]">Recall@5 (Hybrid + Rerank)</p>
              </div>
              <div className="rounded-xl border border-white/[0.07] bg-[#111114] p-4">
                <p className="font-mono text-xs text-[#A1A1AA]">Modes Tested</p>
                <p className="mt-1 text-2xl font-semibold text-[#F5F5F7]">8</p>
                <p className="mt-1 text-xs text-[#A1A1AA]">Retrieval configurations</p>
              </div>
              <div className="rounded-xl border border-white/[0.07] bg-[#111114] p-4">
                <p className="font-mono text-xs text-[#A1A1AA]">Eval Criteria</p>
                <p className="mt-1 text-2xl font-semibold text-[#F5F5F7]">29</p>
                <p className="mt-1 text-xs text-[#A1A1AA]">Queries · Checks · Citations · Latency</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
