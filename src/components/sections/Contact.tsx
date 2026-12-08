import { useState } from 'react'
import { ArrowUpRight, Check, Copy } from 'lucide-react'
import { profile, socialLinks } from '../../data/profile'
import { ContactForm } from '../ContactForm'
import { SectionHeading } from '../SectionHeading'
import { SocialIcon, externalProps } from '../SocialLinks'
import { trackPointer } from '../../lib/utils'

export function Contact() {
  const [copied, setCopied] = useState(false)

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative isolate overflow-hidden">
      <div aria-hidden="true" className="absolute left-1/2 top-40 -z-10 h-[34rem] w-[60rem] -translate-x-1/2 rounded-full bg-emerald/10 blur-[140px]" />
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 md:py-32">
        <SectionHeading
          id="contact-title"
          index="05"
          eyebrow="Contact"
          title={
            <>
              Have a project in mind? <span className="text-gradient">Let’s talk.</span>
            </>
          }
          description="Whether it’s a freelance build, a full-time role or a quick question about something I’ve made — my inbox is open."
        />

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="flex flex-col gap-4 lg:col-span-5">
            <div className="card reveal spotlight p-6 sm:p-8" onPointerMove={trackPointer}>
              <p className="eyebrow">Email me directly</p>
              <a
                href={`mailto:${profile.email}`}
                className="mt-4 block break-all font-display text-2xl font-semibold leading-tight text-fg transition-colors hover:text-emerald-soft sm:text-[1.7rem]"
              >
                {profile.email}
              </a>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href={`mailto:${profile.email}`} className="btn btn-primary !min-h-10 !text-sm">
                  Write an email
                  <ArrowUpRight aria-hidden="true" size={15} className="btn-icon" />
                </a>
                <button type="button" onClick={copyEmail} className="btn btn-ghost !min-h-10 !text-sm">
                  {copied ? <Check aria-hidden="true" size={15} className="text-emerald" /> : <Copy aria-hidden="true" size={15} />}
                  {copied ? 'Copied' : 'Copy address'}
                </button>
                <span role="status" className="sr-only">
                  {copied ? 'Email address copied to clipboard' : ''}
                </span>
              </div>
            </div>

            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {socialLinks
                .filter((link) => link.label !== 'Email')
                .map((link) => (
                  <li key={link.label} className="reveal">
                    <a
                      href={link.href}
                      {...externalProps(link.href)}
                      className="card group flex items-center gap-4 p-5 transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-emerald/40"
                    >
                      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-line bg-ink-900/70 text-muted transition-colors group-hover:text-emerald-soft">
                        <SocialIcon label={link.label} size={20} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-semibold text-fg">{link.label}</span>
                        <span className="block truncate font-mono text-xs text-muted">{link.handle}</span>
                      </span>
                      <ArrowUpRight aria-hidden="true" size={18} className="text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-emerald-soft" />
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  </li>
                ))}
            </ul>

            <p className="reveal flex items-center gap-2.5 px-1 text-sm text-muted">
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-emerald animate-pulse-dot" />
              {profile.availability}
            </p>
          </div>

          <div className="card reveal p-6 sm:p-8 lg:col-span-7 lg:p-10">
            <h3 className="text-2xl font-semibold">Send a message</h3>
            <p className="mb-8 mt-2 text-sm text-muted">I’ll get back to you at the email you provide.</p>
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  )
}
