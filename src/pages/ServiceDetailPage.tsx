import { SERVICES, type ServiceItem } from '../data/siteContent'
import { AppLink } from '../lib/router'
import { usePageMeta } from '../lib/seo'
import { PageShell } from './PageShell'

interface ServiceDetailPageProps {
  service: ServiceItem
  onStartProject: (serviceTitle: string) => void
}

export function ServiceDetailPage({ service, onStartProject }: ServiceDetailPageProps) {
  usePageMeta({
    title: `${service.title} | D4D Technologies`,
    description: service.description,
  })

  const related = SERVICES.filter((item) => item.slug !== service.slug).slice(0, 3)

  return (
    <PageShell
      eyebrow={`[ SERVICE ${service.index} / ${service.tagline.toUpperCase()} ]`}
      title={service.title}
      subtitle={service.description}
      backTo={{ label: 'All Services', to: '/services' }}
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8 space-y-8">
          <div className="surface-card rounded-2xl p-7">
            <h2 className="font-mono text-xs tracking-[0.2em] text-cyan-300 uppercase">
              Overview
            </h2>
            <p className="mt-3 text-base leading-relaxed text-zinc-200">
              {service.overview}
            </p>
          </div>

          <div className="surface-card rounded-2xl p-7">
            <h2 className="font-mono text-xs tracking-[0.2em] text-cyan-300 uppercase">
              Problems We Help Solve
            </h2>
            <ul className="mt-4 space-y-3">
              {service.challenges.map((challenge) => (
                <li key={challenge} className="flex items-start gap-3 text-sm text-zinc-300">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" aria-hidden="true" />
                  <span className="leading-relaxed">{challenge}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="surface-card rounded-2xl p-7">
            <h2 className="font-mono text-xs tracking-[0.2em] text-cyan-300 uppercase">
              Core Technical Capabilities
            </h2>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {service.capabilities.map((cap) => (
                <div
                  key={cap}
                  className="rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3 text-sm text-zinc-200"
                >
                  {cap}
                </div>
              ))}
            </div>
          </div>
        </div>

        <aside className="lg:col-span-4 space-y-6">
          <div className="surface-card rounded-2xl p-6">
            <h2 className="font-mono text-xs tracking-[0.2em] text-cyan-300 uppercase">
              Typical Deliverables
            </h2>
            <ul className="mt-4 space-y-2.5">
              {service.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-zinc-300">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="surface-card rounded-2xl p-6">
            <h2 className="font-mono text-xs tracking-[0.2em] text-zinc-400 uppercase">
              Ideal For
            </h2>
            <ul className="mt-4 space-y-2.5">
              {service.idealFor.map((item) => (
                <li key={item} className="text-sm leading-relaxed text-zinc-300">
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-6 pt-5 border-t border-white/8">
              <AppLink
                to="/contact"
                onClick={() => onStartProject(service.title)}
                className="btn-primary-white flex w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
              >
                <span>Start a Project</span>
                <span aria-hidden="true">↗</span>
              </AppLink>
            </div>
          </div>
        </aside>
      </div>

      <div className="mt-16 pt-12 border-t border-white/8">
        <h2 className="font-mono text-xs tracking-[0.2em] text-zinc-400 uppercase">
          Related Capabilities
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
          {related.map((item) => (
            <AppLink
              key={item.slug}
              to={`/services/${item.slug}`}
              className="surface-card rounded-2xl p-5 block hover:border-cyan-400/35"
            >
              <span className="font-mono text-xs text-cyan-300">{item.index}</span>
              <h3 className="mt-2 text-base font-semibold text-white">{item.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                {item.tagline}
              </p>
            </AppLink>
          ))}
        </div>
      </div>
    </PageShell>
  )
}
