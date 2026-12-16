import { useState, type FormEvent } from 'react'
import { SERVICES } from '../data/siteContent'
import { SectionHeading } from './SectionHeading'

interface ContactSectionProps {
  prefilledTopic?: string
}

export function ContactSection({ prefilledTopic }: ContactSectionProps) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [service, setService] = useState(SERVICES[0].title)
  const [brief, setBrief] = useState(() =>
    prefilledTopic
      ? `Hi QYNTRIVA team — we are exploring a product inspired by the ${prefilledTopic} concept and would love to discuss architecture and scope.`
      : ''
  )
  const [error, setError] = useState<string | null>(null)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const trimmedName = name.trim()
    const trimmedEmail = email.trim()
    const trimmedBrief = brief.trim()

    if (!trimmedName || !trimmedEmail || !trimmedBrief) {
      setError('Please complete your name, email address, and project brief.')
      return
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.')
      return
    }

    setError(null)
    setSubmitted(true)
  }

  const mailtoHref = `mailto:hello@qyntriva.tech?subject=${encodeURIComponent(
    `[Project Inquiry] ${service} — ${name.trim() || 'New Brief'}`
  )}&body=${encodeURIComponent(
    `Name: ${name.trim()}\nEmail: ${email.trim()}\nFocus Area: ${service}\n\nProject Brief:\n${brief.trim()}`
  )}`

  return (
    <section
      id="contact"
      className="relative border-t border-white/8 bg-[#07080B] py-24 sm:py-32 px-4 sm:px-6 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-80 w-[36rem] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[140px]"
      />

      <div className="relative mx-auto max-w-6xl">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="[ 06 / START A PROJECT ]"
              title="Ready to turn your next idea into digital reality?"
              subtitle="Share what you are building. Whether it is a ground-up SaaS platform, an AI automation workflow, or a flagship web product, we will respond with clear next steps."
            />

            <div className="mt-8 space-y-4">
              <div className="surface-card rounded-2xl p-5">
                <p className="font-mono text-[11px] tracking-[0.18em] text-cyan-300 uppercase">
                  DIRECT INQUIRIES
                </p>
                <a
                  href="mailto:hello@qyntriva.tech"
                  className="mt-2 inline-block text-base font-medium text-white hover:text-cyan-300 transition-colors"
                >
                  hello@qyntriva.tech
                </a>
                <p className="mt-1 text-xs text-zinc-400">
                  International remote engineering & product collaboration.
                </p>
              </div>

              <div className="surface-card rounded-2xl p-5">
                <p className="font-mono text-[11px] tracking-[0.18em] text-zinc-400 uppercase">
                  WHAT TO INCLUDE
                </p>
                <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                  A short summary of your product vision, target users, and ideal
                  timeline helps us prepare a focused discovery session.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="surface-card rounded-3xl p-6 sm:p-9">
              {submitted ? (
                <div className="py-8 text-left space-y-5">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-400/35 bg-cyan-400/12 text-cyan-300">
                    ✓
                  </div>
                  <h3 className="text-2xl font-semibold tracking-tight text-white">
                    Project brief prepared for QYNTRIVA.
                  </h3>
                  <p className="text-sm leading-relaxed text-zinc-300">
                    Thank you, <span className="text-white font-medium">{name}</span>.
                    Your inquiry for <span className="text-cyan-300">{service}</span>{' '}
                    is ready. You can launch your email client directly below to
                    deliver this brief to our team, or edit your details.
                  </p>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={mailtoHref}
                      className="btn-primary-white inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
                    >
                      <span>Open in Email Client</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-medium text-zinc-200 hover:bg-white/10 transition-colors"
                    >
                      Edit Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium tracking-wide text-zinc-300 uppercase"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Alex Mercer"
                        className="mt-2 w-full rounded-xl border border-white/12 bg-[#050505]/80 px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium tracking-wide text-zinc-300 uppercase"
                      >
                        Work Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="alex@company.com"
                        className="mt-2 w-full rounded-xl border border-white/12 bg-[#050505]/80 px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-service"
                      className="block text-xs font-medium tracking-wide text-zinc-300 uppercase"
                    >
                      Primary Capability
                    </label>
                    <select
                      id="contact-service"
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="mt-2 w-full rounded-xl border border-white/12 bg-[#050505]/90 px-4 py-3 text-sm text-white focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400"
                    >
                      {SERVICES.map((item) => (
                        <option key={item.id} value={item.title} className="bg-[#0B0D12]">
                          {item.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-brief"
                      className="block text-xs font-medium tracking-wide text-zinc-300 uppercase"
                    >
                      Project Brief
                    </label>
                    <textarea
                      id="contact-brief"
                      rows={4}
                      required
                      value={brief}
                      onChange={(e) => setBrief(e.target.value)}
                      placeholder="Tell us about the software, AI workflow, or digital product you want to build..."
                      className="mt-2 w-full rounded-xl border border-white/12 bg-[#050505]/80 px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400"
                    />
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-2.5 text-xs text-rose-200"
                    >
                      {error}
                    </p>
                  )}

                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-2">
                    <span className="text-xs text-zinc-400">
                      Direct scoping conversation — zero obligation.
                    </span>
                    <button
                      type="submit"
                      className="btn-primary-white inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold cursor-pointer"
                    >
                      <span>Start Your Project</span>
                      <span aria-hidden="true">↗</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
