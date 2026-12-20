import { FLAGSHIP_PRODUCTS } from '../data/products'
import { AppLink } from '../lib/router'

export function FlagshipProductsSection() {
  return (
    <div className="mb-20">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
        <div>
          <p className="font-mono text-xs tracking-[0.22em] text-emerald-400 uppercase">
            [ Flagship Products ]
          </p>
          <h3 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight text-white">
            Products engineered by D4D Technologies.
          </h3>
        </div>
        <div className="inline-flex items-center gap-2 self-start sm:self-auto rounded-full border border-emerald-400/25 bg-emerald-400/8 px-3.5 py-1.5 font-mono text-[11px] tracking-wider text-emerald-300 uppercase">
          <span
            className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]"
            aria-hidden="true"
          />
          <span>In-House Flagships</span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-7 md:grid-cols-2 xl:grid-cols-3">
        {FLAGSHIP_PRODUCTS.map((product) => {
          const previewShot = product.screenshots[0]
          return (
            <article
              key={product.slug}
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-emerald-400/15 bg-gradient-to-b from-[#0c1210]/85 via-[#090d0e]/90 to-[#060809]/95 shadow-[0_0_0_1px_rgba(16,185,129,0.06),0_24px_60px_-28px_rgba(16,185,129,0.22)] backdrop-blur-xl transition-all duration-300 hover:border-emerald-400/40 hover:shadow-[0_0_0_1px_rgba(52,211,153,0.18),0_28px_70px_-24px_rgba(16,185,129,0.34)]"
            >
              {/* Subtle top emerald accent hairline */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/60 to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-100"
              />

              <div>
                {/* Preview Area */}
                <div className="relative h-60 w-full overflow-hidden border-b border-white/8 bg-[#070a0b]">
                  {previewShot ? (
                    <img
                      src={previewShot.src}
                      alt={previewShot.alt}
                      loading="lazy"
                      className="h-full w-full object-cover object-top opacity-90 transition-transform duration-500 group-hover:scale-[1.03] group-hover:opacity-100"
                    />
                  ) : (
                    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_50%_45%,rgba(16,185,129,0.14),transparent_60%),radial-gradient(circle_at_70%_20%,rgba(168,85,247,0.16),transparent_55%),#06070a]">
                      <img
                        src={product.logoSrc}
                        alt={product.logoAlt}
                        loading="lazy"
                        className="h-36 w-36 rounded-2xl object-cover shadow-[0_18px_45px_rgba(0,0,0,0.65)] ring-1 ring-white/15 transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  )}

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070a0b] via-[#070a0b]/35 to-transparent"
                  />

                  <div className="absolute inset-x-0 top-0 p-5 flex items-center justify-between gap-2">
                    <span className="rounded-full border border-emerald-400/35 bg-[#050807]/85 px-3 py-1 font-mono text-[10px] tracking-[0.16em] text-emerald-300 uppercase backdrop-blur-md">
                      {product.links.live ? 'Live Product' : 'Flagship Product'}
                    </span>
                    <span className="rounded-full border border-white/12 bg-[#050505]/80 px-3 py-1 font-mono text-[10px] tracking-[0.12em] text-zinc-300 uppercase backdrop-blur-md">
                      {product.category.split(' / ')[0]}
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 sm:p-8">
                  <div className="flex items-center gap-4">
                    <div className="h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-white/12 bg-[#0b0f0e] p-1">
                      <img
                        src={product.logoSrc}
                        alt={product.logoAlt}
                        className="h-full w-full rounded-lg object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-2xl font-semibold tracking-tight text-white">
                        {product.name}
                      </h4>
                      <p className="truncate font-mono text-[11px] tracking-[0.12em] text-emerald-300/90 uppercase">
                        {product.tagline}
                      </p>
                    </div>
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-zinc-300">
                    {product.summary}
                  </p>

                  {/* Highlighted Implemented Features */}
                  <ul className="mt-5 space-y-2 text-xs text-zinc-400">
                    {product.implementedFeatures.slice(0, 3).map((group) => (
                      <li key={group.title} className="flex items-start gap-2.5">
                        <span
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400/80"
                          aria-hidden="true"
                        />
                        <span>{group.title}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Footer */}
              <div className="px-6 pb-6 sm:px-8 sm:pb-8 pt-2 flex flex-col gap-5">
                <div className="flex flex-wrap gap-2">
                  {product.stack.slice(0, 5).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                  {product.stack.length > 5 && (
                    <span className="rounded-full border border-white/8 bg-white/[0.02] px-3 py-1 font-mono text-[11px] text-zinc-400">
                      +{product.stack.length - 5} more
                    </span>
                  )}
                </div>

                <div className="pt-4 border-t border-white/8 flex flex-wrap items-center justify-between gap-4">
                  <AppLink
                    to={`/portfolio/${product.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-300 transition-colors hover:text-emerald-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 rounded"
                  >
                    <span>View Case Study</span>
                    <span aria-hidden="true">↗</span>
                  </AppLink>

                  <div className="flex items-center gap-4">
                    {product.links.github && (
                      <a
                        href={product.links.github.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-300 transition-colors hover:text-white"
                      >
                        <span>GitHub</span>
                        <span aria-hidden="true">↗</span>
                      </a>
                    )}
                    {product.links.live && (
                      <a
                        href={product.links.live.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono text-xs text-cyan-300 transition-colors hover:text-cyan-200"
                      >
                        <span>Live</span>
                        <span aria-hidden="true">↗</span>
                      </a>
                    )}
                    {!product.links.github && !product.links.live && (
                      <span className="font-mono text-[10px] tracking-[0.14em] text-zinc-500 uppercase">
                        Private / Local Build
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </div>
  )
}
