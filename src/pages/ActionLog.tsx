import React, { useState } from 'react'
import { Download, Search, Undo2, Filter, ActivitySquare } from 'lucide-react'
import { useActionContext } from '@/context/ActionContext'
import { cn } from '@/lib/utils'

export function ActionLog() {
  const { actionLogs, rollbackAction } = useActionContext()
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState<'all' | 'executed' | 'rolled_back'>('all')
  const [showConsumerIntel, setShowConsumerIntel] = useState(false)

  const mockConsumerIntelLogs = [
    { id: 'ci-1', timestamp: new Date(Date.now() - 3600000).toISOString(), actionLabel: 'Pause \'Natural\' phrase across 3 ad sets', source: 'Consumer Intel', originalInsight: 'Millennial mothers prefer safe for everyday use over natural language.', status: 'executed' as const },
    { id: 'ci-2', timestamp: new Date(Date.now() - 7200000).toISOString(), actionLabel: 'Scale Barrier Repair claims in Retargeting', source: 'Consumer Intel', originalInsight: 'Minimalist is gaining traction around barrier repair and credibility.', status: 'executed' as const }
  ]

  const combinedLogs = showConsumerIntel ? [...actionLogs, ...mockConsumerIntelLogs] : actionLogs

  const filteredLogs = combinedLogs.filter((log) => {
    const matchesSearch = 
      log.actionLabel.toLowerCase().includes(searchTerm.toLowerCase()) || 
      log.originalInsight.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesStatus = filterStatus === 'all' || log.status === filterStatus
    return matchesSearch && matchesStatus
  })

  return (
    <div className="flex-1 overflow-y-auto pt-[24px]">
      <div className="max-w-[1440px] mx-auto space-y-[24px]">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-[16px]">
          <div>
            <h1 className="text-[20px] font-[600] text-[var(--fw-text-primary)]">Action Log</h1>
            <p className="text-[13px] text-[var(--fw-text-secondary)] mt-[2px] font-[500]">
              System of record for all executed fixes and optimizations.
            </p>
          </div>
          <div className="flex items-center">
            <button className="flex items-center gap-[6px] border border-[var(--fw-border)] bg-white text-[var(--fw-text-secondary)] text-[13px] font-[500] rounded-[6px] p-[7px_14px] hover:bg-[var(--fw-bg-hover)] transition-colors shadow-[var(--fw-shadow-sm)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--fw-green)]">
              <Download size={14} /> Export CSV
            </button>
          </div>
        </div>

        {/* Filters and Table Container */}
        <div className="bg-[var(--fw-bg-surface)] border border-[var(--fw-border)] rounded-[8px] overflow-hidden">
          
          <div className="p-[16px_20px] flex flex-col sm:flex-row sm:items-center justify-between gap-[16px] border-b border-[var(--fw-border)]">
            {/* Search */}
            <div className="flex-1 max-w-sm relative group">
              <Search size={14} className="absolute left-[12px] top-1/2 -translate-y-1/2 text-[var(--fw-text-muted)] group-focus-within:text-[var(--fw-green)] transition-colors" />
              <input
                type="text"
                placeholder="Search actions or insights..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-[32px] pr-[12px] py-[6px] rounded-[6px] bg-[var(--fw-bg-page)] border border-[var(--fw-border)] focus:border-[var(--fw-green-border)] focus:bg-white focus:outline-none focus-visible:ring-1 focus-visible:ring-[var(--fw-green-border)] text-[13px] text-[var(--fw-text-primary)] placeholder:text-[var(--fw-text-muted)] transition-all"
              />
            </div>
            
            {/* Filter Tabs & CI Switch */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-[12px]">
              <div className="flex items-center bg-[var(--fw-bg-hover)] rounded-[6px] p-[2px] w-fit">
                <button
                  onClick={() => setFilterStatus('all')}
                  className={cn("px-[12px] py-[5px] rounded-[6px] text-[13px] transition-colors outline-none", filterStatus === 'all' ? "bg-[var(--fw-bg-selected)] text-[var(--fw-green)] font-[600]" : "text-[var(--fw-text-secondary)] hover:bg-[#E5E7EB] font-[500]")}
                >
                  All
                </button>
                <button
                  onClick={() => setFilterStatus('executed')}
                  className={cn("px-[12px] py-[5px] rounded-[6px] text-[13px] transition-colors outline-none", filterStatus === 'executed' ? "bg-[var(--fw-bg-selected)] text-[var(--fw-green)] font-[600]" : "text-[var(--fw-text-secondary)] hover:bg-[#E5E7EB] font-[500]")}
                >
                  Executed
                </button>
                <button
                  onClick={() => setFilterStatus('rolled_back')}
                  className={cn("px-[12px] py-[5px] rounded-[6px] text-[13px] transition-colors outline-none", filterStatus === 'rolled_back' ? "bg-[var(--fw-bg-selected)] text-[var(--fw-green)] font-[600]" : "text-[var(--fw-text-secondary)] hover:bg-[#E5E7EB] font-[500]")}
                >
                  Rolled Back
                </button>
              </div>

              {/* Consumer Intel Toggle */}
              <label className="flex items-center gap-[6px] text-[13px] font-[500] text-[#1A1C1E] cursor-pointer sm:pl-[12px] sm:border-l border-[#E5E7EB] transition-opacity hover:opacity-80">
                <input 
                  type="checkbox" 
                  className="w-[14px] h-[14px] rounded-[4px] border border-[#DDE1E9] text-[#7C3AED] focus:ring-[#7C3AED] focus:ring-offset-0 cursor-pointer accent-[#7C3AED]"
                  checked={showConsumerIntel} 
                  onChange={e => setShowConsumerIntel(e.target.checked)} 
                />
                Include Consumer Intel Sync
              </label>
            </div>
          </div>
          {/* Table container */}
          <div className="w-full overflow-x-auto">
            <table className="w-full min-w-[900px] text-left border-collapse">
              <thead>
                <tr className="border-b border-[var(--fw-border)] bg-[var(--fw-bg-page)] text-[11px] font-[600] uppercase tracking-[0.07em] text-[var(--fw-text-muted)]">
                  <th className="px-[20px] py-[10px] w-48">Date & Time</th>
                  <th className="px-[20px] py-[10px]">Action Executed</th>
                  <th className="px-[20px] py-[10px]">Source</th>
                  <th className="px-[20px] py-[10px] w-1/3">Original Insight</th>
                  <th className="px-[20px] py-[10px]">Status</th>
                  <th className="px-[20px] py-[10px] text-right">Options</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--fw-border)]">
                {filteredLogs.length > 0 ? (
                  filteredLogs.map((log) => {
                    const d = new Date(log.timestamp);
                    const dateStr = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
                    const timeStr = d.toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit' });
                    
                    return (
                      <tr key={log.id} className="group bg-[var(--fw-bg-surface)] hover:bg-[var(--fw-bg-hover)] transition-colors">
                        <td className="px-[20px] py-[14px] align-middle">
                           <span className="text-[12px] font-mono text-[var(--fw-text-muted)] whitespace-nowrap">
                             {dateStr}, {timeStr}
                           </span>
                        </td>
                        <td className="px-[20px] py-[14px] align-top">
                        <div className="flex items-start gap-[6px]">
                          <ActivitySquare size={14} className="text-[var(--fw-text-muted)] mt-[2px] flex-shrink-0" />
                          <span className="text-[13px] font-[500] text-[var(--fw-text-primary)] max-w-[200px] whitespace-nowrap overflow-hidden text-ellipsis block" title={log.actionLabel}>{log.actionLabel}</span>
                        </div>
                      </td>
                        <td className="px-[20px] py-[14px] align-top">
                          {log.source === 'Manual' ? (
                            <span className="bg-[#F0F2F5] text-[#9AA0A6] text-[10px] font-[600] tracking-[0.05em] px-[8px] py-[2px] rounded-[4px] whitespace-nowrap inline-block">
                              MANUAL
                            </span>
                          ) : log.source === 'Consumer Intel' ? (
                            <span className="bg-[#F5F3FF] text-[#7C3AED] text-[10px] font-[600] tracking-[0.05em] px-[8px] py-[2px] rounded-[4px] whitespace-nowrap inline-block border border-[#E9D5FF]">
                              CONSUMER INTEL
                            </span>
                          ) : (
                            <span className="bg-[var(--fw-blue-bg)] text-[var(--fw-blue)] text-[10px] font-[600] tracking-[0.05em] px-[8px] py-[2px] rounded-[4px] whitespace-nowrap inline-block">
                              ACTION ENGINE
                            </span>
                          )}
                        </td>
                        <td className="px-[20px] py-[14px] align-top max-w-xs">
                          <span className="text-[13px] text-[var(--fw-text-secondary)] line-clamp-2">{log.originalInsight}</span>
                        </td>
                        <td className="px-[20px] py-[14px] align-top">
                          {log.status === 'executed' ? (
                             <span className="inline-flex items-center whitespace-nowrap h-[24px] px-[10px] rounded-full text-[11px] font-[600] bg-[#E8F5EE] text-[#25C16F] border border-[#A7DFC0]">
                               <span className="w-[6px] h-[6px] rounded-full bg-[#25C16F] mr-[5px]" /> EXECUTED
                             </span>
                          ) : (
                             <span className="inline-flex items-center whitespace-nowrap h-[24px] px-[10px] rounded-full text-[11px] font-[600] bg-[#F0F2F5] text-[#9AA0A6] border border-[#DDE1E9]">
                               ROLLED BACK
                             </span>
                          )}
                        </td>
                        <td className="px-[20px] py-[14px] align-top text-right min-w-[100px]">
                          {log.status === 'executed' && (
                            <button 
                              onClick={() => rollbackAction(log.id)}
                              className="text-[var(--fw-red)] text-[12px] hover:underline flex flex-row items-center justify-end w-full gap-[4px] transition-opacity duration-150 font-[500] outline-none"
                            >
                              <Undo2 size={12} /> Rollback
                            </button>
                          )}
                        </td>
                      </tr>
                    )
                  })
                ) : (
                  <tr>
                    <td colSpan={6} className="px-[20px] py-[48px] text-center text-[var(--fw-text-muted)] font-[500] text-[13px] bg-[var(--fw-bg-surface)]">
                       No action logs found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

        </div>
      </div>
    </div>
  )
}
