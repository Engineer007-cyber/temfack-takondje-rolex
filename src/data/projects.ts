import type { Project } from './types'

/*
 * Sample projects — replace them with your own work.
 * - `featured: false` hides a project without deleting it.
 * - `order` controls the display order (lowest first).
 * - `liveUrl` / `sourceUrl` are optional; buttons only appear when set.
 * - `image` is optional; without it a drawn preview matching `preview` is shown.
 */
export const projects: Project[] = [
  {
    id: 'ledgerline',
    title: 'Ledgerline',
    summary:
      'Invoicing and stock management for small retailers, built to work on a shaky 3G connection.',
    type: 'Full-stack SaaS',
    stack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Prisma', 'Docker'],
    tags: ['Full-Stack', 'React', 'Node.js'],
    featured: true,
    order: 1,
    preview: 'dashboard',
    startDate: '2025-02',
    endDate: '2025-09',
    caseStudy: {
      problem:
        'Shop owners were tracking stock in notebooks and spreadsheets, so they ran out of best-sellers and had no clear picture of who still owed them money.',
      role: 'Lead developer — data model, API, React front end and deployment, working directly with three pilot shops.',
      decisions: [
        'Modelled stock as an append-only movement ledger in PostgreSQL, so every quantity can be traced back to a sale, delivery or correction.',
        'Queued writes offline in IndexedDB and synced them in order once the connection returned, with server-side idempotency keys to avoid duplicates.',
        'Generated invoices as PDFs on the server so they look identical on any phone.',
      ],
      results: [
        'Pilot shops cut month-end reconciliation from about two days to under three hours.',
        'Stock-outs on the top 20 products dropped by 38% over the first quarter.',
      ],
    },
  },
  {
    id: 'reconcile',
    title: 'Reconcile',
    summary:
      'A dashboard that matches mobile-money payments against orders and flags the ones that don’t line up.',
    type: 'Fintech dashboard',
    stack: ['Next.js', 'TypeScript', 'NestJS', 'PostgreSQL', 'Redis'],
    tags: ['Full-Stack', 'Fintech', 'Data'],
    featured: true,
    order: 2,
    preview: 'analytics',
    startDate: '2024-10',
    endDate: '2025-01',
    caseStudy: {
      problem:
        'An e-commerce team spent hours each morning cross-checking payment-provider exports against orders by hand, and refunds slipped through.',
      role: 'Full-stack developer — matching engine, import pipeline and the review interface.',
      decisions: [
        'Built a rule-based matcher (amount, reference, time window) with a confidence score, leaving only ambiguous cases for humans.',
        'Processed CSV imports in background jobs backed by Redis, so a 40k-row file never blocks the UI.',
        'Kept an audit trail of every manual match for the finance team.',
      ],
      results: [
        '93.6% of transactions are now matched automatically.',
        'Daily review time went from roughly 3 hours to 25 minutes.',
      ],
    },
  },
  {
    id: 'campusdesk',
    title: 'CampusDesk',
    summary:
      'A student portal for timetables, grades and announcements, designed mobile-first for a 2,400-student institute.',
    type: 'Web platform',
    stack: ['React', 'Express', 'MySQL', 'Tailwind CSS', 'JWT'],
    tags: ['Full-Stack', 'Education', 'Open Source'],
    featured: true,
    order: 3,
    preview: 'portal',
    startDate: '2024-01',
    endDate: '2024-06',
    caseStudy: {
      problem:
        'Timetable changes and results were posted on paper notice boards, so students often missed updates or travelled to campus for cancelled classes.',
      role: 'Final-year project, built in a team of three — I owned the API, authentication and the notification system.',
      decisions: [
        'Role-based access for students, lecturers and administrators enforced in API middleware.',
        'Sent web push notifications for timetable changes, with an SMS fallback for students without smartphones.',
        'Designed every screen for a 360px viewport first, then scaled up.',
      ],
      results: [
        'Adopted by four departments during the pilot semester.',
        'Graded with distinction and released as an open-source starter for other student teams.',
      ],
    },
  },
  {
    id: 'portfolio',
    title: 'This portfolio',
    summary:
      'The site you are on: a fast, accessible single-page portfolio whose content lives entirely in typed data files.',
    type: 'Personal website',
    stack: ['React', 'TypeScript', 'TanStack Start', 'Tailwind CSS', 'Netlify'],
    tags: ['React', 'Accessibility', 'Performance'],
    featured: true,
    order: 4,
    preview: 'site',
    liveUrl: 'https://temfack-takondje-rolex.netlify.app',
    startDate: '2026-11',
    caseStudy: {
      problem:
        'Recruiters and clients need to understand who I am, what I build and how to reach me in under a minute — on any device.',
      role: 'Design and development.',
      decisions: [
        'Server-rendered with zero client-side data fetching, so content is visible before JavaScript loads.',
        'Separated all content into typed data files to make updates a one-file change.',
        'Self-hosted variable fonts and a cut-out portrait served as a 20 KB WebP.',
      ],
      results: [
        'Keyboard-navigable throughout, with visible focus states and reduced-motion support.',
      ],
    },
  },
  {
    id: 'weather-cli',
    title: 'Forecast CLI',
    summary: 'A small terminal weather client — hidden as an example of `featured: false`.',
    type: 'CLI tool',
    stack: ['Node.js', 'TypeScript'],
    tags: ['Open Source'],
    featured: false,
    order: 5,
    preview: 'site',
    caseStudy: {
      problem: 'Checking the forecast without leaving the terminal.',
      role: 'Solo project.',
      decisions: ['Cached responses for ten minutes to respect API limits.'],
      results: ['Used daily by a handful of friends.'],
    },
  },
]

/** Projects that should be shown, in display order. */
export function featuredProjects(list: Project[] = projects) {
  return list
    .filter((project) => project.featured)
    .sort((a, b) => a.order - b.order)
}
