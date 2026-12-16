import { DEVELOPMENT_PROCESS } from '../data/siteContent'
import { SectionHeading } from './SectionHeading'

export function ProcessSection() {
  return (
    <section
      id="process"
      className="relative border-t border-white/8 bg-[#050505] py-24 sm:py-32 px-4 sm:px-6"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="[ 05 / DEVELOPMENT PROCESS ]"
          title="A structured path from idea to production."
          subtitle="Every engagement moves through clear architectural checkpoints so quality, velocity, and visibility stay aligned."
        />

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          {DEVELOPMENT_PROCESS.map((phase) => (
            <div
              key={phase.step}
              className="surface-card relative rounded-2xl p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-2xl font-semibold tracking-tight text-cyan-300">
                    {phase.step}
                  </span>
                  <span className="h-px flex-1 ml-4 bg-gradient-to-r from-cyan-400/40 to-transparent" />
                </div>

                <h3 className="mt-5 text-lg font-semibold tracking-tight text-white">
                  {phase.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                  {phase.description}
                </p>
              </div>

              <ul className="mt-6 space-y-2 border-t border-white/8 pt-4">
                {phase.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-xs text-zinc-300"
                  >
                    <span
                      className="h-1 w-1 rounded-full bg-cyan-400"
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
    </section>
  )
}
