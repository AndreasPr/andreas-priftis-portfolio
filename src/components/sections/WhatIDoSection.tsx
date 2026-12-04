import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useMotionCapabilities } from '@/src/lib/motion';
import { Container } from '@/src/components/ui/Container';
import { SectionHeading } from '@/src/components/ui/SectionHeading';
import { SpotlightCard } from '@/src/components/ui/SpotlightCard';
import { Reveal } from '@/src/components/animations/Reveal';
import { cn } from '@/src/lib/utils';

export function WhatIDoSection() {
  const [apiTab, setApiTab] = useState<'ui' | 'api' | 'db'>('ui');
  const [aiMode, setAiMode] = useState<'hybrid' | 'bounded'>('hybrid');
  const [cloudStep, setCloudStep] = useState<'cache' | 'async'>('cache');
  const [qualityTool, setQualityTool] = useState<'pytest' | 'otel'>('pytest');
  const [teamContext, setTeamContext] = useState<'embs' | 'cognity'>('embs');
  const [learningFocus, setLearningFocus] = useState<'coursework' | 'certs'>('coursework');

  const { prefersReducedMotion, allowDecorativeMotion } = useMotionCapabilities();

  const tabTransition = prefersReducedMotion
    ? { duration: 0 }
    : { duration: 0.15, ease: [0.16, 1, 0.3, 1] as const };

  return (
    <section className="py-20 sm:py-28 border-t border-white/[0.06]">
      <Container>
        <Reveal>
          <SectionHeading
            kicker="What I Do"
            title="Engineering across"
            italicWord="disciplines"
            description="Interactive snapshots of how I design products, applied AI pipelines, cloud architectures, and engineering teams."
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5">
          {/* 1. Full-Stack Product Engineering */}
          <Reveal delay={0.03} className="lg:col-span-7">
            <SpotlightCard className="h-full rounded-3xl p-6 sm:p-7">
              <div className="flex h-full flex-col justify-between gap-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1.5 max-w-md">
                    <p className="font-mono text-xs text-[#8B5CF6]">01 · Product</p>
                    <h3 className="text-xl font-semibold text-[#F5F5F7]">
                      Full-Stack Product Engineering
                    </h3>
                    <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
                      Taking products from initial idea through React/Next.js interfaces, Python or Go
                      APIs, and PostgreSQL data models.
                    </p>
                  </div>

                  <div className="flex items-center gap-1 rounded-lg border border-white/[0.08] bg-[#08080A] p-1">
                    {(['ui', 'api', 'db'] as const).map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setApiTab(t)}
                        className={cn(
                          'px-2.5 py-1 font-mono text-[11px] rounded-md transition-colors cursor-pointer uppercase',
                          apiTab === t
                            ? 'bg-[#18181D] text-[#F5F5F7]'
                            : 'text-[#A1A1AA] hover:text-[#F5F5F7]'
                        )}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl border border-white/[0.07] bg-[#09090C] p-4 font-mono text-xs text-[#D4D4D8] min-h-[68px]">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={apiTab}
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 3 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -3 }}
                      transition={tabTransition}
                      className="space-y-1.5"
                    >
                      {apiTab === 'ui' ? (
                        <>
                          <p className="text-[#8B5CF6]">Next.js · React · TypeScript · Tailwind CSS</p>
                          <p>Typed components, accessible controls, optimistic UI state.</p>
                        </>
                      ) : apiTab === 'api' ? (
                        <>
                          <p className="text-[#8B5CF6]">FastAPI · Flask · Go · REST APIs</p>
                          <p>Schema validation, tenant RBAC enforcement, deterministic contracts.</p>
                        </>
                      ) : (
                        <>
                          <p className="text-[#8B5CF6]">PostgreSQL · SQL · Migrations</p>
                          <p>Normalized schemas, indexed queries, transactional state versioning.</p>
                        </>
                      )}
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </SpotlightCard>
          </Reveal>

          {/* 2. Applied AI & Agentic Systems */}
          <Reveal delay={0.06} className="lg:col-span-5">
            <SpotlightCard className="h-full rounded-3xl p-6 sm:p-7">
              <div className="flex h-full flex-col justify-between gap-6">
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-mono text-xs text-[#8B5CF6]">02 · Applied AI</p>
                    <div className="flex items-center gap-1 rounded-lg border border-white/[0.08] bg-[#08080A] p-0.5">
                      <button
                        type="button"
                        onClick={() => setAiMode('hybrid')}
                        className={cn(
                          'px-2 py-1 font-mono text-[11px] rounded-md cursor-pointer transition-colors',
                          aiMode === 'hybrid'
                            ? 'bg-[#18181D] text-[#F5F5F7]'
                            : 'text-[#A1A1AA] hover:text-[#F5F5F7]'
                        )}
                      >
                        RAG
                      </button>
                      <button
                        type="button"
                        onClick={() => setAiMode('bounded')}
                        className={cn(
                          'px-2 py-1 font-mono text-[11px] rounded-md cursor-pointer transition-colors',
                          aiMode === 'bounded'
                            ? 'bg-[#18181D] text-[#F5F5F7]'
                            : 'text-[#A1A1AA] hover:text-[#F5F5F7]'
                        )}
                      >
                        Agents
                      </button>
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-[#F5F5F7]">
                    Applied AI &amp; Agentic Systems
                  </h3>
                  <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
                    Hybrid search, reranking, pgvector embeddings, MCP interfaces, and evaluation
                    frameworks with guardrails.
                  </p>
                </div>

                <div className="rounded-xl border border-white/[0.07] bg-[#09090C] p-4 font-mono text-xs">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={aiMode}
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 3 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -3 }}
                      transition={tabTransition}
                    >
                      {aiMode === 'hybrid' ? (
                        <div className="flex items-center justify-between text-[#D4D4D8]">
                          <span>pgvector + Lexical → Rerank</span>
                          <span className="text-[#8B5CF6] tabular-nums">84% Recall@5</span>
                        </div>
                      ) : (
                        <div className="flex items-center justify-between text-[#D4D4D8]">
                          <span>Bounded Tools · Explicit Confirm</span>
                          <span className="text-[#8B5CF6]">MCP Ready</span>
                        </div>
                      )}
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </SpotlightCard>
          </Reveal>

          {/* 3. Cloud & Distributed Systems (Animated SVG architecture flow) */}
          <Reveal delay={0.08} className="lg:col-span-5">
            <SpotlightCard className="h-full rounded-3xl p-6 sm:p-7">
              <div className="flex h-full flex-col justify-between gap-6">
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-mono text-xs text-[#8B5CF6]">03 · Infrastructure</p>
                    <div className="flex items-center gap-1 rounded-lg border border-white/[0.08] bg-[#08080A] p-0.5">
                      <button
                        type="button"
                        onClick={() => setCloudStep('cache')}
                        className={cn(
                          'px-2 py-1 font-mono text-[11px] rounded-md cursor-pointer transition-colors',
                          cloudStep === 'cache'
                            ? 'bg-[#18181D] text-[#F5F5F7]'
                            : 'text-[#A1A1AA] hover:text-[#F5F5F7]'
                        )}
                      >
                        Cache
                      </button>
                      <button
                        type="button"
                        onClick={() => setCloudStep('async')}
                        className={cn(
                          'px-2 py-1 font-mono text-[11px] rounded-md cursor-pointer transition-colors',
                          cloudStep === 'async'
                            ? 'bg-[#18181D] text-[#F5F5F7]'
                            : 'text-[#A1A1AA] hover:text-[#F5F5F7]'
                        )}
                      >
                        Kafka
                      </button>
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-[#F5F5F7]">
                    Cloud &amp; Distributed Systems
                  </h3>
                  <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
                    AWS cloud architecture, Docker, Kubernetes, Terraform, Redis caching, and Kafka
                    event-driven microservices.
                  </p>
                </div>

                <div className="rounded-xl border border-white/[0.07] bg-[#09090C] p-4">
                  <svg
                    viewBox="0 0 320 58"
                    className="w-full h-12"
                    aria-label="Distributed system topology preview"
                  >
                    <rect
                      x="4"
                      y="12"
                      width="82"
                      height="34"
                      rx="7"
                      fill="#111114"
                      stroke="rgba(255,255,255,0.14)"
                    />
                    <text
                      x="45"
                      y="33"
                      textAnchor="middle"
                      fill="#F5F5F7"
                      fontSize="10"
                      fontFamily="monospace"
                    >
                      API Pod
                    </text>
                    <line
                      x1="86"
                      y1="29"
                      x2="118"
                      y2="29"
                      stroke="rgba(139, 92, 246, 0.45)"
                      strokeWidth="1.5"
                    />
                    <rect
                      x="118"
                      y="12"
                      width="86"
                      height="34"
                      rx="7"
                      fill="#111114"
                      stroke={cloudStep === 'cache' ? '#8B5CF6' : 'rgba(255,255,255,0.14)'}
                    />
                    <text
                      x="161"
                      y="33"
                      textAnchor="middle"
                      fill="#F5F5F7"
                      fontSize="10"
                      fontFamily="monospace"
                    >
                      {cloudStep === 'cache' ? 'Redis Cache' : 'Kafka Bus'}
                    </text>
                    <line
                      x1="204"
                      y1="29"
                      x2="232"
                      y2="29"
                      stroke="rgba(139, 92, 246, 0.45)"
                      strokeWidth="1.5"
                    />
                    <rect
                      x="232"
                      y="12"
                      width="84"
                      height="34"
                      rx="7"
                      fill="#111114"
                      stroke={cloudStep === 'async' ? '#8B5CF6' : 'rgba(255,255,255,0.14)'}
                    />
                    <text
                      x="274"
                      y="33"
                      textAnchor="middle"
                      fill="#F5F5F7"
                      fontSize="10"
                      fontFamily="monospace"
                    >
                      {cloudStep === 'cache' ? 'Postgres' : 'Workers'}
                    </text>

                    {allowDecorativeMotion ? (
                      <>
                        <motion.circle
                          cx="90"
                          cy="29"
                          r="2.4"
                          fill="#A78BFA"
                          animate={{ cx: [88, 116] }}
                          transition={{ duration: 1.6, repeat: Infinity, ease: 'linear' }}
                        />
                        <motion.circle
                          cx="206"
                          cy="29"
                          r="2.4"
                          fill="#A78BFA"
                          animate={{ cx: [206, 230] }}
                          transition={{
                            duration: 1.6,
                            delay: 0.4,
                            repeat: Infinity,
                            ease: 'linear',
                          }}
                        />
                      </>
                    ) : null}
                  </svg>
                </div>
              </div>
            </SpotlightCard>
          </Reveal>

          {/* 4. Engineering Excellence */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <SpotlightCard className="h-full rounded-3xl p-6 sm:p-7">
              <div className="flex h-full flex-col justify-between gap-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1.5 max-w-md">
                    <p className="font-mono text-xs text-[#8B5CF6]">04 · Quality</p>
                    <h3 className="text-xl font-semibold text-[#F5F5F7]">
                      Engineering Excellence
                    </h3>
                    <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
                      System design, automated testing with pytest, GitHub Actions CI/CD, and
                      observability with OpenTelemetry, Prometheus, and Grafana.
                    </p>
                  </div>

                  <div className="flex items-center gap-1 rounded-lg border border-white/[0.08] bg-[#08080A] p-1">
                    <button
                      type="button"
                      onClick={() => setQualityTool('pytest')}
                      className={cn(
                        'px-2.5 py-1 font-mono text-[11px] rounded-md cursor-pointer transition-colors',
                        qualityTool === 'pytest'
                          ? 'bg-[#18181D] text-[#F5F5F7]'
                          : 'text-[#A1A1AA] hover:text-[#F5F5F7]'
                      )}
                    >
                      CI &amp; Tests
                    </button>
                    <button
                      type="button"
                      onClick={() => setQualityTool('otel')}
                      className={cn(
                        'px-2.5 py-1 font-mono text-[11px] rounded-md cursor-pointer transition-colors',
                        qualityTool === 'otel'
                          ? 'bg-[#18181D] text-[#F5F5F7]'
                          : 'text-[#A1A1AA] hover:text-[#F5F5F7]'
                      )}
                    >
                      Telemetry
                    </button>
                  </div>
                </div>

                <div className="rounded-xl border border-white/[0.07] bg-[#09090C] p-4 font-mono text-xs text-[#D4D4D8] min-h-[68px]">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={qualityTool}
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 3 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -3 }}
                      transition={tabTransition}
                      className="space-y-1"
                    >
                      {qualityTool === 'pytest' ? (
                        <>
                          <p className="text-[#8B5CF6]">$ pytest && github-actions-ci</p>
                          <p>Automated quality checks across backend, frontend, and MCP contracts.</p>
                        </>
                      ) : (
                        <>
                          <p className="text-[#8B5CF6]">OpenTelemetry → Prometheus → Grafana</p>
                          <p>Distributed traces, latency histograms, and debugging visibility.</p>
                        </>
                      )}
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </SpotlightCard>
          </Reveal>

          {/* 5. Leadership & Collaboration */}
          <Reveal delay={0.12} className="lg:col-span-6">
            <SpotlightCard className="h-full rounded-3xl p-6 sm:p-7">
              <div className="flex h-full flex-col justify-between gap-5">
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-mono text-xs text-[#8B5CF6]">05 · Leadership</p>
                    <div className="flex items-center gap-1 rounded-lg border border-white/[0.08] bg-[#08080A] p-0.5">
                      <button
                        type="button"
                        onClick={() => setTeamContext('embs')}
                        className={cn(
                          'px-2 py-1 font-mono text-[11px] rounded-md cursor-pointer transition-colors',
                          teamContext === 'embs'
                            ? 'bg-[#18181D] text-[#F5F5F7]'
                            : 'text-[#A1A1AA] hover:text-[#F5F5F7]'
                        )}
                      >
                        EMBS
                      </button>
                      <button
                        type="button"
                        onClick={() => setTeamContext('cognity')}
                        className={cn(
                          'px-2 py-1 font-mono text-[11px] rounded-md cursor-pointer transition-colors',
                          teamContext === 'cognity'
                            ? 'bg-[#18181D] text-[#F5F5F7]'
                            : 'text-[#A1A1AA] hover:text-[#F5F5F7]'
                        )}
                      >
                        Cognity
                      </button>
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-[#F5F5F7]">
                    Leadership &amp; Collaboration
                  </h3>
                  <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
                    Defining engineering standards, mentoring teams, recruiting, and aligning Agile
                    execution with real product outcomes.
                  </p>
                </div>

                <div className="rounded-xl border border-white/[0.07] bg-[#09090C] p-4 text-xs text-[#D4D4D8] min-h-[60px]">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={teamContext}
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 3 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -3 }}
                      transition={tabTransition}
                      className="block"
                    >
                      {teamContext === 'embs'
                        ? 'Led 6 engineers (volunteer) building an AI-enabled patient management prototype; set stack, code reviews, GitHub workflows, and Jira tracking.'
                        : 'Coordinated 8 consultants across Agile sprints at Cognity S.A. and mentored presentation delivery & recruiting with iGEM Athens.'}
                    </motion.span>
                  </AnimatePresence>
                </div>
              </div>
            </SpotlightCard>
          </Reveal>

          {/* 6. Continuous Learning */}
          <Reveal delay={0.14} className="lg:col-span-6">
            <SpotlightCard className="h-full rounded-3xl p-6 sm:p-7">
              <div className="flex h-full flex-col justify-between gap-5">
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-mono text-xs text-[#8B5CF6]">06 · Growth</p>
                    <div className="flex items-center gap-1 rounded-lg border border-white/[0.08] bg-[#08080A] p-0.5">
                      <button
                        type="button"
                        onClick={() => setLearningFocus('coursework')}
                        className={cn(
                          'px-2 py-1 font-mono text-[11px] rounded-md cursor-pointer transition-colors',
                          learningFocus === 'coursework'
                            ? 'bg-[#18181D] text-[#F5F5F7]'
                            : 'text-[#A1A1AA] hover:text-[#F5F5F7]'
                        )}
                      >
                        UChicago MS
                      </button>
                      <button
                        type="button"
                        onClick={() => setLearningFocus('certs')}
                        className={cn(
                          'px-2 py-1 font-mono text-[11px] rounded-md cursor-pointer transition-colors',
                          learningFocus === 'certs'
                            ? 'bg-[#18181D] text-[#F5F5F7]'
                            : 'text-[#A1A1AA] hover:text-[#F5F5F7]'
                        )}
                      >
                        Credentials
                      </button>
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-[#F5F5F7]">
                    Continuous Learning
                  </h3>
                  <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
                    Graduate systems coursework, multi-level cloud certifications, and daily workflow
                    refinement with modern AI coding tools.
                  </p>
                </div>

                <div className="rounded-xl border border-white/[0.07] bg-[#09090C] p-4 font-mono text-xs text-[#D4D4D8] min-h-[60px]">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={learningFocus}
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 3 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -3 }}
                      transition={tabTransition}
                      className="block"
                    >
                      {learningFocus === 'coursework'
                        ? 'Cloud Computing · Distributed Systems · Generative AI · Parallel Programming · Product Management'
                        : '4 AWS Certifications · Anthropic Academy · KodeKloud & CKAD Practice · Terraform (In Progress)'}
                    </motion.span>
                  </AnimatePresence>
                </div>
              </div>
            </SpotlightCard>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
