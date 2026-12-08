import type { Profile, SocialLink } from './types'

const siteUrl = 'https://temfack-takondje-rolex.netlify.app'

export const profile: Profile = {
  fullName: 'Temfack Takondje Rolex',
  nameLines: ['Temfack', 'Takondje', 'Rolex'],
  shortName: 'Rolex',
  title: 'Software Engineer & Full-Stack Developer',
  roles: ['Software Engineer', 'Full-Stack Developer'],
  valueProposition:
    'I design and build reliable web applications end to end — from the database schema to the last pixel of the interface.',
  // Sample biography: replace with your own story.
  bio: [
    'I’m a software engineer who enjoys the whole journey of a product: understanding the problem, modelling the data, shaping the API, and polishing an interface people actually want to use.',
    'Most of my work lives in the TypeScript ecosystem — React on the front, Node.js on the back, and PostgreSQL underneath. I care about clear code, fast pages, and accessible interfaces, and I’m happiest on small teams where engineers talk directly to the people they build for.',
    'Outside client work I contribute to open-source tooling, mentor students who are just starting out, and keep a running list of side projects that are always “almost done”.',
  ],
  focusAreas: [
    'Full-stack web applications',
    'API design & integrations',
    'Dashboards & internal tools',
    'Performance & accessibility',
  ],
  location: 'Cameroon · open to remote',
  availability: 'Available for freelance & full-time roles',
  email: 'temfacktakondjer@gmail.com',
  github: 'https://github.com/Temrick-rolex',
  linkedin: 'https://www.linkedin.com/in/rolex-temfack-takondje-b9625437b/',
  resumeUrl: '/resume',
  profileImage: {
    src: '/images/rolex-portrait.webp',
    fallback: '/images/rolex-portrait.png',
    alt: 'Temfack Takondje Rolex in a dark suit and tie, wearing a green graduation stole',
    width: 228,
    height: 513,
  },
  // Sample figures: update them to match your real track record.
  highlights: [
    { value: '3+', label: 'years writing production code' },
    { value: '17', label: 'projects shipped for clients & teams' },
    { value: '24', label: 'technologies used in production' },
    { value: '4', label: 'open-source repos maintained' },
  ],
  siteUrl,
  seo: {
    title: 'Temfack Takondje Rolex — Software Engineer & Full-Stack Developer',
    description:
      'Portfolio of Temfack Takondje Rolex, a software engineer and full-stack developer building reliable web applications with React, TypeScript, Node.js and PostgreSQL.',
    ogImage: `${siteUrl}/og-image.png`,
  },
}

export const socialLinks: SocialLink[] = [
  { label: 'GitHub', href: profile.github, handle: '@Temrick-rolex' },
  {
    label: 'LinkedIn',
    href: profile.linkedin,
    handle: 'in/rolex-temfack-takondje',
  },
  { label: 'Email', href: `mailto:${profile.email}`, handle: profile.email },
]

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
] as const

export type SectionId = (typeof navLinks)[number]['id']
