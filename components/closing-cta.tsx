import { ArrowUpRight } from 'lucide-react'
import { closingCta } from '@/lib/site-content'

export function ClosingCta() {
  const isExternal = closingCta.link.href.startsWith('http')

  return (
    <section aria-labelledby="cta-title" className="mx-auto max-w-7xl px-5 pb-20 md:px-8 md:pb-28">
      <div className="flex flex-col gap-8 rounded-3xl bg-primary px-6 py-14 text-primary-foreground md:flex-row md:items-end md:justify-between md:px-14 md:py-20">
        <div className="flex max-w-2xl flex-col gap-4">
          <h2
            id="cta-title"
            className="font-display text-4xl font-semibold tracking-tight text-balance md:text-6xl"
          >
            {closingCta.title}
          </h2>
          <p className="max-w-lg leading-relaxed text-primary-foreground/85">
            {closingCta.description}
          </p>
        </div>
        <a
          href={closingCta.link.href}
          {...(isExternal && { target: '_blank', rel: 'noopener noreferrer' })}
          className="inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-accent-foreground transition-transform hover:-translate-y-0.5 md:self-auto"
        >
          {closingCta.link.label}
          <ArrowUpRight className="size-4" aria-hidden />
          {isExternal && <span className="sr-only">(opens in a new tab)</span>}
        </a>
      </div>
    </section>
  )
}
