'use client'

import { motion } from 'framer-motion'

interface LearningIntelligenceCardProps {
  recommendedCourse?: string
  completionRate?: number
  focusHours?: number
}

export default function LearningIntelligenceCard({
  recommendedCourse = 'Advanced Server Components',
  completionRate = 92,
  focusHours = 0,
}: LearningIntelligenceCardProps) {
  // Compute study velocity comparison text
  const velocityText = focusHours > 20 ? 'High' : 'Normal'
  const velocityRate = focusHours > 20 ? '+24%' : '+8%'

  return (
    <motion.article 
      className="bento-card col-span-1 md:col-span-1 lg:col-span-4 row-span-2 p-6 flex flex-col cursor-pointer hover:border-secondary-light/50 hover:shadow-[0_0_20px_rgba(59,130,246,0.15)] transition-all duration-300"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        opacity: { duration: 0.4 },
        y: { type: 'spring', stiffness: 100, damping: 15 },
        delay: 0.2
      }}
      whileHover={{ 
        scale: 1.015,
        y: -3,
        transition: { type: 'spring', stiffness: 300, damping: 20 }
      }}
    >
      <div className="flex justify-between items-start mb-4">
        <h3 className="font-semibold text-sm flex items-center gap-2">
          <span className="material-symbols-outlined text-[18px] text-secondary">hub</span>
          Learning Intelligence System
        </h3>
        <span className="bg-secondary/10 text-secondary text-[10px] px-2 py-0.5 rounded-full font-medium uppercase tracking-wider border border-secondary/20">
          Active
        </span>
      </div>

      <div className="flex-1 flex flex-col justify-center items-center py-4 min-h-[160px] relative">
        <div className="absolute inset-0 bg-secondary/5 blur-3xl rounded-full" />
        <svg className="w-full h-40 relative z-10" fill="none" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
          <circle cx="50" cy="50" r="35" stroke="#303444" strokeDasharray="1 4" strokeWidth="0.5" />
          <circle cx="50" cy="50" r="20" stroke="#303444" strokeDasharray="2 2" strokeWidth="0.5" />
          <g className="nodes">
            <circle cx="50" cy="15" fill="#6d3bd7" r="2.5" />
            <circle cx="85" cy="50" fill="#0566d9" r="2.5" />
            <circle cx="50" cy="85" fill="#4cd7f6" r="2.5" />
            <circle cx="15" cy="50" fill="#ffb4ab" r="2.5" />
            <circle cx="30" cy="30" fill="#6d3bd7" r="1.5" />
            <circle cx="70" cy="70" fill="#0566d9" r="1.5" />
            <circle cx="50" cy="50" fill="#dfe1f6" r="4" />
          </g>
          <g opacity="0.6" stroke="#303444" strokeWidth={0.5}>
            <path d="M50 15 L50 50 M85 50 L50 50 M50 85 L50 50 M15 50 L50 50 M30 30 L50 50 M70 70 L50 50" />
            <path d="M50 15 L85 50 L50 85 L15 50 Z" />
          </g>
        </svg>
      </div>

      <div className="mt-auto space-y-2">
        <div className="p-3 rounded-lg bg-surface-container-high border border-outline hover:border-secondary/50 transition-colors cursor-pointer group">
          <div className="flex justify-between items-center mb-1">
            <p className="text-[9px] text-on-surface-variant uppercase tracking-widest">Recommended</p>
            <span className="text-[9px] text-secondary font-bold uppercase">High Priority</span>
          </div>
          <p className="text-sm font-semibold text-on-surface group-hover:text-secondary transition-colors truncate">
            {recommendedCourse}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div className="p-2 rounded border border-outline/50 bg-surface-container/30">
            <p className="text-[9px] text-on-surface-variant uppercase mb-1">Velocity</p>
            <p className="text-xs font-bold text-secondary">{velocityRate} {velocityText.toLowerCase()}</p>
          </div>
          <div className="p-2 rounded border border-outline/50 bg-surface-container/30">
            <p className="text-[9px] text-on-surface-variant uppercase mb-1">Completion</p>
            <p className="text-xs font-bold text-on-surface">{completionRate}%</p>
          </div>
        </div>

        <div className="flex justify-between items-center py-2 px-1 border-t border-outline/50">
          <span className="text-xs text-on-surface-variant">Mastery Timeline</span>
          <span className="text-xs font-medium text-primary">Dynamic</span>
        </div>
      </div>
    </motion.article>
  )
}
