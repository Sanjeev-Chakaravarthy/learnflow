'use client'

import { useState, useTransition } from 'react'
import { Course } from '@/types'
import CourseCard from './CourseCard'
import { EmptyState } from './ErrorState'
import { BookOpen, Search, Plus, Filter, AlertCircle, Sparkles } from 'lucide-react'
import { createCourse } from '@/actions/courses'

interface CourseSearchListProps {
  initialCourses: Course[]
}

type FilterStatus = 'all' | 'in-progress' | 'completed'
type FilterDifficulty = 'all' | 'beginner' | 'mid' | 'advanced'

export default function CourseSearchList({ initialCourses }: CourseSearchListProps) {
  const [courses, setCourses] = useState<Course[]>(initialCourses)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<FilterStatus>('all')
  const [difficultyFilter, setDifficultyFilter] = useState<FilterDifficulty>('all')
  const [isPending, startTransition] = useTransition()

  // Modal State
  const [showAddModal, setShowAddModal] = useState(false)
  const [newCourseTitle, setNewCourseTitle] = useState('')
  const [newCourseIcon, setNewCourseIcon] = useState('code')
  const [errorMsg, setErrorMsg] = useState('')

  // Filter Logic
  const getDifficulty = (progress: number) => {
    if (progress >= 80) return 'advanced'
    if (progress >= 50) return 'mid'
    return 'beginner'
  }

  const filteredCourses = courses.filter((course) => {
    const matchesSearch = course.title.toLowerCase().includes(search.toLowerCase())
    
    const matchesStatus =
      statusFilter === 'all' ||
      (statusFilter === 'completed' && course.progress === 100) ||
      (statusFilter === 'in-progress' && course.progress < 100)

    const matchesDifficulty =
      difficultyFilter === 'all' || getDifficulty(course.progress) === difficultyFilter

    return matchesSearch && matchesStatus && matchesDifficulty
  })

  // Add Course Handler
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
        // Optimistically add to local state or fetch new data. Since revalidatePath is used,
        // we can add it locally to avoid complete page reload.
        const newCourseItem: Course = {
          id: Math.random().toString(), // temp id
          title: newCourseTitle,
          progress: 0,
          icon_name: newCourseIcon,
          created_at: new Date().toISOString()
        }
        setCourses((prev) => [...prev, newCourseItem])
        setNewCourseTitle('')
        setShowAddModal(false)
      } else {
        setErrorMsg(result.error || 'Failed to create course')
      }
    })
  }

  return (
    <div className="space-y-6">
      {/* Search & Actions Bar */}
      {courses.length > 0 && (
        <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-4">
          {/* Search */}
          <div className="relative flex-1">
            <Search
              size={14}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant"
            />
            <input
              id="course-search-input"
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search courses by title..."
              aria-label="Search courses"
              className="w-full pl-8 pr-4 py-2 bg-surface-container border border-outline rounded-lg text-sm font-inter text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:border-primary-light focus:ring-1 focus:ring-primary-light transition-colors"
            />
          </div>

          {/* Filters & Add Button */}
          <div className="flex items-center gap-2">
            {/* Status Filter */}
            <div className="relative">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as FilterStatus)}
                className="px-3 py-2 bg-surface-container border border-outline rounded-lg text-xs font-geist font-medium text-on-surface focus:outline-none focus:border-primary-light transition-colors cursor-pointer appearance-none pr-8 min-h-[40px]"
                aria-label="Filter by progress status"
              >
                <option value="all">All Statuses</option>
                <option value="in-progress">In Progress</option>
                <option value="completed">Completed</option>
              </select>
              <Filter size={12} className="absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none" />
            </div>

            {/* Difficulty Filter */}
            <div className="relative">
              <select
                value={difficultyFilter}
                onChange={(e) => setDifficultyFilter(e.target.value as FilterDifficulty)}
                className="px-3 py-2 bg-surface-container border border-outline rounded-lg text-xs font-geist font-medium text-on-surface focus:outline-none focus:border-primary-light transition-colors cursor-pointer appearance-none pr-8 min-h-[40px]"
                aria-label="Filter by level"
              >
                <option value="all">All Levels</option>
                <option value="beginner">Beginner</option>
                <option value="mid">Mid</option>
                <option value="advanced">Advanced</option>
              </select>
              <Filter size={12} className="absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none" />
            </div>

            <button
              onClick={() => setShowAddModal(true)}
              className="px-3.5 py-2 bg-primary-light text-white hover:bg-primary rounded-lg text-xs font-geist font-semibold flex items-center justify-center gap-2 min-h-[40px] focus:ring-2 focus:ring-primary focus:outline-none shadow-glow-primary hover:shadow-none transition-all"
              aria-label="Add new course"
            >
              <Plus size={14} />
              Add Course
            </button>
          </div>
        </div>
      )}

      {/* Grid or Empty State */}
      {courses.length === 0 ? (
        <EmptyState
          icon={BookOpen}
          title="No courses found"
          message="You haven't added any courses yet. Create your first course to begin tracking your progress."
          action={
            <button
              onClick={() => setShowAddModal(true)}
              className="px-4 py-2 bg-primary-light text-white rounded-lg text-sm font-geist font-semibold hover:bg-primary transition-all shadow-glow-primary hover:shadow-none min-h-[40px]"
            >
              Create your first course
            </button>
          }
        />
      ) : filteredCourses.length === 0 ? (
        <EmptyState
          icon={BookOpen}
          title="No courses match the filters"
          message="Try adjusting your search terms or filters to see all available courses."
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredCourses.map((course, index) => (
            <CourseCard key={course.id} course={course} index={index} />
          ))}
        </div>
      )}

      {/* Add Course Modal */}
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
                      className={`py-2 px-3 border rounded-lg text-xs font-geist transition-all ${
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
                  className="px-4 py-2 border border-outline rounded-lg text-xs font-geist font-medium text-on-surface hover:bg-surface-container transition-colors min-h-[36px]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isPending}
                  className="px-4 py-2 bg-primary-light text-white rounded-lg text-xs font-geist font-semibold hover:bg-primary transition-all disabled:opacity-50 min-h-[36px]"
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
