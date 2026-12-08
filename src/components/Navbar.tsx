import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { navLinks, profile } from '../data/profile'
import { useActiveSection, useScrolled } from '../hooks/useActiveSection'
import { cn } from '../lib/utils'
import { SocialLinks } from './SocialLinks'

const sectionIds = navLinks.map((link) => link.id)

export function Navbar() {
  const [open, setOpen] = useState(false)
  const active = useActiveSection(sectionIds)
  const scrolled = useScrolled()
  const toggleRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    const onResize = () => window.innerWidth >= 1024 && setOpen(false)
    document.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300',
        scrolled || open
          ? 'border-b border-line/70 bg-ink-900/80 backdrop-blur-xl'
          : 'border-b border-transparent',
      )}
    >
      <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
        <a href="#home" className="group flex items-center gap-3" aria-label={`${profile.fullName}, back to top`}>
          <span className="grid h-10 w-10 place-items-center rounded-xl border border-line bg-surface font-display text-[15px] font-bold tracking-tight transition-colors group-hover:border-emerald/60">
            T<span className="text-emerald">R</span>
          </span>
          <span className="hidden leading-tight sm:block">
            <span className="block font-display text-[15px] font-semibold tracking-tight">{profile.fullName}</span>
            <span className="block font-mono text-[11px] text-muted">{profile.roles[1].toLowerCase()}</span>
          </span>
        </a>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1 rounded-full border border-line/80 bg-surface/70 p-1 backdrop-blur">
            {navLinks.map((link) => {
              const isActive = active === link.id
              return (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    aria-current={isActive ? 'true' : undefined}
                    className={cn(
                      'relative block rounded-full px-4 py-2 text-sm transition-colors',
                      isActive ? 'bg-elevated text-fg' : 'text-muted hover:text-fg',
                    )}
                  >
                    {isActive && (
                      <span aria-hidden="true" className="absolute inset-x-4 -bottom-px h-px bg-gradient-to-r from-transparent via-emerald to-transparent" />
                    )}
                    {link.label}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a href="#contact" className="btn btn-primary hidden !min-h-10 !px-5 !text-sm sm:inline-flex">
            Hire me
            <ArrowUpRight aria-hidden="true" size={16} className="btn-icon" />
          </a>
          <button
            ref={toggleRef}
            type="button"
            className="icon-btn lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X aria-hidden="true" size={20} /> : <Menu aria-hidden="true" size={20} />}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        hidden={!open}
        className="h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-line/70 bg-ink-900/95 px-5 pb-10 pt-6 backdrop-blur-xl lg:hidden"
      >
        <nav aria-label="Mobile">
          <ul className="flex flex-col">
            {navLinks.map((link, index) => (
              <li key={link.id} className="border-b border-line/60">
                <a
                  href={`#${link.id}`}
                  onClick={() => setOpen(false)}
                  aria-current={active === link.id ? 'true' : undefined}
                  className={cn(
                    'flex items-baseline justify-between py-4 font-display text-3xl font-semibold tracking-tight',
                    active === link.id ? 'text-emerald-soft' : 'text-fg',
                  )}
                >
                  {link.label}
                  <span className="font-mono text-xs text-muted">0{index + 1}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a href="#contact" onClick={() => setOpen(false)} className="btn btn-primary mt-8 w-full">
          Hire me
          <ArrowUpRight aria-hidden="true" size={16} />
        </a>
        <a href={profile.resumeUrl} className="btn btn-ghost mt-3 w-full">
          View résumé
        </a>
        <SocialLinks className="mt-8 justify-center" />
      </div>
    </header>
  )
}
