export function SiteFooter() {
  return (
    <footer className="bg-primary text-primary-foreground/60">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 border-t border-primary-foreground/15 px-6 py-6 text-sm">
        <p>{`© ${new Date().getFullYear()} Harun Rashid Ansari`}</p>
        <a href="#top" className="transition-colors hover:text-primary-foreground">
          Back to top
        </a>
      </div>
    </footer>
  )
}
