import { useState } from 'react'
import { FlagshipProductsSection } from '../components/FlagshipProductsSection'
import { PORTFOLIO_CONCEPTS } from '../data/siteContent'
import { AppLink } from '../lib/router'
import { usePageMeta } from '../lib/seo'
import { PageShell } from './PageShell'

export function PortfolioPage() {
  usePageMeta({
    title: 'Portfolio & Products | D4D Technologies',
    description:
      'Explore D4D Technologies flagship products MYSIYA and SANAMARK alongside concept & demo case studies across Fintech, E-commerce, Healthcare, Real Estate, and Productivity.',
  })

  const industries = ['All', ...PORTFOLIO_CONCEPTS.map((p) => p.industry)]
  const [selectedIndustry, setSelectedIndustry] = useState('All')

  const visibleProjects =
    selectedIndustry === 'All'
      ? PORTFOLIO_CONCEPTS
      : PORTFOLIO_CONCEPTS.filter((p) => p.industry === selectedIndustry)

  return (
    <PageShell
      eyebrow="[ PORTFOLIO & PRODUCTS ]"
      title="Flagship products and architectural concept studies."
      subtitle="D4D Technologies builds in-house digital products—MYSIYA and SANAMARK—alongside original concept and demo studies across five core industries."
      badge="Products & Concept Studies"
      backTo={{ label: 'Back to Home', to: '/' }}
    >
      <FlagshipProductsSection />

      <div className="pt-12 border-t border-white/8 mb-8">
        <p className="font-mono text-xs tracking-[0.22em] text-cyan-300 uppercase">
          [ Concept &amp; Demo Studies ]
        </p>
        <h2 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight text-white">
          Industry architecture explorations.
        </h2>
        <p className="mt-2 text-sm text-zinc-400 max-w-2xl">
          Original concept and demo studies created to demonstrate system architecture and UX—not completed client work.
        </p>
      </div>

      <div className="mb-10 flex flex-wrap gap-2" role="group" aria-label="Filter concepts by industry">
        {industries.map((industry) => {
          const active = selectedIndustry === industry
          return (
            <button
              key={industry}
              type="button"
              onClick={() => setSelectedIndustry(industry)}
              aria-pressed={active}
              className={`rounded-full px-4 py-2 text-xs font-medium transition-colors cursor-pointer ${
                active
                  ? 'bg-white text-[#050505] font-semibold'
                  : 'border border-white/12 bg-white/[0.03] text-zinc-300 hover:border-cyan-400/35 hover:text-white'
              }`}
            >
              {industry}
            </button>
          )
        })}
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {visibleProjects.map((project) => (
          <article
            key={project.slug}
            className="surface-card group flex flex-col justify-between overflow-hidden rounded-2xl"
          >
            <div>
              <div className="relative h-56 w-full overflow-hidden border-b border-white/8 bg-[#080B12]">
                {project.screenshots[0] && (
                  <img
                    src={project.screenshots[0].src}
                    alt={project.screenshots[0].alt}
                    loading="lazy"
                    className="h-full w-full object-cover object-top opacity-80 transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                )}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06080D] via-[#06080D]/40 to-transparent"
                />
                <div className="absolute inset-x-0 top-0 p-5 flex items-center justify-between">
                  <span className="rounded-full border border-cyan-400/35 bg-[#050505]/85 px-3 py-1 font-mono text-[10px] tracking-[0.16em] text-cyan-300 uppercase">
                    {project.statusLabel}
                  </span>
                  <span className="rounded-full border border-white/12 bg-[#050505]/80 px-3 py-1 font-mono text-[10px] text-zinc-300 uppercase">
                    {project.industry}
                  </span>
                </div>
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <p className="font-mono text-[11px] tracking-[0.16em] text-zinc-400 uppercase">
                    {project.domain}
                  </p>
                  <h2 className="mt-1 text-2xl font-semibold text-white">{project.name}</h2>
                </div>
              </div>

              <div className="p-6">
                <p className="text-sm leading-relaxed text-zinc-300">{project.summary}</p>
              </div>
            </div>

            <div className="px-6 pb-6 pt-2 flex flex-col gap-4">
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
                <AppLink
                  to={`/portfolio/${project.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-cyan-300 hover:text-cyan-200"
                >
                  <span>Inspect Case Study</span>
                  <span aria-hidden="true">↗</span>
                </AppLink>
              </div>
            </div>
          </article>
        ))}
      </div>
    </PageShell>
  )
}
