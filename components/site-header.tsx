import { RESUME_URL } from '@/components/resume'

const links = [
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#research', label: 'Research', wide: true },
  { href: '#contact', label: 'Contact' },
]

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-1 px-6 py-3 sm:h-16 sm:flex-row sm:justify-between sm:py-0">
        <a href="#top" className="font-display text-lg font-bold tracking-tight">
          Harun Rashid Ansari
        </a>
        <nav aria-label="Primary">
          <ul className="flex items-center text-sm">
            {links.map((link) => (
              <li key={link.href} className={'wide' in link ? 'hidden sm:block' : undefined}>
                <a
                  href={link.href}
                  className="rounded-md px-2 py-2 text-muted-foreground transition-colors hover:text-foreground sm:px-3"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="ml-1 sm:ml-2">
              <a
                href={RESUME_URL}
                download="Harun_Rashid_Resume.pdf"
                aria-label="Download resume (PDF)"
                className="rounded-md bg-accent px-3 py-2 font-medium text-accent-foreground transition-colors hover:bg-accent/90"
              >
                Resume
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}
