'use client'

import { useState } from 'react'

export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false)

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${email}`
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <a
        href={`mailto:${email}`}
        className="rounded-md bg-primary-foreground px-5 py-3 text-sm font-medium text-primary transition-colors hover:bg-primary-foreground/90"
      >
        {email}
      </a>
      <button
        type="button"
        onClick={handleCopy}
        className="rounded-md border border-primary-foreground/25 px-5 py-3 text-sm font-medium transition-colors hover:border-primary-foreground"
      >
        <span aria-live="polite">{copied ? 'Copied' : 'Copy email'}</span>
      </button>
    </div>
  )
}
