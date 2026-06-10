'use client'

import { motion } from 'framer-motion'
import { useMemo } from 'react'

const CELLS_COUNT = 182 // ~6 months of data
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun']

interface ContributionHeatmapProps {
  cells?: {
    id: number
    date: string
    level: 0 | 1 | 2 | 3 | 4
  }[]
}

const MOCK_LEVELS = [0, 0, 0, 1, 1, 1, 2, 2, 3, 3, 4] as const

function generateFallbackCells() {
  return Array.from({ length: CELLS_COUNT }, (_, i) => {
    const level = MOCK_LEVELS[Math.floor(Math.random() * MOCK_LEVELS.length)]
    return { id: i, date: '', level }
  })
}

export default function ContributionHeatmap({ cells: propCells }: ContributionHeatmapProps) {
  const cells = useMemo(() => propCells || generateFallbackCells(), [propCells])

  // Calculate stats dynamically
  const activeDays = cells.filter((c) => c.level > 0).length
  const totalSessions = activeDays * 2
  const avgHours = activeDays > 0 ? (activeDays * 0.8 / 30).toFixed(1) : '0.0'

  return (
    <motion.article 
      className="bento-card col-span-1 md:col-span-1 lg:col-span-8 p-6 flex flex-col justify-center overflow-hidden cursor-pointer hover:border-primary-light/50 hover:shadow-[0_0_20px_rgba(139,92,246,0.15)] transition-all duration-300"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        opacity: { duration: 0.4 },
        y: { type: 'spring', stiffness: 100, damping: 15 },
        delay: 0.3
      }}
      whileHover={{ 
        scale: 1.015,
        y: -3,
        transition: { type: 'spring', stiffness: 300, damping: 20 }
      }}
    >
      <div className="flex justify-between items-end mb-6">
        <div>
          <h3 className="font-medium text-sm text-on-surface mb-1">Contribution Activity</h3>
          <div className="flex items-baseline gap-2">
            <p className="text-xl font-semibold tracking-tight">
              {totalSessions} <span className="text-xs font-normal text-on-surface-variant">sessions</span>
            </p>
            <span className="text-xs text-on-surface-variant hidden sm:inline">| Avg: {avgHours}h/day</span>
          </div>
        </div>
        <div className="flex items-center gap-2 text-[10px] text-on-surface-variant">
          <span className="hidden sm:inline">Less</span>
          <div className="w-2.5 h-2.5 rounded-sm bg-[#111526]"></div>
          <div className="w-2.5 h-2.5 rounded-sm bg-primary/20"></div>
          <div className="w-2.5 h-2.5 rounded-sm bg-primary/40"></div>
          <div className="w-2.5 h-2.5 rounded-sm bg-primary/70"></div>
          <div className="w-2.5 h-2.5 rounded-sm bg-primary"></div>
          <span className="hidden sm:inline">More</span>
        </div>
      </div>
      
      <div className="flex text-[10px] text-on-surface-variant mb-2 justify-between px-1">
        {MONTHS.map((m) => (
          <span key={m} className="">
            {m}
          </span>
        ))}
      </div>

      <div className="heatmap-grid w-full" id="activity-heatmap">
        {cells.map((cell, i) => (
          <motion.div
            key={cell.id}
            className={`heatmap-cell ${cell.level > 0 ? `level-${cell.level}` : ''}`}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              delay: Math.min(i * 0.002 + 0.4, 0.8),
              duration: 0.15,
            }}
          />
        ))}
      </div>
    </motion.article>
  )
}
