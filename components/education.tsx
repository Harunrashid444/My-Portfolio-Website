import { SectionHeading } from '@/components/section-heading'

const education = [
  {
    period: '2025 to 2027',
    degree: 'Master of Computer Applications (MCA)',
    school: 'GL Bajaj College of Technology and Management, AKTU',
    note: 'In progress',
  },
  {
    period: '2024',
    degree: 'Bachelor of Computer Applications (BCA)',
    school: 'P.K. Roy Memorial College, Binod Bihari Mahato Koylanchal University',
    note: null,
  },
]

export function Education() {
  return (
    <section
      aria-labelledby="education-title"
      id="education"
      className="mx-auto max-w-6xl scroll-mt-28 border-t border-border px-6 py-20 sm:scroll-mt-20"
    >
      <SectionHeading title="Education" id="education-title" />

      <ol className="divide-y divide-border">
        {education.map((item) => (
          <li key={item.degree} className="grid gap-2 py-6 first:pt-0 md:grid-cols-[12rem_minmax(0,1fr)] md:gap-8">
            <p className="text-sm text-muted-foreground md:pt-1">
              {item.period}
              {item.note && <span className="text-accent"> · {item.note}</span>}
            </p>
            <div>
              <h3 className="font-display text-xl font-bold tracking-tight">{item.degree}</h3>
              <p className="mt-1 text-muted-foreground">{item.school}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
