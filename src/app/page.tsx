import type { Metadata } from 'next'
import { Suspense } from 'react'
import { getCourses } from '@/actions/courses'
import DashboardGrid from '@/components/DashboardGrid'
import { DashboardSkeleton } from '@/components/SkeletonCard'
import { DashboardErrorFallback } from '@/components/ErrorFallbacks'
import { Plus, Calendar } from 'lucide-react'
import { Course } from '@/types'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'LearnFlow — Premium Learning Dashboard',
  description: 'Track your learning velocity, AI insights, and course progress.',
}

async function DashboardContent() {
  let courses: Course[] = []
  let errorOccurred = false

  try {
    courses = await getCourses()
  } catch (error) {
    console.error('Error fetching dashboard content:', error)
    errorOccurred = true
  }

  if (errorOccurred) {
    return (
      <div className="flex justify-center items-center py-12">
        <DashboardErrorFallback />
      </div>
    )
  }

  return <DashboardGrid courses={courses} />
}

export default function DashboardPage() {
  return (
    <div className="p-4 md:p-8 max-w-[1200px] mx-auto">
      {/* Page Header */}
      <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <div>
          <h2 className="font-geist text-xl font-semibold tracking-tight text-on-surface">
            Overview
          </h2>
          <p className="text-sm text-on-surface-variant font-inter mt-1">
            Track your learning velocity and AI insights.
          </p>
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
          <button
            id="date-filter-btn"
            className="flex-1 sm:flex-none px-3 py-2 rounded-lg border border-outline hover:bg-surface-container transition-colors text-xs font-geist font-medium flex items-center justify-center gap-2 min-h-[40px] text-on-surface-variant hover:text-on-surface focus:ring-2 focus:ring-primary focus:outline-none"
            aria-label="Filter by date range"
          >
            <Calendar size={14} />
            Last 30 Days
          </button>
          <button
            id="new-project-btn"
            className="flex-1 sm:flex-none px-3 py-2 rounded-lg bg-primary-light text-white hover:bg-primary transition-colors text-xs font-geist font-semibold flex items-center justify-center gap-2 min-h-[40px] focus:ring-2 focus:ring-primary focus:outline-none"
            aria-label="Create new project"
          >
            <Plus size={14} />
            New Project
          </button>
        </div>
      </header>

      {/* Dashboard Grid with Suspense */}
      <Suspense fallback={<DashboardSkeleton />}>
        <DashboardContent />
      </Suspense>
    </div>
  )
}
