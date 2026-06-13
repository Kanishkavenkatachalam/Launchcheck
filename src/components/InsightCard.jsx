import { AlertCircle, CheckCircle2, Info, TrendingUp } from 'lucide-react';

const styles = {
  critical: {
    border: 'border-rose-200',
    bg: 'bg-rose-50/80',
    icon: AlertCircle,
    iconColor: 'text-rose-600',
  },
  warning: {
    border: 'border-amber-200',
    bg: 'bg-amber-50/80',
    icon: AlertCircle,
    iconColor: 'text-amber-600',
  },
  success: {
    border: 'border-emerald-200',
    bg: 'bg-emerald-50/80',
    icon: CheckCircle2,
    iconColor: 'text-emerald-600',
  },
  info: {
    border: 'border-indigo-200',
    bg: 'bg-indigo-50/80',
    icon: Info,
    iconColor: 'text-indigo-600',
  },
};

export default function InsightCard({ insight }) {
  const cfg = styles[insight.type] || styles.info;
  const Icon = cfg.icon;

  return (
    <li
      className={`flex gap-4 rounded-xl border p-4 transition-all hover:shadow-md ${cfg.border} ${cfg.bg}`}
    >
      <span
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white shadow-sm ${cfg.iconColor}`}
      >
        <Icon className="h-5 w-5" />
      </span>
      <div>
        <p className="font-semibold text-slate-900">{insight.title}</p>
        <p className="mt-1 text-sm leading-relaxed text-slate-600">{insight.body}</p>
      </div>
    </li>
  );
}

export function InvestorRecommendations({ items }) {
  if (!items?.length) return null;
  return (
    <div className="rounded-2xl border border-slate-200/80 bg-gradient-to-br from-slate-900 to-indigo-950 p-6 text-white shadow-xl">
      <div className="mb-4 flex items-center gap-2">
        <TrendingUp className="h-5 w-5 text-indigo-300" />
        <h3 className="font-semibold">Investor recommendations</h3>
      </div>
      <ul className="space-y-3 text-sm text-slate-300">
        {items.map((item) => (
          <li key={item.id} className="flex gap-2">
            <span className="text-indigo-400">→</span>
            <span>{item.body}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
