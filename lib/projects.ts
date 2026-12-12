// FILE PURPOSE: Loads, caches, and returns project data used by project pages and the API.
import { cacheLife, cacheTag } from 'next/cache'
import { projects } from '@/lib/data'

// Cached data functions. Swap the array for a database query later.
export async function getProjects() {
  'use cache'
  cacheLife('hours')
  cacheTag('projects')
  return projects
}

export async function getProject(slug: string) {
  'use cache'
  cacheLife('hours')
  cacheTag('projects', `project-${slug}`)
  return projects.find((project) => project.slug === slug) ?? null
}