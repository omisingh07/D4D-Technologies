import { SERVICES } from '../data/siteContent'
import { AppLink } from '../lib/router'
import { usePageMeta } from '../lib/seo'
import { PageShell } from './PageShell'

export function ServicesPage() {
  usePageMeta({
    title: 'Services | D4D Technologies — Built Beyond Limits.',
    description:
      'Explore D4D Technologies capabilities across Custom Software Development, Web Development, Mobile Applications, AI & Automation, SaaS Development, and Enterprise Solutions.',
  })

  return (
    <PageShell
      eyebrow="[ SERVICES ]"
      title="Engineering capabilities from concept to global scale."
      subtitle="D4D Technologies partners with founders, product leaders, and enterprises across six core software, AI, and platform engineering practices."
      backTo={{ label: 'Back to Home', to: '/' }}
    >
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((service) => (
          <article
            key={service.slug}
            className="surface-card flex flex-col justify-between rounded-2xl p-7"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs tracking-widest text-cyan-300">
                  {service.index}
                </span>
                <span className="font-mono text-[10px] tracking-[0.18em] text-zinc-500 uppercase">
                  {service.tagline}
                </span>
              </div>

              <h2 className="mt-4 text-xl font-semibold tracking-tight text-white">
                {service.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                {service.description}
              </p>

              <ul className="mt-5 space-y-2 border-t border-white/8 pt-4">
                {service.capabilities.slice(0, 4).map((cap) => (
                  <li key={cap} className="flex items-center gap-2 text-xs text-zinc-300">
                    <span className="h-1 w-1 rounded-full bg-cyan-400" aria-hidden="true" />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 pt-4 border-t border-white/8 flex items-center justify-between">
              <AppLink
                to={`/services/${service.slug}`}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-cyan-300 hover:text-cyan-200 transition-colors"
              >
                <span>Explore Service</span>
                <span aria-hidden="true">↗</span>
              </AppLink>
            </div>
          </article>
        ))}
      </div>
    </PageShell>
  )
}
