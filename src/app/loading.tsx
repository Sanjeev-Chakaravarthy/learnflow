import { DashboardSkeleton } from '@/components/SkeletonCard'

export default function Loading() {
  return (
    <div className="p-4 md:p-8 max-w-[1200px] mx-auto">
      <div className="flex justify-between items-center mb-6">
        <div className="space-y-2">
          <div className="skeleton h-6 w-24 rounded" />
          <div className="skeleton h-4 w-48 rounded" />
        </div>
        <div className="flex gap-2">
          <div className="skeleton h-10 w-28 rounded-lg" />
          <div className="skeleton h-10 w-28 rounded-lg" />
        </div>
      </div>
      <DashboardSkeleton />
    </div>
  )
}
