/**
 * LaunchCheck Risk Calculation Engine
 *
 * Weighted scoring model:
 * - Budget        → 25%
 * - Team          → 20%
 * - Experience    → 20%
 * - Competition   → 20%
 * - Market clarity → 15%
 *
 * Each factor maps to a 0–100 risk sub-score (higher = riskier).
 * Final risk = weighted sum, rounded to integer.
 */

const WEIGHTS = {
  budget: 0.25,
  team: 0.2,
  experience: 0.2,
  competition: 0.2,
  marketClarity: 0.15,
};

/** Factor sub-scores: higher values = higher launch risk */
const SCORES = {
  budget: { Low: 82, Medium: 48, High: 22 },
  team: { Solo: 78, '2-5': 42, '5+': 24 },
  experience: { Beginner: 88, Intermediate: 50, Expert: 18 },
  competition: { Low: 28, Medium: 52, High: 86 },
  marketClarity: { No: 92, Yes: 26 },
};

const FACTOR_LABELS = {
  budget: 'Budget constraints',
  team: 'Team composition',
  experience: 'Founder experience',
  competition: 'Competition intensity',
  marketClarity: 'Market clarity',
};

const FACTOR_KEYS = ['budget', 'team', 'experience', 'competition', 'marketClarity'];

function getFactorScore(key, value) {
  const map = SCORES[key];
  if (!map || value == null || value === '') return 50;
  return map[value] ?? 50;
}

/**
 * @param {Object} inputs
 * @returns {{ riskPercent: number, riskLevel: string, factors: Array, breakdown: Object }}
 */
export function calculateRisk(inputs) {
  const breakdown = {};
  const factors = [];

  for (const key of FACTOR_KEYS) {
    const inputKey = key === 'marketClarity' ? 'marketClarity' : key;
    const rawValue =
      key === 'marketClarity' ? inputs.marketClarity : inputs[key];
    const score = getFactorScore(key, rawValue);
    const weight = WEIGHTS[key];
    const contribution = Math.round(score * weight);

    breakdown[key] = {
      label: FACTOR_LABELS[key],
      value: rawValue,
      score,
      weight: weight * 100,
      contribution,
    };

    factors.push({
      key,
      label: FACTOR_LABELS[key],
      value: rawValue,
      score,
      contribution,
    });
  }

  const riskPercent = Math.min(
    100,
    Math.max(
      0,
      factors.reduce((sum, f) => {
        const w = WEIGHTS[f.key];
        return sum + f.score * w;
      }, 0),
    ),
  );

  const rounded = Math.round(riskPercent);
  const riskLevel = getRiskLevel(rounded);

  // Top 3 risk drivers by weighted contribution
  const topRiskFactors = [...factors]
    .sort((a, b) => b.contribution - a.contribution)
    .slice(0, 3)
    .map((f) => ({
      ...f,
      severity: f.score >= 70 ? 'high' : f.score >= 45 ? 'medium' : 'low',
    }));

  return {
    riskPercent: rounded,
    riskLevel,
    factors,
    topRiskFactors,
    breakdown,
  };
}

export function getRiskLevel(percent) {
  if (percent <= 40) return 'Low';
  if (percent <= 70) return 'Medium';
  return 'High';
}

export function getRiskColor(level) {
  switch (level) {
    case 'Low':
      return {
        text: 'text-emerald-600',
        bg: 'bg-emerald-50',
        border: 'border-emerald-200',
        ring: 'ring-emerald-500/20',
        meter: '#10b981',
        badge: 'bg-emerald-100 text-emerald-800',
      };
    case 'Medium':
      return {
        text: 'text-amber-600',
        bg: 'bg-amber-50',
        border: 'border-amber-200',
        ring: 'ring-amber-500/20',
        meter: '#f59e0b',
        badge: 'bg-amber-100 text-amber-800',
      };
    default:
      return {
        text: 'text-rose-600',
        bg: 'bg-rose-50',
        border: 'border-rose-200',
        ring: 'ring-rose-500/20',
        meter: '#f43f5e',
        badge: 'bg-rose-100 text-rose-800',
      };
  }
}

export const EMPTY_INPUTS = {
  idea: '',
  industry: '',
  budget: '',
  team: '',
  experience: '',
  marketClarity: '',
  competition: '',
};

export const FORM_STEPS = [
  { id: 'idea', title: 'Your idea', fields: ['idea', 'industry'] },
  { id: 'resources', title: 'Resources', fields: ['budget', 'team'] },
  { id: 'founder', title: 'Founder profile', fields: ['experience', 'marketClarity'] },
  { id: 'market', title: 'Market landscape', fields: ['competition'] },
];

export const INDUSTRIES = [
  'SaaS / Software',
  'E-commerce',
  'FinTech',
  'HealthTech',
  'EdTech',
  'AI / ML',
  'Consumer Apps',
  'B2B Services',
  'Hardware / IoT',
  'Other',
];
