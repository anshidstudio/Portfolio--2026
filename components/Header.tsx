// FILE PURPOSE: Responsive navigation header with active links, mobile menu, and CV download link.
// This file runs as a Client Component because it uses browser-side interactivity.
'use client'

import { Code2, Download, Menu, X } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Suspense, useState } from 'react'
import { links, navLinks } from '@/lib/data'
import Logo from './Logo'

function NavLinks({ pathname, onSelect }: { pathname?: string; onSelect?: () => void }) {
  return navLinks.map(({ label, href }) => (
    <Link
      key={label}
      href={href}
      onClick={onSelect}
      className={`whitespace-nowrap transition-colors duration-150 ${pathname === href ? 'text-accent-soft' : 'text-muted hover:text-ink'}`}
    >
      {label}
    </Link>
  ))
}

function ActiveNavLinks({ onSelect }: { onSelect?: () => void }) {
  return <NavLinks pathname={usePathname()} onSelect={onSelect} />
}

// Main component/page exported from this file.
export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-20 border-b border-line/60 bg-bg/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 lg:px-8">
        <Link href="/" className="flex items-center gap-2 text-lg font-bold whitespace-nowrap">
          <Code2 className="size-6 text-accent" strokeWidth={2.5} />
          <span>
            <Logo />
          </span>
        </Link>

        <nav className="hidden items-center gap-8 text-sm md:flex">
          <Suspense fallback={<NavLinks />}>
            <ActiveNavLinks />
          </Suspense>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={links.cv}
            download
            className="hidden items-center gap-2 rounded-lg border border-line px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors duration-150 hover:border-accent hover:text-accent-soft sm:flex"
          >
            Download CV <Download className="size-4" />
          </a>
          <button
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
            className="rounded-lg border border-line p-2 md:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="flex flex-col gap-4 border-t border-line px-5 py-5 text-sm md:hidden">
          <Suspense fallback={<NavLinks />}>
            <ActiveNavLinks onSelect={() => setOpen(false)} />
          </Suspense>
          <a href={links.cv} download className="text-muted sm:hidden">
            Download CV
          </a>
        </nav>
      )}
    </header>
  )
}