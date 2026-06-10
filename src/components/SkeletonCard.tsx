'use client'


export default function SkeletonCard({
  className = '',
  height = 'h-40',
}: {
  className?: string
  height?: string
}) {
  return (
    <div
      className={`bento-card ${height} ${className} overflow-hidden`}
      aria-hidden="true"
    >
      <div className="p-6 h-full flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <div className="skeleton w-8 h-8 rounded-lg" />
          <div className="flex-1 space-y-2">
            <div className="skeleton h-3 w-3/4 rounded" />
            <div className="skeleton h-2 w-1/2 rounded" />
          </div>
        </div>
        <div className="skeleton flex-1 rounded-lg" />
        <div className="skeleton h-2 w-full rounded" />
      </div>
    </div>
  )
}

export function SkeletonHeroCard() {
  return (
    <article
      className="bento-card col-span-1 md:col-span-2 lg:col-span-8 row-span-2 p-6 md:p-8 flex flex-col justify-between min-h-[320px] overflow-hidden"
      aria-hidden="true"
    >
      <div className="flex flex-col md:flex-row justify-between h-full gap-8 md:gap-12 relative z-10">
        <div className="flex-1 flex flex-col justify-between h-full">
          <div>
            {/* Streak badge skeleton */}
            <div className="skeleton h-[26px] w-[180px] rounded-full mb-6 md:mb-8" />
            
            {/* Title greeting skeletons */}
            <div className="skeleton h-10 w-60 rounded mb-2" />
            <div className="skeleton h-10 w-44 rounded mb-4" />
            
            {/* Recommendation text skeleton */}
            <div className="skeleton h-4 w-full max-w-[280px] rounded" />
          </div>
          
          {/* Bottom metrics stats row */}
          <div className="mt-8 md:mt-10 flex items-center gap-8 md:gap-10">
            <div className="flex flex-col gap-1.5">
              <div className="skeleton h-8 w-12 rounded" />
              <div className="skeleton h-2 w-16 rounded" />
            </div>
            <div className="w-px h-10 bg-outline/40" />
            <div className="flex flex-col gap-1.5">
              <div className="skeleton h-8 w-14 rounded" />
              <div className="skeleton h-2 w-16 rounded" />
            </div>
          </div>
        </div>

        {/* Level Ring circular progress skeleton */}
        <div className="relative w-40 h-40 md:w-48 md:h-48 shrink-0 flex items-center justify-center self-center md:self-start">
          <div className="w-full h-full rounded-full border-4 border-outline/20 flex items-center justify-center p-6">
            <div className="w-full h-full rounded-full bg-surface-container-high/50 skeleton animate-pulse flex flex-col items-center justify-center">
              <div className="skeleton h-2 w-10 mb-2 rounded" />
              <div className="skeleton h-8 w-14 mb-2 rounded" />
              <div className="skeleton h-2.5 w-20 rounded" />
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}

export function SkeletonLearningIntelligenceCard() {
  return (
    <article
      className="bento-card col-span-1 md:col-span-1 lg:col-span-4 row-span-2 p-6 flex flex-col justify-between min-h-[320px] overflow-hidden"
      aria-hidden="true"
    >
      {/* Header */}
      <div className="flex justify-between items-start mb-4">
        <div className="skeleton h-5 w-44 rounded" />
        <div className="skeleton h-[20px] w-[60px] rounded-full" />
      </div>

      {/* SVG Network Graph Animation Placeholder */}
      <div className="flex-1 flex flex-col justify-center items-center py-4 min-h-[160px] relative animate-pulse">
        <svg className="w-full h-40 opacity-15" fill="none" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="35" stroke="#303444" strokeDasharray="1 4" strokeWidth="0.5" />
          <circle cx="50" cy="50" r="20" stroke="#303444" strokeDasharray="2 2" strokeWidth="0.5" />
          <g className="nodes">
            <circle cx="50" cy="15" fill="#303444" r="2.5" />
            <circle cx="85" cy="50" fill="#303444" r="2.5" />
            <circle cx="50" cy="85" fill="#303444" r="2.5" />
            <circle cx="15" cy="50" fill="#303444" r="2.5" />
            <circle cx="30" cy="30" fill="#303444" r="1.5" />
            <circle cx="70" cy="70" fill="#303444" r="1.5" />
            <circle cx="50" cy="50" fill="#303444" r="4" />
          </g>
          <g stroke="#303444" strokeWidth={0.5}>
            <path d="M50 15 L50 50 M85 50 L50 50 M50 85 L50 50 M15 50 L50 50 M30 30 L50 50 M70 70 L50 50" />
            <path d="M50 15 L85 50 L50 85 L15 50 Z" />
          </g>
        </svg>
      </div>

      {/* Recommended Subcard, Stats columns, & Footer */}
      <div className="space-y-2 mt-auto">
        <div className="p-3 rounded-lg border border-outline bg-surface-container/50 space-y-1.5">
          <div className="flex justify-between items-center">
            <div className="skeleton h-2 w-16 rounded" />
            <div className="skeleton h-2 w-14 rounded" />
          </div>
          <div className="skeleton h-4 w-44 rounded" />
        </div>
        
        <div className="grid grid-cols-2 gap-2">
          <div className="p-2 rounded border border-outline/50 bg-surface-container/30 space-y-1.5">
            <div className="skeleton h-2 w-12 rounded" />
            <div className="skeleton h-3 w-16 rounded" />
          </div>
          <div className="p-2 rounded border border-outline/50 bg-surface-container/30 space-y-1.5">
            <div className="skeleton h-2 w-14 rounded" />
            <div className="skeleton h-3.5 w-10 rounded" />
          </div>
        </div>

        <div className="flex justify-between items-center py-2 px-1 border-t border-outline/50">
          <div className="skeleton h-3 w-20 rounded" />
          <div className="skeleton h-3 w-12 rounded" />
        </div>
      </div>
    </article>
  )
}

export function SkeletonContributionHeatmap() {
  return (
    <article
      className="bento-card col-span-1 md:col-span-1 lg:col-span-8 p-6 flex flex-col justify-center overflow-hidden min-h-[200px]"
      aria-hidden="true"
    >
      <div className="flex justify-between items-end mb-6">
        <div className="space-y-2">
          <div className="skeleton h-4.5 w-40 rounded" />
          <div className="flex items-center gap-2">
            <div className="skeleton h-6 w-24 rounded" />
            <div className="skeleton h-3 w-20 rounded" />
          </div>
        </div>
        {/* Legend */}
        <div className="skeleton h-3 w-40 rounded" />
      </div>

      {/* Month Labels */}
      <div className="flex justify-between px-1 mb-2">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="skeleton h-3 w-8 rounded" />
        ))}
      </div>

      {/* Heatmap Cell Grid */}
      <div className="grid grid-cols-[repeat(26,minmax(0,1fr))] gap-1.5 w-full mt-2">
        {[...Array(182)].map((_, i) => (
          <div
            key={i}
            className="aspect-square rounded-[2px] bg-[#111526]/50 skeleton animate-pulse"
            style={{
              animationDelay: `${(i % 13) * 0.05}s`,
              animationDuration: '1.5s',
            }}
          />
        ))}
      </div>
    </article>
  )
}

export function SkeletonLearningForecastCard() {
  return (
    <article
      className="bento-card col-span-1 md:col-span-2 lg:col-span-4 p-6 flex flex-col gap-4 min-h-[200px]"
      aria-hidden="true"
    >
      <div className="skeleton h-4 w-32 rounded" />
      <div className="flex flex-col gap-4 mt-2">
        <div className="flex justify-between items-center">
          <div className="space-y-1.5">
            <div className="skeleton h-3 w-28 rounded" />
            <div className="skeleton h-6 w-20 rounded" />
          </div>
          <div className="space-y-1.5 text-right">
            <div className="skeleton h-3 w-12 rounded" />
            <div className="skeleton h-5 w-10 rounded" />
          </div>
        </div>
        
        {/* Consistency Score box */}
        <div className="bg-surface-container rounded p-3 border border-outline space-y-3">
          <div className="flex justify-between items-center">
            <div className="skeleton h-3 w-24 rounded" />
            <div className="skeleton h-3 w-8 rounded" />
          </div>
          <div className="skeleton h-1 w-full rounded-full" />
        </div>
      </div>
    </article>
  )
}

export function SkeletonCourseCard() {
  return (
    <article className="bento-card p-5 flex flex-col justify-between h-full min-h-[180px] bg-gradient-to-b from-surface to-surface-container" aria-hidden="true">
      <div>
        <div className="flex justify-between items-start mb-4">
          <div className="skeleton w-8 h-8 rounded-lg" />
          <div className="skeleton h-5 w-20 rounded-full" />
        </div>
        <div className="space-y-2">
          <div className="skeleton h-4 w-3/4 rounded" />
          <div className="skeleton h-3.5 w-1/3 rounded" />
        </div>
      </div>
      <div className="mt-6 space-y-2">
        <div className="flex justify-between">
          <div className="skeleton h-3 w-16 rounded" />
          <div className="skeleton h-3 w-10 rounded" />
        </div>
        <div className="skeleton h-1.5 w-full rounded-full" />
      </div>
    </article>
  )
}

export function SkeletonWeeklyActivityChart() {
  return (
    <div className="bento-card p-6 mb-6 min-h-[260px]" aria-hidden="true">
      <div className="flex justify-between items-center mb-6">
        <div className="skeleton h-4 w-32 rounded" />
        <div className="skeleton h-3.5 w-20 rounded" />
      </div>
      <div className="flex items-end gap-3 h-40">
        {[60, 110, 45, 130, 85, 120, 50].map((height, i) => (
          <div key={i} className="flex-1 flex flex-col items-center gap-2">
            <div 
              className="skeleton w-full rounded-t-md animate-pulse" 
              style={{ 
                height: `${height}px`,
                animationDelay: `${i * 0.1}s`,
                animationDuration: '1.5s'
              }} 
            />
            <div className="skeleton h-3 w-6 rounded" />
          </div>
        ))}
      </div>
      <div className="mt-4 flex justify-between">
        <div className="skeleton h-4 w-36 rounded" />
        <div className="skeleton h-4 w-28 rounded" />
      </div>
    </div>
  )
}

export function SkeletonCourseProgressDetails() {
  return (
    <div className="bento-card p-6 min-h-[220px]" aria-hidden="true">
      <div className="skeleton h-4.5 w-44 rounded mb-5" />
      <div className="space-y-4">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="space-y-2">
            <div className="flex justify-between">
              <div className="skeleton h-3.5 w-48 rounded" />
              <div className="skeleton h-3 w-24 rounded" />
            </div>
            <div className="skeleton h-2 w-full rounded-full" />
          </div>
        ))}
      </div>
    </div>
  )
}

export function DashboardSkeleton() {
  return (
    <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 auto-rows-[minmax(120px,auto)]" aria-label="Loading Overview">
      <SkeletonHeroCard />
      <SkeletonLearningIntelligenceCard />
      <SkeletonContributionHeatmap />
      <SkeletonLearningForecastCard />
      <div className="col-span-1 md:col-span-2 lg:col-span-12">
        <h3 className="font-geist font-semibold text-sm text-on-surface mb-3 flex items-center gap-2">
          <span className="w-1 h-4 bg-gradient-to-b from-primary to-tertiary rounded-full inline-block" />
          Active Courses
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {[...Array(4)].map((_, i) => (
            <SkeletonCourseCard key={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
