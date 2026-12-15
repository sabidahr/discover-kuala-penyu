import Image from 'next/image'
import { cn } from '@/lib/utils'
import { highlights } from '@/lib/site-content'

// Bento layout applied by position, repeating if more destinations are added.
const tiles = [
  {
    layout: 'md:col-span-7 md:row-span-2',
    image: 'aspect-[3/4] sm:aspect-[4/3] md:aspect-auto md:h-full',
  },
  { layout: 'md:col-span-5', image: 'aspect-[3/4] sm:aspect-[4/3]' },
  { layout: 'md:col-span-5', image: 'aspect-[3/4] sm:aspect-[4/3]' },
  { layout: 'md:col-span-12', image: 'aspect-[3/4] sm:aspect-[4/3] md:aspect-[21/9]' },
]

export function Highlights() {
  return (
    <section
      id="highlights"
      aria-labelledby="highlights-title"
      className="scroll-mt-8 bg-background"
    >
      <div className="mx-auto max-w-7xl px-5 pb-20 md:px-8 md:pb-28">
        <div className="flex flex-col gap-4 pb-12 md:flex-row md:items-end md:justify-between">
          <h2
            id="highlights-title"
            className="font-display text-4xl font-semibold tracking-tight text-balance md:text-6xl"
          >
            {highlights.title}
          </h2>
          <p className="max-w-sm leading-relaxed text-muted-foreground">
            {highlights.description}
          </p>
        </div>

        <ul className="grid gap-5 md:grid-cols-12">
          {highlights.items.map((item, index) => {
            const tile = tiles[index % tiles.length]
            return (
              <li key={item.name} className={cn('group', tile.layout)}>
                {/* All layers share one grid cell: the aspect sizer sets a minimum height, and the text layer can grow the card when copy runs long. */}
                <article className="grid h-full grid-cols-1 overflow-hidden rounded-3xl bg-deep text-deep-foreground">
                  <div aria-hidden className={cn('[grid-area:1/1] w-full', tile.image)} />
                  <div className="relative [grid-area:1/1]">
                    <Image
                      src={item.image.src}
                      alt={item.image.alt}
                      fill
                      sizes="(min-width: 768px) 60vw, 100vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div
                      aria-hidden
                      className="absolute inset-0 bg-gradient-to-t from-deep via-deep/60 to-deep/0"
                    />
                  </div>
                  <div className="relative flex flex-col gap-3 self-end p-6 pt-24 [grid-area:1/1] md:p-8 md:pt-24">
                    <p className="text-xs font-semibold tracking-[0.2em] text-accent uppercase">
                      {item.category}
                    </p>
                    <h3 className="font-display text-2xl font-semibold tracking-tight md:text-3xl">
                      {item.name}
                    </h3>
                    <p className="max-w-lg leading-relaxed text-pretty text-deep-foreground/85">
                      {item.description}
                    </p>
                    {item.tags.length > 0 && (
                      <ul className="flex flex-wrap gap-2 pt-1" aria-label={`${item.name} highlights`}>
                        {item.tags.map((tag) => (
                          <li
                            key={tag}
                            className="rounded-full border border-deep-foreground/25 px-3 py-1 text-xs text-deep-foreground/90"
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </article>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
