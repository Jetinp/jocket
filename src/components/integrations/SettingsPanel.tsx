import React, { useState, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { X, Check } from 'lucide-react'
import { Integration } from '@/data/mockIntegrations'
import { cn } from '@/lib/utils'

interface SettingsPanelProps {
  isOpen: boolean
  integration: Integration | null
  initialTab?: 'Settings' | 'Sync History'
  onClose: () => void
}

export function SettingsPanel({ isOpen, integration, initialTab = 'Settings', onClose }: SettingsPanelProps) {
  const [activeTab, setActiveTab] = useState(initialTab)
  const [isRendered, setIsRendered] = useState(false)
  const [isAnimatingOut, setIsAnimatingOut] = useState(false)

  const [freq, setFreq] = useState('Every 15 mins')
  const [backfill, setBackfill] = useState('Last 30 days')
  const [activeHours, setActiveHours] = useState(false)
  const [fromTime, setFromTime] = useState('06:00')
  const [toTime, setToTime] = useState('23:00')

  const [alertFail, setAlertFail] = useState(true)
  const [alertAnomaly, setAlertAnomaly] = useState(true)
  const [alertWeekly, setAlertWeekly] = useState(false)

  const [saveState, setSaveState] = useState<'idle' | 'saving' | 'saved'>('idle')
  const [errorTooltipOpen, setErrorTooltipOpen] = useState(false)

  // Use a map to handle the checklist scope interactions
  const [dataScope, setDataScope] = useState<Record<number, boolean>>({})

  useEffect(() => {
    if (isOpen) {
      setIsRendered(true)
      setIsAnimatingOut(false)
      setActiveTab(initialTab)
      setSaveState('idle')
      // Reset toggles according to integration sync frequency logic
      if (integration) {
        setFreq(integration.syncFrequency.includes('15 minutes') ? 'Every 15 mins' : 
                integration.syncFrequency.includes('30 minutes') ? 'Every 30 mins' : 'Every 1 hour')
        const initialScopeState: Record<number, boolean> = {}
        integration.dataConsumed.forEach((_, idx) => initialScopeState[idx] = true)
        setDataScope(initialScopeState)
      }
    }
  }, [isOpen, integration, initialTab])

  // Handle slide-out unmount
  const triggerClose = () => {
    setIsAnimatingOut(true)
    setTimeout(() => {
      setIsRendered(false)
      onClose()
    }, 250) // Matches duration
  }

  const handleSave = () => {
    setSaveState('saving')
    setTimeout(() => {
      setSaveState('saved')
      setTimeout(() => {
        triggerClose()
      }, 1500)
    }, 600)
  }

  if (!isRendered || !integration) return null

  const mockHistory = [
    { time: 'Today 6:45 PM', status: 'Success', records: '2,847 records', duration: '4.2s' },
    { time: 'Today 6:30 PM', status: 'Success', records: '312 records', duration: '1.1s' },
    { time: 'Today 6:15 PM', status: 'Success', records: '489 records', duration: '2.3s' },
    { time: 'Today 6:00 PM', status: 'Failed', records: '—', duration: '—' },
    { time: 'Today 5:45 PM', status: 'Success', records: '1,203 records', duration: '3.8s' },
    { time: 'Today 5:30 PM', status: 'Success', records: '840 records', duration: '1.9s' },
    { time: 'Today 5:15 PM', status: 'Success', records: '1,002 records', duration: '3.2s' },
    { time: 'Today 5:00 PM', status: 'Success', records: '304 records', duration: '0.9s' },
    { time: 'Today 4:45 PM', status: 'Success', records: '612 records', duration: '2.4s' },
    { time: 'Today 4:30 PM', status: 'Success', records: '445 records', duration: '1.7s' },
  ]

  const Toggle = ({ active, onChange }: { active: boolean, onChange: (v: boolean) => void }) => (
    <button 
      className={cn("relative w-[36px] h-[20px] rounded-full transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-offset-1 focus-visible:ring-[var(--fw-green)] outline-none cursor-pointer flex-shrink-0", active ? "bg-[#25C16F]" : "bg-[#E5E7EB]")}
      onClick={() => onChange(!active)}
    >
      <span className={cn("absolute top-[2px] left-[2px] w-[16px] h-[16px] bg-white rounded-full shadow-sm transition-transform duration-200", active ? "translate-x-[16px]" : "translate-x-0")} />
    </button>
  )

  const accountInfoMap = {
    'meta-ads': { name: 'Acme Corp — Meta Business Suite', id: 'act_109348123' },
    'google-ads': { name: 'Acme Corp — Global SEM', id: '839-291-1029' },
    'tiktok-ads': { name: 'Acme Global Official', id: 'tk_9812421' },
    'amazon-ads': { name: 'Acme Superstore (IN)', id: 'ATVPDKIKX0DER' },
    'shopify': { name: 'acmecorp.myshopify.com', id: 'shp_7124912' },
    'google-analytics': { name: 'Acme Global Web Property', id: 'G-12948129A' },
    'klaviyo': { name: 'Acme Corp CRM', id: 'Y7A9XZ' },
  }
  const acc = accountInfoMap[integration.id as keyof typeof accountInfoMap]

  return createPortal(
    <>
      {/* Backdrop */}
      <div 
        className={cn("fixed inset-0 bg-black/25 z-[499] transition-opacity duration-200", isAnimatingOut ? "opacity-0" : "animate-in fade-in")}
        onClick={triggerClose}
      />

      {/* Slide Panel */}
      <div 
        className={cn("fixed top-0 right-0 bottom-0 w-full max-w-[480px] bg-white border-l border-[#E5E7EB] shadow-[-4px_0_24px_rgba(0,0,0,0.10)] z-[500] flex flex-col transition-transform duration-250 ease-out", isAnimatingOut ? "translate-x-full" : "animate-in slide-in-from-right-full")}
      >
        {/* Header */}
        <div className="flex flex-col border-b border-[#E5E7EB]">
          <div className="h-[60px] px-[24px] flex items-center justify-between">
            <div className="flex items-center gap-[12px]">
              <div className="w-[24px] h-[24px] bg-white rounded-[4px] flex items-center justify-center">
                <img src={integration.iconUrl} alt={integration.name} className="max-w-[100%] max-h-[100%] object-contain" />
              </div>
              <h2 className="text-[15px] font-[600] text-[#1A1C1E]">{integration.name}</h2>
            </div>
            <button onClick={triggerClose} className="text-[#9AA0A6] hover:text-[#1A1C1E] transition-colors p-[4px] rounded-[4px] hover:bg-[#F5F7FA] outline-none">
              <X size={20} />
            </button>
          </div>
          {/* Tabs */}
          <div className="flex items-center px-[24px] gap-[24px]">
            {['Settings', 'Sync History'].map(tab => (
              <button 
                key={tab}
                onClick={() => setActiveTab(tab as any)}
                className={cn(
                  "h-[36px] text-[13px] border-b-[2px] px-[4px] transition-all outline-none",
                  activeTab === tab 
                    ? "border-[#25C16F] text-[#1A1C1E] font-[600]" 
                    : "border-transparent text-[#9AA0A6] hover:text-[#52575C]"
                )}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Scrolling Content */}
        <div className="flex-1 overflow-y-auto px-[24px] py-[24px] bg-white">
          
          {activeTab === 'Settings' && (
            <div className="flex flex-col gap-[24px] pb-[40px]">
              
              {/* SECTION 1 */}
              {integration.status === 'connected' && acc && (
                <div className="flex flex-col">
                  <h3 className="text-[10px] font-[700] uppercase tracking-[0.08em] text-[#9AA0A6] mb-[16px]">CONNECTION DETAILS</h3>
                  <div className="grid grid-cols-[120px_1fr] gap-y-[16px]">
                    <div className="text-[11px] text-[#9AA0A6] mt-[1px]">Account Name:</div>
                    <div className="text-[13px] text-[#1A1C1E] font-[500]">{acc.name}</div>
                    
                    <div className="text-[11px] text-[#9AA0A6] mt-[1px]">Account ID:</div>
                    <div className="text-[13px] text-[#1A1C1E] font-[500]">{acc.id}</div>
                    
                    <div className="text-[11px] text-[#9AA0A6] mt-[1px]">Connected On:</div>
                    <div className="text-[13px] text-[#1A1C1E] font-[500]">March 12, 2026 at 9:30 AM</div>
                    
                    <div className="text-[11px] text-[#9AA0A6] mt-[1px]">Connected By:</div>
                    <div className="text-[13px] text-[#1A1C1E] font-[500]">Jetin (admin)</div>
                  </div>
                  <div className="w-full border-t border-[#F0F2F5] mt-[24px]" />
                </div>
              )}

              {/* SECTION 2 */}
              <div className="flex flex-col">
                <h3 className="text-[10px] font-[700] uppercase tracking-[0.08em] text-[#9AA0A6] mb-[16px]">SYNC CONFIGURATION</h3>
                
                <label className="text-[13px] text-[#1A1C1E] font-[500] mb-[6px]">How often should Jocket pull data?</label>
                <select 
                  value={freq} 
                  onChange={(e) => setFreq(e.target.value)}
                  className="w-full h-[36px] bg-white border border-[#E5E7EB] rounded-[6px] text-[13px] text-[#1A1C1E] px-[12px] focus:outline-none focus:border-[#25C16F] focus:ring-1 focus:ring-[#25C16F]/15 mb-[20px]"
                >
                  {['Every 15 mins', 'Every 30 mins', 'Every 1 hour', 'Every 6 hours', 'Daily only'].map(o => <option key={o}>{o}</option>)}
                </select>

                <label className="text-[13px] text-[#1A1C1E] font-[500] mb-[6px]">How far back should Jocket pull historical data?</label>
                <select 
                  value={backfill} 
                  onChange={(e) => setBackfill(e.target.value)}
                  className="w-full h-[36px] bg-white border border-[#E5E7EB] rounded-[6px] text-[13px] text-[#1A1C1E] px-[12px] focus:outline-none focus:border-[#25C16F] focus:ring-1 focus:ring-[#25C16F]/15 mb-[20px]"
                >
                  {['Last 7 days', 'Last 30 days', 'Last 90 days', 'Last 6 months', 'Last 12 months'].map(o => <option key={o}>{o}</option>)}
                </select>

                <div className="flex items-center justify-between mt-[4px]">
                  <div>
                    <label className="text-[13px] text-[#1A1C1E] font-[500] block">Only sync during active hours</label>
                    <span className="text-[12px] text-[#9AA0A6]">Reduce API calls by pausing sync overnight</span>
                  </div>
                  <Toggle active={activeHours} onChange={setActiveHours} />
                </div>

                {activeHours && (
                  <div className="flex items-center gap-[12px] mt-[16px]">
                    <div className="flex-1">
                      <label className="text-[11px] text-[#9AA0A6] mb-[4px] block">From Time</label>
                      <input type="time" value={fromTime} onChange={(e) => setFromTime(e.target.value)} className="w-full h-[36px] bg-white border border-[#E5E7EB] rounded-[6px] text-[13px] text-[#1A1C1E] px-[12px] focus:outline-none focus:border-[#25C16F] focus:ring-1 focus:ring-[#25C16F]/15" />
                    </div>
                    <div className="flex-1">
                      <label className="text-[11px] text-[#9AA0A6] mb-[4px] block">To Time</label>
                      <input type="time" value={toTime} onChange={(e) => setToTime(e.target.value)} className="w-full h-[36px] bg-white border border-[#E5E7EB] rounded-[6px] text-[13px] text-[#1A1C1E] px-[12px] focus:outline-none focus:border-[#25C16F] focus:ring-1 focus:ring-[#25C16F]/15" />
                    </div>
                  </div>
                )}

                <div className="w-full border-t border-[#F0F2F5] mt-[24px]" />
              </div>

              {/* SECTION 3 */}
              <div className="flex flex-col">
                <h3 className="text-[10px] font-[700] uppercase tracking-[0.08em] text-[#9AA0A6] mb-[4px]">DATA SCOPE</h3>
                <p className="text-[12px] text-[#9AA0A6] mb-[14px]">Choose which data Jocket pulls from this integration.</p>

                <div className="flex flex-col">
                  {integration.dataConsumed.map((item, idx) => {
                    const isChecked = dataScope[idx] ?? true
                    return (
                      <label key={idx} className="flex items-center h-[36px] hover:bg-[#F5F7FA] rounded-[6px] px-[8px] mx-[-8px] cursor-pointer transition-colors select-none group">
                        <div className={cn("w-[16px] h-[16px] rounded-[4px] border-[1.5px] flex items-center justify-center transition-colors mr-[10px] flex-shrink-0", isChecked ? "bg-[#25C16F] border-[#25C16F]" : "bg-white border-[#DDE1E9]")}>
                           {isChecked && <Check size={12} className="text-white" strokeWidth={3} />}
                        </div>
                        <span className="text-[13px] text-[#1A1C1E] truncate select-none group-active:opacity-80 transition-opacity">
                          {item}
                        </span>
                        <input type="checkbox" className="hidden" checked={isChecked} onChange={() => setDataScope(p => ({...p, [idx]: !isChecked}))} />
                      </label>
                    )
                  })}
                </div>
                
                <div className="w-full border-t border-[#F0F2F5] mt-[24px]" />
              </div>

              {/* SECTION 4 */}
              <div className="flex flex-col">
                <h3 className="text-[10px] font-[700] uppercase tracking-[0.08em] text-[#9AA0A6] mb-[16px]">ALERT PREFERENCES</h3>
                
                <div className="flex items-center justify-between mb-[16px]">
                  <div>
                    <label className="text-[13px] text-[#1A1C1E] font-[500] block">Notify me if sync fails</label>
                    <span className="text-[12px] text-[#9AA0A6]">Get an in-app alert if a sync job errors out</span>
                  </div>
                  <Toggle active={alertFail} onChange={setAlertFail} />
                </div>

                <div className="flex items-center justify-between mb-[16px]">
                  <div>
                    <label className="text-[13px] text-[#1A1C1E] font-[500] block">Notify me if data looks anomalous</label>
                    <span className="text-[12px] text-[#9AA0A6]">Alert when pulled data deviates significantly from prior period</span>
                  </div>
                  <Toggle active={alertAnomaly} onChange={setAlertAnomaly} />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <label className="text-[13px] text-[#1A1C1E] font-[500] block">Weekly sync summary</label>
                    <span className="text-[12px] text-[#9AA0A6]">Receive a weekly digest of data volume and sync health</span>
                  </div>
                  <Toggle active={alertWeekly} onChange={setAlertWeekly} />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'Sync History' && (
            <div className="flex flex-col pb-[40px]">
              <div className="border border-[#E5E7EB] rounded-[8px] overflow-hidden">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#F5F7FA] border-b border-[#E5E7EB]">
                      <th className="px-[16px] py-[10px] text-[11px] font-[600] uppercase tracking-[0.05em] text-[#52575C] w-[130px]">Time</th>
                      <th className="px-[16px] py-[10px] text-[11px] font-[600] uppercase tracking-[0.05em] text-[#52575C]">Status</th>
                      <th className="px-[16px] py-[10px] text-[11px] font-[600] uppercase tracking-[0.05em] text-[#52575C] text-right">Records Pulled</th>
                      <th className="px-[16px] py-[10px] text-[11px] font-[600] uppercase tracking-[0.05em] text-[#52575C] text-right">Duration</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockHistory.map((row, i) => (
                      <tr key={i} className="border-b border-[#E5E7EB] last:border-0 hover:bg-[#F5F7FA]/50 transition-colors bg-white">
                        <td className="px-[16px] py-[12px] text-[12px] text-[#52575C] whitespace-nowrap">{row.time}</td>
                        <td className="px-[16px] py-[12px]">
                          {row.status === 'Success' ? (
                            <span className="flex items-center gap-[4px] text-[#25C16F] text-[12px] font-[500]">
                              <CheckCircle2 size={12} /> Success
                            </span>
                          ) : (
                            <div className="relative">
                              <span className="flex items-center gap-[4px] text-[#E2453C] text-[12px] font-[500]">
                                ✗ Failed
                              </span>
                              <button 
                                onClick={() => setErrorTooltipOpen(i === 3 ? !errorTooltipOpen : false)}
                                className="text-[#E2453C] text-[11px] mt-[2px] block hover:underline outline-none"
                              >
                                See error →
                              </button>
                              {i === 3 && errorTooltipOpen && (
                                <div className="absolute top-[100%] left-0 mt-[4px] w-[240px] bg-[#1A1C1E] text-white text-[11px] p-[8px_10px] rounded-[6px] shadow-lg z-[600]">
                                  Error: API rate limit exceeded (429). Retry scheduled in 5 minutes.
                                </div>
                              )}
                            </div>
                          )}
                        </td>
                        <td className="px-[16px] py-[12px] text-[12px] text-[#1A1C1E] text-right font-[500]">{row.records}</td>
                        <td className="px-[16px] py-[12px] text-[12px] text-[#9AA0A6] text-right">{row.duration}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

        </div>

        {/* Footer */}
        {activeTab === 'Settings' && (
          <div className="h-[68px] border-t border-[#E5E7EB] px-[24px] bg-white flex items-center justify-between flex-shrink-0">
            <span className="text-[12px] text-[#9AA0A6]">Last updated: today at 6:45 PM</span>
            <div className="flex items-center gap-[12px]">
              <button 
                onClick={triggerClose}
                className="bg-white border border-[#E5E7EB] text-[#52575C] font-[500] text-[13px] rounded-[6px] px-[18px] py-[8px] hover:bg-[#F5F7FA] transition-colors outline-none focus-visible:ring-2 focus-visible:ring-offset-1 focus-visible:ring-[#E5E7EB]"
                disabled={saveState !== 'idle'}
              >
                Cancel
              </button>
              <button 
                onClick={handleSave}
                disabled={saveState !== 'idle'}
                className="bg-[#25C16F] text-white font-[600] text-[13px] rounded-[6px] px-[18px] py-[8px] hover:bg-[#1A9E58] transition-colors min-w-[120px] flex items-center justify-center outline-none focus-visible:ring-2 focus-visible:ring-offset-1 focus-visible:ring-[#25C16F] disabled:opacity-80 disabled:cursor-wait"
              >
                {saveState === 'idle' && 'Save Changes'}
                {saveState === 'saving' && 'Saving...'}
                {saveState === 'saved' && <span className="flex items-center gap-[4px]"><Check size={14} /> Saved</span>}
              </button>
            </div>
          </div>
        )}

      </div>
    </>,
    document.body
  )
}

function CheckCircle2({ size, ...props }: any) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="m9 11 3 3L22 4"/></svg>
}
