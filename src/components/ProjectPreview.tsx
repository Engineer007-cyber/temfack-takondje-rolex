import { useId } from 'react'
import type { ProjectPreviewKind } from '../data/types'

/** Decorative, drawn UI previews used when a project has no screenshot. */
export function ProjectPreview({ kind }: { kind: ProjectPreviewKind }) {
  return (
    <div aria-hidden="true" className="relative h-full w-full overflow-hidden bg-ink-900">
      <div className="bg-grid absolute inset-0 opacity-70" />
      <div className="absolute -bottom-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-emerald/20 blur-3xl" />
      <div className="absolute inset-0 flex items-end justify-center px-[7%] pt-[7%] transition-transform duration-700 [transition-timing-function:var(--ease-out-quint)] group-hover:-translate-y-1.5 group-hover:scale-[1.015]">
        {kind === 'portal' ? <PhoneFrame /> : <BrowserFrame kind={kind} />}
      </div>
    </div>
  )
}

function BrowserFrame({ kind }: { kind: Exclude<ProjectPreviewKind, 'portal'> }) {
  return (
    <div className="h-[92%] w-full max-w-[36rem] overflow-hidden rounded-t-xl border border-b-0 border-line bg-surface shadow-[0_-10px_60px_-20px_rgba(16,185,129,0.35)]">
      <div className="flex items-center gap-1.5 border-b border-line px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-line" />
        <span className="h-2 w-2 rounded-full bg-line" />
        <span className="h-2 w-2 rounded-full bg-line" />
        <span className="ml-3 h-3 w-1/3 rounded-full bg-ink-900" />
      </div>
      {kind === 'dashboard' && <Dashboard />}
      {kind === 'analytics' && <Analytics />}
      {kind === 'site' && <Site />}
    </div>
  )
}

const bars = [42, 64, 38, 78, 56, 88, 70, 94, 61, 83]

function Dashboard() {
  return (
    <div className="flex h-full">
      <div className="hidden w-[22%] flex-col gap-2 border-r border-line p-3 sm:flex">
        <span className="mb-2 h-3 w-3/4 rounded bg-emerald/70" />
        {[0, 1, 2, 3, 4].map((row) => (
          <span key={row} className={row === 1 ? 'h-2.5 w-full rounded bg-elevated' : 'h-2.5 w-4/5 rounded bg-ink-900'} />
        ))}
      </div>
      <div className="flex-1 p-3 sm:p-4">
        <div className="grid grid-cols-3 gap-2">
          {['$4,812', '213', '7'].map((value, index) => (
            <div key={value} className="rounded-lg border border-line bg-ink-900/70 p-2">
              <span className="block h-1.5 w-1/2 rounded bg-line" />
              <span className={'mt-2 block font-mono text-[11px] sm:text-xs ' + (index === 2 ? 'text-[#f2c14e]' : 'text-fg')}>{value}</span>
            </div>
          ))}
        </div>
        <div className="mt-3 flex h-24 items-end gap-1.5 rounded-lg border border-line bg-ink-900/70 p-2 sm:h-28">
          {bars.map((height, index) => (
            <span
              key={index}
              className={'flex-1 rounded-sm ' + (index === bars.length - 3 ? 'bg-emerald' : 'bg-emerald/30')}
              style={{ height: `${height}%` }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

function Analytics() {
  const rows = [
    ['MM-2291', '12,500', true],
    ['MM-2292', '4,000', true],
    ['MM-2293', '27,350', false],
    ['MM-2294', '8,900', true],
  ] as const
  const gradient = `area${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
  return (
    <div className="p-3 sm:p-4">
      <svg viewBox="0 0 300 80" className="h-20 w-full sm:h-24" preserveAspectRatio="none">
        <defs>
          <linearGradient id={gradient} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#10B981" stopOpacity="0.35" />
            <stop offset="1" stopColor="#10B981" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M0 62 C30 58 45 40 75 44 S120 20 150 28 S205 52 230 30 S275 12 300 16 V80 H0Z" fill={`url(#${gradient})`} />
        <path d="M0 62 C30 58 45 40 75 44 S120 20 150 28 S205 52 230 30 S275 12 300 16" fill="none" stroke="#6EE7B7" strokeWidth="2" />
      </svg>
      <div className="mt-3 space-y-1.5">
        {rows.map(([ref, amount, matched]) => (
          <div key={ref} className="flex items-center justify-between rounded-md border border-line/70 bg-ink-900/70 px-2.5 py-1.5 font-mono text-[10px] sm:text-[11px]">
            <span className="text-muted">{ref}</span>
            <span className="text-fg">{amount}</span>
            <span className={matched ? 'rounded bg-emerald/15 px-1.5 text-emerald-soft' : 'rounded bg-[#f2c14e]/15 px-1.5 text-[#f2c14e]'}>
              {matched ? 'matched' : 'review'}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

function Site() {
  return (
    <div className="grid grid-cols-5 gap-3 p-4 sm:p-6">
      <div className="col-span-3 space-y-2.5 pt-2">
        <span className="block h-1.5 w-1/3 rounded bg-emerald/60" />
        <span className="block h-5 w-full rounded bg-fg/85 sm:h-6" />
        <span className="block h-5 w-4/5 rounded bg-fg/85 sm:h-6" />
        <span className="block h-5 w-1/2 rounded bg-emerald sm:h-6" />
        <span className="block h-1.5 w-11/12 rounded bg-line" />
        <span className="block h-1.5 w-3/4 rounded bg-line" />
        <div className="flex gap-2 pt-2">
          <span className="h-5 w-16 rounded-full bg-emerald" />
          <span className="h-5 w-16 rounded-full border border-line" />
        </div>
      </div>
      <div className="col-span-2 flex items-end justify-center">
        <div className="relative aspect-square w-full rounded-full border border-emerald-soft/30 bg-[radial-gradient(circle_at_50%_60%,rgba(16,185,129,0.4),transparent_70%)]">
          <span className="absolute bottom-0 left-1/2 h-4/5 w-1/3 -translate-x-1/2 rounded-t-full bg-elevated" />
        </div>
      </div>
    </div>
  )
}

function PhoneFrame() {
  const classes = [
    ['08:00', 'Algorithms', 'Room B12', false],
    ['10:30', 'Databases', 'Moved → Lab 3', true],
    ['14:00', 'Networks', 'Room A04', false],
  ] as const
  return (
    <div className="flex h-[94%] w-full items-end justify-center gap-4">
      <div className="h-full w-[42%] max-w-[12rem] overflow-hidden rounded-t-[1.6rem] border-[5px] border-b-0 border-elevated bg-surface p-3 shadow-[0_-10px_60px_-20px_rgba(16,185,129,0.4)]">
        <span className="mx-auto mb-3 block h-1.5 w-10 rounded-full bg-elevated" />
        <span className="block h-2 w-1/2 rounded bg-fg/80" />
        <span className="mt-1.5 block h-1.5 w-1/3 rounded bg-line" />
        <div className="mt-3 space-y-2">
          {classes.map(([time, name, room, changed]) => (
            <div key={time} className={'rounded-lg border p-2 ' + (changed ? 'border-emerald/60 bg-emerald/10' : 'border-line bg-ink-900/70')}>
              <span className="block font-mono text-[9px] text-muted">{time}</span>
              <span className="block text-[10px] font-semibold text-fg">{name}</span>
              <span className={'block text-[9px] ' + (changed ? 'text-emerald-soft' : 'text-muted')}>{room}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="hidden h-[78%] w-[38%] max-w-[11rem] flex-col gap-2 self-end overflow-hidden rounded-t-xl border border-b-0 border-line bg-surface p-3 sm:flex">
        <span className="h-2 w-2/3 rounded bg-fg/80" />
        {[86, 72, 91, 64].map((grade, index) => (
          <div key={index} className="flex items-center gap-2">
            <span className="h-1.5 w-8 rounded bg-line" />
            <span className="h-1.5 flex-1 overflow-hidden rounded bg-ink-900">
              <span className="block h-full rounded bg-emerald/70" style={{ width: `${grade}%` }} />
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
