import type { ReactNode } from 'react'
import { cn } from '../lib/utils'

type Props = {
  id: string
  index: string
  eyebrow: string
  title: ReactNode
  description?: ReactNode
  className?: string
  children?: ReactNode
}

/** Numbered section title used across the page. */
export function SectionHeading({ id, index, eyebrow, title, description, className, children }: Props) {
  return (
    <header className={cn('reveal mb-12 flex flex-col gap-6 md:mb-16 md:flex-row md:items-end md:justify-between', className)}>
      <div className="max-w-2xl">
        <p className="eyebrow mb-4 flex items-center gap-3">
          <span className="text-muted">{index}</span>
          <span aria-hidden="true" className="h-px w-8 bg-emerald/60" />
          {eyebrow}
        </p>
        <h2 id={id} className="text-4xl font-semibold text-fg sm:text-5xl md:text-[3.5rem]">
          {title}
        </h2>
        {description && <p className="mt-5 max-w-xl text-lg text-muted">{description}</p>}
      </div>
      {children}
    </header>
  )
}
