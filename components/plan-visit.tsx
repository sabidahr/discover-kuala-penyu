import { Car, CalendarDays, Home, Backpack } from 'lucide-react'

const sections = [
  {
    icon: Car,
    title: 'Getting there',
    body: 'Kuala Penyu is roughly 2 hours south-west of Kota Kinabalu by road, via Papar and Beaufort. Hire a car or arrange a transfer; boats to Pulau Tiga leave from the Kuala Penyu jetty.',
  },
  {
    icon: CalendarDays,
    title: 'When to go',
    body: 'March to September usually brings calmer seas and the best island-hopping. May is festive with Kaamatan celebrations. Expect rougher water during the northeast monsoon, around November to February.',
  },
  {
    icon: Home,
    title: 'Where to stay',
    body: 'Choose from seaside lodges along the Tempurung coast, simple island resorts on Pulau Tiga, or village homestays for a closer look at local life.',
  },
  {
    icon: Backpack,
    title: 'Good to know',
    body: 'Bring reef-safe sunscreen, insect repellent for the wetlands and cash for village stalls. Dress modestly when visiting villages, and always ask before taking photos of people.',
  },
]

export function PlanVisit() {
  return (
    <section id="plan" aria-labelledby="plan-title" className="scroll-mt-8 bg-background">
      <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
        <div className="flex flex-col gap-4 pb-12 md:max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.2em] text-primary uppercase">
            Plan your visit
          </p>
          <h2
            id="plan-title"
            className="font-display text-4xl font-semibold tracking-tight text-balance md:text-6xl"
          >
            Easy to reach, hard to leave
          </h2>
        </div>

        <ul className="grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2">
          {sections.map(({ icon: Icon, title, body }) => (
            <li key={title} className="flex flex-col gap-4 bg-background p-6 md:p-10">
              <span className="inline-flex size-11 items-center justify-center rounded-full bg-secondary text-primary">
                <Icon className="size-5" aria-hidden />
              </span>
              <h3 className="font-display text-2xl font-semibold tracking-tight">{title}</h3>
              <p className="leading-relaxed text-muted-foreground">{body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
