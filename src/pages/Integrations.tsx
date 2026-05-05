import React, { useState, useEffect } from 'react'
import { Plug, Search, CheckCircle2, AlertCircle, RefreshCw, MoreVertical, Info, Settings, List, Unlink, Link, ChevronDown } from 'lucide-react'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { Integration, initialIntegrations } from '@/data/mockIntegrations'
import { ConnectionWorkflowModal } from '@/components/integrations/ConnectionWorkflowModal'
import { SettingsPanel } from '@/components/integrations/SettingsPanel'
import { DisconnectModal } from '@/components/integrations/DisconnectModal'
import { SyncToast } from '@/components/integrations/SyncToast'
import { cn } from '@/lib/utils'

export function Integrations() {
  const [integrations, setIntegrations] = useState<Integration[]>(initialIntegrations)
  const [activeTab, setActiveTab] = useState<'All' | 'Advertising' | 'Commerce' | 'Analytics' | 'Messaging' | 'Research'>('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [modalIntegration, setModalIntegration] = useState<Integration | null>(null)

  // Contextual dropdown open state
  const [dropdownOpenId, setDropdownOpenId] = useState<string | null>(null)

  // Sub-Components state
  const [activeIntegration, setActiveIntegration] = useState<Integration | null>(null)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [settingsTab, setSettingsTab] = useState<'Settings' | 'Sync History'>('Settings')
  const [disconnectModalOpen, setDisconnectModalOpen] = useState(false)
  const [syncToastOpen, setSyncToastOpen] = useState(false)
  const [syncSuccess, setSyncSuccess] = useState(false)

  // Layers Expansion States
  const [expandedCards, setExpandedCards] = useState<Record<string, boolean>>({})
  const [expandedScopes, setExpandedScopes] = useState<Record<string, boolean>>({})

  useEffect(() => {
    const handleClickOutside = () => setDropdownOpenId(null)
    const handleEscape = (e: KeyboardEvent) => { if (e.key === 'Escape') setDropdownOpenId(null) }
    document.addEventListener('click', handleClickOutside)
    document.addEventListener('keydown', handleEscape)
    return () => {
      document.removeEventListener('click', handleClickOutside)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [])

  const filteredIntegrations = integrations.filter(i => {
    const matchesTab = activeTab === 'All' || i.category === activeTab
    const matchesSearch = i.name.toLowerCase().includes(searchQuery.toLowerCase()) || i.description.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesTab && matchesSearch
  })

  const grouped = filteredIntegrations.reduce((acc, curr) => {
    if (!acc[curr.category]) acc[curr.category] = []
    acc[curr.category].push(curr)
    return acc
  }, {} as Record<string, Integration[]>)

  const handleOAuthSuccess = (id: string) => {
    setIntegrations(prev => prev.map(i => i.id === id ? {
      ...i,
      status: 'connected',
      lastSync: 'just now',
      accountsConnected: 1
    } : i))
  }

  // Action Logic
  const openSettings = (integration: Integration, tab: 'Settings' | 'Sync History') => {
    setActiveIntegration(integration)
    setSettingsTab(tab)
    setSettingsOpen(true)
    setDropdownOpenId(null)
  }

  const handleSyncNow = (integration: Integration) => {
    setActiveIntegration(integration)
    setSyncSuccess(false)
    setSyncToastOpen(true)
    setDropdownOpenId(null)
    
    setTimeout(() => {
      setSyncSuccess(true)
      setIntegrations(prev => prev.map(i => i.id === integration.id ? { ...i, lastSync: 'Just now' } : i))
    }, 1500)
  }

  const handleDisconnectAction = () => {
    if (activeIntegration) {
      setIntegrations(prev => prev.map(i => i.id === activeIntegration.id ? { ...i, status: 'disconnected' } : i))
    }
    setDisconnectModalOpen(false)
  }

  const toggleCard = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation()
    setExpandedCards(prev => ({ ...prev, [id]: !prev[id] }))
  }

  const toggleScope = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation()
    setExpandedScopes(prev => ({ ...prev, [id]: !prev[id] }))
  }

  return (
    <div className="max-w-[1440px] pt-[24px]">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-[16px] mb-[16px]">
        <div>
          <h1 className="text-[20px] font-[600] text-[var(--fw-text-primary)]">Data Integrations</h1>
          <p className="text-[13px] font-[500] text-[var(--fw-text-secondary)] mt-[2px]">
            Connect and perfectly sync your entire growth stack.
          </p>
        </div>
      </div>

      {/* Control Bar (Sticky) */}
      <div className="sticky top-[56px] z-[20] bg-[#F5F7FA] border-b border-[#E5E7EB] py-[12px] px-[24px] mx-[-24px] flex flex-col md:flex-row md:items-center justify-between gap-[16px] mb-[12px]">
        <div className="flex items-center gap-[4px] p-[4px] rounded-[8px] overflow-x-auto w-full md:w-fit scrollbar-hide">
          {['All', 'Advertising', 'Commerce', 'Analytics', 'Messaging', 'Research'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as any)}
              className={cn(
                "px-[16px] py-[6px] rounded-[6px] text-[13px] font-[600] transition-colors whitespace-nowrap outline-none flex-shrink-0",
                activeTab === tab 
                  ? "bg-white text-[var(--fw-text-primary)] shadow-[var(--fw-shadow-sm)] border border-[#E5E7EB]" 
                  : "text-[var(--fw-text-secondary)] hover:text-[var(--fw-text-primary)] bg-transparent"
              )}
            >
              {tab}
            </button>
          ))}
        </div>
        
        <div className="relative group w-full md:w-[280px]">
          <Search size={14} className="absolute left-[12px] top-1/2 -translate-y-1/2 text-[var(--fw-text-muted)] group-focus-within:text-[var(--fw-green)] transition-colors" />
          <input 
            type="text" 
            placeholder="Search platforms..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-[36px] pr-[12px] py-[8px] rounded-[6px] border border-[var(--fw-border)] bg-white text-[13px] text-[var(--fw-text-primary)] outline-none focus:border-[var(--fw-green-border)] focus:ring-1 focus:ring-[var(--fw-green-border)] transition-all placeholder-[var(--fw-text-muted)] shadow-[var(--fw-shadow-sm)]"
          />
        </div>
      </div>

      {/* Grids */}
      {Object.entries(grouped).length === 0 ? (
        <div className="py-[64px] text-center border border-dashed border-[var(--fw-border)] rounded-[8px] bg-[var(--fw-bg-surface)] mt-[24px]">
           <Plug size={32} className="mx-auto text-[var(--fw-text-muted)] mb-[16px]" />
           <p className="text-[14px] font-[600] text-[var(--fw-text-primary)]">No integrations found</p>
           <p className="text-[13px] text-[var(--fw-text-secondary)] mt-[4px]">Try adjusting your search or filters.</p>
        </div>
      ) : (
        <div className="space-y-[16px] pb-[60px]">
          {Object.entries(grouped).map(([category, items]) => (
            <div key={category}>
              <h3 className="text-[11px] font-[700] tracking-[0.08em] uppercase text-[#9AA0A6] mb-[10px] mt-[24px] flex items-center">
                {category} <span className="bg-[#F0F2F5] text-[#52575C] text-[11px] font-[600] rounded-full px-[7px] py-[1px] ml-[6px]">{items.length}</span>
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[12px] items-start">
                {items.map(integration => {
                  const isExpanded = expandedCards[integration.id] || false
                  
                  return (
                    <div 
                      key={integration.id} 
                      className={cn(
                        "bg-white border rounded-[8px] p-[16px_20px] flex flex-col hover:shadow-[var(--fw-shadow-sm)] transition-all relative group overflow-hidden max-h-[1200px]", 
                        integration.status === 'connected' ? "border-[#E5E7EB] border-l-[3px] border-l-[#25C16F]" : "border-[#E5E7EB] border-l-[3px]"
                      )}
                    >
                      {/* --- LAYER 1 (Collapsed) --- */}
                      
                      {/* Row 1 */}
                      <div className="flex items-start justify-between">
                        <div className="flex items-start gap-[12px]">
                          <div className="w-[32px] h-[32px] bg-white rounded-[6px] flex-shrink-0 flex items-center justify-center border border-[#E5E7EB] p-[4px]">
                            <img src={integration.iconUrl} alt={integration.name} className="max-w-full max-h-full object-contain" />
                          </div>
                          <div className="mt-[-2px]">
                            <h4 className="text-[14px] font-[600] text-[#1A1C1E] leading-tight">{integration.name}</h4>
                            <p className="text-[11px] text-[#9AA0A6] mt-[1px]">{integration.apiUrl.split('\n')[0]}</p>
                          </div>
                        </div>

                        <div className="relative mt-[-4px] mr-[-8px]">
                          <button 
                            onClick={(e) => {
                              e.stopPropagation()
                              setDropdownOpenId(dropdownOpenId === integration.id ? null : integration.id)
                            }}
                            className={cn("text-[#9AA0A6] hover:text-[#1A1C1E] p-[4px] rounded-[4px] hover:bg-[#F5F7FA] transition-colors outline-none", dropdownOpenId === integration.id ? "bg-[#E5E7EB] text-[#1A1C1E]" : "")}
                          >
                            <MoreVertical size={18} />
                          </button>
                          
                          {/* Dropdown Menu Mapping */}
                          {dropdownOpenId === integration.id && (
                            <div 
                              className="absolute mt-[4px] right-0 w-[200px] bg-white border border-[#E5E7EB] rounded-[8px] shadow-[0_4px_16px_rgba(0,0,0,0.10)] py-[4px] z-[1000] animate-in fade-in slide-in-from-top-2 duration-150"
                              onClick={(e) => e.stopPropagation()}
                            >
                              {integration.status === 'connected' ? (
                                <>
                                  <button className="w-full h-[36px] px-[14px] text-[13px] text-[#1A1C1E] flex items-center gap-[10px] hover:bg-[#F5F7FA] transition-colors outline-none focus-visible:bg-[#F5F7FA]" onClick={() => openSettings(integration, 'Settings')}>
                                    <Settings size={15} className="text-[#9AA0A6]" /> Configure Settings
                                  </button>
                                  <button className="w-full h-[36px] px-[14px] text-[13px] text-[#1A1C1E] flex items-center gap-[10px] hover:bg-[#F5F7FA] transition-colors outline-none focus-visible:bg-[#F5F7FA]" onClick={() => handleSyncNow(integration)}>
                                    <RefreshCw size={15} className="text-[#9AA0A6]" /> Sync Now
                                  </button>
                                  <button className="w-full h-[36px] px-[14px] text-[13px] text-[#1A1C1E] flex items-center gap-[10px] hover:bg-[#F5F7FA] transition-colors outline-none focus-visible:bg-[#F5F7FA]" onClick={() => openSettings(integration, 'Sync History')}>
                                    <List size={15} className="text-[#9AA0A6]" /> View Sync History
                                  </button>
                                  <div className="border-t border-[#F0F2F5] my-[4px]" />
                                  <button 
                                    className="w-full h-[36px] px-[14px] text-[13px] text-[#E2453C] flex items-center gap-[10px] hover:bg-[#FDECEA] transition-colors outline-none focus-visible:bg-[#FDECEA] group/dis"
                                    onClick={() => {
                                      setActiveIntegration(integration)
                                      setDisconnectModalOpen(true)
                                      setDropdownOpenId(null)
                                    }}
                                  >
                                    <Unlink size={15} className="text-[#E2453C] group-hover/dis:text-[#C0392B] transition-colors" /> Disconnect
                                  </button>
                                </>
                              ) : (
                                <>
                                  <button className="w-full h-[36px] px-[14px] text-[13px] text-[#1A1C1E] flex items-center gap-[10px] hover:bg-[#F5F7FA] transition-colors outline-none focus-visible:bg-[#F5F7FA]" onClick={() => openSettings(integration, 'Settings')}>
                                    <Settings size={15} className="text-[#9AA0A6]" /> Configure Settings
                                  </button>
                                  <div className="border-t border-[#F0F2F5] my-[4px]" />
                                  <button 
                                    className="w-full h-[36px] px-[14px] text-[13px] text-[#1A1C1E] flex items-center gap-[10px] hover:bg-[#F5F7FA] transition-colors outline-none focus-visible:bg-[#F5F7FA] group/con"
                                    onClick={() => {
                                      setModalIntegration(integration)
                                      setDropdownOpenId(null)
                                    }}
                                  >
                                    <Link size={15} className="text-[#9AA0A6] group-hover/con:text-[#52575C] transition-colors" /> Connect Integration
                                  </button>
                                </>
                              )}
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Row 2 */}
                      <p className="text-[13px] text-[#52575C] leading-[1.5] mt-[12px] line-clamp-2 min-h-[40px]">
                        {integration.description.replace('\n', ' ')}
                      </p>

                      {/* Row 3 (Bottom bar) */}
                      <div className="mt-[12px] flex items-center items-end h-[24px]">
                        {integration.status === 'connected' ? (
                          <>
                            <div className="w-[6px] h-[6px] rounded-full bg-[#25C16F] mb-[2px]" />
                            <span className="text-[11px] font-[600] text-[#25C16F] ml-[6px] tracking-[0.02em]">CONNECTED</span>
                            <span className="text-[11px] text-[#9AA0A6] ml-[8px]">Last sync: {integration.lastSync}</span>
                            <button 
                              onClick={() => toggleCard(integration.id)}
                              className="ml-auto flex items-center gap-[4px] text-[11px] text-[#9AA0A6] hover:text-[#25C16F] transition-colors group/view outline-none focus-visible:ring-1 focus-visible:ring-[#25C16F] rounded-[4px]"
                            >
                              View details
                              <ChevronDown size={14} className={cn("transition-transform duration-300", isExpanded && "rotate-180")} />
                            </button>
                          </>
                        ) : (
                          <div className="flex items-center w-full justify-between">
                            <div className="flex items-center mt-[4px]">
                              <div className="w-[6px] h-[6px] rounded-full bg-[#9AA0A6] mb-[2px]" />
                              <span className="text-[11px] font-[600] text-[#9AA0A6] ml-[6px] tracking-[0.02em] uppercase">DISCONNECTED</span>
                            </div>
                            <button 
                              onClick={() => setModalIntegration(integration)}
                              className="border border-[#25C16F] bg-white text-[#25C16F] text-[12px] font-[600] rounded-[6px] px-[14px] py-[5px] hover:bg-[#E8F5EE] transition-colors outline-none focus-visible:ring-2 focus-visible:ring-[#25C16F] focus-visible:ring-offset-1 mt-[-4px] mr-[-4px]"
                            >
                              Connect →
                            </button>
                          </div>
                        )}
                      </div>

                      {/* --- LAYER 2 (Expanded) --- */}
                      <div 
                        className={cn(
                          "transition-all duration-300 overflow-hidden",
                          isExpanded ? "max-h-[800px] opacity-100 mt-[12px]" : "max-h-0 opacity-0 mt-0"
                        )}
                      >
                        <div className="border-t border-dashed border-[#E5E7EB] pt-[14px]">
                          
                          {/* API Used */}
                          <div className="mb-[14px]">
                            <div className="flex items-center gap-[4px] mb-[2px]">
                              <span className="text-[10px] font-[700] uppercase tracking-[0.08em] text-[#9AA0A6]">API USED</span>
                              <Tooltip>
                                <TooltipTrigger asChild>
                                  <Info size={13} className="text-[#9AA0A6] hover:text-[#52575C] cursor-help outline-none" />
                                </TooltipTrigger>
                                <TooltipContent side="top" className="bg-[#1A1C1E] text-white text-[12px] p-[10px_12px] max-w-[240px] border-none rounded-[6px]">
                                  {integration.tooltipText}
                                </TooltipContent>
                              </Tooltip>
                            </div>
                            <div className="text-[13px] font-[500] text-[#1A1C1E] mt-[4px] leading-tight">{integration.apiUrl.split('\n')[0]}</div>
                            <div className="text-[11px] text-[#9AA0A6] font-mono mt-[2px]">{integration.apiUrl.split('\n')[1]?.replace(/[()]/g, '')}</div>
                          </div>

                          {/* DATA CONSUMED */}
                          <div className="mb-[14px]">
                            <div className="flex items-center justify-between mb-[6px]">
                              <span className="text-[10px] font-[700] uppercase tracking-[0.08em] text-[#9AA0A6]">DATA CONSUMED</span>
                              {integration.dataConsumed.length > 3 && (
                                <button 
                                  onClick={(e) => toggleScope(integration.id, e)}
                                  className="text-[11px] text-[#25C16F] hover:underline cursor-pointer outline-none font-[500]"
                                >
                                  {expandedScopes[integration.id] ? "Show less ←" : `Show all ${integration.dataConsumed.length} →`}
                                </button>
                              )}
                            </div>
                            <ul className="list-none p-0 m-0">
                              {integration.dataConsumed
                                .slice(0, expandedScopes[integration.id] ? undefined : 3)
                                .map((item, idx) => (
                                  <li key={idx} className="text-[12px] text-[#52575C] leading-[1.8] flex items-start">
                                    <span className="text-[#25C16F] font-[700] mr-[6px] mt-[-1px]">·</span>
                                    <span>{item}</span>
                                  </li>
                                ))
                              }
                              {!expandedScopes[integration.id] && integration.dataConsumed.length > 3 && (
                                <li className="text-[12px] text-[#9AA0A6] italic mt-[2px] ml-[10px] select-none">
                                  +{integration.dataConsumed.length - 3} more fields hidden by default
                                </li>
                              )}
                            </ul>
                          </div>

                          {/* SYNC FREQUENCY */}
                          <div className="mb-[14px]">
                            <span className="text-[10px] font-[700] uppercase tracking-[0.08em] text-[#9AA0A6] mb-[6px] block">SYNC FREQUENCY</span>
                            <div className="flex items-center gap-[8px]">
                              <div className="bg-[#E8F5EE] text-[#1A9E58] text-[11px] font-[600] rounded-full px-[10px] py-[3px] flex items-center gap-[4px] border border-[#25C16F]/20">
                                <span className="text-[12px] leading-none mb-[1px]">⏱</span> <span className="truncate">{integration.syncFrequency.split('\n')[0]?.split(' (')[0]}</span>
                              </div>
                              {integration.syncFrequency.includes('\n') && (
                                <div className="bg-[#F5F7FA] text-[#52575C] text-[11px] font-[600] rounded-full px-[10px] py-[3px] flex items-center gap-[4px] border border-[#E5E7EB]">
                                  <span className="text-[12px] leading-none mb-[1px]">📅</span> <span className="truncate">{integration.syncFrequency.split('\n')[1]?.split(' at')[0]}</span>
                                </div>
                              )}
                            </div>
                          </div>

                          {/* Quick Action Shortcuts */}
                          {integration.status === 'connected' && (
                            <>
                              <div className="border-t border-[#E5E7EB] w-full mt-[16px] mb-[12px]" />
                              <div className="flex items-center gap-[8px]">
                                <button onClick={() => openSettings(integration, 'Settings')} className="flex-1 bg-white border border-[#E5E7EB] text-[#52575C] text-[12px] font-[500] rounded-[6px] py-[6px] hover:bg-[#F5F7FA] hover:border-[#D1D5DB] transition-colors outline-none flex items-center justify-center gap-[6px]">
                                  <Settings size={13} /> Configure
                                </button>
                                <button onClick={() => handleSyncNow(integration)} className="flex-1 bg-white border border-[#E5E7EB] text-[#52575C] text-[12px] font-[500] rounded-[6px] py-[6px] hover:bg-[#F5F7FA] hover:border-[#D1D5DB] transition-colors outline-none flex items-center justify-center gap-[6px]">
                                  <RefreshCw size={13} /> Sync Now
                                </button>
                                <button onClick={() => openSettings(integration, 'Sync History')} className="flex-1 bg-white border border-[#E5E7EB] text-[#52575C] text-[12px] font-[500] rounded-[6px] py-[6px] hover:bg-[#F5F7FA] hover:border-[#D1D5DB] transition-colors outline-none flex items-center justify-center gap-[6px]">
                                  <List size={13} /> History
                                </button>
                              </div>
                            </>
                          )}

                        </div>
                      </div>
                    </div>
                  )
                })}

                {/* Empty State for disconnected categories */}
                {activeTab !== 'All' && items.every(i => i.status !== 'connected') && (
                  <div className="col-span-1 md:col-span-2 lg:col-span-3 py-[40px] flex flex-col items-center justify-center text-center mt-[12px]">
                    <Plug size={32} className="text-[#DDE1E9] mb-[12px]" />
                    <h3 className="text-[13px] font-[500] text-[#9AA0A6]">No active connections in this category</h3>
                    <p className="text-[12px] text-[#9AA0A6] mt-[4px]">Connect an integration above to start syncing data.</p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Overlays / Popups */}
      <ConnectionWorkflowModal 
        isOpen={!!modalIntegration} 
        integration={modalIntegration} 
        onClose={() => setModalIntegration(null)}
        onSuccess={handleOAuthSuccess}
      />
      
      <SettingsPanel
        isOpen={settingsOpen}
        integration={activeIntegration}
        initialTab={settingsTab}
        onClose={() => setSettingsOpen(false)}
      />

      <DisconnectModal
        isOpen={disconnectModalOpen}
        integrationName={activeIntegration?.name || ''}
        onClose={() => setDisconnectModalOpen(false)}
        onConfirm={handleDisconnectAction}
      />

      <SyncToast
        isOpen={syncToastOpen}
        integrationName={activeIntegration?.name || ''}
        isSuccess={syncSuccess}
        onClose={() => setSyncToastOpen(false)}
      />

    </div>
  )
}
