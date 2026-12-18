import { CAREER_TRACKS } from '../data/siteContent'
import { AppLink } from '../lib/router'
import { usePageMeta } from '../lib/seo'
import { PageShell } from './PageShell'

interface CareersPageProps {
  onApplyInterest: () => void
}

export function CareersPage({ onApplyInterest }: CareersPageProps) {
  usePageMeta({
    title: 'Careers | D4D Technologies — Built Beyond Limits.',
    description:
      'Explore engineering, AI, and product design interest tracks at D4D Technologies.',
  })

  return (
    <PageShell
      eyebrow="[ CAREERS AT D4D TECHNOLOGIES ]"
      title="Build thoughtful software with high technical standards."
      subtitle="We value clarity, deep craft, and ownership over rigid hierarchy. If you care about resilient architecture, AI engineering, or refined interfaces, we welcome talent introductions."
      backTo={{ label: 'Back to Home', to: '/' }}
    >
      <div className="space-y-12">
        <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
          <p className="font-mono text-[11px] tracking-[0.2em] text-cyan-300 uppercase">
            TALENT NETWORK &amp; COLLABORATION
          </p>
          <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
            Rather than listing inflated openings, we review thoughtful profiles on a
            rolling basis across our core engineering and design disciplines.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {CAREER_TRACKS.map((track) => (
            <article
              key={track.id}
              className="surface-card flex flex-col justify-between rounded-2xl p-6"
            >
              <div>
                <p className="font-mono text-[11px] tracking-wider text-cyan-300 uppercase">
                  {track.focus}
                </p>
                <h2 className="mt-3 text-xl font-semibold text-white">
                  {track.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                  {track.description}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-2 pt-4 border-t border-white/8">
                {track.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-zinc-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="surface-card rounded-3xl p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
          <div>
            <h2 className="text-xl font-semibold text-white">
              Share your portfolio, GitHub, or background
            </h2>
            <p className="mt-1.5 text-sm text-zinc-400">
              Select &ldquo;General Inquiry / Careers&rdquo; in our contact form to
              introduce yourself.
            </p>
          </div>
          <AppLink
            to="/contact"
            onClick={onApplyInterest}
            className="btn-primary-white inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
          >
            <span>Introduce Yourself</span>
            <span aria-hidden="true">↗</span>
          </AppLink>
        </div>
      </div>
    </PageShell>
  )
}
