import { intro, site } from '@/lib/site-content'

export function Intro() {
  const { before, highlight, after } = intro.statement

  return (
    <section aria-labelledby="intro-title" className="bg-background">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 md:grid-cols-12 md:px-8 md:py-28">
        <div className="md:col-span-7">
          <h2 id="intro-title" className="sr-only">
            About {site.name}
          </h2>
          <p className="font-display text-3xl leading-tight font-medium tracking-tight text-balance md:text-5xl">
            {before} <span className="text-primary">{highlight}</span> {after}
          </p>
        </div>

        <dl className="flex flex-col md:col-span-4 md:col-start-9 md:justify-end">
          {intro.facts.map((fact) => (
            <div
              key={fact.label}
              className="flex items-baseline justify-between gap-4 border-b border-border py-4 first:border-t"
            >
              <dt className="text-sm text-muted-foreground">{fact.label}</dt>
              <dd className="text-right font-medium">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
