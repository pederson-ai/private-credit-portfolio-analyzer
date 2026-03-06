import { useState } from 'react';
import type { Investment, Benchmark } from './types';
import { defaultInvestments, defaultBenchmarks } from './data';
import SummaryStats from './components/SummaryStats';
import PortfolioTable from './components/PortfolioTable';
import GrowthChart from './components/GrowthChart';
import AllocationPie from './components/AllocationPie';
import ScenarioCalculator from './components/ScenarioCalculator';
import { Moon, Sun } from 'lucide-react';

function App() {
  const [investments, setInvestments] = useState<Investment[]>(defaultInvestments);
  const [benchmarks, setBenchmarks] = useState<Benchmark[]>(defaultBenchmarks);
  const [dark, setDark] = useState(false);

  const toggleBenchmark = (name: string) => {
    setBenchmarks(
      benchmarks.map((b) => (b.name === name ? { ...b, enabled: !b.enabled } : b))
    );
  };

  return (
    <div className={dark ? 'dark' : ''}>
      <div className="min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors">
        {/* Header */}
        <header className="bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 sticky top-0 z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
            <div>
              <h1 className="text-xl font-bold text-slate-800 dark:text-slate-100">
                Private Credit Portfolio Analyzer
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Compare your portfolio performance against market benchmarks
              </p>
            </div>
            <button
              onClick={() => setDark(!dark)}
              className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors text-slate-500 dark:text-slate-400"
              aria-label="Toggle dark mode"
            >
              {dark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
          </div>
        </header>

        {/* Main content */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
          {/* Summary Stats */}
          <SummaryStats investments={investments} benchmarks={benchmarks} />

          {/* Portfolio Table */}
          <PortfolioTable investments={investments} setInvestments={setInvestments} />

          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <GrowthChart
                investments={investments}
                benchmarks={benchmarks}
                onToggleBenchmark={toggleBenchmark}
              />
            </div>
            <div>
              <AllocationPie investments={investments} />
            </div>
          </div>

          {/* Scenario Calculator */}
          <ScenarioCalculator investments={investments} />
        </main>

        {/* Footer */}
        <footer className="border-t border-slate-200 dark:border-slate-700 py-4 mt-8">
          <p className="text-center text-xs text-slate-400">
            Private Credit Portfolio Analyzer. All data is client-side only. No information is sent to any server.
          </p>
        </footer>
      </div>
    </div>
  );
}

export default App;
