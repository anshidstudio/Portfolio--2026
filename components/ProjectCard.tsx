// FILE PURPOSE: Reusable card showing one project's image, title, stack, description, demo, and source link.
import { ArrowUpRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import type { Project } from '@/types/project'
import { GithubIcon } from './Icons'

// Main component/page exported from this file.
export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-line bg-bg-raised transition-[border-color,translate] duration-200 ease-out hover:-translate-y-1 hover:border-accent/60">
      <div className="relative aspect-[16/10] overflow-hidden bg-surface">
        <Image
          src={project.image}
          alt={`${project.title} screenshot`}
          fill
          sizes="(min-width: 1024px) 280px, (min-width: 640px) 50vw, 100vw"
          className="object-cover object-top"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-semibold">
          <Link href={`/projects/${project.slug}`} className="hover:text-accent-soft">
            {project.title}
          </Link>
        </h3>
        <p className="mt-1 text-xs text-faint">{project.stack}</p>
        <p className="mt-3 text-sm leading-relaxed text-muted">{project.description}</p>
        <div className="mt-auto flex items-center justify-between pt-5">
          <a href={project.demo} className="inline-flex items-center gap-1 text-sm font-medium text-accent-soft hover:text-ink">
            Live Demo <ArrowUpRight className="size-4" />
          </a>
          <a href={project.source} aria-label={`${project.title} source on GitHub`} className="text-muted hover:text-ink">
            <GithubIcon />
          </a>
        </div>
      </div>
    </article>
  )
}