import { ArrowUpRight } from 'lucide-react'
import { featuredProjects } from '../../data/projects'
import { profile } from '../../data/profile'
import { ProjectCard } from '../ProjectCard'
import { SectionHeading } from '../SectionHeading'
import { GitHubIcon } from '../icons/BrandIcons'
import { cn } from '../../lib/utils'

export function Projects() {
  const list = featuredProjects()
  const [lead, ...rest] = list
  return (
    <section id="projects" aria-labelledby="projects-title" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 md:py-32">
      <SectionHeading
        id="projects-title"
        index="03"
        eyebrow="Selected work"
        title={
          <>
            Projects that <span className="text-gradient">shipped.</span>
          </>
        }
        description="A few products I’ve designed and built end to end. Open a case study for the problem, my role, the key decisions and the results."
      >
        <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost self-start md:self-end">
          <GitHubIcon size={16} />
          More on GitHub
          <ArrowUpRight aria-hidden="true" size={15} className="btn-icon" />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </SectionHeading>

      {lead ? (
        <div className="grid gap-6 md:grid-cols-2">
          <div className="md:col-span-2">
            <ProjectCard project={lead} index={0} wide />
          </div>
          {rest.map((project, index) => {
            const isLastOdd = index === rest.length - 1 && rest.length % 2 === 1
            return (
              <div key={project.id} className={cn(isLastOdd && 'md:col-span-2')}>
                <ProjectCard project={project} index={index + 1} wide={isLastOdd} />
              </div>
            )
          })}
        </div>
      ) : (
        <p className="card p-10 text-center text-muted">
          No projects are featured yet. Set <code className="font-mono text-emerald-soft">featured: true</code> on a project in{' '}
          <code className="font-mono text-emerald-soft">src/data/projects.ts</code>.
        </p>
      )}
    </section>
  )
}
