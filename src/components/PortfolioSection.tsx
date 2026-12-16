import { useEffect, useState } from 'react'
import { PORTFOLIO_CONCEPTS, type ConceptProject } from '../data/siteContent'
import { SectionHeading } from './SectionHeading'

interface PortfolioSectionProps {
  onRequestSimilar: (projectName: string) => void
}

export function PortfolioSection({ onRequestSimilar }: PortfolioSectionProps) {
  const [activeProject, setActiveProject] = useState<ConceptProject | null>(null)

  useEffect(() => {
    if (!activeProject) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveProject(null)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activeProject])

  return (
    <section
      id="portfolio"
      className="relative border-t border-white/8 bg-[#050505] py-24 sm:py-32 px-4 sm:px-6"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <SectionHeading
            eyebrow="[ 03 / FEATURED CONCEPTS ]"
            title="Concept products exploring next-generation software."
            subtitle="Original architectural explorations created by QYNTRIVA to demonstrate system design, interface craft, and applied AI workflows."
          />

          <div className="inline-flex items-center gap-2 self-start lg:self-auto rounded-full border border-cyan-400/25 bg-cyan-400/8 px-4 py-2 text-xs font-mono tracking-wider text-cyan-200 uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" aria-hidden="true" />
            <span>Concept Showcase · Not Client Work</span>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PORTFOLIO_CONCEPTS.map((project, index) => (
            <article
              key={project.id}
              className={`surface-card group flex flex-col justify-between overflow-hidden rounded-2xl ${
                index === 0 ? 'lg:col-span-2' : ''
              }`}
            >
              <div>
                {/* Abstract futuristic preview banner */}
                <div className="relative h-44 w-full overflow-hidden border-b border-white/8 bg-[#080B12] p-6 flex flex-col justify-between">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full opacity-30 blur-3xl transition-opacity duration-300 group-hover:opacity-55"
                    style={{
                      background: `radial-gradient(circle, ${project.accentFrom}, ${project.accentTo})`,
                    }}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-20"
                    style={{
                      backgroundImage:
                        'radial-gradient(rgba(255,255,255,0.22) 1px, transparent 1px)',
                      backgroundSize: '18px 18px',
                    }}
                  />

                  <div className="relative z-10 flex items-center justify-between gap-2">
                    <span className="rounded-full border border-cyan-400/30 bg-[#050505]/75 px-3 py-1 font-mono text-[10px] tracking-[0.16em] text-cyan-300 uppercase backdrop-blur-md">
                      {project.statusLabel}
                    </span>
                    <span className="font-mono text-xs text-zinc-400">
                      0{index + 1}
                    </span>
                  </div>

                  <div className="relative z-10 flex items-end justify-between">
                    <div>
                      <p className="font-mono text-[11px] tracking-[0.16em] text-zinc-400 uppercase">
                        {project.domain}
                      </p>
                      <h3 className="mt-1 text-2xl font-semibold tracking-tight text-white">
                        {project.name}
                      </h3>
                    </div>
                  </div>
                </div>

                <div className="p-6 sm:p-7">
                  <p className="text-sm leading-relaxed text-zinc-300">
                    {project.summary}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 sm:px-7 sm:pb-7 pt-2 flex flex-col gap-5">
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="pt-4 border-t border-white/8 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-cyan-300 transition-colors hover:text-cyan-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded"
                  >
                    <span>Inspect Concept</span>
                    <span aria-hidden="true">↗</span>
                  </button>
                  <span className="font-mono text-[10px] tracking-[0.16em] text-zinc-500 uppercase">
                    Architecture Study
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Interactive Concept Inspection Modal */}
      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="concept-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="glass-nav relative w-full max-w-xl rounded-3xl p-6 sm:p-8 text-left shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 font-mono text-[10px] tracking-[0.18em] text-cyan-300 uppercase">
                  {activeProject.statusLabel}
                </span>
                <h3
                  id="concept-modal-title"
                  className="mt-3 text-2xl sm:text-3xl font-semibold tracking-tight text-white"
                >
                  {activeProject.name}
                </h3>
                <p className="mt-1 font-mono text-xs tracking-wider text-zinc-400 uppercase">
                  {activeProject.domain}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close concept details"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/12 bg-white/5 text-zinc-300 hover:bg-white/10 hover:text-white transition-colors"
              >
                ✕
              </button>
            </div>

            <div className="mt-6 space-y-4">
              <div>
                <h4 className="font-mono text-[11px] tracking-[0.18em] text-zinc-400 uppercase">
                  Concept Overview
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-zinc-200">
                  {activeProject.summary}
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <h4 className="font-mono text-[11px] tracking-[0.18em] text-cyan-300 uppercase">
                  Architectural Focus
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-zinc-300">
                  {activeProject.architectureNotes}
                </p>
              </div>

              <div>
                <h4 className="font-mono text-[11px] tracking-[0.18em] text-zinc-400 uppercase">
                  Focus Capabilities
                </h4>
                <div className="mt-2 flex flex-wrap gap-2">
                  {activeProject.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 text-xs text-zinc-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3 pt-5 border-t border-white/10">
              <p className="text-xs text-zinc-400">
                Internal QYNTRIVA concept exploration (non-client showcase).
              </p>
              <a
                href="#contact"
                onClick={() => {
                  const name = activeProject.name
                  setActiveProject(null)
                  onRequestSimilar(name)
                }}
                className="btn-primary-white inline-flex items-center justify-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-semibold"
              >
                <span>Build Something Similar</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
