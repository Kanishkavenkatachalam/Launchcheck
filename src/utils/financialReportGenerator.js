import { formatCurrency } from './financialCalculator';

export function generateFinancialReport(inputs, result, insights) {
  const lines = [
    '═══════════════════════════════════════════════════════════',
    '           LAUNCHCHECK — FINANCIAL FORECAST REPORT',
    '═══════════════════════════════════════════════════════════',
    '',
    `Generated: ${new Date().toLocaleString()}`,
    '',
    '── INPUT ASSUMPTIONS ──────────────────────────────────────',
    '',
    `Initial Investment:        ${formatCurrency(inputs.initialInvestment)}`,
    `Monthly Operating Cost:    ${formatCurrency(inputs.monthlyOperatingCost)}`,
    `Expected Monthly Revenue:  ${formatCurrency(inputs.expectedMonthlyRevenue)}`,
    `Revenue Growth Rate:       ${inputs.revenueGrowthRate}% / month`,
    `Team Salary Expenses:      ${formatCurrency(inputs.teamSalary)}`,
    `Marketing Budget:          ${formatCurrency(inputs.marketingBudget)}`,
    `Miscellaneous:             ${formatCurrency(inputs.miscellaneous)}`,
    `Forecast Duration:         ${inputs.forecastDuration} months`,
    '',
    '── FINANCIAL SUMMARY ──────────────────────────────────────',
    '',
    `Total Revenue:             ${formatCurrency(result.totalRevenue)}`,
    `Total Expenses:            ${formatCurrency(result.totalExpenses)}`,
    `Net Profit (after investment): ${formatCurrency(result.totalProfit)}`,
    `Break-even Month:          ${
      result.breakEvenMonth ? `Month ${result.breakEvenMonth}` : 'Not reached'
    }`,
    `Sustainability Score:      ${result.sustainabilityScore}/100`,
    `Avg Final Margin:          ${result.avgMargin}%`,
    '',
    '── MONTHLY PROJECTION ─────────────────────────────────────',
    '',
    'Month | Revenue    | Expenses   | Profit     | Cumulative',
    '------|------------|------------|------------|------------',
  ];

  result.monthlyData.forEach((row) => {
    lines.push(
      `${String(row.month).padStart(5)} | ${padMoney(row.revenue)} | ${padMoney(row.expenses)} | ${padMoney(row.profit)} | ${padMoney(row.cumulative)}`,
    );
  });

  lines.push('', '── TOP BUSINESS INSIGHTS ──────────────────────────────────', '');

  insights.top3.forEach((item, i) => {
    lines.push(`${i + 1}. [${item.type.toUpperCase()}] ${item.title}`);
    lines.push(`   ${item.body}`);
    lines.push('');
  });

  lines.push(
    '── DISCLAIMER ─────────────────────────────────────────────',
    'Projections are illustrative only. Not financial or investment advice.',
    '© LaunchCheck',
    '═══════════════════════════════════════════════════════════',
  );

  return lines.join('\n');
}

function padMoney(n) {
  const s = formatCurrency(n);
  return s.padStart(10);
}

export function downloadFinancialReport(content, filename = 'launchcheck-financial-report.txt') {
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
