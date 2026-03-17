import type {
  Campaign,
  Insight,
  BriefItem,
  ActionPreview,
  DashboardMetrics,
  SpendDataPoint,
} from '../types';

export const dashboardMetrics: DashboardMetrics = {
  totalSpend: 28_420,
  totalRevenue: 89_340,
  blendedRoas: 3.14,
  blendedCpa: 24.6,
  avgCtr: 1.82,
  activeCampaigns: 14,
  budgetUtilization: 82,
  anomalyCount: 5,
};

export const spendHistory: SpendDataPoint[] = [
  { date: 'Mar 1', spend: 3200, revenue: 10100 },
  { date: 'Mar 2', spend: 3050, revenue: 9800 },
  { date: 'Mar 3', spend: 2800, revenue: 8700 },
  { date: 'Mar 4', spend: 3400, revenue: 11200 },
  { date: 'Mar 5', spend: 3100, revenue: 10400 },
  { date: 'Mar 6', spend: 2900, revenue: 9100 },
  { date: 'Mar 7', spend: 3350, revenue: 10800 },
  { date: 'Mar 8', spend: 3500, revenue: 11500 },
  { date: 'Mar 9', spend: 3200, revenue: 9400 },
  { date: 'Mar 10', spend: 3600, revenue: 12100 },
  { date: 'Mar 11', spend: 3100, revenue: 10200 },
  { date: 'Mar 12', spend: 3450, revenue: 11000 },
  { date: 'Mar 13', spend: 2950, revenue: 9600 },
  { date: 'Mar 14', spend: 3300, revenue: 10900 },
];

export const campaigns: Campaign[] = [
  {
    id: 'camp-001',
    name: 'Spring Essentials - Prospecting',
    platform: 'meta',
    status: 'active',
    dailyBudget: 420,
    spend: 5880,
    impressions: 892_000,
    clicks: 18_732,
    conversions: 312,
    revenue: 18_720,
    ctr: 2.1,
    cpc: 0.31,
    cpa: 18.85,
    roas: 3.18,
    frequency: 4.8,
    severity: 'RED',
  },
  {
    id: 'camp-002',
    name: 'Cart Abandoners Q1 - Retargeting',
    platform: 'meta',
    status: 'active',
    dailyBudget: 180,
    spend: 2520,
    impressions: 245_000,
    clicks: 6_125,
    conversions: 87,
    revenue: 6_090,
    ctr: 2.5,
    cpc: 0.41,
    cpa: 29.0,
    roas: 2.42,
    frequency: 3.2,
    severity: 'RED',
  },
  {
    id: 'camp-003',
    name: 'Summer Collection Launch',
    platform: 'meta',
    status: 'active',
    dailyBudget: 350,
    spend: 4900,
    impressions: 723_000,
    clicks: 15_183,
    conversions: 289,
    revenue: 20_230,
    ctr: 2.1,
    cpc: 0.32,
    cpa: 16.96,
    roas: 4.13,
    frequency: 2.1,
    severity: 'GREEN',
  },
  {
    id: 'camp-004',
    name: 'Brand Awareness - Lifestyle',
    platform: 'meta',
    status: 'active',
    dailyBudget: 200,
    spend: 2800,
    impressions: 456_000,
    clicks: 5_472,
    conversions: 45,
    revenue: 2_250,
    ctr: 1.2,
    cpc: 0.51,
    cpa: 62.22,
    roas: 0.8,
    frequency: 1.8,
  },
  {
    id: 'camp-005',
    name: 'Lookalike 1% - Purchasers 90d',
    platform: 'meta',
    status: 'active',
    dailyBudget: 300,
    spend: 4200,
    impressions: 634_000,
    clicks: 12_046,
    conversions: 234,
    revenue: 16_380,
    ctr: 1.9,
    cpc: 0.35,
    cpa: 17.95,
    roas: 3.9,
    frequency: 2.4,
    severity: 'BLUE',
  },
  {
    id: 'camp-006',
    name: 'Prospecting - Interest Based',
    platform: 'meta',
    status: 'active',
    dailyBudget: 250,
    spend: 3500,
    impressions: 567_000,
    clicks: 9_639,
    conversions: 156,
    revenue: 8_580,
    ctr: 1.7,
    cpc: 0.36,
    cpa: 22.44,
    roas: 2.45,
    frequency: 2.9,
    severity: 'AMBER',
  },
  {
    id: 'camp-007',
    name: 'Testimonial UGC - Video',
    platform: 'meta',
    status: 'active',
    dailyBudget: 150,
    spend: 2100,
    impressions: 312_000,
    clicks: 11_856,
    conversions: 198,
    revenue: 11_880,
    ctr: 3.8,
    cpc: 0.18,
    cpa: 10.61,
    roas: 5.66,
    frequency: 1.6,
    severity: 'BLUE',
  },
];

export const insights: Insight[] = [
  {
    id: 'INS-20260316-0001',
    timestamp: '2026-03-16T06:12:00Z',
    severity: 'RED',
    headline:
      "Ad Set 'Spring Essentials' CTR dropped 34% in 6 days while spend remained at $420/day.",
    cause:
      'Creative fatigue. Frequency reached 4.8x. 91% of target audience has seen this ad at least once. CTR decay rate: -6.2% per day over last 5 days.',
    confidenceScore: 88,
    dollarImpact: 280,
    dollarImpactPeriod: 'per day',
    timeSensitivity: 'Act within 6 hours',
    recommendedAction:
      'Deploy 3 pre-generated replacement creatives targeting Lookalike Audience 1% based on 90-day purchasers.',
    projectedOutcome:
      'CTR recovery +26%, estimated ROAS improvement from 2.1x to 3.0x.',
    actionLabel: 'Deploy New Creative',
    status: 'active',
    campaignId: 'camp-001',
    category: 'creative_fatigue',
  },
  {
    id: 'INS-20260316-0002',
    timestamp: '2026-03-16T05:48:00Z',
    severity: 'RED',
    headline:
      "Campaign 'Cart Abandoners Q1' CPA increased 62% in 48 hours, from $18 to $29.",
    cause:
      'Audience pool exhaustion. Active audience size dropped below 5,000 users. Retargeting window of 7 days is too narrow for current traffic volume.',
    confidenceScore: 79,
    dollarImpact: 185,
    dollarImpactPeriod: 'per day',
    timeSensitivity: 'Act within 12 hours',
    recommendedAction:
      "Expand retargeting window from 7 to 14 days and add 'Viewed Product' event as qualifying trigger.",
    projectedOutcome:
      'CPA reduction to $21, audience pool expansion to 12,000+.',
    actionLabel: 'Expand Audience Window',
    status: 'active',
    campaignId: 'camp-002',
    category: 'cpa_spike',
  },
  {
    id: 'INS-20260316-0003',
    timestamp: '2026-03-16T05:30:00Z',
    severity: 'AMBER',
    headline:
      'At current pace, March budget will underspend by $11,200 (18% of monthly allocation).',
    cause:
      'Three campaigns paused last week for creative refresh have not been reactivated. Two remaining active campaigns are performing at 4.1x ROAS but are budget-capped.',
    confidenceScore: 92,
    dollarImpact: 11200,
    dollarImpactPeriod: 'this month',
    timeSensitivity: 'Act within 48 hours to recover pacing by month-end',
    recommendedAction:
      'Increase daily budget on Summer Collection by $400 and Lookalike 1% by $250.',
    projectedOutcome:
      'Month-end spend within 3% of target. Projected incremental revenue: $8,400.',
    actionLabel: 'Reallocate $650 to Top Performers',
    status: 'active',
    category: 'budget_pacing',
  },
  {
    id: 'INS-20260316-0004',
    timestamp: '2026-03-16T05:15:00Z',
    severity: 'AMBER',
    headline:
      "Campaigns 'Prospecting - Interest' and 'Lookalike 1%' have 43% audience overlap.",
    cause:
      'Interest-based targeting and 1% lookalike targeting are pulling from heavily overlapping audience pools in the 25-34 female demographic. You are bidding against yourself for 43% of impressions.',
    confidenceScore: 71,
    dollarImpact: 120,
    dollarImpactPeriod: 'per day',
    timeSensitivity: 'Review within 24 hours',
    recommendedAction:
      'Exclude Lookalike audience from Interest campaign via audience exclusion rules.',
    projectedOutcome: 'CPM reduction of 15-20% on Interest campaign.',
    actionLabel: 'Add Audience Exclusion',
    status: 'active',
    campaignId: 'camp-006',
    category: 'audience_overlap',
  },
  {
    id: 'INS-20260316-0005',
    timestamp: '2026-03-16T04:50:00Z',
    severity: 'BLUE',
    headline:
      "New ad 'Testimonial - Sarah K.' launched 48 hours ago has CTR of 3.8%, which is 2.4x the account average.",
    cause:
      'Video testimonial format with a personal story hook is significantly outperforming static image ads in the same ad set. Hook rate (first 3 seconds watched) is 62% versus account average of 28%.',
    confidenceScore: 64,
    dollarImpact: 600,
    dollarImpactPeriod: 'per day in additional revenue',
    timeSensitivity:
      'Scale within 24 hours while novelty advantage persists',
    recommendedAction:
      'Increase budget 50% on this ad set and create 2 similar testimonial-format ads targeting adjacent audiences.',
    projectedOutcome: 'Capture 60% more impressions at a similar CTR.',
    actionLabel: 'Scale Budget +50%',
    status: 'active',
    campaignId: 'camp-007',
    category: 'scaling_opportunity',
  },
];

function makePreview(insight: Insight): ActionPreview {
  switch (insight.category) {
    case 'creative_fatigue':
      return {
        currentMetrics: [
          { label: 'CTR', value: '1.4%' },
          { label: 'Frequency', value: '4.8x' },
          { label: 'ROAS', value: '2.1x' },
          { label: 'Daily Spend', value: '$420' },
        ],
        projectedMetrics: [
          { label: 'CTR', value: '2.1%' },
          { label: 'Frequency', value: '1.0x' },
          { label: 'ROAS', value: '3.0x' },
          { label: 'Daily Spend', value: '$420' },
        ],
        confidence: 88,
        note: 'Based on performance of similar creative swaps across 340 comparable campaigns.',
      };
    case 'cpa_spike':
      return {
        currentMetrics: [
          { label: 'CPA', value: '$29.00' },
          { label: 'Audience Size', value: '4,800' },
          { label: 'Conversions/day', value: '6' },
          { label: 'Daily Spend', value: '$180' },
        ],
        projectedMetrics: [
          { label: 'CPA', value: '$21.00' },
          { label: 'Audience Size', value: '12,400' },
          { label: 'Conversions/day', value: '9' },
          { label: 'Daily Spend', value: '$180' },
        ],
        confidence: 79,
        note: 'Expanding retargeting window typically recovers 60-70% of CPA increase within 72 hours.',
      };
    case 'budget_pacing':
      return {
        currentMetrics: [
          { label: 'Projected Monthly Spend', value: '$51,800' },
          { label: 'Budget Target', value: '$63,000' },
          { label: 'Utilization', value: '82%' },
          { label: 'Underspend', value: '$11,200' },
        ],
        projectedMetrics: [
          { label: 'Projected Monthly Spend', value: '$61,100' },
          { label: 'Budget Target', value: '$63,000' },
          { label: 'Utilization', value: '97%' },
          { label: 'Incremental Revenue', value: '$8,400' },
        ],
        confidence: 92,
        note: 'Top-performing campaigns have headroom based on marginal ROAS analysis.',
      };
    case 'audience_overlap':
      return {
        currentMetrics: [
          { label: 'Overlap', value: '43%' },
          { label: 'CPM (Interest)', value: '$12.40' },
          { label: 'Self-Competition', value: 'Yes' },
          { label: 'Wasted Spend', value: '$120/day' },
        ],
        projectedMetrics: [
          { label: 'Overlap', value: '8%' },
          { label: 'CPM (Interest)', value: '$10.50' },
          { label: 'Self-Competition', value: 'No' },
          { label: 'Savings', value: '$120/day' },
        ],
        confidence: 71,
        note: 'Audience exclusion is a low-risk action with immediate effect.',
      };
    default:
      return {
        currentMetrics: [
          { label: 'CTR', value: '3.8%' },
          { label: 'Daily Budget', value: '$150' },
          { label: 'ROAS', value: '5.66x' },
          { label: 'Revenue', value: '$850/day' },
        ],
        projectedMetrics: [
          { label: 'CTR', value: '3.5%' },
          { label: 'Daily Budget', value: '$225' },
          { label: 'ROAS', value: '5.2x' },
          { label: 'Revenue', value: '$1,170/day' },
        ],
        confidence: 64,
        note: 'Early data (48 hours). CTR may normalize as audience expands. Monitor closely.',
      };
  }
}

export const briefItems: BriefItem[] = insights.map((insight, i) => ({
  insight,
  rank: i + 1,
  actionPreview: makePreview(insight),
}));
