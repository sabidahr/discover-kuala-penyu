'use client'

import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'

const links = [
  { href: '#highlights', label: 'Highlights' },
  { href: '#a-day-here', label: 'A day here' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#plan', label: 'Plan your visit' },
]

export function SiteHeader() {
  const [open, setOpen] = useState(false)

  return (
    <header className="absolute inset-x-0 top-0 z-30">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 md:px-8">
        <a
          href="#top"
          className="font-display text-lg font-semibold tracking-tight text-deep-foreground"
        >
          Kuala Penyu
          <span className="sr-only">, home</span>
        </a>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-8 text-sm text-deep-foreground/90">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="transition-colors hover:text-accent focus-visible:text-accent"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a
          href="#plan"
          className="hidden rounded-full bg-deep-foreground px-5 py-2.5 text-sm font-medium text-deep transition-colors hover:bg-accent md:inline-flex"
        >
          Start planning
        </a>

        <button
          type="button"
          className="inline-flex size-10 items-center justify-center rounded-full bg-deep/40 text-deep-foreground backdrop-blur md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
          <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
        </button>
      </div>

      <nav
        id="mobile-nav"
        aria-label="Mobile"
        className={cn(
          'mx-5 overflow-hidden rounded-2xl bg-deep/90 text-deep-foreground backdrop-blur md:hidden',
          open ? 'block' : 'hidden',
        )}
      >
        <ul className="flex flex-col p-2">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="block rounded-xl px-4 py-3 text-base hover:bg-deep-foreground/10"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
