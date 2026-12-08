import type { Skill, SkillCategory } from './types'

/** Category order and the one-line description shown on each card. */
export const skillCategories: { name: SkillCategory; blurb: string }[] = [
  {
    name: 'Frontend',
    blurb: 'Accessible, responsive interfaces with a component mindset.',
  },
  {
    name: 'Backend',
    blurb: 'Typed APIs, background jobs and third-party integrations.',
  },
  {
    name: 'Databases',
    blurb: 'Relational modelling first, with caching where it pays off.',
  },
  {
    name: 'DevOps & Tools',
    blurb: 'Reproducible environments and boring, reliable deploys.',
  },
  {
    name: 'Testing',
    blurb: 'Confidence from unit tests up to real browser flows.',
  },
]

// Add, remove or re-level skills here; the Skills section updates itself.
export const skills: Skill[] = [
  { name: 'React', category: 'Frontend', level: 'core' },
  { name: 'TypeScript', category: 'Frontend', level: 'core' },
  { name: 'Next.js', category: 'Frontend', level: 'proficient' },
  { name: 'Tailwind CSS', category: 'Frontend', level: 'core' },
  { name: 'HTML & CSS', category: 'Frontend', level: 'core' },
  { name: 'TanStack Router', category: 'Frontend', level: 'proficient' },
  { name: 'Redux Toolkit', category: 'Frontend', level: 'familiar' },

  { name: 'Node.js', category: 'Backend', level: 'core' },
  { name: 'Express', category: 'Backend', level: 'core' },
  { name: 'NestJS', category: 'Backend', level: 'proficient' },
  { name: 'REST APIs', category: 'Backend', level: 'core' },
  { name: 'GraphQL', category: 'Backend', level: 'familiar' },
  { name: 'Python', category: 'Backend', level: 'proficient' },
  { name: 'PHP / Laravel', category: 'Backend', level: 'familiar' },

  { name: 'PostgreSQL', category: 'Databases', level: 'core' },
  { name: 'Prisma ORM', category: 'Databases', level: 'core' },
  { name: 'MySQL', category: 'Databases', level: 'proficient' },
  { name: 'MongoDB', category: 'Databases', level: 'proficient' },
  { name: 'Redis', category: 'Databases', level: 'familiar' },

  { name: 'Git & GitHub', category: 'DevOps & Tools', level: 'core' },
  { name: 'Docker', category: 'DevOps & Tools', level: 'proficient' },
  { name: 'GitHub Actions', category: 'DevOps & Tools', level: 'proficient' },
  { name: 'Linux', category: 'DevOps & Tools', level: 'proficient' },
  { name: 'Netlify', category: 'DevOps & Tools', level: 'proficient' },
  { name: 'Figma', category: 'DevOps & Tools', level: 'familiar' },

  { name: 'Vitest', category: 'Testing', level: 'core' },
  { name: 'Jest', category: 'Testing', level: 'proficient' },
  { name: 'Testing Library', category: 'Testing', level: 'core' },
  { name: 'Playwright', category: 'Testing', level: 'proficient' },
  { name: 'Postman', category: 'Testing', level: 'proficient' },
]

export const skillLevelLabels = {
  core: 'Core — daily driver',
  proficient: 'Proficient — shipped with it',
  familiar: 'Familiar — used on real work',
} as const

export function skillsByCategory(list: Skill[] = skills) {
  return skillCategories.map((category) => ({
    ...category,
    skills: list.filter((skill) => skill.category === category.name),
  }))
}
