import { PORTFOLIO_CONCEPTS } from '../data/siteContent'
import { AppLink } from '../lib/router'
import { FlagshipProductsSection } from './FlagshipProductsSection'
import { SectionHeading } from './SectionHeading'

export function PortfolioSection() {
  return (
    <section
      id="portfolio"
      className="relative border-t border-white/8 bg-[#050505] py-24 sm:py-32 px-4 sm:px-6"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <SectionHeading
            eyebrow="[ 03 / OUR PORTFOLIO & PRODUCTS ]"
            title="Flagship products and concept architecture."
            subtitle="Explore D4D Technologies' live products and flagships—MYSIYA, SANAMARK, and Pandit Cricket Club—alongside architectural concept studies across core industries."
          />

          <AppLink
            to="/portfolio"
            className="inline-flex items-center gap-2 self-start lg:self-auto rounded-full border border-emerald-400/25 bg-emerald-400/8 px-4 py-2 text-xs font-mono tracking-wider text-emerald-200 uppercase transition-colors hover:border-emerald-400/50 hover:text-white"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
            <span>Explore Full Portfolio</span>
            <span aria-hidden="true">↗</span>
          </AppLink>
        </div>

        <div className="mt-14">
          <FlagshipProductsSection />
        </div>

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pt-12 border-t border-white/8">
          <div>
            <p className="font-mono text-xs tracking-[0.22em] text-cyan-300 uppercase">
              [ Concept &amp; Demo Showcase ]
            </p>
            <h3 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight text-white">
              Architectural concept studies.
            </h3>
          </div>
          <span className="font-mono text-[11px] tracking-wider text-zinc-400 uppercase">
            Concept studies, not client work
          </span>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PORTFOLIO_CONCEPTS.map((project, index) => (
            <article
              key={project.slug}
              className={`surface-card group flex flex-col justify-between overflow-hidden rounded-2xl ${
                index === 0 ? 'lg:col-span-2' : ''
              }`}
            >
              <div>
                <div className="relative h-52 w-full overflow-hidden border-b border-white/8 bg-[#080B12]">
                  {project.screenshots[0] && (
                    <img
                      src={project.screenshots[0].src}
                      alt={project.screenshots[0].alt}
                      loading="lazy"
                      className="h-full w-full object-cover object-top opacity-75 transition-transform duration-500 group-hover:scale-[1.03] group-hover:opacity-90"
                    />
                  )}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06080D] via-[#06080D]/45 to-transparent"
                  />

                  <div className="absolute inset-x-0 top-0 p-5 flex items-center justify-between gap-2">
                    <span className="rounded-full border border-cyan-400/35 bg-[#050505]/85 px-3 py-1 font-mono text-[10px] tracking-[0.16em] text-cyan-300 uppercase backdrop-blur-md">
                      {project.statusLabel}
                    </span>
                    <span className="rounded-full border border-white/12 bg-[#050505]/75 px-3 py-1 font-mono text-[10px] tracking-[0.14em] text-zinc-300 uppercase backdrop-blur-md">
                      {project.industry}
                    </span>
                  </div>

                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <p className="font-mono text-[11px] tracking-[0.16em] text-zinc-400 uppercase">
                      {project.domain}
                    </p>
                    <h3 className="mt-1 text-2xl font-semibold tracking-tight text-white">
                      {project.name}
                    </h3>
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
                  {project.stack.slice(0, 3).map((tech) => (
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
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-cyan-300 transition-colors hover:text-cyan-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded"
                  >
                    <span>Read Concept Case Study</span>
                    <span aria-hidden="true">↗</span>
                  </AppLink>
                  <span className="font-mono text-[10px] tracking-[0.16em] text-zinc-500 uppercase">
                    Demo Study
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
