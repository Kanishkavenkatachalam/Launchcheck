import { useAnimatedNumber } from '../hooks/useAnimatedNumber';
import { getRiskColor } from '../utils/riskCalculator';

export default function RiskMeter({ percent, level, size = 'large' }) {
  const animated = useAnimatedNumber(percent, 1400);
  const colors = getRiskColor(level);
  const isLarge = size === 'large';
  const radius = isLarge ? 88 : 56;
  const stroke = isLarge ? 10 : 7;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (animated / 100) * circumference;

  return (
    <div className="relative flex flex-col items-center">
      <span
        className="pointer-events-none absolute top-1/2 left-1/2 h-36 w-36 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-25 blur-2xl"
        style={{ backgroundColor: colors.meter }}
        aria-hidden
      />
      <svg
        className={`relative ${isLarge ? 'h-52 w-52' : 'h-36 w-36'}`}
        viewBox="0 0 200 200"
        aria-hidden
      >
        <circle
          cx="100"
          cy="100"
          r={radius}
          fill="none"
          stroke="#e2e8f0"
          strokeWidth={stroke}
        />
        <circle
          cx="100"
          cy="100"
          r={radius}
          fill="none"
          stroke={colors.meter}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          transform="rotate(-90 100 100)"
          className="transition-[stroke-dashoffset] duration-300 ease-out"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span
          className={`font-bold tabular-nums tracking-tight ${colors.text} ${
            isLarge ? 'text-5xl' : 'text-3xl'
          }`}
        >
          {animated}%
        </span>
        {isLarge && (
          <span className="mt-1 text-sm font-medium text-slate-500">Launch risk</span>
        )}
      </div>
    </div>
  );
}
