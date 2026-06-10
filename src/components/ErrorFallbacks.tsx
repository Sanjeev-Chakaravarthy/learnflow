'use client'

import ErrorState from '@/components/ErrorState'
import { useRouter } from 'next/navigation'

export function CoursesErrorFallback() {
  const router = useRouter()
  return (
    <ErrorState
      title="Unable to load courses"
      message="We could not connect to Supabase to retrieve your courses. Check your internet connection or database configuration."
      onRetry={() => router.refresh()}
    />
  )
}

export function DashboardErrorFallback() {
  const router = useRouter()
  return (
    <ErrorState
      title="Unable to load courses"
      message="We could not connect to Supabase to retrieve your dashboard data. Please check your Supabase configuration or connection."
      onRetry={() => router.refresh()}
    />
  )
}

export function ProgressErrorFallback() {
  const router = useRouter()
  return (
    <ErrorState
      title="Unable to load progress"
      message="We could not connect to Supabase to retrieve your progress statistics. Please check your Supabase configuration or connection."
      onRetry={() => router.refresh()}
    />
  )
}
