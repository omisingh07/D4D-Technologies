import { AppLink } from '../lib/router'
import { usePageMeta } from '../lib/seo'
import { PageShell } from './PageShell'

export function NotFoundPage() {
  usePageMeta({
    title: 'Page Not Found | D4D Technologies',
    description: 'The requested page could not be found on D4D Technologies.',
  })

  return (
    <PageShell
      eyebrow="[ 404 / NOT FOUND ]"
      title="This route does not exist."
      subtitle="The page you requested may have moved or the URL may be incomplete."
    >
      <div className="flex flex-wrap gap-3">
        <AppLink
          to="/"
          className="btn-primary-white rounded-full px-6 py-3 text-sm font-semibold"
        >
          Return Home ↗
        </AppLink>
        <AppLink
          to="/services"
          className="rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-medium text-white hover:border-cyan-400/40"
        >
          Explore Services
        </AppLink>
      </div>
    </PageShell>
  )
}
