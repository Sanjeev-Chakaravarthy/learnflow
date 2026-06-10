'use client'

import { motion } from 'framer-motion'

interface HeroCardProps {
  userName?: string
  level?: number
  currentXP?: number
  maxXP?: number
  modulesCompleted?: number
  focusHours?: number
  streakDays?: number
}

export default function HeroCard({
  userName = 'Sanjeev',
  level = 12,
  currentXP = 2450,
  maxXP = 3000,
  modulesCompleted = 86,
  focusHours = 124,
  streakDays = 14,
}: HeroCardProps) {
  const progressPercent = Math.round((currentXP / maxXP) * 100)

  return (
    <motion.article 
      className="bento-card col-span-1 md:col-span-2 lg:col-span-8 row-span-2 p-6 md:p-8 flex flex-col justify-between min-h-[320px] cursor-pointer hover:border-primary-light/50 hover:shadow-[0_0_20px_rgba(139,92,246,0.15)] transition-all duration-300"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        opacity: { duration: 0.4 },
        y: { type: 'spring', stiffness: 100, damping: 15 },
        delay: 0.1
      }}
      whileHover={{ 
        scale: 1.015,
        y: -3,
        transition: { type: 'spring', stiffness: 300, damping: 20 }
      }}
    >
      <div
        className="shader-bg"
        style={{
          background:
            'radial-gradient(circle at 20% 30%, rgba(109, 59, 215, 0.3), transparent 70%), radial-gradient(circle at 80% 70%, rgba(5, 102, 217, 0.25), transparent 70%), radial-gradient(circle at 50% 50%, rgba(76, 215, 246, 0.1), transparent 80%)',
          opacity: 0.8,
        }}
      />
      <div className="hero-content flex flex-col md:flex-row justify-between items-start gap-8 md:gap-12 h-full relative z-10">
        <div className="flex flex-col justify-between h-full max-w-lg">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container border border-outline mb-6 md:mb-8">
              <span
                className="material-symbols-outlined text-[14px] animate-flame"
                style={{ fontVariationSettings: '"FILL" 1' }}
              >
                local_fire_department
              </span>
              <span className="text-xs font-medium tracking-wide text-on-surface">
                🔥 {streakDays}-Day Velocity Streak
              </span>
            </div>
            
            <h2 className="font-headline-lg text-4xl lg:text-5xl font-bold text-white mb-4 tracking-tighter leading-tight">
              Welcome back,
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-[#06b6d4]">
                {userName}
              </span>
            </h2>
            <p className="font-body-lg text-base md:text-lg text-on-surface-variant max-w-md leading-relaxed">
              Your cognitive load is optimal today. Recommend focusing on{' '}
              <span className="text-on-surface font-medium">
                Advanced React Performance
              </span>
              .
            </p>
          </div>
          
          <div className="mt-8 md:mt-10 flex items-center gap-8 md:gap-10">
            <div className="flex flex-col gap-1">
              <span className="text-2xl md:text-3xl font-semibold text-on-surface tracking-tight">
                {modulesCompleted}
              </span>
              <span className="text-[10px] text-on-surface-variant uppercase tracking-widest font-medium">
                Modules
              </span>
            </div>
            <div className="w-px h-10 bg-outline" />
            <div className="flex flex-col gap-1">
              <span className="text-2xl md:text-3xl font-semibold text-on-surface tracking-tight">
                {focusHours}
                <span className="text-sm text-on-surface-variant ml-1">h</span>
              </span>
              <span className="text-[10px] text-on-surface-variant uppercase tracking-widest font-medium">
                Focus Time
              </span>
            </div>
          </div>
        </div>

        <div className="relative w-40 h-40 md:w-48 md:h-48 shrink-0 flex items-center justify-center self-center md:self-start">
          <svg
            className="circular-chart primary w-full h-full transform -rotate-90"
            viewBox="0 0 36 36"
          >
            <defs>
              <linearGradient id="primaryGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#8b5cf6" />
                <stop offset="100%" stopColor="#06b6d4" />
              </linearGradient>
            </defs>
            <path
              className="circle-bg"
              stroke="#1e293b"
              strokeWidth={2}
              fill="none"
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
            />
            <motion.path
              className="circle"
              stroke="url(#primaryGradient)"
              strokeWidth={2}
              strokeLinecap="round"
              fill="none"
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              strokeDasharray={`${progressPercent}, 100`}
              initial={{ strokeDasharray: '0, 100' }}
              animate={{ strokeDasharray: `${progressPercent}, 100` }}
              transition={{ duration: 1.2, ease: 'easeOut' }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="text-[10px] text-on-surface-variant uppercase tracking-widest font-medium mb-1">
              Level
            </span>
            <span className="text-3xl md:text-4xl font-bold text-on-surface tracking-tight">
              {level}
            </span>
            <span className="text-[10px] text-on-surface-variant mt-1">
              {currentXP} / {maxXP} XP
            </span>
          </div>
        </div>
      </div>
    </motion.article>
  )
}
