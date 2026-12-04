import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { relaymarkCaseStudy } from '@/src/data/relaymarkCaseStudy';

export function RelaymarkEvidenceCharts() {
  const perfRows = relaymarkCaseStudy.performanceEvidence.rows;
  const evalRows = relaymarkCaseStudy.evalEvidence.rows;

  return (
    <div className="space-y-8">
      {/* Local k6 Performance Table + Latency Chart */}
      <div className="rounded-3xl border border-white/[0.08] bg-[#111114] p-6 sm:p-8 space-y-6">
        <div className="space-y-1.5">
          <p className="font-mono text-xs text-[#8B5CF6]">
            Local Benchmark Evidence (docs/performance.md)
          </p>
          <h3 className="text-xl font-semibold text-[#F5F5F7]">
            Measured k6 Latency &amp; Cache Hit Profiles
          </h3>
          <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed max-w-3xl">
            {relaymarkCaseStudy.performanceEvidence.hardwareContext}{' '}
            {relaymarkCaseStudy.performanceEvidence.kindGateNote}
          </p>
        </div>

        <div
          role="img"
          aria-label="Grouped bar chart comparing p50, p95, and p99 request latencies in milliseconds across Relaymark k6 load profiles; exact values are listed in the table below."
          className="h-64 w-full"
        >
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={perfRows} margin={{ top: 8, right: 16, left: -8, bottom: 8 }}>
              <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
              <XAxis
                dataKey="profile"
                tick={{ fill: '#A1A1AA', fontSize: 12 }}
                axisLine={{ stroke: 'rgba(255,255,255,0.08)' }}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: '#A1A1AA', fontSize: 11 }}
                axisLine={false}
                tickLine={false}
                unit=" ms"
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
              <Legend wrapperStyle={{ fontSize: '12px', color: '#A1A1AA' }} />
              <Bar dataKey="p50Ms" name="p50 (ms)" fill="#A78BFA" radius={[4, 4, 0, 0]} />
              <Bar dataKey="p95Ms" name="p95 (ms)" fill="#8B5CF6" radius={[4, 4, 0, 0]} />
              <Bar dataKey="p99Ms" name="p99 (ms)" fill="#4F46E5" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Full benchmark table */}
        <div className="overflow-x-auto rounded-xl border border-white/[0.07]">
          <table className="w-full text-left text-xs sm:text-sm tabular-nums">
            <thead className="bg-[#0B0B0E] font-mono text-xs text-[#A1A1AA]">
              <tr>
                <th className="px-4 py-3">Profile</th>
                <th className="px-4 py-3">Dataset</th>
                <th className="px-4 py-3">Achieved req/s</th>
                <th className="px-4 py-3">p50</th>
                <th className="px-4 py-3">p95</th>
                <th className="px-4 py-3">p99</th>
                <th className="px-4 py-3">Errors</th>
                <th className="px-4 py-3">Cache Hit</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06] text-[#D4D4D8]">
              {perfRows.map((row) => (
                <tr key={row.profile}>
                  <td className="px-4 py-3 font-medium text-[#F5F5F7]">{row.profile}</td>
                  <td className="px-4 py-3 font-mono">{row.dataset.toLocaleString()}</td>
                  <td className="px-4 py-3 font-mono">{row.achievedRps}</td>
                  <td className="px-4 py-3 font-mono">{row.p50Ms.toFixed(2)} ms</td>
                  <td className="px-4 py-3 font-mono">{row.p95Ms.toFixed(2)} ms</td>
                  <td className="px-4 py-3 font-mono">{row.p99Ms.toFixed(2)} ms</td>
                  <td className="px-4 py-3 font-mono">{row.errorFraction}</td>
                  <td className="px-4 py-3 font-mono">
                    {(row.cacheHitRatio * 100).toFixed(1)}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Abuse Evaluation Table */}
      <div className="rounded-3xl border border-white/[0.08] bg-[#111114] p-6 sm:p-8 space-y-5">
        <div className="space-y-1.5">
          <p className="font-mono text-xs text-[#8B5CF6]">
            Abuse Evaluation Evidence (docs/eval-results.md)
          </p>
          <h3 className="text-xl font-semibold text-[#F5F5F7]">
            Held-Out Snapshot &amp; Synthetic Injection Evaluation
          </h3>
          <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed max-w-3xl">
            {relaymarkCaseStudy.evalEvidence.methodology}
          </p>
        </div>

        <div className="overflow-x-auto rounded-xl border border-white/[0.07]">
          <table className="w-full text-left text-xs sm:text-sm tabular-nums">
            <thead className="bg-[#0B0B0E] font-mono text-xs text-[#A1A1AA]">
              <tr>
                <th className="px-4 py-3">Evaluation Run</th>
                <th className="px-4 py-3">Precision</th>
                <th className="px-4 py-3">Recall</th>
                <th className="px-4 py-3">F1</th>
                <th className="px-4 py-3">FPR</th>
                <th className="px-4 py-3">Scope &amp; Caveats</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06] text-[#D4D4D8]">
              {evalRows.map((row) => (
                <tr key={row.variant}>
                  <td className="px-4 py-3 font-medium text-[#F5F5F7]">{row.variant}</td>
                  <td className="px-4 py-3 font-mono">{row.precision}</td>
                  <td className="px-4 py-3 font-mono">{row.recall}</td>
                  <td className="px-4 py-3 font-mono">{row.f1}</td>
                  <td className="px-4 py-3 font-mono">{row.fpr}</td>
                  <td className="px-4 py-3 text-xs text-[#A1A1AA]">{row.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
