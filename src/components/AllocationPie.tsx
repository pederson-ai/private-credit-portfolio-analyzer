import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import type { Investment } from '../types';
import { formatCurrencyFull, formatPercent } from '../utils';

interface Props {
  investments: Investment[];
}

const COLORS = ['#1e40af', '#059669', '#7c3aed', '#0891b2', '#d97706', '#e11d48', '#4f46e5', '#0d9488', '#b45309', '#6366f1'];

export default function AllocationPie({ investments }: Props) {
  const total = investments.reduce((sum, inv) => sum + inv.allocation, 0);

  const data = investments.map((inv) => ({
    name: inv.name,
    value: inv.allocation,
    pct: total > 0 ? (inv.allocation / total) * 100 : 0,
  }));

  if (investments.length === 0) {
    return (
      <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-4">
        <h2 className="text-lg font-semibold text-slate-800 dark:text-slate-100 mb-4">Allocation</h2>
        <div className="h-48 flex items-center justify-center text-slate-400 text-sm">
          No investments to display
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-4">
      <h2 className="text-lg font-semibold text-slate-800 dark:text-slate-100 mb-2">Allocation</h2>

      <div className="h-52">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius="55%"
              outerRadius="85%"
              paddingAngle={2}
              dataKey="value"
            >
              {data.map((_, index) => (
                <Cell key={index} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip
              formatter={(value: unknown) => formatCurrencyFull(Number(value))}
              contentStyle={{
                backgroundColor: 'rgba(255,255,255,0.95)',
                border: '1px solid #e2e8f0',
                borderRadius: '8px',
                fontSize: '12px',
              }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="space-y-1.5 mt-2">
        {data.map((item, i) => (
          <div key={item.name} className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <span
                className="w-2.5 h-2.5 rounded-full shrink-0"
                style={{ backgroundColor: COLORS[i % COLORS.length] }}
              />
              <span className="text-slate-600 dark:text-slate-300 truncate max-w-[140px]">
                {item.name}
              </span>
            </div>
            <span className="text-slate-500 dark:text-slate-400 font-medium">
              {formatPercent(item.pct, 1)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
