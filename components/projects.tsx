import Image from 'next/image'
import { SectionHeading } from '@/components/section-heading'

type Project = {
  title: string
  context: string
  description: string
  stack: string[]
  image?: string
  href: string
  linkLabel: string
}

const projects: Project[] = [
  {
    title: 'TerraScope',
    context: 'Technical lead, three-person team · ongoing',
    description:
      'Real estate investment analytics for Texas property markets. A FastAPI service on PostgreSQL and PostGIS serves 487,000+ parcels built from TCAD, Zillow ZHVI, permit and auction records through 40+ endpoints, with weekly email alerts across 146 ZIP codes and a MapLibre map in Next.js.',
    stack: ['FastAPI', 'PostgreSQL', 'PostGIS', 'Next.js', 'MapLibre GL'],
    image: '/projects/terrascope.png',
    href: 'https://terrascope-lyart.vercel.app/',
    linkLabel: 'Live site',
  },
  {
    title: 'Gold Price Analysis & Prediction',
    context: 'Time-series forecasting, MCA project',
    description:
      'Forty years of gold prices across two markets. A Python pipeline tests stationarity, fits multiple regression and SARIMA on the same test window (R² 0.92 against −0.00), and forecasts twelve months ahead. Results reach a 9-screen React 19 dashboard through a 14-endpoint Express API with JWT auth.',
    stack: ['Python', 'statsmodels', 'Express', 'MongoDB', 'React 19', 'TypeScript'],
    image: '/projects/gold-price.png',
    href: 'https://mygoldprice-wisp-dd7a12.netlify.app/',
    linkLabel: 'Live site',
  },
  {
    title: 'AI Nutrition Agent',
    context: 'IBM SkillsBuild hackathon',
    description:
      'A multi-agent assistant: an intent detector routes each message to a food log, meal plan, nutrition Q&A or health advisory agent. Answers draw on USDA, WHO, NIH and IFCT data through RAG over Milvus, and meals can be logged by text, photo or voice.',
    stack: ['Python', 'FastAPI', 'React', 'Milvus', 'IBM watsonx.ai', 'Docker Compose'],
    href: 'https://github.com/Harunrashid444/AI-Nutrition-Agent',
    linkLabel: 'Code on GitHub',
  },
  {
    title: 'This portfolio',
    context: 'Personal site',
    description:
      'The site you are reading, built with Next.js and Tailwind CSS and deployed on Vercel.',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    image: '/projects/portfolio.png',
    href: 'https://github.com/Harunrashid444/My-Portfolio-Website',
    linkLabel: 'Code on GitHub',
  },
]

const agents = ['Food log', 'Meal plan', 'Nutrition Q&A', 'Health advisory']

function AgentDiagram() {
  return (
    <div
      role="img"
      aria-label="Diagram: an intent detector routes messages to four agents, which share a Milvus knowledge base"
      className="flex w-full flex-col justify-center gap-4 bg-muted px-5 py-8 text-sm sm:aspect-[16/10] sm:gap-5 sm:p-10"
    >
      <div className="mx-auto rounded-md bg-primary px-4 py-2.5 font-medium text-primary-foreground">
        Intent detector
      </div>
      <div aria-hidden="true" className="mx-auto h-5 w-px bg-foreground/30" />
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {agents.map((agent) => (
          <div key={agent} className="rounded-md border border-border bg-card px-3 py-2.5 text-center font-medium">
            {agent}
          </div>
        ))}
      </div>
      <div aria-hidden="true" className="mx-auto h-5 w-px bg-foreground/30" />
      <div className="mx-auto rounded-md border border-accent/40 bg-accent/10 px-4 py-2.5 text-center text-accent">
        RAG over USDA, WHO, NIH, IFCT data in Milvus
      </div>
    </div>
  )
}

export function Projects() {
  return (
    <section
      aria-labelledby="projects-title"
      id="projects"
      className="mx-auto max-w-6xl scroll-mt-28 border-t border-border px-6 py-20 sm:scroll-mt-20"
    >
      <SectionHeading title="Projects" id="projects-title" />

      <ul className="flex flex-col gap-16 md:gap-20">
        {projects.map((project, i) => (
          <li key={project.title} className="grid items-center gap-6 md:grid-cols-2 md:gap-12">
            <a
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={-1}
              aria-hidden="true"
              className={`block overflow-hidden rounded-xl border border-border ${i % 2 === 1 ? 'md:order-2' : ''}`}
            >
              {project.image ? (
                <Image
                  src={project.image}
                  alt=""
                  width={1280}
                  height={800}
                  sizes="(min-width: 1152px) 540px, (min-width: 768px) 50vw, 100vw"
                  className="aspect-[16/10] w-full object-cover object-top"
                />
              ) : (
                <AgentDiagram />
              )}
            </a>
            <div>
              <p className="text-sm text-muted-foreground">{project.context}</p>
              <h3 className="mt-1 font-display text-2xl font-bold tracking-tight md:text-3xl">
                {project.title}
              </h3>
              <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">
                {project.description}
              </p>
              <p className="mt-4 text-sm">
                <span className="sr-only">Built with: </span>
                {project.stack.join(' · ')}
              </p>
              <a
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-block text-sm font-medium text-accent underline decoration-accent/30 underline-offset-4 transition-colors hover:decoration-accent"
              >
                {project.linkLabel}
                <span className="sr-only"> for {project.title} (opens in a new tab)</span>
              </a>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
