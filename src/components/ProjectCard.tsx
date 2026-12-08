import { ArrowUpRight, ChevronDown } from 'lucide-react'
import type { Project } from '../data/types'
import { formatRange } from '../data/experience'
import { cn, trackPointer } from '../lib/utils'
import { GitHubIcon } from './icons/BrandIcons'
import { ProjectPreview } from './ProjectPreview'

type Props = { project: Project; index: number; wide?: boolean }

export function ProjectCard({ project, index, wide = false }: Props) {
  const titleId = `project-${project.id}`
  return (
    <article
      aria-labelledby={titleId}
      onPointerMove={trackPointer}
      className={cn(
        'card reveal spotlight group flex flex-col overflow-hidden transition-[border-color,transform,box-shadow] duration-500 [transition-timing-function:var(--ease-out-quint)] hover:-translate-y-1 hover:border-emerald/40 hover:shadow-[0_30px_60px_-30px_rgba(16,185,129,0.35)]',
        wide && 'lg:grid lg:grid-cols-12',
      )}
    >
      <div className={cn('relative aspect-[16/10] border-b border-line', wide && 'lg:col-span-7 lg:aspect-auto lg:min-h-[26rem] lg:border-b-0 lg:border-r')}>
        {project.image ? (
          <img
            src={project.image.src}
            alt={project.image.alt}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          />
        ) : (
          <ProjectPreview kind={project.preview} />
        )}
        <span className="absolute left-4 top-4 rounded-full border border-line bg-ink-900/80 px-3 py-1 font-mono text-[11px] text-muted backdrop-blur">
          {String(index + 1).padStart(2, '0')} / {project.type}
        </span>
      </div>

      <div className={cn('flex flex-1 flex-col p-6 sm:p-8', wide && 'lg:col-span-5 lg:p-10')}>
        {project.startDate && (
          <p className="font-mono text-xs text-muted">{formatRange(project.startDate, project.endDate)}</p>
        )}
        <h3 id={titleId} className={cn('mt-2 font-semibold text-fg', wide ? 'text-3xl sm:text-4xl' : 'text-2xl sm:text-3xl')}>
          {project.title}
        </h3>
        <p className="mt-3 text-muted">{project.summary}</p>

        <ul className="mt-5 flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs text-emerald-soft" aria-label="Tags">
          {project.tags.map((tag) => (
            <li key={tag}>#{tag.toLowerCase().replace(/\s+/g, '-')}</li>
          ))}
        </ul>

        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technology stack">
          {project.stack.map((tech) => (
            <li key={tech} className="chip !py-1 !text-xs">
              {tech}
            </li>
          ))}
        </ul>

        <details className="case-study mt-6 rounded-2xl border border-line/80 bg-ink-900/50 open:bg-ink-900/70">
          <summary className="flex items-center justify-between gap-3 rounded-2xl px-4 py-3 text-sm font-medium text-fg transition-colors hover:text-emerald-soft">
            Read the case study
            <ChevronDown aria-hidden="true" size={16} className="case-chevron transition-transform duration-300" />
          </summary>
          <div className="space-y-5 px-4 pb-5 pt-1 text-sm leading-relaxed">
            <CaseBlock label="Problem">
              <p className="text-muted">{project.caseStudy.problem}</p>
            </CaseBlock>
            <CaseBlock label="My role">
              <p className="text-muted">{project.caseStudy.role}</p>
            </CaseBlock>
            <CaseBlock label="Key decisions">
              <ul className="space-y-2 text-muted">
                {project.caseStudy.decisions.map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-emerald" />
                    {item}
                  </li>
                ))}
              </ul>
            </CaseBlock>
            <CaseBlock label="Results">
              <ul className="space-y-2 text-fg">
                {project.caseStudy.results.map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <ArrowUpRight aria-hidden="true" size={14} className="mt-1 shrink-0 text-emerald" />
                    {item}
                  </li>
                ))}
              </ul>
            </CaseBlock>
          </div>
        </details>

        {(project.liveUrl || project.sourceUrl) && (
          <div className="mt-6 flex flex-wrap gap-3 pt-1">
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary !min-h-10 !text-sm">
                Live demo
                <ArrowUpRight aria-hidden="true" size={15} className="btn-icon" />
                <span className="sr-only">of {project.title} (opens in a new tab)</span>
              </a>
            )}
            {project.sourceUrl && (
              <a href={project.sourceUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost !min-h-10 !text-sm">
                <GitHubIcon size={15} />
                Source
                <span className="sr-only">code of {project.title} (opens in a new tab)</span>
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  )
}

function CaseBlock({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="eyebrow mb-1.5 !text-[10px]">{label}</p>
      {children}
    </div>
  )
}
