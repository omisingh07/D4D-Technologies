import type { ProductProject } from '../data/products'
import { AppLink } from '../lib/router'
import { usePageMeta } from '../lib/seo'
import { PageShell } from './PageShell'

interface ProductDetailPageProps {
  product: ProductProject
  onRequestSimilar: (productName: string) => void
}

export function ProductDetailPage({ product, onRequestSimilar }: ProductDetailPageProps) {
  usePageMeta({
    title: `${product.name} — ${product.category} | D4D Technologies`,
    description: product.summary,
  })

  return (
    <PageShell
      eyebrow={`[ FLAGSHIP PRODUCT / ${product.category.toUpperCase()} ]`}
      title={product.name}
      subtitle={product.summary}
      badge={product.statusLabel}
      backTo={{ label: 'All Portfolio & Products', to: '/portfolio' }}
    >
      {/* Header Identity Banner */}
      <div className="mb-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6 rounded-2xl border border-emerald-400/20 bg-emerald-400/[0.05] p-6 backdrop-blur-xl">
        <div className="flex items-center gap-4">
          <div className="h-16 w-16 shrink-0 overflow-hidden rounded-2xl border border-white/15 bg-[#070a09] p-1">
            <img
              src={product.logoSrc}
              alt={product.logoAlt}
              className="h-full w-full rounded-xl object-cover"
            />
          </div>
          <div>
            <p className="font-mono text-[11px] tracking-[0.18em] text-emerald-300 uppercase">
              {product.tagline}
            </p>
            <p className="mt-1 text-sm text-zinc-300 max-w-2xl leading-relaxed">
              {product.statusNote}
            </p>
          </div>
        </div>

        {(product.links.live || product.links.github) && (
          <div className="flex flex-wrap gap-3 shrink-0">
            {product.links.live && (
              <a
                href={product.links.live.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary-white inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold"
              >
                <span>{product.links.live.label}</span>
                <span aria-hidden="true">↗</span>
              </a>
            )}
            {product.links.github && (
              <a
                href={product.links.github.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-400/10 px-5 py-2.5 text-sm font-medium text-emerald-200 transition-colors hover:bg-emerald-400/20 hover:text-white"
              >
                <span>{product.links.github.label}</span>
                <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8 space-y-8">
          <div className="surface-card rounded-2xl p-7">
            <h2 className="font-mono text-xs tracking-[0.2em] text-emerald-300 uppercase">
              01 · Product Overview
            </h2>
            <p className="mt-3 text-base leading-relaxed text-zinc-200">
              {product.overview}
            </p>
          </div>

          {/* Key Implemented Features */}
          <div className="space-y-4">
            <h2 className="font-mono text-xs tracking-[0.2em] text-emerald-300 uppercase">
              02 · Key Implemented Features
            </h2>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {product.implementedFeatures.map((group) => (
                <div key={group.title} className="surface-card rounded-2xl p-6">
                  <h3 className="text-base font-semibold text-white">{group.title}</h3>
                  <ul className="mt-3 space-y-2.5 text-sm text-zinc-300 leading-relaxed">
                    {group.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Application Screenshots */}
          <div className="space-y-5">
            <h2 className="font-mono text-xs tracking-[0.2em] text-emerald-300 uppercase">
              03 · Application Screenshots
            </h2>

            {product.screenshots.length > 0 ? (
              <div className="grid grid-cols-1 gap-6">
                {product.screenshots.map((shot) => (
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
            ) : (
              <div className="surface-card rounded-2xl p-8 flex flex-col items-center text-center gap-4">
                <img
                  src={product.logoSrc}
                  alt={product.logoAlt}
                  className="h-28 w-28 rounded-2xl object-cover ring-1 ring-white/15"
                />
                <p className="max-w-lg text-sm leading-relaxed text-zinc-400">
                  {product.screenshotEmptyNote}
                </p>
              </div>
            )}
          </div>
        </div>

        <aside className="lg:col-span-4 space-y-6">
          <div className="surface-card rounded-2xl p-6">
            <h2 className="font-mono text-xs tracking-[0.2em] text-emerald-300 uppercase">
              Technology Stack
            </h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {product.stack.map((tech) => (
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
              System Architecture
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-300">
              {product.architectureSummary}
            </p>

            <div className="mt-6 pt-5 border-t border-white/8 space-y-3">
              <AppLink
                to="/contact"
                onClick={() => onRequestSimilar(product.name)}
                className="btn-primary-white flex w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
              >
                <span>Discuss This Product</span>
                <span aria-hidden="true">↗</span>
              </AppLink>
            </div>
          </div>
        </aside>
      </div>
    </PageShell>
  )
}
