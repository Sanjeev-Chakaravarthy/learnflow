'use client'

import { motion } from 'framer-motion'

export default function LearningForecastCard() {
  return (
    <motion.article 
      className="bento-card col-span-1 md:col-span-2 lg:col-span-4 p-6 flex flex-col gap-4 cursor-pointer hover:border-secondary-light/50 hover:shadow-[0_0_20px_rgba(59,130,246,0.15)] transition-all duration-300"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        opacity: { duration: 0.4 },
        y: { type: 'spring', stiffness: 100, damping: 15 },
        delay: 0.4
      }}
      whileHover={{ 
        scale: 1.015,
        y: -3,
        transition: { type: 'spring', stiffness: 300, damping: 20 }
      }}
    >
      <h3 className="font-medium text-sm text-on-surface">Learning Forecast</h3>
      <div className="flex flex-col gap-4 mt-2">
        <div className="flex justify-between items-center">
          <div>
            <p className="text-xs text-on-surface-variant mb-1">Predicted Monthly XP</p>
            <p className="text-lg font-semibold">12,400</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-on-surface-variant mb-1">Growth</p>
            <p className="text-sm font-medium text-secondary">+12%</p>
          </div>
        </div>
        <div className="bg-surface-container rounded p-3 border border-outline">
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs text-on-surface-variant">Consistency Score</span>
            <span className="text-xs font-medium text-on-surface">94%</span>
          </div>
          <div className="w-full bg-[#111526] rounded-full h-1 overflow-hidden">
            <motion.div
              className="bg-primary h-full rounded-full progress-bar-fill"
              style={{ width: '94%' }}
              initial={{ width: 0 }}
              animate={{ width: '94%' }}
              transition={{ duration: 1, ease: 'easeInOut' }}
            />
          </div>
        </div>
      </div>
    </motion.article>
  )
}
