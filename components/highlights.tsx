import Image from 'next/image'
import { cn } from '@/lib/utils'

type Highlight = {
  title: string
  kicker: string
  body: string
  places: string[]
  image: string
  alt: string
  layout: string
  imageClass: string
}

const highlights: Highlight[] = [
  {
    title: 'Beaches & islands',
    kicker: 'Sand and sea',
    body: 'Kilometres of uncrowded shoreline, and a short boat ride to Pulau Tiga Park — bubbling mud volcanoes, jungle trails and a sand spit that appears with the low tide.',
    places: ['Tempurung Beach', 'Pulau Tiga', 'Sand Spit Island', 'Snake Island'],
    image: '/images/island.png',
    alt: 'A jungle-covered island with a curving white sand spit and clear turquoise shallows',
    layout: 'md:col-span-7 md:row-span-2',
    imageClass: 'aspect-[3/4] sm:aspect-[4/3] md:aspect-auto md:h-full',
  },
  {
    title: 'Fresh from the boat',
    kicker: 'Seafood',
    body: 'Fishermen land the morning catch at the jetty, and by lunch it is grilled over coals with lime, sambal and rice.',
    places: ['Grilled fish', 'Prawns', 'Squid', 'Sago dishes'],
    image: '/images/seafood.png',
    alt: 'Grilled fish, prawns and squid on banana leaves with lime, chili sambal and rice',
    layout: 'md:col-span-5',
    imageClass: 'aspect-[3/4] sm:aspect-[4/3]',
  },
  {
    title: 'Living culture',
    kicker: 'Dusun Tatana heritage',
    body: 'Visit stilt-house villages, watch sago being processed from the rumbia palm, and join in the Kaamatan harvest festival each May.',
    places: ['Sago making', 'Handicrafts', 'Kaamatan'],
    image: '/images/culture.png',
    alt: 'A woman weaving a rattan basket on the veranda of a wooden stilt house surrounded by sago palms',
    layout: 'md:col-span-5',
    imageClass: 'aspect-[3/4] sm:aspect-[4/3]',
  },
  {
    title: 'Wild wetlands',
    kicker: 'Nature',
    body: 'Glide through nipah palm and mangrove on the Klias wetlands at dusk, spotting proboscis monkeys before the riverbanks light up with fireflies.',
    places: ['Proboscis monkeys', 'Fireflies', 'Birdwatching'],
    image: '/images/mangrove.png',
    alt: 'A wooden boat with visitors on a calm river through mangroves while a proboscis monkey watches from a tree',
    layout: 'md:col-span-12',
    imageClass: 'aspect-[3/4] sm:aspect-[4/3] md:aspect-[21/9]',
  },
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
            Four reasons to slow down
          </h2>
          <p className="max-w-sm leading-relaxed text-muted-foreground">
            Beaches, islands, food and culture, all within a short drive or boat ride of
            Kuala Penyu town.
          </p>
        </div>

        <ul className="grid gap-5 md:grid-cols-12">
          {highlights.map((item) => (
            <li key={item.title} className={cn('group', item.layout)}>
              <article className="relative flex h-full flex-col overflow-hidden rounded-3xl bg-deep text-deep-foreground">
                <div className={cn('relative w-full', item.imageClass)}>
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(min-width: 768px) 60vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-gradient-to-t from-deep via-deep/60 to-deep/0"
                  />
                </div>
                <div className="absolute inset-x-0 bottom-0 flex flex-col gap-3 p-6 md:p-8">
                  <p className="text-xs font-semibold tracking-[0.2em] text-accent uppercase">
                    {item.kicker}
                  </p>
                  <h3 className="font-display text-2xl font-semibold tracking-tight md:text-3xl">
                    {item.title}
                  </h3>
                  <p className="max-w-lg leading-relaxed text-pretty text-deep-foreground/85">
                    {item.body}
                  </p>
                  <ul className="flex flex-wrap gap-2 pt-1" aria-label={`${item.title} highlights`}>
                    {item.places.map((place) => (
                      <li
                        key={place}
                        className="rounded-full border border-deep-foreground/25 px-3 py-1 text-xs text-deep-foreground/90"
                      >
                        {place}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
