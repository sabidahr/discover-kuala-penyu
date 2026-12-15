import Image from 'next/image'
import { dayTimeline } from '@/lib/site-content'

export function DayTimeline() {
  return (
    <section
      id="a-day-here"
      aria-labelledby="day-title"
      className="scroll-mt-8 bg-deep text-deep-foreground"
    >
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 md:grid-cols-12 md:gap-16 md:px-8 md:py-28">
        <div className="md:col-span-5">
          <div className="flex flex-col gap-8 md:sticky md:top-12">
            <div className="flex flex-col gap-4">
              <p className="text-xs font-semibold tracking-[0.2em] text-accent uppercase">
                {dayTimeline.eyebrow}
              </p>
              <h2
                id="day-title"
                className="font-display text-4xl font-semibold tracking-tight text-balance md:text-6xl"
              >
                {dayTimeline.title}
              </h2>
              <p className="max-w-md leading-relaxed text-deep-foreground/80">
                {dayTimeline.description}
              </p>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
              <Image
                src={dayTimeline.image.src}
                alt={dayTimeline.image.alt}
                fill
                sizes="(min-width: 768px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        <ol className="relative md:col-span-6 md:col-start-7">
          <span
            aria-hidden
            className="absolute top-3 bottom-3 left-[5px] w-px bg-gradient-to-b from-accent via-deep-foreground/30 to-accent"
          />
          {dayTimeline.moments.map((moment) => (
            <li
              key={`${moment.time}-${moment.title}`}
              className="relative flex gap-6 pb-12 pl-10 last:pb-0"
            >
              <span
                aria-hidden
                className="absolute top-2 left-0 size-[11px] rounded-full bg-accent ring-4 ring-deep"
              />
              <div className="flex flex-col gap-2">
                <time className="font-display text-sm font-semibold tracking-widest text-accent">
                  {moment.time}
                </time>
                <h3 className="font-display text-2xl font-semibold tracking-tight md:text-3xl">
                  {moment.title}
                </h3>
                <p className="max-w-md leading-relaxed text-deep-foreground/80">
                  {moment.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
