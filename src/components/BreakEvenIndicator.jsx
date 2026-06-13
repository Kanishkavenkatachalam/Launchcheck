import { Target } from 'lucide-react';

export default function BreakEvenIndicator({ breakEvenMonth, forecastDuration }) {
  const reached = breakEvenMonth != null;
  const progress = reached
    ? Math.min(100, (breakEvenMonth / forecastDuration) * 100)
    : 0;

  return (
    <div className="glass-card rounded-2xl p-6">
      <div className="mb-4 flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 text-white shadow-lg">
          <Target className="h-5 w-5" />
        </span>
        <div>
          <h3 className="font-semibold text-slate-900">Break-even timeline</h3>
          <p className="text-sm text-slate-500">
            {reached
              ? `Profitability projected in month ${breakEvenMonth}`
              : `Not reached within ${forecastDuration} months`}
          </p>
        </div>
      </div>

      <div className="relative h-3 overflow-hidden rounded-full bg-slate-100">
        <div
          className={`h-full rounded-full transition-all duration-1000 ease-out ${
            reached
              ? 'bg-gradient-to-r from-amber-400 to-emerald-500'
              : 'bg-gradient-to-r from-rose-400 to-rose-500 w-full opacity-40'
          }`}
          style={{ width: reached ? `${progress}%` : '100%' }}
        />
        {reached && (
          <span
            className="absolute top-1/2 -translate-y-1/2 h-5 w-5 rounded-full border-2 border-white bg-emerald-500 shadow-md transition-all duration-1000"
            style={{ left: `calc(${progress}% - 10px)` }}
          />
        )}
      </div>

      <div className="mt-3 flex justify-between text-xs font-medium text-slate-500">
        <span>Month 1</span>
        <span>Month {forecastDuration}</span>
      </div>
    </div>
  );
}

