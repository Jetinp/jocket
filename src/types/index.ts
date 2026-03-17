export type Severity = 'RED' | 'AMBER' | 'GREEN' | 'BLUE';

export type ActionStatus = 'pending' | 'confirmed' | 'executed' | 'rolled_back';

export type IgnoreReason =
  | 'already_handling'
  | 'not_relevant'
  | 'disagree_diagnosis'
  | 'waiting_data'
  | 'custom';

export type UserRole = 'performance_marketer' | 'brand_manager' | 'cmo';

export type Platform = 'meta' | 'google' | 'tiktok' | 'linkedin';

export interface PerformanceMetric {
  label: string;
  value: number;
  previousValue: number;
  unit: string;
  target?: number;
  trend: number; // percentage change
}

export interface Campaign {
  id: string;
  name: string;
  platform: Platform;
  status: 'active' | 'paused' | 'ended';
  dailyBudget: number;
  spend: number;
  impressions: number;
  clicks: number;
  conversions: number;
  revenue: number;
  ctr: number;
  cpc: number;
  cpa: number;
  roas: number;
  frequency: number;
  severity?: Severity;
}

export interface Insight {
  id: string;
  timestamp: string;
  severity: Severity;
  headline: string;
  cause: string;
  confidenceScore: number;
  dollarImpact: number;
  dollarImpactPeriod: string;
  timeSensitivity: string;
  recommendedAction: string;
  projectedOutcome: string;
  actionLabel: string;
  secondaryActionLabel?: string;
  status: 'active' | 'acted' | 'snoozed' | 'ignored';
  actedAt?: string;
  outcomeResult?: string;
  ignoreReason?: IgnoreReason;
  campaignId?: string;
  category: InsightCategory;
}

export type InsightCategory =
  | 'creative_fatigue'
  | 'cpa_spike'
  | 'budget_pacing'
  | 'audience_overlap'
  | 'landing_page'
  | 'roas_below_target'
  | 'scaling_opportunity'
  | 'seasonal_trend'
  | 'competitor_activity'
  | 'policy_violation';

export interface ActionPreview {
  currentMetrics: { label: string; value: string }[];
  projectedMetrics: { label: string; value: string }[];
  confidence: number;
  note: string;
}

export interface BriefItem {
  insight: Insight;
  rank: number;
  actionPreview: ActionPreview;
}

export interface OnboardingState {
  step: number;
  metaConnected: boolean;
  brandName: string;
  brandColors: string[];
  logoUploaded: boolean;
  scanningComplete: boolean;
  insightsGenerated: boolean;
}

export interface DashboardMetrics {
  totalSpend: number;
  totalRevenue: number;
  blendedRoas: number;
  blendedCpa: number;
  avgCtr: number;
  activeCampaigns: number;
  budgetUtilization: number;
  anomalyCount: number;
}

export interface SpendDataPoint {
  date: string;
  spend: number;
  revenue: number;
}
