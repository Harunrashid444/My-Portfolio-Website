import { CopyEmail } from '@/components/copy-email'

const links = [
  { label: 'GitHub', value: 'Harunrashid444', href: 'https://github.com/Harunrashid444' },
  { label: 'LinkedIn', value: 'harunrashiid', href: 'https://linkedin.com/in/harunrashiid' },
  { label: 'Phone', value: '+91 62051 23161', href: 'tel:+916205123161' },
  { label: 'Location', value: 'Greater Noida, India', href: null },
]

export function Contact() {
  return (
    <section
      aria-labelledby="contact-title"
      id="contact"
      className="scroll-mt-28 bg-primary text-primary-foreground [--ring:var(--primary-foreground)] sm:scroll-mt-20"
    >
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-24">
        <h2 id="contact-title" className="font-display text-4xl font-extrabold tracking-tight md:text-6xl">
          Contact
        </h2>
        <p className="mt-4 max-w-xl text-lg leading-relaxed text-primary-foreground/70">
          Open to full-stack, backend and data roles, remote or on-site. Email is the quickest way
          to reach me.
        </p>

        <div className="mt-8">
          <CopyEmail email="harunrashidwork@gmail.com" />
        </div>

        <dl className="mt-14 grid gap-6 border-t border-primary-foreground/15 pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {links.map((link) => (
            <div key={link.label}>
              <dt className="text-sm text-primary-foreground/60">{link.label}</dt>
              <dd className="mt-1">
                {link.href ? (
                  <a
                    href={link.href}
                    {...(link.href.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })}
                    className="underline decoration-primary-foreground/30 underline-offset-4 transition-colors hover:decoration-primary-foreground"
                  >
                    {link.value}
                  </a>
                ) : (
                  link.value
                )}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
