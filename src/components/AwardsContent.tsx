'use client'

import { motion } from 'framer-motion'
import { Trophy, Zap, Flame, Target, Code, Star, Clock, BookOpen, LucideIcon } from 'lucide-react'

interface Achievement {
  id: string
  title: string
  description: string
  icon_name: string
  category: string
  earned: boolean
  earnedAt: string | null
}

interface AwardsContentProps {
  achievements: Achievement[]
  stats: {
    level: number
    currentXP: number
    maxXP: number
  }
}

const ICON_MAP: Record<string, LucideIcon> = {
  'book-open': BookOpen,
  'flame': Flame,
  'zap': Zap,
  'code': Code,
  'clock': Clock,
  'target': Target,
  'star': Star,
  'trophy': Trophy,
}

function getCategoryColor(category: string, earned: boolean): string {
  if (!earned) return 'text-on-surface-variant bg-surface-container border-outline'
  
  switch (category) {
    case 'learning':
      return 'text-primary-light bg-primary/10 border-primary/20'
    case 'streak':
      return 'text-error bg-error/10 border-error/20 font-semibold'
    case 'speed':
      return 'text-tertiary bg-tertiary/10 border-tertiary/20'
    case 'completion':
    default:
      return 'text-secondary-light bg-secondary/10 border-secondary/20'
  }
}

export default function AwardsContent({ achievements, stats }: AwardsContentProps) {
  const earned = achievements.filter((a) => a.earned)
  const locked = achievements.filter((a) => !a.earned)
  const progressPercent = Math.round((stats.currentXP / stats.maxXP) * 100)
  const xpRemaining = stats.maxXP - stats.currentXP

  return (
    <div className="p-4 md:p-8 max-w-[1200px] mx-auto pb-24 md:pb-8">
      {/* Header */}
      <header className="mb-8">
        <h1 className="font-geist text-2xl font-bold tracking-tight text-on-surface flex items-center gap-2">
          <Trophy size={24} className="text-tertiary" />
          Awards & Achievements
        </h1>
        <p className="text-sm text-on-surface-variant font-inter mt-1">
          Your learning milestones and badges
        </p>
      </header>

      {/* XP Bar */}
      <motion.div
        className="bento-card p-6 mb-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="font-geist font-semibold text-on-surface">Level {stats.level}</h2>
            <p className="text-xs text-on-surface-variant font-inter">
              {stats.currentXP} / {stats.maxXP} XP to Level {stats.level + 1}
            </p>
          </div>
          <div className="text-right">
            <p className="text-2xl font-geist font-bold text-on-surface">
              {stats.currentXP + (stats.level - 1) * stats.maxXP}
            </p>
            <p className="text-xs text-on-surface-variant font-inter">Total XP</p>
          </div>
        </div>
        <div className="h-3 bg-surface-container-high rounded-full overflow-hidden">
          <motion.div
            className="h-full rounded-full gradient-progress"
            initial={{ width: 0 }}
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 1.5, ease: 'easeOut', delay: 0.3 }}
          />
        </div>
        <p className="text-[11px] text-on-surface-variant font-inter mt-2">
          {xpRemaining} XP to next level
        </p>
      </motion.div>

      {/* Earned Achievements */}
      <div className="mb-8">
        <h2 className="font-geist font-semibold text-sm text-on-surface mb-4 flex items-center gap-2">
          <span className="w-1 h-4 bg-gradient-to-b from-tertiary to-primary rounded-full" />
          Earned ({earned.length})
        </h2>
        {earned.length === 0 ? (
          <div className="bento-card p-8 text-center text-sm text-on-surface-variant font-inter border border-dashed border-outline rounded-lg">
            No achievements unlocked yet. Keep studying to unlock your first badge!
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {earned.map((achievement, i) => {
              const Icon = ICON_MAP[achievement.icon_name] || Trophy
              const colorClass = getCategoryColor(achievement.category, true)
              return (
                <motion.div
                  key={achievement.id}
                  className="bento-card p-4 flex flex-col items-center text-center gap-3 cursor-pointer"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.08 }}
                  whileHover={{ scale: 1.05, y: -2 }}
                >
                  <div className={`w-12 h-12 rounded-2xl border flex items-center justify-center ${colorClass}`}>
                    <Icon size={22} />
                  </div>
                  <div>
                    <h3 className="font-geist font-semibold text-xs text-on-surface">{achievement.title}</h3>
                    <p className="text-[10px] text-on-surface-variant font-inter mt-0.5">{achievement.description}</p>
                  </div>
                  {achievement.earnedAt && (
                    <span className="text-[9px] text-on-surface-variant font-geist uppercase tracking-wider">
                      {achievement.earnedAt}
                    </span>
                  )}
                </motion.div>
              )
            })}
          </div>
        )}
      </div>

      {/* Locked Achievements */}
      <div>
        <h2 className="font-geist font-semibold text-sm text-on-surface mb-4 flex items-center gap-2">
          <span className="w-1 h-4 bg-outline rounded-full" />
          Locked ({locked.length})
        </h2>
        {locked.length === 0 ? (
          <div className="bento-card p-8 text-center text-sm text-on-surface-variant font-inter border border-dashed border-outline rounded-lg">
            Congratulations! You have unlocked all achievements! 🎉
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {locked.map((achievement, i) => {
              const Icon = ICON_MAP[achievement.icon_name] || Trophy
              return (
                <motion.div
                  key={achievement.id}
                  className="bento-card p-4 flex flex-col items-center text-center gap-3 opacity-40 cursor-default"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.4 }}
                  transition={{ delay: 0.2 + i * 0.05 }}
                >
                  <div className="w-12 h-12 rounded-2xl border border-outline bg-surface-container flex items-center justify-center grayscale">
                    <Icon size={22} className="text-on-surface-variant" />
                  </div>
                  <div>
                    <h3 className="font-geist font-semibold text-xs text-on-surface-variant">{achievement.title}</h3>
                    <p className="text-[10px] text-on-surface-variant font-inter mt-0.5">{achievement.description}</p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
