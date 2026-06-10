'use client'

import { motion, AnimatePresence } from 'framer-motion'
import {
  Bell,
  CheckCircle2,
  Trash2,
  Trophy,
  Flame,
  BookOpen,
  Sparkles,
  AlertCircle,
  Inbox,
} from 'lucide-react'
import { useState } from 'react'
import { useNotifications } from '@/context/NotificationContext'

type NotifType = 'all' | 'unread' | 'streak' | 'ai' | 'award' | 'course' | 'system'

const categoryTabs = [
  { id: 'all', label: 'All Alerts', icon: Bell },
  { id: 'unread', label: 'Unread', icon: CheckCircle2 },
  { id: 'streak', label: 'Streaks', icon: Flame },
  { id: 'ai', label: 'AI Insights', icon: Sparkles },
  { id: 'award', label: 'Awards', icon: Trophy },
  { id: 'course', label: 'Courses', icon: BookOpen },
]

export default function NotificationsPage() {
  const {
    notifications,
    markAllRead,
    toggleRead,
    deleteNotification,
    clearAll,
  } = useNotifications()
  const [activeTab, setActiveTab] = useState<NotifType>('all')

  const filteredNotifications = notifications.filter((n) => {
    if (activeTab === 'all') return true
    if (activeTab === 'unread') return !n.read
    return n.type === activeTab
  })


  const getIcon = (type: string) => {
    switch (type) {
      case 'streak':
        return <Flame className="text-orange-400 shrink-0" size={18} />
      case 'ai':
        return <Sparkles className="text-tertiary-light shrink-0" size={18} />
      case 'award':
        return <Trophy className="text-amber-400 shrink-0" size={18} />
      case 'course':
        return <BookOpen className="text-primary-light shrink-0" size={18} />
      case 'system':
      default:
        return <AlertCircle className="text-secondary-light shrink-0" size={18} />
    }
  };

  const getGlowColor = (type: string) => {
    switch (type) {
      case 'streak':
        return 'shadow-[0_0_15px_rgba(251,146,60,0.15)] border-orange-500/20'
      case 'ai':
        return 'shadow-[0_0_15px_rgba(6,182,212,0.15)] border-tertiary/20'
      case 'award':
        return 'shadow-[0_0_15px_rgba(245,158,11,0.15)] border-amber-500/20'
      case 'course':
        return 'shadow-[0_0_15px_rgba(139,92,246,0.15)] border-primary/20'
      default:
        return 'shadow-[0_0_15px_rgba(59,130,246,0.15)] border-secondary/20'
    }
  }

  return (
    <div className="p-4 md:p-8 max-w-[1200px] mx-auto pb-24 md:pb-8">
      {/* Header */}
      <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <h1 className="font-geist text-2xl font-bold tracking-tight text-on-surface flex items-center gap-2">
            <Bell size={24} className="text-primary-light animate-pulse" />
            Notifications
          </h1>
          <p className="text-sm text-on-surface-variant font-inter mt-1">
            Keep track of your study activities and dashboard updates
          </p>
        </div>
        {notifications.length > 0 && (
          <div className="flex gap-2 w-full sm:w-auto">
            <button
              onClick={markAllRead}
              className="flex-1 sm:flex-none px-3.5 py-2 rounded-lg border border-outline hover:bg-surface-container transition-colors text-xs font-geist font-medium flex items-center justify-center gap-2 min-h-[40px] text-on-surface hover:text-white focus:ring-2 focus:ring-primary focus:outline-none"
              aria-label="Mark all notifications as read"
            >
              <CheckCircle2 size={14} />
              Mark all read
            </button>
            <button
              onClick={clearAll}
              className="flex-1 sm:flex-none px-3.5 py-2 rounded-lg border border-outline hover:bg-red-950/20 hover:border-red-500/30 transition-colors text-xs font-geist font-semibold flex items-center justify-center gap-2 min-h-[40px] text-red-400 focus:ring-2 focus:ring-red-500 focus:outline-none"
              aria-label="Clear all notifications"
            >
              <Trash2 size={14} />
              Clear all
            </button>
          </div>
        )}
      </header>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Navigation / Filters */}
        <div className="md:col-span-1">
          <nav className="bento-card p-2 space-y-0.5" aria-label="Notification categories">
            {categoryTabs.map((tab) => {
              const active = activeTab === tab.id
              const count = tab.id === 'unread' 
                ? notifications.filter(n => !n.read).length
                : tab.id === 'all'
                ? notifications.length
                : notifications.filter(n => n.type === tab.id).length;

              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as NotifType)}
                  className={`
                    w-full flex items-center justify-between px-3 py-2.5 rounded-lg transition-all text-sm font-geist
                    ${active
                      ? 'bg-surface-container-high text-on-surface border border-outline'
                      : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container/50'
                    }
                  `}
                >
                  <div className="flex items-center gap-3">
                    <tab.icon size={16} className={active ? 'text-primary-light' : ''} />
                    <span>{tab.label}</span>
                  </div>
                  {count > 0 && (
                    <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold border ${
                      active 
                        ? 'bg-primary/20 text-primary-light border-primary/20' 
                        : 'bg-surface-container-high text-on-surface-variant border-outline'
                    }`}>
                      {count}
                    </span>
                  )}
                </button>
              )
            })}
          </nav>
        </div>

        {/* List Content */}
        <div className="md:col-span-3 space-y-4">
          <div className="flex justify-between items-center text-xs text-on-surface-variant font-geist px-1">
            <span>Showing {filteredNotifications.length} notification{filteredNotifications.length !== 1 && 's'}</span>
            {activeTab !== 'all' && (
              <button 
                onClick={() => setActiveTab('all')}
                className="text-primary-light hover:underline font-semibold"
              >
                Clear filter
              </button>
            )}
          </div>

          <div className="space-y-3">
            <AnimatePresence mode="popLayout">
              {filteredNotifications.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="bento-card p-12 text-center flex flex-col items-center justify-center gap-4"
                >
                  <div className="w-12 h-12 rounded-xl bg-surface-container flex items-center justify-center border border-outline">
                    <Inbox className="text-on-surface-variant" size={24} />
                  </div>
                  <div>
                    <h3 className="font-geist font-semibold text-on-surface">No alerts found</h3>
                    <p className="text-sm text-on-surface-variant font-inter mt-1 max-w-xs mx-auto">
                      All caught up! Notifications matching your current filter will show up here.
                    </p>
                  </div>
                </motion.div>
              ) : (
                filteredNotifications.map((notif, idx) => (
                  <motion.div
                    key={notif.id}
                    layout
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -50 }}
                    transition={{ duration: 0.2, delay: idx * 0.05 }}
                    className={`
                      bento-card p-4 flex gap-4 items-start relative group transition-all duration-300
                      ${!notif.read ? `bg-surface-container-high border-l-2 border-l-primary-light ${getGlowColor(notif.type)}` : 'bg-surface/50 border-l-2 border-l-transparent'}
                    `}
                  >
                    {/* Icon container */}
                    <div className="w-10 h-10 rounded-xl bg-surface-container border border-outline flex items-center justify-center shrink-0">
                      {getIcon(notif.type)}
                    </div>

                    {/* Text info */}
                    <div className="flex-1 min-w-0 pr-8">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className={`font-geist font-semibold text-sm leading-tight transition-colors ${!notif.read ? 'text-on-surface' : 'text-on-surface-variant'}`}>
                          {notif.title}
                        </h3>
                        {!notif.read && (
                          <span className="w-1.5 h-1.5 rounded-full bg-primary-light" />
                        )}
                      </div>
                      <p className="text-xs text-on-surface-variant font-inter mt-1.5 leading-relaxed">
                        {notif.message}
                      </p>
                      <span className="text-[10px] text-on-surface-variant/60 font-geist mt-2.5 block">
                        {notif.createdAt}
                      </span>
                    </div>

                    {/* Action buttons */}
                    <div className="absolute right-3 top-4 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={() => toggleRead(notif.id)}
                        className={`p-1.5 rounded-lg border border-outline hover:bg-surface-container transition-colors text-on-surface-variant hover:text-on-surface tooltip`}
                        data-tooltip={notif.read ? 'Mark unread' : 'Mark read'}
                        aria-label={notif.read ? 'Mark unread' : 'Mark read'}
                      >
                        <CheckCircle2 size={14} className={notif.read ? 'text-primary-light' : ''} />
                      </button>
                      <button
                        onClick={() => deleteNotification(notif.id)}
                        className="p-1.5 rounded-lg border border-outline hover:bg-red-950/20 hover:border-red-500/30 text-on-surface-variant hover:text-red-400 transition-colors tooltip"
                        data-tooltip="Delete alert"
                        aria-label="Delete alert"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </motion.div>
                ))
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  )
}
