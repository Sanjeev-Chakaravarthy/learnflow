'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'
import {
  getUserNotifications,
  markAllNotificationsRead,
  toggleNotificationRead,
  deleteUserNotification,
  clearAllNotifications,
} from '@/actions/notifications'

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
  markAllRead: () => Promise<void>
  toggleRead: (id: string) => Promise<void>
  deleteNotification: (id: string) => Promise<void>
  clearAll: () => Promise<void>
  refreshNotifications: () => Promise<void>
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined)

export function NotificationProvider({ children }: { children: React.ReactNode }) {
  const [notifications, setNotifications] = useState<Notification[]>([])

  const refreshNotifications = async () => {
    const data = await getUserNotifications()
    setNotifications(data as Notification[])
  }

  useEffect(() => {
    let active = true
    const load = async () => {
      const data = await getUserNotifications()
      if (active) {
        setNotifications(data as Notification[])
      }
    }
    load()
    return () => {
      active = false
    }
  }, [])

  const unreadCount = notifications.filter((n) => !n.read).length

  const markAllRead = async () => {
    // Optimistic update
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
    await markAllNotificationsRead()
  }

  const toggleRead = async (id: string) => {
    const notif = notifications.find((n) => n.id === id)
    if (!notif) return

    // Optimistic update
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: !n.read } : n))
    )
    await toggleNotificationRead(id, notif.read)
  }

  const deleteNotification = async (id: string) => {
    // Optimistic update
    setNotifications((prev) => prev.filter((n) => n.id !== id))
    await deleteUserNotification(id)
  }

  const clearAll = async () => {
    // Optimistic update
    setNotifications([])
    await clearAllNotifications()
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
        refreshNotifications,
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
