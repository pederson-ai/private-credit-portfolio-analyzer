import type { Investment, Benchmark } from './types';

let nextId = 5;
export const generateId = () => String(nextId++);

export const defaultInvestments: Investment[] = [
  { id: '1', name: 'Acme Capital Fund I', allocation: 500000, annualizedReturn: 14 },
  { id: '2', name: 'Bridgewater Credit Partners', allocation: 750000, annualizedReturn: 16 },
  { id: '3', name: 'Cornerstone Lending Fund', allocation: 400000, annualizedReturn: 12 },
  { id: '4', name: 'Delta Private Credit', allocation: 350000, annualizedReturn: 18 },
];

export const defaultBenchmarks: Benchmark[] = [
  { name: 'S&P 500', annualizedReturn: 10.0, color: '#ef4444', enabled: true },
  { name: 'Bloomberg US Agg Bond', annualizedReturn: 4.5, color: '#f59e0b', enabled: true },
  { name: '10-Year Treasury', annualizedReturn: 4.0, color: '#8b5cf6', enabled: false },
  { name: '60/40 Portfolio', annualizedReturn: 7.5, color: '#ec4899', enabled: true },
  { name: 'HFRX Global Hedge Fund', annualizedReturn: 5.0, color: '#06b6d4', enabled: false },
];
