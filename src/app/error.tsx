'use client'

import { useEffect } from 'react'
import ErrorState from '@/components/ErrorState'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error('Dashboard error:', error)
  }, [error])

  return (
    <div className="p-4 md:p-8 max-w-[1200px] mx-auto">
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <ErrorState
          title="Dashboard Unavailable"
          message={error.message || 'We could not load your dashboard. Please try again.'}
          onRetry={reset}
        />
      </div>
    </div>
  )
}
