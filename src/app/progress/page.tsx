import type { Metadata } from 'next'
import { getCourses } from '@/actions/courses'
import { getWeeklyActivity, getDashboardStats } from '@/actions/progress'
import ProgressContent from '@/components/ProgressContent'
import { ProgressErrorFallback } from '@/components/ErrorFallbacks'
import { Course } from '@/types'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Progress Analytics — LearnFlow',
  description: 'Detailed breakdown of your learning journey.',
}

export default async function ProgressPage() {
  let courses: Course[] = []
  let weeklyActivity: { day: string; hours: number; sessions: number }[] = []
  let stats: {
    modulesCompleted: number
    focusHours: number
    streakDays: number
    level: number
    currentXP: number
    maxXP: number
  } | null = null
  let errorOccurred = false

  try {
    const [fetchedCourses, fetchedWeekly, fetchedStats] = await Promise.all([
      getCourses(),
      getWeeklyActivity(),
      getDashboardStats(),
    ])
    courses = fetchedCourses
    weeklyActivity = fetchedWeekly
    stats = fetchedStats
  } catch (error) {
    console.error('Error fetching progress content:', error)
    errorOccurred = true
  }

  if (errorOccurred || !stats) {
    return (
      <div className="p-4 md:p-8 max-w-[1200px] mx-auto">
        <header className="mb-8">
          <h1 className="font-geist text-2xl font-bold tracking-tight text-on-surface">Progress Analytics</h1>
          <p className="text-sm text-on-surface-variant font-inter mt-1">Detailed breakdown of your learning journey</p>
        </header>
        <div className="flex justify-center items-center py-12">
          <ProgressErrorFallback />
        </div>
      </div>
    )
  }

  return (
    <ProgressContent
      courses={courses}
      weeklyActivity={weeklyActivity}
      stats={stats}
    />
  )
}
