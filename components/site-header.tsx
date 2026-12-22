import { Download } from 'lucide-react'
import { RESUME_URL } from '@/components/resume'

const links = [
  { href: '#about', label: 'About' },
  { href: '#projects', label: 'Projects' },
  { href: '#research', label: 'Research' },
  { href: '#contact', label: 'Contact' },
]

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-card">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-1 px-6 pt-3 pb-1 sm:h-16 sm:flex-row sm:justify-between sm:p-0 sm:px-6">
        <a href="#top" className="flex items-center gap-2.5 whitespace-nowrap">
          <span
            aria-hidden="true"
            className="flex size-9 items-center justify-center rounded-full bg-accent font-mono text-xs font-semibold tracking-wide text-accent-foreground"
          >
            HR
          </span>
          <span className="font-serif text-2xl leading-none tracking-tight">Harun Rashid</span>
        </a>
        <nav aria-label="Primary">
          <ul className="flex items-center gap-1 text-sm">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="group relative rounded-full px-2 py-2 text-muted-foreground sm:px-3 transition-colors hover:text-foreground"
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-2 bottom-1 sm:inset-x-3 h-px origin-left scale-x-0 bg-accent transition-transform duration-300 group-hover:scale-x-100"
                  />
                </a>
              </li>
            ))}
            <li className="sm:ml-1">
              <a
                href={RESUME_URL}
                download="Harun_Rashid_Resume.pdf"
                aria-label="Download resume (PDF)"
                className="group inline-flex items-center gap-1.5 rounded-full border border-accent/40 px-2.5 py-1.5 text-accent sm:px-3 transition-colors hover:bg-accent hover:text-accent-foreground"
              >
                Resume
                <Download className="size-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}
