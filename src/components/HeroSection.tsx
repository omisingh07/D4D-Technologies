import { AppLink } from '../lib/router'
import { ParticleWaveCanvas } from './ParticleWaveCanvas'

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative flex min-h-svh w-full flex-col justify-between overflow-hidden bg-[#050505] px-4 sm:px-6 pt-28 pb-10"
    >
      {/* Interactive cyan & blue twin particle-wave canvas */}
      <ParticleWaveCanvas />

      {/* Central focal contrast guard to guarantee crisp headline legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_62%_56%_at_50%_48%,rgba(5,5,5,0.88)_0%,rgba(5,5,5,0.45)_58%,rgba(5,5,5,0)_100%)]"
      />

      {/* Subtle architectural divider */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/12 to-transparent"
      />

      {/* Top spacer for balanced vertical centering */}
      <div className="h-4 sm:h-6" aria-hidden="true" />

      {/* Centered Hero Content */}
      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center text-center">
        <div className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 backdrop-blur-md">
          <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_10px_#22d3ee]" />
          <span className="font-mono text-[11px] tracking-[0.22em] text-zinc-300 uppercase">
            D4D TECHNOLOGIES • BUILT BEYOND LIMITS.
          </span>
        </div>

        <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-6xl lg:text-[4.45rem] lg:leading-[1.06]">
          We Turn <span className="ideas-gradient">Ideas</span> Into Digital Reality.
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg sm:leading-relaxed">
          D4D Technologies builds custom software, high-velocity web and mobile
          applications, AI automation systems, and scalable SaaS platforms for
          ambitious Indian and international teams.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center gap-4">
          <AppLink
            to="/contact"
            className="btn-primary-white inline-flex items-center justify-center gap-2.5 rounded-full px-8 py-4 text-sm sm:text-base font-semibold tracking-tight"
          >
            <span>Start a Project</span>
            <span aria-hidden="true" className="text-sm">
              ↗
            </span>
          </AppLink>

          <AppLink
            to="/services"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/14 bg-white/[0.03] px-7 py-4 text-sm sm:text-base font-medium text-zinc-200 backdrop-blur-md transition-colors hover:border-cyan-400/40 hover:bg-white/[0.06] hover:text-white"
          >
            <span>Explore Services</span>
          </AppLink>
        </div>
      </div>

      {/* Bottom Scroll Cue + Reference-inspired subtle framing */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl items-end justify-between pt-8">
        <span className="hidden md:inline-block font-mono text-[11px] tracking-[0.2em] text-zinc-500 uppercase">
          [ SOFTWARE · AI · SAAS ]
        </span>

        <a
          href="#services"
          className="mx-auto md:mx-0 inline-flex flex-col items-center gap-2 text-xs font-medium tracking-[0.18em] text-zinc-400 uppercase transition-colors hover:text-cyan-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded px-2 py-1"
        >
          <span>Scroll to explore</span>
          <span
            aria-hidden="true"
            className="animate-scroll-cue block h-5 w-px bg-gradient-to-b from-cyan-400 to-transparent"
          />
        </a>

        <span className="hidden md:inline-block font-mono text-[11px] tracking-[0.2em] text-zinc-500 uppercase">
          [ CONCEPT TO LAUNCH ]
        </span>
      </div>
    </section>
  )
}
