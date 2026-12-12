// FILE PURPOSE: Shared footer displayed at the bottom of every page.
import { ArrowUp, Code2 } from 'lucide-react'
import { cacheLife } from 'next/cache'
import Logo from './Logo'

// Main component/page exported from this file.
export default async function Footer() {
  'use cache'
  cacheLife('days')

  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-5 py-8 md:flex-row md:items-center md:justify-between lg:px-8">
        <div className="flex items-center gap-3">
          <Code2 className="size-7 text-accent" strokeWidth={2.5} />
          <div>
            <p className="font-bold">
              <Logo />
            </p>
            <p className="text-xs text-faint">© {new Date().getFullYear()} All rights reserved.</p>
          </div>
        </div>
        <p className="text-lg font-semibold">
          Thanks for visiting<span className="text-accent-soft">!</span>
        </p>
        <a
          href="#top"
          aria-label="Back to top"
          className="grid size-10 place-items-center rounded-full border border-line text-muted transition-colors duration-150 hover:border-accent hover:text-ink"
        >
          <ArrowUp className="size-4" />
        </a>
      </div>
    </footer>
  )
}