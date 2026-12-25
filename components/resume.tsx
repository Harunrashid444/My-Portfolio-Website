import { SectionHeading } from '@/components/section-heading'

export const RESUME_URL = '/Harun_Rashid_Resume.pdf'

export function Resume() {
  return (
    <section
      aria-labelledby="resume-title"
      id="resume"
      className="mx-auto max-w-6xl scroll-mt-28 border-t border-border px-6 py-20 sm:scroll-mt-20"
    >
      <SectionHeading
        title="Resume"
        id="resume-title"
        intro="Two pages covering experience, projects with results, skills, publications and education."
      />

      <div className="flex flex-wrap gap-3">
        <a
          href={RESUME_URL}
          download="Harun_Rashid_Resume.pdf"
          className="rounded-md bg-accent px-5 py-3 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent/90"
        >
          Download PDF (98 KB)
        </a>
        <a
          href={RESUME_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-md border border-border px-5 py-3 text-sm font-medium transition-colors hover:border-foreground"
        >
          Open in browser
        </a>
      </div>
    </section>
  )
}
