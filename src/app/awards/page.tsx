import type { Metadata } from 'next'
import { getUserAchievements } from '@/actions/achievements'
import { getDashboardStats } from '@/actions/progress'
import AwardsContent from '@/components/AwardsContent'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Awards & Achievements — LearnFlow',
  description: 'Your learning milestones, streak records, and unlocked badges.',
}

export default async function AwardsPage() {
  let achievements: {
    id: string
    title: string
    description: string
    icon_name: string
    category: string
    earned: boolean
    earnedAt: string | null
  }[] = []
  let stats = { level: 1, currentXP: 0, maxXP: 500 }

  try {
    const [fetchedAchievements, fetchedStats] = await Promise.all([
      getUserAchievements(),
      getDashboardStats(),
    ])
    achievements = fetchedAchievements
    stats = fetchedStats
  } catch (error) {
    console.error('Error fetching achievements content:', error)
  }

  return <AwardsContent achievements={achievements} stats={stats} />
}
