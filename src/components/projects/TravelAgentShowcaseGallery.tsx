import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Activity, BookOpen, Calendar, MapPin, Radio } from 'lucide-react';
import { aiTravelAgentCaseStudy } from '@/src/data/aiTravelAgentCaseStudy';
import { cn } from '@/src/lib/utils';

type ShowcaseTab = 'planner' | 'stream' | 'map-citations' | 'grafana';

export function TravelAgentShowcaseGallery() {
  const [tab, setTab] = useState<ShowcaseTab>('planner');
  const [activeShotIdx, setActiveShotIdx] = useState(0);
  const [failedSrcs, setFailedSrcs] = useState<Record<string, boolean>>({});
  const prefersReduced = useReducedMotion();

  const screenshots = aiTravelAgentCaseStudy.testingAndObservability.screenshots;
  const activeShot = screenshots[activeShotIdx] ?? screenshots[0];

  return (
    <div className="overflow-hidden rounded-3xl border border-white/[0.1] bg-[#0B0B0E] shadow-2xl">
      {/* Header chrome + screen switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] bg-[#111114] px-4 sm:px-6 py-3.5">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-white/[0.16]" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/[0.16]" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/[0.16]" />
          </div>
          <span className="font-mono text-xs text-[#A1A1AA]">
            AI Travel Agent · System &amp; Telemetry Surface
          </span>
        </div>

        <div
          role="tablist"
          aria-label="AI Travel Agent interface surfaces"
          className="flex flex-wrap items-center gap-1 rounded-xl border border-white/[0.08] bg-[#08080A] p-1"
        >
          {(
            [
              { id: 'planner', label: 'Itinerary & Budget', icon: Calendar },
              { id: 'stream', label: 'SSE Progress', icon: Radio },
              { id: 'map-citations', label: 'Map & Citations', icon: MapPin },
              { id: 'grafana', label: 'Grafana Captures', icon: Activity },
            ] as const
          ).map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTab(item.id)}
                className={cn(
                  'inline-flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0',
                  active
                    ? 'bg-[#18181D] text-[#F5F5F7] font-medium'
                    : 'text-[#A1A1AA] hover:text-[#F5F5F7]'
                )}
              >
                <Icon className="h-3.5 w-3.5 text-[#8B5CF6]" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Screen canvas */}
      <div className="p-5 sm:p-8 min-h-[320px]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={tab}
            initial={prefersReduced ? false : { opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -3 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
          >
            {tab === 'planner' ? (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.07] pb-3">
                  <div>
                    <p className="text-sm font-semibold text-[#F5F5F7]">
                      Five-Day Lisbon Plan (Budget &amp; Inventory Contract Preview)
                    </p>
                    <p className="text-xs text-[#A1A1AA]">
                      Tool-backed synthetic hotel quote · Unpriced activity costs preserved as null ·
                      Versioned edits
                    </p>
                  </div>
                  <span className="font-mono text-xs text-[#8B5CF6]">
                    budget_met: null (unpriced activities present)
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="rounded-xl border border-white/[0.07] bg-[#111114] p-4 space-y-2">
                    <p className="font-mono text-xs text-[#8B5CF6]">
                      Day 1 · Accommodation Quote
                    </p>
                    <p className="text-sm font-semibold text-[#F5F5F7]">
                      Total-Stay Synthetic Hotel
                    </p>
                    <p className="text-xs text-[#A1A1AA] leading-relaxed">
                      Price must match the stored quote inside tool_results within 0.01 and renders
                      an explicit synthetic inventory notice.
                    </p>
                  </div>

                  <div className="rounded-xl border border-white/[0.07] bg-[#111114] p-4 space-y-2">
                    <p className="font-mono text-xs text-[#8B5CF6]">
                      Day 2 · Grounded Activity
                    </p>
                    <p className="text-sm font-semibold text-[#F5F5F7]">
                      Museum / Neighborhood Stop
                    </p>
                    <p className="text-xs text-[#A1A1AA] leading-relaxed">
                      Venue names appear literally in cited Wikivoyage chunks; unknown entrance fees
                      remain null rather than assuming $0.
                    </p>
                  </div>

                  <div className="rounded-xl border border-white/[0.07] bg-[#111114] p-4 space-y-2">
                    <p className="font-mono text-xs text-[#8B5CF6]">
                      Version &amp; Preference Guard
                    </p>
                    <p className="text-sm font-semibold text-[#F5F5F7]">
                      Confirm Before Mutating
                    </p>
                    <p className="text-xs text-[#A1A1AA] leading-relaxed">
                      Edits isolate single-day diffs via byte equality on untouched days and stage
                      preference proposals until explicitly accepted.
                    </p>
                  </div>
                </div>
              </div>
            ) : tab === 'stream' ? (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.07] pb-3">
                  <p className="text-sm font-semibold text-[#F5F5F7]">
                    POST /api/chat/stream Event Lifecycle
                  </p>
                  <span className="font-mono text-xs text-[#8B5CF6]">
                    Bounded Queue (32) · 15s Heartbeats · Cancel on Disconnect
                  </span>
                </div>
                <div className="rounded-xl border border-white/[0.07] bg-[#08080A] p-4 font-mono text-xs text-[#D4D4D8] space-y-1.5 overflow-x-auto">
                  <p className="text-[#8B5CF6]">
                    event: message_start &rarr; &#123; request_id, trip_id &#125;
                  </p>
                  <p>
                    event: tool_start &rarr; &#123; call_id, tool: &quot;search_places&quot;,
                    arg_fields: [&quot;city&quot;, &quot;categories&quot;] &#125;
                  </p>
                  <p className="text-[#A1A1AA]">: heartbeat (emitted every 15s while waiting)</p>
                  <p>
                    event: tool_end &rarr; &#123; call_id, status: &quot;ok&quot;, elapsed_ms &#125;
                  </p>
                  <p>
                    event: itinerary_update &rarr; validated saved Itinerary + DayPatch diff
                  </p>
                  <p>event: citations &rarr; Wikivoyage excerpts + validated HTTP(S) URLs</p>
                  <p className="text-[#8B5CF6]">
                    event: done &rarr; &#123; message, usage, budget_met, preference_proposal &#125;
                  </p>
                </div>
                <p className="text-xs text-[#A1A1AA] leading-relaxed">
                  Intermediate model JSON stays buffered on the server so unvalidated prices or
                  malformed items cannot reach the client UI before passing validate_itinerary.
                </p>
              </div>
            ) : tab === 'map-citations' ? (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.07] pb-3">
                  <p className="text-sm font-semibold text-[#F5F5F7]">
                    Verified Coordinates &amp; Source Attribution Contract
                  </p>
                  <span className="font-mono text-xs text-[#8B5CF6]">
                    OpenStreetMap + Wikivoyage CC BY-SA 4.0
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="rounded-xl border border-white/[0.07] bg-[#111114] p-4 space-y-2">
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-[#8B5CF6]" />
                      <p className="text-sm font-semibold text-[#F5F5F7]">
                        Strict Mapping Proof
                      </p>
                    </div>
                    <p className="text-xs sm:text-sm text-[#D4D4D8] leading-relaxed">
                      Leaflet plots markers only when items carry finite coordinates tied to a
                      server coord_tool_result_id. Unlocated items remain listed under
                      &ldquo;locations not mapped&rdquo; rather than falling back to guessed pins.
                    </p>
                  </div>
                  <div className="rounded-xl border border-white/[0.07] bg-[#111114] p-4 space-y-2">
                    <div className="flex items-center gap-2">
                      <BookOpen className="h-4 w-4 text-[#8B5CF6]" />
                      <p className="text-sm font-semibold text-[#F5F5F7]">
                        Accessible Citation Panel
                      </p>
                    </div>
                    <p className="text-xs sm:text-sm text-[#D4D4D8] leading-relaxed">
                      Native dialog with Escape dismissal and focus restoration showing retrieved
                      text excerpts, validated HTTP(S) links, and CC BY-SA 4.0 / API attribution.
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.07] pb-3">
                  <div>
                    <p className="text-sm font-semibold text-[#F5F5F7]">
                      {activeShot.title}
                    </p>
                    <p className="text-xs text-[#A1A1AA]">{activeShot.caption}</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-1 rounded-lg border border-white/[0.08] bg-[#08080A] p-1">
                    {screenshots.map((shot, idx) => (
                      <button
                        key={shot.src}
                        type="button"
                        onClick={() => setActiveShotIdx(idx)}
                        className={cn(
                          'px-2.5 py-1 text-xs rounded-md transition-colors cursor-pointer whitespace-nowrap',
                          idx === activeShotIdx
                            ? 'bg-[#18181D] text-[#F5F5F7] font-medium'
                            : 'text-[#A1A1AA] hover:text-[#F5F5F7]'
                        )}
                      >
                        0{idx + 1}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="overflow-hidden rounded-xl border border-white/[0.08] bg-[#08080A]">
                  {failedSrcs[activeShot.src] ? (
                    <div className="flex h-56 items-center justify-center p-6 text-center text-xs text-[#A1A1AA]">
                      Grafana capture unavailable ({activeShot.title})
                    </div>
                  ) : (
                    <img
                      src={activeShot.src}
                      alt={activeShot.alt}
                      width={activeShot.width}
                      height={activeShot.height}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedSrcs((prev) => ({ ...prev, [activeShot.src]: true }))
                      }
                      className="w-full max-h-80 object-contain bg-[#0B0B0E] p-2"
                    />
                  )}
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Explicit Deployment & Evaluation Boundary Note */}
      <div className="border-t border-white/[0.08] bg-[#111114] px-5 sm:px-6 py-3">
        <p className="text-xs text-[#A1A1AA]">
          Evidence note: Telemetry screenshots come from repository{' '}
          <code className="font-mono text-[#E4E4E7]">docs/images/</code>. The public lightweight
          Vercel/Render/Neon frontend runs SQL full-text search without local embedding or
          reranking weights, and hosted planning has experienced free-tier provider request
          rejections.
        </p>
      </div>
    </div>
  );
}
