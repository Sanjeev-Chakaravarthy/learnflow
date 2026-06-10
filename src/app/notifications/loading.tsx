export default function NotificationsLoading() {
  return (
    <div className="p-4 md:p-8 max-w-[1200px] mx-auto">
      {/* Header Skeleton */}
      <div className="space-y-2 mb-8">
        <div className="skeleton h-8 w-44 rounded" />
        <div className="skeleton h-4 w-64 rounded" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Filter Tab Skeleton */}
        <div className="md:col-span-1">
          <div className="bento-card p-2 space-y-1">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="skeleton h-10 rounded-lg" />
            ))}
          </div>
        </div>

        {/* Notifications List Skeleton */}
        <div className="md:col-span-3 space-y-4">
          <div className="flex justify-between items-center pb-2">
            <div className="skeleton h-4 w-28 rounded" />
            <div className="skeleton h-4 w-24 rounded" />
          </div>

          {[...Array(4)].map((_, i) => (
            <div key={i} className="bento-card p-4 flex gap-4 items-start">
              <div className="skeleton h-10 w-10 rounded-xl shrink-0" />
              <div className="flex-1 space-y-2">
                <div className="flex justify-between items-start gap-4">
                  <div className="skeleton h-4 w-1/3 rounded" />
                  <div className="skeleton h-3 w-12 rounded" />
                </div>
                <div className="skeleton h-3 w-3/4 rounded" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
