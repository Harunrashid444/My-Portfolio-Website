import { SectionHeading } from '@/components/section-heading'

const roles = [
  {
    period: '2026 to now',
    role: 'Technical lead',
    org: 'TerraScope',
    detail:
      'Lead a three-person team building a real estate investment analytics platform, a startup project under a Texas university professor. I built the pipeline that merges TCAD, Zillow ZHVI, building permit and county auction data into 487,000+ parcels, and the 40+ FastAPI endpoints that serve it from PostgreSQL and PostGIS.',
  },
  {
    period: 'Oct to Dec 2026',
    role: 'Python developer, AI evaluation and data pipelines',
    org: 'Freelance',
    detail:
      'Built 60+ auto-graded data tasks for testing frontier AI models: seeded synthetic data generators, likelihood-ratio checks that each answer is unique, and graders mutation-tested against 1,100 to 1,900 altered answers each. 25+ passed full validation and shipped.',
  },
  {
    period: 'Jun to Sep 2026',
    role: 'Full-stack developer',
    org: 'GrowwStaff (contract)',
    detail:
      'Delivered features on the MERN stack from the data model and REST API through to the UI, on deadline, over a three-month remote contract.',
  },
]

const extras = [
  'Team leader, Adobe AI Hackathon',
  'Finalist, GL Bajaj Bug Bounty Challenge 2026',
  'Lead volunteer guide, International Hizmet Conference (25 visiting professors)',
  'English (C2), Hindi, Urdu, beginner Arabic',
]

export function Experience() {
  return (
    <section
      aria-labelledby="experience-title"
      id="experience"
      className="mx-auto max-w-6xl scroll-mt-28 border-t border-border px-6 py-20 sm:scroll-mt-20"
    >
      <SectionHeading title="Experience" id="experience-title" />

      <ol className="divide-y divide-border">
        {roles.map((item) => (
          <li key={item.role} className="grid gap-2 py-6 first:pt-0 md:grid-cols-[12rem_minmax(0,1fr)] md:gap-8">
            <p className="text-sm text-muted-foreground md:pt-1">{item.period}</p>
            <div className="max-w-3xl">
              <h3 className="font-display text-xl font-bold tracking-tight">
                {item.role}
                <span className="font-semibold text-muted-foreground">, {item.org}</span>
              </h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{item.detail}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-6 grid gap-2 border-t border-border pt-6 md:grid-cols-[12rem_minmax(0,1fr)] md:gap-8">
        <p className="text-sm text-muted-foreground">Also</p>
        <ul className="grid max-w-3xl gap-x-8 gap-y-2 sm:grid-cols-2">
          {extras.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}
