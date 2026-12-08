/**
 * Content types for the portfolio. Every section of the site renders from the
 * data files in this folder, so updating content never requires touching a
 * component. The shapes are plain, serializable objects, which keeps them easy
 * to move to a headless CMS or a JSON source later.
 */

export type SocialLink = {
  label: 'GitHub' | 'LinkedIn' | 'Email'
  href: string
  /** Short text shown next to the icon, e.g. a handle. */
  handle: string
}

export type Highlight = {
  value: string
  label: string
}

export type Profile = {
  fullName: string
  /** Name split into display lines for the hero. */
  nameLines: string[]
  shortName: string
  title: string
  roles: string[]
  valueProposition: string
  bio: string[]
  focusAreas: string[]
  location: string
  availability: string
  email: string
  github: string
  linkedin: string
  /** Page or file the "Download Résumé" buttons open. */
  resumeUrl: string
  profileImage: { src: string; fallback: string; alt: string; width: number; height: number }
  highlights: Highlight[]
  siteUrl: string
  seo: { title: string; description: string; ogImage: string }
}

export type SkillCategory =
  | 'Frontend'
  | 'Backend'
  | 'Databases'
  | 'DevOps & Tools'
  | 'Testing'

export type SkillLevel = 'core' | 'proficient' | 'familiar'

export type Skill = {
  name: string
  category: SkillCategory
  level?: SkillLevel
}

export type ProjectPreviewKind = 'dashboard' | 'portal' | 'analytics' | 'site'

export type Project = {
  id: string
  title: string
  summary: string
  type: string
  stack: string[]
  tags: string[]
  /** Hidden projects stay in the file but are not rendered. */
  featured: boolean
  /** Lower numbers appear first. */
  order: number
  liveUrl?: string
  sourceUrl?: string
  /** Screenshot in /public. When absent, a drawn preview is shown instead. */
  image?: { src: string; alt: string }
  preview: ProjectPreviewKind
  startDate?: string
  endDate?: string
  caseStudy: {
    problem: string
    role: string
    decisions: string[]
    results: string[]
  }
}

export type ExperienceType =
  | 'Full-time'
  | 'Internship'
  | 'Freelance'
  | 'Open source'

export type Experience = {
  id: string
  role: string
  organization: string
  type: ExperienceType
  /** YYYY-MM */
  startDate: string
  /** YYYY-MM, or omit for a current role. */
  endDate?: string
  location?: string
  description: string
  achievements: string[]
  technologies: string[]
  link?: string
}

export type Education = {
  id: string
  degree: string
  school: string
  startDate: string
  endDate?: string
  description: string
}
