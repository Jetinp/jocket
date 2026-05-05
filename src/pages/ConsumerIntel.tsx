import React, { useState, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { BrainCircuit } from 'lucide-react'
import { cn } from '@/lib/utils'

import { OverviewTab } from '@/components/consumer-intel/Tabs/OverviewTab'
import { ProductInsightsTab } from '@/components/consumer-intel/Tabs/ProductInsightsTab'
import { PlatformSignalsTab } from '@/components/consumer-intel/Tabs/PlatformSignalsTab'
import { CompetitorWatchTab } from '@/components/consumer-intel/Tabs/CompetitorWatchTab'
import { WhitespaceTab } from '@/components/consumer-intel/Tabs/WhitespaceTab'
import { MessageLabTab } from '@/components/consumer-intel/Tabs/MessageLabTab'
import { MarketingHandoffTab } from '@/components/consumer-intel/Tabs/MarketingHandoffTab'

export function ConsumerIntel() {
  const [activeTab, setActiveTab] = useState('Overview')
  const location = useLocation()
  const navigate = useNavigate()

  const tabs = [
    'Overview',
    'Product Insights',
    'Platform Signals',
    'Competitor Watch',
    'Opportunities',
    'Message Lab',
    'Marketing Handoff'
  ]

  useEffect(() => {
    const params = new URLSearchParams(location.search)
    const tabParam = params.get('tab')
    if (tabParam && tabs.includes(tabParam)) {
      setActiveTab(tabParam)
    }
  }, [location.search])

  const handleTabClick = (tab: string) => {
    setActiveTab(tab)
    navigate(`/consumer-intel?tab=${encodeURIComponent(tab)}`, { replace: true })
  }

  return (
    <div className="max-w-[1440px] pt-[24px] pb-[64px]">
      {/* Page Header */}
      <div className="mb-[32px]">
        <h1 className="text-[20px] font-[600] text-[#1A1C1E] mb-[4px] flex items-center gap-[8px]">
          <BrainCircuit className="text-[var(--fw-green)]" size={20} />
          Consumer Intelligence
        </h1>
        <p className="text-[13px] text-[#52575C] font-[400] max-w-2xl">
          Unified view of consumer sentiment, product usage, competitor shifts, and whitespace opportunities across reviews, social, search, and owned data.
        </p>
      </div>

      {/* Primary Tabs */}
      <div className="flex items-center gap-[8px] border-b border-[#E5E7EB] pb-[16px] mb-[24px] overflow-x-auto no-scrollbar">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => handleTabClick(tab)}
            className={cn(
              "px-[14px] py-[6px] rounded-[6px] text-[13px] font-[500] whitespace-nowrap transition-colors outline-none",
              activeTab === tab
                ? "bg-[#1A1C1E] text-white"
                : "bg-white text-[#52575C] border border-[#E5E7EB] hover:border-[#DDE1E9] hover:bg-[#F8F9FB]"
            )}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Workspace Content */}
      <div className="min-h-[600px]">
        {activeTab === 'Overview' && <OverviewTab />}
        {activeTab === 'Product Insights' && <ProductInsightsTab />}
        {activeTab === 'Platform Signals' && <PlatformSignalsTab />}
        {activeTab === 'Competitor Watch' && <CompetitorWatchTab />}
        {activeTab === 'Opportunities' && <WhitespaceTab />}
        {activeTab === 'Message Lab' && <MessageLabTab />}
        {activeTab === 'Marketing Handoff' && <MarketingHandoffTab />}
      </div>
    </div>
  )
}
