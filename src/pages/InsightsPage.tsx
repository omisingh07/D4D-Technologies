import { INSIGHTS_ARTICLES } from '../data/siteContent'
import { AppLink } from '../lib/router'
import { usePageMeta } from '../lib/seo'
import { PageShell } from './PageShell'

export function InsightsPage() {
  usePageMeta({
    title: 'Insights & Engineering Notes | D4D Technologies',
    description:
      'Technical articles from D4D Technologies on production AI workflows, multi-tenant SaaS architecture, and modern web engineering.',
  })

  return (
    <PageShell
      eyebrow="[ INSIGHTS & ENGINEERING NOTES ]"
      title="Perspectives on software architecture, AI, and digital craft."
      subtitle="Practical engineering notes from D4D Technologies on building reliable products, clean multi-tenant foundations, and modern user experiences."
      backTo={{ label: 'Back to Home', to: '/' }}
    >
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {INSIGHTS_ARTICLES.map((article) => (
          <article
            key={article.slug}
            className="surface-card flex flex-col justify-between rounded-2xl p-6"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full border border-cyan-400/25 bg-cyan-400/10 px-3 py-1 font-mono text-[10px] tracking-[0.14em] text-cyan-300 uppercase">
                  {article.category}
                </span>
                <span className="font-mono text-[11px] text-zinc-500">
                  {article.readTime}
                </span>
              </div>

              <h2 className="mt-5 text-xl font-semibold tracking-tight text-white">
                {article.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                {article.excerpt}
              </p>
            </div>

            <div className="mt-7 pt-4 border-t border-white/8 flex items-center justify-between">
              <AppLink
                to={`/insights/${article.slug}`}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-cyan-300 hover:text-cyan-200"
              >
                <span>Read Article</span>
                <span aria-hidden="true">↗</span>
              </AppLink>
              <span className="font-mono text-[10px] text-zinc-500 uppercase">
                {article.publishedLabel}
              </span>
            </div>
          </article>
        ))}
      </div>
    </PageShell>
  )
}
