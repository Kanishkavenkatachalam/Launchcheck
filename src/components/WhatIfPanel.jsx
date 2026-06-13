import { useMemo } from 'react';
import { SlidersHorizontal, TrendingDown, TrendingUp } from 'lucide-react';
import { calculateRisk } from '../utils/riskCalculator';

const whatIfFields = [
  { key: 'budget', label: 'Budget', options: ['Low', 'Medium', 'High'] },
  { key: 'team', label: 'Team', options: ['Solo', '2-5', '5+'] },
  {
    key: 'experience',
    label: 'Experience',
    options: ['Beginner', 'Intermediate', 'Expert'],
  },
  { key: 'marketClarity', label: 'Market clarity', options: ['Yes', 'No'] },
  { key: 'competition', label: 'Competition', options: ['Low', 'Medium', 'High'] },
];

export default function WhatIfPanel({ inputs, baselinePercent, onChange }) {
  const live = useMemo(() => calculateRisk(inputs), [inputs]);
  const delta = baselinePercent - live.riskPercent;
  const improved = delta > 0;
  const unchanged = delta === 0;

  return (
    <div className="rounded-2xl border border-indigo-200/60 bg-gradient-to-br from-indigo-50/80 to-white p-6 shadow-lg shadow-indigo-100/40">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-5 w-5 text-indigo-600" />
          <h3 className="text-lg font-semibold text-slate-900">What-if analysis</h3>
        </div>
        <div
          className={`flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-semibold transition-all duration-300 ${
            unchanged
              ? 'bg-slate-100 text-slate-600'
              : improved
                ? 'bg-emerald-100 text-emerald-800'
                : 'bg-amber-100 text-amber-800'
          }`}
        >
          {!unchanged &&
            (improved ? (
              <TrendingDown className="h-4 w-4" />
            ) : (
              <TrendingUp className="h-4 w-4" />
            ))}
          {unchanged ? (
            <span>Adjust sliders to simulate changes</span>
          ) : improved ? (
            <span>
              Risk improved from {baselinePercent}% → {live.riskPercent}%
            </span>
          ) : (
            <span>
              Risk increased from {baselinePercent}% → {live.riskPercent}%
            </span>
          )}
        </div>
      </div>

      <div className="mb-4 flex items-baseline gap-3">
        <span className="text-3xl font-bold tabular-nums text-indigo-700">
          {live.riskPercent}%
        </span>
        <span className="rounded-full bg-white px-3 py-0.5 text-xs font-medium text-slate-600 shadow-sm">
          Live · {live.riskLevel} risk
        </span>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {whatIfFields.map(({ key, label, options }) => (
          <div key={key}>
            <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-slate-500">
              {label}
            </label>
            <div className="flex flex-wrap gap-1.5">
              {options.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => onChange({ ...inputs, [key]: opt })}
                  className={`rounded-lg px-2.5 py-1.5 text-xs font-medium transition-all ${
                    inputs[key] === opt
                      ? 'bg-indigo-600 text-white shadow-md'
                      : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:ring-indigo-300'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
