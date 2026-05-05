import React, { createContext, useContext, useEffect, useState } from 'react'

export interface ActionLogEntry {
  id: string
  timestamp: string
  actionLabel: string
  originalInsight: string
  status: 'executed' | 'rolled_back'
  source?: 'Action Engine' | 'Manual'
}

interface ActionContextType {
  actionLogs: ActionLogEntry[]
  resolvedCards: string[]
  logAction: (insightId: string, actionLabel: string, originalInsight: string) => void
  rollbackAction: (logId: string) => void
  resolveCard: (insightId: string) => void
}

const ActionContext = createContext<ActionContextType | undefined>(undefined)

const LOGS_STORAGE_KEY = 'jocket_action_log_v5'
const CARDS_STORAGE_KEY = 'jocket_brief_state_v5'

// Mock seed data for logs matching the application's CPG/E-comm context
const seedLogs: ActionLogEntry[] = [
  {
    id: 'log-1',
    timestamp: new Date('2026-03-18T14:30:00Z').toISOString(),
    actionLabel: 'Adjusted Retargeting Depth',
    originalInsight: 'Eco-Friendly Cleaner retargeting CPA increased 55% over the last 24 hours.',
    status: 'executed',
    source: 'Action Engine',
  },
  {
    id: 'log-2',
    timestamp: new Date('2026-03-18T10:15:00Z').toISOString(),
    actionLabel: 'Rewrite to Policy-Safe Copy',
    originalInsight: "Ad policy risk on Mouthwash creative: 'guaranteed results' in primary text.",
    status: 'rolled_back',
    source: 'Action Engine',
  },
  {
    id: 'log-3',
    timestamp: new Date('2026-03-17T16:45:00Z').toISOString(),
    actionLabel: 'Shifted Budget to UGC',
    originalInsight: 'Vegan Protein UGC creative is outperforming average CTR by 2.1x.',
    status: 'executed',
    source: 'Manual',
  },
  {
    id: 'log-4',
    timestamp: new Date('2026-03-17T09:00:00Z').toISOString(),
    actionLabel: 'Paused Low-Funnel Traffic',
    originalInsight: 'Natural Deodorant landing page CVR dropped from 3.2% → 1.8% since morning.',
    status: 'executed',
    source: 'Action Engine',
  },
  {
    id: 'log-seed-1',
    timestamp: new Date('2026-03-17T14:30:00Z').toISOString(),
    actionLabel: 'Increased Bid Cap to $45',
    originalInsight: "Campaign 'Premium Dog Kibble' hitting bid ceiling; impression share dropping.",
    status: 'executed',
    source: 'Action Engine',
  },
  {
    id: 'log-seed-2',
    timestamp: new Date('2026-03-16T15:45:00Z').toISOString(),
    actionLabel: 'Auto-Pause Non-Compliant Creative',
    originalInsight: "Ad 'Eco-Cleaner Spring Promo' flagged for unverified claims.",
    status: 'rolled_back',
    source: 'Action Engine',
  },
  {
    id: 'log-seed-3',
    timestamp: new Date('2026-03-15T22:15:00Z').toISOString(),
    actionLabel: 'Reallocated $2,100 to Coffee Subscriptions',
    originalInsight: "Blended ROAS dragging due to 'Single Origin' underperformance.",
    status: 'executed',
    source: 'Action Engine',
  },
  {
    id: 'log-seed-4',
    timestamp: new Date('2026-03-15T14:30:00Z').toISOString(),
    actionLabel: 'Synced Custom Audience Trigger',
    originalInsight: "Audience sync for 'Abandoned Cart (Skincare)' delayed by 24 hours.",
    status: 'executed',
    source: 'Action Engine',
  },
]

export function ActionProvider({ children }: { children: React.ReactNode }) {
  const [actionLogs, setActionLogs] = useState<ActionLogEntry[]>([])
  const [resolvedCards, setResolvedCards] = useState<string[]>([])
  const [isInitialized, setIsInitialized] = useState(false)

  // Initialize from LocalStorage
  useEffect(() => {
    const storedLogs = localStorage.getItem(LOGS_STORAGE_KEY)
    const storedCards = localStorage.getItem(CARDS_STORAGE_KEY)

    if (storedLogs) {
      setActionLogs(JSON.parse(storedLogs))
    } else {
      setActionLogs(seedLogs)
      localStorage.setItem(LOGS_STORAGE_KEY, JSON.stringify(seedLogs))
    }

    if (storedCards) {
      setResolvedCards(JSON.parse(storedCards))
    }

    setIsInitialized(true)
  }, [])

  // Persist Logs
  useEffect(() => {
    if (isInitialized) {
      localStorage.setItem(LOGS_STORAGE_KEY, JSON.stringify(actionLogs))
    }
  }, [actionLogs, isInitialized])

  // Persist Resolved Cards
  useEffect(() => {
    if (isInitialized) {
      localStorage.setItem(CARDS_STORAGE_KEY, JSON.stringify(resolvedCards))
    }
  }, [resolvedCards, isInitialized])

  const logAction = (insightId: string, actionLabel: string, originalInsight: string) => {
    const newLog: ActionLogEntry = {
      id: `log-${Date.now()}`,
      timestamp: new Date().toISOString(),
      actionLabel,
      originalInsight,
      status: 'executed',
      source: 'Action Engine',
    }
    setActionLogs((prev) => [newLog, ...prev])
    resolveCard(insightId)
  }

  const rollbackAction = (logId: string) => {
    setActionLogs((prev) =>
      prev.map((log) =>
        log.id === logId ? { ...log, status: 'rolled_back' } : log
      )
    )
  }

  const resolveCard = (insightId: string) => {
    setResolvedCards((prev) => {
      if (!prev.includes(insightId)) {
        return [...prev, insightId]
      }
      return prev
    })
  }

  return (
    <ActionContext.Provider value={{ actionLogs, resolvedCards, logAction, rollbackAction, resolveCard }}>
      {children}
    </ActionContext.Provider>
  )
}

export function useActionContext() {
  const context = useContext(ActionContext)
  if (context === undefined) {
    throw new Error('useActionContext must be used within an ActionProvider')
  }
  return context
}
