import React from 'react'
import { createPortal } from 'react-dom'
import { Plug } from 'lucide-react'

interface DisconnectModalProps {
  isOpen: boolean
  integrationName: string
  onClose: () => void
  onConfirm: () => void
}

export function DisconnectModal({ isOpen, integrationName, onClose, onConfirm }: DisconnectModalProps) {
  if (!isOpen) return null

  return createPortal(
    <div className="fixed inset-0 z-[10000] flex items-center justify-center p-[20px]">
      <div 
        className="absolute inset-0 bg-black/30 backdrop-blur-[1px] transition-opacity animate-in fade-in duration-200" 
        onClick={onClose} 
      />

      <div className="relative w-full max-w-[400px] bg-white rounded-[12px] p-[28px] shadow-[0_8px_32px_rgba(0,0,0,0.15)] animate-in fade-in zoom-in-95 duration-200 flex flex-col items-center text-center">
        <div className="text-[#1A1C1E] mb-[12px]">
          <span className="text-[40px] leading-none select-none">🔌</span>
        </div>
        
        <h2 className="text-[16px] font-[600] text-[#1A1C1E]">
          Disconnect {integrationName}?
        </h2>
        
        <p className="text-[13px] text-[#52575C] leading-[1.6] mt-[8px] mb-[24px]">
          This will stop all data syncing from {integrationName}. Your historical data will be preserved. You can reconnect at any time.
        </p>

        <div className="w-full flex flex-col gap-[12px]">
          <button 
            onClick={onConfirm}
            className="w-full h-[40px] flex items-center justify-center bg-[#E2453C] hover:bg-[#C0392B] text-white rounded-[8px] text-[13px] font-[600] transition-colors outline-none focus-visible:ring-2 focus-visible:ring-offset-1 focus-visible:ring-[#E2453C]"
          >
            Yes, Disconnect
          </button>
          
          <button 
            onClick={onClose}
            className="w-full h-[40px] flex items-center justify-center bg-white hover:bg-[#F5F7FA] border border-[#E5E7EB] text-[#52575C] rounded-[8px] text-[13px] font-[600] transition-colors outline-none focus-visible:ring-2 focus-visible:ring-offset-1 focus-visible:ring-[#E5E7EB]"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>,
    document.body
  )
}
