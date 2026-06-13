import { getRiskColor } from '../utils/riskCalculator';

export default function CompareBarChart({ scenarios }) {
  const max = Math.max(...scenarios.map((s) => s.riskPercent ?? 0), 1);

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xl">
      <h2 className="mb-6 text-sm font-semibold uppercase tracking-wider text-slate-500">
        Risk comparison
      </h2>
      <ul className="space-y-4">
        {scenarios.map((s) => {
          const colors = getRiskColor(s.riskLevel);
          const width = `${((s.riskPercent ?? 0) / max) * 100}%`;
          return (
            <li key={s.id}>
              <div className="mb-1.5 flex items-center justify-between gap-2 text-sm">
                <span className="truncate font-medium text-slate-800">{s.name}</span>
                <span className={`shrink-0 font-bold tabular-nums ${colors.text}`}>
                  {s.riskPercent}%
                </span>
              </div>
              <div className="h-3 overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full transition-all duration-700 ease-out"
                  style={{ width, backgroundColor: colors.meter }}
                />
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
