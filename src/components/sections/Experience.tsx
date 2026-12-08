import { ArrowUpRight, MapPin } from 'lucide-react'
import { experience, formatMonth, sortExperience } from '../../data/experience'
import type { ExperienceType } from '../../data/types'
import { SectionHeading } from '../SectionHeading'
import { cn } from '../../lib/utils'

const typeStyles: Record<ExperienceType, string> = {
  'Full-time': 'border-emerald/40 text-emerald-soft',
  Internship: 'border-[#7dd3fc]/40 text-[#bae6fd]',
  Freelance: 'border-[#f2c14e]/40 text-[#fde68a]',
  'Open source': 'border-[#c4b5fd]/40 text-[#ddd6fe]',
}

export function Experience() {
  const entries = sortExperience(experience)
  return (
    <section id="experience" aria-labelledby="experience-title" className="relative border-y border-line/60 bg-surface/30">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-24 sm:px-8 md:py-32 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <SectionHeading
              id="experience-title"
              index="04"
              eyebrow="Experience"
              title="Where I’ve been building."
              description="Full-time work, internships, freelance projects and open-source contributions — most recent first."
              className="!mb-0"
            />
          </div>
        </div>

        <ol className="relative lg:col-span-8">
          <span aria-hidden="true" className="absolute bottom-4 left-[7px] top-3 w-px bg-gradient-to-b from-emerald via-line to-transparent" />
          {entries.map((item) => {
            const current = !item.endDate
            return (
              <li key={item.id} className="reveal relative pb-10 pl-10 last:pb-0">
                <span
                  aria-hidden="true"
                  className={cn(
                    'absolute left-0 top-2 grid h-[15px] w-[15px] place-items-center rounded-full border-2 bg-ink-900',
                    current ? 'border-emerald' : 'border-line',
                  )}
                >
                  {current && <span className="h-1.5 w-1.5 rounded-full bg-emerald" />}
                </span>
                <article className="card spotlight p-6 transition-colors hover:border-emerald/35 sm:p-8">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                    <span className={cn('rounded-full border px-2.5 py-0.5 font-mono text-[11px]', typeStyles[item.type])}>
                      {item.type}
                    </span>
                    <p className="font-mono text-xs text-muted">
                      <time dateTime={item.startDate}>{formatMonth(item.startDate)}</time>
                      {' — '}
                      {item.endDate ? <time dateTime={item.endDate}>{formatMonth(item.endDate)}</time> : <span className="text-emerald-soft">Present</span>}
                    </p>
                  </div>
                  <h3 className="mt-4 text-2xl font-semibold">{item.role}</h3>
                  <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-muted">
                    {item.link ? (
                      <a href={item.link} target="_blank" rel="noopener noreferrer" className="link-underline inline-flex items-center gap-1 text-fg">
                        {item.organization}
                        <ArrowUpRight aria-hidden="true" size={14} />
                        <span className="sr-only">(opens in a new tab)</span>
                      </a>
                    ) : (
                      <span className="text-fg">{item.organization}</span>
                    )}
                    {item.location && (
                      <span className="inline-flex items-center gap-1 text-sm">
                        <MapPin aria-hidden="true" size={13} />
                        {item.location}
                      </span>
                    )}
                  </p>
                  <p className="mt-4 text-muted">{item.description}</p>
                  {item.achievements.length > 0 && (
                    <ul className="mt-5 space-y-2.5">
                      {item.achievements.map((achievement) => (
                        <li key={achievement} className="flex gap-3 text-[0.95rem] text-fg/90">
                          <span aria-hidden="true" className="mt-2.5 h-px w-3 shrink-0 bg-emerald" />
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  )}
                  <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies used">
                    {item.technologies.map((tech) => (
                      <li key={tech} className="chip !py-1 !text-xs">
                        {tech}
                      </li>
                    ))}
                  </ul>
                </article>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
