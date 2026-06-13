import { useMemo } from 'react';
import { SlidersHorizontal, TrendingDown, TrendingUp } from 'lucide-react';
import { calculateForecast, formatCurrency } from '../utils/financialCalculator';

export default function ForecastWhatIf({ inputs, baselineProfit, onChange }) {
  const live = useMemo(() => calculateForecast(inputs), [inputs]);
  const delta = live.totalProfit - baselineProfit;
  const improved = delta > 0;
  const unchanged = Math.abs(delta) < 1;

  return (
    <div className="rounded-2xl border border-violet-200/60 bg-gradient-to-br from-violet-50/80 to-white p-6 shadow-lg">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-5 w-5 text-violet-600" />
          <h3 className="text-lg font-semibold text-slate-900">What-if simulator</h3>
        </div>
        <span
          className={`flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-semibold ${
            unchanged
              ? 'bg-slate-100 text-slate-600'
              : improved
                ? 'bg-emerald-100 text-emerald-800'
                : 'bg-amber-100 text-amber-800'
          }`}
        >
          {!unchanged &&
            (improved ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />)}
          {unchanged
            ? 'Tweak growth or costs to compare scenarios'
            : improved
              ? `Profit improved from ${formatCurrency(baselineProfit)} → ${formatCurrency(live.totalProfit)}`
              : `Profit decreased from ${formatCurrency(baselineProfit)} → ${formatCurrency(live.totalProfit)}`}
        </span>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-2 block text-xs font-semibold uppercase text-slate-500">
            Revenue growth %
          </label>
          <input
            type="range"
            min={0}
            max={30}
            value={inputs.revenueGrowthRate}
            onChange={(e) =>
              onChange({ ...inputs, revenueGrowthRate: Number(e.target.value) })
            }
            className="w-full accent-violet-600"
          />
          <p className="mt-1 text-sm font-bold text-violet-700">{inputs.revenueGrowthRate}%</p>
        </div>
        <div>
          <label className="mb-2 block text-xs font-semibold uppercase text-slate-500">
            Marketing budget
          </label>
          <input
            type="range"
            min={0}
            max={30000}
            step={500}
            value={inputs.marketingBudget}
            onChange={(e) =>
              onChange({ ...inputs, marketingBudget: Number(e.target.value) })
            }
            className="w-full accent-violet-600"
          />
          <p className="mt-1 text-sm font-bold text-violet-700">
            {formatCurrency(inputs.marketingBudget)}
          </p>
        </div>
        <div>
          <label className="mb-2 block text-xs font-semibold uppercase text-slate-500">
            Team salaries
          </label>
          <input
            type="range"
            min={0}
            max={80000}
            step={1000}
            value={inputs.teamSalary}
            onChange={(e) => onChange({ ...inputs, teamSalary: Number(e.target.value) })}
            className="w-full accent-violet-600"
          />
          <p className="mt-1 text-sm font-bold text-violet-700">
            {formatCurrency(inputs.teamSalary)}
          </p>
        </div>
        <div>
          <label className="mb-2 block text-xs font-semibold uppercase text-slate-500">
            Operating cost
          </label>
          <input
            type="range"
            min={0}
            max={50000}
            step={500}
            value={inputs.monthlyOperatingCost}
            onChange={(e) =>
              onChange({ ...inputs, monthlyOperatingCost: Number(e.target.value) })
            }
            className="w-full accent-violet-600"
          />
          <p className="mt-1 text-sm font-bold text-violet-700">
            {formatCurrency(inputs.monthlyOperatingCost)}
          </p>
        </div>
      </div>
    </div>
  );
}

