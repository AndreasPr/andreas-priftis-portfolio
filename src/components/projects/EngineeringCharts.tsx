import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { verifiedImpactChartData } from '@/src/data/experience';

interface TooltipPayloadItem {
  payload?: {
    label: string;
    value: number;
    unit: string;
    source: string;
  };
}

function CustomTooltip({
  active,
  payload,
}: {
  active?: boolean;
  payload?: TooltipPayloadItem[];
}) {
  if (!active || !payload || payload.length === 0 || !payload[0].payload) {
    return null;
  }
  const item = payload[0].payload;
  return (
    <div className="rounded-xl border border-white/[0.12] bg-[#111114] px-3.5 py-2.5 shadow-xl">
      <p className="text-xs font-semibold text-[#F5F5F7]">{item.label}</p>
      <p className="mt-1 font-mono text-sm text-[#8B5CF6] tabular-nums">
        {item.value}
        {item.unit}
      </p>
      <p className="mt-0.5 text-[11px] text-[#A1A1AA]">{item.source}</p>
    </div>
  );
}

export function VerifiedImpactChart() {
  return (
    <div className="rounded-2xl border border-white/[0.08] bg-[#111114] p-6 sm:p-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
        <div>
          <p className="font-mono text-xs text-[#8B5CF6]">Measured Engineering Outcomes</p>
          <h3 className="mt-1 text-xl font-semibold text-[#F5F5F7]">
            Verified Quantitative Benchmarks
          </h3>
        </div>
        <p className="font-mono text-xs text-[#A1A1AA]">
          Percentage outcomes reported directly on CV
        </p>
      </div>

      <div
        role="img"
        aria-label={`Bar chart of verified engineering outcomes: ${verifiedImpactChartData
          .map((item) => `${item.label} ${item.value}${item.unit} (${item.source})`)
          .join('; ')}`}
        className="h-64 w-full"
      >
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={verifiedImpactChartData}
            margin={{ top: 8, right: 16, left: -12, bottom: 8 }}
          >
            <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
            <XAxis
              dataKey="label"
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
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.03)' }} />
            <Bar dataKey="value" radius={[6, 6, 0, 0]} maxBarSize={54}>
              {verifiedImpactChartData.map((entry, idx) => (
                <Cell
                  key={entry.label}
                  fill={idx === 0 ? '#8B5CF6' : 'rgba(139, 92, 246, 0.45)'}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <dl className="grid grid-cols-1 sm:grid-cols-3 gap-3 border-t border-white/[0.07] pt-4 tabular-nums">
        {verifiedImpactChartData.map((item) => (
          <div
            key={item.label}
            className="rounded-xl border border-white/[0.06] bg-[#0B0B0E] px-4 py-3 space-y-1"
          >
            <dt className="font-mono text-[11px] text-[#A1A1AA]">{item.label}</dt>
            <dd className="font-mono text-base font-semibold text-[#F5F5F7]">
              {item.value}
              {item.unit}
            </dd>
            <p className="text-[11px] text-[#A1A1AA]">{item.source}</p>
          </div>
        ))}
      </dl>
    </div>
  );
}

const travelBenchmarkBreakdown = [
  {
    metric: 'Hybrid + Reranking Recall@5',
    value: 84,
    detail: 'Top benchmarked accuracy across 8 retrieval modes on 29 labeled queries',
  },
];

export function TravelAgentBenchmarkChart() {
  return (
    <div className="rounded-2xl border border-white/[0.08] bg-[#111114] p-6 sm:p-8 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
        <div>
          <p className="font-mono text-xs text-[#8B5CF6]">Evaluation Telemetry</p>
          <h3 className="mt-1 text-xl font-semibold text-[#F5F5F7]">
            Retrieval Benchmark Scope
          </h3>
        </div>
        <span className="font-mono text-xs text-[#A1A1AA] tabular-nums">
          8 Retrieval Modes · 29 Labeled Queries
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        <div
          role="img"
          aria-label="Horizontal bar showing 84% Recall@5 for Hybrid + Reranking across 29 labeled queries"
          className="md:col-span-5 h-36"
        >
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={travelBenchmarkBreakdown}
              layout="vertical"
              margin={{ top: 8, right: 20, left: 0, bottom: 8 }}
            >
              <CartesianGrid stroke="rgba(255,255,255,0.06)" horizontal={false} />
              <XAxis
                type="number"
                domain={[0, 100]}
                tick={{ fill: '#A1A1AA', fontSize: 11 }}
                axisLine={{ stroke: 'rgba(255,255,255,0.08)' }}
                tickLine={false}
                unit="%"
              />
              <YAxis type="category" dataKey="metric" hide />
              <Bar dataKey="value" fill="#8B5CF6" radius={[0, 6, 6, 0]} barSize={28} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="md:col-span-7 grid grid-cols-2 gap-4 tabular-nums">
          <div className="rounded-xl border border-white/[0.07] bg-[#0B0B0E] p-4">
            <p className="font-mono text-xs text-[#A1A1AA]">Hybrid + Reranking</p>
            <p className="mt-1 text-2xl font-semibold text-[#F5F5F7]">84%</p>
            <p className="mt-0.5 text-xs text-[#8B5CF6]">Recall@5 achieved</p>
          </div>
          <div className="rounded-xl border border-white/[0.07] bg-[#0B0B0E] p-4">
            <p className="font-mono text-xs text-[#A1A1AA]">Benchmark Matrix</p>
            <p className="mt-1 text-2xl font-semibold text-[#F5F5F7]">8 × 29</p>
            <p className="mt-0.5 text-xs text-[#A1A1AA]">Modes across labeled queries</p>
          </div>
        </div>
      </div>

      <p className="text-xs text-[#A1A1AA] leading-relaxed">
        Alongside Recall@5, the evaluation suite measured agent checks, citation support, and
        end-to-end latency. Only metrics directly recorded in Andreas&apos;s CV are plotted.
      </p>
    </div>
  );
}
