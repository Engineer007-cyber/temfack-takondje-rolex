import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'
import { NotFoundPage } from '../components/NotFoundPage'
import { profile } from '../data/profile'

import '../styles.css'

const { seo } = profile

// Structured data so search engines understand who the site is about.
const personJsonLd = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.fullName,
  jobTitle: profile.title,
  email: `mailto:${profile.email}`,
  url: profile.siteUrl,
  image: `${profile.siteUrl}${profile.profileImage.fallback}`,
  sameAs: [profile.github, profile.linkedin],
}).replace(/</g, '\\u003c')

export const Route = createRootRoute({
  notFoundComponent: NotFoundPage,
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' },
      { title: seo.title },
      { name: 'description', content: seo.description },
      { name: 'author', content: profile.fullName },
      { name: 'theme-color', content: '#0A0F14' },
      { name: 'color-scheme', content: 'dark' },
      { property: 'og:type', content: 'website' },
      { property: 'og:site_name', content: profile.fullName },
      { property: 'og:title', content: seo.title },
      { property: 'og:description', content: seo.description },
      { property: 'og:url', content: profile.siteUrl },
      { property: 'og:image', content: seo.ogImage },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      { property: 'og:image:alt', content: `${profile.fullName} — ${profile.title}` },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: seo.title },
      { name: 'twitter:description', content: seo.description },
      { name: 'twitter:image', content: seo.ogImage },
    ],
    links: [
      { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' },
      { rel: 'icon', href: '/favicon-32.png', type: 'image/png', sizes: '32x32' },
      { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
      { rel: 'canonical', href: profile.siteUrl },
      { rel: 'preload', href: profile.profileImage.src, as: 'image', type: 'image/webp' },
    ],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: personJsonLd }} />
      </head>
      <body>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-emerald focus:px-5 focus:py-3 focus:font-semibold focus:text-ink-900"
        >
          Skip to content
        </a>
        {children}
        <div aria-hidden="true" className="grain" />
        <Scripts />
      </body>
    </html>
  )
}
