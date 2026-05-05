import React from 'react'
import { TrendingUp, AlertTriangle, Zap, Info, Sparkles } from 'lucide-react'
import { AreaChart, Area, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip as RechartsTooltip, CartesianGrid, Legend } from 'recharts'
import { MOCK_CONSUMER_INTEL } from '@/data/mockConsumerIntel'
import { cn } from '@/lib/utils'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { ScoreBadge } from '@/components/ui/ScoreBadge'
import { useAIAssistant } from '@/context/AIAssistantContext'

function KpiCard({ title, value, scoreChange, reason, tooltip }: any) {
  const { openWithMessage } = useAIAssistant()
  const isPositive = scoreChange > 0
  const isNegative = scoreChange < 0
  const changeColor = isPositive ? '#1A9E58' : isNegative ? '#E2453C' : '#52575C'
  const changePrefix = isPositive ? '+' : ''

  return (
    <div
      onClick={() => openWithMessage(title)}
      className="group bg-white border border-[#E5E7EB] rounded-[8px] p-[16px_20px] flex flex-col shadow-sm min-h-[160px] cursor-pointer hover:border-[#D1D5DB] hover:shadow-[0_2px_8px_rgba(0,0,0,0.08)] transition-all duration-150"
    >
      <div className="flex items-start justify-between gap-[6px] mb-[12px]">
        <span className="text-[13px] text-[#52575C] font-[500] leading-snug">{title}</span>
        <div className="flex items-center gap-[6px] flex-shrink-0">
          <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-150 flex items-center gap-[3px] text-[10px] font-[500] text-[#9AA0A6]">
            <Sparkles size={10} />Ask AI
          </span>
          {tooltip && (
            <TooltipProvider delayDuration={150}>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Info size={14} className="text-[#9AA0A6] cursor-help outline-none mt-[2px]" onClick={e => e.stopPropagation()} />
                </TooltipTrigger>
                <TooltipContent className="bg-white text-[#1A1C1E] text-[12px] p-[10px] max-w-[240px] border border-[#E5E7EB] shadow-[var(--fw-shadow-sm)] leading-relaxed font-normal">{tooltip}</TooltipContent>
              </Tooltip>
            </TooltipProvider>
          )}
        </div>
      </div>
      <div className="flex flex-col gap-[4px] mb-[10px]">
        <ScoreBadge score={value} />
        {scoreChange !== 0 && (
          <span className="text-[11px] font-[600]" style={{ color: changeColor }}>
            {changePrefix}{scoreChange} pts this week
          </span>
        )}
      </div>
      <p className="text-[12px] text-[#52575C] leading-snug mt-auto">{reason}</p>
    </div>
  )
}

function SecondaryKpiCard({ value, label, subtext, tooltip }: any) {
  return (
    <div className="bg-white border border-[#E5E7EB] rounded-[8px] p-[16px_20px] shadow-sm flex items-center gap-[16px]">
      <div className="flex-shrink-0 w-[48px] h-[48px] rounded-[6px] bg-[#F5F7FA] border border-[#E5E7EB] flex items-center justify-center text-[20px] font-[700] text-[#1A1C1E]">
        {value}
      </div>
      <div className="flex flex-col flex-1 pr-[20px] relative">
        <span className="text-[14px] font-[600] text-[#1A1C1E]">{label}</span>
        <span className="text-[12px] text-[#52575C] mt-[2px]">{subtext}</span>
        {tooltip && (
          <TooltipProvider delayDuration={150}>
            <Tooltip>
              <TooltipTrigger asChild><Info size={14} className="text-[#9AA0A6] cursor-help outline-none absolute right-0 top-[2px]" /></TooltipTrigger>
              <TooltipContent className="bg-white text-[#1A1C1E] text-[12px] p-[10px] max-w-[240px] border border-[#E5E7EB] shadow-[var(--fw-shadow-sm)] leading-relaxed font-normal">{tooltip}</TooltipContent>
            </Tooltip>
          </TooltipProvider>
        )}
      </div>
    </div>
  )
}

export function OverviewTab() {
  const kpis = MOCK_CONSUMER_INTEL.overviewKpis
  const secondKpis = MOCK_CONSUMER_INTEL.secondaryKpis

  return (
    <div className="space-y-[24px]">
      {/* Top KPI Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[16px]">
        <KpiCard title="Brand Sentiment" value={kpis.brandSentiment.value} scoreChange={kpis.brandSentiment.scoreChange} reason={kpis.brandSentiment.reason} tooltip="Overall mood of customer conversations about Mamaearth across all platforms this week. Based on reviews, social posts, and search intent." />
        <KpiCard title="Consumer Confidence" value={kpis.consumerConfidence.value} scoreChange={kpis.consumerConfidence.scoreChange} reason={kpis.consumerConfidence.reason} tooltip="How strongly customers trust Mamaearth's product claims and brand promises. Drops when complaints or sceptical reviews rise." />
        <KpiCard title="Emerging Opportunity Score" value={kpis.emergingOpportunity.value} scoreChange={kpis.emergingOpportunity.scoreChange} reason={kpis.emergingOpportunity.reason} tooltip="How many new market opportunities are opening up for Mamaearth right now based on what customers are searching for and talking about." />
        <KpiCard title="Competitive Pressure" value={kpis.competitivePressure.value} scoreChange={kpis.competitivePressure.scoreChange} reason={kpis.competitivePressure.reason} tooltip="How aggressively competitors are claiming the same territory as Mamaearth. Rising means they're getting louder — you may need to respond." />
      </div>

      {/* Second KPI Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-[16px]">
        <SecondaryKpiCard value={secondKpis.immediateReview.value} label="Customer Behaviours to Watch" subtext={`Value at risk: ${secondKpis.immediateReview.riskValue}`} tooltip="Conversations that suggest customers might be losing confidence or switching to alternatives. Worth investigating before it affects sales." />
        <SecondaryKpiCard value={secondKpis.messagingOpps.value} label="New Ad Ideas Ready to Test" subtext={`Potential upside: ${secondKpis.messagingOpps.upside}`} tooltip="Fresh messaging angles derived from what real customers are saying. Ready to brief into your performance team." />
        <SecondaryKpiCard value={secondKpis.unmetJobs.value} label="Untapped Opportunities" subtext={`Potential growth: ${secondKpis.unmetJobs.growth}`} tooltip="Product or messaging gaps that no brand — including competitors — is owning yet." />
      </div>

      {/* Mid Page Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-[24px] items-start">
        {/* Left Col: Consumer Pulse Feed */}
        <div className="lg:col-span-2 space-y-[12px]">
          <div className="mb-[16px]">
            <h3 className="text-[15px] font-[600] text-[#1A1C1E] flex items-center gap-[6px]">
              <Zap size={16} className="text-[#F08C00]" /> What's Happening Right Now
            </h3>
            <p className="text-[13px] text-[#52575C] mt-[4px]">Live signals from customer reviews, social media, and search trends. Updated daily.</p>
          </div>
          {MOCK_CONSUMER_INTEL.consumerPulseFeed.map((pulse) => {
            const isRed = pulse.severity === 'RED'
            const isAmber = pulse.severity === 'AMBER'
            const color = isRed ? '#E2453C' : isAmber ? '#F08C00' : '#7C3AED'
            const bgColor = isRed ? '#FDECEA' : isAmber ? '#FFF3E0' : '#F5F3FF'
            const borderColor = isRed ? '#F5A8A4' : isAmber ? '#FFD08A' : '#C4B5FD'

            return (
              <div key={pulse.id} className="bg-white border border-[#E5E7EB] rounded-[8px] p-[16px] shadow-sm flex flex-col gap-[12px]" style={{ borderLeft: `3px solid ${color}` }}>
                <div className="flex items-center gap-[8px]">
                  <div className="text-[10px] font-[700] uppercase rounded-[4px] px-[8px] py-[3px] leading-none" style={{ backgroundColor: bgColor, color, borderColor, borderWidth: 1 }}>
                    {pulse.severityText}
                  </div>
                  <span className="text-[#DDE1E9] text-[10px]">·</span>
                  <span className="text-[10px] font-semibold text-[#9AA0A6] uppercase tracking-[0.07em]">
                    {pulse.category}
                  </span>
                </div>
                <h4 className="text-[14px] font-[500] text-[#1A1C1E] leading-snug">
                  {pulse.headline}
                </h4>
                <p className="text-[12px] text-[#52575C] mt-[-4px]">What this means for you: Respond quickly before this sentiment permanently latches onto your active ROAS.</p>
                <div className="flex items-center justify-between mt-[4px]">
                  {pulse.delta ? (
                    <span className="text-[12px] font-[500] text-[#E2453C]">{pulse.delta}</span>
                  ) : <div />}
                  <button className="text-[12px] font-[600] text-[var(--fw-green)] hover:text-[#1e9c5a] transition-colors outline-none">
                    {pulse.ctaText} &rarr;
                  </button>
                </div>
              </div>
            )
          })}
        </div>

        {/* Right Col: Snapshot Widgets */}
        <div className="space-y-[16px] flex flex-col pt-[46px]">
          <div className="flex items-center gap-[6px] mt-[-38px] mb-[10px]">
            <h3 className="text-[15px] font-[600] text-[#1A1C1E]">Snapshot</h3>
            <TooltipProvider delayDuration={150}>
              <Tooltip>
                <TooltipTrigger asChild><Info size={14} className="text-[#9AA0A6] cursor-help outline-none" /></TooltipTrigger>
                <TooltipContent className="bg-white text-[#1A1C1E] text-[12px] p-[10px] max-w-[240px] border border-[#E5E7EB] shadow-[var(--fw-shadow-sm)] leading-relaxed font-normal">A quick summary of the strongest signals from the past 7 days. Pulls from all platforms.</TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
          <div className="bg-white border border-[#E5E7EB] rounded-[8px] p-[16px] shadow-sm">
            <h4 className="text-[12px] font-[600] uppercase tracking-[0.05em] text-[#9AA0A6] mb-[12px]">What Customers Want Most Right Now</h4>
            <ul className="space-y-[8px]">
              {MOCK_CONSUMER_INTEL.snapshotWidgets.risingJobs.map((job, idx) => (
                <li key={idx} className="text-[13px] text-[#1A1C1E] flex items-start gap-[8px]">
                  <span className="w-[4px] h-[4px] bg-[var(--fw-green)] rounded-full mt-[7px] flex-shrink-0" />
                  <span className="leading-tight">{job}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-white border border-[#E5E7EB] rounded-[8px] p-[16px] shadow-sm">
            <h4 className="text-[12px] font-[600] uppercase tracking-[0.05em] text-[#9AA0A6] mb-[12px]">What's Frustrating Customers</h4>
            <ul className="space-y-[8px]">
              {MOCK_CONSUMER_INTEL.snapshotWidgets.complaintThemes.map((job, idx) => (
                <li key={idx} className="text-[13px] text-[#1A1C1E] flex items-start gap-[8px]">
                  <span className="w-[4px] h-[4px] bg-[#E2453C] rounded-full mt-[7px] flex-shrink-0" />
                  <span className="leading-tight">{job}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-white border border-[#E5E7EB] rounded-[8px] p-[16px] shadow-sm">
            <h4 className="text-[12px] font-[600] uppercase tracking-[0.05em] text-[#9AA0A6] mb-[12px]">Why Customers Choose Mamaearth</h4>
            <ul className="space-y-[8px]">
              {MOCK_CONSUMER_INTEL.snapshotWidgets.pullDrivers.map((job, idx) => (
                <li key={idx} className="text-[13px] text-[#1A1C1E] flex items-start gap-[8px]">
                  <span className="w-[4px] h-[4px] bg-[#7C3AED] rounded-full mt-[7px] flex-shrink-0" />
                  <span className="leading-tight">{job}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Chart Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-[24px]">
        <div className="bg-white border border-[#E5E7EB] rounded-[8px] p-[20px] shadow-sm h-[320px] flex flex-col">
          <div className="mb-[16px]">
            <h4 className="text-[14px] font-[600] text-[#1A1C1E]">Sentiment Trend by Product Range</h4>
            <p className="text-[12px] text-[#52575C] mt-[2px]">How positive or negative customer conversations have been for each product range over the past 7 days.</p>
          </div>
          <div className="flex-1 w-full min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={MOCK_CONSUMER_INTEL.sentimentTrends} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="splitColorO" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#25C16F" stopOpacity={0.1}/><stop offset="95%" stopColor="#25C16F" stopOpacity={0}/></linearGradient>
                  <linearGradient id="splitColorU" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#7C3AED" stopOpacity={0.1}/><stop offset="95%" stopColor="#7C3AED" stopOpacity={0}/></linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F0F2F5" />
                <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#9AA0A6' }} axisLine={false} tickLine={false} />
                <YAxis 
                  tick={{ fontSize: 11, fill: '#9AA0A6' }} 
                  axisLine={false} 
                  tickLine={false}
                  label={{ value: 'Positivity of conversations (0 = very negative, 100 = very positive)', angle: -90, position: 'insideLeft', style: { textAnchor: 'middle', fill: '#9AA0A6', fontSize: 11 } }}
                />
                <RechartsTooltip contentStyle={{ fontSize: 12, borderRadius: 6, border: '1px solid #E5E7EB' }} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: 12, paddingTop: 10 }} />
                <Area type="monotone" dataKey="Onion" stroke="#25C16F" fill="url(#splitColorO)" strokeWidth={2} />
                <Area type="monotone" dataKey="Ubtan" stroke="#7C3AED" fill="url(#splitColorU)" strokeWidth={2} />
                <Area type="monotone" dataKey="VitaminC" stroke="#F08C00" fill="none" strokeWidth={2} />
                <Area type="monotone" dataKey="TeaTree" stroke="#0071E3" fill="none" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white border border-[#E5E7EB] rounded-[8px] p-[20px] shadow-sm h-[320px] flex flex-col">
          <div className="mb-[16px]">
            <h4 className="text-[14px] font-[600] text-[#1A1C1E]">Where Your Customers Are Talking</h4>
            <p className="text-[12px] text-[#52575C] mt-[2px]">Volume of relevant customer conversations detected by platform this week.</p>
          </div>
          <div className="flex-1 w-full min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart layout="vertical" data={MOCK_CONSUMER_INTEL.signalMix} margin={{ top: 10, right: 20, left: 40, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#F0F2F5" />
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" tick={{ fontSize: 11, fill: '#52575C' }} axisLine={false} tickLine={false} width={100} />
                <RechartsTooltip cursor={{fill: 'transparent'}} contentStyle={{ fontSize: 12, borderRadius: 6, border: '1px solid #E5E7EB' }} />
                <Bar dataKey="value" fill="#25C16F" radius={[0, 4, 4, 0]} barSize={24} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  )
}
