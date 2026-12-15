import { Backpack, CalendarDays, Car, Home, Info, MapPin, type LucideIcon } from 'lucide-react'
import { planVisit, type PlanIcon } from '@/lib/site-content'

const icons: Record<PlanIcon, LucideIcon> = {
  car: Car,
  calendar: CalendarDays,
  home: Home,
  backpack: Backpack,
  info: Info,
  map: MapPin,
}

export function PlanVisit() {
  return (
    <section id="plan" aria-labelledby="plan-title" className="scroll-mt-8 bg-background">
      <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
        <div className="flex flex-col gap-4 pb-12 md:max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.2em] text-primary uppercase">
            {planVisit.eyebrow}
          </p>
          <h2
            id="plan-title"
            className="font-display text-4xl font-semibold tracking-tight text-balance md:text-6xl"
          >
            {planVisit.title}
          </h2>
        </div>

        <ul className="grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2">
          {planVisit.items.map((item) => {
            const Icon = icons[item.icon] ?? Info
            return (
              <li key={item.title} className="flex flex-col gap-4 bg-background p-6 md:p-10">
                <span className="inline-flex size-11 items-center justify-center rounded-full bg-secondary text-primary">
                  <Icon className="size-5" aria-hidden />
                </span>
                <h3 className="font-display text-2xl font-semibold tracking-tight">{item.title}</h3>
                <p className="leading-relaxed text-muted-foreground">{item.description}</p>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
