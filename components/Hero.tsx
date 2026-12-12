// FILE PURPOSE: Homepage introduction with name, role, summary, social links, and profile image.
import { ArrowRight, LayoutGrid } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { profile } from '@/lib/data'
import { socials } from './Icons'

// Main component/page exported from this file.
export default function Hero() {
  const [first, ...rest] = profile.name.split(' ')

  return (
    <section id="home" className="mx-auto grid max-w-6xl items-center gap-12 px-5 pt-12 pb-10 lg:grid-cols-[1.1fr_1fr] lg:px-8 lg:pt-16">
      <div className="order-2 lg:order-1">
        <p className="text-base font-medium text-muted">Hello, I&apos;m</p>
        <h1 className="mt-2 text-5xl leading-[1.02] font-extrabold tracking-tight sm:text-6xl lg:text-7xl">
          {first} <span className="text-accent">{rest.join(' ')}</span>
        </h1>
        <p className="mt-4 text-xl font-semibold sm:text-2xl">{profile.role}</p>
        <p className="mt-5 max-w-md text-base leading-relaxed text-muted">{profile.intro}</p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-semibold whitespace-nowrap text-white transition-colors duration-150 hover:bg-accent-strong"
          >
            Hire Me <ArrowRight className="size-4" />
          </Link>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 rounded-lg border border-line px-6 py-3 text-sm font-semibold whitespace-nowrap transition-colors duration-150 hover:border-accent"
          >
            View Projects <LayoutGrid className="size-4" />
          </Link>
        </div>

        <div className="mt-8 flex items-center gap-4 text-sm text-muted">
          <span>Follow me on</span>
          <div className="flex gap-2">
            {socials.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="grid size-9 place-items-center rounded-full text-ink transition-colors duration-150 hover:bg-surface hover:text-accent-soft"
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="relative order-1 mx-auto w-full max-w-sm lg:order-2 lg:max-w-md">
        <div className="absolute -right-3 -bottom-3 size-2/3 rounded-3xl bg-accent" />
        <Image
          src={profile.photo}
          alt={`Portrait of ${profile.name}`}
          width={800}
          height={1000}
          sizes="(min-width: 1024px) 448px, 384px"
          preload
          className="relative aspect-[4/5] w-full rounded-3xl border border-line object-cover"
        />
      </div>
    </section>
  )
}