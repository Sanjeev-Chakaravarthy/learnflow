export default function AwardsLoading() {
  return (
    <div className="p-4 md:p-8 max-w-[1200px] mx-auto">
      <div className="space-y-2 mb-8">
        <div className="skeleton h-8 w-56 rounded" />
        <div className="skeleton h-4 w-48 rounded" />
      </div>
      <div className="bento-card p-6 mb-8 space-y-4">
        <div className="flex justify-between">
          <div className="space-y-2">
            <div className="skeleton h-5 w-20 rounded" />
            <div className="skeleton h-3 w-40 rounded" />
          </div>
          <div className="skeleton h-8 w-16 rounded" />
        </div>
        <div className="skeleton h-3 w-full rounded-full" />
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {[...Array(8)].map((_, i) => (
          <div key={i} className="bento-card p-4 flex flex-col items-center gap-3">
            <div className="skeleton w-12 h-12 rounded-2xl" />
            <div className="space-y-1 text-center w-full">
              <div className="skeleton h-3 w-20 rounded mx-auto" />
              <div className="skeleton h-2 w-28 rounded mx-auto" />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
