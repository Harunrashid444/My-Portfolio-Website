import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'

const education = [
  {
    period: '2025 — 2027',
    status: 'In progress',
    degree: 'Master of Computer Applications',
    short: 'MCA',
    institution: 'GL Bajaj College of Technology and Management',
    university: 'Dr. A.P.J. Abdul Kalam Technical University (AKTU)',
    location: 'Greater Noida, India',
  },
  {
    period: '2024',
    status: 'Completed',
    degree: 'Bachelor of Computer Applications',
    short: 'BCA',
    institution: 'P.K. Roy Memorial College',
    university: 'Binod Bihari Mahato Koylanchal University',
    location: 'Dhanbad, India',
  },
]

export function Education() {
  return (
    <section
      aria-labelledby="education-title"
      id="education"
      className="mx-auto max-w-6xl scroll-mt-28 sm:scroll-mt-20 px-6 py-24"
    >
      <SectionHeading index="02" title="Education" id="education-title" />

      <ol className="divide-y divide-border border-y border-border">
        {education.map((item, i) => (
          <li key={item.short}>
            <Reveal delay={i * 120} className="group grid gap-4 py-8 md:grid-cols-4 md:gap-8">
              <div className="flex flex-col gap-2">
                <span className="font-mono text-xs text-muted-foreground">{item.period}</span>
                <span
                  className={`inline-flex w-fit items-center gap-2 rounded-full border px-3 py-1 font-mono text-[11px] uppercase tracking-wider ${
                    item.status === 'In progress'
                      ? 'border-accent/40 text-accent'
                      : 'border-border text-muted-foreground'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`size-1.5 rounded-full ${item.status === 'In progress' ? 'bg-accent' : 'bg-muted-foreground'}`}
                  />
                  {item.status}
                </span>
              </div>
              <div className="md:col-span-3">
                <h3 className="font-serif text-2xl tracking-tight transition-transform duration-300 group-hover:translate-x-1 md:text-3xl">
                  {item.degree}
                  <span className="text-muted-foreground"> · {item.short}</span>
                </h3>
                <p className="mt-2 text-lg">{item.institution}</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {item.university} · {item.location}
                </p>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  )
}
