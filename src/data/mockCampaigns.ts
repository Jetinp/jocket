import { Campaign, AggregateMetrics, DashboardMetric, MetricDataPoint } from '@/types'

function genSparkline(base: number, variance: number, points = 7, trend: 'up' | 'down' | 'flat' = 'flat'): MetricDataPoint[] {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
  return days.slice(0, points).map((d, i) => {
    const trendAdjust = trend === 'up' ? i * (variance * 0.3) : trend === 'down' ? -i * (variance * 0.3) : 0
    return { date: d, value: base + trendAdjust + (Math.random() - 0.5) * variance }
  })
}

export const mockCampaigns: Campaign[] = [
  {
    id: 'camp-201',
    platform: 'meta',
    platformCampaignId: '20000000001',
    name: 'Skincare Routine Prospecting',
    objective: 'Conversions',
    status: 'active',
    dailyBudget: 600,
    metrics: { spend: 4200, impressions: 310000, clicks: 5200, ctr: 1.67, cpc: 0.81, cpm: 13.5, cpa: 28.0, conversions: 150, roas: 2.4, revenue: 10080, frequency: 3.2 },
    sparklineData: [2.5, 2.4, 2.3, 2.4, 2.3, 2.5, 2.4],
    anomalySeverity: 'RED',
    anomalyMessage: 'CTR dropped 42% in 5 days — creative fatigue',
    adSets: [
      {
        id: 'as-201-1', name: 'Broad — Women 25-55', audienceTargeting: 'Broad, Women, 25-55, US', budget: 400, status: 'active',
        metrics: { spend: 2800, impressions: 200000, clicks: 3500, ctr: 1.75, cpc: 0.80, cpm: 14.0, cpa: 26.5, conversions: 105, roas: 2.6, revenue: 7280 },
        ads: [{ id: 'ad-201', name: 'Anti-Aging Serum Video', status: 'active', creativeAssetId: 'ca-201', metrics: { spend: 1400, impressions: 100000, clicks: 1750, ctr: 1.75, cpc: 0.80, cpm: 14.0, cpa: 26.5, conversions: 52, roas: 2.6, revenue: 3640 } }],
      },
      {
        id: 'as-201-2', name: 'Lookalike 2% — High AOV', audienceTargeting: '2% Lookalike — Top 10% LTV', budget: 200, status: 'active',
        metrics: { spend: 1400, impressions: 110000, clicks: 1700, ctr: 1.54, cpc: 0.82, cpm: 12.7, cpa: 31.1, conversions: 45, roas: 2.0, revenue: 2800 },
        ads: [{ id: 'ad-202', name: 'Glow Routine Carousel', status: 'active', creativeAssetId: 'ca-202', metrics: { spend: 1400, impressions: 110000, clicks: 1700, ctr: 1.54, cpc: 0.82, cpm: 12.7, cpa: 31.1, conversions: 45, roas: 2.0, revenue: 2800 } }],
      },
    ],
  },
  {
    id: 'camp-202',
    platform: 'meta',
    platformCampaignId: '20000000002',
    name: 'Eco-Friendly Dish Soap Retargeting',
    objective: 'Conversions',
    status: 'active',
    dailyBudget: 250,
    metrics: { spend: 1750, impressions: 95000, clicks: 2100, ctr: 2.21, cpc: 0.83, cpm: 18.4, cpa: 32.4, conversions: 54, roas: 1.9, revenue: 3325, frequency: 5.8 },
    sparklineData: [1.9, 2.0, 1.8, 1.9, 1.9, 1.8, 1.9],
    anomalySeverity: 'RED',
    anomalyMessage: 'CPA increased 55% in 24h — audience exhaustion',
    adSets: [
      {
        id: 'as-202-1', name: 'Site Visitors 14 Days', audienceTargeting: 'All website visitors, 14 days', budget: 250, status: 'active',
        metrics: { spend: 1750, impressions: 95000, clicks: 2100, ctr: 2.21, cpc: 0.83, cpm: 18.4, cpa: 32.4, conversions: 54, roas: 1.9, revenue: 3325 },
        ads: [{ id: 'ad-203', name: 'Spring Cleaning Promo', status: 'active', creativeAssetId: 'ca-203', metrics: { spend: 1750, impressions: 95000, clicks: 2100, ctr: 2.21, cpc: 0.83, cpm: 18.4, cpa: 32.4, conversions: 54, roas: 1.9, revenue: 3325 } }],
      },
    ],
  },
  {
    id: 'camp-203',
    platform: 'meta',
    platformCampaignId: '20000000003',
    name: 'Premium Coffee Bean Subs',
    objective: 'Conversions',
    status: 'active',
    dailyBudget: 500,
    metrics: { spend: 3500, impressions: 480000, clicks: 7600, ctr: 1.58, cpc: 0.46, cpm: 7.3, cpa: 16.6, conversions: 210, roas: 4.8, revenue: 16800, frequency: 1.9 },
    sparklineData: [4.2, 4.4, 4.5, 4.7, 4.8, 4.8, 4.8],
    anomalySeverity: 'GREEN',
    anomalyMessage: 'Performing exceptionally well — scale budget',
    adSets: [
      {
        id: 'as-203-1', name: 'Interest — Specialty Coffee', audienceTargeting: 'Interests: Espresso, Roasting', budget: 300, status: 'active',
        metrics: { spend: 2100, impressions: 290000, clicks: 4800, ctr: 1.65, cpc: 0.44, cpm: 7.2, cpa: 15.0, conversions: 140, roas: 5.2, revenue: 10920 },
        ads: [{ id: 'ad-204', name: 'Single Origin Pour Over', status: 'active', creativeAssetId: 'ca-204', metrics: { spend: 2100, impressions: 290000, clicks: 4800, ctr: 1.65, cpc: 0.44, cpm: 7.2, cpa: 15.0, conversions: 140, roas: 5.2, revenue: 10920 } }],
      },
      {
        id: 'as-203-2', name: 'Lookalike 1% — Current Subs', audienceTargeting: '1% Lookalike — Active Subscribers', budget: 200, status: 'active',
        metrics: { spend: 1400, impressions: 190000, clicks: 2800, ctr: 1.47, cpc: 0.50, cpm: 7.4, cpa: 20.0, conversions: 70, roas: 4.2, revenue: 5880 },
        ads: [{ id: 'ad-205', name: 'Morning Brew Routine', status: 'active', creativeAssetId: 'ca-205', metrics: { spend: 1400, impressions: 190000, clicks: 2800, ctr: 1.47, cpc: 0.50, cpm: 7.4, cpa: 20.0, conversions: 70, roas: 4.2, revenue: 5880 } }],
      },
    ],
  },
  {
    id: 'camp-204',
    platform: 'meta',
    platformCampaignId: '20000000004',
    name: 'Pet Dog Kibble Promo',
    objective: 'Conversions',
    status: 'active',
    dailyBudget: 350,
    metrics: { spend: 2450, impressions: 550000, clicks: 4600, ctr: 0.83, cpc: 0.53, cpm: 4.4, cpa: 37.6, conversions: 65, roas: 1.4, revenue: 3430, frequency: 1.5 },
    sparklineData: [1.6, 1.5, 1.4, 1.5, 1.4, 1.4, 1.4],
    anomalySeverity: 'AMBER',
    anomalyMessage: 'ROAS below target — needs audience refresh',
    adSets: [
      {
        id: 'as-204-1', name: 'Interest — Pet Owners', audienceTargeting: 'Pet Foods, Dog Training', budget: 350, status: 'active',
        metrics: { spend: 2450, impressions: 550000, clicks: 4600, ctr: 0.83, cpc: 0.53, cpm: 4.4, cpa: 37.6, conversions: 65, roas: 1.4, revenue: 3430 },
        ads: [{ id: 'ad-206', name: 'Healthy Premium Ingredients', status: 'active', creativeAssetId: 'ca-206', metrics: { spend: 2450, impressions: 550000, clicks: 4600, ctr: 0.83, cpc: 0.53, cpm: 4.4, cpa: 37.6, conversions: 65, roas: 1.4, revenue: 3430 } }],
      },
    ],
  },
  {
    id: 'camp-205',
    platform: 'meta',
    platformCampaignId: '20000000005',
    name: 'Vegan Protein Powder Testimonial',
    objective: 'Conversions',
    status: 'active',
    dailyBudget: 200,
    metrics: { spend: 1400, impressions: 115000, clicks: 3800, ctr: 3.30, cpc: 0.36, cpm: 12.1, cpa: 15.5, conversions: 90, roas: 5.1, revenue: 7140, frequency: 1.3 },
    sparklineData: [4.5, 4.8, 5.0, 5.2, 5.1, 5.0, 5.1],
    anomalySeverity: 'BLUE',
    anomalyMessage: 'UGC creative outperforming average by 2.1x',
    adSets: [
      {
        id: 'as-205-1', name: 'Broad — Fitness 18-35', audienceTargeting: 'Broad, US, 18-35', budget: 200, status: 'active',
        metrics: { spend: 1400, impressions: 115000, clicks: 3800, ctr: 3.30, cpc: 0.36, cpm: 12.1, cpa: 15.5, conversions: 90, roas: 5.1, revenue: 7140 },
        ads: [{ id: 'ad-207', name: 'UGC Gym Review', status: 'active', creativeAssetId: 'ca-207', metrics: { spend: 1400, impressions: 115000, clicks: 3800, ctr: 3.30, cpc: 0.36, cpm: 12.1, cpa: 15.5, conversions: 90, roas: 5.1, revenue: 7140 } }],
      },
    ],
  },
  {
    id: 'camp-206',
    platform: 'meta',
    platformCampaignId: '20000000006',
    name: 'Organic Tea Assortment',
    objective: 'Conversions',
    status: 'active',
    dailyBudget: 280,
    metrics: { spend: 1960, impressions: 260000, clicks: 4200, ctr: 1.61, cpc: 0.46, cpm: 7.5, cpa: 22.2, conversions: 88, roas: 2.8, revenue: 5488, frequency: 2.1 },
    sparklineData: [2.5, 2.6, 2.7, 2.8, 2.8, 2.9, 2.8],
    adSets: [
      {
        id: 'as-206-1', name: 'Lookalike 1% — High LTV', audienceTargeting: '1% Lookalike — Top Customers', budget: 280, status: 'active',
        metrics: { spend: 1960, impressions: 260000, clicks: 4200, ctr: 1.61, cpc: 0.46, cpm: 7.5, cpa: 22.2, conversions: 88, roas: 2.8, revenue: 5488 },
        ads: [{ id: 'ad-208', name: 'Winter Wellness Pack', status: 'active', creativeAssetId: 'ca-208', metrics: { spend: 1960, impressions: 260000, clicks: 4200, ctr: 1.61, cpc: 0.46, cpm: 7.5, cpa: 22.2, conversions: 88, roas: 2.8, revenue: 5488 } }],
      },
    ],
  },
  {
    id: 'camp-207', platform: 'meta', platformCampaignId: '20000000007',
    name: 'Protein Smoothie Test', objective: 'Conversions', status: 'active', dailyBudget: 320,
    metrics: { spend: 2240, impressions: 140000, clicks: 1200, ctr: 0.85, cpc: 1.86, cpm: 16.0, cpa: 45.0, conversions: 50, roas: 1.2, revenue: 2688, frequency: 1.8 },
    sparklineData: [0.9, 0.8, 1.2, 1.3, 1.2, 1.3, 1.2],
    anomalySeverity: 'AMBER',
    anomalyMessage: 'CTR is 60% below average',
    adSets: [ { id: 'as-207-1', name: 'Broad', audienceTargeting: 'Broad', budget: 320, status: 'active', metrics: { spend: 2240, impressions: 140000, clicks: 1200, ctr: 0.85, cpc: 1.86, cpm: 16.0, cpa: 45.0, conversions: 50, roas: 1.2, revenue: 2688 }, ads: [] } ]
  },
  {
    id: 'camp-208', platform: 'meta', platformCampaignId: '20000000008',
    name: 'Hair Oil Retargeting', objective: 'Conversions', status: 'active', dailyBudget: 1200,
    metrics: { spend: 8400, impressions: 480000, clicks: 6500, ctr: 1.35, cpc: 1.29, cpm: 17.5, cpa: 34.0, conversions: 247, roas: 1.8, revenue: 15120, frequency: 3.5 },
    sparklineData: [1.9, 1.8, 1.8, 1.9, 1.8, 1.8, 1.8],
    anomalySeverity: 'AMBER',
    anomalyMessage: 'Blended ROAS is 22% below target',
    adSets: [ { id: 'as-208-1', name: 'Retargeting', audienceTargeting: 'WCA 180 Days', budget: 1200, status: 'active', metrics: { spend: 8400, impressions: 480000, clicks: 6500, ctr: 1.35, cpc: 1.29, cpm: 17.5, cpa: 34.0, conversions: 247, roas: 1.8, revenue: 15120 }, ads: [] } ]
  },
  {
    id: 'camp-209', platform: 'meta', platformCampaignId: '20000000009',
    name: 'Natural Deodorant Prospecting', objective: 'Conversions', status: 'active', dailyBudget: 1000,
    metrics: { spend: 7000, impressions: 550000, clicks: 9000, ctr: 1.63, cpc: 0.77, cpm: 12.7, cpa: 28.0, conversions: 250, roas: 2.1, revenue: 14700, frequency: 1.7 },
    sparklineData: [2.5, 2.4, 2.3, 2.2, 2.0, 1.9, 2.1],
    anomalySeverity: 'RED',
    anomalyMessage: 'Landing page CVR dropped from 3.2% → 1.8%',
    adSets: [ { id: 'as-209-1', name: 'Interest', audienceTargeting: 'Natural Products', budget: 1000, status: 'active', metrics: { spend: 7000, impressions: 550000, clicks: 9000, ctr: 1.63, cpc: 0.77, cpm: 12.7, cpa: 28.0, conversions: 250, roas: 2.1, revenue: 14700 }, ads: [] } ]
  },
  {
    id: 'camp-210', platform: 'meta', platformCampaignId: '20000000010',
    name: 'Mouthwash Performance', objective: 'Conversions', status: 'active', dailyBudget: 340,
    metrics: { spend: 2380, impressions: 180000, clicks: 2200, ctr: 1.22, cpc: 1.08, cpm: 13.2, cpa: 26.0, conversions: 91, roas: 2.7, revenue: 6426, frequency: 2.0 },
    sparklineData: [2.7, 2.8, 2.6, 2.7, 2.7, 2.8, 2.7],
    anomalySeverity: 'RED',
    anomalyMessage: 'Ad policy risk: \'guaranteed results\' in copy',
    adSets: [ { id: 'as-210-1', name: 'Broad', audienceTargeting: 'Broad', budget: 340, status: 'active', metrics: { spend: 2380, impressions: 180000, clicks: 2200, ctr: 1.22, cpc: 1.08, cpm: 13.2, cpa: 26.0, conversions: 91, roas: 2.7, revenue: 6426 }, ads: [] } ]
  }
]

export const mockAggregateMetrics: AggregateMetrics = {
  totalSpend: 35280,
  totalImpressions: 3160000,
  totalClicks: 46400,
  avgCTR: 1.46,
  avgCPC: 0.76,
  avgCPM: 11.16,
  avgCPA: 27.2,
  totalConversions: 1295,
  blendedROAS: 2.41,
  totalRevenue: 85197,
  targetROAS: 3.0,
  targetCPA: 26,
  budgetUtilization: 88,
}

export const mockDashboardMetrics: DashboardMetric[] = [
  { label: 'Total Ad Spend', tooltip: 'The total amount of money spent on your active ad campaigns over the selected time period.', value: 35280, format: 'currency', change: 11.4, trend: 'up', sparkline: genSparkline(4000, 450, 7, 'up') },
  { label: 'Ad Views', tooltip: 'The total number of times your ads were displayed on screen to potential customers.', value: 3160000, format: 'number', change: 16.2, trend: 'up', isGood: true, sparkline: genSparkline(300000, 40000, 7, 'up') },
  { label: 'Link Clicks', tooltip: 'The total number of times users clicked on your ad to visit your website or app.', value: 46400, format: 'number', change: 9.8, trend: 'up', isGood: true, sparkline: genSparkline(6000, 550, 7, 'up') },
  { label: 'Click-Through Rate', tooltip: 'The percentage of people who saw your ad and clicked on it. A higher rate means your ad is relevant.', value: 1.46, format: 'percent', change: -8.2, trend: 'down', isGood: false, anomaly: 'CTR dropped 42% on top campaign', sparkline: genSparkline(1.5, 0.15, 7, 'down') },
  { label: 'Cost per Acquisition', tooltip: 'The average amount you spend to get one new customer to make a purchase.', value: 27.2, format: 'currency', change: 6.5, trend: 'up', target: 26, isGood: false, sparkline: genSparkline(26, 2, 7, 'up') },
  { label: 'Return on Ad Spend', tooltip: 'How much revenue you earn for every $1 spent on ads. 3.0 means you make $3.0 for every $1 spent.', value: 2.41, format: 'roas', change: -12.1, trend: 'down', target: 3.0, isGood: false, sparkline: genSparkline(2.5, 0.4, 7, 'down') },
  { label: 'Total Purchases', tooltip: 'The total number of successful purchases driven by your ad campaigns.', value: 1295, format: 'number', change: 18.5, trend: 'up', isGood: true, sparkline: genSparkline(180, 20, 7, 'up') },
  { label: 'Total Sales', tooltip: 'The total amount of revenue generated directly from these ad campaigns.', value: 85197, format: 'currency', change: 21.3, trend: 'up', isGood: true, sparkline: genSparkline(11000, 900, 7, 'up') },
]
