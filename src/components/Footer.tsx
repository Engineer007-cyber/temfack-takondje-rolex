import { ArrowUp, Download } from 'lucide-react'
import { navLinks, profile } from '../data/profile'
import { SocialLinks } from './SocialLinks'

export function Footer() {
  const year = new Date().getUTCFullYear()
  return (
    <footer className="relative border-t border-line/70 bg-surface/60">
      <div className="mx-auto max-w-7xl px-5 pb-10 pt-16 sm:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-display text-2xl font-semibold">{profile.fullName}</p>
            <p className="mt-2 max-w-sm text-sm text-muted">{profile.valueProposition}</p>
            <SocialLinks className="mt-6" />
          </div>
          <nav aria-label="Footer" className="md:col-span-4">
            <p className="eyebrow mb-4">Navigate</p>
            <ul className="grid grid-cols-2 gap-y-2.5 text-sm">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a href={`#${link.id}`} className="link-underline text-muted hover:text-fg">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex flex-col items-start gap-3 md:col-span-3 md:items-end">
            <a href={profile.resumeUrl} className="btn btn-ghost !min-h-10 !text-sm">
              <Download aria-hidden="true" size={15} />
              Download résumé
            </a>
            <a href="#home" className="btn btn-ghost !min-h-10 !text-sm">
              <ArrowUp aria-hidden="true" size={15} />
              Back to top
            </a>
          </div>
        </div>

        <p
          aria-hidden="true"
          className="-mb-[0.12em] mt-12 select-none font-display font-bold uppercase leading-none tracking-[-0.04em] text-transparent [-webkit-text-stroke:1px_rgba(30,58,76,0.9)]"
          style={{ fontStretch: '78%', fontSize: 'clamp(6rem, 26vw, 22rem)' }}
        >
          {profile.shortName}.
        </p>

        <div className="mt-8 flex flex-col gap-3 border-t border-line/60 pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {profile.fullName}. All rights reserved.</p>
          <p className="font-mono">Built with React, TypeScript &amp; Tailwind CSS</p>
        </div>
      </div>
    </footer>
  )
}
