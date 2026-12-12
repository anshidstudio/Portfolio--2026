// FILE PURPOSE: Displays education, experience, and publication information from the data file.
import { Briefcase, FileText, GraduationCap } from 'lucide-react'
import { education, experience, publications } from '@/lib/data'

// Main component/page exported from this file.
export default function Experience() {
  return (
    <section id="experience" className="mx-auto grid max-w-6xl gap-12 border-t border-line px-5 py-14 lg:grid-cols-[1fr_1.15fr] lg:px-8">
      <div>
        <h2 className="text-2xl font-bold">Education</h2>
        <ol className="mt-6 space-y-6 border-l border-line pl-6">
          {education.map((item) => (
            <li key={item.degree} className="relative">
              <span className="absolute top-0.5 -left-[2.4rem] grid size-7 place-items-center rounded-full border border-line bg-bg text-accent-soft">
                <GraduationCap className="size-3.5" />
              </span>
              <h3 className="leading-snug font-semibold">{item.degree}</h3>
              <p className="mt-1 text-sm text-muted">{item.field}</p>
            </li>
          ))}
        </ol>
      </div>

      <div className="space-y-12">
        <div>
          <h2 className="text-2xl font-bold">Experience</h2>
          {experience.map((job) => (
            <div key={job.title} className="mt-6 flex gap-4">
              <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-accent/15 text-accent-soft">
                <Briefcase className="size-5" />
              </span>
              <div>
                <h3 className="leading-snug font-semibold">{job.title}</h3>
                <p className="mt-1 text-sm text-muted">{job.company}</p>
              </div>
            </div>
          ))}
        </div>

        <div>
          <h2 className="text-2xl font-bold">Achievements &amp; Publications</h2>
          {publications.map((paper) => (
            <div key={paper.title} className="mt-6 flex gap-4">
              <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-accent/15 text-accent-soft">
                <FileText className="size-5" />
              </span>
              <div>
                <h3 className="leading-snug font-semibold">{paper.title}</h3>
                <p className="mt-1 text-sm text-muted">{paper.type}</p>
                <p className="mt-2 text-xs text-faint">{paper.details}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}