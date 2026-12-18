import { ProcessSection } from '../components/ProcessSection'
import { ABOUT_CONTENT } from '../data/siteContent'
import { AppLink } from '../lib/router'
import { usePageMeta } from '../lib/seo'
import { PageShell } from './PageShell'

export function AboutPage() {
  usePageMeta({
    title: 'About Us | D4D Technologies — Built Beyond Limits.',
    description:
      'Learn about D4D Technologies — our company overview, vision, mission, core values, and engineering approach to software, AI, and digital innovation.',
  })

  return (
    <>
      <PageShell
        eyebrow="[ ABOUT D4D TECHNOLOGIES ]"
        title={ABOUT_CONTENT.overview.title}
        subtitle={ABOUT_CONTENT.overview.paragraphs[0]}
        backTo={{ label: 'Back to Home', to: '/' }}
      >
        <div className="space-y-16">
          <div className="surface-card rounded-2xl p-7 sm:p-9">
            <h2 className="font-mono text-xs tracking-[0.2em] text-cyan-300 uppercase">
              {ABOUT_CONTENT.overview.eyebrow}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-zinc-200">
              {ABOUT_CONTENT.overview.paragraphs[1]}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {[ABOUT_CONTENT.vision, ABOUT_CONTENT.mission, ABOUT_CONTENT.approach].map(
              (pillar) => (
                <div key={pillar.label} className="surface-card rounded-2xl p-6 sm:p-7">
                  <span className="font-mono text-[11px] tracking-[0.2em] text-cyan-300 uppercase">
                    {pillar.label}
                  </span>
                  <h2 className="mt-3 text-xl font-semibold tracking-tight text-white">
                    {pillar.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                    {pillar.body}
                  </p>
                </div>
              )
            )}
          </div>

          <div>
            <h2 className="font-mono text-xs tracking-[0.22em] text-cyan-300 uppercase">
              Core Values
            </h2>
            <p className="mt-3 text-2xl sm:text-3xl font-semibold tracking-tight text-white">
              Principles that guide every codebase we ship.
            </p>
            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {ABOUT_CONTENT.coreValues.map((value) => (
                <div key={value.index} className="surface-card rounded-2xl p-6">
                  <span className="font-mono text-xs text-cyan-300">{value.index}</span>
                  <h3 className="mt-3 text-lg font-semibold text-white">
                    {value.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="surface-card rounded-3xl p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
            <div>
              <h2 className="text-2xl font-semibold text-white">
                Planning a new software or AI initiative?
              </h2>
              <p className="mt-2 text-sm text-zinc-400">
                Explore our capabilities or start a scoping conversation with D4D
                Technologies.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <AppLink
                to="/services"
                className="rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-medium text-white hover:border-cyan-400/40"
              >
                Explore Services
              </AppLink>
              <AppLink
                to="/contact"
                className="btn-primary-white rounded-full px-6 py-3 text-sm font-semibold"
              >
                Start a Project ↗
              </AppLink>
            </div>
          </div>
        </div>
      </PageShell>

      <ProcessSection />
    </>
  )
}
