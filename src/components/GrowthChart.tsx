import { useState, useMemo } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import type { Investment, Benchmark } from '../types';
import { calcBlendedReturn, compoundGrowth, formatCurrency } from '../utils';

interface Props {
  investments: Investment[];
  benchmarks: Benchmark[];
  onToggleBenchmark: (name: string) => void;
}

const HORIZONS = [1, 3, 5, 10] as const;
const INITIAL = 100000;

export default function GrowthChart({ investments, benchmarks, onToggleBenchmark }: Props) {
  const [horizon, setHorizon] = useState<number>(5);

  const blendedReturn = calcBlendedReturn(investments);

  const chartData = useMemo(() => {
    const portfolioPoints = compoundGrowth(INITIAL, blendedReturn, horizon);
    const benchmarkSeries = benchmarks
      .filter((b) => b.enabled)
      .map((b) => ({
        name: b.name,
        points: compoundGrowth(INITIAL, b.annualizedReturn, horizon),
      }));

    return portfolioPoints.map((p, i) => {
      const point: Record<string, number> = { year: p.year, 'Your Portfolio': p.value };
      benchmarkSeries.forEach((bs) => {
        point[bs.name] = bs.points[i]?.value ?? 0;
      });
      return point;
    });
  }, [blendedReturn, benchmarks, horizon]);

  const enabledBenchmarks = benchmarks.filter((b) => b.enabled);

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <h2 className="text-lg font-semibold text-slate-800 dark:text-slate-100">
          Growth of $100K
        </h2>
        <div className="flex gap-1 bg-slate-100 dark:bg-slate-700 rounded-lg p-1">
          {HORIZONS.map((h) => (
            <button
              key={h}
              onClick={() => setHorizon(h)}
              className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${
                horizon === h
                  ? 'bg-white dark:bg-slate-600 text-blue-600 dark:text-blue-400 shadow-sm'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-700'
              }`}
            >
              {h}Y
            </button>
          ))}
        </div>
      </div>

      <div className="h-72 sm:h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData} margin={{ top: 5, right: 10, left: 10, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis
              dataKey="year"
              tick={{ fontSize: 12 }}
              tickFormatter={(v: number) => `Y${Math.round(v)}`}
              interval={Math.max(1, Math.floor(horizon * 12 / 8) - 1)}
            />
            <YAxis
              tick={{ fontSize: 12 }}
              tickFormatter={(v: number) => formatCurrency(v)}
              width={65}
            />
            <Tooltip
              formatter={(value: unknown) => formatCurrency(Number(value))}
              labelFormatter={(label: unknown) => `Year ${Number(label).toFixed(1)}`}
              contentStyle={{
                backgroundColor: 'rgba(255,255,255,0.95)',
                border: '1px solid #e2e8f0',
                borderRadius: '8px',
                fontSize: '12px',
              }}
            />
            <Legend wrapperStyle={{ fontSize: '12px' }} />
            <Line
              type="monotone"
              dataKey="Your Portfolio"
              stroke="#1e40af"
              strokeWidth={3}
              dot={false}
              activeDot={{ r: 4 }}
            />
            {enabledBenchmarks.map((b) => (
              <Line
                key={b.name}
                type="monotone"
                dataKey={b.name}
                stroke={b.color}
                strokeWidth={1.5}
                strokeDasharray="5 5"
                dot={false}
                activeDot={{ r: 3 }}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {benchmarks.map((b) => (
          <button
            key={b.name}
            onClick={() => onToggleBenchmark(b.name)}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-full border transition-colors ${
              b.enabled
                ? 'border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-200'
                : 'border-transparent bg-slate-100 dark:bg-slate-700/50 text-slate-400'
            }`}
          >
            <span
              className="w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: b.enabled ? b.color : '#94a3b8' }}
            />
            {b.name} ({b.annualizedReturn}%)
          </button>
        ))}
      </div>
    </div>
  );
}
