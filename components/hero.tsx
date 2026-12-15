import Image from 'next/image'
import { ArrowDown } from 'lucide-react'

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative flex min-h-svh flex-col justify-end overflow-hidden bg-deep text-deep-foreground"
    >
      <Image
        src="/images/hero.png"
        alt="An empty golden-sand beach at sunset in Kuala Penyu, with a wooden fishing boat resting on the shore and an island on the horizon"
        fill
        priority
        sizes="100vw"
        className="hero-drift object-cover object-[50%_60%]"
      />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-deep via-deep/30 to-deep/40" />

      <div className="relative mx-auto flex w-full max-w-7xl flex-col gap-10 px-5 pt-32 pb-12 md:px-8 md:pb-16">
        <p
          className="reveal text-sm font-medium tracking-[0.2em] text-accent uppercase"
          style={{ animationDelay: '200ms' }}
        >
          West Coast · Sabah · Malaysian Borneo
        </p>

        <h1
          id="hero-title"
          className="reveal font-display text-6xl leading-[0.9] font-semibold tracking-tight text-balance sm:text-8xl lg:text-[10rem]"
          style={{ animationDelay: '350ms' }}
        >
          Kuala Penyu
        </h1>

        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <p
            className="reveal max-w-md text-lg leading-relaxed text-pretty text-deep-foreground/90"
            style={{ animationDelay: '550ms' }}
          >
            Named for the turtles that once nested on its shore, this quiet corner of Borneo
            trades crowds for long beaches, island boat rides, grilled seafood and the
            unhurried rhythm of village life.
          </p>

          <div
            className="reveal flex flex-wrap items-center gap-3"
            style={{ animationDelay: '700ms' }}
          >
            <a
              href="#highlights"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-accent-foreground transition-transform hover:-translate-y-0.5"
            >
              Explore the coast
              <ArrowDown className="size-4" aria-hidden />
            </a>
            <a
              href="#plan"
              className="inline-flex items-center rounded-full border border-deep-foreground/40 px-6 py-3.5 text-sm font-semibold text-deep-foreground transition-colors hover:bg-deep-foreground/10"
            >
              Plan your visit
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
