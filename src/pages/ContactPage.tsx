import { ContactSection } from '../components/ContactSection'
import { usePageMeta } from '../lib/seo'
import { PageShell } from './PageShell'

interface ContactPageProps {
  prefilledTopic?: string
  prefilledService?: string
}

export function ContactPage({ prefilledTopic, prefilledService }: ContactPageProps) {
  usePageMeta({
    title: 'Contact Us | D4D Technologies — Built Beyond Limits.',
    description:
      'Start a software engineering, web, mobile, AI automation, or SaaS project with D4D Technologies.',
  })

  return (
    <PageShell
      eyebrow="[ CONTACT D4D TECHNOLOGIES ]"
      title="Start a project or technical conversation."
      subtitle="Share your requirements across custom software, web, mobile, AI automation, SaaS, or enterprise architecture."
      backTo={{ label: 'Back to Home', to: '/' }}
    >
      <div className="-mx-4 sm:-mx-6 -mb-24">
        <ContactSection
          prefilledTopic={prefilledTopic}
          prefilledService={prefilledService}
        />
      </div>
    </PageShell>
  )
}
