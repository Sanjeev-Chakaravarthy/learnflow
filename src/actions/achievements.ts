'use server'

import { createSupabaseServerClient } from '@/lib/supabase/server'

export async function getUserAchievements() {
  try {
    const supabase = await createSupabaseServerClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) return []

    // Fetch all achievements joined with user_achievements
    const { data, error } = await supabase
      .from('achievements')
      .select(`
        id,
        title,
        description,
        icon_name,
        category,
        user_achievements (
          earned_at
        )
      `)

    if (error) throw error

    interface DbAchievement {
      id: string
      title: string
      description: string
      icon_name: string
      category: string
      user_achievements: { earned_at: string }[]
    }

    return ((data || []) as unknown as DbAchievement[]).map((achievement) => {
      const earnedList = achievement.user_achievements || []
      const earned = earnedList.length > 0
      const earnedAt = earned ? formatEarnedDate(earnedList[0].earned_at) : null

      return {
        id: achievement.id,
        title: achievement.title,
        description: achievement.description,
        icon_name: achievement.icon_name,
        category: achievement.category,
        earned,
        earnedAt
      }
    })
  } catch (err) {
    console.error('Error fetching achievements:', err)
    return []
  }
}

export async function checkAndAwardStreakBadge(streakDays: number) {
  try {
    const supabase = await createSupabaseServerClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return

    // If streak is >= 7, check if "Week Warrior" achievement is already earned
    if (streakDays >= 7) {
      const { data: achievement } = await supabase
        .from('achievements')
        .select('id')
        .eq('title', 'Week Warrior')
        .single()

      if (achievement) {
        const { data: earned } = await supabase
          .from('user_achievements')
          .select('*')
          .eq('user_id', user.id)
          .eq('achievement_id', achievement.id)
          .maybeSingle()

        if (!earned) {
          // Award badge!
          await supabase.from('user_achievements').insert({
            user_id: user.id,
            achievement_id: achievement.id
          })

          // Post notification
          await supabase.from('notifications').insert({
            user_id: user.id,
            title: 'New Award Earned! 🏆',
            message: 'You unlocked the "Week Warrior" achievement badge for a 7-day learning velocity streak.',
            type: 'award'
          })
        }
      }
    }
  } catch (err) {
    console.error('Error auto-awarding streak badge:', err)
  }
}

function formatEarnedDate(dateString: string): string {
  const date = new Date(dateString)
  const now = new Date()
  const diffMs = now.getTime() - date.getTime()
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24))

  if (diffDays === 0) return 'Today'
  if (diffDays === 1) return 'Yesterday'
  if (diffDays < 7) return `${diffDays} days ago`
  if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`
  return `${Math.floor(diffDays / 30)} months ago`
}
