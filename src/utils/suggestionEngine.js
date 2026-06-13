/**
 * Contextual suggestion engine — maps inputs to actionable advice.
 */

const SUGGESTION_RULES = [
  {
    id: 'solo-cofounder',
    when: (i) => i.team === 'Solo',
    title: 'Find a co-founder',
    body: 'Solo founders face 2.3× higher burnout risk. Identify a complementary co-founder with skills you lack — technical, sales, or operations.',
    icon: 'users',
    priority: 90,
  },
  {
    id: 'high-competition-niche',
    when: (i) => i.competition === 'High',
    title: 'Target a defensible niche',
    body: 'In crowded markets, vertical specialization wins. Define a narrow ICP and own a specific workflow competitors overlook.',
    icon: 'target',
    priority: 88,
  },
  {
    id: 'low-budget-mvp',
    when: (i) => i.budget === 'Low',
    title: 'Ship a lean MVP',
    body: 'Constrain scope to one core job-to-be-done. Use no-code tools, manual concierge tests, and free tiers before raising capital.',
    icon: 'rocket',
    priority: 85,
  },
  {
    id: 'beginner-mentorship',
    when: (i) => i.experience === 'Beginner',
    title: 'Get structured mentorship',
    body: 'Join an accelerator, find an advisor with domain exits, or pair with experienced operators. Avoid costly mistakes early.',
    icon: 'graduation-cap',
    priority: 87,
  },
  {
    id: 'no-market-clarity',
    when: (i) => i.marketClarity === 'No',
    title: 'Validate before you build',
    body: 'Run 15+ customer discovery interviews. Test willingness-to-pay with landing pages and pre-orders before writing production code.',
    icon: 'search',
    priority: 92,
  },
  {
    id: 'medium-budget',
    when: (i) => i.budget === 'Medium',
    title: 'Allocate runway deliberately',
    body: 'Split budget: 40% product, 30% acquisition experiments, 20% ops/legal, 10% buffer. Track monthly burn against milestones.',
    icon: 'wallet',
    priority: 60,
  },
  {
    id: 'high-budget',
    when: (i) => i.budget === 'High',
    title: 'Avoid premature scaling',
    body: 'Capital is an accelerant, not a substitute for PMF. Cap team growth until retention metrics prove repeat value.',
    icon: 'trending-up',
    priority: 55,
  },
  {
    id: 'small-team',
    when: (i) => i.team === '2-5',
    title: 'Define clear ownership',
    body: 'Document RACI for product, growth, and ops. Weekly syncs with written decisions prevent duplicate work.',
    icon: 'clipboard',
    priority: 65,
  },
  {
    id: 'large-team',
    when: (i) => i.team === '5+',
    title: 'Align on one north-star metric',
    body: 'Larger teams drift without focus. Pick a single weekly KPI (activation, retention, or revenue) and cascade it.',
    icon: 'bar-chart',
    priority: 58,
  },
  {
    id: 'intermediate',
    when: (i) => i.experience === 'Intermediate',
    title: 'Build an advisory board',
    body: 'You have pattern recognition — extend it with 2–3 advisors who have scaled in your industry for intros and blind-spot checks.',
    icon: 'lightbulb',
    priority: 62,
  },
  {
    id: 'expert',
    when: (i) => i.experience === 'Expert',
    title: 'Leverage your unfair advantage',
    body: 'Double down on distribution channels and relationships only you have. Speed beats perfection at your experience level.',
    icon: 'zap',
    priority: 50,
  },
  {
    id: 'low-competition',
    when: (i) => i.competition === 'Low',
    title: 'Move fast to define the category',
    body: 'Blue oceans close quickly. Establish thought leadership, partnerships, and brand before copycats arrive.',
    icon: 'flag',
    priority: 70,
  },
  {
    id: 'medium-competition',
    when: (i) => i.competition === 'Medium',
    title: 'Differentiate on experience',
    body: 'Compete on UX, support, or integration depth — not price alone. Map competitor gaps from G2 reviews and support forums.',
    icon: 'sparkles',
    priority: 68,
  },
  {
    id: 'market-yes',
    when: (i) => i.marketClarity === 'Yes',
    title: 'Document your ICP playbook',
    body: 'Turn interview insights into a one-pager: persona, pain, alternatives, and why you win. Share with every hire.',
    icon: 'file-text',
    priority: 52,
  },
  {
    id: 'fintech',
    when: (i) => i.industry?.includes('FinTech'),
    title: 'Plan compliance early',
    body: 'Budget 3–6 months for regulatory review. Engage counsel before architecture decisions lock you in.',
    icon: 'shield',
    priority: 75,
  },
  {
    id: 'healthtech',
    when: (i) => i.industry?.includes('HealthTech'),
    title: 'HIPAA / data governance first',
    body: 'Design for compliance from day one. BAA agreements and audit trails are table stakes for health startups.',
    icon: 'heart-pulse',
    priority: 75,
  },
];

/**
 * @param {Object} inputs
 * @param {number} limit
 * @returns {Array<{ id, title, body, icon, priority }>}
 */
export function generateSuggestions(inputs, limit = 6) {
  const matched = SUGGESTION_RULES.filter((rule) => rule.when(inputs))
    .sort((a, b) => b.priority - a.priority);

  if (matched.length >= 3) return matched.slice(0, limit);

  const fallbacks = [
    {
      id: 'fallback-1',
      title: 'Set a 90-day launch milestone',
      body: 'Break your roadmap into weekly deliverables with a single measurable outcome per sprint.',
      icon: 'calendar',
      priority: 40,
    },
    {
      id: 'fallback-2',
      title: 'Track leading indicators',
      body: 'Monitor signups, activation rate, and NPS weekly — lagging revenue follows product-market fit.',
      icon: 'activity',
      priority: 35,
    },
  ];

  const ids = new Set(matched.map((m) => m.id));
  for (const fb of fallbacks) {
    if (matched.length >= limit) break;
    if (!ids.has(fb.id)) matched.push(fb);
  }

  return matched.slice(0, limit);
}
