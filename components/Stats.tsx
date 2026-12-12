// FILE PURPOSE: Displays portfolio statistics from the shared data file.
import { stats } from '@/lib/data'

// Main component/page exported from this file.
export default function Stats() {
  return (
    <section className="mx-auto max-w-6xl px-5 lg:px-8">
      <div className="grid grid-cols-2 gap-y-6 rounded-2xl border border-line bg-bg-raised px-6 py-6 lg:grid-cols-4 lg:divide-x lg:divide-line lg:py-7">
        {stats.map(({ value, label, Icon, tone }) => (
          <div key={label} className="flex items-center gap-4 lg:justify-center">
            <span className={`grid size-11 shrink-0 place-items-center rounded-full ${tone}`}>
              <Icon className="size-5" />
            </span>
            <div>
              <p className="text-2xl font-bold sm:text-3xl">{value}</p>
              <p className="text-sm text-muted">{label}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}