import type { Investment } from './types';

export function calcBlendedReturn(investments: Investment[]): number {
  const totalAllocation = investments.reduce((sum, inv) => sum + inv.allocation, 0);
  if (totalAllocation === 0) return 0;
  const weightedSum = investments.reduce(
    (sum, inv) => sum + inv.allocation * inv.annualizedReturn,
    0
  );
  return weightedSum / totalAllocation;
}

export function calcTotalValue(investments: Investment[]): number {
  return investments.reduce((sum, inv) => sum + inv.allocation, 0);
}

export function compoundGrowth(
  initial: number,
  annualRate: number,
  years: number,
  pointsPerYear: number = 12
): { year: number; value: number }[] {
  const points: { year: number; value: number }[] = [];
  const totalPoints = years * pointsPerYear;
  const ratePerPeriod = annualRate / 100 / pointsPerYear;

  for (let i = 0; i <= totalPoints; i++) {
    const year = i / pointsPerYear;
    const value = initial * Math.pow(1 + ratePerPeriod, i);
    points.push({ year: Math.round(year * 100) / 100, value: Math.round(value) });
  }
  return points;
}

export function formatCurrency(value: number): string {
  if (value >= 1_000_000) {
    return '$' + (value / 1_000_000).toFixed(2) + 'M';
  }
  if (value >= 1_000) {
    return '$' + (value / 1_000).toFixed(0) + 'K';
  }
  return '$' + value.toFixed(0);
}

export function formatCurrencyFull(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatPercent(value: number, decimals: number = 2): string {
  return value.toFixed(decimals) + '%';
}
