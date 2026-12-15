import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/hero'
import { Intro } from '@/components/intro'
import { Highlights } from '@/components/highlights'
import { DayTimeline } from '@/components/day-timeline'
import { PlanVisit } from '@/components/plan-visit'
import { ClosingCta } from '@/components/closing-cta'
import { SiteFooter } from '@/components/site-footer'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Intro />
        <Highlights />
        <DayTimeline />
        <PlanVisit />
        <ClosingCta />
      </main>
      <SiteFooter />
    </>
  )
}
