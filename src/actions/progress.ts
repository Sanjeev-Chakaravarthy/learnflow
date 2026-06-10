'use server'

import { createSupabaseServerClient } from '@/lib/supabase/server'

export async function getWeeklyActivity() {
  try {
    const supabase = await createSupabaseServerClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      return [
        { day: 'Mon', hours: 0, sessions: 0 },
        { day: 'Tue', hours: 0, sessions: 0 },
        { day: 'Wed', hours: 0, sessions: 0 },
        { day: 'Thu', hours: 0, sessions: 0 },
        { day: 'Fri', hours: 0, sessions: 0 },
        { day: 'Sat', hours: 0, sessions: 0 },
        { day: 'Sun', hours: 0, sessions: 0 }
      ]
    }

    const today = new Date()
    const sevenDaysAgo = new Date()
    sevenDaysAgo.setDate(today.getDate() - 6) // Last 7 days including today

    // Format dates to YYYY-MM-DD
    const formatDate = (date: Date) => date.toISOString().split('T')[0]

    const { data, error } = await supabase
      .from('activity_logs')
      .select('activity_date, hours, sessions_count')
      .eq('user_id', user.id)
      .gte('activity_date', formatDate(sevenDaysAgo))
      .lte('activity_date', formatDate(today))

    if (error) throw error

    // Map to last 7 days structure
    const daysOfWeek = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
    const logsMap = new Map((data || []).map(log => [
      new Date(log.activity_date).getDay(), // 0 = Sun, 1 = Mon ...
      log
    ]))

    const weeklyData = Array.from({ length: 7 }, (_, i) => {
      const date = new Date()
      date.setDate(sevenDaysAgo.getDate() + i)
      const dayName = daysOfWeek[date.getDay() === 0 ? 6 : date.getDay() - 1] // map 0 (Sun) -> index 6, 1 (Mon) -> index 0

      const log = logsMap.get(date.getDay())
      return {
        day: dayName,
        hours: log ? Number(log.hours) : 0,
        sessions: log ? log.sessions_count : 0
      }
    })

    return weeklyData
  } catch (err) {
    console.error('Error fetching weekly activity:', err)
    // Default fallback mock values if query fails to return empty
    return [
      { day: 'Mon', hours: 0, sessions: 0 },
      { day: 'Tue', hours: 0, sessions: 0 },
      { day: 'Wed', hours: 0, sessions: 0 },
      { day: 'Thu', hours: 0, sessions: 0 },
      { day: 'Fri', hours: 0, sessions: 0 },
      { day: 'Sat', hours: 0, sessions: 0 },
      { day: 'Sun', hours: 0, sessions: 0 }
    ]
  }
}

export async function getHeatmapActivity() {
  try {
    const supabase = await createSupabaseServerClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      return Array.from({ length: 182 }, (_, i) => ({ id: i, date: '', level: 0 as 0 | 1 | 2 | 3 | 4 }))
    }

    const { data, error } = await supabase
      .from('activity_logs')
      .select('activity_date, hours, sessions_count')
      .eq('user_id', user.id)

    if (error) throw error

    const logsMap = new Map((data || []).map(log => [log.activity_date, log]))
    const cellsCount = 182 // ~6 months
    const today = new Date()

    const cells = Array.from({ length: cellsCount }, (_, i) => {
      const date = new Date()
      date.setDate(today.getDate() - (cellsCount - 1 - i))
      const dateString = date.toISOString().split('T')[0]
      const log = logsMap.get(dateString)

      let level = 0
      if (log) {
        const h = Number(log.hours)
        if (h > 4) level = 4
        else if (h > 2) level = 3
        else if (h > 1) level = 2
        else if (h > 0) level = 1
      }

      return {
        id: i,
        date: dateString,
        level: level as 0 | 1 | 2 | 3 | 4
      }
    })

    return cells
  } catch (err) {
    console.error('Error fetching heatmap activity:', err)
    return Array.from({ length: 182 }, (_, i) => ({ id: i, date: '', level: 0 as 0 | 1 | 2 | 3 | 4 }))
  }
}

export async function getDashboardStats() {
  try {
    const supabase = await createSupabaseServerClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      return {
        modulesCompleted: 0,
        focusHours: 0,
        streakDays: 0,
        level: 1,
        currentXP: 0,
        maxXP: 500
      }
    }

    // Fetch user progress count
    const { data: progressData } = await supabase
      .from('user_progress')
      .select('progress')
      .eq('user_id', user.id)

    const modulesCompleted = (progressData || []).reduce((acc, curr) => {
      // Approximate completed modules based on progress percentages (e.g. out of 15 modules average)
      return acc + Math.round((curr.progress / 100) * 15)
    }, 0)

    // Fetch sum of hours from learning_sessions
    const { data: sessionsData } = await supabase
      .from('learning_sessions')
      .select('hours')
      .eq('user_id', user.id)

    const focusHours = (sessionsData || []).reduce((acc, curr) => acc + Number(curr.hours), 0)

    // Calculate streak days (consecutive days with activity_logs)
    const { data: logsData } = await supabase
      .from('activity_logs')
      .select('activity_date')
      .eq('user_id', user.id)
      .order('activity_date', { ascending: false })

    let streakDays = 0
    if (logsData && logsData.length > 0) {
      const today = new Date().toISOString().split('T')[0]
      const yesterday = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString().split('T')[0]
      
      const activeDates = new Set(logsData.map(log => log.activity_date))
      
      // Streak is active if user studied today or yesterday
      if (activeDates.has(today) || activeDates.has(yesterday)) {
        const currentStreakDate = activeDates.has(today) ? new Date() : new Date(Date.now() - 24 * 60 * 60 * 1000)
        
        while (activeDates.has(currentStreakDate.toISOString().split('T')[0])) {
          streakDays++
          currentStreakDate.setDate(currentStreakDate.getDate() - 1)
        }
      }
    }

    // Level calculation: 1 level per 500 XP. Focus hours * 100 XP + modules * 50 XP
    const currentXP = (focusHours * 100) + (modulesCompleted * 50)
    const level = Math.floor(currentXP / 500) + 1
    const currentLevelXP = Math.round(currentXP % 500)
    const maxLevelXP = 500

    return {
      modulesCompleted,
      focusHours: Math.round(focusHours * 10) / 10,
      streakDays,
      level,
      currentXP: currentLevelXP,
      maxXP: maxLevelXP
    }
  } catch (err) {
    console.error('Error fetching dashboard stats:', err)
    return {
      modulesCompleted: 0,
      focusHours: 0,
      streakDays: 0,
      level: 1,
      currentXP: 0,
      maxXP: 500
    }
  }
}
