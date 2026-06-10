import { SkeletonCourseCard } from '@/components/SkeletonCard'

export default function CoursesLoading() {
  return (
    <div className="p-4 md:p-8 max-w-[1200px] mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div className="space-y-2">
          <div className="skeleton h-8 w-32 rounded" />
          <div className="skeleton h-4 w-52 rounded" />
        </div>
        <div className="skeleton h-10 w-64 rounded-lg" />
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="bento-card p-4 text-center space-y-2">
            <div className="skeleton h-8 w-12 mx-auto rounded" />
            <div className="skeleton h-3 w-20 mx-auto rounded" />
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {[...Array(4)].map((_, i) => (
          <SkeletonCourseCard key={i} />
        ))}
      </div>
    </div>
  )
}
