import { ArrowDown, Download, MapPin } from 'lucide-react'
import { profile } from '../../data/profile'
import { skills } from '../../data/skills'
import { SocialLinks } from '../SocialLinks'

const marquee = skills.filter((skill) => skill.level === 'core').map((skill) => skill.name)

export function Hero() {
  return (
    <section id="home" aria-labelledby="hero-title" className="relative isolate overflow-hidden pt-28 sm:pt-32 lg:pt-36">
      <div aria-hidden="true" className="bg-grid absolute inset-0 -z-10" />
      <div
        aria-hidden="true"
        className="absolute -right-40 top-10 -z-10 h-[38rem] w-[38rem] rounded-full bg-emerald/15 blur-[120px] lg:right-0"
      />
      <div
        aria-hidden="true"
        className="absolute -left-40 bottom-0 -z-10 h-[24rem] w-[24rem] rounded-full bg-[#0f3b5a]/40 blur-[110px]"
      />

      <div className="mx-auto grid max-w-7xl items-end gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-7 lg:pb-20">
          <p
            className="rise inline-flex items-center gap-2.5 rounded-full border border-line bg-surface/70 py-1.5 pl-2.5 pr-4 text-sm text-muted backdrop-blur"
            style={{ '--d': 0 } as React.CSSProperties}
          >
            <span className="relative h-2 w-2 rounded-full bg-emerald animate-pulse-dot" aria-hidden="true" />
            {profile.availability}
          </p>

          <h1
            id="hero-title"
            className="mt-7 font-display font-bold uppercase leading-[0.86] tracking-[-0.035em] text-fg"
            style={{ fontStretch: '78%', fontSize: 'clamp(3.1rem, 11.5vw, 8.4rem)' }}
          >
            {profile.nameLines.map((line, index) => (
              <span
                key={line}
                className={
                  'rise block ' +
                  (index === 1 ? 'sm:pl-[0.9em] ' : '') +
                  (index === profile.nameLines.length - 1 ? 'text-gradient pb-[0.06em]' : '')
                }
                style={{ '--d': index + 1 } as React.CSSProperties}
              >
                {line}
                {index < profile.nameLines.length - 1 ? ' ' : ''}
              </span>
            ))}
          </h1>

          <p
            className="rise mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-sm text-emerald-soft sm:text-base"
            style={{ '--d': 4 } as React.CSSProperties}
          >
            {profile.roles.map((role, index) => (
              <span key={role} className="flex items-center gap-3">
                {index > 0 && <span aria-hidden="true" className="text-line">/</span>}
                {role}
              </span>
            ))}
          </p>

          <p className="rise mt-5 max-w-xl text-lg leading-relaxed text-muted sm:text-xl" style={{ '--d': 5 } as React.CSSProperties}>
            {profile.valueProposition}
          </p>

          <div className="rise mt-9 flex flex-wrap items-center gap-3" style={{ '--d': 6 } as React.CSSProperties}>
            <a href="#projects" className="btn btn-primary">
              View projects
              <ArrowDown aria-hidden="true" size={17} />
            </a>
            <a href={profile.resumeUrl} className="btn btn-ghost">
              <Download aria-hidden="true" size={17} />
              Download résumé
            </a>
          </div>

          <div className="rise mt-10 flex flex-wrap items-center gap-x-6 gap-y-4" style={{ '--d': 7 } as React.CSSProperties}>
            <SocialLinks />
            <p className="flex items-center gap-2 text-sm text-muted">
              <MapPin aria-hidden="true" size={15} className="text-emerald-soft" />
              {profile.location}
            </p>
          </div>
        </div>

        <PortraitStage />
      </div>

      <div className="relative mt-16 border-y border-line/70 bg-surface/40 py-4 lg:mt-0" aria-label="Core technologies">
        <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
          <ul className="marquee-track flex w-max animate-marquee gap-10 font-mono text-sm text-muted">
            {[...marquee, ...marquee].map((name, index) => (
              <li key={`${name}-${index}`} aria-hidden={index >= marquee.length ? 'true' : undefined} className="flex items-center gap-10">
                {name}
                <span aria-hidden="true" className="text-emerald">✦</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

function PortraitStage() {
  const image = profile.profileImage
  return (
    <div className="rise relative mx-auto w-full max-w-[26rem] lg:col-span-5 lg:max-w-none" style={{ '--d': 3 } as React.CSSProperties}>
      <div className="relative mx-auto aspect-[4/5] w-full max-w-[24rem] lg:max-w-[27rem]">
        {/* Ring + glow */}
        <div aria-hidden="true" className="absolute inset-x-[4%] bottom-[4%] aspect-square rounded-full border border-emerald-soft/25 bg-[radial-gradient(circle_at_50%_60%,rgba(16,185,129,0.32),rgba(15,27,36,0.4)_55%,transparent_72%)]" />
        <div aria-hidden="true" className="absolute inset-x-[-2%] bottom-[-2%] aspect-square rounded-full border border-dashed border-line/80" />
        <div aria-hidden="true" className="absolute bottom-[10%] left-[8%] h-2.5 w-2.5 rounded-full bg-emerald shadow-[0_0_18px_4px_rgba(16,185,129,0.45)]" />

        <picture>
          <source srcSet={image.src} type="image/webp" />
          <img
            src={image.fallback}
            alt={image.alt}
            width={image.width}
            height={image.height}
            fetchPriority="high"
            decoding="async"
            className="absolute bottom-0 left-1/2 z-10 h-full w-auto max-w-none -translate-x-1/2 object-contain object-bottom drop-shadow-[0_30px_40px_rgba(0,0,0,0.55)] [mask-image:linear-gradient(to_bottom,#000_82%,transparent)]"
          />
        </picture>

        <figure
          aria-hidden="true"
          className="card absolute -left-2 bottom-[16%] z-20 w-[13.5rem] p-4 font-mono text-[12px] leading-relaxed sm:-left-10"
        >
          <div className="mb-3 flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ef6461]/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#f2c14e]/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald/80" />
          </div>
          <p className="text-muted">
            <span className="text-emerald">$</span> whoami
          </p>
          <p className="text-fg">rolex · full-stack dev</p>
          <p className="mt-1.5 text-muted">
            <span className="text-emerald">$</span> stack --main
          </p>
          <p className="text-emerald-soft">react · node · postgres</p>
        </figure>

        <div
          aria-hidden="true"
          className="card absolute -right-1 top-[14%] z-20 px-4 py-3 sm:-right-6"
        >
          <p className="font-display text-3xl font-bold leading-none text-fg">{profile.highlights[0].value}</p>
          <p className="mt-1 max-w-[7.5rem] text-[11px] leading-snug text-muted">{profile.highlights[0].label}</p>
        </div>
      </div>
    </div>
  )
}
