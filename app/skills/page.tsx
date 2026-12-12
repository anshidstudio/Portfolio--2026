import type { Metadata } from 'next'
import Skills from '@/components/Skills'

export const metadata: Metadata = { title: 'Skills' }

export default function SkillsPage() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-16 lg:px-8">
      <Skills />
    </section>
  )
}