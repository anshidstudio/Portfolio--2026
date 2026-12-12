// FILE PURPOSE: About section component. Shows the profile summary and skills.
import { User } from 'lucide-react'
import Link from 'next/link'
import { profile } from '@/lib/data'
import Skills from './Skills'

// Main component/page exported from this file.
export default function About() {
  return (
    <section id="about" className="mt-16 bg-bg-raised py-14">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-[1fr_1.6fr] lg:px-8">
        <div>
          <h2 className="text-2xl font-bold">About Me</h2>
          <p className="mt-4 max-w-sm leading-relaxed text-muted">{profile.about}</p>
          <Link
            href="/experience"
            className="mt-6 inline-flex items-center gap-2 rounded-lg border border-line px-5 py-2.5 text-sm font-medium whitespace-nowrap transition-colors duration-150 hover:border-accent"
          >
            More About Me <User className="size-4" />
          </Link>
        </div>
        <Skills />
      </div>
    </section>
  )
}