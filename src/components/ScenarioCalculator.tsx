import { useState } from 'react';
import type { Investment } from '../types';
import { calcBlendedReturn, calcTotalValue, formatCurrencyFull, formatPercent } from '../utils';
import { Calculator, ArrowRight } from 'lucide-react';

interface Props {
  investments: Investment[];
}

export default function ScenarioCalculator({ investments }: Props) {
  const [amount, setAmount] = useState<string>('250000');
  const [returnRate, setReturnRate] = useState<string>('15');

  const currentReturn = calcBlendedReturn(investments);
  const currentTotal = calcTotalValue(investments);

  const scenarioAmount = Number(amount) || 0;
  const scenarioReturn = Number(returnRate) || 0;

  const newTotal = currentTotal + scenarioAmount;
  const newBlended =
    newTotal > 0
      ? (currentTotal * currentReturn + scenarioAmount * scenarioReturn) / newTotal
      : 0;
  const returnDelta = newBlended - currentReturn;

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-4">
      <div className="flex items-center gap-2 mb-4">
        <Calculator className="w-5 h-5 text-blue-600 dark:text-blue-400" />
        <h2 className="text-lg font-semibold text-slate-800 dark:text-slate-100">What-If Scenario</h2>
      </div>

      <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
        What happens if you add a new position to the current portfolio?
      </p>

      <div className="grid grid-cols-2 gap-3 mb-4">
        <div>
          <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
            Investment Amount ($)
          </label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-600
              bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-100
              focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="250,000"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
            Expected Return (%)
          </label>
          <input
            type="number"
            step="0.5"
            value={returnRate}
            onChange={(e) => setReturnRate(e.target.value)}
            className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-600
              bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-100
              focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="15"
          />
        </div>
      </div>

      {scenarioAmount > 0 && (
        <div className="bg-slate-50 dark:bg-slate-700/50 rounded-lg p-3 space-y-3">
          <div className="flex items-center justify-between text-sm">
            <div className="text-center">
              <div className="text-xs text-slate-400 mb-1">Current</div>
              <div className="font-semibold text-slate-700 dark:text-slate-200">
                {formatPercent(currentReturn)}
              </div>
              <div className="text-xs text-slate-400">{formatCurrencyFull(currentTotal)}</div>
            </div>

            <ArrowRight className="w-5 h-5 text-slate-300" />

            <div className="text-center">
              <div className="text-xs text-slate-400 mb-1">After</div>
              <div className="font-semibold text-slate-700 dark:text-slate-200">
                {formatPercent(newBlended)}
              </div>
              <div className="text-xs text-slate-400">{formatCurrencyFull(newTotal)}</div>
            </div>
          </div>

          <div className="flex items-center justify-center">
            <span
              className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-bold ${
                returnDelta >= 0
                  ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400'
                  : 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-400'
              }`}
            >
              {returnDelta >= 0 ? '▲' : '▼'} {Math.abs(returnDelta).toFixed(2)}% blended return
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
