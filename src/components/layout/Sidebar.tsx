import React, { useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import {
  LayoutDashboard,
  Newspaper,
  Zap,
  MousePointerClick,
  Palette,
  ShieldCheck,
  Target,
  ChevronLeft,
  ChevronRight,
  Database,
  Users,
  BrainCircuit,
} from 'lucide-react'
import { cn } from '@/lib/utils'

interface NavItem {
  label: string
  path: string
  icon: React.ReactNode
  disabled?: boolean
  badge?: string
}

const navItems: NavItem[] = [
  { label: 'Morning Brief', path: '/', icon: <Newspaper size={18} /> },
  { label: 'Command Center', path: '/command-center', icon: <LayoutDashboard size={18} /> },
  { label: 'Insights', path: '/insights', icon: <Zap size={18} /> },
  { label: 'Audience Intelligence', path: '/audience-intelligence', icon: <Users size={18} /> },
  { label: 'Consumer Intel', path: '/consumer-intel', icon: <BrainCircuit size={18} /> },
  { label: 'Action Log', path: '/actions', icon: <MousePointerClick size={18} /> },
  { label: 'Data Sources', path: '/integrations', icon: <Database size={18} /> },
]

export function Sidebar({ mobileMenuOpen = false, onCloseMobile, collapsed = false, onToggleCollapse }: { mobileMenuOpen?: boolean, onCloseMobile?: () => void, collapsed?: boolean, onToggleCollapse?: () => void }) {
  const location = useLocation()

  return (
    <aside
      className={cn(
        'fixed left-0 top-0 bottom-0 z-50 flex flex-col bg-[var(--fw-bg-surface)] border-r border-[var(--fw-border)] transition-all duration-300 transform',
        collapsed ? 'w-[56px]' : 'w-[224px]',
        mobileMenuOpen ? 'translate-x-0 shadow-2xl md:shadow-none' : '-translate-x-full md:translate-x-0'
      )}
    >
      {/* Logo Area */}
      <div className="flex items-center h-[56px] px-[16px] border-b border-[var(--fw-border)]">
        <div className="flex items-center gap-[10px] overflow-hidden">
          <div className="flex-shrink-0 w-[28px] h-[28px] rounded-[6px] bg-[var(--fw-green)] text-white flex items-center justify-center font-bold text-[14px]">
            J
          </div>
          {!collapsed && (
             <span className="text-[15px] font-[600] text-[var(--fw-text-primary)] whitespace-nowrap leading-none mt-0.5">
               Jocket
             </span>
          )}
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto w-full flex flex-col pb-4">
        {!collapsed && (
          <div className="text-[10px] font-[600] uppercase tracking-[0.08em] text-[var(--fw-text-muted)] pt-[16px] pr-[16px] pb-[4px] pl-[16px]">
            MAIN
          </div>
        )}
        {collapsed && <div className="h-[20px]" />}
        
        {navItems.map((item) => {
          const isActive = location.pathname === item.path || (item.path === '/' && location.pathname === '')
          return (
            <div key={item.path} className="relative group">
              {/* Absolute active left border */}
              {!item.disabled && isActive && (
                <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-[var(--fw-green)]" />
              )}
              
              <NavLink
                to={item.disabled ? '#' : item.path}
                end={item.path === '/'}
                onClick={(e) => {
                  if (item.disabled) e.preventDefault()
                  else if (onCloseMobile) onCloseMobile()
                }}
                className={cn(
                  'flex items-center gap-[10px] h-[36px] px-[12px] rounded-[6px] m-[1px_8px] text-[14px] transition-colors nav-item outline-none focus-visible:ring-2 focus-visible:ring-[var(--fw-green)]',
                  collapsed ? 'justify-center px-0' : '',
                  item.disabled ? 'cursor-not-allowed opacity-60' : '',
                  !item.disabled && isActive 
                    ? 'bg-[var(--fw-bg-selected)] text-[var(--fw-green-dark)] font-[600]' 
                    : 'text-[var(--fw-text-secondary)] hover:bg-[var(--fw-bg-hover)] hover:text-[var(--fw-text-primary)]'
                )}
              >
                <span className={cn(
                  "flex-shrink-0 transition-colors",
                  isActive && !item.disabled ? "text-[var(--fw-green)]" : "text-[var(--fw-text-muted)] group-hover:text-[var(--fw-text-secondary)]"
                )}>
                  {item.icon}
                </span>

                {!collapsed && (
                  <>
                    <span className="truncate">{item.label}</span>
                    {item.badge && (
                      <span 
                        className="ml-auto"
                        style={{ background: 'var(--fw-bg-hover)', color: 'var(--fw-text-muted)', fontSize: '10px', borderRadius: '9999px', padding: '1px 6px', fontWeight: 600 }}
                      >
                        {item.badge}
                      </span>
                    )}
                  </>
                )}
                
                {/* Tooltip for collapsed state */}
                {collapsed && (
                  <div className="absolute left-[calc(100%+8px)] px-[8px] py-[4px] rounded-[4px] bg-[var(--fw-text-primary)] text-white text-[11px] font-[500] whitespace-nowrap opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-150 pointer-events-none z-50">
                    {item.label}
                  </div>
                )}
              </NavLink>
            </div>
          )
        })}
      </nav>

      {/* Collapse Button */}
      <div className="border-t border-[var(--fw-border)]">
        <button
          onClick={onToggleCollapse}
          className="w-full flex items-center justify-center gap-2 h-[48px] text-[12px] text-[var(--fw-text-muted)] hover:text-[var(--fw-text-secondary)] hover:bg-[var(--fw-bg-hover)] transition-colors outline-none focus-visible:bg-[var(--fw-bg-hover)]"
        >
          {collapsed ? <ChevronRight size={14} /> : <><ChevronLeft size={14} /> <span className="font-medium">Collapse</span></>}
        </button>
      </div>
    </aside>
  )
}
