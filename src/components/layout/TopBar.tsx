import React, { useState } from 'react'
import { ChevronDown, Search, X, LogOut, Settings, User, Menu } from 'lucide-react'
import { cn } from '@/lib/utils'

export function TopBar({ onToggleMobileMenu }: { onToggleMobileMenu?: () => void }) {
  const [showProfile, setShowProfile] = useState(false)

  return (
    <>
      <header 
        className="h-[56px] flex items-center justify-between px-[16px] md:px-[24px] sticky top-0 z-30 transition-all duration-300 w-full bg-[var(--fw-bg-surface)] border-b border-[var(--fw-border)]"
      >
        {/* Mobile Hamburger */}
        <div className="flex md:hidden items-center">
          <button 
            onClick={onToggleMobileMenu}
            className="p-[6px] text-[var(--fw-text-muted)] hover:bg-[var(--fw-bg-hover)] rounded-[6px]"
          >
            <Menu size={20} />
          </button>
        </div>
        {/* Empty left spacer since search is center */}
        <div className="flex-1 hidden md:block" />

        {/* Center: Brand Name */}
        <div className="flex-[2] max-w-xl flex justify-center items-center relative">
          <span className="text-[15px] font-[600] text-[var(--fw-text-primary)] tracking-tight">
            Mamaearth
          </span>
        </div>

        {/* Right: Profile */}
        <div className="flex-1 flex items-center justify-end relative">
          <button 
            onClick={() => setShowProfile(!showProfile)}
            className="flex items-center gap-[10px] p-[6px_10px] rounded-[6px] hover:bg-[var(--fw-bg-hover)] transition-colors group outline-none focus-visible:ring-2 focus-visible:ring-[var(--fw-green)]"
          >
            <div className="w-[28px] h-[28px] rounded-full bg-[var(--fw-green)] flex items-center justify-center text-white text-[12px] font-[600]">
              J
            </div>
            <div className="hidden md:flex flex-col text-left">
              <span className="text-[13px] font-[500] text-[var(--fw-text-primary)] leading-tight">Jetin</span>
              <span className="text-[11px] text-[var(--fw-text-muted)] leading-tight">Brand Intel</span>
            </div>
            <ChevronDown size={14} className={cn("text-[var(--fw-text-muted)] transition-transform chevron", showProfile && "rotate-180")} />
          </button>

          {/* Profile Dropdown Menu */}
          {showProfile && (
            <div className="absolute top-[calc(100%+8px)] right-0 w-[240px] bg-[var(--fw-bg-surface)] rounded-[8px] border border-[var(--fw-border)] shadow-[var(--fw-shadow-md)] p-[8px] z-50 origin-top-right animate-in fade-in zoom-in-95 duration-150">
              <div className="p-[8px_12px] border-b border-[var(--fw-border)] mb-[8px]">
                <p className="text-[14px] font-[600] text-[var(--fw-text-primary)]">Jetin</p>
                <p className="text-[12px] text-[var(--fw-text-muted)] mt-0.5">jetin@jocket.ai</p>
              </div>
              
              <button className="w-full flex items-center gap-2 px-[12px] py-[8px] rounded-[6px] hover:bg-[var(--fw-bg-hover)] transition-colors text-[13px] text-[var(--fw-text-secondary)] hover:text-[var(--fw-text-primary)]">
                <User size={14} /> My Account
              </button>
              <button className="w-full flex items-center gap-2 px-[12px] py-[8px] rounded-[6px] hover:bg-[var(--fw-bg-hover)] transition-colors text-[13px] text-[var(--fw-text-secondary)] hover:text-[var(--fw-text-primary)]">
                <Settings size={14} /> Workspace Settings
              </button>
              <div className="my-[4px] border-t border-[var(--fw-border)]"></div>
              <button className="w-full flex items-center gap-2 px-[12px] py-[8px] rounded-[6px] hover:bg-[var(--fw-red-bg)] transition-colors text-[13px] font-[500] text-[var(--fw-red)]">
                <LogOut size={14} /> Sign out
              </button>
            </div>
          )}
        </div>
      </header>
    </>
  )
}
