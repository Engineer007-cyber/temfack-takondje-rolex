import type { Skill } from '../data/types'
import { skillLevelLabels } from '../data/skills'

const dots = { core: 3, proficient: 2, familiar: 1 } as const

/** A skill chip with a three-dot proficiency indicator readable without hover. */
export function SkillBadge({ skill }: { skill: Skill }) {
  const filled = skill.level ? dots[skill.level] : 0
  return (
    <li className="chip">
      <span>{skill.name}</span>
      {skill.level && (
        <span className="flex gap-0.5" aria-label={skillLevelLabels[skill.level]} role="img">
          {[0, 1, 2].map((dot) => (
            <span
              key={dot}
              className={dot < filled ? 'h-1.5 w-1.5 rounded-full bg-emerald' : 'h-1.5 w-1.5 rounded-full bg-line'}
            />
          ))}
        </span>
      )}
    </li>
  )
}
