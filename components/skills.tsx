import { SectionHeading } from '@/components/section-heading'

// Skills still being learned, hidden until ready to show:
// Backend: JWT auth, Alembic · Databases: Redis · Tools: Postman
const skills = [
  { group: 'Languages', items: ['Python', 'JavaScript', 'TypeScript', 'SQL', 'Java', 'C'] },
  { group: 'Backend', items: ['FastAPI', 'Pydantic', 'Node.js', 'Express', 'SQLAlchemy', 'REST API design'] },
  { group: 'Frontend', items: ['React', 'Next.js', 'Vite', 'Tailwind CSS', 'Recharts', 'MapLibre GL JS'] },
  { group: 'Data and ML', items: ['pandas', 'NumPy', 'SciPy', 'scikit-learn', 'statsmodels', 'time-series forecasting'] },
  { group: 'Databases', items: ['PostgreSQL', 'PostGIS', 'MongoDB', 'SQLite'] },
  { group: 'AI', items: ['LLMs', 'RAG', 'multi-agent workflows', 'Milvus', 'IBM watsonx.ai', 'prompt engineering'] },
  { group: 'Tools', items: ['Git', 'GitHub', 'Docker', 'Docker Compose', 'Vercel', 'Netlify', 'Linux'] },
]

export function Skills() {
  return (
    <section
      aria-labelledby="skills-title"
      id="skills"
      className="mx-auto max-w-6xl scroll-mt-28 border-t border-border px-6 py-20 sm:scroll-mt-20"
    >
      <SectionHeading title="Skills" id="skills-title" />

      <dl className="grid gap-x-12 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((skill) => (
          <div key={skill.group}>
            <dt className="font-display font-bold">{skill.group}</dt>
            <dd className="mt-2 leading-relaxed text-muted-foreground">{skill.items.join(', ')}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
