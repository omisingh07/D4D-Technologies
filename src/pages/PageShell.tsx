import type { ReactNode } from 'react'
import { AppLink } from '../lib/router'

interface PageShellProps {
  eyebrow: string
  title: string
  subtitle?: string
  backTo?: { label: string; to: string }
  badge?: string
  children: ReactNode
}

export function PageShell({
  eyebrow,
  title,
  subtitle,
  backTo,
  badge,
  children,
}: PageShellProps) {
  return (
    <div className="relative min-h-[75vh] bg-[#050505] pt-32 pb-24 px-4 sm:px-6 overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-80 w-[40rem] -translate-x-1/2 rounded-full bg-cyan-500/8 blur-[150px]"
      />

      <div className="relative mx-auto max-w-6xl">
        {backTo && (
          <div className="mb-8">
            <AppLink
              to={backTo.to}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 text-xs font-medium text-zinc-300 hover:border-cyan-400/35 hover:text-white transition-colors"
            >
              <span aria-hidden="true">←</span>
              <span>{backTo.label}</span>
            </AppLink>
          </div>
        )}

        <header className="max-w-3xl pb-12 border-b border-white/8">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.22em] text-cyan-300/90 uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" aria-hidden="true" />
              <span>{eyebrow}</span>
            </div>
            {badge && (
              <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-0.5 font-mono text-[10px] tracking-[0.16em] text-cyan-200 uppercase">
                {badge}
              </span>
            )}
          </div>

          <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-5xl lg:leading-[1.08]">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-5 text-base leading-relaxed text-zinc-300 sm:text-lg">
              {subtitle}
            </p>
          )}
        </header>

        <div className="pt-12">{children}</div>
      </div>
    </div>
  )
}
