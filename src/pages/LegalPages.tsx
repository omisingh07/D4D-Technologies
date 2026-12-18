import { usePageMeta } from '../lib/seo'
import { PageShell } from './PageShell'

export function PrivacyPolicyPage() {
  usePageMeta({
    title: 'Privacy Policy | D4D Technologies',
    description:
      'Privacy Policy for D4D Technologies covering inquiry submissions, data handling, and user rights.',
  })

  return (
    <PageShell
      eyebrow="[ LEGAL / PRIVACY POLICY ]"
      title="Privacy Policy"
      subtitle="How D4D Technologies handles information shared through this website."
      backTo={{ label: 'Back to Home', to: '/' }}
    >
      <div className="max-w-3xl space-y-6">
        <section className="surface-card rounded-2xl p-7 space-y-3">
          <h2 className="text-lg font-semibold text-white">1. Information You Provide</h2>
          <p className="text-sm leading-relaxed text-zinc-300">
            When you complete our project inquiry form (name, work email, optional
            company name, service selection, and project message), that information is
            collected solely to evaluate and respond to your inquiry—and is only
            transmitted electronically when a verified delivery endpoint is configured.
          </p>
        </section>

        <section className="surface-card rounded-2xl p-7 space-y-3">
          <h2 className="text-lg font-semibold text-white">2. How Information Is Used</h2>
          <p className="text-sm leading-relaxed text-zinc-300">
            D4D Technologies uses inquiry details exclusively to communicate regarding
            potential software engineering, AI automation, web, mobile, or consulting
            engagements. We do not sell, rent, or trade contact details to third-party
            brokers.
          </p>
        </section>

        <section className="surface-card rounded-2xl p-7 space-y-3">
          <h2 className="text-lg font-semibold text-white">3. External Links &amp; Channels</h2>
          <p className="text-sm leading-relaxed text-zinc-300">
            If official social media profiles or WhatsApp contact channels are enabled
            and you choose to visit them, your interaction is governed by those
            respective platforms&apos; privacy policies.
          </p>
        </section>

        <section className="surface-card rounded-2xl p-7 space-y-3">
          <h2 className="text-lg font-semibold text-white">4. Policy Updates</h2>
          <p className="text-sm leading-relaxed text-zinc-300">
            We may update this Privacy Policy as our platform services and legal
            requirements evolve. Updates take effect when published on this page.
          </p>
        </section>
      </div>
    </PageShell>
  )
}

export function TermsPage() {
  usePageMeta({
    title: 'Terms & Conditions | D4D Technologies',
    description:
      'Terms and Conditions governing use of the D4D Technologies website and concept showcase materials.',
  })

  return (
    <PageShell
      eyebrow="[ LEGAL / TERMS & CONDITIONS ]"
      title="Terms & Conditions"
      subtitle="Terms governing access to the D4D Technologies website and informational materials."
      backTo={{ label: 'Back to Home', to: '/' }}
    >
      <div className="max-w-3xl space-y-6">
        <section className="surface-card rounded-2xl p-7 space-y-3">
          <h2 className="text-lg font-semibold text-white">1. Informational Purpose</h2>
          <p className="text-sm leading-relaxed text-zinc-300">
            Content on this website provides general information about D4D Technologies
            capabilities. Formal project scope, pricing, timelines, and service-level
            commitments are governed exclusively by separate written agreements executed
            between D4D Technologies and clients.
          </p>
        </section>

        <section className="surface-card rounded-2xl p-7 space-y-3">
          <h2 className="text-lg font-semibold text-white">
            2. Concept &amp; Demo Projects Disclaimer
          </h2>
          <p className="text-sm leading-relaxed text-zinc-300">
            Projects showcased in the portfolio section (FinanceFlow, LuxeCart,
            MediCore, EstateX, and WorkSphere) are internal concept and demo studies
            created by D4D Technologies to illustrate architectural patterns and user
            experience design. They do not represent completed client engagements.
          </p>
        </section>

        <section className="surface-card rounded-2xl p-7 space-y-3">
          <h2 className="text-lg font-semibold text-white">3. Intellectual Property</h2>
          <p className="text-sm leading-relaxed text-zinc-300">
            All D4D Technologies branding, custom graphics, concept visuals, and written
            articles on this site remain the intellectual property of D4D Technologies
            unless stated otherwise.
          </p>
        </section>
      </div>
    </PageShell>
  )
}
