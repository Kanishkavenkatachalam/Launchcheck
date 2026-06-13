import { useAnimatedNumber } from '../hooks/useAnimatedNumber';
import { formatCompact, formatCurrency } from '../utils/financialCalculator';

const gradients = {
  revenue: 'from-emerald-500 to-teal-600',
  expenses: 'from-rose-500 to-orange-500',
  profit: 'from-indigo-500 to-violet-600',
  breakeven: 'from-amber-500 to-yellow-500',
  sustainability: 'from-cyan-500 to-blue-600',
};

export default function ForecastCard({
  title,
  value,
  format = 'currency',
  suffix = '',
  icon: Icon,
  variant = 'profit',
  subtext,
}) {
  const numericTarget =
    format === 'month' || format === 'text' ? 0 : Math.round(Number(value) || 0);
  const animated = useAnimatedNumber(numericTarget, 1000);

  let display = value;
  if (format === 'currency') display = formatCurrency(animated);
  else if (format === 'compact') display = formatCompact(animated);
  else if (format === 'percent') display = `${animated}${suffix || '%'}`;
  else if (format === 'month') display = value;
  else if (format === 'text') display = value;

  return (
    <article className="group relative overflow-hidden rounded-2xl border border-white/60 bg-white/90 p-5 shadow-card backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-glow">
      <div
        className={`pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-gradient-to-br ${gradients[variant] || gradients.profit} opacity-20 blur-2xl transition-opacity group-hover:opacity-30`}
        aria-hidden
      />
      <div className="relative flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            {title}
          </p>
          <p className="mt-2 text-2xl font-bold tabular-nums tracking-tight text-slate-900 sm:text-3xl">
            {display}
          </p>
          {subtext && (
            <p className="mt-1 text-xs text-slate-500">{subtext}</p>
          )}
        </div>
        {Icon && (
          <span
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${gradients[variant] || gradients.profit} text-white shadow-lg`}
          >
            <Icon className="h-5 w-5" />
          </span>
        )}
      </div>
    </article>
  );
}
