import Image from 'next/image'

const moments = [
  {
    time: '06:30',
    title: 'Sunrise at the jetty',
    body: 'Watch fishing boats return with the night’s catch as the water turns pink and gold.',
  },
  {
    time: '09:00',
    title: 'Boat to Pulau Tiga',
    body: 'Cross to the island park, climb to the mud volcano and swim off the sand spit.',
  },
  {
    time: '13:00',
    title: 'Seafood by the sea',
    body: 'Lunch on whatever came in that morning, grilled simply and eaten with your toes in the sand.',
  },
  {
    time: '15:30',
    title: 'Village afternoon',
    body: 'Meet Dusun Tatana families, see sago turned into flour and browse handwoven crafts.',
  },
  {
    time: '17:30',
    title: 'Into the wetlands',
    body: 'Cruise the Klias river as proboscis monkeys settle into the treetops for the night.',
  },
  {
    time: '19:30',
    title: 'Fireflies',
    body: 'After dark, the mangroves blink with thousands of tiny lights. Then, the quiet.',
  },
]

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
                Sunrise to fireflies
              </p>
              <h2
                id="day-title"
                className="font-display text-4xl font-semibold tracking-tight text-balance md:text-6xl"
              >
                A day in Kuala Penyu
              </h2>
              <p className="max-w-md leading-relaxed text-deep-foreground/80">
                One slow, full day that follows the light — from the fishing jetty at dawn to
                the glowing mangroves after dark.
              </p>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
              <Image
                src="/images/village.png"
                alt="Colourful fishing boats moored at a wooden village jetty at sunrise, with a fisherman mending nets"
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
          {moments.map((moment) => (
            <li key={moment.time} className="relative flex gap-6 pb-12 pl-10 last:pb-0">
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
                <p className="max-w-md leading-relaxed text-deep-foreground/80">{moment.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
