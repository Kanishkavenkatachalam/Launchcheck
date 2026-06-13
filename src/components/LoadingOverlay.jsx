import { Rocket } from 'lucide-react';

export default function LoadingOverlay({ message = 'Analyzing your startup...' }) {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/40 backdrop-blur-sm">
      <div className="animate-scale-in mx-4 max-w-sm rounded-2xl border border-white/20 bg-white p-8 text-center shadow-2xl">
        <div className="relative mx-auto mb-6 h-16 w-16">
          <span className="absolute inset-0 animate-ping rounded-full bg-indigo-400/30" />
          <span className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 shadow-lg">
            <Rocket className="h-8 w-8 animate-pulse text-white" />
          </span>
        </div>
        <p className="text-lg font-semibold text-slate-900">{message}</p>
        <p className="mt-2 text-sm text-slate-500">
          Crunching projections & generating insights
        </p>
        <div className="mt-6 flex justify-center gap-1.5">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="h-2 w-2 rounded-full bg-indigo-500 animate-pulse"
              style={{ animationDelay: `${i * 150}ms` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
