import { Mail } from 'lucide-react'
import { socialLinks } from '../data/profile'
import type { SocialLink } from '../data/types'
import { GitHubIcon, LinkedInIcon } from './icons/BrandIcons'
import { cn } from '../lib/utils'

export function SocialIcon({ label, size = 18 }: { label: SocialLink['label']; size?: number }) {
  if (label === 'GitHub') return <GitHubIcon size={size} />
  if (label === 'LinkedIn') return <LinkedInIcon size={size} />
  return <Mail aria-hidden="true" size={size} />
}

export function externalProps(href: string) {
  return href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {}
}

/** Round icon buttons for GitHub, LinkedIn and email. */
export function SocialLinks({ className }: { className?: string }) {
  return (
    <ul className={cn('flex items-center gap-3', className)} aria-label="Social profiles">
      {socialLinks.map((link) => (
        <li key={link.label}>
          <a
            href={link.href}
            className="icon-btn"
            aria-label={link.label === 'Email' ? `Email ${link.handle}` : `${link.label} profile (opens in a new tab)`}
            title={link.label}
            {...externalProps(link.href)}
          >
            <SocialIcon label={link.label} />
          </a>
        </li>
      ))}
    </ul>
  )
}
