'use client'

import { motion } from 'framer-motion'
import { Course } from '@/types'

interface CourseCardProps {
  course: Course
  index?: number
}

export interface CourseConfig {
  icon: string
  colorClass: string
  gradientColor: string
  ringColor: string
  badgeClass: string
  badgeText: string
  estCompletion: string
  modulesTotal: number
  opacity: string
  hoverGlowClass: string
}

export function getCourseConfig(course: Course): CourseConfig {
  const titleLower = course.title.toLowerCase()
  
  if (titleLower.includes('react')) {
    return {
      icon: 'code',
      colorClass: 'text-primary',
      gradientColor: 'bg-primary',
      ringColor: 'focus-visible:ring-primary',
      badgeClass: 'bg-primary/10 border-primary/20 text-primary',
      badgeText: 'Advanced',
      estCompletion: 'Oct 24',
      modulesTotal: 18,
      opacity: 'rgba(109, 59, 215, 0.1)',
      hoverGlowClass: 'hover:border-primary/50 hover:shadow-[0_0_20px_rgba(139,92,246,0.15)]'
    }
  } else if (titleLower.includes('next.js') || titleLower.includes('nextjs')) {
    return {
      icon: 'terminal',
      colorClass: 'text-secondary',
      gradientColor: 'bg-secondary',
      ringColor: 'focus-visible:ring-secondary',
      badgeClass: 'bg-secondary/10 border-secondary/20 text-secondary',
      badgeText: 'Intermediate',
      estCompletion: 'Nov 12',
      modulesTotal: 12,
      opacity: 'rgba(149, 142, 160, 0.1)',
      hoverGlowClass: 'hover:border-secondary/50 hover:shadow-[0_0_20px_rgba(59,130,246,0.15)]'
    }
  } else if (titleLower.includes('typescript')) {
    return {
      icon: 'javascript',
      colorClass: 'text-cyan-400',
      gradientColor: 'bg-cyan-400',
      ringColor: 'focus-visible:ring-cyan-400',
      badgeClass: 'bg-cyan-500/10 border-cyan-500/20 text-cyan-400',
      badgeText: 'Advanced',
      estCompletion: 'Sep 30',
      modulesTotal: 25,
      opacity: 'rgba(5, 102, 217, 0.1)',
      hoverGlowClass: 'hover:border-cyan-500/50 hover:shadow-[0_0_20px_rgba(6,182,212,0.15)]'
    }
  } else {
    // default (System Design or custom)
    return {
      icon: 'account_tree',
      colorClass: 'text-amber-400',
      gradientColor: 'bg-amber-400',
      ringColor: 'focus-visible:ring-amber-400',
      badgeClass: 'bg-amber-500/10 border-amber-500/20 text-amber-400',
      badgeText: 'Expert',
      estCompletion: 'Dec 01',
      modulesTotal: 14,
      opacity: 'rgba(223, 225, 246, 0.05)',
      hoverGlowClass: 'hover:border-amber-500/50 hover:shadow-[0_0_20px_rgba(245,158,11,0.15)]'
    }
  }
}

export default function CourseCard({ course, index = 0 }: CourseCardProps) {
  const config = getCourseConfig(course)
  const modulesCompleted = Math.round((course.progress / 100) * config.modulesTotal)

  return (
    <motion.article
      className={`bento-card p-5 group cursor-pointer flex flex-col h-full bg-gradient-to-b from-surface to-surface-container focus-visible:ring-2 ${config.ringColor} focus-visible:outline-none ${config.hoverGlowClass} transition-all duration-300`}
      style={{
        background: `radial-gradient(at top left, ${config.opacity}, transparent 60%), #0a0d1c`
      }}
      tabIndex={0}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        opacity: { duration: 0.4 },
        y: { type: 'spring', stiffness: 100, damping: 15 },
        delay: 0.5 + index * 0.05 
      }}
      whileHover={{ 
        scale: 1.02, 
        y: -4,
        transition: { type: 'spring', stiffness: 300, damping: 20 }
      }}
    >
      <div className="flex justify-between items-start mb-4">
        <div className={`w-8 h-8 rounded bg-surface-container-high border border-outline flex items-center justify-center group-hover:scale-110 transition-transform`}>
          <span className={`material-symbols-outlined ${config.colorClass} text-[18px]`}>
            {config.icon}
          </span>
        </div>
        <span className={`${config.badgeClass} px-1.5 py-0.5 rounded text-[9px] font-medium uppercase tracking-wider`}>
          {config.badgeText}
        </span>
      </div>

      <div className="mb-6">
        <h4 className="text-sm font-medium text-on-surface tracking-tight mb-1 group-hover:text-primary transition-colors">
          {course.title}
        </h4>
        <p className="text-xs text-on-surface-variant font-inter">Est. Completion: {config.estCompletion}</p>
      </div>

      <div className="mt-auto">
        <div className="flex justify-between text-[10px] font-medium mb-2">
          <span className="text-on-surface">Velocity: {course.progress}%</span>
          <span className="text-on-surface-variant">
            {modulesCompleted}/{config.modulesTotal}
          </span>
        </div>
        <div className="w-full bg-surface-container-high rounded-full overflow-hidden h-1.5">
          <motion.div
            className={`h-full rounded-full ${config.gradientColor} progress-bar-fill`}
            initial={{ width: 0 }}
            animate={{ width: `${course.progress}%` }}
            transition={{ duration: 1, ease: 'easeInOut' }}
          />
        </div>
      </div>
    </motion.article>
  )
}
