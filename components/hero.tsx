import Image from 'next/image'
import profile from '@/public/profile.jpg'

const facts = [
  { label: 'Now', value: 'Technical lead, TerraScope' },
  { label: 'Studying', value: 'MCA, GL Bajaj (AKTU), 2025 to 2027' },
  { label: 'Based in', value: 'Greater Noida, India' },
]

export function Hero() {
  return (
    <section
      id="top"
      className="mx-auto grid max-w-6xl items-center gap-10 px-6 pb-16 pt-10 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] md:gap-16 md:pb-24 md:pt-20"
    >
      <div>
        <h1 className="font-display text-5xl font-extrabold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
          Harun Rashid Ansari
        </h1>
        <p className="mt-5 font-display text-xl font-semibold text-accent md:text-2xl">
          Full-stack developer
        </p>
        <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
          I build web applications end to end: Python and FastAPI services, PostgreSQL databases,
          and the React interfaces people actually use. I lead a three-person team building
          TerraScope, a real estate analytics platform covering 487,000+ property parcels in Texas.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="#projects"
            className="rounded-md bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/85"
          >
            See projects
          </a>
          <a
            href="mailto:harunrashidwork@gmail.com"
            className="rounded-md border border-border px-5 py-3 text-sm font-medium transition-colors hover:border-foreground"
          >
            Email me
          </a>
        </div>

        <dl className="mt-12 grid gap-x-8 gap-y-4 border-t border-border pt-6 text-sm sm:grid-cols-3">
          {facts.map((fact) => (
            <div key={fact.label}>
              <dt className="text-muted-foreground">{fact.label}</dt>
              <dd className="mt-1 font-medium">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="order-first mx-auto w-full max-w-[300px] md:order-none md:max-w-none">
        <Image
          src={profile}
          alt="Portrait of Harun Rashid Ansari"
          placeholder="blur"
          preload
          sizes="(min-width: 1024px) 420px, (min-width: 768px) 38vw, 300px"
          className="aspect-[4/5] w-full rounded-xl object-cover"
        />
      </div>
    </section>
  )
}
