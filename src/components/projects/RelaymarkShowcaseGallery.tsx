import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { BarChart3, Link2, ShieldAlert, Terminal } from 'lucide-react';
import { cn } from '@/src/lib/utils';

type ShowcaseScreen = 'links' | 'analytics' | 'abuse' | 'mcp';

const sampleWorkspaceLinks = [
  {
    shortCode: 'rly/docs',
    destination: 'https://example.org/engineering/architecture',
    state: 'Active',
    access: 'Workspace Read/Write',
  },
  {
    shortCode: 'rly/launch',
    destination: 'https://example.org/product/release-notes',
    state: 'Active',
    access: 'Workspace Read/Write',
  },
  {
    shortCode: 'rly/auth-cb',
    destination: 'https://login.example.org/oauth?state=eyJ...',
    state: 'Flagged for Review',
    access: 'Human JWT Review',
  },
];

export function RelaymarkShowcaseGallery() {
  const [screen, setScreen] = useState<ShowcaseScreen>('links');
  const prefersReduced = useReducedMotion();

  return (
    <div className="overflow-hidden rounded-3xl border border-white/[0.1] bg-[#0B0B0E] shadow-2xl">
      {/* Browser chrome + surface switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] bg-[#111114] px-4 sm:px-6 py-3.5">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-white/[0.16]" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/[0.16]" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/[0.16]" />
          </div>
          <span className="font-mono text-xs text-[#A1A1AA]">
            Relaymark Interactive Product Surface
          </span>
        </div>

        <div
          role="tablist"
          aria-label="Relaymark product screens"
          className="flex flex-wrap items-center gap-1 rounded-xl border border-white/[0.08] bg-[#08080A] p-1"
        >
          {(
            [
              { id: 'links', label: 'Workspaces & Links', icon: Link2 },
              { id: 'analytics', label: 'Async Analytics', icon: BarChart3 },
              { id: 'abuse', label: 'Abuse Review', icon: ShieldAlert },
              { id: 'mcp', label: 'MCP Tools', icon: Terminal },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = screen === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setScreen(tab.id)}
                className={cn(
                  'inline-flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-lg transition-colors cursor-pointer whitespace-nowrap',
                  active
                    ? 'bg-[#18181D] text-[#F5F5F7] font-medium'
                    : 'text-[#A1A1AA] hover:text-[#F5F5F7]'
                )}
              >
                <Icon className="h-3.5 w-3.5 text-[#8B5CF6]" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Screen canvas */}
      <div className="p-5 sm:p-8 min-h-[290px]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={screen}
            initial={prefersReduced ? false : { opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -3 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
          >
            {screen === 'links' ? (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.07] pb-3">
                  <div>
                    <p className="text-sm font-semibold text-[#F5F5F7]">
                      Workspace Link Registry (Simulated Demo Structure)
                    </p>
                    <p className="text-xs text-[#A1A1AA]">
                      Scoped X-API-Key isolation · Random short codes · Lifecycle state
                    </p>
                  </div>
                  <span className="font-mono text-xs text-[#8B5CF6]">
                    GET /v1/workspaces/links
                  </span>
                </div>

                <div className="overflow-x-auto rounded-xl border border-white/[0.07]">
                  <table className="w-full text-left text-xs sm:text-sm">
                    <thead className="bg-[#111114] font-mono text-xs text-[#A1A1AA]">
                      <tr>
                        <th className="px-4 py-2.5">Short Code</th>
                        <th className="px-4 py-2.5">Destination</th>
                        <th className="px-4 py-2.5">Lifecycle State</th>
                        <th className="px-4 py-2.5">Scope Boundary</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/[0.06] text-[#D4D4D8]">
                      {sampleWorkspaceLinks.map((row) => (
                        <tr key={row.shortCode}>
                          <td className="px-4 py-3 font-mono text-[#F5F5F7]">
                            {row.shortCode}
                          </td>
                          <td className="px-4 py-3 font-mono text-xs text-[#A1A1AA]">
                            {row.destination}
                          </td>
                          <td className="px-4 py-3 text-xs">{row.state}</td>
                          <td className="px-4 py-3 font-mono text-xs text-[#8B5CF6]">
                            {row.access}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : screen === 'analytics' ? (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.07] pb-3">
                  <p className="text-sm font-semibold text-[#F5F5F7]">
                    Asynchronous Click Ingestion &amp; Idempotent Aggregation
                  </p>
                  <span className="font-mono text-xs text-[#8B5CF6]">
                    Kafka / Redis Streams Worker
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="rounded-xl border border-white/[0.07] bg-[#111114] p-4 space-y-1.5">
                    <p className="font-mono text-xs text-[#8B5CF6]">Redirect Emission</p>
                    <p className="text-sm font-semibold text-[#F5F5F7]">Bounded Queue</p>
                    <p className="text-xs text-[#A1A1AA] leading-relaxed">
                      Assigns stable event_id without blocking HTTP 307/302 redirect response.
                    </p>
                  </div>
                  <div className="rounded-xl border border-white/[0.07] bg-[#111114] p-4 space-y-1.5">
                    <p className="font-mono text-xs text-[#8B5CF6]">Worker Processing</p>
                    <p className="text-sm font-semibold text-[#F5F5F7]">Idempotent Upserts</p>
                    <p className="text-xs text-[#A1A1AA] leading-relaxed">
                      Deduplicates retried event deliveries so aggregate click counters stay accurate.
                    </p>
                  </div>
                  <div className="rounded-xl border border-white/[0.07] bg-[#111114] p-4 space-y-1.5">
                    <p className="font-mono text-xs text-[#8B5CF6]">Telemetry</p>
                    <p className="text-sm font-semibold text-[#F5F5F7]">Prometheus &amp; Grafana</p>
                    <p className="text-xs text-[#A1A1AA] leading-relaxed">
                      Tracks consumer lag, DLQ depth, and cache hit ratios in local/kind stacks.
                    </p>
                  </div>
                </div>
              </div>
            ) : screen === 'abuse' ? (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.07] pb-3">
                  <p className="text-sm font-semibold text-[#F5F5F7]">
                    Two-Stage Abuse Triage &amp; Human Moderation Queue
                  </p>
                  <span className="font-mono text-xs text-[#8B5CF6]">
                    Human JWT Required for Moderation
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="rounded-xl border border-white/[0.07] bg-[#111114] p-4 space-y-2">
                    <p className="font-mono text-xs text-[#8B5CF6]">
                      Stage 01 · Deterministic Heuristics
                    </p>
                    <p className="text-xs sm:text-sm text-[#D4D4D8] leading-relaxed">
                      Inspects lexical signals (homoglyphs, Punycode/IDN, IP literals, path depth,
                      high-entropy tokens, base64 queries) with zero destination crawling.
                    </p>
                  </div>
                  <div className="rounded-xl border border-white/[0.07] bg-[#111114] p-4 space-y-2">
                    <p className="font-mono text-xs text-[#8B5CF6]">
                      Stage 02 · Gray-Band LLM + Human Review
                    </p>
                    <p className="text-xs sm:text-sm text-[#D4D4D8] leading-relaxed">
                      Scores in the 0.15–0.65 gray band invoke schema-validated LLM classification
                      and route suspicious links to verified human operators.
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.07] pb-3">
                  <p className="text-sm font-semibold text-[#F5F5F7]">
                    MCP Server Tool Boundary (Read-Only by Default)
                  </p>
                  <span className="font-mono text-xs text-[#8B5CF6]">
                    API Transport · Audited Calls
                  </span>
                </div>
                <div className="rounded-xl border border-white/[0.07] bg-[#08080A] p-4 font-mono text-xs text-[#D4D4D8] space-y-1.5">
                  <p className="text-[#8B5CF6]"># Default read-only workspace tools</p>
                  <p>list_workspace_links(workspace_id, status_filter)</p>
                  <p>get_link_analytics(short_code, window_hours)</p>
                  <p>list_flagged_links(workspace_id)</p>
                  <p className="pt-2 text-[#A1A1AA]">
                    # Platform-admin moderation rejects API keys and requires verified human JWT.
                  </p>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Explicit Demo Evidence Disclosure */}
      <div className="border-t border-white/[0.08] bg-[#111114] px-5 sm:px-6 py-3">
        <p className="text-xs text-[#A1A1AA]">
          Note: The hosted Vercel frontend demo uses bundled sample data and simulated interactions;
          full backend persistence, Redis/Kafka workers, and Jaeger/Grafana run in the reproducible
          local Docker/kind stack.
        </p>
      </div>
    </div>
  );
}
