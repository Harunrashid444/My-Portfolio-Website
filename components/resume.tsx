import { ArrowUpRight, Download, FileText } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'

export const RESUME_URL = '/Harun_Rashid_Resume.pdf'

const highlights = [
  { label: 'Experience', value: 'AI evaluation & data pipelines, full-stack MERN contract' },
  { label: 'Projects', value: 'TerraScope, Gold Price forecasting, AI Nutrition Agent, VIOS' },
  { label: 'Publications', value: 'London Journal of Social Sciences, SNAS' },
  { label: 'Education', value: 'MCA, GL Bajaj (AKTU) · BCA, P.K. Roy Memorial College' },
]

export function Resume() {
  return (
    <section
      aria-labelledby="resume-title"
      id="resume"
      className="mx-auto max-w-6xl scroll-mt-28 sm:scroll-mt-20 px-6 py-24"
    >
      <SectionHeading index="07" title="Resume" id="resume-title" />

      <div className="grid gap-12 md:grid-cols-5">
        <Reveal className="md:col-span-3">
          <p className="max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
            The full picture on two pages: work experience, projects with results, technical
            skills, publications and education.
          </p>

          <dl className="mt-10 divide-y divide-border border-y border-border">
            {highlights.map((item) => (
              <div key={item.label} className="grid gap-1 py-4 sm:grid-cols-4 sm:gap-6">
                <dt className="font-mono text-xs uppercase tracking-wider text-muted-foreground sm:pt-0.5">
                  {item.label}
                </dt>
                <dd className="sm:col-span-3">{item.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal delay={150} className="md:col-span-2">
          <div className="flex h-full flex-col rounded-2xl border border-border bg-card p-8">
            <div className="flex items-center gap-4">
              <span className="flex size-12 items-center justify-center rounded-xl bg-accent/10 text-accent">
                <FileText className="size-6" aria-hidden="true" />
              </span>
              <div>
                <p className="font-medium">Harun_Rashid_Resume.pdf</p>
                <p className="font-mono text-xs text-muted-foreground">PDF · 2 pages · 98 KB</p>
              </div>
            </div>

            <div className="mt-auto flex flex-col gap-3 pt-10">
              <a
                href={RESUME_URL}
                download="Harun_Rashid_Resume.pdf"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5"
              >
                <Download className="size-4 transition-transform duration-300 group-hover:translate-y-0.5" />
                Download resume
              </a>
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2 rounded-full border border-border bg-background px-6 py-3 text-sm font-medium transition-colors hover:border-foreground"
              >
                View in browser
                <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
