import React, { createContext, useContext, useState } from 'react'

interface AIAssistantContextType {
  pendingPrompt: string | null
  openWithMessage: (prompt: string) => void
  clearPendingPrompt: () => void
}

const AIAssistantContext = createContext<AIAssistantContextType | undefined>(undefined)

export function AIAssistantProvider({ children }: { children: React.ReactNode }) {
  const [pendingPrompt, setPendingPrompt] = useState<string | null>(null)

  return (
    <AIAssistantContext.Provider value={{
      pendingPrompt,
      openWithMessage: (prompt) => setPendingPrompt(prompt),
      clearPendingPrompt: () => setPendingPrompt(null),
    }}>
      {children}
    </AIAssistantContext.Provider>
  )
}

export function useAIAssistant() {
  const context = useContext(AIAssistantContext)
  if (context === undefined) {
    throw new Error('useAIAssistant must be used within an AIAssistantProvider')
  }
  return context
}
