export default function ResultCard({
  title,
  icon: Icon,
  emoji,
  children,
  className = '',
}) {
  return (
    <section
      className={`animate-scale-in glass-card rounded-2xl p-6 transition-shadow hover:shadow-2xl hover:shadow-indigo-100/40 ${className}`}
    >
      <header className="mb-5 flex items-center gap-3">
        {Icon && (
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-50 to-violet-50 text-indigo-600 ring-1 ring-indigo-100">
            <Icon className="h-5 w-5" />
          </span>
        )}
        <h2 className="text-lg font-semibold text-slate-900">
          {emoji && <span className="mr-1.5">{emoji}</span>}
          {title}
        </h2>
      </header>
      {children}
    </section>
  );
}
