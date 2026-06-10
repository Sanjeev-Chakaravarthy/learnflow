'use client'

import { motion } from 'framer-motion'
import { TrendingUp, Target, Clock, Zap, Award } from 'lucide-react'
import { Course } from '@/types'
import { getCourseConfig } from './CourseCard'

interface ProgressContentProps {
  courses: Course[]
  weeklyActivity: { day: string; hours: number; sessions: number }[]
  stats: {
    modulesCompleted: number
    focusHours: number
    streakDays: number
    level: number
    currentXP: number
    maxXP: number
  }
}

function getCourseGradient(title: string): string {
  const titleLower = title.toLowerCase()
  if (titleLower.includes('react')) {
    return 'from-primary to-primary-light'
  } else if (titleLower.includes('next.js') || titleLower.includes('nextjs')) {
    return 'from-secondary to-secondary-light'
  } else if (titleLower.includes('typescript')) {
    return 'from-tertiary to-secondary-light'
  } else {
    return 'from-primary-light to-tertiary'
  }
}

export default function ProgressContent({
  courses,
  weeklyActivity,
  stats: dbStats,
}: ProgressContentProps) {
  // Calculate dynamic stats based on courses
  const totalCourses = courses.length
  
  // Total completed modules across all courses
  const totalSessions = courses.reduce((acc, course) => {
    const config = getCourseConfig(course)
    const completed = Math.round((course.progress / 100) * config.modulesTotal)
    return acc + completed
  }, 0)

  // Use focus hours from db stats
  const calculatedHours = dbStats.focusHours

  // Achievements based on progress thresholds
  const completedCourses = courses.filter((c) => c.progress === 100).length
  const achievementsCount = 4 + completedCourses * 2 + (totalSessions > 10 ? 3 : 0)

  const stats = [
    {
      label: 'Total Hours',
      value: calculatedHours.toString(),
      unit: 'h',
      icon: Clock,
      color: 'text-primary-light',
      bg: 'bg-primary/10 border-primary/20',
    },
    {
      label: 'Sessions',
      value: totalSessions.toString(),
      unit: '',
      icon: Target,
      color: 'text-secondary-light',
      bg: 'bg-secondary/10 border-secondary/20',
    },
    {
      label: 'Streak',
      value: dbStats.streakDays.toString(),
      unit: 'days',
      icon: Zap,
      color: 'text-tertiary',
      bg: 'bg-tertiary/10 border-tertiary/20',
    },
    {
      label: 'Achievements',
      value: achievementsCount.toString(),
      unit: '',
      icon: Award,
      color: 'text-on-surface',
      bg: 'bg-surface-container border-outline',
    },
  ]

  const maxHours = Math.max(1, ...weeklyActivity.map((d) => d.hours))
  const totalHoursThisWeek = Math.round(weeklyActivity.reduce((acc, d) => acc + d.hours, 0) * 10) / 10

  return (
    <div className="p-4 md:p-8 max-w-[1200px] mx-auto">
      {/* Header */}
      <header className="mb-8">
        <h1 className="font-geist text-2xl font-bold tracking-tight text-on-surface flex items-center gap-2">
          <TrendingUp size={24} className="text-primary-light" />
          Progress Analytics
        </h1>
        <p className="text-sm text-on-surface-variant font-inter mt-1">
          Detailed breakdown of your learning journey
        </p>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            className="bento-card p-5"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <div className={`w-9 h-9 rounded-lg border ${stat.bg} flex items-center justify-center mb-3`}>
              <stat.icon size={18} className={stat.color} />
            </div>
            <p className="text-[11px] text-on-surface-variant uppercase tracking-widest font-geist mb-1">
              {stat.label}
            </p>
            <p className={`text-2xl font-geist font-bold ${stat.color}`}>
              {stat.value}
              {stat.unit && (
                <span className="text-sm text-on-surface-variant font-normal ml-1">
                  {stat.unit}
                </span>
              )}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Weekly Bar Chart */}
      <motion.div
        className="bento-card p-6 mb-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <div className="flex justify-between items-center mb-6">
          <h2 className="font-geist font-semibold text-sm text-on-surface">
            Weekly Activity
          </h2>
          <span className="text-xs text-on-surface-variant font-inter">Last 7 days</span>
        </div>
        <div className="flex items-end gap-3 h-40">
          {weeklyActivity.map((day, i) => (
            <div key={day.day} className="flex-1 flex flex-col items-center gap-2">
              <motion.div
                className="w-full rounded-t-md gradient-progress relative overflow-hidden"
                style={{ minHeight: 4 }}
                initial={{ height: 0 }}
                animate={{ height: `${(day.hours / maxHours) * 140}px` }}
                transition={{ delay: 0.5 + i * 0.07, duration: 0.6, ease: 'easeOut' }}
              >
                <div className="absolute inset-0 opacity-30 bg-white/10" />
              </motion.div>
              <span className="text-[10px] text-on-surface-variant font-geist">
                {day.day}
              </span>
            </div>
          ))}
        </div>
        <div className="mt-4 flex justify-between text-xs text-on-surface-variant font-inter">
          <span>Total: {totalHoursThisWeek}h this week</span>
          <span>↑ Dynamic velocity</span>
        </div>
      </motion.div>

      {/* Course Progress Details */}
      <motion.div
        className="bento-card p-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        <h2 className="font-geist font-semibold text-sm text-on-surface mb-5">
          Course Progress Details
        </h2>
        {totalCourses === 0 ? (
          <div className="text-center py-6 border border-dashed border-outline rounded-lg">
            <p className="text-sm text-on-surface-variant font-inter">
              No active courses found. Go to the Courses tab to add one!
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {courses.map((course, i) => {
              const config = getCourseConfig(course)
              const modulesCompleted = Math.round((course.progress / 100) * config.modulesTotal)
              const gradient = getCourseGradient(course.title)

              return (
                <div key={course.id} className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-on-surface font-geist font-medium">
                      {course.title}
                    </span>
                    <span className="text-on-surface-variant font-inter">
                      {modulesCompleted} / {config.modulesTotal} modules · {course.progress}%
                    </span>
                  </div>
                  <div className="h-2 bg-surface-container-high rounded-full overflow-hidden">
                    <motion.div
                      className={`h-full rounded-full bg-gradient-to-r ${gradient}`}
                      initial={{ width: 0 }}
                      animate={{ width: `${course.progress}%` }}
                      transition={{ delay: 0.7 + i * 0.1, duration: 1, ease: 'easeOut' }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </motion.div>
    </div>
  )
}
