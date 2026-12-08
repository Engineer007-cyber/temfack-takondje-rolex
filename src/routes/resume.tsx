import { createFileRoute } from '@tanstack/react-router'
import { ArrowLeft, Printer } from 'lucide-react'
import { education, experience, formatRange, sortExperience } from '../data/experience'
import { profile } from '../data/profile'
import { featuredProjects } from '../data/projects'
import { skillsByCategory } from '../data/skills'

export const Route = createFileRoute('/resume')({
  component: Resume,
  head: () => ({
    meta: [
      { title: `Résumé — ${profile.fullName}` },
      { name: 'description', content: `Résumé of ${profile.fullName}, ${profile.title}.` },
      { property: 'og:title', content: `Résumé — ${profile.fullName}` },
    ],
    links: [{ rel: 'canonical', href: `${profile.siteUrl}/resume` }],
  }),
})

function Resume() {
  return (
    <div className="resume-shell min-h-dvh bg-ink-950 px-4 pb-16 pt-6 sm:px-8">
      <div className="no-print mx-auto mb-6 flex max-w-[52rem] flex-wrap items-center justify-between gap-3">
        <a href="/" className="btn btn-ghost !min-h-10 !text-sm">
          <ArrowLeft aria-hidden="true" size={15} />
          Back to portfolio
        </a>
        <div className="flex items-center gap-3">
          <p className="hidden text-xs text-muted sm:block">Choose “Save as PDF” in the print dialog.</p>
          <button type="button" onClick={() => window.print()} className="btn btn-primary !min-h-10 !text-sm">
            <Printer aria-hidden="true" size={15} />
            Download PDF
          </button>
        </div>
      </div>

      <main
        id="main-content"
        tabIndex={-1}
        className="resume-sheet mx-auto max-w-[52rem] rounded-2xl bg-[#fbfcfd] px-7 py-10 text-[#0b1620] shadow-[0_40px_100px_-40px_rgba(16,185,129,0.35)] outline-none sm:px-12 sm:py-14"
      >
        <header className="flex flex-col gap-6 border-b border-[#d7e0e7] pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="font-display text-4xl font-bold uppercase tracking-tight sm:text-5xl" style={{ fontStretch: '80%' }}>
              {profile.fullName}
            </h1>
            <p className="mt-2 text-lg font-medium text-[#047857]">{profile.title}</p>
          </div>
          <ul className="space-y-1 text-sm text-[#334155] sm:text-right">
            <li>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </li>
            <li>
              <a href={profile.github}>github.com/Temrick-rolex</a>
            </li>
            <li>
              <a href={profile.linkedin}>linkedin.com/in/rolex-temfack-takondje</a>
            </li>
            <li>{profile.location}</li>
          </ul>
        </header>

        <ResumeSection title="Profile">
          <p className="leading-relaxed text-[#334155]">{profile.bio[0]} {profile.bio[1]}</p>
        </ResumeSection>

        <ResumeSection title="Experience">
          <div className="space-y-6">
            {sortExperience(experience).map((item) => (
              <article key={item.id} className="avoid-break">
                <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                  <h3 className="text-lg font-semibold">
                    {item.role} <span className="font-normal text-[#475569]">· {item.organization}</span>
                  </h3>
                  <p className="shrink-0 font-mono text-xs text-[#475569]">{formatRange(item.startDate, item.endDate)}</p>
                </div>
                <p className="mt-1 text-sm text-[#334155]">{item.description}</p>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-[#334155] marker:text-[#10b981]">
                  {item.achievements.map((achievement) => (
                    <li key={achievement}>{achievement}</li>
                  ))}
                </ul>
                <p className="mt-2 font-mono text-[11px] text-[#047857]">{item.technologies.join(' · ')}</p>
              </article>
            ))}
          </div>
        </ResumeSection>

        <ResumeSection title="Selected projects">
          <div className="grid gap-5 sm:grid-cols-2">
            {featuredProjects().map((project) => (
              <article key={project.id} className="avoid-break">
                <h3 className="font-semibold">
                  {project.title} <span className="text-sm font-normal text-[#475569]">· {project.type}</span>
                </h3>
                <p className="mt-1 text-sm text-[#334155]">{project.summary}</p>
                <p className="mt-1.5 font-mono text-[11px] text-[#047857]">{project.stack.join(' · ')}</p>
              </article>
            ))}
          </div>
        </ResumeSection>

        <div className="grid gap-x-10 sm:grid-cols-5">
          <div className="sm:col-span-3">
            <ResumeSection title="Skills">
              <dl className="space-y-2 text-sm">
                {skillsByCategory().map((group) => (
                  <div key={group.name} className="grid grid-cols-[8.5rem_1fr] gap-3">
                    <dt className="font-semibold">{group.name}</dt>
                    <dd className="text-[#334155]">{group.skills.map((skill) => skill.name).join(', ')}</dd>
                  </div>
                ))}
              </dl>
            </ResumeSection>
          </div>
          <div className="sm:col-span-2">
            <ResumeSection title="Education">
              {education.map((entry) => (
                <article key={entry.id} className="avoid-break">
                  <h3 className="font-semibold leading-snug">{entry.degree}</h3>
                  <p className="text-sm text-[#475569]">{entry.school}</p>
                  <p className="mt-1 font-mono text-xs text-[#475569]">{formatRange(entry.startDate, entry.endDate)}</p>
                  <p className="mt-2 text-sm text-[#334155]">{entry.description}</p>
                </article>
              ))}
            </ResumeSection>
          </div>
        </div>
      </main>
    </div>
  )
}

function ResumeSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-8">
      <h2 className="mb-4 flex items-center gap-3 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#047857]">
        {title}
        <span aria-hidden="true" className="h-px flex-1 bg-[#d7e0e7]" />
      </h2>
      {children}
    </section>
  )
}
