// FILE PURPOSE: Loads project data and displays the project cards.
import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { getProjects } from '@/lib/projects'
import ProjectCard from './ProjectCard'

// Main component/page exported from this file.
export default async function Projects() {
  const projects = await getProjects()

  return (
    <section id="projects" className="mx-auto max-w-6xl px-5 py-16 lg:px-8">
      <div className="flex items-end justify-between gap-4">
        <h2 className="text-2xl font-bold">Featured Projects</h2>
        <Link href="/projects" className="inline-flex items-center gap-1.5 text-sm font-medium whitespace-nowrap text-accent-soft hover:text-ink">
          View All Projects <ArrowRight className="size-4" />
        </Link>
      </div>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </section>
  )
}