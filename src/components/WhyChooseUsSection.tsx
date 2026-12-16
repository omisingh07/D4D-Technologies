import { WHY_CHOOSE_US } from '../data/siteContent'
import { SectionHeading } from './SectionHeading'

export function WhyChooseUsSection() {
  return (
    <section className="relative border-t border-white/8 bg-[#07080B] py-24 sm:py-28 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="[ 04 / WHY QYNTRIVA ]"
          title="Built for teams who value craft, speed, and longevity."
          subtitle="No inflated vanity metrics—just disciplined engineering, honest collaboration, and software engineered to hold up in production."
          align="center"
        />

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_CHOOSE_US.map((item) => (
            <div
              key={item.index}
              className="surface-card rounded-2xl p-6 flex flex-col justify-between"
            >
              <div>
                <span className="inline-flex h-8 items-center rounded-full border border-cyan-400/25 bg-cyan-400/10 px-3 font-mono text-xs text-cyan-300">
                  {item.index}
                </span>
                <h3 className="mt-5 text-lg font-semibold tracking-tight text-white">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
