import { BrandLogo } from './BrandLogo'

const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#050505] px-4 sm:px-6 pt-16 pb-10">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 pb-12 border-b border-white/8">
          <div className="md:col-span-5 space-y-4">
            <a href="#home" aria-label="QYNTRIVA TECHNOLOGIES Home" className="inline-block">
              <BrandLogo />
            </a>
            <p className="max-w-sm text-sm leading-relaxed text-zinc-400">
              Your technology partner for software, AI and digital innovation. From
              concept to launch and beyond.
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="font-mono text-[11px] tracking-[0.2em] text-zinc-400 uppercase">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm text-zinc-300">
              <li>
                <a href="#home" className="hover:text-cyan-300 transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-cyan-300 transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#portfolio" className="hover:text-cyan-300 transition-colors">
                  Portfolio Concepts
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-cyan-300 transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-cyan-300 transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h3 className="font-mono text-[11px] tracking-[0.2em] text-zinc-400 uppercase">
              Capabilities
            </h3>
            <ul className="space-y-2.5 text-sm text-zinc-400">
              <li>Software Engineering</li>
              <li>Web Development</li>
              <li>AI &amp; Automation</li>
              <li>Mobile Applications</li>
              <li>SaaS Products</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-zinc-500">
          <p>© {CURRENT_YEAR} QYNTRIVA TECHNOLOGIES. All rights reserved.</p>
          <p className="font-mono tracking-wider uppercase text-zinc-500">
            Portfolio items represent original concept explorations.
          </p>
        </div>
      </div>
    </footer>
  )
}
