import type { Metadata } from 'next'
import { navigation } from 'next/cache'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Suspense } from 'react'
import { getProject, getProjects } from '@/lib/projects'

// Define dynamic project page parameters
type ProjectPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateStaticParams() {
  const projects = await getProjects()
  return projects.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params
  const project = await getProject(slug)
  return { title: project?.title, description: project?.description }
}

export default function ProjectPage({ params }: ProjectPageProps) {
  return (
    <article className="mx-auto max-w-3xl px-5 py-14">
      <Suspense fallback={<p className="text-muted">Loading project...</p>}>
        <ProjectDetails params={params} />
      </Suspense>
    </article>
  )
}

async function ProjectDetails({ params }: ProjectPageProps) {
  const { slug } = await params
  const project = await getProject(slug)
  if (!project) notFound()

  const projects = await getProjects()
  const next = projects[(projects.findIndex((p) => p.slug === slug) + 1) % projects.length]

  return (
    <>
      <h1 className="text-4xl font-extrabold">{project.title}</h1>
      <p className="mt-2 text-sm text-faint">{project.stack}</p>
      <div className="relative mt-8 aspect-[16/10] overflow-hidden rounded-xl border border-line">
        <Image src={project.image} alt={`${project.title} screenshot`} fill sizes="(min-width: 768px) 728px, 100vw" className="object-cover object-top" />
      </div>
      <p className="mt-6 leading-relaxed text-muted">{project.description}</p>

      {/* likely next click, so prefetch everything cached */}
      <Link href={`/projects/${next.slug}`} prefetch="navigation" className="mt-8 inline-block text-sm font-medium text-accent-soft hover:text-ink">
        Next project: {next.title} →
      </Link>

      <Suspense fallback={null}>
        <OtherProjects current={slug} />
      </Suspense>
    </>
  )
}

// left out of ordinary prefetches, rendered when the visitor navigates
async function OtherProjects({ current }: { current: string }) {
  await navigation()
  const projects = await getProjects()

  return (
    <ul className="mt-10 flex flex-wrap gap-3 border-t border-line pt-6">
      {projects
        .filter((p) => p.slug !== current)
        .map((p) => (
          <li key={p.slug}>
            <Link href={`/projects/${p.slug}`} className="rounded-md border border-line bg-surface px-3 py-1.5 text-sm hover:border-accent">
              {p.title}
            </Link>
          </li>
        ))}
    </ul>
  )
}