import { ABOUT_CONTENT } from '../data/siteContent'
import { AppLink } from '../lib/router'
import { SectionHeading } from './SectionHeading'

export function AboutSection() {
  const pillars = [ABOUT_CONTENT.vision, ABOUT_CONTENT.mission, ABOUT_CONTENT.approach]

  return (
    <section
      id="about"
      className="relative border-t border-white/8 bg-[#07080B] py-24 sm:py-32 px-4 sm:px-6"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-12 h-72 w-72 rounded-full bg-cyan-500/8 blur-[120px]"
      />

      <div className="relative mx-auto max-w-6xl">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="[ 02 / ABOUT D4D ]"
              title="Engineering clarity for the next wave of digital products."
              subtitle="D4D Technologies is an international technology studio focused on building dependable software, intelligent automation, and modern digital platforms."
            />

            <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.02] p-6">
              <p className="font-mono text-[11px] tracking-[0.2em] text-cyan-300/85 uppercase">
                CORE PHILOSOPHY
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                Every great digital product balances architectural resilience beneath
                the surface with effortless simplicity on the screen. We treat design,
                code quality, and AI readiness as one unified discipline.
              </p>
              <AppLink
                to="/about"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-cyan-300 hover:text-cyan-200 transition-colors"
              >
                <span>About D4D &amp; Core Values</span>
                <span aria-hidden="true">↗</span>
              </AppLink>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 gap-5">
            {pillars.map((pillar, i) => (
              <div
                key={pillar.label}
                className="surface-card rounded-2xl p-6 sm:p-7"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-[11px] tracking-[0.2em] text-cyan-300 uppercase">
                    {pillar.label}
                  </span>
                  <span className="font-mono text-xs text-zinc-500">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="mt-3 text-xl font-semibold tracking-tight text-white">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                  {pillar.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
