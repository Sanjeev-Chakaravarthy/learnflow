export default function SettingsLoading() {
  return (
    <div className="p-4 md:p-8 max-w-[1200px] mx-auto">
      <div className="space-y-2 mb-8">
        <div className="skeleton h-8 w-32 rounded" />
        <div className="skeleton h-4 w-52 rounded" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bento-card p-2 space-y-1">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="skeleton h-10 rounded-lg" />
          ))}
        </div>
        <div className="md:col-span-2 space-y-6">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="bento-card p-6 space-y-4">
              <div className="skeleton h-5 w-24 rounded" />
              <div className="space-y-3">
                {[...Array(3)].map((_, j) => (
                  <div key={j} className="flex justify-between">
                    <div className="skeleton h-4 w-40 rounded" />
                    <div className="skeleton h-6 w-11 rounded-full" />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
