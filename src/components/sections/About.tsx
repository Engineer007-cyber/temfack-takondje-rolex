import { ArrowUpRight, Download, MapPin } from 'lucide-react'
import { profile } from '../../data/profile'
import { SectionHeading } from '../SectionHeading'

export function About() {
  const image = profile.profileImage
  return (
    <section id="about" aria-labelledby="about-title" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 md:py-32">
      <SectionHeading
        id="about-title"
        index="01"
        eyebrow="About"
        title={
          <>
            Engineer by training,
            <br className="hidden sm:block" /> <span className="text-gradient">builder by habit.</span>
          </>
        }
      />

      <div className="grid gap-6 lg:grid-cols-12">
        <aside className="card reveal spotlight overflow-hidden lg:col-span-4">
          <div className="relative h-64 overflow-hidden border-b border-line bg-[radial-gradient(circle_at_50%_100%,rgba(16,185,129,0.35),transparent_65%)]">
            <div aria-hidden="true" className="bg-grid absolute inset-0 opacity-60" />
            <picture>
              <source srcSet={image.src} type="image/webp" />
              <img
                src={image.fallback}
                alt=""
                width={image.width}
                height={image.height}
                loading="lazy"
                decoding="async"
                className="absolute left-1/2 top-6 h-[150%] w-auto max-w-none -translate-x-1/2 object-contain object-top"
              />
            </picture>
          </div>
          <div className="p-6">
            <p className="font-display text-xl font-semibold">{profile.fullName}</p>
            <p className="mt-1 text-sm text-muted">{profile.title}</p>
            <dl className="mt-6 space-y-3 text-sm">
              <div className="flex items-center justify-between gap-4 border-b border-line/60 pb-3">
                <dt className="text-muted">Based in</dt>
                <dd className="flex items-center gap-1.5 text-right">
                  <MapPin aria-hidden="true" size={14} className="text-emerald-soft" />
                  {profile.location}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 border-b border-line/60 pb-3">
                <dt className="text-muted">Status</dt>
                <dd className="flex items-center gap-2 text-right">
                  <span aria-hidden="true" className="h-2 w-2 rounded-full bg-emerald" />
                  Open to work
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-muted">Email</dt>
                <dd className="min-w-0 truncate">
                  <a href={`mailto:${profile.email}`} className="link-underline text-emerald-soft">
                    {profile.email}
                  </a>
                </dd>
              </div>
            </dl>
            <a href={profile.resumeUrl} className="btn btn-ghost mt-6 w-full">
              <Download aria-hidden="true" size={16} />
              Download résumé
            </a>
          </div>
        </aside>

        <div className="flex flex-col gap-6 lg:col-span-8">
          <div className="card reveal p-7 sm:p-10">
            <div className="space-y-5 text-lg leading-relaxed text-muted [&>p:first-child]:text-xl [&>p:first-child]:text-fg sm:[&>p:first-child]:text-2xl sm:[&>p:first-child]:leading-snug">
              {profile.bio.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>
            <div className="mt-8 border-t border-line/70 pt-7">
              <p className="eyebrow mb-4">Focus areas</p>
              <ul className="flex flex-wrap gap-2">
                {profile.focusAreas.map((area) => (
                  <li key={area} className="chip">
                    <ArrowUpRight aria-hidden="true" size={14} className="text-emerald" />
                    {area}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <ul className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {profile.highlights.map((item, index) => (
              <li
                key={item.label}
                className="card reveal group p-5 transition-colors hover:border-emerald/40 sm:p-6"
              >
                <p className="font-mono text-[11px] text-muted">0{index + 1}</p>
                <p className="mt-3 font-display text-4xl font-bold tracking-tight text-fg sm:text-5xl">
                  {item.value}
                </p>
                <p className="mt-2 text-sm leading-snug text-muted">{item.label}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
