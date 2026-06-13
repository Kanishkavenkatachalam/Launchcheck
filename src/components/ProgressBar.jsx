import { Check } from 'lucide-react';

export default function ProgressBar({ steps, currentStep }) {
  const progress = ((currentStep + 1) / steps.length) * 100;

  return (
    <div className="mb-8">
      <div className="mb-3 flex items-center justify-between text-sm">
        <span className="font-medium text-slate-700">
          Step {currentStep + 1} of {steps.length}
        </span>
        <span className="text-slate-500">{steps[currentStep]?.title}</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-slate-200">
        <div
          className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
      <ol className="mt-6 hidden gap-2 sm:flex">
        {steps.map((step, i) => {
          const done = i < currentStep;
          const active = i === currentStep;
          return (
            <li
              key={step.id}
              className={`flex flex-1 items-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium transition-all duration-300 ${
                done
                  ? 'border-indigo-200 bg-indigo-50 text-indigo-700'
                  : active
                    ? 'border-indigo-300 bg-white text-indigo-700 shadow-md shadow-indigo-100'
                    : 'border-slate-200 bg-slate-50/80 text-slate-400'
              }`}
            >
              <span
                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[10px] ${
                  done
                    ? 'bg-indigo-600 text-white'
                    : active
                      ? 'bg-indigo-100 text-indigo-700 ring-2 ring-indigo-500/30'
                      : 'bg-slate-200 text-slate-500'
                }`}
              >
                {done ? <Check className="h-3.5 w-3.5" /> : i + 1}
              </span>
              <span className="truncate">{step.title}</span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
