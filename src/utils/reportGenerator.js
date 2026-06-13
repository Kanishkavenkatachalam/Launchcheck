/**
 * Generates a downloadable text report for the analysis.
 */
export function generateReport({ inputs, result, suggestions }) {
  const lines = [
    '═══════════════════════════════════════════════════════════',
    '                    LAUNCHCHECK REPORT',
    '           Check your startup before you launch',
    '═══════════════════════════════════════════════════════════',
    '',
    `Generated: ${new Date().toLocaleString()}`,
    '',
    '── INPUT SUMMARY ──────────────────────────────────────────',
    '',
    `Startup Idea:      ${inputs.idea || '—'}`,
    `Industry:          ${inputs.industry || '—'}`,
    `Budget:            ${inputs.budget || '—'}`,
    `Team Size:         ${inputs.team || '—'}`,
    `Founder Experience:${inputs.experience || '—'}`,
    `Market Clarity:    ${inputs.marketClarity || '—'}`,
    `Competition:       ${inputs.competition || '—'}`,
    '',
    '── RISK ASSESSMENT ────────────────────────────────────────',
    '',
    `Overall Risk Score: ${result.riskPercent}%`,
    `Risk Level:         ${result.riskLevel}`,
    '',
    'Top Risk Factors:',
  ];

  result.topRiskFactors.forEach((f, i) => {
    lines.push(`  ${i + 1}. ${f.label} (${f.value}) — contribution ~${f.contribution}%`);
  });

  lines.push('', '── SMART SUGGESTIONS ──────────────────────────────────────', '');

  suggestions.forEach((s, i) => {
    lines.push(`${i + 1}. ${s.title}`);
    lines.push(`   ${s.body}`);
    lines.push('');
  });

  lines.push(
    '── DISCLAIMER ─────────────────────────────────────────────',
    '',
    'This report is generated for educational and decision-support',
    'purposes only. It does not constitute financial or legal advice.',
    '',
    '© LaunchCheck — launchcheck.app',
    '═══════════════════════════════════════════════════════════',
  );

  return lines.join('\n');
}

export function downloadReport(content, filename = 'launchcheck-report.txt') {
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
