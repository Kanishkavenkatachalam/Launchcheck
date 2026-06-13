const rows = [
  { key: 'budget', label: 'Budget' },
  { key: 'team', label: 'Team' },
  { key: 'experience', label: 'Experience' },
  { key: 'marketClarity', label: 'Market clarity' },
  { key: 'competition', label: 'Competition' },
];

export default function InputSummary({ inputs }) {
  return (
    <dl className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
      {rows.map(({ key, label }) => (
        <div
          key={key}
          className="rounded-xl border border-slate-100 bg-slate-50/80 px-3 py-2.5 transition-colors hover:border-indigo-100 hover:bg-white"
        >
          <dt className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
            {label}
          </dt>
          <dd className="mt-0.5 text-sm font-semibold text-slate-800">
            {inputs[key] || '—'}
          </dd>
        </div>
      ))}
    </dl>
  );
}
