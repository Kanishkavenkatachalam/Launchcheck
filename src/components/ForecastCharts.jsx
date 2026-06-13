import {
  Area,
  AreaChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { formatCompact } from '../utils/financialCalculator';

const tooltipStyle = {
  backgroundColor: 'rgba(15, 23, 42, 0.95)',
  border: 'none',
  borderRadius: '12px',
  color: '#f8fafc',
  fontSize: '12px',
};

function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-xl bg-slate-900 px-3 py-2 text-xs text-white shadow-xl">
      <p className="mb-1 font-semibold">{label}</p>
      {payload.map((entry) => (
        <p key={entry.name} style={{ color: entry.color }}>
          {entry.name}: {formatCompact(entry.value)}
        </p>
      ))}
    </div>
  );
}

export default function ForecastCharts({ monthlyData, breakEvenMonth }) {
  return (
    <div className="space-y-6">
      <div className="glass-card rounded-2xl p-4 sm:p-6">
        <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-500">
          Revenue vs expenses
        </h3>
        <div className="h-72 w-full min-w-0">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={monthlyData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="label" tick={{ fontSize: 11 }} stroke="#94a3b8" />
              <YAxis tickFormatter={(v) => formatCompact(v)} tick={{ fontSize: 11 }} stroke="#94a3b8" />
              <Tooltip content={<ChartTooltip />} />
              <Legend />
              <Line
                type="monotone"
                dataKey="revenue"
                name="Revenue"
                stroke="#10b981"
                strokeWidth={2.5}
                dot={false}
                animationDuration={800}
              />
              <Line
                type="monotone"
                dataKey="expenses"
                name="Expenses"
                stroke="#f43f5e"
                strokeWidth={2.5}
                dot={false}
                animationDuration={800}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="glass-card rounded-2xl p-4 sm:p-6">
        <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-500">
          Profit growth & cumulative cash
        </h3>
        <div className="h-72 w-full min-w-0">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={monthlyData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="profitGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#6366f1" stopOpacity={0.4} />
                  <stop offset="100%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="cumGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#06b6d4" stopOpacity={0.35} />
                  <stop offset="100%" stopColor="#06b6d4" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="label" tick={{ fontSize: 11 }} stroke="#94a3b8" />
              <YAxis tickFormatter={(v) => formatCompact(v)} tick={{ fontSize: 11 }} stroke="#94a3b8" />
              <Tooltip content={<ChartTooltip />} />
              <Legend />
              <Area
                type="monotone"
                dataKey="profit"
                name="Monthly profit"
                stroke="#6366f1"
                fill="url(#profitGrad)"
                strokeWidth={2}
                animationDuration={900}
              />
              <Area
                type="monotone"
                dataKey="cumulative"
                name="Cumulative"
                stroke="#06b6d4"
                fill="url(#cumGrad)"
                strokeWidth={2}
                animationDuration={900}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        {breakEvenMonth && (
          <p className="mt-2 text-center text-xs text-emerald-600">
            Break-even marker: Month {breakEvenMonth}
          </p>
        )}
      </div>

      <div className="glass-card overflow-hidden rounded-2xl">
        <h3 className="border-b border-slate-100 px-6 py-4 text-sm font-semibold uppercase tracking-wider text-slate-500">
          Monthly financial table
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead className="bg-slate-50/80 text-xs uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-6 py-3">Month</th>
                <th className="px-6 py-3">Revenue</th>
                <th className="px-6 py-3">Expenses</th>
                <th className="px-6 py-3">Profit</th>
                <th className="px-6 py-3">Cumulative</th>
              </tr>
            </thead>
            <tbody>
              {monthlyData.map((row) => (
                <tr
                  key={row.month}
                  className={`border-t border-slate-50 transition-colors hover:bg-indigo-50/40 ${
                    row.month === breakEvenMonth ? 'bg-emerald-50/60' : ''
                  }`}
                >
                  <td className="px-6 py-3 font-medium text-slate-900">
                    {row.label}
                    {row.month === breakEvenMonth && (
                      <span className="ml-2 rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
                        B/E
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-3 text-emerald-700">{formatCompact(row.revenue)}</td>
                  <td className="px-6 py-3 text-rose-600">{formatCompact(row.expenses)}</td>
                  <td
                    className={`px-6 py-3 font-medium ${
                      row.profit >= 0 ? 'text-indigo-700' : 'text-rose-600'
                    }`}
                  >
                    {formatCompact(row.profit)}
                  </td>
                  <td className="px-6 py-3 text-slate-700">{formatCompact(row.cumulative)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

