import { SectionHeading } from '@/components/section-heading'

const publications = [
  {
    title:
      'Artificial Intelligence in Real Estate: A Literature Review of Valuation, Digital Infrastructure, Investment Analytics and Business Communication',
    conference: '5th International SNAS Conference',
    organizer: 'Society of North American Scholars',
    location: 'USA',
    date: 'Oct 2026',
    note: 'University of Texas researchers, under Dr. Yetkin Yildirim',
    topics: ['AI', 'Real Estate', 'Property Valuation', 'Investment Analytics'],
  },
  {
    title:
      'What Readers Want: Five Gaps in AI-STEM Education Literature and a Roadmap for Multilingual Learners',
    conference: 'London International Conference',
    organizer: 'LIC',
    location: 'UK',
    date: null,
    note: null,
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
        intro="Literature reviews on how AI is changing real estate and STEM classrooms. Both papers were accepted for presentation at international conferences."
      />

      <ol className="divide-y divide-border">
        {publications.map((pub) => (
          <li key={pub.title} className="grid gap-2 py-6 first:pt-0 md:grid-cols-[12rem_minmax(0,1fr)] md:gap-8">
            <p className="text-sm text-muted-foreground md:pt-1">
              {pub.date ?? 'Accepted'}
              <span className="block">
                {pub.organizer}, {pub.location}
              </span>
            </p>
            <div className="max-w-3xl">
              <h3 className="text-pretty font-display text-xl font-bold leading-snug tracking-tight">
                {pub.title}
              </h3>
              <p className="mt-2 text-muted-foreground">
                {pub.conference}
                {pub.note && <>. {pub.note}.</>}
              </p>
              <p className="mt-3 text-sm">{pub.topics.join(' · ')}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
