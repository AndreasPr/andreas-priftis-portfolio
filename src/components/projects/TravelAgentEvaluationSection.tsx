import { useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { ArrowUpRight } from 'lucide-react';
import { aiTravelAgentCaseStudy } from '@/src/data/aiTravelAgentCaseStudy';
import { cn } from '@/src/lib/utils';

type ChartViewMode = 'recall5' | 'ranking' | 'cutoffs';

export function TravelAgentEvaluationSection() {
  const [viewMode, setViewMode] = useState<ChartViewMode>('recall5');
  const rows = aiTravelAgentCaseStudy.retrievalBenchmark.rows;
  const evalRows = aiTravelAgentCaseStudy.modelEvalEvidence.rows;

  const chartData = rows.map((row) => ({
    name:
      row.label === 'PostgreSQL full-text search'
        ? 'Postgres FTS'
        : row.label === 'Hybrid + reranking + filters'
          ? 'Hybrid+Rerank+Filter'
          : row.label,
    recallAt1: Number((row.recallAt1 * 100).toFixed(0)),
    recallAt3: Number((row.recallAt3 * 100).toFixed(0)),
    recallAt5: Number((row.recallAt5 * 100).toFixed(0)),
    recallAt10: Number((row.recallAt10 * 100).toFixed(0)),
    mrr: Number((row.mrr * 100).toFixed(0)),
    ndcgAt10: Number((row.ndcgAt10 * 100).toFixed(0)),
    rawRecallAt5: row.recallAt5,
    isPeak: row.mode === 'hybrid+rerank',
  }));

  return (
    <div className="space-y-8">
      {/* Interactive Retrieval Benchmark Card */}
      <div className="rounded-3xl border border-white/[0.08] bg-[#111114] p-6 sm:p-8 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
          <div className="space-y-1.5">
            <p className="font-mono text-xs text-[#8B5CF6]">
              Saved Repository Retrieval Benchmark (Not Live Hosted Performance)
            </p>
            <h3 className="text-xl sm:text-2xl font-semibold text-[#F5F5F7]">
              8 Retrieval Strategies Across 29 Labeled Queries
            </h3>
            <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed max-w-3xl">
              {aiTravelAgentCaseStudy.retrievalBenchmark.headlineNote}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Retrieval benchmark metric view"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-white/[0.08] bg-[#08080A] p-1 self-start lg:self-auto"
          >
            {(
              [
                { id: 'recall5', label: 'Recall@5' },
                { id: 'ranking', label: 'MRR & nDCG@10' },
                { id: 'cutoffs', label: 'Recall@1 / @5 / @10' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={viewMode === tab.id}
                onClick={() => setViewMode(tab.id)}
                className={cn(
                  'px-3 py-1.5 text-xs rounded-lg transition-colors cursor-pointer whitespace-nowrap',
                  viewMode === tab.id
                    ? 'bg-[#18181D] text-[#F5F5F7] font-medium'
                    : 'text-[#A1A1AA] hover:text-[#F5F5F7]'
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Chart */}
        <div
          role="img"
          aria-label="Bar chart plotting retrieval evaluation scores across 8 strategies on 29 labeled queries; complete numeric breakdown appears in the table below."
          className="h-80 w-full"
        >
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 10, right: 16, left: -8, bottom: 26 }}>
              <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
              <XAxis
                dataKey="name"
                interval={0}
                angle={-16}
                textAnchor="end"
                height={58}
                tick={{ fill: '#A1A1AA', fontSize: 11 }}
                axisLine={{ stroke: 'rgba(255,255,255,0.08)' }}
                tickLine={false}
              />
              <YAxis
                domain={[0, 100]}
                tick={{ fill: '#A1A1AA', fontSize: 11 }}
                axisLine={false}
                tickLine={false}
                unit="%"
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#111114',
                  border: '1px solid rgba(255,255,255,0.12)',
                  borderRadius: '12px',
                  fontSize: '12px',
                  color: '#F5F5F7',
                }}
              />
              {viewMode === 'recall5' ? (
                <Bar dataKey="recallAt5" name="Recall@5 (%)" radius={[6, 6, 0, 0]} maxBarSize={44}>
                  {chartData.map((entry) => (
                    <Cell
                      key={entry.name}
                      fill={entry.isPeak ? '#8B5CF6' : 'rgba(139, 92, 246, 0.45)'}
                    />
                  ))}
                </Bar>
              ) : viewMode === 'ranking' ? (
                <>
                  <Legend wrapperStyle={{ fontSize: '12px', color: '#A1A1AA' }} />
                  <Bar dataKey="mrr" name="MRR (%)" fill="#A78BFA" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="ndcgAt10" name="nDCG@10 (%)" fill="#6366F1" radius={[4, 4, 0, 0]} />
                </>
              ) : (
                <>
                  <Legend wrapperStyle={{ fontSize: '12px', color: '#A1A1AA' }} />
                  <Bar dataKey="recallAt1" name="Recall@1 (%)" fill="#71717A" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="recallAt5" name="Recall@5 (%)" fill="#8B5CF6" radius={[4, 4, 0, 0]} />
                  <Bar
                    dataKey="recallAt10"
                    name="Recall@10 (%)"
                    fill="#4F46E5"
                    radius={[4, 4, 0, 0]}
                  />
                </>
              )}
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Accessible Equivalent Data Table */}
        <div className="overflow-x-auto rounded-xl border border-white/[0.07]">
          <table className="w-full text-left text-xs sm:text-sm tabular-nums">
            <caption className="sr-only">
              Saved repository retrieval benchmark across 8 strategies on 29 labeled queries
            </caption>
            <thead className="bg-[#0B0B0E] font-mono text-xs text-[#A1A1AA]">
              <tr>
                <th scope="col" className="px-4 py-3">
                  Retrieval Mode
                </th>
                <th scope="col" className="px-4 py-3">
                  Recall@1
                </th>
                <th scope="col" className="px-4 py-3">
                  Recall@3
                </th>
                <th scope="col" className="px-4 py-3 text-[#F5F5F7]">
                  Recall@5
                </th>
                <th scope="col" className="px-4 py-3">
                  Recall@10
                </th>
                <th scope="col" className="px-4 py-3">
                  MRR (95% CI)
                </th>
                <th scope="col" className="px-4 py-3">
                  nDCG@10 (95% CI)
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06] text-[#D4D4D8]">
              {rows.map((row) => (
                <tr key={row.mode} className={row.mode === 'hybrid+rerank' ? 'bg-[#18181D]/60' : ''}>
                  <th scope="row" className="px-4 py-3 font-medium text-[#F5F5F7]">
                    <div>{row.label}</div>
                    <p className="mt-0.5 text-[11px] font-normal text-[#A1A1AA]">
                      {row.definition}
                    </p>
                  </th>
                  <td className="px-4 py-3 font-mono">{row.recallAt1.toFixed(2)}</td>
                  <td className="px-4 py-3 font-mono">{row.recallAt3.toFixed(2)}</td>
                  <td className="px-4 py-3 font-mono font-semibold text-[#A78BFA]">
                    {row.recallAt5.toFixed(2)}
                  </td>
                  <td className="px-4 py-3 font-mono">{row.recallAt10.toFixed(2)}</td>
                  <td className="px-4 py-3 font-mono">
                    {row.mrr.toFixed(2)}{' '}
                    <span className="text-[11px] text-[#A1A1AA]">{row.mrrCi}</span>
                  </td>
                  <td className="px-4 py-3 font-mono">
                    {row.ndcgAt10.toFixed(2)}{' '}
                    <span className="text-[11px] text-[#A1A1AA]">{row.ndcgCi}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Accessible explanations + Source Links */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
          <div className="rounded-2xl border border-white/[0.07] bg-[#0B0B0E] p-5 space-y-2">
            <p className="font-mono text-xs text-[#8B5CF6]">Metric Definitions</p>
            <p className="text-xs sm:text-sm text-[#D4D4D8] leading-relaxed">
              <strong className="text-[#F5F5F7]">Recall@5</strong> measures the share of relevant
              travel chunks found anywhere in the top 5 returned passages—telling us whether the LLM
              receives the facts it needs before generating. <strong className="text-[#F5F5F7]">MRR</strong>{' '}
              (Mean Reciprocal Rank) rewards placing the first relevant passage at rank 1, while{' '}
              <strong className="text-[#F5F5F7]">nDCG@10</strong> (Normalized Discounted Cumulative
              Gain) checks graded ordering quality across the top 10 slots.
            </p>
          </div>

          <div className="rounded-2xl border border-white/[0.07] bg-[#0B0B0E] p-5 space-y-2">
            <p className="font-mono text-xs text-[#8B5CF6]">Scope &amp; Sample-Size Caveats</p>
            <p className="text-xs sm:text-sm text-[#D4D4D8] leading-relaxed">
              This suite isolates retrieval ranking quality—it does{' '}
              <strong className="text-[#F5F5F7]">not</strong> measure end-to-end itinerary accuracy,
              citation adherence, or hosted latency. With 29 single-reviewer queries, differences
              smaller than ~0.05 fall within sampling noise.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-1 text-xs font-mono">
              <a
                href={aiTravelAgentCaseStudy.docsLinks.retrievalJson}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#A78BFA] hover:text-[#F5F5F7] transition-colors"
              >
                <span>eval/results/retrieval.json</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={aiTravelAgentCaseStudy.docsLinks.retrievalMd}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#A78BFA] hover:text-[#F5F5F7] transition-colors"
              >
                <span>eval/results/retrieval.md</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Saved Offline Model Evaluation Results */}
      <div className="rounded-3xl border border-white/[0.08] bg-[#111114] p-6 sm:p-8 space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div className="space-y-1.5">
            <p className="font-mono text-xs text-[#8B5CF6]">
              Historical Saved Agent Runs (eval/results/RESULTS.md)
            </p>
            <h3 className="text-xl font-semibold text-[#F5F5F7]">
              End-to-End Planner &amp; Citation Verification Runs
            </h3>
            <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed max-w-3xl">
              {aiTravelAgentCaseStudy.modelEvalEvidence.note}
            </p>
          </div>
          <a
            href={aiTravelAgentCaseStudy.docsLinks.resultsMd}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-mono text-xs text-[#A78BFA] hover:text-[#F5F5F7] transition-colors shrink-0"
          >
            <span>View RESULTS.md</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="overflow-x-auto rounded-xl border border-white/[0.07]">
          <table className="w-full text-left text-xs sm:text-sm tabular-nums">
            <thead className="bg-[#0B0B0E] font-mono text-xs text-[#A1A1AA]">
              <tr>
                <th className="px-4 py-3">Model Route</th>
                <th className="px-4 py-3">Runs (n)</th>
                <th className="px-4 py-3">Check Pass</th>
                <th className="px-4 py-3">Citation Support</th>
                <th className="px-4 py-3">Judge Mean</th>
                <th className="px-4 py-3">p50 / p95 Latency</th>
                <th className="px-4 py-3">Mean Tokens</th>
                <th className="px-4 py-3">Cost Policy</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06] text-[#D4D4D8]">
              {evalRows.map((row) => (
                <tr key={row.model}>
                  <td className="px-4 py-3 font-mono text-xs font-medium text-[#F5F5F7]">
                    {row.model}
                  </td>
                  <td className="px-4 py-3 font-mono">{row.n}</td>
                  <td className="px-4 py-3 font-mono">{row.checkPassPct}</td>
                  <td className="px-4 py-3 font-mono text-[#A78BFA]">{row.citationSupportPct}</td>
                  <td className="px-4 py-3 font-mono">{row.judgeMean}</td>
                  <td className="px-4 py-3 font-mono text-xs">{row.latencyMs}</td>
                  <td className="px-4 py-3 font-mono text-xs">{row.tokensMean}</td>
                  <td className="px-4 py-3 text-xs text-[#A1A1AA]">{row.costConvention}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
