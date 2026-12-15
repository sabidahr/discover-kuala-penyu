export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-10 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between md:px-8">
        <div className="flex flex-col gap-1">
          <p className="font-display text-base font-semibold text-foreground">Kuala Penyu</p>
          <p>Klias Peninsula, West Coast Division, Sabah, Malaysia</p>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-6">
            <li>
              <a href="#highlights" className="hover:text-foreground">
                Highlights
              </a>
            </li>
            <li>
              <a href="#a-day-here" className="hover:text-foreground">
                A day here
              </a>
            </li>
            <li>
              <a href="#plan" className="hover:text-foreground">
                Plan your visit
              </a>
            </li>
            <li>
              <a href="#top" className="hover:text-foreground">
                Back to top
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  )
}
