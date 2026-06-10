'use client'

import { useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { Course } from '@/types'
import HeroCard from './HeroCard'
import LearningIntelligenceCard from './LearningIntelligenceCard'
import ContributionHeatmap from './ContributionHeatmap'
import LearningForecastCard from './LearningForecastCard'
import CourseCard from './CourseCard'
import { Plus, Calendar, Sparkles, AlertCircle } from 'lucide-react'
import { createCourse } from '@/actions/courses'

interface DashboardGridProps {
  courses: Course[]
  stats: {
    modulesCompleted: number
    focusHours: number
    streakDays: number
    level: number
    currentXP: number
    maxXP: number
  }
  heatmapCells: {
    id: number
    date: string
    level: 0 | 1 | 2 | 3 | 4
  }[]
  profile: {
    full_name: string | null
    username: string | null
    avatar_url: string | null
  } | null
}

export default function DashboardGrid({
  courses,
  stats,
  heatmapCells,
  profile,
}: DashboardGridProps) {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()

  // Modal State
  const [showAddModal, setShowAddModal] = useState(false)
  const [newCourseTitle, setNewCourseTitle] = useState('')
  const [newCourseIcon, setNewCourseIcon] = useState('code')
  const [errorMsg, setErrorMsg] = useState('')

  // Date Filter State
  const [timeRange, setTimeRange] = useState<'7' | '30' | '90' | '182'>('30')
  const [showRangeDropdown, setShowRangeDropdown] = useState(false)

  // Compute dynamic recommendations and metrics
  const activeCourses = courses.filter((c) => c.progress > 0 && c.progress < 100)
  const recommendedCourse = activeCourses.length > 0 
    ? activeCourses[0].title 
    : (courses.length > 0 ? courses[0].title : 'Add your first course')

  const avgProgress = courses.length > 0 
    ? Math.round(courses.reduce((acc, c) => acc + c.progress, 0) / courses.length)
    : 0

  const activeDays = heatmapCells.filter((cell) => cell.level > 0).length
  const consistencyScore = Math.min(100, Math.max(10, Math.round((activeDays / 30) * 100)))

  // Filter heatmap cells based on selected date range
  const filteredHeatmapCells = heatmapCells.slice(-Number(timeRange))

  const handleCreateCourse = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newCourseTitle.trim()) {
      setErrorMsg('Course title is required')
      return
    }

    setErrorMsg('')
    startTransition(async () => {
      const result = await createCourse(newCourseTitle, newCourseIcon)
      if (result.success) {
        setNewCourseTitle('')
        setShowAddModal(false)
        router.refresh()
      } else {
        setErrorMsg(result.error || 'Failed to create course')
      }
    })
  }

  const getTimeRangeLabel = () => {
    switch (timeRange) {
      case '7': return 'Last 7 Days'
      case '30': return 'Last 30 Days'
      case '90': return 'Last 90 Days'
      case '182': return 'Last 6 Months'
      default: return 'Last 30 Days'
    }
  }

  return (
    <div className="space-y-6">
      {/* Page Header inside DashboardGrid to enable client interactivity */}
      <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <div>
          <h2 className="font-geist text-xl font-semibold tracking-tight text-on-surface">
            Overview
          </h2>
          <p className="text-sm text-on-surface-variant font-inter mt-1">
            Track your learning velocity and AI insights.
          </p>
        </div>
        <div className="flex gap-2 w-full sm:w-auto relative">
          <div className="relative flex-1 sm:flex-none">
            <button
              id="date-filter-btn"
              onClick={() => setShowRangeDropdown(!showRangeDropdown)}
              className="w-full sm:w-auto px-3.5 py-2 rounded-lg border border-outline hover:bg-surface-container transition-colors text-xs font-geist font-medium flex items-center justify-center gap-2 min-h-[40px] text-on-surface-variant hover:text-on-surface focus:ring-2 focus:ring-primary focus:outline-none cursor-pointer"
              aria-label="Filter by date range"
            >
              <Calendar size={14} />
              {getTimeRangeLabel()}
            </button>
            {showRangeDropdown && (
              <div className="absolute right-0 mt-2 w-40 rounded-lg bg-surface-container border border-outline shadow-xl z-50 overflow-hidden font-geist py-1 text-xs">
                {[
                  { value: '7', label: 'Last 7 Days' },
                  { value: '30', label: 'Last 30 Days' },
                  { value: '90', label: 'Last 90 Days' },
                  { value: '182', label: 'Last 6 Months' },
                ].map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => {
                      setTimeRange(option.value as '7' | '30' | '90' | '182')
                      setShowRangeDropdown(false)
                    }}
                    className={`w-full px-4 py-2 text-left hover:bg-surface-container-high transition-colors cursor-pointer ${
                      timeRange === option.value ? 'text-primary-light font-semibold' : 'text-on-surface-variant'
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            )}
          </div>
          <button
            id="new-course-btn"
            onClick={() => setShowAddModal(true)}
            className="flex-1 sm:flex-none px-3.5 py-2 rounded-lg bg-primary-light text-white hover:bg-primary transition-colors text-xs font-geist font-semibold flex items-center justify-center gap-2 min-h-[40px] focus:ring-2 focus:ring-primary focus:outline-none cursor-pointer"
            aria-label="Create new course"
          >
            <Plus size={14} />
            New Course
          </button>
        </div>
      </header>

      {/* Grid */}
      <section
        aria-label="Dashboard Overview"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 auto-rows-[minmax(120px,auto)]"
      >
        {/* Hero Card - Col 8, Row 2 */}
        <HeroCard
          userName={profile?.full_name || profile?.username || 'Student'}
          level={stats.level}
          currentXP={stats.currentXP}
          maxXP={stats.maxXP}
          modulesCompleted={stats.modulesCompleted}
          focusHours={stats.focusHours}
          streakDays={stats.streakDays}
        />

        {/* AI Intelligence Card - Col 4, Row 2 */}
        <LearningIntelligenceCard
          recommendedCourse={recommendedCourse}
          completionRate={avgProgress}
          focusHours={stats.focusHours}
        />

        {/* Contribution Heatmap - Col 8 */}
        <ContributionHeatmap cells={filteredHeatmapCells} />

        {/* Learning Forecast - Col 4 */}
        <LearningForecastCard
          consistencyScore={consistencyScore}
          focusHours={stats.focusHours}
        />

        {/* Course Cards - Full width on mobile, 2-col on md, 3-col on lg */}
        {courses.length > 0 && (
          <div className="col-span-1 md:col-span-2 lg:col-span-12">
            <h3 className="font-geist font-semibold text-sm text-on-surface mb-3 flex items-center gap-2">
              <span className="w-1 h-4 bg-gradient-to-b from-primary to-tertiary rounded-full inline-block" />
              Active Courses
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {courses.map((course, index) => (
                <CourseCard key={course.id} course={course} index={index} />
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Create Course Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bento-card max-w-md w-full p-6 space-y-6 shadow-card border border-outline bg-surface relative">
            <div>
              <h3 className="font-geist font-bold text-lg text-on-surface flex items-center gap-2">
                <Sparkles className="text-primary-light" size={18} />
                Create New Course
              </h3>
              <p className="text-xs text-on-surface-variant font-inter mt-1">
                Add a new course curriculum to your learning dashboard.
              </p>
            </div>

            <form onSubmit={handleCreateCourse} className="space-y-4">
              <div>
                <label htmlFor="course-title" className="text-xs text-on-surface-variant font-geist block mb-1">
                  Course Title
                </label>
                <input
                  id="course-title"
                  type="text"
                  required
                  placeholder="e.g. Next.js Performance Optimization"
                  value={newCourseTitle}
                  onChange={(e) => setNewCourseTitle(e.target.value)}
                  className="w-full px-3 py-2 bg-surface-container border border-outline rounded-lg text-sm font-inter text-on-surface focus:outline-none focus:border-primary-light focus:ring-1 focus:ring-primary-light transition-colors"
                />
              </div>

              <div>
                <label htmlFor="course-icon" className="text-xs text-on-surface-variant font-geist block mb-1">
                  Choose Icon
                </label>
                <div className="grid grid-cols-5 gap-2" id="course-icon">
                  {[
                    { name: 'code', label: 'Code' },
                    { name: 'layers', label: 'Layers' },
                    { name: 'type', label: 'Text' },
                    { name: 'layout', label: 'Layout' },
                    { name: 'star', label: 'Star' },
                  ].map((icon) => (
                    <button
                      key={icon.name}
                      type="button"
                      onClick={() => setNewCourseIcon(icon.name)}
                      className={`py-2 px-3 border rounded-lg text-xs font-geist transition-all cursor-pointer ${
                        newCourseIcon === icon.name
                          ? 'border-primary-light bg-primary/20 text-white shadow-glow-primary'
                          : 'border-outline hover:border-on-surface-variant text-on-surface-variant'
                      }`}
                    >
                      {icon.label}
                    </button>
                  ))}
                </div>
              </div>

              {errorMsg && (
                <div className="p-3 bg-red-950/20 border border-red-500/30 rounded-lg flex gap-2 items-center text-xs text-red-400">
                  <AlertCircle size={14} className="shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div className="flex gap-2 justify-end pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 border border-outline rounded-lg text-xs font-geist font-medium text-on-surface hover:bg-surface-container transition-colors min-h-[36px] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isPending}
                  className="px-4 py-2 bg-primary-light text-white rounded-lg text-xs font-geist font-semibold hover:bg-primary transition-all disabled:opacity-50 min-h-[36px] cursor-pointer"
                >
                  {isPending ? 'Creating...' : 'Create Course'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
