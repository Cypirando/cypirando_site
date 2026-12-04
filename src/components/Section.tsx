import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

export function Section({
  id,
  title,
  children,
  className = '',
}: {
  id: string
  title: string
  children: ReactNode
  className?: string
}) {
  const headingId = `${id}-heading`
  return (
    <section id={id} aria-labelledby={headingId} className={`py-16 sm:py-24 ${className}`}>
      <div className="mx-auto max-w-5xl px-5 sm:px-6">
        <Reveal>
          <h2
            id={headingId}
            className="mb-10 flex items-center gap-3 text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-50"
          >
            <span
              aria-hidden="true"
              className="h-6 w-1 rounded-full bg-accent-600 dark:bg-accent-400"
            />
            {title}
          </h2>
          {children}
        </Reveal>
      </div>
    </section>
  )
}
