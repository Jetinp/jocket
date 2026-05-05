import React, { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { RefreshCw, CheckCircle2 } from 'lucide-react'
import { cn } from '@/lib/utils'

interface SyncToastProps {
  isOpen: boolean
  integrationName: string
  isSuccess: boolean
  onClose: () => void
}

export function SyncToast({ isOpen, integrationName, isSuccess, onClose }: SyncToastProps) {
  const [isFadingOut, setIsFadingOut] = useState(false)

  useEffect(() => {
    if (isOpen) {
      setIsFadingOut(false)
      
      // The toast stays open for 3s. So we trigger fade out at 2.7s
      const timer = setTimeout(() => {
        setIsFadingOut(true)
      }, 2700)

      const closeTimer = setTimeout(() => {
        onClose()
      }, 3000)

      return () => {
        clearTimeout(timer)
        clearTimeout(closeTimer)
      }
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  return createPortal(
    <div 
      className={cn(
        "fixed top-[16px] right-[16px] z-[9999] w-[280px] bg-[#1A1C1E] text-white text-[13px] rounded-[8px] p-[12px_16px] shadow-[0_4px_12px_rgba(0,0,0,0.15)] flex items-center gap-[10px]",
        isFadingOut ? "animate-out fade-out slide-out-to-top-2 duration-300" : "animate-in fade-in slide-in-from-top-2 duration-300"
      )}
    >
      {isSuccess ? (
        <CheckCircle2 size={16} className="text-[#25C16F] flex-shrink-0" />
      ) : (
        <RefreshCw size={16} className="text-white animate-spin flex-shrink-0" />
      )}
      
      <span className="font-[500] truncate">
        {isSuccess 
          ? `✓ ${integrationName} synced successfully`
          : `Syncing ${integrationName}...`}
      </span>
    </div>,
    document.body
  )
}
