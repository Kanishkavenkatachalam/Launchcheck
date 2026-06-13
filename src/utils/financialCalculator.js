/**
 * LaunchCheck Financial Forecast Engine
 *
 * Month-by-month simulation:
 * - Revenue compounds by growth rate each month
 * - Expenses = operating + salaries + marketing + misc (fixed per month)
 * - Profit = revenue - expenses (monthly)
 * - Cumulative = initial investment (negative) + running sum of monthly profit
 * - Break-even = first month cumulative >= 0
 * - Sustainability = composite score from runway, margin, break-even speed
 */

export const FORECAST_DURATIONS = [6, 12, 24];

export const EMPTY_FORECAST_INPUTS = {
  initialInvestment: 75000,
  monthlyOperatingCost: 6000,
  expectedMonthlyRevenue: 8000,
  revenueGrowthRate: 10,
  teamSalary: 15000,
  marketingBudget: 4000,
  miscellaneous: 2000,
  forecastDuration: 12,
};

/**
 * @param {Object} inputs
 * @returns {Object} Full forecast result
 */
export function calculateForecast(inputs) {
  const months = Number(inputs.forecastDuration) || 12;
  const growthRate = Number(inputs.revenueGrowthRate) / 100;
  const initialInvestment = Number(inputs.initialInvestment) || 0;

  const fixedMonthlyExpenses =
    Number(inputs.monthlyOperatingCost) +
    Number(inputs.teamSalary) +
    Number(inputs.marketingBudget) +
    Number(inputs.miscellaneous);

  const monthlyData = [];
  let revenue = Number(inputs.expectedMonthlyRevenue) || 0;
  let cumulative = -initialInvestment;
  let breakEvenMonth = null;
  let totalRevenue = 0;
  let totalExpenses = 0;

  for (let month = 1; month <= months; month += 1) {
    if (month > 1) {
      revenue = revenue * (1 + growthRate);
    }

    const expenses = fixedMonthlyExpenses;
    const profit = revenue - expenses;
    cumulative += profit;
    totalRevenue += revenue;
    totalExpenses += expenses;

    if (breakEvenMonth === null && cumulative >= 0) {
      breakEvenMonth = month;
    }

    monthlyData.push({
      month,
      label: `M${month}`,
      revenue: round2(revenue),
      expenses: round2(expenses),
      profit: round2(profit),
      cumulative: round2(cumulative),
    });
  }

  const totalProfit = round2(totalRevenue - totalExpenses - initialInvestment);
  const finalMonth = monthlyData[monthlyData.length - 1];
  const avgMargin =
    finalMonth && finalMonth.revenue > 0
      ? (finalMonth.profit / finalMonth.revenue) * 100
      : 0;

  const sustainabilityScore = computeSustainabilityScore({
    breakEvenMonth,
    months,
    totalProfit,
    avgMargin,
    initialInvestment,
    monthlyData,
  });

  return {
    monthlyData,
    totalRevenue: round2(totalRevenue),
    totalExpenses: round2(totalExpenses),
    totalProfit,
    breakEvenMonth,
    sustainabilityScore,
    fixedMonthlyExpenses: round2(fixedMonthlyExpenses),
    avgMargin: round2(avgMargin),
    runwayMonths: estimateRunway(monthlyData, initialInvestment),
  };
}

function round2(n) {
  return Math.round(n * 100) / 100;
}

/**
 * Months until cash runs out if cumulative keeps declining (simplified runway).
 */
function estimateRunway(monthlyData, initialInvestment) {
  if (!monthlyData.length) return 0;
  const last = monthlyData[monthlyData.length - 1];
  if (last.cumulative >= 0) return null;

  const burn = Math.abs(last.profit) || 1;
  const cash = Math.abs(last.cumulative);
  return Math.max(0, Math.ceil(cash / burn));
}

/**
 * Sustainability score 0–100 for investor-style readout.
 */
function computeSustainabilityScore({
  breakEvenMonth,
  months,
  totalProfit,
  avgMargin,
  initialInvestment,
  monthlyData,
}) {
  let score = 50;

  if (breakEvenMonth === null) {
    score -= 25;
    const lastCum = monthlyData[monthlyData.length - 1]?.cumulative ?? 0;
    if (lastCum < -initialInvestment * 0.5) score -= 15;
  } else if (breakEvenMonth <= 6) {
    score += 30;
  } else if (breakEvenMonth <= 12) {
    score += 18;
  } else if (breakEvenMonth <= 18) {
    score += 8;
  } else {
    score -= 10;
  }

  if (totalProfit > 0) score += 12;
  else score -= 15;

  if (avgMargin >= 25) score += 10;
  else if (avgMargin >= 10) score += 5;
  else if (avgMargin < 0) score -= 12;

  if (months >= 12 && breakEvenMonth && breakEvenMonth <= months * 0.5) {
    score += 5;
  }

  return Math.min(100, Math.max(0, Math.round(score)));
}

export function formatCurrency(value, currency = 'USD') {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(value ?? 0);
}

export function formatCompact(value) {
  const n = Number(value) || 0;
  if (Math.abs(n) >= 1_000_000) return `$${(n / 1_000_000).toFixed(1)}M`;
  if (Math.abs(n) >= 1_000) return `$${(n / 1_000).toFixed(1)}K`;
  return formatCurrency(n);
}
