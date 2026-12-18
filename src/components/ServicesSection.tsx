import { SERVICES } from '../data/siteContent'
import { AppLink } from '../lib/router'
import { SectionHeading } from './SectionHeading'

function ServiceIcon({ index }: { index: string }) {
  switch (index) {
    case '01':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-5 w-5" aria-hidden="true">
          <path d="M8 9l-3 3 3 3M16 9l3 3-3 3M13.5 7l-3 10" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    case '02':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-5 w-5" aria-hidden="true">
          <rect x="3" y="4" width="18" height="16" rx="3" />
          <path d="M3 9h18M8 14h4" strokeLinecap="round" />
        </svg>
      )
    case '03':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-5 w-5" aria-hidden="true">
          <rect x="7" y="2.5" width="10" height="19" rx="2.5" />
          <path d="M11 18h2" strokeLinecap="round" />
        </svg>
      )
    case '04':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-5 w-5" aria-hidden="true">
          <circle cx="12" cy="12" r="3" />
          <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.2 2.2M16.2 16.2l2.2 2.2M18.4 5.6l-2.2 2.2M7.8 16.2l-2.2 2.2" strokeLinecap="round" />
        </svg>
      )
    case '05':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-5 w-5" aria-hidden="true">
          <path d="M4 7.5L12 3l8 4.5v9L12 21l-8-4.5v-9z" strokeLinejoin="round" />
          <path d="M12 12l8-4.5M12 12v9M12 12L4 7.5" strokeLinejoin="round" />
        </svg>
      )
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-5 w-5" aria-hidden="true">
          <path d="M4 6h16M4 12h16M4 18h10" strokeLinecap="round" />
          <circle cx="18" cy="18" r="2.5" />
        </svg>
      )
  }
}

export function ServicesSection() {
  return (
    <section id="services" className="relative py-24 sm:py-32 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <SectionHeading
            eyebrow="[ 01 / CAPABILITIES ]"
            title="Technology capabilities engineered for modern scale."
            subtitle="Six focused engineering practices covering custom software, web, mobile, AI automation, SaaS platforms, and enterprise integration."
          />
          <AppLink
            to="/services"
            className="inline-flex items-center gap-2 self-start lg:self-auto rounded-full border border-white/12 bg-white/[0.03] px-5 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:border-cyan-400/40 hover:text-white"
          >
            <span>All Services</span>
            <span aria-hidden="true">↗</span>
          </AppLink>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <article
              key={service.slug}
              className="surface-card group relative flex flex-col justify-between rounded-2xl p-7"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10 text-cyan-300 transition-colors group-hover:border-cyan-400/40 group-hover:bg-cyan-400/15">
                    <ServiceIcon index={service.index} />
                  </div>
                  <span className="font-mono text-xs tracking-widest text-zinc-500">
                    {service.index}
                  </span>
                </div>

                <p className="mt-6 font-mono text-[11px] tracking-[0.18em] text-cyan-300/80 uppercase">
                  {service.tagline}
                </p>
                <h3 className="mt-2 text-xl font-semibold tracking-tight text-white">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                  {service.description}
                </p>
              </div>

              <div className="mt-7 flex flex-col gap-4 pt-5 border-t border-white/8">
                <div className="flex flex-wrap gap-2">
                  {service.capabilities.slice(0, 3).map((cap) => (
                    <span
                      key={cap}
                      className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-zinc-300"
                    >
                      {cap}
                    </span>
                  ))}
                </div>
                <AppLink
                  to={`/services/${service.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-cyan-300 transition-colors hover:text-cyan-200"
                >
                  <span>View Service Details</span>
                  <span aria-hidden="true">↗</span>
                </AppLink>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
