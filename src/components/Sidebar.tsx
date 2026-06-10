'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useNotifications } from '@/context/NotificationContext'
import { motion } from 'framer-motion'

export default function Sidebar() {
  const pathname = usePathname()
  const { unreadCount } = useNotifications()
  const [isOpen, setIsOpen] = useState(false)

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/'
    return pathname.startsWith(href)
  }

  const navItems = [
    { label: 'Dashboard', href: '/', icon: 'grid_view' },
    { label: 'Courses', href: '/courses', icon: 'auto_stories' },
    { label: 'Progress', href: '/progress', icon: 'trending_up' },
    { label: 'Awards', href: '/awards', icon: 'emoji_events' },
  ]

  const workspaceItems = [
    { label: 'Settings', href: '/settings', icon: 'settings' },
    { label: 'Updates', href: '/notifications', icon: 'notifications', badge: unreadCount },
  ]

  return (
    <>
      {/* Mobile Top Bar */}
      <div className="flex md:hidden fixed top-0 left-0 w-full h-16 bg-background/90 backdrop-blur-md border-b border-outline items-center justify-between px-4 z-50">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded border border-outline overflow-hidden">
            <img
              alt="User profile photo"
              className="w-full h-full object-cover grayscale contrast-125"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCUkj5Q1HBPvoAxVcX-c7ZyukYfquUusfMh9F6K_fJKwQUSKYwyCD-RyGJhSkD8t3qMtf7UhQDFc66lLQzwecDbpF2qVPe88kFmOuKHwux_hGqLPunQjIttjfgP_G0qomdmAXwp8MQ18YJ_1tQx_xvJtVk22VHdikK9m8rI6AdIojuEc9m-_ZAFc_1SnUPUBdYxFtK_k_Bs0qGAO81Jqh2Oz02KJ3zgKliBZ-o2SPbsipsS1qwP8s7RNAeVKggfa8qi4Ud7rUVysZ4"
            />
          </div>
          <div className="flex flex-col">
            <h1 className="font-display-lg text-sm font-bold text-on-surface tracking-tight leading-none">
              LearnFlow
            </h1>
            <span className="font-label-sm text-[8px] text-on-surface-variant tracking-wide uppercase mt-0.5">
              Premium
            </span>
          </div>
        </div>
        <button
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
          className="p-2 text-on-surface hover:text-white transition-colors focus:outline-none"
        >
          <span className="material-symbols-outlined text-[24px]">
            {isOpen ? 'close' : 'menu'}
          </span>
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="md:hidden fixed inset-0 top-16 bg-background/95 backdrop-blur-md z-40 flex flex-col p-6 gap-6 overflow-y-auto animate-fade-in">
          <div className="flex flex-col gap-2">
            {navItems.map((item) => {
              const active = isActive(item.href)
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`
                    relative flex items-center gap-4 px-4 py-3 rounded-lg border transition-all
                    ${active
                      ? 'border-outline text-on-surface'
                      : 'border-transparent text-on-surface-variant hover:text-on-surface'
                    }
                  `}
                >
                  {active && (
                    <motion.div
                      layoutId="mobile-nav-highlight"
                      className="absolute inset-0 bg-surface-container-high rounded-lg -z-10 border border-outline shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)]"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className={`material-symbols-outlined text-[22px] ${active ? 'text-primary' : ''}`}>
                    {item.icon}
                  </span>
                  <span className="font-label-md text-base">{item.label}</span>
                </Link>
              )
            })}
          </div>

          <div className="h-px bg-outline/50 my-1" />

          <div className="flex flex-col gap-2">
            {workspaceItems.map((item) => {
              const active = isActive(item.href)
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`
                    relative flex items-center justify-between px-4 py-3 rounded-lg border transition-all
                    ${active
                      ? 'border-outline text-on-surface'
                      : 'border-transparent text-on-surface-variant hover:text-on-surface'
                    }
                  `}
                >
                  {active && (
                    <motion.div
                      layoutId="mobile-workspace-highlight"
                      className="absolute inset-0 bg-surface-container-high rounded-lg -z-10 border border-outline shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)]"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <div className="flex items-center gap-4">
                    <span className={`material-symbols-outlined text-[22px] ${active ? 'text-primary' : ''}`}>
                      {item.icon}
                    </span>
                    <span className="font-label-md text-base">{item.label}</span>
                  </div>
                  {item.badge !== undefined && item.badge > 0 && (
                    <span className="bg-primary/20 text-primary text-xs px-2 py-0.5 rounded-full font-bold border border-primary/20">
                      {item.badge}
                    </span>
                  )}
                </Link>
              )
            })}
          </div>

          <div className="mt-auto flex flex-col gap-4">
            <div className="p-4 rounded border border-outline bg-surface-container relative overflow-hidden">
              <p className="text-xs text-on-surface-variant mb-3 leading-relaxed">
                Unlock advanced AI coaching and unlimited projects.
              </p>
              <button className="w-full py-2 bg-on-surface text-background rounded font-label-md text-xs font-semibold hover:bg-white transition-colors">
                Upgrade to Pro
              </button>
            </div>
            <button className="flex items-center gap-4 px-4 py-3 text-on-surface-variant hover:text-on-surface transition-colors rounded">
              <span className="material-symbols-outlined text-[20px]">logout</span>
              <span className="font-label-md text-base">Log Out</span>
            </button>
          </div>
        </div>
      )}

      {/* Desktop/Tablet Sidebar Nav */}
      <nav className="hidden md:flex fixed top-0 left-0 w-20 lg:w-64 h-screen bg-background border-r border-outline flex-col py-8 z-55 transition-all">
        {/* Header */}
        <div className="flex px-6 mb-8 items-center gap-3 justify-center lg:justify-start">
          <div className="w-8 h-8 rounded border border-outline shrink-0 overflow-hidden">
            <img
              alt="User profile photo"
              className="w-full h-full object-cover grayscale contrast-125"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCUkj5Q1HBPvoAxVcX-c7ZyukYfquUusfMh9F6K_fJKwQUSKYwyCD-RyGJhSkD8t3qMtf7UhQDFc66lLQzwecDbpF2qVPe88kFmOuKHwux_hGqLPunQjIttjfgP_G0qomdmAXwp8MQ18YJ_1tQx_xvJtVk22VHdikK9m8rI6AdIojuEc9m-_ZAFc_1SnUPUBdYxFtK_k_Bs0qGAO81Jqh2Oz02KJ3zgKliBZ-o2SPbsipsS1qwP8s7RNAeVKggfa8qi4Ud7rUVysZ4"
            />
          </div>
          <div className="hidden lg:block">
            <h1 className="font-display-lg text-base font-bold text-on-surface tracking-tight leading-none">
              LearnFlow
            </h1>
            <p className="font-label-sm text-[10px] text-on-surface-variant mt-1 tracking-wide uppercase">
              Premium
            </p>
          </div>
        </div>

        {/* Navigation Links */}
        <div className="flex-1 flex flex-col gap-1 px-4 overflow-y-auto justify-start w-full">
          {navItems.map((item) => {
            const active = isActive(item.href)
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-label={item.label}
                className={`
                  relative nav-item flex items-center gap-3 px-3 py-2 rounded-lg transition-all justify-center lg:justify-start min-h-[44px] w-full
                  ${active
                    ? 'active border border-outline text-on-surface shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)]'
                    : 'border border-transparent text-on-surface-variant hover:text-on-surface hover:bg-surface-container/50 hover:backdrop-blur-sm'
                  }
                `}
              >
                {active && (
                  <motion.div
                    layoutId="desktop-nav-highlight"
                    className="absolute inset-0 bg-surface-container-high border border-outline rounded-lg -z-10 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)]"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span className={`material-symbols-outlined text-[20px] ${active ? 'text-primary' : ''}`}>
                  {item.icon}
                </span>
                <span className={`font-label-md text-sm ${active ? 'font-medium' : ''} hidden lg:block`}>
                  {item.label}
                </span>
              </Link>
            )
          })}

          {/* Divider */}
          <div className="mt-6 mb-2 px-3">
            <p className="text-[10px] uppercase tracking-[0.2em] text-on-surface-variant font-semibold opacity-60 hidden lg:block">
              Workspace
            </p>
            <hr className="lg:hidden border-outline my-2" />
          </div>

          {workspaceItems.map((item) => {
            const active = isActive(item.href)
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-label={item.label}
                className={`
                  relative nav-item flex items-center justify-between px-3 py-2 rounded-lg transition-all lg:justify-between min-h-[44px] w-full
                  ${active
                    ? 'active border border-outline text-on-surface shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)]'
                    : 'border border-transparent text-on-surface-variant hover:text-on-surface hover:bg-surface-container/50 hover:backdrop-blur-sm'
                  }
                `}
              >
                {active && (
                  <motion.div
                    layoutId="desktop-workspace-highlight"
                    className="absolute inset-0 bg-surface-container-high border border-outline rounded-lg -z-10 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)]"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <div className="flex items-center gap-3 justify-center lg:justify-start">
                  <span className={`material-symbols-outlined text-[20px] ${active ? 'text-primary' : ''}`}>
                    {item.icon}
                  </span>
                  <span className={`font-label-md text-sm ${active ? 'font-medium' : ''} hidden lg:block`}>
                    {item.label}
                  </span>
                </div>
                {item.badge !== undefined && item.badge > 0 && (
                  <span className="bg-primary/20 text-primary text-[10px] px-1.5 py-0.5 rounded-full font-bold border border-primary/20 hidden lg:block">
                    {item.badge}
                  </span>
                )}
              </Link>
            )
          })}
        </div>

        {/* CTA & Footer */}
        <div className="flex px-4 mt-auto flex-col gap-4">
          <div className="hidden lg:block p-4 rounded border border-outline bg-surface-container relative overflow-hidden group">
            <p className="text-xs text-on-surface-variant mb-3 relative z-10 leading-relaxed">
              Unlock advanced AI coaching and unlimited projects.
            </p>
            <button
              id="upgrade-pro-btn"
              className="w-full py-1.5 bg-on-surface text-background rounded font-label-md text-xs font-semibold hover:bg-white transition-colors focus:ring-2 focus:ring-primary focus:outline-none relative z-10 min-h-[44px]"
            >
              Upgrade to Pro
            </button>
          </div>
          <button
            aria-label="Log Out"
            className="flex items-center gap-3 px-3 py-2 text-on-surface-variant hover:text-on-surface transition-colors rounded justify-center lg:justify-start min-h-[44px] w-full"
          >
            <span className="material-symbols-outlined text-[18px]">logout</span>
            <span className="font-label-md text-sm hidden lg:block">Log Out</span>
          </button>
        </div>
      </nav>
    </>
  )
}
