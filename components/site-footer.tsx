export function SiteFooter() {
  return (
    <footer className="bg-primary text-primary-foreground/60 [--ring:var(--primary-foreground)]">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 rule-top px-6 [--rule:color-mix(in_oklab,var(--primary-foreground)_15%,transparent)] py-6 text-sm">
        <p>{`© ${new Date().getFullYear()} Harun Rashid Ansari`}</p>
        <a href="#top" className="transition-colors hover:text-primary-foreground">
          Back to top
        </a>
      </div>
    </footer>
  )
}
