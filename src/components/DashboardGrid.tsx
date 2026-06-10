import { Course } from '@/types'
import HeroCard from './HeroCard'
import LearningIntelligenceCard from './LearningIntelligenceCard'
import ContributionHeatmap from './ContributionHeatmap'
import LearningForecastCard from './LearningForecastCard'
import CourseCard from './CourseCard'

interface DashboardGridProps {
  courses: Course[]
}

export default function DashboardGrid({ courses }: DashboardGridProps) {
  return (
    <section
      aria-label="Dashboard Overview"
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 auto-rows-[minmax(120px,auto)]"
    >
      {/* Hero Card - Col 8, Row 2 */}
      <HeroCard />

      {/* AI Intelligence Card - Col 4, Row 2 */}
      <LearningIntelligenceCard />

      {/* Contribution Heatmap - Col 8 */}
      <ContributionHeatmap />

      {/* Learning Forecast - Col 4 */}
      <LearningForecastCard />

      {/* Course Cards - Full width on mobile, 2-col on md, 3-col on lg */}
      {courses.length > 0 && (
        <div className="col-span-1 md:col-span-2 lg:col-span-12">
          <h3 className="font-geist font-semibold text-sm text-on-surface mb-3 flex items-center gap-2">
            <span className="w-1 h-4 bg-gradient-to-b from-primary to-tertiary rounded-full inline-block" />
            Active Courses
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {courses.map((course, index) => (
              <CourseCard key={course.id} course={course} index={index} />
            ))}
          </div>
        </div>
      )}
    </section>
  )
}
