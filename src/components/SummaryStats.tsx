import type { Investment, Benchmark } from '../types';
import { calcBlendedReturn, calcTotalValue, formatCurrencyFull, formatPercent } from '../utils';
import { DollarSign, TrendingUp, BarChart3, Layers } from 'lucide-react';

interface Props {
  investments: Investment[];
  benchmarks: Benchmark[];
}

export default function SummaryStats({ investments, benchmarks }: Props) {
  const totalValue = calcTotalValue(investments);
  const blendedReturn = calcBlendedReturn(investments);
  const positionCount = investments.length;

  const enabledBenchmarks = benchmarks.filter((b) => b.enabled);

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold text-slate-800 dark:text-slate-100">Portfolio Summary</h2>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <StatCard
          icon={<DollarSign className="w-5 h-5" />}
          label="Total Value"
          value={formatCurrencyFull(totalValue)}
          color="blue"
        />
        <StatCard
          icon={<TrendingUp className="w-5 h-5" />}
          label="Blended Return"
          value={formatPercent(blendedReturn)}
          color="green"
        />
        <StatCard
          icon={<Layers className="w-5 h-5" />}
          label="Positions"
          value={String(positionCount)}
          color="purple"
        />
        <StatCard
          icon={<BarChart3 className="w-5 h-5" />}
          label="Avg Position Size"
          value={positionCount > 0 ? formatCurrencyFull(totalValue / positionCount) : '$0'}
          color="amber"
        />
      </div>

      {enabledBenchmarks.length > 0 && (
        <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-4">
          <h3 className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-3">
            Yield Spread vs. Benchmarks
          </h3>
          <div className="space-y-2">
            {enabledBenchmarks.map((b) => {
              const spread = blendedReturn - b.annualizedReturn;
              return (
                <div key={b.name} className="flex items-center justify-between text-sm">
                  <span className="text-slate-600 dark:text-slate-300">{b.name}</span>
                  <span
                    className={`font-semibold ${
                      spread >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-500'
                    }`}
                  >
                    {spread >= 0 ? '+' : ''}
                    {formatPercent(spread)}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

function StatCard({
  icon,
  label,
  value,
  color,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  color: string;
}) {
  const colorMap: Record<string, string> = {
    blue: 'bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400',
    green: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400',
    purple: 'bg-purple-50 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400',
    amber: 'bg-amber-50 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400',
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-4">
      <div className={`inline-flex p-2 rounded-lg mb-2 ${colorMap[color]}`}>{icon}</div>
      <div className="text-xs text-slate-500 dark:text-slate-400 mb-1">{label}</div>
      <div className="text-xl font-bold text-slate-800 dark:text-slate-100">{value}</div>
    </div>
  );
}
