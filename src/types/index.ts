/* ── Types matching PRD Section 7 Data Model ── */

export type Severity = 'RED' | 'AMBER' | 'GREEN' | 'BLUE'
export type UserRole = 'performance_marketer' | 'brand_manager' | 'cmo'
export type ActionStatus = 'pending' | 'executed' | 'rolled_back' | 'scheduled'
export type InsightStatus = 'active' | 'acted' | 'snoozed' | 'ignored'
export type Platform = 'meta' | 'google' | 'tiktok' | 'linkedin'

export interface Insight {
  id: string
  timestamp: Date
  severity: Severity
  status: InsightStatus
  headline: string
  cause: string
  confidenceScore: number
  signalBreakdown: string[]
  dollarImpact: number
  dollarImpactPeriod: string
  timeSensitivity: string
  recommendation: Recommendation
  projectedOutcome: string
  explainer?: string[]
  category: InsightCategory
  relatedCampaign?: string
  platform?: string
  relatedAd?: string
  actedAt?: Date
  outcomeData?: ActionOutcome
}

export type InsightCategory =
  | 'creative_fatigue'
  | 'cpa_spike'
  | 'budget_pacing'
  | 'budget_opportunity'
  | 'audience_overlap'
  | 'brand_compliance'
  | 'competitor_activity'
  | 'ctr_anomaly'
  | 'seasonal_opportunity'
  | 'landing_page'
  | 'roas_below_target'
  | 'audience_opportunity'
  | 'ad_policy_violation'

export interface Recommendation {
  id: string
  actionType: string
  actionLabel: string
  actionDescription: string
  projectedMetricChange: string
  confidence: number
  alternativeActions?: AlternativeAction[]
}

export interface AlternativeAction {
  label: string
  description: string
}

export interface ActionOutcome {
  metricChange24h: string
  metricChange48h?: string
  metricChange7d?: string
  projectedVsActual: string
  success: boolean
}

export interface Campaign {
  id: string
  platform: Platform
  platformCampaignId: string
  name: string
  objective: string
  status: 'active' | 'paused' | 'completed'
  dailyBudget: number
  lifetimeBudget?: number
  metrics: CampaignMetrics
  sparklineData: number[]
  adSets: AdSet[]
  anomalySeverity?: Severity
  anomalyMessage?: string
}

export interface CampaignMetrics {
  spend: number
  impressions: number
  clicks: number
  ctr: number
  cpc: number
  cpm: number
  cpa: number
  conversions: number
  roas: number
  revenue: number
  frequency?: number
}

export interface AdSet {
  id: string
  name: string
  audienceTargeting: string
  budget: number
  status: 'active' | 'paused'
  metrics: CampaignMetrics
  ads: Ad[]
}

export interface Ad {
  id: string
  name: string
  status: 'active' | 'paused' | 'rejected'
  creativeAssetId: string
  metrics: CampaignMetrics
}

export interface CreativeAsset {
  id: string
  type: 'image' | 'video' | 'text'
  url?: string
  brandComplianceScore: number
  generationSource: 'human' | 'ai'
}

export interface AggregateMetrics {
  totalSpend: number
  totalImpressions: number
  totalClicks: number
  avgCTR: number
  avgCPC: number
  avgCPM: number
  avgCPA: number
  totalConversions: number
  blendedROAS: number
  totalRevenue: number
  targetROAS: number
  targetCPA: number
  budgetUtilization: number
}

export interface MetricDataPoint {
  date: string
  value: number
}

export interface DashboardMetric {
  label: string
  tooltip?: string
  value: number
  format: 'currency' | 'percent' | 'roas' | 'number'
  change: number
  trend: 'up' | 'down' | 'flat'
  target?: number
  sparkline: MetricDataPoint[]
  isGood?: boolean
  anomaly?: string
}

export interface BriefItem {
  insightId: string
  rank: number
  deliveryChannel: 'in_app' | 'email' | 'slack'
  userAction?: 'acted' | 'snoozed' | 'ignored'
  ignoreReason?: string
  deliveryTimestamp: Date
}

export interface User {
  id: string
  name: string
  email: string
  role: UserRole
  avatarUrl?: string
  brandId: string
}

export interface Brand {
  id: string
  name: string
  industry: string
  logoUrl?: string
  colors: string[]
}

export interface AudienceSegment {
  id: string
  segmentName: string
  platform: 'Meta' | 'Google' | 'Klaviyo' | 'Shopify'
  size: number
  adSpendPerDay: number
  roas: number | null
  cpa: number | null
  overlapRisk: 'Low' | 'Medium' | 'HIGH' | null
  verdict: 'Scale' | 'Review' | 'Pause' | 'Activate' | 'Monitor'
  analysisSummary: string
  overlapDetail?: string
  recommendedAction: string
}
