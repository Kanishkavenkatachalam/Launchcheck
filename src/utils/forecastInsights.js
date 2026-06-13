/**
 * Dynamic business insights from forecast results.
 */

export function generateForecastInsights(inputs, result) {
  const insights = [];
  const last = result.monthlyData[result.monthlyData.length - 1];
  const expenseRatio =
    last && last.revenue > 0 ? (last.expenses / last.revenue) * 100 : 100;

  if (result.totalProfit < 0) {
    insights.push({
      id: 'negative-profit',
      type: 'warning',
      title: 'Negative net position',
      body: 'Reduce operational costs, optimize pricing, or extend runway with additional capital before scaling spend.',
      priority: 95,
    });
  }

  if (last && last.expenses > last.revenue) {
    insights.push({
      id: 'expenses-exceed',
      type: 'warning',
      title: 'Expenses exceed revenue',
      body: 'Your burn rate outpaces income. Cut non-essential costs or increase monthly revenue through pricing or volume.',
      priority: 92,
    });
  }

  if (result.breakEvenMonth === null) {
    insights.push({
      id: 'no-breakeven',
      type: 'critical',
      title: 'No break-even within forecast',
      body: `You do not reach profitability in ${inputs.forecastDuration} months. Model a higher growth rate or lower fixed costs.`,
      priority: 98,
    });
  } else if (result.breakEvenMonth > 18) {
    insights.push({
      id: 'slow-breakeven',
      type: 'warning',
      title: 'Extended break-even timeline',
      body: `Break-even at month ${result.breakEvenMonth} is long for early-stage investors. Consider reducing burn rate.`,
      priority: 88,
    });
  } else if (result.breakEvenMonth <= 8) {
    insights.push({
      id: 'fast-breakeven',
      type: 'success',
      title: 'Strong break-even velocity',
      body: `Profitability in month ${result.breakEvenMonth} signals efficient unit economics and investor-ready discipline.`,
      priority: 85,
    });
  }

  if (result.sustainabilityScore >= 75) {
    insights.push({
      id: 'strong-sustainability',
      type: 'success',
      title: 'High sustainability score',
      body: 'Startup shows strong scaling potential. Document assumptions for investor decks and stress-test at 50% revenue.',
      priority: 80,
    });
  } else if (result.sustainabilityScore < 45) {
    insights.push({
      id: 'weak-sustainability',
      type: 'critical',
      title: 'Low sustainability score',
      body: 'Financial model suggests high risk. Revisit CAC, churn, and fixed cost structure before fundraising.',
      priority: 90,
    });
  }

  if (Number(inputs.revenueGrowthRate) >= 15 && result.totalProfit > 0) {
    insights.push({
      id: 'growth-strong',
      type: 'success',
      title: 'Aggressive growth paying off',
      body: 'High growth rate drives positive outcomes. Ensure ops and support can scale without margin collapse.',
      priority: 70,
    });
  }

  if (expenseRatio > 90) {
    insights.push({
      id: 'thin-margin',
      type: 'warning',
      title: 'Thin gross margin',
      body: 'Final-month expenses consume most revenue. Negotiate vendor terms and automate ops to protect margin.',
      priority: 75,
    });
  }

  if (Number(inputs.marketingBudget) > Number(inputs.expectedMonthlyRevenue) * 0.5) {
    insights.push({
      id: 'marketing-heavy',
      type: 'info',
      title: 'Marketing-heavy spend mix',
      body: 'Marketing exceeds 50% of starting revenue. Tie spend to CAC/LTV metrics and pause if payback exceeds 12 months.',
      priority: 65,
    });
  }

  insights.push({
    id: 'investor-tip',
    type: 'info',
    title: 'Investor recommendation',
    body: 'Present three scenarios (base, optimistic, conservative) and show monthly cash balance—not just P&L.',
    priority: 40,
  });

  const sorted = insights.sort((a, b) => b.priority - a.priority);
  const top3 = sorted.slice(0, 3);
  const investor = sorted.filter((i) =>
    ['critical', 'warning', 'success'].includes(i.type),
  ).slice(0, 2);

  return { top3, all: sorted, investor };
}
