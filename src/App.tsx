import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AppShell } from '@/components/layout/AppShell'
import { MorningBrief } from '@/pages/MorningBrief'
import { CommandCenter } from '@/pages/CommandCenter'
import { Onboarding } from '@/pages/Onboarding'
import { InsightsFeed } from '@/pages/InsightsFeed'
import { ActionLog } from '@/pages/ActionLog'
import { Integrations } from '@/pages/Integrations'
import { AudienceIntelligence } from '@/pages/AudienceIntelligence'
import { ConsumerIntel } from '@/pages/ConsumerIntel'
import { TooltipProvider } from '@/components/ui/tooltip'

function App() {
  return (
    <TooltipProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/onboarding" element={<Onboarding />} />
        <Route
          path="/*"
          element={
            <AppShell>
              <Routes>
                <Route path="/" element={<MorningBrief />} />
                <Route path="/command-center" element={<CommandCenter />} />
                <Route path="/insights" element={<InsightsFeed />} />
                <Route path="/audience-intelligence" element={<AudienceIntelligence />} />
                <Route path="/consumer-intel" element={<ConsumerIntel />} />
                <Route path="/actions" element={<ActionLog />} />
                <Route path="/integrations" element={<Integrations />} />
              </Routes>
            </AppShell>
          }
        />
      </Routes>
    </BrowserRouter>
    </TooltipProvider>
  )
}

export default App
