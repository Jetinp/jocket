import express from 'express'
import cors from 'cors'

const app = express()
const PORT = 3001

app.use(cors())
app.use(express.json())

// ── Mock Data ──
const mockInsights = [
  {
    id: 'INS-20260316-0001',
    timestamp: new Date().toISOString(),
    severity: 'RED',
    status: 'active',
    headline: "Ad Set 'Spring Essentials' CTR dropped 34% in 6 days while spend remained at $420/day.",
    cause: 'Creative fatigue. Frequency reached 4.8x.',
    confidenceScore: 88,
    dollarImpact: 280,
    timeSensitivity: 'Act within 6 hours',
    recommendation: { actionType: 'deploy_creative', actionLabel: 'Deploy 3 Replacement Creatives', projectedMetricChange: 'CTR recovery +26%' },
  },
  {
    id: 'INS-20260316-0002',
    timestamp: new Date().toISOString(),
    severity: 'RED',
    status: 'active',
    headline: "Campaign 'Cart Abandoners Q1' CPA increased 62% in 48 hours.",
    cause: 'Audience pool exhaustion.',
    confidenceScore: 79,
    dollarImpact: 185,
    timeSensitivity: 'Act within 12 hours',
    recommendation: { actionType: 'adjust_targeting', actionLabel: 'Expand Retargeting Window', projectedMetricChange: 'CPA reduction to $21' },
  },
  {
    id: 'INS-20260316-0003',
    timestamp: new Date().toISOString(),
    severity: 'AMBER',
    status: 'active',
    headline: 'March budget will underspend by $11,200 (18%).',
    cause: 'Three campaigns paused for creative refresh not reactivated.',
    confidenceScore: 92,
    dollarImpact: 11200,
    timeSensitivity: 'Act within 48 hours',
    recommendation: { actionType: 'reallocate_budget', actionLabel: 'Reallocate $650 to Top Performers', projectedMetricChange: 'Incremental revenue: $8,400' },
  },
]

const mockCampaigns = [
  { id: 'camp-001', name: 'Spring Essentials Collection', status: 'active', dailyBudget: 420, metrics: { spend: 2940, ctr: 1.7, cpa: 24.5, roas: 2.1, revenue: 6174 } },
  { id: 'camp-002', name: 'Cart Abandoners Q1', status: 'active', dailyBudget: 180, metrics: { spend: 1260, ctr: 2.8, cpa: 29.0, roas: 3.2, revenue: 4032 } },
  { id: 'camp-003', name: 'Summer Sale 2026', status: 'active', dailyBudget: 350, metrics: { spend: 2450, ctr: 1.8, cpa: 19.6, roas: 4.1, revenue: 10045 } },
]

const actionHistory: any[] = []

// ── Routes ──

// Campaigns
app.get('/api/v1/campaigns', (_req, res) => {
  res.json({ data: mockCampaigns, total: mockCampaigns.length })
})

app.get('/api/v1/campaigns/:id', (req, res) => {
  const campaign = mockCampaigns.find(c => c.id === req.params.id)
  if (!campaign) return res.status(404).json({ error: 'Campaign not found' })
  res.json({ data: campaign })
})

// Insights
app.get('/api/v1/insights', (_req, res) => {
  res.json({ data: mockInsights, total: mockInsights.length })
})

app.get('/api/v1/insights/:id', (req, res) => {
  const insight = mockInsights.find(i => i.id === req.params.id)
  if (!insight) return res.status(404).json({ error: 'Insight not found' })
  res.json({ data: insight })
})

app.post('/api/v1/insights/:id/action', (req, res) => {
  const insight = mockInsights.find(i => i.id === req.params.id)
  if (!insight) return res.status(404).json({ error: 'Insight not found' })

  const action = {
    id: `ACT-${Date.now()}`,
    insightId: insight.id,
    actionType: insight.recommendation.actionType,
    executedAt: new Date().toISOString(),
    status: 'executed',
    undoAvailableUntil: new Date(Date.now() + 30 * 60 * 1000).toISOString(),
  }
  actionHistory.push(action)
  insight.status = 'acted'

  res.json({ data: action, message: 'Action executed successfully' })
})

app.post('/api/v1/insights/:id/snooze', (req, res) => {
  const insight = mockInsights.find(i => i.id === req.params.id)
  if (!insight) return res.status(404).json({ error: 'Insight not found' })
  insight.status = 'snoozed'
  res.json({ data: insight, message: 'Snoozed for 24 hours' })
})

app.post('/api/v1/insights/:id/ignore', (req, res) => {
  const insight = mockInsights.find(i => i.id === req.params.id)
  if (!insight) return res.status(404).json({ error: 'Insight not found' })
  const { reason } = req.body
  insight.status = 'ignored'
  res.json({ data: { ...insight, ignoreReason: reason }, message: 'Insight ignored' })
})

// Morning Brief
app.get('/api/v1/brief', (_req, res) => {
  const briefItems = mockInsights.map((insight, index) => ({
    insightId: insight.id,
    rank: index + 1,
    deliveryChannel: 'in_app',
    insight,
  }))
  res.json({ data: briefItems, total: briefItems.length, generatedAt: new Date().toISOString() })
})

// Actions
app.get('/api/v1/actions', (_req, res) => {
  res.json({ data: actionHistory, total: actionHistory.length })
})

app.post('/api/v1/actions/:id/undo', (req, res) => {
  const action = actionHistory.find(a => a.id === req.params.id)
  if (!action) return res.status(404).json({ error: 'Action not found' })
  if (new Date() > new Date(action.undoAvailableUntil)) {
    return res.status(400).json({ error: 'Undo window has expired (30 minutes)' })
  }
  action.status = 'rolled_back'
  res.json({ data: action, message: 'Action rolled back successfully' })
})

// Health
app.get('/api/v1/health', (_req, res) => {
  res.json({ status: 'ok', version: '1.0.0', timestamp: new Date().toISOString() })
})

app.listen(PORT, () => {
  console.log(`⚡ Jocket API Gateway running on http://localhost:${PORT}`)
  console.log(`   Health: http://localhost:${PORT}/api/v1/health`)
})
