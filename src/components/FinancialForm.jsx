import { Calculator, Sparkles } from 'lucide-react';
import { FORECAST_DURATIONS } from '../utils/financialCalculator';
import { formatCurrency } from '../utils/financialCalculator';

const fields = [
  {
    key: 'initialInvestment',
    label: 'Initial investment',
    min: 0,
    max: 500000,
    step: 5000,
    format: 'currency',
  },
  {
    key: 'expectedMonthlyRevenue',
    label: 'Expected monthly revenue',
    min: 0,
    max: 100000,
    step: 500,
    format: 'currency',
  },
  {
    key: 'revenueGrowthRate',
    label: 'Monthly revenue growth',
    min: 0,
    max: 30,
    step: 1,
    format: 'percent',
  },
  {
    key: 'monthlyOperatingCost',
    label: 'Monthly operating cost',
    min: 0,
    max: 50000,
    step: 500,
    format: 'currency',
  },
  {
    key: 'teamSalary',
    label: 'Team salary expenses',
    min: 0,
    max: 80000,
    step: 1000,
    format: 'currency',
  },
  {
    key: 'marketingBudget',
    label: 'Marketing budget',
    min: 0,
    max: 30000,
    step: 500,
    format: 'currency',
  },
  {
    key: 'miscellaneous',
    label: 'Miscellaneous expenses',
    min: 0,
    max: 20000,
    step: 250,
    format: 'currency',
  },
];

function formatValue(val, format) {
  if (format === 'percent') return `${val}%`;
  return formatCurrency(val);
}

export default function FinancialForm({ inputs, onChange, onSubmit }) {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit();
      }}
      className="glass-card rounded-2xl p-6 sm:p-8"
    >
      <div className="mb-6 flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600">
          <Sparkles className="h-5 w-5" />
        </span>
        <div>
          <h2 className="text-lg font-bold text-slate-900">Financial assumptions</h2>
          <p className="text-sm text-slate-500">Adjust sliders to model your startup runway</p>
        </div>
      </div>

      <div className="mb-6">
        <label className="mb-2 block text-sm font-semibold text-slate-700">
          Forecast duration
        </label>
        <div className="grid grid-cols-3 gap-2">
          {FORECAST_DURATIONS.map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => onChange({ ...inputs, forecastDuration: d })}
              className={`rounded-xl border py-3 text-sm font-semibold transition-all ${
                Number(inputs.forecastDuration) === d
                  ? 'border-indigo-500 bg-indigo-50 text-indigo-700 shadow-md'
                  : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
              }`}
            >
              {d} mo
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        {fields.map(({ key, label, min, max, step, format }) => (
          <div
            key={key}
            className="rounded-xl border border-slate-100 bg-slate-50/50 p-4 transition-colors hover:border-indigo-100 hover:bg-white"
          >
            <div className="mb-3 flex items-center justify-between">
              <label className="text-sm font-semibold text-slate-700">{label}</label>
              <span className="rounded-lg bg-white px-2 py-1 text-sm font-bold text-indigo-600 shadow-sm">
                {formatValue(inputs[key], format)}
              </span>
            </div>
            <input
              type="range"
              min={min}
              max={max}
              step={step}
              value={inputs[key]}
              onChange={(e) => onChange({ ...inputs, [key]: Number(e.target.value) })}
              className="h-2 w-full cursor-pointer appearance-none rounded-full bg-slate-200 accent-indigo-600"
            />
            <div className="mt-1 flex justify-between text-[10px] text-slate-400">
              <span>{formatValue(min, format)}</span>
              <span>{formatValue(max, format)}</span>
            </div>
          </div>
        ))}
      </div>

      <button type="submit" className="btn-primary mt-8 w-full justify-center sm:w-auto">
        <Calculator className="h-4 w-4" />
        Run financial forecast
      </button>
    </form>
  );
}

