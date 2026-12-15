import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import { contact, footer, site } from '@/lib/site-content'

export function SiteFooter() {
  const year = new Date().getFullYear()

  return (
    <footer id="contact" className="scroll-mt-8 border-t border-border bg-background">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-14 text-sm text-muted-foreground md:grid-cols-12 md:px-8 md:py-20">
        <div className="flex flex-col gap-2 md:col-span-4">
          <p className="font-display text-2xl font-semibold tracking-tight text-foreground">
            {site.name}
          </p>
          <p className="leading-relaxed">{site.region}</p>
        </div>

        <section aria-labelledby="contact-title" className="flex flex-col gap-4 md:col-span-5">
          <h2
            id="contact-title"
            className="text-xs font-semibold tracking-[0.2em] text-primary uppercase"
          >
            {contact.heading}
          </h2>
          <address className="flex flex-col gap-3 not-italic">
            {contact.organisation && (
              <p className="font-medium text-foreground">{contact.organisation}</p>
            )}
            {contact.address && (
              <p className="flex gap-3 leading-relaxed">
                <MapPin className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
                <span>{contact.address}</span>
              </p>
            )}
            {contact.phone && (
              <p className="flex items-center gap-3">
                <Phone className="size-4 shrink-0 text-primary" aria-hidden />
                <a
                  href={`tel:${contact.phone.replace(/[^\d+]/g, '')}`}
                  className="hover:text-foreground"
                >
                  {contact.phone}
                </a>
              </p>
            )}
            {contact.email && (
              <p className="flex items-center gap-3">
                <Mail className="size-4 shrink-0 text-primary" aria-hidden />
                <a href={`mailto:${contact.email}`} className="hover:text-foreground">
                  {contact.email}
                </a>
              </p>
            )}
            {contact.hours && (
              <p className="flex items-center gap-3">
                <Clock className="size-4 shrink-0 text-primary" aria-hidden />
                <span>{contact.hours}</span>
              </p>
            )}
          </address>
          {contact.socials.length > 0 && (
            <ul className="flex flex-wrap gap-2 pt-1" aria-label="Social media">
              {contact.socials.map((social) => (
                <li key={social.href}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex rounded-full border border-border px-4 py-1.5 text-foreground transition-colors hover:border-primary hover:text-primary"
                  >
                    {social.label}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </section>

        <nav aria-label="Footer" className="md:col-span-3">
          <ul className="flex flex-col gap-3">
            {footer.links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="hover:text-foreground">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="border-t border-border">
        <p className="mx-auto max-w-7xl px-5 py-6 text-xs text-muted-foreground md:px-8">
          {'© '}
          {year} {site.name}, {site.region}
        </p>
      </div>
    </footer>
  )
}
