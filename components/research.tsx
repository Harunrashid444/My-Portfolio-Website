import { SectionHeading } from '@/components/section-heading'

type Publication = {
  title: string
  status: string
  venue: string
  role: string | null
  doi: string | null
  topics: string[]
}

const publications: Publication[] = [
  {
    title:
      'How Artificial Intelligence Can Improve Real Estate Valuation Through Better Data and Communication',
    status: 'Published 2026',
    venue: 'London Journal of Social Sciences, No. 12, 2026',
    role: 'Co-author',
    doi: '10.31039/ljss.2026.12.414',
    topics: ['AI', 'Real Estate', 'Property Valuation'],
  },
  {
    title:
      'What Readers Want: Five Gaps in AI-STEM Education Literature and a Roadmap for Multilingual Learners',
    status: 'Accepted',
    venue: 'Accepted for presentation at the Society of North American Scholars',
    role: null,
    doi: null,
    topics: ['AI in Education', 'STEM', 'Multilingual Learners'],
  },
]

export function Research() {
  return (
    <section
      aria-labelledby="research-title"
      id="research"
      className="mx-auto max-w-6xl scroll-mt-28 border-t border-border px-6 py-20 sm:scroll-mt-20"
    >
      <SectionHeading
        title="Research"
        id="research-title"
        intro="Papers on how AI is changing real estate valuation and STEM education: one published in the London Journal of Social Sciences, one accepted for presentation at the Society of North American Scholars."
      />

      <ol className="divide-y divide-border">
        {publications.map((pub) => (
          <li key={pub.title} className="grid gap-2 py-6 first:pt-0 md:grid-cols-[12rem_minmax(0,1fr)] md:gap-8">
            <p className="text-sm text-muted-foreground md:pt-1">
              {pub.status}
              {pub.role && <span className="block">{pub.role}</span>}
            </p>
            <div className="max-w-3xl">
              <h3 className="text-pretty font-display text-xl font-bold leading-snug tracking-tight">
                {pub.title}
              </h3>
              <p className="mt-2 text-muted-foreground">{pub.venue}</p>
              {pub.doi && (
                <a
                  href={`https://doi.org/${pub.doi}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-block text-sm font-medium text-accent underline decoration-accent/30 underline-offset-4 transition-colors hover:decoration-accent"
                >
                  DOI: {pub.doi}
                </a>
              )}
              <p className="mt-3 text-sm">{pub.topics.join(' · ')}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
