import type { Education, Experience } from './types'

/*
 * Sample experience — replace it with your own history.
 * Entries are sorted automatically (current roles first, then newest start
 * date), so you can add them in any order.
 */
export const experience: Experience[] = [
  {
    id: 'freelance',
    role: 'Freelance Full-Stack Developer',
    organization: 'Self-employed',
    type: 'Freelance',
    startDate: '2024-09',
    location: 'Remote',
    description:
      'Designing and building web applications for small businesses and startups, from first conversation to production deployment and maintenance.',
    achievements: [
      'Delivered 9 client projects, including an inventory SaaS now used daily by three retail shops.',
      'Set up CI pipelines and preview deployments so clients review every change before it goes live.',
      'Wrote handover documentation that let two clients’ in-house staff take over routine updates.',
    ],
    technologies: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Docker'],
  },
  {
    id: 'kora',
    role: 'Software Engineering Intern',
    organization: 'Kora Digital Studio',
    type: 'Internship',
    startDate: '2024-03',
    endDate: '2024-08',
    location: 'Hybrid',
    description:
      'Joined a six-person product team building payment and reporting tools for e-commerce merchants.',
    achievements: [
      'Built the transaction-matching service behind the Reconcile dashboard.',
      'Cut the p95 response time of the reporting API from 1.4 s to 180 ms with query rewrites and indexes.',
      'Raised test coverage of the billing module from 41% to 78%.',
    ],
    technologies: ['NestJS', 'Next.js', 'PostgreSQL', 'Redis', 'Jest'],
  },
  {
    id: 'oss',
    role: 'Open-Source Contributor',
    organization: 'GitHub',
    type: 'Open source',
    startDate: '2023-06',
    description:
      'Contributing fixes, documentation and small features to JavaScript tooling I rely on, and maintaining a few starters of my own.',
    achievements: [
      'Maintain the CampusDesk starter used by other student teams.',
      'Merged pull requests improving form accessibility and TypeScript types in community UI libraries.',
    ],
    technologies: ['TypeScript', 'React', 'Vitest'],
    link: 'https://github.com/Temrick-rolex',
  },
  {
    id: 'webdev-club',
    role: 'Web Developer',
    organization: 'Student Tech Club',
    type: 'Full-time',
    startDate: '2022-10',
    endDate: '2024-02',
    location: 'On campus',
    description:
      'Built and ran the club’s event site and registration system while studying, and led weekly web-development workshops.',
    achievements: [
      'Handled registrations for 600+ attendees across four events.',
      'Ran 30+ beginner workshops on HTML, CSS, JavaScript and Git.',
    ],
    technologies: ['JavaScript', 'PHP', 'MySQL'],
  },
]

// Sample education — replace with your real degree and school.
export const education: Education[] = [
  {
    id: 'degree',
    degree: 'Bachelor of Technology in Software Engineering',
    school: 'University Institute of Technology',
    startDate: '2021-10',
    endDate: '2024-07',
    description:
      'Graduated with distinction. Final-year project: CampusDesk, a student portal for timetables, grades and announcements.',
  },
]

/** Current entries first, then newest start date. Does not mutate input. */
export function sortExperience<T extends { startDate: string; endDate?: string; id: string }>(
  list: T[],
): T[] {
  return [...list].sort((a, b) => {
    if (!a.endDate !== !b.endDate) return a.endDate ? 1 : -1
    if (a.startDate !== b.startDate) return a.startDate < b.startDate ? 1 : -1
    if ((a.endDate ?? '') !== (b.endDate ?? ''))
      return (a.endDate ?? '') < (b.endDate ?? '') ? 1 : -1
    return a.id.localeCompare(b.id)
  })
}

const monthFormatter = new Intl.DateTimeFormat('en', {
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
})

/** Formats a YYYY-MM value as "Mar 2024" (UTC, so server and browser agree). */
export function formatMonth(value: string) {
  const [year, month] = value.split('-').map(Number)
  return monthFormatter.format(new Date(Date.UTC(year, (month || 1) - 1, 1)))
}

export function formatRange(start: string, end?: string) {
  return `${formatMonth(start)} — ${end ? formatMonth(end) : 'Present'}`
}
