// FILE PURPOSE: Displays the skill groups and their individual skills.
import { skillGroups } from '@/lib/data'

// Main component/page exported from this file.
export default function Skills() {
  return (
    <div id="skills">
      <h2 className="text-2xl font-bold">Technical Skills</h2>
      <dl className="mt-6 divide-y divide-line">
        {skillGroups.map((group) => (
          <div key={group.label} className="grid gap-3 py-4 first:pt-0 last:pb-0 sm:grid-cols-[7rem_1fr] sm:items-baseline">
            <dt className="text-sm font-semibold text-accent-soft">{group.label}</dt>
            <dd className="flex flex-wrap gap-2">
              {group.items.map(({ name, Icon, color }) => (
                <span
                  key={name}
                  className="inline-flex items-center gap-2 rounded-md border border-line bg-surface px-3 py-1.5 text-sm whitespace-nowrap"
                >
                  <Icon className="size-4 shrink-0" style={{ color }} aria-hidden />
                  {name}
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  )
}