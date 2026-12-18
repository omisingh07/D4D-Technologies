import type { ConceptProject } from '../data/siteContent'
import { AppLink } from '../lib/router'
import { usePageMeta } from '../lib/seo'
import { PageShell } from './PageShell'

interface ProjectDetailPageProps {
  project: ConceptProject
  onRequestSimilar: (projectName: string) => void
}

export function ProjectDetailPage({ project, onRequestSimilar }: ProjectDetailPageProps) {
  usePageMeta({
    title: `${project.name} (${project.industry} Concept) | D4D Technologies`,
    description: project.summary,
  })

  return (
    <PageShell
      eyebrow={`[ ${project.industry.toUpperCase()} / ${project.domain.toUpperCase()} ]`}
      title={project.name}
      subtitle={project.summary}
      badge={project.statusLabel}
      backTo={{ label: 'All Concept Projects', to: '/portfolio' }}
    >
      <div className="mb-10 rounded-2xl border border-cyan-400/25 bg-cyan-400/8 p-5 text-sm text-cyan-100">
        <span className="font-mono text-xs tracking-wider text-cyan-300 uppercase mr-2">
          Disclosure:
        </span>
        {project.name} is an internal D4D Technologies concept &amp; demo study created to
        illustrate system architecture and product UX in {project.industry}. It does not
        represent completed client work.
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8 space-y-8">
          <div className="surface-card rounded-2xl p-7">
            <h2 className="font-mono text-xs tracking-[0.2em] text-cyan-300 uppercase">
              01 · Overview
            </h2>
            <p className="mt-3 text-base leading-relaxed text-zinc-200">
              {project.overview}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="surface-card rounded-2xl p-6">
              <h2 className="font-mono text-xs tracking-[0.2em] text-zinc-400 uppercase">
                02 · Problem Statement
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                {project.problem}
              </p>
            </div>

            <div className="surface-card rounded-2xl p-6">
              <h2 className="font-mono text-xs tracking-[0.2em] text-cyan-300 uppercase">
                03 · Proposed Solution
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                {project.solution}
              </p>
            </div>
          </div>

          <div className="space-y-5">
            <h2 className="font-mono text-xs tracking-[0.2em] text-cyan-300 uppercase">
              04 · Concept Interface Screenshots
            </h2>
            <div className="grid grid-cols-1 gap-6">
              {project.screenshots.map((shot) => (
                <figure
                  key={shot.src}
                  className="surface-card overflow-hidden rounded-2xl"
                >
                  <img
                    src={shot.src}
                    alt={shot.alt}
                    loading="lazy"
                    className="w-full h-auto block border-b border-white/8"
                  />
                  <figcaption className="px-5 py-3.5 font-mono text-xs text-zinc-400">
                    {shot.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>

        <aside className="lg:col-span-4 space-y-6">
          <div className="surface-card rounded-2xl p-6">
            <h2 className="font-mono text-xs tracking-[0.2em] text-cyan-300 uppercase">
              Technologies &amp; Stack
            </h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 text-xs text-zinc-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="surface-card rounded-2xl p-6">
            <h2 className="font-mono text-xs tracking-[0.2em] text-zinc-400 uppercase">
              Architecture Notes
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-300">
              {project.architectureNotes}
            </p>

            <div className="mt-6 pt-5 border-t border-white/8">
              <AppLink
                to="/contact"
                onClick={() => onRequestSimilar(project.name)}
                className="btn-primary-white flex w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
              >
                <span>Build Something Similar</span>
                <span aria-hidden="true">↗</span>
              </AppLink>
            </div>
          </div>
        </aside>
      </div>
    </PageShell>
  )
}
