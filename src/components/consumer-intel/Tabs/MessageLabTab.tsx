import React, { useState } from 'react'
import { AlertCircle, Sliders, Play, CheckCircle2, XCircle, Info } from 'lucide-react'
import { MOCK_CONSUMER_INTEL } from '@/data/mockConsumerIntel'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { ScoreBadge } from '@/components/ui/ScoreBadge'

function FormField({ label, value, tooltip, readOnly = false }: any) {
  return (
    <div className="flex flex-col gap-[6px]">
      <div className="flex items-center gap-[6px]">
        <label className="text-[12px] font-[600] text-[#52575C] uppercase tracking-[0.05em]">{label}</label>
        {tooltip && (
          <TooltipProvider delayDuration={150}>
            <Tooltip>
              <TooltipTrigger asChild><Info size={13} className="text-[#9AA0A6] cursor-help outline-none" /></TooltipTrigger>
              <TooltipContent className="bg-white text-[#1A1C1E] text-[12px] p-[10px] max-w-[240px] border border-[#E5E7EB] shadow-[var(--fw-shadow-sm)] leading-relaxed font-normal normal-case tracking-normal">{tooltip}</TooltipContent>
            </Tooltip>
          </TooltipProvider>
        )}
      </div>
      {label === 'Body copy' ? (
        <textarea 
          className="bg-white border border-[#E5E7EB] rounded-[6px] p-[10px_12px] text-[13px] text-[#1A1C1E] min-h-[80px] focus:outline-none focus:border-[var(--fw-green)] focus:ring-[2px] focus:ring-[var(--fw-green-bg)]"
          defaultValue={value}
          readOnly={readOnly}
        />
      ) : (
        <input 
          type="text" 
          className="bg-white border border-[#E5E7EB] rounded-[6px] p-[8px_12px] text-[13px] text-[#1A1C1E] focus:outline-none focus:border-[var(--fw-green)] focus:ring-[2px] focus:ring-[var(--fw-green-bg)]"
          defaultValue={value}
          readOnly={readOnly}
        />
      )}
    </div>
  )
}

export function MessageLabTab() {
  const [isSimulating, setIsSimulating] = useState(false)
  const [showResults, setShowResults] = useState(true)

  const handleSimulate = () => {
    setIsSimulating(true)
    setTimeout(() => {
      setIsSimulating(false)
      setShowResults(true)
    }, 1500)
  }

  return (
    <div className="space-y-[24px]">
      {/* Safety Badge */}
      <div className="bg-[#FFF3E0] border border-[#FFD08A] rounded-[8px] p-[12px_16px] flex items-center gap-[12px]">
        <AlertCircle size={18} className="text-[#F08C00] flex-shrink-0" />
        <span className="text-[13px] font-[500] text-[#935600] leading-tight">
          <strong className="font-[600]">Synthetic preview, directional only.</strong> Use with real consumer evidence before deploying budget.
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-[24px] items-start">
        {/* Left: Input Panel */}
        <div className="lg:col-span-5 bg-white border border-[#E5E7EB] rounded-[8px] shadow-sm flex flex-col overflow-hidden">
          <div className="p-[16px] border-b border-[#E5E7EB] bg-[#F8F9FB] flex items-center gap-[8px]">
            <Sliders size={16} className="text-[#52575C]" />
            <h3 className="text-[14px] font-[600] text-[#1A1C1E]">Simulation Variables</h3>
          </div>
          <div className="p-[20px] space-y-[16px] flex-1">
            <FormField label="Concept Name" value="Fall Care Safer Test 1" />
            <FormField label="Headline" value="Hair fall care that feels safer for regular use" />
            <FormField label="Body copy" value="Our natural onion formula is crafted to help reduce hair fall without relying on harsh chemicals that dry out your scalp over time." />
            <FormField label="Core Message / Angle" tooltip="The main point or promise you are trying to communicate to the target audience." value="Onion-powered care without harsh chemicals" />
            
            <div className="grid grid-cols-2 gap-[16px]">
              <FormField label="Product Range" value="Onion" />
              <FormField label="Platform" value="Meta / Instagram" />
            </div>
            
            <div className="grid grid-cols-2 gap-[16px]">
              <FormField label="Target Audience" tooltip="The specific group of customers you're trying to reach with this message." value="Millennial mothers" />
              <FormField label="Tone" value="Reassuring & Scientific" />
            </div>
          </div>
          <div className="p-[16px] border-t border-[#E5E7EB] bg-[#F8F9FB]">
            <button 
              onClick={handleSimulate}
              disabled={isSimulating}
              className="w-full bg-[var(--fw-green)] hover:bg-[#1e9c5a] text-white rounded-[6px] py-[10px] text-[14px] font-[600] transition-colors flex items-center justify-center gap-[8px]"
            >
              {isSimulating ? (
                <div className="w-[16px] h-[16px] border-[2px] border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <Play size={16} className="fill-current" /> 
              )}
              {isSimulating ? 'Simulating Cohort Reactions...' : 'Run Simulation'}
            </button>
          </div>
        </div>

        {/* Right: Simulation Output */}
        <div className="lg:col-span-7 space-y-[24px]">
          {!showResults ? (
            <div className="border border-dashed border-[#E5E7EB] rounded-[8px] bg-[#F8F9FB] h-full min-h-[500px] flex items-center justify-center">
              <span className="text-[14px] text-[#9AA0A6] font-[500]">Run simulation to view cohort reactions</span>
            </div>
          ) : (
            <div className={`space-y-[24px] ${isSimulating ? 'opacity-50 pointer-events-none' : ''} transition-opacity duration-300`}>
              {/* Resonance Score Card */}
              <div className="bg-white border border-[#E5E7EB] rounded-[8px] p-[20px] shadow-sm">
                <div className="flex items-center justify-between mb-[20px]">
                  <div>
                    <h4 className="text-[16px] font-[600] text-[#1A1C1E] mb-[4px]">Predicted Message Performance</h4>
                    <p className="text-[13px] text-[#52575C]">Based on historical campaign data and current consumer sentiment around these topics.</p>
                  </div>
                  <div>
                    <ScoreBadge score={84} />
                  </div>
                </div>
                
                <div className="grid grid-cols-3 gap-[12px] pt-[16px] border-t border-[#F0F2F5]">
                   <div className="flex flex-col">
                     <div className="flex items-center gap-[4px] mb-[4px]">
                       <span className="text-[11px] font-[600] text-[#9AA0A6] uppercase tracking-[0.05em]">Engagement Potential</span>
                       <TooltipProvider delayDuration={150}><Tooltip><TooltipTrigger asChild><Info size={12} className="text-[#9AA0A6] cursor-help" /></TooltipTrigger><TooltipContent className="bg-white text-[#1A1C1E] text-[12px] p-[10px] max-w-[240px] border border-[#E5E7EB] shadow-[var(--fw-shadow-sm)] font-normal normal-case tracking-normal">Likelihood of this message generating comments, shares, and saves based on current topic momentum.</TooltipContent></Tooltip></TooltipProvider>
                     </div>
                     <ScoreBadge score={78} />
                   </div>
                   <div className="flex flex-col">
                     <div className="flex items-center gap-[4px] mb-[4px]">
                       <span className="text-[11px] font-[600] text-[#9AA0A6] uppercase tracking-[0.05em]">Conversion Probability</span>
                       <TooltipProvider delayDuration={150}><Tooltip><TooltipTrigger asChild><Info size={12} className="text-[#9AA0A6] cursor-help" /></TooltipTrigger><TooltipContent className="bg-white text-[#1A1C1E] text-[12px] p-[10px] max-w-[240px] border border-[#E5E7EB] shadow-[var(--fw-shadow-sm)] font-normal normal-case tracking-normal">Estimated ability of this message to drive purchases compared to category benchmarks.</TooltipContent></Tooltip></TooltipProvider>
                     </div>
                     <ScoreBadge score={65} />
                   </div>
                   <div className="flex flex-col">
                     <div className="flex items-center gap-[4px] mb-[4px]">
                       <span className="text-[11px] font-[600] text-[#9AA0A6] uppercase tracking-[0.05em]">Brand Safety Score</span>
                       <TooltipProvider delayDuration={150}><Tooltip><TooltipTrigger asChild><Info size={12} className="text-[#9AA0A6] cursor-help" /></TooltipTrigger><TooltipContent className="bg-white text-[#1A1C1E] text-[12px] p-[10px] max-w-[240px] border border-[#E5E7EB] shadow-[var(--fw-shadow-sm)] font-normal normal-case tracking-normal">Risk of backlash, negative PR, or customer complaints generated by this messaging angle.</TooltipContent></Tooltip></TooltipProvider>
                     </div>
                     <ScoreBadge score={92} />
                   </div>
                </div>
              </div>

              {/* Reasons Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-[16px]">
                <div className="bg-[#E8F5EE] border border-[#A6E3C0] rounded-[8px] p-[16px]">
                  <h5 className="text-[13px] font-[600] text-[#1A1C1E] mb-[12px] flex items-center gap-[6px]">
                    <CheckCircle2 size={16} className="text-[#25C16F]" /> Top Reasons It Works
                  </h5>
                  <ul className="space-y-[8px]">
                    <li className="text-[13px] text-[#1A1C1E] font-[500] leading-snug">Strong alignment with "fear of chemicals" push factor</li>
                    <li className="text-[13px] text-[#1A1C1E] font-[500] leading-snug">"Safer for regular use" effectively addresses daily-wash hesitations</li>
                  </ul>
                </div>
                <div className="bg-[#FDECEA] border border-[#F5A8A4] rounded-[8px] p-[16px] flex flex-col">
                  <div className="flex items-start justify-between mb-[2px]">
                    <h5 className="text-[13px] font-[600] text-[#1A1C1E] flex items-center gap-[6px]">
                      <XCircle size={16} className="text-[#E2453C]" /> Potential Customer Pushback
                    </h5>
                    <TooltipProvider delayDuration={150}>
                      <Tooltip>
                        <TooltipTrigger asChild><Info size={14} className="text-[#E2453C]/70 cursor-help outline-none" /></TooltipTrigger>
                        <TooltipContent className="bg-white text-[#1A1C1E] text-[12px] p-[10px] max-w-[240px] border border-[#E5E7EB] shadow-[var(--fw-shadow-sm)] leading-relaxed font-normal">Critiques to prepare for if you run this message. Use this to refine your copy before launch.</TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </div>
                  <p className="text-[11px] text-[#E2453C]/80 mb-[12px] leading-tight">Issues customers might raise based on how they currently talk about these ingredients or claims.</p>
                  <ul className="space-y-[8px] mt-auto">
                    <li className="text-[13px] text-[#1A1C1E] font-[500] leading-snug">Missing concrete timeline for visible results</li>
                    <li className="text-[13px] text-[#1A1C1E] font-[500] leading-snug">"Scientific" tone may conflict slightly with "natural" ingredient trust</li>
                  </ul>
                </div>
              </div>

              {/* Trust/Claim Risk */}
              <div className="bg-white border border-[#E5E7EB] rounded-[8px] p-[20px] shadow-sm">
                <div className="flex justify-between items-center mb-[12px]">
                   <h5 className="text-[14px] font-[600] text-[#1A1C1E]">Trust & Claim Risk</h5>
                   <span className="text-[11px] font-[700] uppercase tracking-[0.05em] bg-[#FFF3E0] text-[#F08C00] px-[8px] py-[2px] rounded-full">Moderate</span>
                </div>
                <p className="text-[13px] text-[#52575C] leading-relaxed">
                  "Without harsh chemicals" borders on negative marketing. Recommendation: Reframe to emphasize the <strong className="text-[#1A1C1E]">presence</strong> of safe ingredients rather than only the <strong className="text-[#1A1C1E]">absence</strong> of bad ones.
                </p>
              </div>

              {/* Evidence Alignment Table */}
              <div className="bg-white border border-[#E5E7EB] rounded-[8px] overflow-hidden shadow-sm">
                <div className="p-[16px] border-b border-[#E5E7EB] bg-[#F8F9FB]">
                  <div className="flex items-center gap-[6px]">
                    <h4 className="text-[14px] font-[600] text-[#1A1C1E]">Key Phrase Analysis</h4>
                    <TooltipProvider delayDuration={150}>
                      <Tooltip>
                        <TooltipTrigger asChild><Info size={13} className="text-[#9AA0A6] cursor-help outline-none" /></TooltipTrigger>
                        <TooltipContent className="bg-white text-[#1A1C1E] text-[12px] p-[10px] max-w-[240px] border border-[#E5E7EB] shadow-[var(--fw-shadow-sm)] leading-relaxed font-normal">Breaks down how specific words and phrases in your message are likely to be received, based on current consumer conversation trends.</TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </div>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-[#E5E7EB] bg-white">
                        <th className="p-[12px_16px] text-[11px] font-[600] text-[#9AA0A6] uppercase tracking-[0.05em]">Phrase Evaluated</th>
                        <th className="p-[12px_16px] text-[11px] font-[600] text-[#9AA0A6] uppercase tracking-[0.05em]">Resonance</th>
                        <th className="p-[12px_16px] text-[11px] font-[600] text-[#9AA0A6] uppercase tracking-[0.05em]">Source Themes</th>
                      </tr>
                    </thead>
                    <tbody className="text-[13px] text-[#1A1C1E]">
                      <tr className="border-b border-[#E5E7EB]">
                        <td className="p-[12px_16px] font-[500] leading-snug">"feels safer for regular use"</td>
                        <td className="p-[12px_16px]">
                          <span className="px-[8px] py-[2px] rounded-[4px] text-[10px] font-[700] uppercase tracking-[0.05em] bg-[#E8F5EE] text-[#25C16F] border border-[#A6E3C0]">High</span>
                        </td>
                        <td className="p-[12px_16px] text-[#52575C] leading-snug">Website Reviews, Reddit routines</td>
                      </tr>
                      <tr>
                        <td className="p-[12px_16px] font-[500] leading-snug">"scientific formula" / clinical</td>
                        <td className="p-[12px_16px]">
                          <span className="px-[8px] py-[2px] rounded-[4px] text-[10px] font-[700] uppercase tracking-[0.05em] bg-[#FFF0EB] text-[#F97316] border border-[#FFEDD5]">Med</span>
                        </td>
                        <td className="p-[12px_16px] text-[#52575C] leading-snug">Instagram Comments (moderate)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
