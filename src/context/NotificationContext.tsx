'use client'

import React, { createContext, useContext, useState } from 'react'

export interface Notification {
  id: string
  title: string
  message: string
  type: 'streak' | 'ai' | 'award' | 'course' | 'system'
  read: boolean
  createdAt: string
}

interface NotificationContextType {
  notifications: Notification[]
  unreadCount: number
  markAllRead: () => void
  toggleRead: (id: string) => void
  deleteNotification: (id: string) => void
  clearAll: () => void
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined)

const initialNotifications: Notification[] = [
  {
    id: '1',
    title: 'Daily Streak Maintained',
    message: 'Congratulations! You kept your 14-day learning streak alive. Keep it up!',
    type: 'streak',
    read: false,
    createdAt: '2 hours ago',
  },
  {
    id: '2',
    title: 'AI Insight Available',
    message: 'Your AI Coach generated a new personalized study plan based on your recent velocity.',
    type: 'ai',
    read: false,
    createdAt: '5 hours ago',
  },
  {
    id: '3',
    title: 'Achievement Unlocked',
    message: 'You earned the "TypeScript Pro" badge for scoring 88% on your TypeScript quiz!',
    type: 'award',
    read: false,
    createdAt: '1 day ago',
  },
  {
    id: '4',
    title: 'Course Enrolled Successfully',
    message: 'You have been successfully registered for "System Design Fundamentals". Start learning today!',
    type: 'course',
    read: true,
    createdAt: '3 days ago',
  },
  {
    id: '5',
    title: 'System Update Completed',
    message: 'LearnFlow dashboard has been updated to version 2.0 with enhanced SVG visualizations.',
    type: 'system',
    read: true,
    createdAt: '5 days ago',
  },
]

export function NotificationProvider({ children }: { children: React.ReactNode }) {
  const [notifications, setNotifications] = useState<Notification[]>(initialNotifications)

  const unreadCount = notifications.filter((n) => !n.read).length

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
  }

  const toggleRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: !n.read } : n))
    )
  }

  const deleteNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id))
  }

  const clearAll = () => {
    setNotifications([])
  }

  return (
    <NotificationContext.Provider
      value={{
        notifications,
        unreadCount,
        markAllRead,
        toggleRead,
        deleteNotification,
        clearAll,
      }}
    >
      {children}
    </NotificationContext.Provider>
  )
}

export function useNotifications() {
  const context = useContext(NotificationContext)
  if (context === undefined) {
    throw new Error('useNotifications must be used within a NotificationProvider')
  }
  return context
}
