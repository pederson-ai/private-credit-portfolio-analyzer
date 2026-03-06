export interface Investment {
  id: string;
  name: string;
  allocation: number;
  annualizedReturn: number;
  startDate?: string;
}

export interface Benchmark {
  name: string;
  annualizedReturn: number;
  color: string;
  enabled: boolean;
}

export interface ScenarioInput {
  amount: number;
  returnRate: number;
}
