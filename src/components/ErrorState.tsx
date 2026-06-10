'use client'

import { motion } from 'framer-motion'
import { AlertTriangle, RefreshCw } from 'lucide-react'

interface ErrorStateProps {
  title?: string
  message?: string
  onRetry?: () => void
}

export default function ErrorState({
  title = 'Something went wrong',
  message = 'We could not load your data. Please try again.',
  onRetry,
}: ErrorStateProps) {
  return (
    <motion.div
      className="bento-card p-8 flex flex-col items-center justify-center text-center gap-4 min-h-[200px]"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
    >
      <div className="w-12 h-12 rounded-full bg-error-container/20 border border-error/20 flex items-center justify-center">
        <AlertTriangle size={20} className="text-error" />
      </div>
      <div>
        <h3 className="font-geist font-semibold text-on-surface mb-1">{title}</h3>
        <p className="text-sm text-on-surface-variant font-inter max-w-xs">{message}</p>
      </div>
      {onRetry && (
        <button
          onClick={onRetry}
          className="flex items-center gap-2 px-4 py-2 rounded-lg border border-outline text-on-surface-variant hover:text-on-surface hover:border-outline-variant transition-all text-sm font-geist font-medium"
          id="error-retry-btn"
        >
          <RefreshCw size={14} />
          Try Again
        </button>
      )}
    </motion.div>
  )
}

export function EmptyState({
  icon: Icon,
  title,
  message,
  action,
}: {
  icon?: React.ElementType
  title: string
  message?: string
  action?: React.ReactNode
}) {
  return (
    <motion.div
      className="flex flex-col items-center justify-center text-center gap-4 py-16"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
    >
      {Icon && (
        <div className="w-16 h-16 rounded-2xl bg-surface-container border border-outline flex items-center justify-center">
          <Icon size={28} className="text-on-surface-variant" />
        </div>
      )}
      <div>
        <h3 className="font-geist font-semibold text-on-surface mb-1">{title}</h3>
        {message && (
          <p className="text-sm text-on-surface-variant font-inter max-w-xs">{message}</p>
        )}
      </div>
      {action}
    </motion.div>
  )
}
