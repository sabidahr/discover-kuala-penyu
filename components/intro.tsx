const facts = [
  { label: 'From Kota Kinabalu', value: 'About 2 hours by road' },
  { label: 'To Pulau Tiga', value: 'Around 30 minutes by boat' },
  { label: 'Calmest seas', value: 'March to September' },
]

export function Intro() {
  return (
    <section aria-labelledby="intro-title" className="bg-background">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 md:grid-cols-12 md:px-8 md:py-28">
        <div className="md:col-span-7">
          <h2 id="intro-title" className="sr-only">
            About Kuala Penyu
          </h2>
          <p className="font-display text-3xl leading-tight font-medium tracking-tight text-balance md:text-5xl">
            A small district at the tip of the Klias Peninsula, where{' '}
            <span className="text-primary">the river meets the South China Sea</span> and
            the day is measured by tides, not timetables.
          </p>
        </div>

        <dl className="flex flex-col md:col-span-4 md:col-start-9 md:justify-end">
          {facts.map((fact) => (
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
