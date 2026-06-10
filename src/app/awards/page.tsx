'use client'

import { motion } from 'framer-motion'
import { Trophy, Zap, Flame, Target, Code, Star, Clock, BookOpen } from 'lucide-react'

const achievements = [
  {
    id: '1', title: 'First Steps', description: 'Complete your first module', icon: BookOpen,
    earned: true, earnedAt: '2 weeks ago', category: 'learning', color: 'text-primary-light bg-primary/10 border-primary/20',
  },
  {
    id: '2', title: 'Week Warrior', description: '7-day learning streak', icon: Flame,
    earned: true, earnedAt: '1 week ago', category: 'streak', color: 'text-error bg-error/10 border-error/20',
  },
  {
    id: '3', title: 'Speed Coder', description: 'Complete a module in under 2 hours', icon: Zap,
    earned: true, earnedAt: '5 days ago', category: 'speed', color: 'text-tertiary bg-tertiary/10 border-tertiary/20',
  },
  {
    id: '4', title: 'React Master', description: 'Complete the React Patterns course', icon: Code,
    earned: false, earnedAt: null, category: 'completion', color: 'text-secondary-light bg-secondary/10 border-secondary/20',
  },
  {
    id: '5', title: 'Centurion', description: '100+ hours of focus time', icon: Clock,
    earned: true, earnedAt: '3 days ago', category: 'learning', color: 'text-on-surface bg-surface-container border-outline',
  },
  {
    id: '6', title: 'Sharpshooter', description: '90%+ score on all quizzes', icon: Target,
    earned: false, earnedAt: null, category: 'completion', color: 'text-primary-light bg-primary/10 border-primary/20',
  },
  {
    id: '7', title: 'Shooting Star', description: 'Reach Level 10', icon: Star,
    earned: true, earnedAt: '1 month ago', category: 'learning', color: 'text-tertiary bg-tertiary/10 border-tertiary/20',
  },
  {
    id: '8', title: 'Champion', description: 'Earn 5 achievements', icon: Trophy,
    earned: true, earnedAt: '2 days ago', category: 'completion', color: 'text-error bg-error/10 border-error/20',
  },
]

export default function AwardsPage() {
  const earned = achievements.filter((a) => a.earned)
  const locked = achievements.filter((a) => !a.earned)

  return (
    <div className="p-4 md:p-8 max-w-[1200px] mx-auto">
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
            <h2 className="font-geist font-semibold text-on-surface">Level 12</h2>
            <p className="text-xs text-on-surface-variant font-inter">2,450 / 3,000 XP to Level 13</p>
          </div>
          <div className="text-right">
            <p className="text-2xl font-geist font-bold text-on-surface">2,450</p>
            <p className="text-xs text-on-surface-variant font-inter">Total XP</p>
          </div>
        </div>
        <div className="h-3 bg-surface-container-high rounded-full overflow-hidden">
          <motion.div
            className="h-full rounded-full gradient-progress"
            initial={{ width: 0 }}
            animate={{ width: '81.6%' }}
            transition={{ duration: 1.5, ease: 'easeOut', delay: 0.3 }}
          />
        </div>
        <p className="text-[11px] text-on-surface-variant font-inter mt-2">
          550 XP to next level
        </p>
      </motion.div>

      {/* Earned Achievements */}
      <div className="mb-8">
        <h2 className="font-geist font-semibold text-sm text-on-surface mb-4 flex items-center gap-2">
          <span className="w-1 h-4 bg-gradient-to-b from-tertiary to-primary rounded-full" />
          Earned ({earned.length})
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {earned.map((achievement, i) => (
            <motion.div
              key={achievement.id}
              className="bento-card p-4 flex flex-col items-center text-center gap-3 cursor-pointer"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ scale: 1.05, y: -2 }}
            >
              <div className={`w-12 h-12 rounded-2xl border flex items-center justify-center ${achievement.color}`}>
                <achievement.icon size={22} />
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
          ))}
        </div>
      </div>

      {/* Locked Achievements */}
      <div>
        <h2 className="font-geist font-semibold text-sm text-on-surface mb-4 flex items-center gap-2">
          <span className="w-1 h-4 bg-outline rounded-full" />
          Locked ({locked.length})
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {locked.map((achievement, i) => (
            <motion.div
              key={achievement.id}
              className="bento-card p-4 flex flex-col items-center text-center gap-3 opacity-40 cursor-default"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              transition={{ delay: 0.5 + i * 0.08 }}
            >
              <div className="w-12 h-12 rounded-2xl border border-outline bg-surface-container flex items-center justify-center grayscale">
                <achievement.icon size={22} className="text-on-surface-variant" />
              </div>
              <div>
                <h3 className="font-geist font-semibold text-xs text-on-surface-variant">{achievement.title}</h3>
                <p className="text-[10px] text-on-surface-variant font-inter mt-0.5">{achievement.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
