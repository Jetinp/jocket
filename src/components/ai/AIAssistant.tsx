import React, { useState, useEffect, useRef } from 'react'
import { Sparkles, Minus, X, Send } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useLocation, useNavigate } from 'react-router-dom'
import { useAIAssistant } from '@/context/AIAssistantContext'

interface Message {
  id: string
  role: 'ai' | 'user'
  content: string
  timestamp: Date
  chips?: string[]
}

const getContextMessage = (pathname: string): Message => {
  const base = { id: 'msg-welcome', role: 'ai' as const, timestamp: new Date() }
  if (pathname === '/') {
    return {
      ...base,
      content: "Good morning, Jetin 👋\n\nYou have 5 urgent alerts today with $2,160/day at risk.\nThe most critical is the Creative Fatigue issue on your\nSkincare ad — it's been bleeding $850/day for 5 days.\n\nWant me to walk you through the highest-priority actions\nto take in the next 30 minutes?",
      chips: ["Yes, guide me →", "Show me the biggest risk", "What can wait?"]
    }
  }
  if (pathname === '/command-center') {
    return {
      ...base,
      content: "Your overall ROAS is healthy at 3.0x, but I'm seeing\ntwo issues worth your attention right now.\n\nCTR is declining at -4.2% and your Skincare campaign\nis dragging the blended performance down at 2.4x ROAS.\n\nWant me to explain what's causing either of these?",
      chips: ["Why is CTR dropping?", "Fix Skincare ROAS", "Everything looks fine"]
    }
  }
  if (pathname === '/insights') {
    return {
      ...base,
      content: "I've detected 12 insights across your campaigns today.\n5 need action, 3 need review, and 4 are growth opportunities.\n\nThe fastest win right now is fixing the Ad Policy Violation\non your Mouthwash creative — it takes 10 minutes and protects\nyour account from a flag.\n\nShall I guide you through the action queue by priority?",
      chips: ["Start with highest risk", "Show me quick wins", "Focus on growth only"]
    }
  }
  if (pathname === '/audience-intelligence') {
    return {
      ...base,
      content: "I've analysed 24 audience segments across Meta, Google,\nand Shopify.\n\nThe biggest issue: 'Women 25-55 Broad Lifestyle' and\n'Pet Owners Dog Training' are overlapping heavily with\nyour better-performing segments, costing ~$210/day.\n\nWant me to walk you through fixing the overlap first?",
      chips: ["Fix overlap now", "Show me best segments", "Which to pause?"]
    }
  }
  if (pathname === '/actions') {
    return {
      ...base,
      content: "Your last 8 actions are logged here. I notice one was\nrolled back — the Mouthwash copy rewrite.\n\nWould you like me to explain why it was rolled back\nor help you retry it with a different approach?",
      chips: ["Why was it rolled back?", "Retry the fix", "Show recent wins"]
    }
  }
  if (pathname === '/integrations') {
    return {
      ...base,
      content: "You have 3 platforms connected and 4 disconnected.\n\nConnecting Google Analytics 4 would unlock landing page\ndrop-off data — which would directly explain the CVR issue\nI flagged on your Natural Deodorant campaign.\n\nWant me to walk you through connecting it?",
      chips: ["Connect GA4 now", "Why does it matter?", "What else should I connect?"]
    }
  }
  return { ...base, content: "How can I help you today?", chips: [] }
}

const getTooltipText = (pathname: string): string => {
  if (pathname === '/') return "5 urgent actions need your attention today"
  if (pathname === '/command-center') return "CTR anomaly detected — I can explain it"
  if (pathname === '/insights') return "I've ranked your insights by ROI impact"
  if (pathname === '/audience-intelligence') return "Overlap found — costing you $210/day"
  if (pathname === '/actions') return "1 rollback detected — want to retry?"
  if (pathname === '/integrations') return "GA4 connection would unlock 3 new insights"
  return "Ask Jocket AI anything"
}

// Responses mapping
const AI_RESPONSES: Record<string, Message> = {
  "Yes, guide me →": {
    id: 'res-1', role: 'ai', timestamp: new Date(),
    content: "Great. Here's your priority order for the next 30 minutes:\n\n1️⃣  Fix Creative Fatigue on Skincare ad\n    → Takes 5 mins. Deploy 4 new creatives.\n    → Stops $850/day bleed immediately.\n\n2️⃣  Fix the Landing Page CVR drop\n    → Alert your dev team about the mobile button.\n    → Pause bottom-of-funnel traffic in the meantime.\n\n3️⃣  Counter the PlantPower competitor offer\n    → Launch your 'Welcome Kit' bundle counter-offer.\n    → Pre-approved creative, no review needed.\n\nWant me to open the action for any of these?",
    chips: ["Open action 1", "Open action 2", "Open action 3"]
  },
  "Why is CTR dropping?": {
    id: 'res-2', role: 'ai', timestamp: new Date(),
    content: "Your blended CTR dropped from 1.73% to 1.51% — a -4.2%\ndecline week-over-week.\n\nThe main cause: your 'Broad — Women 25-55' Skincare ad set\nhas been running the same creative for 23 days. Frequency\nreached 4.8 — meaning the average person has seen your ad\nnearly 5 times. They've stopped engaging.\n\nThis is classic creative fatigue. The fix is already in\nyour Insights Feed — Deploy New Creative on that ad set.\n\nWant me to take you there now?",
    chips: ["Take me to the fix", "How bad is the impact?", "Got it, thanks"]
  },
  "Fix Skincare ROAS": {
    id: 'res-3', role: 'ai', timestamp: new Date(),
    content: "The Skincare Routine Prospecting campaign has a 2.4x ROAS\nagainst your 3.0x target. Here's what's dragging it down:\n\n• Creative fatigue reducing CTR → fewer purchases per dollar\n• Broad targeting hitting low-intent users (CPC: $28 vs $18 target)\n\nThe two fixes are:\n1. Deploy fresh creatives (in Insights Feed)\n2. Tighten the audience to purchaser lookalikes (in Audience Intelligence)\n\nWhich would you like to tackle first?",
    chips: ["Fix the creative", "Tighten the audience", "Do both"]
  },
  "Open action 1": {
    id: 'res-4', role: 'ai', timestamp: new Date(),
    content: "Navigating you to the Creative Fatigue insight now.\n\nOnce there:\n• Click 'Fix Creative →'\n• Review the 4 replacement creatives Jocket has queued\n• Confirm to deploy\n\nI'll wait here if you have questions during the process. ✓",
    chips: []
  },
  "Take me to the fix": {
    id: 'res-5', role: 'ai', timestamp: new Date(),
    content: "Navigating you to the Creative Fatigue insight now.\n\nOnce there:\n• Click 'Fix Creative →'\n• Review the 4 replacement creatives Jocket has queued\n• Confirm to deploy\n\nI'll wait here if you have questions during the process. ✓",
    chips: []
  }
}

const SCORE_EXPLANATIONS: Record<string, { userMsg: string; aiContent: string; chips: string[] }> = {
  'Campaign Efficiency': {
    userMsg: 'How is the Campaign Efficiency score calculated?',
    aiContent: "Your Campaign Efficiency score of 81 means your campaigns are running well overall — spend is productive and money isn't being wasted.\n\nWhat's keeping this score high:\n→ Your Vegan Protein campaign recovered strongly after last week's budget shift — back to delivering above its revenue target\n→ 87% of your budget is being spent efficiently with very little under-delivery or waste\n→ Coffee Subscriptions and Dog Kibble are both pacing ahead of their targets this week\n\nWhat's holding it back from 90+:\n→ Skincare Routine has been running the same creative for 23 days. People have stopped engaging — this single ad set is dragging the blended score down by roughly 6 points.\n\nWant me to show you the quickest way to fix that?",
    chips: ["Show me the fix", "Which campaign is dragging this?", "Got it, thanks"]
  },
  'Creative Variety': {
    userMsg: 'How is the Creative Variety score calculated?',
    aiContent: "Creative Variety (45 — Low) measures how many non-fatigued, unique creatives are actively in rotation.\n\nThe score dropped from 68 → 45 this week (−23 pts) because:\n\n• 3 ad sets are running the same creative for 20+ days\n• The Skincare Routine ad has hit a frequency of 4.8x — average user has seen it nearly 5 times\n• Only 2 of 7 active campaigns refreshed creative in the last 14 days\n\nA score below 50 is a warning sign. Low creative variety directly causes CTR to fall and CPAs to rise. This is your most urgent issue today.\n\nWant me to take you to the fix?",
    chips: ["Take me to the fix", "How much is this costing me?", "Got it, thanks"]
  },
  'Audience Reach': {
    userMsg: 'How is the Audience Reach score calculated?',
    aiContent: "Audience Reach (76 — Fair) estimates what % of your defined target audience is currently being served ads.\n\nThe score of 76 means roughly 76% of your reachable audience is being activated. The −3 pt drop this week is due to:\n\n• A bid ceiling hit on 'Premium Dog Kibble' — limiting impressions on that segment\n• Audience overlap between two ad sets causing mutual suppression (~$210/day wasted)\n\nThe remaining 24% unreached audience is headroom — but it needs a cleaner audience structure first.\n\nWant me to show you the overlap issue?",
    chips: ["Show me the overlap", "Fix the bid ceiling", "Got it, thanks"]
  },
  'Conversion Funnel': {
    userMsg: 'How is the Conversion Funnel score calculated?',
    aiContent: "Your Conversion Funnel score of 88 means the journey from ad click to purchase is working well — people are landing, browsing, and buying without major friction.\n\nWhat's making this score strong:\n→ Most landing pages are matching what the ad promised — visitors are finding what they expected, so very few leave immediately\n→ Once customers add something to cart, most follow through to purchase — checkout is running smoothly with no major drop-off points\n→ Natural Deodorant fully recovered this week after the mobile button fix — it had been quietly losing a large chunk of mobile visitors at checkout\n\nOne thing to watch:\n→ Vitamin C Serum's landing page is converting at roughly half the rate of your other campaigns. Not big enough to hurt the overall score yet, but worth investigating before you scale spend on it further.",
    chips: ["Investigate Vitamin C page", "What would push this to 95+?", "Got it, thanks"]
  },
  'Brand Sentiment': {
    userMsg: 'How is the Brand Sentiment score calculated?',
    aiContent: "Your Brand Sentiment score of 74 reflects how positively customers are talking and writing about Mamaearth across reviews, social media, and search this week.\n\nWhat's contributing positively:\n→ Onion Hair Oil is having a strong week — a viral reel drove a wave of 5-star reviews, with customers specifically praising visible hair fall reduction within 4 weeks\n→ Creator content on Instagram and YouTube is broadly favourable — UGC mentions are up 22% and most focus on visible, real-world results\n\nWhat's pulling it down:\n→ Vitamin C Serum reviews are increasingly mentioning texture issues — words like 'sticky', 'too thick for humid weather', and 'leaves residue' are showing up in nearly 1 in 5 new reviews this week\n→ Some YouTube reviewers noted the formula feels heavier than what was advertised — this creates a gap between expectation and actual experience\n\nThe +6 pt jump vs last week is almost entirely from the Onion Hair Oil viral moment.",
    chips: ["How do I push this to Strong?", "What can I do about the Vitamin C reviews?", "Got it, thanks"]
  },
  'Consumer Confidence': {
    userMsg: 'How is the Consumer Confidence score calculated?',
    aiContent: "Consumer Confidence (68 — Steady) measures how much trust customers place in Mamaearth's product claims — based on language patterns in reviews, Q&As, and social conversations.\n\nThe score of 68 reflects:\n• 18% of Vitamin C Serum reviews this week include words like 'sticky', 'irritating', or 'didn't work as claimed'\n• Baby Care and Onion ranges show high confidence — customers feel results match claims ✅\n• Sceptical language is up 9% week-on-week — mostly in the Vitamin C line\n\nThe −4 pt drop is a leading indicator. If complaints continue, it could affect repeat purchase rates within 2–3 weeks.\n\nWant me to surface the specific complaints?",
    chips: ["Show me the complaints", "How bad could this get?", "Got it, thanks"]
  },
  'Emerging Opportunity Score': {
    userMsg: 'How is the Emerging Opportunity Score calculated?',
    aiContent: "Your Emerging Opportunity Score of 81 means there are several real, untapped market gaps that Mamaearth is well-placed to enter — and no dominant brand is owning them yet.\n\nWhat's making this score strong right now:\n→ Tinted SPF for Indian skin tones is gaining serious traction — search interest has been rising steadily for 6 weeks and fewer than 3 brands are actively advertising against it. The window to enter early is still open.\n→ Gentle baby wash for sensitive skin is growing in conversation, but no brand has a clear, trusted voice in it. Mamaearth's existing baby care reputation gives you a natural, credible entry point.\n→ Onion + Biotin hair growth is emerging as a specific search cluster — customers are already looking for this combination by name, pointing toward a strong product extension opportunity.\n\nThese are rated Strong because they combine rising demand with low competition — the best moment to move is before larger competitors notice.",
    chips: ["Tell me more about tinted SPF", "How do I brief these to my team?", "Got it, thanks"]
  },
  'Competitive Pressure': {
    userMsg: 'How is the Competitive Pressure score calculated?',
    aiContent: "Competitive Pressure (63 — Steady) tracks how aggressively rival brands are competing for the same customers, search terms, and social territory as Mamaearth.\n\nHigher score = more pressure. What's driving the +11 pt jump this week:\n\n• Minimalist increased Meta ad spend ~30%, targeting 'Vitamin C serum' and 'skin brightening' — your core keywords ⚠️\n• Plum launched a 'toxin-free' campaign directly mirroring Mamaearth's brand language ⚠️\n• WOW Skin Science running heavy influencer activity on YouTube\n\nThis is the largest weekly jump of the 4 KPIs. Rising competitive pressure typically precedes a softening in branded search volume — worth monitoring over the next 2 weeks.",
    chips: ["What should I do about Minimalist?", "Show me the keyword overlap", "Got it, thanks"]
  },
}

export function AIAssistant() {
  const location = useLocation()
  const navigate = useNavigate()
  const { pendingPrompt, clearPendingPrompt } = useAIAssistant()
  const [isOpen, setIsOpen] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)
  const [showTooltip, setShowTooltip] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [inputVal, setInputVal] = useState('')
  const [isTyping, setIsTyping] = useState(false)

  const bottomRef = useRef<HTMLDivElement>(null)

  // Auto-scroll
  useEffect(() => {
    if (bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: 'smooth' })
    }
  }, [messages, isTyping])

  // Context resetting based on route
  useEffect(() => {
    if (isOpen && !isMinimized && messages.length <= 1) {
       setMessages([getContextMessage(location.pathname)])
    }
  }, [location.pathname, isOpen, isMinimized])

  // Handle score card clicks — open with explanation
  useEffect(() => {
    if (!pendingPrompt) return
    const explanation = SCORE_EXPLANATIONS[pendingPrompt]
    if (!explanation) return

    clearPendingPrompt()
    setIsOpen(true)
    setIsMinimized(false)
    setShowTooltip(false)

    const userMsg: Message = {
      id: `score-user-${Date.now()}`,
      role: 'user',
      content: explanation.userMsg,
      timestamp: new Date(),
    }
    const aiMsg: Message = {
      id: `score-ai-${Date.now() + 1}`,
      role: 'ai',
      content: explanation.aiContent,
      timestamp: new Date(),
      chips: explanation.chips,
    }
    setMessages([userMsg])
    setIsTyping(true)
    setTimeout(() => {
      setIsTyping(false)
      setMessages(prev => [...prev, aiMsg])
    }, 900)
  }, [pendingPrompt])

  // Proactive Nudge Tooltip logic
  useEffect(() => {
    if (!isOpen) {
      setShowTooltip(true)
      const t = setTimeout(() => setShowTooltip(false), 5000)
      return () => clearTimeout(t)
    }
  }, [location.pathname]) // re-trigger on navigation

  const handleOpen = () => {
    if (!isOpen) {
      setMessages([getContextMessage(location.pathname)])
    }
    setIsOpen(true)
    setIsMinimized(false)
    setShowTooltip(false)
  }

  const handleSend = (text: string) => {
    if (!text.trim()) return
    const userMsg: Message = { id: Date.now().toString(), role: 'user', content: text, timestamp: new Date() }
    
    // Check if it's a known chip that triggers routing
    if (text === 'Open action 1' || text === 'Take me to the fix') {
      setTimeout(() => navigate('/insights'), 800)
    }

    setMessages(prev => [...prev.map(m => ({...m, chips: []})), userMsg])
    setInputVal('')
    setIsTyping(true)

    // Simulate thinking delay
    setTimeout(() => {
      setIsTyping(false)
      const aiResponse = AI_RESPONSES[text] || {
        id: (Date.now() + 1).toString(),
        role: 'ai',
        content: "I'm a prototype assistant, but I understand you want to talk about that. Let me know if you need guided actions.",
        timestamp: new Date(),
        chips: []
      }
      setMessages(prev => [...prev, { ...aiResponse, timestamp: new Date() }])
    }, 800)
  }

  return (
    <>
      {/* Floating Trigger Button */}
      {!isOpen && (
        <div className="fixed bottom-[24px] right-[24px] z-[200]">
          {showTooltip && (
            <div className="absolute bottom-[calc(100%+8px)] right-0 bg-[#1A1C1E] text-white text-[12px] rounded-[8px] p-[8px_12px] max-w-[200px] shadow-[0_4px_12px_rgba(0,0,0,0.15)] animate-in fade-in slide-in-from-bottom-2 duration-200">
              {getTooltipText(location.pathname)}
              {/* Arrow */}
              <div className="absolute -bottom-[4px] right-[16px] w-[8px] h-[8px] bg-[#1A1C1E] rotate-45" />
            </div>
          )}
          <button
            onClick={handleOpen}
            className="group relative w-[52px] h-[52px] rounded-full bg-[#1A1C1E] shadow-[0_4px_16px_rgba(26,28,30,0.25)] flex items-center justify-center cursor-pointer transition-all duration-150 hover:scale-105 hover:shadow-[0_6px_20px_rgba(26,28,30,0.30)] active:scale-95 outline-none"
          >
            <Sparkles size={22} className="text-white" />
            <div className="absolute top-0 right-0 w-[10px] h-[10px] bg-[#25C16F] border-2 border-white rounded-full animate-[pulse_2s_infinite]" />
          </button>
        </div>
      )}

      {/* Main Panel */}
      {isOpen && (
        <div 
          className={cn(
            "fixed right-[24px] bg-white border border-[#E5E7EB] rounded-[16px] shadow-[0_8px_32px_rgba(0,0,0,0.14)] z-[199] transition-all duration-200 flex flex-col overflow-hidden animate-in slide-in-from-bottom-5 fade-in",
            isMinimized ? "bottom-[88px] w-[280px] h-[56px] cursor-pointer" : "bottom-[88px] w-[380px] h-[520px]"
          )}
        >
          {/* Header */}
          <div 
            onClick={() => isMinimized && setIsMinimized(false)}
            className="flex-shrink-0 h-[56px] bg-[#1A1C1E] px-[16px] flex items-center justify-between select-none"
          >
            <div className="flex items-center">
              <Sparkles size={16} className="text-white mr-[8px]" />
              <span className="text-[14px] font-[600] text-white">Jocket AI</span>
              <div className="flex items-center ml-[8px]">
                <span className="w-[6px] h-[6px] rounded-full bg-[#25C16F]" />
                <span className="text-[#A0A8B0] text-[11px] ml-[4px]">Online</span>
              </div>
            </div>
            {!isMinimized ? (
              <div className="flex items-center gap-[12px]">
                <button onClick={(e) => { e.stopPropagation(); setIsMinimized(true) }} className="text-[#9AA0A6] hover:text-white outline-none">
                  <Minus size={18} />
                </button>
                <button onClick={(e) => { e.stopPropagation(); setIsOpen(false) }} className="text-[#9AA0A6] hover:text-white outline-none">
                  <X size={18} />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-[12px]">
                <button onClick={(e) => { e.stopPropagation(); setIsOpen(false) }} className="text-[#9AA0A6] hover:text-white outline-none">
                  <X size={18} />
                </button>
              </div>
            )}
          </div>

          {!isMinimized && (
            <>
              {/* Messages Area */}
              <div className="flex-1 overflow-y-auto bg-[#F8F9FB] p-[16px] scroll-smooth">
                {messages.map((msg) => (
                  <div key={msg.id} className={cn("mb-[8px] flex flex-col", msg.role === 'ai' ? "items-start" : "items-end")}>
                    <div className="flex items-end">
                      {msg.role === 'ai' && (
                        <div className="w-[24px] h-[24px] rounded-full bg-[#1A1C1E] flex items-center justify-center flex-shrink-0 mr-[8px] mb-[4px]">
                          <Sparkles size={12} className="text-white" />
                        </div>
                      )}
                      <div 
                        className={cn(
                          "p-[10px_14px] text-[13px] leading-[1.6] max-w-[85%] whitespace-pre-wrap",
                          msg.role === 'ai' ? "bg-white border border-[#E5E7EB] text-[#1A1C1E] rounded-[12px_12px_12px_4px]" : "bg-[#1A1C1E] text-white rounded-[12px_12px_4px_12px]"
                        )}
                      >
                        {msg.content}
                      </div>
                    </div>
                    {/* Time */}
                    <div className={cn("text-[10px] text-[#9AA0A6] mt-[2px]", msg.role === 'ai' ? "ml-[32px]" : "")}>
                      {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </div>
                    {/* Chips */}
                    {msg.role === 'ai' && msg.chips && msg.chips.length > 0 && (
                      <div className="flex flex-wrap gap-[4px] mt-[6px] ml-[32px]">
                        {msg.chips.map(chip => (
                          <button
                            key={chip}
                            onClick={() => handleSend(chip)}
                            className="bg-[#F0F2F5] text-[#52575C] border border-[#E5E7EB] text-[12px] font-[500] rounded-full p-[5px_12px] hover:bg-[#E8F5EE] hover:text-[#25C16F] hover:border-[#A7DFC0] transition-colors outline-none text-left"
                          >
                            {chip}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ))}

                {isTyping && (
                  <div className="mb-[8px] flex flex-col items-start">
                    <div className="flex items-end">
                      <div className="w-[24px] h-[24px] rounded-full bg-[#1A1C1E] flex items-center justify-center flex-shrink-0 mr-[8px] mb-[4px]">
                        <Sparkles size={12} className="text-white" />
                      </div>
                      <div className="p-[14px_16px] bg-white border border-[#E5E7EB] rounded-[12px_12px_12px_4px] flex items-center gap-[4px]">
                        <div className="w-[6px] h-[6px] rounded-full bg-[#9AA0A6] animate-[bounce_1.2s_infinite]" />
                        <div className="w-[6px] h-[6px] rounded-full bg-[#9AA0A6] animate-[bounce_1.2s_infinite_0.2s]" />
                        <div className="w-[6px] h-[6px] rounded-full bg-[#9AA0A6] animate-[bounce_1.2s_infinite_0.4s]" />
                      </div>
                    </div>
                  </div>
                )}
                <div ref={bottomRef} />
              </div>

              {/* Input Area */}
              <div className="h-[64px] border-t border-[#E5E7EB] bg-white rounded-[0_0_16px_16px] p-[12px_16px] flex items-center gap-[8px]">
                <input
                  type="text"
                  value={inputVal}
                  onChange={e => setInputVal(e.target.value)}
                  onKeyDown={e => { if (e.key === 'Enter') handleSend(inputVal) }}
                  placeholder="Ask Jocket anything..."
                  className="flex-1 h-[36px] bg-[#F8F9FB] border border-[#E5E7EB] rounded-full px-[14px] text-[13px] text-[#1A1C1E] focus:outline-none focus:border-[#25C16F] focus:ring-2 focus:ring-[rgba(37,193,111,0.15)] transition-all"
                />
                <button
                  onClick={() => handleSend(inputVal)}
                  disabled={!inputVal.trim()}
                  className="w-[32px] h-[32px] rounded-full flex items-center justify-center transition-colors outline-none disabled:bg-[#E5E7EB] disabled:cursor-not-allowed bg-[#25C16F] hover:bg-[#1A9E58]"
                >
                  <Send size={14} className={cn(inputVal.trim() ? "text-white ml-[2px]" : "text-[#9AA0A6] ml-[2px]")} />
                </button>
              </div>
            </>
          )}
        </div>
      )}
    </>
  )
}
