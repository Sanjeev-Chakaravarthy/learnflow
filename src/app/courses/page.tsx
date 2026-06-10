import type { Metadata } from 'next'
import { getCourses } from '@/actions/courses'
import CourseSearchList from '@/components/CourseSearchList'
import { CoursesErrorFallback } from '@/components/ErrorFallbacks'
import { Course } from '@/types'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Courses — LearnFlow',
  description: 'Manage and track all your active learning courses.',
}

export default async function CoursesPage() {
  let courses: Course[] = []
  let errorOccurred = false

  try {
    courses = await getCourses()
  } catch (err) {
    console.error('Error fetching courses:', err)
    errorOccurred = true
  }

  if (errorOccurred) {
    return (
      <div className="p-4 md:p-8 max-w-[1200px] mx-auto">
        <header className="mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="font-geist text-2xl font-bold tracking-tight text-on-surface">My Courses</h1>
            <p className="text-sm text-on-surface-variant font-inter mt-1">Manage your learning curriculum</p>
          </div>
        </header>
        <div className="flex justify-center items-center py-12">
          <CoursesErrorFallback />
        </div>
      </div>
    )
  }

  const total = courses.length
  const inProgress = courses.filter((c) => c.progress > 0 && c.progress < 100).length
  const completed = courses.filter((c) => c.progress === 100).length
  const avgProgress = total > 0 ? Math.round(courses.reduce((acc, c) => acc + c.progress, 0) / total) : 0

  const stats = [
    { label: 'Total Courses', value: total.toString(), color: 'text-primary-light' },
    { label: 'In Progress', value: inProgress.toString(), color: 'text-secondary-light' },
    { label: 'Completed', value: completed.toString(), color: 'text-tertiary' },
    { label: 'Avg Progress', value: `${avgProgress}%`, color: 'text-on-surface' },
  ]

  return (
    <div className="p-4 md:p-8 max-w-[1200px] mx-auto">
      {/* Header */}
      <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <h1 className="font-geist text-2xl font-bold tracking-tight text-on-surface">
            My Courses
          </h1>
          <p className="text-sm text-on-surface-variant font-inter mt-1">
            Manage your learning curriculum
          </p>
        </div>
      </header>

      {/* Stats Row */}
      {total > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bento-card p-4 text-center"
            >
              <p className={`text-2xl font-geist font-bold ${stat.color}`}>
                {stat.value}
              </p>
              <p className="text-[11px] text-on-surface-variant font-geist uppercase tracking-wider mt-1">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Course Grid */}
      <CourseSearchList initialCourses={courses} />
    </div>
  )
}
