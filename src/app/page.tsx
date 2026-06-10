import type { Metadata } from 'next'
import { Suspense } from 'react'
import { getCourses } from '@/actions/courses'
import { getDashboardStats, getHeatmapActivity } from '@/actions/progress'
import { getUserProfile } from '@/actions/auth'
import DashboardGrid from '@/components/DashboardGrid'
import { DashboardSkeleton } from '@/components/SkeletonCard'
import { DashboardErrorFallback } from '@/components/ErrorFallbacks'
import { Course } from '@/types'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'LearnFlow — Premium Learning Dashboard',
  description: 'Track your learning velocity, AI insights, and course progress.',
}

async function DashboardContent() {
  let courses: Course[] = []
  let stats = null
  let heatmapCells = null
  let profile = null
  let errorOccurred = false

  try {
    // Fetch all required data in parallel on the server
    const [fetchedCourses, fetchedStats, fetchedHeatmap, fetchedProfile] = await Promise.all([
      getCourses(),
      getDashboardStats(),
      getHeatmapActivity(),
      getUserProfile(),
    ])
    
    courses = fetchedCourses
    stats = fetchedStats
    heatmapCells = fetchedHeatmap
    profile = fetchedProfile
  } catch (error) {
    console.error('Error fetching dashboard content:', error)
    errorOccurred = true
  }

  if (errorOccurred || !stats || !heatmapCells) {
    return (
      <div className="flex justify-center items-center py-12">
        <DashboardErrorFallback />
      </div>
    )
  }

  return (
    <DashboardGrid
      courses={courses}
      stats={stats}
      heatmapCells={heatmapCells}
      profile={profile}
    />
  )
}

export default function DashboardPage() {
  return (
    <div className="p-4 md:p-8 max-w-[1200px] mx-auto">
      {/* Dashboard Grid with Suspense */}
      <Suspense fallback={<DashboardSkeleton />}>
        <DashboardContent />
      </Suspense>
    </div>
  )
}
