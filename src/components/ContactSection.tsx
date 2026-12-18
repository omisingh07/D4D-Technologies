import { useRef, useState, type FormEvent } from 'react'
import { siteConfig } from '../config/siteConfig'
import { SERVICES } from '../data/siteContent'
import { SectionHeading } from './SectionHeading'
import { SocialLinks } from './SocialLinks'

interface ContactSectionProps {
  prefilledTopic?: string
  prefilledService?: string
}

type SubmitState =
  | { kind: 'idle' }
  | { kind: 'submitting' }
  | { kind: 'sent' }
  | { kind: 'unconfigured' }
  | { kind: 'error'; message: string }

const SERVICE_OPTIONS = [...SERVICES.map((s) => s.title), 'General Inquiry / Careers']

export function ContactSection({
  prefilledTopic,
  prefilledService,
}: ContactSectionProps) {
  const initialService =
    prefilledService && SERVICE_OPTIONS.includes(prefilledService)
      ? prefilledService
      : SERVICES[0].title

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [company, setCompany] = useState('')
  const [service, setService] = useState(initialService)
  const [message, setMessage] = useState(() =>
    prefilledTopic
      ? `Hi D4D Technologies team — we are exploring a product inspired by the ${prefilledTopic} concept and would like to discuss architecture and scope.`
      : ''
  )
  const [honeypot, setHoneypot] = useState('')
  const [humanCheck, setHumanCheck] = useState('')
  const [copied, setCopied] = useState(false)
  const [submitState, setSubmitState] = useState<SubmitState>({ kind: 'idle' })

  const mountedAtRef = useRef<number | null>(null)
  const lastSubmitRef = useRef<number>(0)

  const recordMountTime = () => {
    if (mountedAtRef.current === null) {
      mountedAtRef.current = Date.now()
    }
  }

  const formattedSummary = [
    `Name: ${name.trim()}`,
    `Email: ${email.trim()}`,
    `Company: ${company.trim() || 'Not specified'}`,
    `Service Required: ${service}`,
    '',
    'Project / Inquiry Message:',
    message.trim(),
  ].join('\n')

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    // Spam protection 1: honeypot check
    if (honeypot.trim().length > 0) {
      setSubmitState({
        kind: 'error',
        message: 'Submission blocked by automated spam filter.',
      })
      return
    }

    // Spam protection 2: minimum interaction time / cooldown check
    const now = Date.now()
    if (mountedAtRef.current !== null && now - mountedAtRef.current < 1500) {
      setSubmitState({
        kind: 'error',
        message: 'Please take a moment to review your details before submitting.',
      })
      return
    }
    if (now - lastSubmitRef.current < 4000) {
      setSubmitState({
        kind: 'error',
        message: 'Please wait a few seconds before submitting again.',
      })
      return
    }

    const trimmedName = name.trim()
    const trimmedEmail = email.trim()
    const trimmedMessage = message.trim()

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setSubmitState({
        kind: 'error',
        message: 'Please complete your name, email address, and project message.',
      })
      return
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setSubmitState({
        kind: 'error',
        message: 'Please enter a valid email address.',
      })
      return
    }

    if (trimmedMessage.length < 15) {
      setSubmitState({
        kind: 'error',
        message: 'Please share a bit more detail in your message (at least 15 characters).',
      })
      return
    }

    // Spam protection 3: lightweight human arithmetic verification
    if (humanCheck.trim() !== '7') {
      setSubmitState({
        kind: 'error',
        message: 'Please complete the human verification check (3 + 4).',
      })
      return
    }

    lastSubmitRef.current = now

    // Honest delivery handling: only send if a real backend endpoint is configured
    if (!siteConfig.contactEndpoint) {
      setSubmitState({ kind: 'unconfigured' })
      return
    }

    setSubmitState({ kind: 'submitting' })
    try {
      const response = await fetch(siteConfig.contactEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          company: company.trim() || undefined,
          service,
          message: trimmedMessage,
          source: 'd4d-technologies-website',
        }),
      })

      if (!response.ok) {
        throw new Error(`Endpoint returned status ${response.status}`)
      }

      setSubmitState({ kind: 'sent' })
    } catch {
      setSubmitState({
        kind: 'error',
        message:
          'Unable to reach the configured contact endpoint right now. Please try again or copy your formatted brief below.',
      })
    }
  }

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(formattedSummary)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2500)
    } catch {
      setCopied(false)
    }
  }

  const mailtoHref = siteConfig.contactEmail
    ? `mailto:${siteConfig.contactEmail}?subject=${encodeURIComponent(
        `[D4D Technologies Inquiry] ${service} — ${name.trim() || 'New Project'}`
      )}&body=${encodeURIComponent(formattedSummary)}`
    : ''

  const whatsappHref = siteConfig.whatsappNumber
    ? `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
        `Hello D4D Technologies, I would like to discuss ${service}.${
          name.trim() ? ` My name is ${name.trim()}.` : ''
        }`
      )}`
    : ''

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
          <div className="lg:col-span-5 space-y-6">
            <SectionHeading
              eyebrow="[ 06 / START A PROJECT ]"
              title="Ready to build beyond limits?"
              subtitle="Share your product idea, technical roadmap, or modernization goals. We work with startups and organizations across India and worldwide."
            />

            <div className="space-y-4">
              {(siteConfig.contactEmail || siteConfig.whatsappNumber) ? (
                <div className="surface-card rounded-2xl p-5 space-y-3">
                  <p className="font-mono text-[11px] tracking-[0.18em] text-cyan-300 uppercase">
                    DIRECT CHANNELS
                  </p>
                  {siteConfig.contactEmail && (
                    <div>
                      <p className="text-xs text-zinc-400">Email</p>
                      <a
                        href={`mailto:${siteConfig.contactEmail}`}
                        className="mt-0.5 inline-block text-sm font-medium text-white hover:text-cyan-300 transition-colors"
                      >
                        {siteConfig.contactEmail}
                      </a>
                    </div>
                  )}
                  {siteConfig.whatsappNumber && (
                    <div className="pt-2">
                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-400/10 px-4 py-2 text-xs font-semibold text-emerald-200 hover:bg-emerald-400/20 transition-colors"
                      >
                        <span>Message on WhatsApp</span>
                        <span aria-hidden="true">↗</span>
                      </a>
                    </div>
                  )}
                </div>
              ) : (
                <div className="surface-card rounded-2xl p-5">
                  <p className="font-mono text-[11px] tracking-[0.18em] text-cyan-300 uppercase">
                    DELIVERY CONFIGURATION
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                    Direct contact email, WhatsApp, and automated form submission
                    activate automatically once real environment variables
                    (<code className="text-cyan-200">VITE_CONTACT_ENDPOINT</code>,{' '}
                    <code className="text-cyan-200">VITE_CONTACT_EMAIL</code>,{' '}
                    <code className="text-cyan-200">VITE_WHATSAPP_NUMBER</code>) are
                    configured.
                  </p>
                </div>
              )}

              <div className="surface-card rounded-2xl p-5 space-y-3">
                <p className="font-mono text-[11px] tracking-[0.18em] text-zinc-400 uppercase">
                  WHAT HELPS US SCOPE FASTER
                </p>
                <p className="text-sm leading-relaxed text-zinc-300">
                  Include your target service, core problem statement, and desired
                  launch window so our engineering team can prepare an architectural
                  starting point.
                </p>
                <SocialLinks />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="surface-card rounded-3xl p-6 sm:p-9">
              {submitState.kind === 'sent' ? (
                <div className="py-8 text-left space-y-5">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-400/35 bg-cyan-400/12 text-cyan-300">
                    ✓
                  </div>
                  <h3 className="text-2xl font-semibold tracking-tight text-white">
                    Inquiry transmitted to D4D Technologies.
                  </h3>
                  <p className="text-sm leading-relaxed text-zinc-300">
                    Thank you, <span className="text-white font-medium">{name}</span>.
                    Your inquiry regarding <span className="text-cyan-300">{service}</span>{' '}
                    was accepted by the configured endpoint.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitState({ kind: 'idle' })}
                    className="rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-medium text-zinc-200 hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  onFocus={recordMountTime}
                  noValidate
                  className="space-y-5"
                >
                  {/* Hidden honeypot for spam bots */}
                  <div className="sr-only" aria-hidden="true">
                    <label htmlFor="contact-website">Leave this field empty</label>
                    <input
                      id="contact-website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium tracking-wide text-zinc-300 uppercase"
                      >
                        Your Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your full name"
                        className="mt-2 w-full rounded-xl border border-white/12 bg-[#050505]/80 px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium tracking-wide text-zinc-300 uppercase"
                      >
                        Work Email *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@company.com"
                        className="mt-2 w-full rounded-xl border border-white/12 bg-[#050505]/80 px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-company"
                        className="block text-xs font-medium tracking-wide text-zinc-300 uppercase"
                      >
                        Company / Organization
                      </label>
                      <input
                        id="contact-company"
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Optional"
                        className="mt-2 w-full rounded-xl border border-white/12 bg-[#050505]/80 px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-service"
                        className="block text-xs font-medium tracking-wide text-zinc-300 uppercase"
                      >
                        Service Required *
                      </label>
                      <select
                        id="contact-service"
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        className="mt-2 w-full rounded-xl border border-white/12 bg-[#050505]/90 px-4 py-3 text-sm text-white focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400"
                      >
                        {SERVICE_OPTIONS.map((option) => (
                          <option key={option} value={option} className="bg-[#0B0D12]">
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium tracking-wide text-zinc-300 uppercase"
                    >
                      Project Message *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Describe the software, web/mobile app, AI workflow, or enterprise platform you want to build..."
                      className="mt-2 w-full rounded-xl border border-white/12 bg-[#050505]/80 px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400"
                    />
                  </div>

                  <div className="sm:max-w-xs">
                    <label
                      htmlFor="contact-human-check"
                      className="block text-xs font-medium tracking-wide text-zinc-300 uppercase"
                    >
                      Spam Protection: What is 3 + 4? *
                    </label>
                    <input
                      id="contact-human-check"
                      type="text"
                      inputMode="numeric"
                      required
                      value={humanCheck}
                      onChange={(e) => setHumanCheck(e.target.value)}
                      placeholder="Enter answer"
                      className="mt-2 w-full rounded-xl border border-white/12 bg-[#050505]/80 px-4 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400"
                    />
                  </div>

                  {submitState.kind === 'error' && (
                    <p
                      role="alert"
                      className="rounded-xl border border-rose-500/35 bg-rose-500/10 px-4 py-3 text-xs text-rose-200"
                    >
                      {submitState.message}
                    </p>
                  )}

                  {submitState.kind === 'unconfigured' && (
                    <div
                      role="status"
                      className="rounded-2xl border border-amber-400/35 bg-amber-400/10 p-4 space-y-3"
                    >
                      <p className="text-xs font-semibold tracking-wide text-amber-200 uppercase">
                        Inquiry Validated — Email Backend Not Configured Yet
                      </p>
                      <p className="text-xs leading-relaxed text-zinc-200">
                        Your form passed validation, but automated delivery is paused
                        because <code className="text-amber-200">VITE_CONTACT_ENDPOINT</code>{' '}
                        has not been configured yet. Nothing was sent automatically.
                      </p>
                      <div className="flex flex-wrap gap-2.5 pt-1">
                        <button
                          type="button"
                          onClick={handleCopyBrief}
                          className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-medium text-white hover:bg-white/15 transition-colors cursor-pointer"
                        >
                          {copied ? 'Copied Brief ✓' : 'Copy Formatted Inquiry'}
                        </button>
                        {mailtoHref && (
                          <a
                            href={mailtoHref}
                            className="rounded-full border border-cyan-400/40 bg-cyan-400/15 px-4 py-2 text-xs font-medium text-cyan-200 hover:bg-cyan-400/25 transition-colors"
                          >
                            Open in Email Client ↗
                          </a>
                        )}
                        {whatsappHref && (
                          <a
                            href={whatsappHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-full border border-emerald-400/40 bg-emerald-400/15 px-4 py-2 text-xs font-medium text-emerald-200 hover:bg-emerald-400/25 transition-colors"
                          >
                            Send via WhatsApp ↗
                          </a>
                        )}
                      </div>
                    </div>
                  )}

                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-2">
                    <span className="text-xs text-zinc-400">
                      Protected against automated spam.
                    </span>
                    <button
                      type="submit"
                      disabled={submitState.kind === 'submitting'}
                      className="btn-primary-white inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold cursor-pointer disabled:opacity-60"
                    >
                      <span>
                        {submitState.kind === 'submitting'
                          ? 'Sending...'
                          : 'Validate & Send Inquiry'}
                      </span>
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
