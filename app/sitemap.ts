import type { MetadataRoute } from 'next'
import { getProjects } from '@/lib/projects'

const base = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const projects = await getProjects()
  const paths = ['', '/about', '/skills', '/experience', '/projects', '/contact', ...projects.map((p) => `/projects/${p.slug}`)]
  return paths.map((path) => ({ url: `${base}${path}` }))
}