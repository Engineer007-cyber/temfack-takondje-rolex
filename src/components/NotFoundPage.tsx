import { ArrowLeft } from 'lucide-react'

export function NotFoundPage() {
  return (
    <main id="main-content" tabIndex={-1} className="relative isolate grid min-h-dvh place-items-center overflow-hidden px-5 outline-none">
      <div aria-hidden="true" className="bg-grid absolute inset-0 -z-10" />
      <div aria-hidden="true" className="absolute left-1/2 top-1/2 -z-10 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald/15 blur-[100px]" />
      <div className="text-center">
        <p className="eyebrow">Error 404</p>
        <h1 className="mt-4 font-display text-6xl font-bold sm:text-8xl">
          Lost the <span className="text-gradient">route.</span>
        </h1>
        <p className="mx-auto mt-5 max-w-md text-muted">This page doesn’t exist or has moved. The portfolio is just one click away.</p>
        <a href="/" className="btn btn-primary mt-8">
          <ArrowLeft aria-hidden="true" size={16} />
          Back to the portfolio
        </a>
      </div>
    </main>
  )
}
