import type { InsightArticle } from '../data/siteContent'
import { AppLink } from '../lib/router'
import { usePageMeta } from '../lib/seo'
import { PageShell } from './PageShell'

export function InsightDetailPage({ article }: { article: InsightArticle }) {
  usePageMeta({
    title: `${article.title} | D4D Technologies Insights`,
    description: article.excerpt,
  })

  return (
    <PageShell
      eyebrow={`[ ${article.category.toUpperCase()} · ${article.readTime.toUpperCase()} ]`}
      title={article.title}
      subtitle={article.excerpt}
      badge={article.publishedLabel}
      backTo={{ label: 'All Insights', to: '/insights' }}
    >
      <article className="mx-auto max-w-3xl space-y-10">
        {article.sections.map((section) => (
          <section key={section.heading} className="surface-card rounded-2xl p-7">
            <h2 className="text-xl font-semibold tracking-tight text-white">
              {section.heading}
            </h2>
            <div className="mt-4 space-y-4">
              {section.paragraphs.map((para) => (
                <p key={para} className="text-base leading-relaxed text-zinc-300">
                  {para}
                </p>
              ))}
            </div>
          </section>
        ))}

        <div className="pt-4 flex flex-wrap items-center justify-between gap-4 border-t border-white/10">
          <AppLink
            to="/insights"
            className="text-sm font-medium text-zinc-300 hover:text-white"
          >
            ← Back to Insights
          </AppLink>
          <AppLink
            to="/contact"
            className="btn-primary-white rounded-full px-6 py-2.5 text-sm font-semibold"
          >
            Discuss This Topic ↗
          </AppLink>
        </div>
      </article>
    </PageShell>
  )
}
