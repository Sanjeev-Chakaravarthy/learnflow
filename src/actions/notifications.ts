'use server'

import { createSupabaseServerClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'

export async function getUserNotifications() {
  try {
    const supabase = await createSupabaseServerClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) return []

    const { data, error } = await supabase
      .from('notifications')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })

    if (error) throw error

    // Map to camelCase to match app notifications interface
    return (data || []).map((notif) => ({
      id: notif.id,
      title: notif.title,
      message: notif.message,
      type: notif.type,
      read: notif.read,
      createdAt: formatTimeAgo(notif.created_at)
    }))
  } catch (err) {
    console.error('Error fetching user notifications:', err)
    return []
  }
}

export async function markAllNotificationsRead() {
  try {
    const supabase = await createSupabaseServerClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) return { success: false }

    const { error } = await supabase
      .from('notifications')
      .update({ read: true })
      .eq('user_id', user.id)

    if (error) throw error

    revalidatePath('/notifications')
    revalidatePath('/')
    return { success: true }
  } catch (err) {
    const error = err as Error
    console.error('Error marking all notifications read:', error)
    return { success: false, error: error.message }
  }
}

export async function toggleNotificationRead(id: string, currentReadState: boolean) {
  try {
    const supabase = await createSupabaseServerClient()
    const { error } = await supabase
      .from('notifications')
      .update({ read: !currentReadState })
      .eq('id', id)

    if (error) throw error

    revalidatePath('/notifications')
    revalidatePath('/')
    return { success: true }
  } catch (err) {
    const error = err as Error
    console.error('Error toggling notification read status:', error)
    return { success: false, error: error.message }
  }
}

export async function deleteUserNotification(id: string) {
  try {
    const supabase = await createSupabaseServerClient()
    const { error } = await supabase
      .from('notifications')
      .delete()
      .eq('id', id)

    if (error) throw error

    revalidatePath('/notifications')
    revalidatePath('/')
    return { success: true }
  } catch (err) {
    const error = err as Error
    console.error('Error deleting notification:', error)
    return { success: false, error: error.message }
  }
}

export async function clearAllNotifications() {
  try {
    const supabase = await createSupabaseServerClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) return { success: false }

    const { error } = await supabase
      .from('notifications')
      .delete()
      .eq('user_id', user.id)

    if (error) throw error

    revalidatePath('/notifications')
    revalidatePath('/')
    return { success: true }
  } catch (err) {
    const error = err as Error
    console.error('Error clearing all notifications:', error)
    return { success: false, error: error.message }
  }
}

function formatTimeAgo(dateString: string): string {
  const date = new Date(dateString)
  const now = new Date()
  const diffMs = now.getTime() - date.getTime()
  const diffMins = Math.floor(diffMs / 60000)
  const diffHours = Math.floor(diffMins / 60)
  const diffDays = Math.floor(diffHours / 24)

  if (diffMins < 1) return 'Just now'
  if (diffMins < 60) return `${diffMins}m ago`
  if (diffHours < 24) return `${diffHours}h ago`
  return `${diffDays}d ago`
}
