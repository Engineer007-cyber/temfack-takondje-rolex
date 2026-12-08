import { Code2, Database, FlaskConical, Server, Wrench } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { skillLevelLabels, skillsByCategory } from '../../data/skills'
import type { SkillCategory } from '../../data/types'
import { SectionHeading } from '../SectionHeading'
import { SkillBadge } from '../SkillBadge'
import { cn } from '../../lib/utils'

const icons: Record<SkillCategory, LucideIcon> = {
  Frontend: Code2,
  Backend: Server,
  Databases: Database,
  'DevOps & Tools': Wrench,
  Testing: FlaskConical,
}

// Bento layout: two wide cards, then three narrower ones.
const spans = ['lg:col-span-7', 'lg:col-span-5', 'lg:col-span-4', 'lg:col-span-4', 'lg:col-span-4']

export function Skills() {
  const groups = skillsByCategory().filter((group) => group.skills.length)
  return (
    <section id="skills" aria-labelledby="skills-title" className="relative border-y border-line/60 bg-surface/30">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 md:py-32">
        <SectionHeading
          id="skills-title"
          index="02"
          eyebrow="Skills"
          title="The toolkit I reach for."
          description="Grouped by where they sit in the stack. Dots show how deeply I’ve used each one."
        >
          <ul className="flex flex-col gap-2 font-mono text-xs text-muted" aria-label="Proficiency legend">
            {(Object.keys(skillLevelLabels) as (keyof typeof skillLevelLabels)[]).map((level, index) => (
              <li key={level} className="flex items-center gap-2.5">
                <span className="flex gap-0.5" aria-hidden="true">
                  {[0, 1, 2].map((dot) => (
                    <span key={dot} className={cn('h-1.5 w-1.5 rounded-full', dot < 3 - index ? 'bg-emerald' : 'bg-line')} />
                  ))}
                </span>
                {skillLevelLabels[level]}
              </li>
            ))}
          </ul>
        </SectionHeading>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-12">
          {groups.map((group, index) => {
            const Icon = icons[group.name]
            return (
              <article
                key={group.name}
                aria-labelledby={`skills-${index}`}
                className={cn(
                  'card reveal spotlight group p-6 transition-colors duration-300 hover:border-emerald/35 sm:p-8',
                  spans[index] ?? 'lg:col-span-4',
                  index === groups.length - 1 && groups.length % 2 === 1 && 'md:col-span-2 lg:col-span-4',
                )}
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="grid h-11 w-11 place-items-center rounded-xl border border-line bg-ink-900/70 text-emerald-soft transition-colors group-hover:border-emerald/50">
                    <Icon aria-hidden="true" size={20} />
                  </span>
                  <span className="font-mono text-xs text-muted">
                    {String(group.skills.length).padStart(2, '0')} tools
                  </span>
                </div>
                <h3 id={`skills-${index}`} className="mt-6 text-2xl font-semibold">
                  {group.name}
                </h3>
                <p className="mt-2 text-sm text-muted">{group.blurb}</p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <SkillBadge key={skill.name} skill={skill} />
                  ))}
                </ul>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
