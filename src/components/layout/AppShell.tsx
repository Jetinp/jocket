import React, { useState } from 'react'
import { Sidebar } from './Sidebar'
import { TopBar } from './TopBar'
import { AIAssistant } from '@/components/ai/AIAssistant'

export function AppShell({ children }: { children: React.ReactNode }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)

  return (
    <div className="flex min-h-screen relative overflow-hidden bg-[var(--fw-bg-page)]">
      {/* Mobile Overlay */}
      {mobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden animate-in fade-in" 
          onClick={() => setMobileMenuOpen(false)}
        />
      )}
      
      <Sidebar 
        mobileMenuOpen={mobileMenuOpen} 
        onCloseMobile={() => setMobileMenuOpen(false)} 
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
      />
      
      <div className={`flex-1 min-h-screen transition-all duration-300 relative z-10 flex flex-col w-full ${sidebarCollapsed ? 'md:ml-[56px]' : 'md:ml-[224px]'}`}>
        <TopBar onToggleMobileMenu={() => setMobileMenuOpen(!mobileMenuOpen)} />
        <main className="w-full max-w-[1440px] px-[16px] md:px-[24px] pb-[32px] mx-auto overflow-x-hidden">
          {children}
        </main>
        <AIAssistant />
      </div>
    </div>
  )
}
