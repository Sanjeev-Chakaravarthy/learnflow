import { SkeletonWeeklyActivityChart, SkeletonCourseProgressDetails } from '@/components/SkeletonCard'

export default function ProgressLoading() {
  return (
    <div className="p-4 md:p-8 max-w-[1200px] mx-auto">
      {/* Header Skeleton */}
      <div className="space-y-2 mb-8">
        <div className="skeleton h-8 w-48 rounded animate-pulse" />
        <div className="skeleton h-4 w-64 rounded animate-pulse" />
      </div>

      {/* Stats Cards Row Skeletons */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="bento-card p-5 space-y-3 animate-pulse">
            <div className="skeleton h-9 w-9 rounded-lg" />
            <div className="skeleton h-3 w-20 rounded" />
            <div className="skeleton h-8 w-16 rounded" />
          </div>
        ))}
      </div>

      {/* Weekly Activity Chart Loader */}
      <SkeletonWeeklyActivityChart />

      {/* Course Progress Details List Loader */}
      <SkeletonCourseProgressDetails />
    </div>
  )
}
