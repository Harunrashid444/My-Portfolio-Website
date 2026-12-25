export function SectionHeading({ title, id, intro }: { title: string; id: string; intro?: string }) {
  return (
    <div className="mb-10 max-w-2xl">
      <h2 id={id} className="font-display text-3xl font-bold tracking-tight md:text-4xl">
        {title}
      </h2>
      {intro && <p className="mt-3 text-lg leading-relaxed text-muted-foreground">{intro}</p>}
    </div>
  )
}
